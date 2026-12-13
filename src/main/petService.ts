import type { ActivityEvent, AgentSource, HookStatus, PetCommand, PetForm, PetSnapshot, UsageEvent } from '@shared/types'
import { applyUsageEvent, buildSnapshot, createInitialSave } from '@shared/progression'
import { SaveStore } from './store'
import type { AgentProvider } from './providers/types'
import { AntigravityProvider } from './providers/antigravity'
import { ClaudeCodeProvider } from './providers/claudeCode'
import { CodexProvider } from './providers/codex'
import { HookServer, type ControlHandlers } from './hookServer'
import { getHookStatus, installPlatformHooks, uninstallPlatformHooks } from './hookInstaller'

export interface PetServiceHooks {
  onSnapshot: (snap: PetSnapshot) => void
  onPetCommand: (cmd: PetCommand) => void
}

const THINK_TIMEOUT_MS = 180_000
const WORK_TIMEOUT_MS = 300_000
const SLEEP_IDLE_MS = 15 * 60 * 1000

function describeToolBubble(toolName?: string): string | null {
  if (!toolName) return null
  const t = toolName.toLowerCase()
  if (t.includes('command') || t.includes('terminal')) return '⌨️ 运行终端命令...'
  if (t.includes('browser') || t.includes('web')) return '🔭 探索网页中...'
  if (t.includes('write') || t.includes('edit')) return '✏️ 编写代码中...'
  if (t.includes('read') || t.includes('search') || t.includes('grep')) return '🔍 查阅代码...'
  return `🔧 ${toolName}`
}

export class PetService {
  private readonly store: SaveStore
  private readonly providers: AgentProvider[]
  private readonly hookServer: HookServer
  private readonly hooks: PetServiceHooks
  private scanQueued = false
  private lastActivity: PetSnapshot['lastActivity'] = null
  private lastActiveAt = Date.now()
  private isSleeping = false
  private actionFallbackTimer: ReturnType<typeof setTimeout> | null = null
  private sleepCheckTimer: ReturnType<typeof setInterval> | null = null

  constructor(hooks: PetServiceHooks) {
    this.hooks = hooks
    this.store = new SaveStore()
    this.providers = [
      new AntigravityProvider(),
      new ClaudeCodeProvider(),
      new CodexProvider(),
    ]
    this.hookServer = new HookServer(
      (ev) => this.handleActivity(ev),
      () => this.scheduleScan()
    )
  }

  setControlHandlers(handlers: ControlHandlers): void {
    this.hookServer.setControlHandlers(handlers)
  }

  async start(): Promise<void> {
    await this.hookServer.start()

    if (!this.store.hasExistingSaveFile()) {
      this.syncHistoryInternal(false)
    } else {
      this.scanIncremental(false)
    }

    for (const provider of this.providers) {
      provider.startWatching(() => {
        this.scheduleScan()
      })
    }

    // Check every 60s if Gravi has been idle for 15+ minutes -> fall asleep
    this.sleepCheckTimer = setInterval(() => {
      if (!this.isSleeping && Date.now() - this.lastActiveAt >= SLEEP_IDLE_MS) {
        this.isSleeping = true
        this.hooks.onPetCommand({ type: 'set-anim', anim: 'sleep' })
      }
    }, 60_000)
  }

  async stop(): Promise<void> {
    if (this.actionFallbackTimer) clearTimeout(this.actionFallbackTimer)
    if (this.sleepCheckTimer) clearInterval(this.sleepCheckTimer)
    for (const provider of this.providers) {
      await provider.stopWatching()
    }
    await this.hookServer.stop()
  }

  getHookStatus(): HookStatus {
    return getHookStatus(this.hookServer.getPort())
  }

  installHooks(source: AgentSource = 'antigravity'): HookStatus {
    const status = installPlatformHooks(source, this.hookServer.getPort())
    this.hooks.onPetCommand({ type: 'toast', text: `⚡ ${source} Hooks 已安装！` })
    return status
  }

  uninstallHooks(source: AgentSource = 'antigravity'): HookStatus {
    const status = uninstallPlatformHooks(source, this.hookServer.getPort())
    this.hooks.onPetCommand({ type: 'toast', text: `${source} Hooks 已卸载` })
    return status
  }

  private clearActionFallback(): void {
    if (this.actionFallbackTimer) {
      clearTimeout(this.actionFallbackTimer)
      this.actionFallbackTimer = null
    }
  }

  private scheduleIdleFallback(ms: number): void {
    this.clearActionFallback()
    this.actionFallbackTimer = setTimeout(() => {
      this.actionFallbackTimer = null
      this.hooks.onPetCommand({ type: 'set-anim', anim: 'idle' })
    }, ms)
  }

