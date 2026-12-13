import { closeSync, existsSync, openSync, readdirSync, readSync, statSync } from 'node:fs'
import { homedir } from 'node:os'
import { basename, join } from 'node:path'
import chokidar, { type FSWatcher } from 'chokidar'
import type { UsageEvent } from '@shared/types'
import type { CursorMap } from '../store'
import type { AgentProvider, ScanResult } from './types'

interface ClaudeMessageUsage {
  input_tokens?: number
  output_tokens?: number
  cache_read_input_tokens?: number
  cache_creation_input_tokens?: number
}

interface ClaudeContentBlock {
  type?: string
  name?: string
}

interface RawClaudeLine {
  type?: string
  timestamp?: string
  sessionId?: string
  requestId?: string
  uuid?: string
  message?: {
    id?: string
    model?: string
    usage?: ClaudeMessageUsage
    content?: ClaudeContentBlock[]
  }
}

export class ClaudeCodeProvider implements AgentProvider {
  readonly source = 'claude-code' as const
  private readonly projectRoots: string[]
  private watcher: FSWatcher | null = null
  private sweepTimer: ReturnType<typeof setInterval> | null = null

  constructor(customRoots?: string[]) {
    this.projectRoots = customRoots ?? [
      join(homedir(), '.claude', 'projects'),
      join(homedir(), '.config', 'claude', 'projects'),
    ]
  }

  private getExistingRoots(): string[] {
    return this.projectRoots.filter((r) => existsSync(r))
  }

  private walkJsonl(dir: string, out: string[], depth = 0): void {
    if (depth > 4) return
    let entries
    try {
      entries = readdirSync(dir, { withFileTypes: true })
    } catch {
      return
    }
    for (const ent of entries) {
      const full = join(dir, ent.name)
      if (ent.isDirectory()) {
        this.walkJsonl(full, out, depth + 1)
      } else if (ent.isFile() && ent.name.endsWith('.jsonl')) {
        out.push(full)
      }
    }
  }

  discover(): string[] {
    const found: string[] = []
    for (const root of this.getExistingRoots()) {
      this.walkJsonl(root, found)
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

    const prev = cursors[filePath] ?? { byteOffset: 0, lastStepIndex: 0, seenIds: [] }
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
    const seen = new Set<string>(prev.seenIds ?? [])
    const events: UsageEvent[] = []
    let lineCounter = prev.lastStepIndex

    for (const line of text.split('\n')) {
      const trimmed = line.trim()
      if (!trimmed) continue
      lineCounter++
      let row: RawClaudeLine
      try {
        row = JSON.parse(trimmed) as RawClaudeLine
      } catch {
        continue
      }
      if (row.type !== 'assistant') continue
      const usage = row.message?.usage
      if (!usage) continue

      const inputTokens = typeof usage.input_tokens === 'number' ? usage.input_tokens : 0
      const outputTokens = typeof usage.output_tokens === 'number' ? usage.output_tokens : 0
      const cacheReadTokens =
        typeof usage.cache_read_input_tokens === 'number' ? usage.cache_read_input_tokens : 0
      const cacheWriteTokens =
        typeof usage.cache_creation_input_tokens === 'number' ? usage.cache_creation_input_tokens : 0
      if (inputTokens === 0 && outputTokens === 0 && cacheReadTokens === 0) continue

      // Deduplicate streaming chunks sharing the same message.id + requestId (ccusage pattern)
      const dedupKey =
        row.message?.id && row.requestId
          ? `${row.message.id}:${row.requestId}`
          : row.uuid ?? `${basename(filePath)}:${lineCounter}`
      if (seen.has(dedupKey)) continue
      seen.add(dedupKey)

      const toolsUsed = Array.isArray(row.message?.content)
        ? row.message!.content
            .filter((b) => b?.type === 'tool_use' && typeof b.name === 'string')
            .map((b) => b.name!)
        : undefined

      events.push({
        id: `claude-code:${dedupKey}`,
        source: 'claude-code',
        sessionId: row.sessionId ?? basename(filePath, '.jsonl'),
        model: row.message?.model ?? 'claude',
        timestamp: row.timestamp ?? new Date().toISOString(),
        inputTokens,
        cacheReadTokens,
        cacheWriteTokens,
        outputTokens,
        toolsUsed,
      })
    }

    const seenArr = Array.from(seen)
    cursors[filePath] = {
      byteOffset: prev.byteOffset + consumedBytes,
      lastStepIndex: lineCounter,
      seenIds: seenArr.length > 600 ? seenArr.slice(-600) : seenArr,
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
        depth: 4,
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
