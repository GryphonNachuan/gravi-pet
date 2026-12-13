export type PetForm = 'egg' | 'bit' | 'byte'

export type PetFacing = 'left' | 'right'

export type PetAnim =
  | 'idle'
  | 'wobble'
  | 'hatch'
  | 'think'
  | 'work'
  | 'happy'
  | 'error'
  | 'sleep'
  | 'evolve'

export type AgentSource = 'antigravity' | 'claude-code' | 'codex'

export interface UsageEvent {
  id: string
  source: AgentSource
  sessionId: string
  model: string
  timestamp: string
  inputTokens: number
  cacheReadTokens: number
  cacheWriteTokens: number
  outputTokens: number
  toolsUsed?: string[]
}

export type ActivityKind =
  | 'session_start'
  | 'thinking'
  | 'tool_start'
  | 'tool_end'
  | 'error'
  | 'done'
  | 'need_approval'

export interface ActivityEvent {
  source: AgentSource
  sessionId: string
  kind: ActivityKind
  toolName?: string
  error?: string
  timestamp: number
}

export interface SpriteEntry {
  src: string
  frameWidth: number
  frameHeight: number
  frames: number
  fps: number
  loop: boolean
}

export type SpriteManifest = Record<PetForm, Partial<Record<PetAnim, SpriteEntry>>>

export interface XpHistoryItem {
  id: string
  source?: AgentSource
  timestamp: string
  model: string
  xp: number
  inputTokens: number
  cacheReadTokens: number
  outputTokens: number
}

export interface SourceStats {
  xp: number
  requests: number
  outputTokens: number
}

export interface PetSaveData {
  name: string
  form: PetForm
  totalXp: number
  level: number
  pendingEvolution: PetForm | null
  totals: {
    inputTokens: number
    cacheReadTokens: number
    outputTokens: number
    requests: number
  }
  bySource: Record<AgentSource, SourceStats>
  today: {
    date: string
    xp: number
    inputTokens: number
    cacheReadTokens: number
    outputTokens: number
    requests: number
  }
  toolCounts: {
    terminal: number
    browser: number
    files: number
    other: number
  }
  recentEvents: XpHistoryItem[]
  createdAt: string
  updatedAt: string
}

export interface PlatformHookState {
  source: AgentSource
  installed: boolean
  detected: boolean
  configPath: string
  note?: string
}

export interface HookStatus {
  installed: boolean
  configPath: string
  relayPath: string
  serverPort: number
  platforms: Record<AgentSource, PlatformHookState>
}

export interface PetSnapshot extends PetSaveData {
  xpInLevel: number
  xpForNextLevel: number
  levelProgress: number
  cacheHitRate: number
  efficiencyGrade: 'S' | 'A' | 'B' | 'C'
  lastActivity?: {
    kind: ActivityKind
    toolName?: string
    timestamp: number
  } | null
}

export interface PetCommand {
  type: 'set-form' | 'set-anim' | 'play-once' | 'set-facing' | 'play-hatch' | 'play-evolve' | 'toast' | 'xp-gain'
  form?: PetForm
  anim?: PetAnim
  /** When type === 'play-once', optional persistent state to resume after the one-shot finishes */
  afterAnim?: PetAnim
  facing?: PetFacing
  text?: string
  deltaXp?: number
}

export interface GraviApi {
  setIgnoreMouseEvents: (ignore: boolean) => void
  dragMove: (dx: number, dy: number) => void
  dragEnd: () => void
  openContextMenu: (state: { form: PetForm; anim: PetAnim }) => void
  openDashboard: () => void
  getSnapshot: () => Promise<PetSnapshot>
  syncHistory: () => Promise<PetSnapshot>
  resetAsEgg: () => Promise<PetSnapshot>
  scanNow: () => Promise<PetSnapshot>
  triggerEvolution: () => Promise<PetSnapshot>
  completeEvolution: (newForm: PetForm) => Promise<PetSnapshot>
  getHookStatus: () => Promise<HookStatus>
  installHooks: (source?: AgentSource) => Promise<HookStatus>
  uninstallHooks: (source?: AgentSource) => Promise<HookStatus>
  simulateActivity: (kind: ActivityKind, toolName?: string) => Promise<void>
  getAutoLaunch: () => Promise<boolean>
  setAutoLaunch: (enabled: boolean) => Promise<boolean>
  onCommand: (cb: (cmd: PetCommand) => void) => () => void
  onSnapshot: (cb: (snap: PetSnapshot) => void) => () => void
}
