import { closeSync, existsSync, openSync, readdirSync, readSync, statSync } from 'node:fs'
import { homedir } from 'node:os'
import { basename, join } from 'node:path'
import chokidar, { type FSWatcher } from 'chokidar'
import type { UsageEvent } from '@shared/types'
import type { CursorMap } from '../store'
import type { AgentProvider, ScanResult } from './types'

interface CodexTokenUsage {
  input_tokens?: number
  cached_input_tokens?: number
  output_tokens?: number
  reasoning_output_tokens?: number
}

interface RawCodexLine {
  timestamp?: string
  type?: string
  payload?: {
    type?: string
    id?: string
    model?: string
    name?: string
    info?: {
      last_token_usage?: CodexTokenUsage
    }
  }
}

export class CodexProvider implements AgentProvider {
  readonly source = 'codex' as const
  private readonly sessionRoots: string[]
  private watcher: FSWatcher | null = null
  private sweepTimer: ReturnType<typeof setInterval> | null = null

  constructor(customRoots?: string[]) {
    const codexHome = process.env.CODEX_HOME || join(homedir(), '.codex')
    this.sessionRoots = customRoots ?? [
      join(codexHome, 'sessions'),
      join(codexHome, 'archived_sessions'),
    ]
  }

  private getExistingRoots(): string[] {
    return this.sessionRoots.filter((r) => existsSync(r))
  }

  private walkRollouts(dir: string, out: string[], depth = 0): void {
    if (depth > 5) return
    let entries
    try {
      entries = readdirSync(dir, { withFileTypes: true })
    } catch {
      return
    }
    for (const ent of entries) {
      const full = join(dir, ent.name)
      if (ent.isDirectory()) {
        this.walkRollouts(full, out, depth + 1)
      } else if (ent.isFile() && ent.name.startsWith('rollout-') && ent.name.endsWith('.jsonl')) {
        out.push(full)
      }
    }
  }

  discover(): string[] {
    const found: string[] = []
    for (const root of this.getExistingRoots()) {
      this.walkRollouts(root, found)
    }
    return found
  }

  private readIncrementalFile(filePath: string, cursors: CursorMap): UsageEvent[] {
    let size = 0
    try {
      size = statSync(filePath).size
    } catch {
      return []
    }

    const prev = cursors[filePath] ?? { byteOffset: 0, lastStepIndex: 0, lastModel: 'codex' }
    if (size <= prev.byteOffset) return []

    const bytesToRead = size - prev.byteOffset
    const buf = Buffer.allocUnsafe(bytesToRead)
    let fd: number | null = null
    let bytesRead = 0
    try {
      fd = openSync(filePath, 'r')
      bytesRead = readSync(fd, buf, 0, bytesToRead, prev.byteOffset)
    } catch {
      return []
    } finally {
      if (fd !== null) {
        try {
          closeSync(fd)
        } catch {}
      }
    }

    if (bytesRead <= 0) return []
    const slice = buf.subarray(0, bytesRead)
    const lastNl = slice.lastIndexOf(0x0a)
    if (lastNl < 0) return []

    const consumedBytes = lastNl + 1
    const text = slice.subarray(0, consumedBytes).toString('utf8')
    const sessionId = basename(filePath, '.jsonl')
    const events: UsageEvent[] = []
    let lineCounter = prev.lastStepIndex
    let currentModel = prev.lastModel || 'codex'
    let pendingTools: string[] = []

    for (const line of text.split('\n')) {
      const trimmed = line.trim()
      if (!trimmed) continue
      lineCounter++
      let row: RawCodexLine
      try {
        row = JSON.parse(trimmed) as RawCodexLine
      } catch {
        continue
      }

      if ((row.type === 'turn_context' || row.type === 'session_meta') && row.payload?.model) {
        currentModel = row.payload.model
        continue
      }

      if (row.type === 'response_item' && row.payload?.type === 'function_call' && row.payload.name) {
        pendingTools.push(row.payload.name)
        continue
      }

      if (row.type !== 'event_msg' || row.payload?.type !== 'token_count') continue

      // Strictly use `last_token_usage` (per-turn delta), NEVER `total_token_usage` (cumulative)
      const u = row.payload.info?.last_token_usage
      if (!u) continue

      const rawInput = typeof u.input_tokens === 'number' ? u.input_tokens : 0
      const cacheReadTokens = typeof u.cached_input_tokens === 'number' ? u.cached_input_tokens : 0
      // OpenAI/Codex `input_tokens` includes `cached_input_tokens`, so subtract to get uncached input
      const inputTokens = Math.max(0, rawInput - cacheReadTokens)
      const outputTokens =
        (typeof u.output_tokens === 'number' ? u.output_tokens : 0) +
        (typeof u.reasoning_output_tokens === 'number' ? u.reasoning_output_tokens : 0)

      if (inputTokens === 0 && outputTokens === 0 && cacheReadTokens === 0) continue

      events.push({
        id: `codex:${sessionId}:${lineCounter}`,
        source: 'codex',
        sessionId,
        model: currentModel,
        timestamp: row.timestamp ?? new Date().toISOString(),
        inputTokens,
        cacheReadTokens,
        cacheWriteTokens: 0,
        outputTokens,
        toolsUsed: pendingTools.length > 0 ? pendingTools : undefined,
      })
      pendingTools = []
    }

    cursors[filePath] = {
      byteOffset: prev.byteOffset + consumedBytes,
      lastStepIndex: lineCounter,
      lastModel: currentModel,
    }
    return events
  }

  scanIncremental(cursors: CursorMap): ScanResult {
    const files = this.discover()
    const events: UsageEvent[] = []
    for (const f of files) {
      events.push(...this.readIncrementalFile(f, cursors))
    }
    events.sort((a, b) => a.timestamp.localeCompare(b.timestamp))
    return { events, filesScanned: files.length }
  }

  markAllAtEnd(cursors: CursorMap): void {
    for (const f of this.discover()) {
      const tmp: CursorMap = {}
      this.readIncrementalFile(f, tmp)
      if (tmp[f]) cursors[f] = tmp[f]
    }
  }

  startWatching(onChange: (filePath: string) => void): void {
    const roots = this.getExistingRoots()
    if (roots.length > 0) {
      this.watcher = chokidar.watch(roots, {
        ignoreInitial: true,
        depth: 5,
        awaitWriteFinish: { stabilityThreshold: 250, pollInterval: 100 },
      })
      const handle = (filePath: string) => {
        if (filePath.endsWith('.jsonl')) onChange(filePath)
      }
      this.watcher.on('add', handle)
      this.watcher.on('change', handle)
    }

    this.sweepTimer = setInterval(() => onChange(''), 15000)
  }

  async stopWatching(): Promise<void> {
    if (this.sweepTimer) {
      clearInterval(this.sweepTimer)
      this.sweepTimer = null
    }
    if (this.watcher) {
      await this.watcher.close()
      this.watcher = null
    }
  }
}
