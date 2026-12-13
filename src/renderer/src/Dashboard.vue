<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from 'vue'
import type { AgentSource, HookStatus, PetForm, PetSnapshot } from '@shared/types'

const SOURCE_META: Array<{ id: AgentSource; label: string }> = [
  { id: 'antigravity', label: 'Antigravity' },
  { id: 'claude-code', label: 'Claude Code' },
  { id: 'codex', label: 'Codex' },
]

const api = window.graviApi
const snap = ref<PetSnapshot | null>(null)
const hookStatus = ref<HookStatus | null>(null)
const autoLaunch = ref(false)
const busy = ref(false)
let unsub: (() => void) | null = null

const FORM_LABEL: Record<PetForm, string> = {
  egg: '数码蛋 · Digitama',
  bit: '幼年期 · Gravi Bit',
  byte: '成长期 · Gravi Byte',
}

const formPreviewSrc = computed(() => {
  const f = snap.value?.form ?? 'egg'
  return `./sprites/${f}/idle.png`
})

const totalToolCalls = computed(() => {
  if (!snap.value) return 0
  const c = snap.value.toolCounts
  return c.terminal + c.browser + c.files + c.other
})

const branchHint = computed(() => {
  if (!snap.value || totalToolCalls.value === 0) return '均衡型 Gravi Core'
  const c = snap.value.toolCounts
  const max = Math.max(c.terminal, c.browser, c.files)
  if (max === 0 || max / totalToolCalls.value < 0.35) return '均衡型 Gravi Core'
  if (c.terminal === max) return '工程师 Gravi Kernel'
  if (c.browser === max) return '探险家 Gravi Voyager'
  return '书写者 Gravi Quill'
})

