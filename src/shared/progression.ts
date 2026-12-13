import type { PetForm, PetSaveData, PetSnapshot, UsageEvent } from './types'

export const LEVEL_HATCH = 5
export const LEVEL_BYTE = 15

export function todayDateStr(now = new Date()): string {
  const y = now.getFullYear()
  const m = String(now.getMonth() + 1).padStart(2, '0')
  const d = String(now.getDate()).padStart(2, '0')
  return `${y}-${m}-${d}`
}

export function createInitialSave(now = new Date()): PetSaveData {
  const iso = now.toISOString()
  return {
    name: 'Gravi',
    form: 'egg',
    totalXp: 0,
    level: 1,
    pendingEvolution: null,
    totals: {
      inputTokens: 0,
      cacheReadTokens: 0,
      outputTokens: 0,
      requests: 0,
    },
    bySource: {
      antigravity: { xp: 0, requests: 0, outputTokens: 0 },
      'claude-code': { xp: 0, requests: 0, outputTokens: 0 },
      codex: { xp: 0, requests: 0, outputTokens: 0 },
    },
    today: {
      date: todayDateStr(now),
      xp: 0,
      inputTokens: 0,
      cacheReadTokens: 0,
      outputTokens: 0,
      requests: 0,
    },
    toolCounts: {
      terminal: 0,
      browser: 0,
      files: 0,
      other: 0,
    },
    recentEvents: [],
    createdAt: iso,
    updatedAt: iso,
  }
}

/**
 * Weighted XP from a single model call.
 * Note: In Antigravity transcripts, `input_tokens` is uncached input and `cache_read_tokens` is separate.
 */
export function computeUsageXp(ev: Pick<UsageEvent, 'inputTokens' | 'cacheReadTokens' | 'outputTokens'>): number {
  const raw = ev.outputTokens * 1.0 + ev.inputTokens * 0.2 + ev.cacheReadTokens * 0.02
  return Math.max(1, Math.ceil(raw))
}

/**
 * Cumulative XP required to reach `level` (Lv 1 = 0 XP).
 */
export function cumulativeXpForLevel(level: number): number {
  if (level <= 1) return 0
  // Sum of per-level costs 100 * k^1.8 for k = 1 .. level-1
  let total = 0
  for (let k = 1; k < level; k++) {
    total += Math.floor(100 * Math.pow(k, 1.8))
  }
  return total
}

export function computeLevelInfo(totalXp: number): {
  level: number
  xpInLevel: number
  xpForNextLevel: number
  levelProgress: number
} {
  let level = 1
  let spent = 0
  while (true) {
    const cost = Math.floor(100 * Math.pow(level, 1.8))
    if (totalXp < spent + cost) {
      return {
        level,
        xpInLevel: totalXp - spent,
        xpForNextLevel: cost,
        levelProgress: cost > 0 ? Math.min(1, (totalXp - spent) / cost) : 0,
      }
    }
    spent += cost
    level++
  }
}

export function expectedFormForLevel(level: number): PetForm {
  if (level >= LEVEL_BYTE) return 'byte'
  if (level >= LEVEL_HATCH) return 'bit'
  return 'egg'
}

function classifyTool(toolName: string): keyof PetSaveData['toolCounts'] {
  const t = toolName.toLowerCase()
  if (t.includes('command') || t.includes('terminal') || t.includes('shell')) return 'terminal'
  if (t.includes('browser') || t.includes('web') || t.includes('url')) return 'browser'
  if (t.includes('file') || t.includes('edit') || t.includes('write') || t.includes('read')) return 'files'
  return 'other'
}

export interface ApplyResult {
  deltaXp: number
  leveledUp: boolean
  oldLevel: number
  newLevel: number
  unlockedEvolution: PetForm | null
}

export function applyUsageEvent(save: PetSaveData, ev: UsageEvent, now = new Date()): ApplyResult {
  const deltaXp = computeUsageXp(ev)
  const oldLevel = save.level
  const today = todayDateStr(now)

  if (save.today.date !== today) {
    save.today = { date: today, xp: 0, inputTokens: 0, cacheReadTokens: 0, outputTokens: 0, requests: 0 }
  }

  save.totalXp += deltaXp
  const lvl = computeLevelInfo(save.totalXp)
  save.level = lvl.level

  save.totals.inputTokens += ev.inputTokens
  save.totals.cacheReadTokens += ev.cacheReadTokens
  save.totals.outputTokens += ev.outputTokens
  save.totals.requests += 1

  if (!save.bySource) {
    save.bySource = {
      antigravity: { xp: 0, requests: 0, outputTokens: 0 },
      'claude-code': { xp: 0, requests: 0, outputTokens: 0 },
      codex: { xp: 0, requests: 0, outputTokens: 0 },
    }
  }
  const srcStats = save.bySource[ev.source] ?? { xp: 0, requests: 0, outputTokens: 0 }
  srcStats.xp += deltaXp
  srcStats.requests += 1
  srcStats.outputTokens += ev.outputTokens
  save.bySource[ev.source] = srcStats

  // Only count into "today" if event happened today
  const evDate = ev.timestamp ? todayDateStr(new Date(ev.timestamp)) : today
  if (evDate === today) {
    save.today.xp += deltaXp
    save.today.inputTokens += ev.inputTokens
    save.today.cacheReadTokens += ev.cacheReadTokens
    save.today.outputTokens += ev.outputTokens
    save.today.requests += 1
  }

  if (ev.toolsUsed) {
    for (const tool of ev.toolsUsed) {
      save.toolCounts[classifyTool(tool)] += 1
    }
  }

  save.recentEvents.unshift({
    id: ev.id,
    source: ev.source,
    timestamp: ev.timestamp,
    model: ev.model,
    xp: deltaXp,
    inputTokens: ev.inputTokens,
    cacheReadTokens: ev.cacheReadTokens,
    outputTokens: ev.outputTokens,
  })
  if (save.recentEvents.length > 25) {
    save.recentEvents.length = 25
  }

  // Check if next evolution step is unlocked
  let unlockedEvolution: PetForm | null = null
  if (save.form === 'egg' && save.level >= LEVEL_HATCH && save.pendingEvolution !== 'bit') {
    save.pendingEvolution = 'bit'
    unlockedEvolution = 'bit'
  } else if (save.form === 'bit' && save.level >= LEVEL_BYTE && save.pendingEvolution !== 'byte') {
    save.pendingEvolution = 'byte'
    unlockedEvolution = 'byte'
  }

  save.updatedAt = now.toISOString()

  return {
    deltaXp,
    leveledUp: save.level > oldLevel,
    oldLevel,
    newLevel: save.level,
    unlockedEvolution,
  }
}

export function buildSnapshot(save: PetSaveData): PetSnapshot {
  const lvl = computeLevelInfo(save.totalXp)
  const totalPromptTokens = save.totals.inputTokens + save.totals.cacheReadTokens
  const hitRate = totalPromptTokens > 0 ? save.totals.cacheReadTokens / totalPromptTokens : 0
  const efficiencyGrade: PetSnapshot['efficiencyGrade'] =
    hitRate >= 0.7 ? 'S' : hitRate >= 0.5 ? 'A' : hitRate >= 0.25 ? 'B' : 'C'

  return {
    ...save,
    level: lvl.level,
    xpInLevel: lvl.xpInLevel,
    xpForNextLevel: lvl.xpForNextLevel,
    levelProgress: lvl.levelProgress,
    cacheHitRate: hitRate,
    efficiencyGrade,
  }
}
