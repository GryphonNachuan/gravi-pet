import { closeSync, existsSync, openSync, readdirSync, readSync, statSync } from 'node:fs'
import { homedir } from 'node:os'
import { basename, dirname, join } from 'node:path'
import chokidar, { type FSWatcher } from 'chokidar'
import type { UsageEvent } from '@shared/types'
import type { CursorMap } from '../store'
import type { AgentProvider, ScanResult } from './types'

interface RawTranscriptLine {
  step_index?: number
  type?: string
  model?: string
  created_at?: string
  input_tokens?: number
  cache_read_tokens?: number
  cache_write_tokens?: number
  output_tokens?: number
  tool_calls?: Array<{ name?: string }>
}

const APP_DATA_DIRS = ['antigravity', 'antigravity-cli', 'antigravity-ide']

export class AntigravityProvider implements AgentProvider {
  readonly source = 'antigravity' as const
  private readonly geminiRoot: string
  private watcher: FSWatcher | null = null
  private sweepTimer: ReturnType<typeof setInterval> | null = null

  constructor(geminiRoot?: string) {
    this.geminiRoot = geminiRoot ?? join(homedir(), '.gemini')
  }

  private getBrainDirs(): string[] {
    return APP_DATA_DIRS
      .map((d) => join(this.geminiRoot, d, 'brain'))
      .filter((dir) => existsSync(dir))
  }

  discover(): string[] {
    const found: string[] = []
    for (const brainDir of this.getBrainDirs()) {
      let entries: string[]
      try {
        entries = readdirSync(brainDir)
      } catch {
        continue
      }
      for (const convId of entries) {
        const logPath = join(brainDir, convId, '.system_generated', 'logs', 'transcript_full.jsonl')
        if (existsSync(logPath)) {
          found.push(logPath)
        }
      }
    }
    return found
  }

  private extractConversationId(logPath: string): string {
    // .../<app>/brain/<convId>/.system_generated/logs/transcript_full.jsonl
    return basename(dirname(dirname(dirname(logPath))))
  }

  private readIncrementalFile(filePath: string, cursors: CursorMap): UsageEvent[] {
    let size = 0
    try {
      size = statSync(filePath).size
    } catch {
      return []
    }

    const prev = cursors[filePath] ?? { byteOffset: 0, lastStepIndex: -1 }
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
        } catch {
          // ignore
        }
      }
    }

    if (bytesRead <= 0) return []

    // Only consume up to the last complete newline so partial writes are retried next time
    const slice = buf.subarray(0, bytesRead)
    const lastNl = slice.lastIndexOf(0x0a)
    if (lastNl < 0) return []

    const consumedBytes = lastNl + 1
    const text = slice.subarray(0, consumedBytes).toString('utf8')
    const convId = this.extractConversationId(filePath)
    const events: UsageEvent[] = []
    let maxStep = prev.lastStepIndex

    for (const line of text.split('\n')) {
      const trimmed = line.trim()
      if (!trimmed) continue
      let row: RawTranscriptLine
      try {
        row = JSON.parse(trimmed) as RawTranscriptLine
      } catch {
        continue
      }
      if (row.type !== 'PLANNER_RESPONSE') continue
      const inputTokens = typeof row.input_tokens === 'number' ? row.input_tokens : 0
      const outputTokens = typeof row.output_tokens === 'number' ? row.output_tokens : 0
      const cacheReadTokens = typeof row.cache_read_tokens === 'number' ? row.cache_read_tokens : 0
      const cacheWriteTokens = typeof row.cache_write_tokens === 'number' ? row.cache_write_tokens : 0
      if (inputTokens === 0 && outputTokens === 0) continue

      const stepIdx = typeof row.step_index === 'number' ? row.step_index : maxStep + 1
      if (stepIdx <= prev.lastStepIndex) continue
      if (stepIdx > maxStep) maxStep = stepIdx

      const toolsUsed = Array.isArray(row.tool_calls)
        ? row.tool_calls.map((t) => t?.name).filter((n): n is string => typeof n === 'string' && n.length > 0)
        : undefined

      events.push({
        id: `antigravity:${convId}:${stepIdx}`,
        source: 'antigravity',
        sessionId: convId,
        model: typeof row.model === 'string' ? row.model : 'unknown',
        timestamp: typeof row.created_at === 'string' ? row.created_at : new Date().toISOString(),
        inputTokens,
        cacheReadTokens,
        cacheWriteTokens,
        outputTokens,
        toolsUsed,
      })
    }

    cursors[filePath] = {
      byteOffset: prev.byteOffset + consumedBytes,
      lastStepIndex: maxStep,
    }
    return events
  }

  scanIncremental(cursors: CursorMap): ScanResult {
    const files = this.discover()
    const events: UsageEvent[] = []
    for (const file of files) {
      events.push(...this.readIncrementalFile(file, cursors))
    }
    events.sort((a, b) => a.timestamp.localeCompare(b.timestamp))
    return { events, filesScanned: files.length }
  }

  markAllAtEnd(cursors: CursorMap): void {
    const files = this.discover()
    for (const file of files) {
      try {
        const size = statSync(file).size
        cursors[file] = { byteOffset: size, lastStepIndex: Number.MAX_SAFE_INTEGER - 1 }
        // Better: scan once to learn exact max step_index without crediting XP
        const tempCursors: CursorMap = {}
        this.readIncrementalFile(file, tempCursors)
        cursors[file] = tempCursors[file] ?? { byteOffset: size, lastStepIndex: -1 }
      } catch {
        // ignore
      }
    }
  }

  startWatching(onChange: (filePath: string) => void): void {
    const roots = this.getBrainDirs()
    if (roots.length > 0) {
      this.watcher = chokidar.watch(roots, {
        ignoreInitial: true,
        depth: 4,
        awaitWriteFinish: { stabilityThreshold: 250, pollInterval: 100 },
      })
      const handle = (filePath: string) => {
        if (filePath.endsWith('transcript_full.jsonl')) {
          onChange(filePath)
        }
      }
      this.watcher.on('add', handle)
      this.watcher.on('change', handle)
    }

    // Periodic lightweight sweep every 12s to catch brand-new app dirs or missed fs events
    this.sweepTimer = setInterval(() => {
      onChange('')
    }, 12000)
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