function fmtNum(n: number): string {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(2)}M`
  if (n >= 1_000) return `${(n / 1_000).toFixed(1)}K`
  return String(n)
}

function fmtTime(iso: string): string {
  try {
    return new Date(iso).toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit', second: '2-digit' })
  } catch {
    return ''
  }
}

async function runAction(fn: () => Promise<PetSnapshot>): Promise<void> {
  if (busy.value) return
  busy.value = true
  try {
    snap.value = await fn()
  } finally {
    busy.value = false
  }
}

async function togglePlatformHook(source: AgentSource): Promise<void> {
  if (busy.value || !hookStatus.value) return
  busy.value = true
  try {
    const isInstalled = hookStatus.value.platforms[source]?.installed
    hookStatus.value = isInstalled
      ? await api.uninstallHooks(source)
      : await api.installHooks(source)
  } finally {
    busy.value = false
  }
}

async function testHookSequence(): Promise<void> {
  await api.simulateActivity('thinking')
  setTimeout(() => api.simulateActivity('tool_start', 'run_command'), 1500)
  setTimeout(() => api.simulateActivity('done'), 3200)
}

async function toggleAutoLaunch(): Promise<void> {
  autoLaunch.value = await api.setAutoLaunch(!autoLaunch.value)
}

onMounted(async () => {
  snap.value = await window.graviApi.getSnapshot()
  hookStatus.value = await api.getHookStatus()
  autoLaunch.value = await api.getAutoLaunch()
  unsub = window.graviApi.onSnapshot((next) => {
    snap.value = next
  })
})

onUnmounted(() => {
  unsub?.()
})
</script>

<template>
  <div class="dash" v-if="snap">
    <section class="hero">
      <div class="avatar-box">
        <div
          class="sprite-thumb"
          :style="{ backgroundImage: `url(${formPreviewSrc})` }"
        />
      </div>
      <div class="hero-info">
        <div class="title-row">
          <h1>{{ snap.name }}</h1>
          <span class="badge-level">Lv.{{ snap.level }}</span>
          <span class="badge-grade">效率 {{ snap.efficiencyGrade }}</span>
        </div>
        <div class="form-name">{{ FORM_LABEL[snap.form] }}</div>
        <div class="xp-bar-wrap">
          <div class="xp-bar-fill" :style="{ width: `${Math.round(snap.levelProgress * 100)}%` }" />
        </div>
        <div class="xp-meta">
          <span>本级经验 {{ snap.xpInLevel.toLocaleString() }} / {{ snap.xpForNextLevel.toLocaleString() }} XP</span>
          <span>累计 {{ snap.totalXp.toLocaleString() }} XP</span>
        </div>
      </div>
    </section>

    <div v-if="snap.pendingEvolution" class="evo-banner">
      <div>
        <strong>{{ snap.pendingEvolution === 'bit' ? '🥚 数码蛋已准备好孵化！' : '✨ 已达到成长期进化条件！' }}</strong>
        <p>点击右侧按钮，在桌面观看完整的进化演出。</p>
      </div>
      <button class="btn-evo" @click="runAction(() => api.triggerEvolution())">
        {{ snap.pendingEvolution === 'bit' ? '立即孵化' : '立即进化' }}
      </button>
    </div>

    <section class="stats-grid">
      <div class="stat-card">
        <div class="stat-label">今日经验</div>
        <div class="stat-val cyan">+{{ snap.today.xp.toLocaleString() }}</div>
        <div class="stat-sub">{{ snap.today.requests }} 次调用</div>
      </div>
      <div class="stat-card">
        <div class="stat-label">累计输出 Token</div>
        <div class="stat-val gold">{{ fmtNum(snap.totals.outputTokens) }}</div>
        <div class="stat-sub">总输入 {{ fmtNum(snap.totals.inputTokens) }}</div>
      </div>
      <div class="stat-card">
        <div class="stat-label">缓存命中率</div>
        <div class="stat-val">{{ Math.round(snap.cacheHitRate * 100) }}%</div>
        <div class="stat-sub">命中 {{ fmtNum(snap.totals.cacheReadTokens) }}</div>
      </div>
    </section>

    <section class="panel" v-if="hookStatus">
      <div class="panel-header">
        <h2>⚡ 多平台 AI Agent 接入与实时 Hooks</h2>
        <div class="actions">
          <button @click="toggleAutoLaunch">{{ autoLaunch ? '✓ 开机自启：开' : '开机自启：关' }}</button>
          <button @click="testHookSequence">模拟联动</button>
        </div>
      </div>
      <div class="platform-list">
        <div v-for="s in SOURCE_META" :key="s.id" class="platform-row">
          <div class="platform-info">
            <span class="platform-name">{{ s.label }}</span>
            <span class="hook-badge" :class="{ on: hookStatus.platforms[s.id]?.installed }">
              {{ hookStatus.platforms[s.id]?.installed ? 'Hooks 已装' : (hookStatus.platforms[s.id]?.detected ? '已检测到目录' : '未检测到') }}
            </span>
          </div>
          <div class="platform-xp">
            {{ (snap.bySource?.[s.id]?.xp ?? 0).toLocaleString() }} XP · {{ snap.bySource?.[s.id]?.requests ?? 0 }} 次
          </div>
          <div class="actions">
            <button
              :class="hookStatus.platforms[s.id]?.installed ? 'danger' : 'primary'"
              :disabled="busy"
              @click="togglePlatformHook(s.id)"
            >
              {{ hookStatus.platforms[s.id]?.installed ? '卸载' : '安装 Hooks' }}
            </button>
          </div>
        </div>
      </div>
      <div v-if="snap.lastActivity" class="hook-last">
        最近实时事件：<strong>{{ snap.lastActivity.kind }}</strong>
        <span v-if="snap.lastActivity.toolName">({{ snap.lastActivity.toolName }})</span>
        · {{ fmtTime(new Date(snap.lastActivity.timestamp).toISOString()) }}
      </div>
    </section>

    <section class="panel">
      <div class="panel-header">
        <h2>工具调用分布（Lv.30 完全体分支倾向）</h2>
        <span class="branch-pill">当前倾向：{{ branchHint }}</span>
      </div>
      <div class="tool-bars">
        <div class="tool-row">
          <span>终端命令</span>
          <div class="bar"><div class="fill" :style="{ width: totalToolCalls ? `${(snap.toolCounts.terminal / totalToolCalls) * 100}%` : '0%' }" /></div>
          <span class="cnt">{{ snap.toolCounts.terminal }}</span>
        </div>
        <div class="tool-row">
          <span>文件读写</span>
          <div class="bar"><div class="fill cyan" :style="{ width: totalToolCalls ? `${(snap.toolCounts.files / totalToolCalls) * 100}%` : '0%' }" /></div>
          <span class="cnt">{{ snap.toolCounts.files }}</span>
        </div>
        <div class="tool-row">
          <span>浏览器</span>
          <div class="bar"><div class="fill gold" :style="{ width: totalToolCalls ? `${(snap.toolCounts.browser / totalToolCalls) * 100}%` : '0%' }" /></div>
          <span class="cnt">{{ snap.toolCounts.browser }}</span>
        </div>
        <div class="tool-row">
          <span>其他工具</span>
          <div class="bar"><div class="fill muted" :style="{ width: totalToolCalls ? `${(snap.toolCounts.other / totalToolCalls) * 100}%` : '0%' }" /></div>
          <span class="cnt">{{ snap.toolCounts.other }}</span>
        </div>
      </div>
    </section>

    <section class="panel">
      <div class="panel-header">
        <h2>最近 Token 经验记录</h2>
        <div class="actions">
          <button :disabled="busy" @click="runAction(() => api.scanNow())">立即扫描</button>
          <button :disabled="busy" @click="runAction(() => api.syncHistory())">同步全部历史</button>
          <button class="danger" :disabled="busy" @click="runAction(() => api.resetAsEgg())">重置为数码蛋</button>
        </div>
      </div>
      <div v-if="snap.recentEvents.length === 0" class="empty">
        暂无记录。在 Antigravity 里发起对话，Gravi 就会实时吃掉 Token 涨经验！
      </div>
      <div v-else class="feed">
        <div v-for="ev in snap.recentEvents.slice(0, 12)" :key="ev.id" class="feed-row">
          <span class="feed-xp">+{{ ev.xp }} XP</span>
          <span class="feed-model">{{ ev.model }}</span>
          <span class="feed-tok">in {{ fmtNum(ev.inputTokens) }} · out {{ fmtNum(ev.outputTokens) }}</span>
          <span class="feed-time">{{ fmtTime(ev.timestamp) }}</span>
        </div>
      </div>
    </section>
  </div>
</template>

<style>
* { box-sizing: border-box; }
html, body, #app {
  margin: 0;
  padding: 0;
  background: #131522;
  color: #e6ecff;
  font-family: 'Segoe UI', system-ui, sans-serif;
  font-size: 13px;
}

.dash {
  padding: 18px;
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.hero {
  display: flex;
  gap: 16px;
  align-items: center;
  background: #1c2033;
  border: 1px solid #2d3350;
  border-radius: 12px;
  padding: 14px;
}

.avatar-box {
  width: 84px;
  height: 84px;
  border-radius: 10px;
  background: #121420;
  border: 1px solid #2d3350;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  overflow: hidden;
}

.sprite-thumb {
  width: 80px;
  height: 80px;
  background-repeat: no-repeat;
  background-position: 0 0;
  background-size: auto 80px;
  image-rendering: pixelated;
}

.hero-info { flex: 1; min-width: 0; }
.title-row { display: flex; align-items: center; gap: 8px; }
.title-row h1 { margin: 0; font-size: 20px; }
.badge-level {
  background: #45e3ff;
  color: #0d0e17;
  font-weight: 700;
  font-size: 12px;
  padding: 2px 8px;
  border-radius: 999px;
}
.badge-grade {
  background: rgba(255, 184, 48, 0.16);
  color: #ffb830;
  border: 1px solid rgba(255, 184, 48, 0.4);
  font-size: 11px;
  padding: 2px 7px;
  border-radius: 999px;
}
.form-name { color: #96a2c7; font-size: 12px; margin: 4px 0 8px; }

.xp-bar-wrap {
  height: 8px;
  background: #10121e;
  border-radius: 999px;
  overflow: hidden;
}
.xp-bar-fill {
  height: 100%;
  background: linear-gradient(90deg, #45e3ff, #7c8cff);
  transition: width 0.3s ease;
}
.xp-meta {
  display: flex;
  justify-content: space-between;
  font-size: 11px;
  color: #8f9bc0;
  margin-top: 5px;
}

.evo-banner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 12px 14px;
  border-radius: 10px;
  background: linear-gradient(135deg, rgba(255, 184, 48, 0.18), rgba(69, 227, 255, 0.12));
  border: 1px solid rgba(255, 184, 48, 0.55);
}
.evo-banner p { margin: 3px 0 0; font-size: 12px; color: #cad4f0; }
.btn-evo {
  background: linear-gradient(135deg, #ffb830, #ff8c1a);
  color: #131522;
  border: none;
  font-weight: 700;
  padding: 8px 14px;
  border-radius: 8px;
  cursor: pointer;
  white-space: nowrap;
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 10px;
}
.stat-card {
  background: #1c2033;
  border: 1px solid #2d3350;
  border-radius: 10px;
  padding: 12px;
}
.stat-label { font-size: 11px; color: #8f9bc0; }
.stat-val { font-size: 20px; font-weight: 700; margin: 4px 0 2px; }
.stat-val.cyan { color: #45e3ff; }
.stat-val.gold { color: #ffb830; }
.stat-sub { font-size: 11px; color: #7984a8; }

.panel {
  background: #1c2033;
  border: 1px solid #2d3350;
  border-radius: 10px;
  padding: 12px 14px;
}
.panel-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  margin-bottom: 10px;
}
.panel-header h2 { margin: 0; font-size: 13px; font-weight: 600; }
.branch-pill { font-size: 11px; color: #45e3ff; }

.tool-bars { display: flex; flex-direction: column; gap: 7px; }
.tool-row { display: grid; grid-template-columns: 64px 1fr 40px; align-items: center; gap: 8px; font-size: 12px; color: #b7c2e2; }
.bar { height: 7px; background: #10121e; border-radius: 999px; overflow: hidden; }
.fill { height: 100%; background: #7c8cff; }
.fill.cyan { background: #45e3ff; }
.fill.gold { background: #ffb830; }
.fill.muted { background: #5a6485; }
.cnt { text-align: right; color: #8f9bc0; font-variant-numeric: tabular-nums; }

.actions { display: flex; gap: 6px; }
.actions button {
  background: #272d47;
  color: #dce4ff;
  border: 1px solid #3a4369;
  border-radius: 6px;
  padding: 4px 9px;
  font-size: 11px;
  cursor: pointer;
}
.actions button:hover { background: #323a5c; }
.actions button.danger { border-color: rgba(255, 107, 107, 0.45); color: #ff9c9c; }
.actions button.primary { background: #45e3ff; color: #0d0e17; border-color: #45e3ff; font-weight: 700; }

.hook-badge {
  font-size: 11px;
  padding: 2px 8px;
  border-radius: 999px;
  background: rgba(143, 155, 192, 0.14);
  color: #9aa7cc;
}
.hook-badge.on {
  background: rgba(69, 227, 255, 0.16);
  color: #45e3ff;
  border: 1px solid rgba(69, 227, 255, 0.4);
}
.platform-list { display: flex; flex-direction: column; gap: 6px; }
.platform-row {
  display: grid;
  grid-template-columns: 1fr auto auto;
  align-items: center;
  gap: 10px;
  padding: 7px 10px;
  background: #151828;
  border-radius: 8px;
}
.platform-info { display: flex; align-items: center; gap: 8px; }
.platform-name { font-weight: 600; font-size: 12px; color: #e6ecff; }
.platform-xp { font-size: 11px; color: #95a2c7; font-variant-numeric: tabular-nums; }
.hook-last { margin-top: 8px; font-size: 11px; color: #b7c2e2; }

.empty { color: #7e89ad; font-size: 12px; padding: 12px 0; text-align: center; }
.feed { display: flex; flex-direction: column; gap: 5px; max-height: 170px; overflow-y: auto; }
.feed-row {
  display: grid;
  grid-template-columns: 72px 1fr auto auto;
  gap: 8px;
  align-items: center;
  font-size: 11px;
  padding: 5px 8px;
  background: #151828;
  border-radius: 6px;
}
.feed-xp { color: #45e3ff; font-weight: 700; }
.feed-model { color: #cdd6f4; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.feed-tok { color: #8c98bd; font-variant-numeric: tabular-nums; }
.feed-time { color: #677294; font-variant-numeric: tabular-nums; }
</style>
