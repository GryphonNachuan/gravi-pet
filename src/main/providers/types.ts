import type { AgentSource, UsageEvent } from '@shared/types'
import type { CursorMap } from '../store'

export interface ScanResult {
  events: UsageEvent[]
  filesScanned: number
}

export interface AgentProvider {
  readonly source: AgentSource
  discover(): string[]
  scanIncremental(cursors: CursorMap): ScanResult
  markAllAtEnd(cursors: CursorMap): void
  startWatching(onChange: (filePath: string) => void): void
  stopWatching(): Promise<void>
}
