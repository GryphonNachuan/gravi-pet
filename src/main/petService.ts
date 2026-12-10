import type { PetCommand, PetForm, PetSnapshot } from '@shared/types'
import { applyUsageEvent, buildSnapshot, createInitialSave } from '@shared/progression'
import { SaveStore } from './store'
import { AntigravityProvider } from './providers/antigravity'

export interface PetServiceHooks {
  onSnapshot: (snap: PetSnapshot) => void
  onPetCommand: (cmd: PetCommand) => void
}

export class PetService {
  private readonly store: SaveStore
  private readonly provider: AntigravityProvider
  private readonly hooks: PetServiceHooks
  private scanQueued = false

  constructor(hooks: PetServiceHooks) {
    this.hooks = hooks
    this.store = new SaveStore()
    this.provider = new AntigravityProvider()
  }

  start(): void {
    // First launch: sync existing Antigravity history automatically so user sees their real stats immediately
    // (User can always click "重置为数码蛋" in dashboard to start fresh from Lv.1 Egg!)
    if (!this.store.hasExistingSaveFile()) {
      this.syncHistoryInternal(false)
    } else {
      this.scanIncremental(false)
    }

    this.provider.startWatching(() => {
      this.scheduleScan()
    })
  }

  async stop(): Promise<void> {
    await this.provider.stopWatching()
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
    return buildSnapshot(this.store.getSave())
  }

  scanIncremental(emitFeedback = true): PetSnapshot {
    const cursors = this.store.getCursors()
    const { events } = this.provider.scanIncremental(cursors)
    if (events.length === 0) {
      return this.getSnapshot()
    }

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
    const snap = buildSnapshot(save)
    this.hooks.onSnapshot(snap)

    if (emitFeedback && totalDeltaXp > 0) {
      if (unlockedEvolution) {
        const label = unlockedEvolution === 'bit' ? '🥚 可以孵化啦！点开面板进化' : '✨ 可以进化成长期啦！'
        this.hooks.onPetCommand({ type: 'toast', text: label })
      } else if (leveledUp) {
        this.hooks.onPetCommand({ type: 'xp-gain', deltaXp: totalDeltaXp, text: `🎉 升级！Lv.${snap.level} (+${totalDeltaXp} XP)` })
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

    const cursors = this.store.getCursors()
    const { events } = this.provider.scanIncremental(cursors)
    for (const ev of events) {
      applyUsageEvent(fresh, ev)
    }

    // If synced history already reached >= Lv.5 / Lv.15, keep form at egg/bit with pendingEvolution ready,
    // OR let user experience evolution by clicking "孵化/进化" button!
    this.store.flushSave()
    this.store.flushCursors()
    const snap = buildSnapshot(fresh)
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
    this.provider.markAllAtEnd(cursors)
    this.store.flushCursors()

    const snap = buildSnapshot(fresh)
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
    // Check if another evolution is immediately ready (e.g. Lv.18 hatched egg -> bit, now ready for byte!)
    if (newForm === 'bit' && save.level >= 15) {
      save.pendingEvolution = 'byte'
    } else {
      save.pendingEvolution = null
    }
    save.updatedAt = new Date().toISOString()
    this.store.flushSave()
    const snap = buildSnapshot(save)
    this.hooks.onSnapshot(snap)
    return snap
  }
}