  handleActivity(ev: ActivityEvent): void {
    this.lastActiveAt = Date.now()
    this.isSleeping = false
    this.lastActivity = {
      kind: ev.kind,
      toolName: ev.toolName,
      timestamp: ev.timestamp,
    }
    this.hooks.onSnapshot(this.getSnapshot())

    switch (ev.kind) {
      case 'session_start':
        this.clearActionFallback()
        this.hooks.onPetCommand({ type: 'play-once', anim: 'happy', afterAnim: 'idle' })
        this.hooks.onPetCommand({ type: 'toast', text: '👋 新对话开始！' })
        break
      case 'thinking':
        this.hooks.onPetCommand({ type: 'set-anim', anim: 'think' })
        this.scheduleIdleFallback(THINK_TIMEOUT_MS)
        break
      case 'tool_start': {
        this.hooks.onPetCommand({ type: 'set-anim', anim: 'work' })
        const label = describeToolBubble(ev.toolName)
        if (label) this.hooks.onPetCommand({ type: 'toast', text: label })
        this.scheduleIdleFallback(WORK_TIMEOUT_MS)
        break
      }
      case 'tool_end':
        // Stay attentive in thinking while model processes tool output
        this.hooks.onPetCommand({ type: 'set-anim', anim: 'think' })
        this.scheduleIdleFallback(THINK_TIMEOUT_MS)
        break
      case 'error':
        // Mid-task tool error: play dizzy error once, then resume thinking while agent handles the error
        this.hooks.onPetCommand({ type: 'play-once', anim: 'error', afterAnim: 'think' })
        this.hooks.onPetCommand({ type: 'toast', text: '😵 工具报错了！' })
        this.scheduleIdleFallback(THINK_TIMEOUT_MS)
        break
      case 'done':
        this.clearActionFallback()
        this.hooks.onPetCommand({ type: 'play-once', anim: 'happy', afterAnim: 'idle' })
        this.hooks.onPetCommand({ type: 'toast', text: '✅ 任务完成！' })
        break
      case 'need_approval':
        this.clearActionFallback()
        this.hooks.onPetCommand({ type: 'set-anim', anim: 'think' })
        this.hooks.onPetCommand({ type: 'toast', text: '⚠️ 需要你的确认！' })
        break
    }
  }

  private scheduleScan(): void {
    if (this.scanQueued) return
    this.scanQueued = true
    setTimeout(() => {
      this.scanQueued = false
      this.scanIncremental(true)
    }, 300)
  }

  getSnapshot(): PetSnapshot {
    return {
      ...buildSnapshot(this.store.getSave()),
      lastActivity: this.lastActivity,
    }
  }

  private scanAllProviders(): UsageEvent[] {
    const cursors = this.store.getCursors()
    const all: UsageEvent[] = []
    for (const provider of this.providers) {
      all.push(...provider.scanIncremental(cursors).events)
    }
    all.sort((a, b) => a.timestamp.localeCompare(b.timestamp))
    return all
  }

  scanIncremental(emitFeedback = true): PetSnapshot {
    const events = this.scanAllProviders()
    if (events.length === 0) {
      return this.getSnapshot()
    }

    this.lastActiveAt = Date.now()
    this.isSleeping = false

    const save = this.store.getSave()
    let totalDeltaXp = 0
    let leveledUp = false
    let unlockedEvolution: PetForm | null = null

    for (const ev of events) {
      const res = applyUsageEvent(save, ev)
      totalDeltaXp += res.deltaXp
      if (res.leveledUp) leveledUp = true
      if (res.unlockedEvolution) unlockedEvolution = res.unlockedEvolution
    }

    this.store.flushSave()
    this.store.flushCursors()
    const snap = this.getSnapshot()
    this.hooks.onSnapshot(snap)

    if (emitFeedback && totalDeltaXp > 0) {
      if (unlockedEvolution) {
        const label = unlockedEvolution === 'bit' ? '🥚 可以孵化啦！点开面板进化' : '✨ 可以进化成长期啦！'
        this.hooks.onPetCommand({ type: 'toast', text: label })
      } else if (leveledUp) {
        this.hooks.onPetCommand({
          type: 'xp-gain',
          deltaXp: totalDeltaXp,
          text: `🎉 升级！Lv.${snap.level} (+${totalDeltaXp} XP)`,
        })
      } else {
        this.hooks.onPetCommand({ type: 'xp-gain', deltaXp: totalDeltaXp, text: `+${totalDeltaXp} XP` })
      }
    }

    return snap
  }

  private syncHistoryInternal(emitFeedback: boolean): PetSnapshot {
    const fresh = createInitialSave()
    this.store.setSave(fresh)
    this.store.clearCursors()

    const events = this.scanAllProviders()
    for (const ev of events) {
      applyUsageEvent(fresh, ev)
    }

    this.store.flushSave()
    this.store.flushCursors()
    const snap = this.getSnapshot()
    this.hooks.onSnapshot(snap)
    this.hooks.onPetCommand({ type: 'set-form', form: snap.form })
    if (emitFeedback) {
      this.hooks.onPetCommand({
        type: 'toast',
        text: `📊 已同步历史：Lv.${snap.level} (${snap.totalXp.toLocaleString()} XP)`,
      })
    }
    return snap
  }

  syncHistory(): PetSnapshot {
    return this.syncHistoryInternal(true)
  }

  resetAsEgg(): PetSnapshot {
    const fresh = createInitialSave()
    this.store.setSave(fresh)
    this.store.clearCursors()
    const cursors = this.store.getCursors()
    for (const provider of this.providers) {
      provider.markAllAtEnd(cursors)
    }
    this.store.flushCursors()

    const snap = this.getSnapshot()
    this.hooks.onSnapshot(snap)
    this.hooks.onPetCommand({ type: 'set-form', form: 'egg' })
    this.hooks.onPetCommand({ type: 'toast', text: '🥚 已重置为数码蛋，等待新 Token 喂养！' })
    return snap
  }

  triggerEvolution(): PetSnapshot {
    const save = this.store.getSave()
    if (save.form === 'egg' && save.pendingEvolution === 'bit') {
      this.hooks.onPetCommand({ type: 'play-hatch' })
    } else if (save.form === 'bit' && save.pendingEvolution === 'byte') {
      this.hooks.onPetCommand({ type: 'play-evolve' })
    }
    return this.getSnapshot()
  }

  completeEvolution(newForm: PetForm): PetSnapshot {
    const save = this.store.getSave()
    save.form = newForm
    if (newForm === 'bit' && save.level >= 15) {
      save.pendingEvolution = 'byte'
    } else {
      save.pendingEvolution = null
    }
    save.updatedAt = new Date().toISOString()
    this.store.flushSave()
    const snap = this.getSnapshot()
    this.hooks.onSnapshot(snap)
    return snap
  }
}
