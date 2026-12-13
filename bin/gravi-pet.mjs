#!/usr/bin/env node
// Gravi Pet CLI — manage & launch your AI Agent desktop pet from the terminal.
import { spawn } from 'node:child_process'
import { copyFileSync, existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { homedir } from 'node:os'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { createRequire } from 'node:module'

const __dirname = dirname(fileURLToPath(import.meta.url))
const pkgRoot = resolve(__dirname, '..')
const pkg = JSON.parse(readFileSync(join(pkgRoot, 'package.json'), 'utf8'))
const require = createRequire(import.meta.url)

// ANSI helpers
const c = {
  reset: '\x1b[0m',
  bold: '\x1b[1m',
  dim: '\x1b[2m',
  cyan: '\x1b[36m',
  gold: '\x1b[33m',
  green: '\x1b[32m',
  red: '\x1b[31m',
  magenta: '\x1b[35m',
}

const DEFAULT_PORT = 49123
const HOOK_KEY = 'gravi-pet'

function getPort() {
  try {
    const f = join(homedir(), '.gemini', 'gravi-pet-port')
    if (existsSync(f)) {
      const n = Number(readFileSync(f, 'utf8').trim())
      if (Number.isInteger(n) && n > 0 && n < 65536) return n
    }
  } catch {}
  return DEFAULT_PORT
}

function getUserDataDir() {
  if (process.platform === 'win32') {
    const appData = process.env.APPDATA || join(homedir(), 'AppData', 'Roaming')
    return join(appData, 'gravi-pet')
  }
  if (process.platform === 'darwin') {
    return join(homedir(), 'Library', 'Application Support', 'gravi-pet')
  }
  return join(process.env.XDG_CONFIG_HOME || join(homedir(), '.config'), 'gravi-pet')
}

async function apiGet(path, timeoutMs = 800) {
  const controller = new AbortController()
  const t = setTimeout(() => controller.abort(), timeoutMs)
  try {
    const res = await fetch(`http://127.0.0.1:${getPort()}${path}`, { signal: controller.signal })
    if (!res.ok) return null
    return await res.json()
  } catch {
    return null
  } finally {
    clearTimeout(t)
  }
}

async function apiPost(path, timeoutMs = 1500) {
  const controller = new AbortController()
  const t = setTimeout(() => controller.abort(), timeoutMs)
  try {
    const res = await fetch(`http://127.0.0.1:${getPort()}${path}`, {
      method: 'POST',
      signal: controller.signal,
    })
    if (!res.ok) return null
    return await res.json()
  } catch {
    return null
  } finally {
    clearTimeout(t)
  }
}

function resolveElectronBinary() {
  try {
    return require('electron')
  } catch {
    const fallback = join(
      pkgRoot,
      'node_modules',
      'electron',
      'dist',
      process.platform === 'win32' ? 'electron.exe' : 'electron'
    )
    if (existsSync(fallback)) return fallback
    throw new Error('未找到 Electron 运行时，请先在项目目录执行 npm install。')
  }
}

function fmtNum(n) {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(2)}M`
  if (n >= 1_000) return `${(n / 1_000).toFixed(1)}K`
  return String(n)
}

function progressBar(ratio, width = 22) {
  const clamped = Math.max(0, Math.min(1, ratio))
  const filled = Math.round(clamped * width)
  return `${c.cyan}${'█'.repeat(filled)}${c.dim}${'░'.repeat(width - filled)}${c.reset} ${Math.round(clamped * 100)}%`
}

// Offline status fallback when Electron pet is not running
function loadOfflineSnapshot() {
  const savePath = join(getUserDataDir(), 'save.json')
  if (existsSync(savePath)) {
    try {
      const save = JSON.parse(readFileSync(savePath, 'utf8'))
      let level = 1
      let spent = 0
      while (true) {
        const cost = Math.floor(100 * Math.pow(level, 1.8))
        if (save.totalXp < spent + cost) {
          const totalPrompt = (save.totals?.inputTokens || 0) + (save.totals?.cacheReadTokens || 0)
          const hitRate = totalPrompt > 0 ? (save.totals?.cacheReadTokens || 0) / totalPrompt : 0
          const grade = hitRate >= 0.7 ? 'S' : hitRate >= 0.5 ? 'A' : hitRate >= 0.25 ? 'B' : 'C'
          return {
            ...save,
            level,
            xpInLevel: save.totalXp - spent,
            xpForNextLevel: cost,
            levelProgress: cost > 0 ? (save.totalXp - spent) / cost : 0,
            cacheHitRate: hitRate,
            efficiencyGrade: grade,
          }
        }
        spent += cost
        level++
      }
    } catch {}
  }

  // Fallback: quick scan of Antigravity logs directly
  let totalXp = 0, inTok = 0, cacheTok = 0, outTok = 0, reqs = 0
  for (const appDir of ['antigravity', 'antigravity-cli', 'antigravity-ide']) {
    const brainDir = join(homedir(), '.gemini', appDir, 'brain')
    if (!existsSync(brainDir)) continue
    for (const conv of readdirSync(brainDir)) {
      const f = join(brainDir, conv, '.system_generated', 'logs', 'transcript_full.jsonl')
      if (!existsSync(f)) continue
      for (const line of readFileSync(f, 'utf8').split('\n')) {
        if (!line.trim()) continue
        try {
          const r = JSON.parse(line)
          if (r.type !== 'PLANNER_RESPONSE') continue
          const inp = r.input_tokens || 0, ca = r.cache_read_tokens || 0, out = r.output_tokens || 0
          if (inp === 0 && out === 0) continue
          reqs++; inTok += inp; cacheTok += ca; outTok += out
          totalXp += Math.max(1, Math.ceil(out + inp * 0.2 + ca * 0.02))
        } catch {}
      }
    }
  }
  let level = 1, spent = 0
  while (totalXp >= spent + Math.floor(100 * Math.pow(level, 1.8))) {
    spent += Math.floor(100 * Math.pow(level, 1.8))
    level++
  }
  const cost = Math.floor(100 * Math.pow(level, 1.8))
  const totalPrompt = inTok + cacheTok
  const hitRate = totalPrompt > 0 ? cacheTok / totalPrompt : 0
  return {
    name: 'Gravi',
    form: level >= 15 ? 'byte' : level >= 5 ? 'bit' : 'egg',
    totalXp,
    level,
    pendingEvolution: null,
    xpInLevel: totalXp - spent,
    xpForNextLevel: cost,
    levelProgress: cost > 0 ? (totalXp - spent) / cost : 0,
    cacheHitRate: hitRate,
    efficiencyGrade: hitRate >= 0.7 ? 'S' : hitRate >= 0.5 ? 'A' : hitRate >= 0.25 ? 'B' : 'C',
    totals: { inputTokens: inTok, cacheReadTokens: cacheTok, outputTokens: outTok, requests: reqs },
    today: { xp: 0, requests: 0 },
  }
}

const RELAY_MARKER = 'hook-relay.mjs'

function getHooksConfigPath(source = 'antigravity') {
  if (source === 'claude-code') return join(homedir(), '.claude', 'settings.json')
  if (source === 'codex') return join(process.env.CODEX_HOME || join(homedir(), '.codex'), 'config.toml')
  return join(homedir(), '.gemini', 'config', 'hooks.json')
}

function getInstalledRelayPath() {
  return join(getUserDataDir(), 'hook-relay.mjs')
}

function readHooksJson(configPath) {
  if (!existsSync(configPath)) return {}
  try {
    return JSON.parse(readFileSync(configPath, 'utf8')) || {}
  } catch {
    return {}
  }
}

function isClaudeEntryOurs(entry) {
  return Boolean(entry && Array.isArray(entry.hooks) && entry.hooks.some((h) => typeof h?.command === 'string' && h.command.includes(RELAY_MARKER)))
}

function checkHooksInstalled(source = 'antigravity') {
  if (!existsSync(getInstalledRelayPath())) return false
  const cfgPath = getHooksConfigPath(source)
  if (!existsSync(cfgPath)) return false
  if (source === 'antigravity') return Boolean(readHooksJson(cfgPath)[HOOK_KEY])
  if (source === 'claude-code') {
    const hooks = readHooksJson(cfgPath).hooks || {}
    return Object.values(hooks).some((arr) => Array.isArray(arr) && arr.some(isClaudeEntryOurs))
  }
  if (source === 'codex') {
    const content = readFileSync(cfgPath, 'utf8')
    return content.includes(RELAY_MARKER) && /^\s*notify\s*=/m.test(content)
  }
  return false
}

function cliInstallHooks(target = 'antigravity') {
  const sources = target === 'all' ? ['antigravity', 'claude-code', 'codex'] : [target]
  const relayPath = getInstalledRelayPath()
  const srcRelay = join(pkgRoot, 'resources', 'hook-relay.mjs')
  mkdirSync(dirname(relayPath), { recursive: true })
  copyFileSync(srcRelay, relayPath)
  const relayPosix = relayPath.replace(/\\/g, '/')

  for (const source of sources) {
    const configPath = getHooksConfigPath(source)
    mkdirSync(dirname(configPath), { recursive: true })
    if (existsSync(configPath) && !existsSync(`${configPath}.bak`)) {
      copyFileSync(configPath, `${configPath}.bak`)
    }
    if (source === 'antigravity') {
      const existing = readHooksJson(configPath)
      const cmd = `node "${relayPosix}" --source antigravity`
      const simpleHandler = [{ type: 'command', command: cmd, timeout: 3 }]
      const toolHandler = [{ matcher: '*', hooks: simpleHandler }]
      existing[HOOK_KEY] = {
        enabled: true,
        SessionStart: simpleHandler,
        PreInvocation: simpleHandler,
        PostInvocation: simpleHandler,
        PreToolUse: toolHandler,
        PostToolUse: toolHandler,
        Stop: simpleHandler,
      }
      writeFileSync(configPath, JSON.stringify(existing, null, 2) + '\n', 'utf8')
    } else if (source === 'claude-code') {
      const settings = readHooksJson(configPath)
      const hooks = settings.hooks && typeof settings.hooks === 'object' ? settings.hooks : {}
      const cmd = `node "${relayPosix}" --source claude-code`
      const toolEntry = { matcher: '.*', hooks: [{ type: 'command', command: cmd }] }
      const plainEntry = { hooks: [{ type: 'command', command: cmd }] }
      for (const [ev, entry] of [['UserPromptSubmit', plainEntry], ['PreToolUse', toolEntry], ['PostToolUse', toolEntry], ['Notification', plainEntry], ['Stop', plainEntry]]) {
        const list = Array.isArray(hooks[ev]) ? hooks[ev].filter((x) => !isClaudeEntryOurs(x)) : []
        list.push(entry)
        hooks[ev] = list
      }
      settings.hooks = hooks
      writeFileSync(configPath, JSON.stringify(settings, null, 2) + '\n', 'utf8')
    } else if (source === 'codex') {
      const notifyLine = `notify = ["node", "${relayPosix}", "--source", "codex"] # gravi-pet`
      let content = existsSync(configPath) ? readFileSync(configPath, 'utf8') : ''
      if (content.includes(RELAY_MARKER)) {
        content = content.replace(/^\s*notify\s*=.*hook-relay\.mjs.*$/m, notifyLine)
      } else if (/^\s*notify\s*=/m.test(content)) {
        console.log(`${c.gold}! Codex 已存在自定义 notify 配置，未覆盖 (${configPath})${c.reset}`)
        continue
      } else {
        const firstSection = content.search(/^\s*\[/m)
        content = firstSection >= 0
          ? content.slice(0, firstSection) + notifyLine + '\n\n' + content.slice(firstSection)
          : (content.trimEnd() ? content.trimEnd() + '\n' : '') + notifyLine + '\n'
      }
      writeFileSync(configPath, content, 'utf8')
    }
    console.log(`${c.green}✓${c.reset} ${source} Hooks 已安装到 ${c.dim}${configPath}${c.reset}`)
  }
}

function cliUninstallHooks(target = 'antigravity') {
  const sources = target === 'all' ? ['antigravity', 'claude-code', 'codex'] : [target]
  for (const source of sources) {
    const configPath = getHooksConfigPath(source)
    if (!existsSync(configPath)) continue
    if (source === 'antigravity') {
      const existing = readHooksJson(configPath)
      if (HOOK_KEY in existing) {
        delete existing[HOOK_KEY]
        writeFileSync(configPath, JSON.stringify(existing, null, 2) + '\n', 'utf8')
      }
    } else if (source === 'claude-code') {
      const settings = readHooksJson(configPath)
      if (settings.hooks && typeof settings.hooks === 'object') {
        for (const k of Object.keys(settings.hooks)) {
          if (Array.isArray(settings.hooks[k])) {
            settings.hooks[k] = settings.hooks[k].filter((x) => !isClaudeEntryOurs(x))
            if (settings.hooks[k].length === 0) delete settings.hooks[k]
          }
        }
        writeFileSync(configPath, JSON.stringify(settings, null, 2) + '\n', 'utf8')
      }
    } else if (source === 'codex') {
      const content = readFileSync(configPath, 'utf8')
      const cleaned = content.split('\n').filter((l) => !(l.includes(RELAY_MARKER) && /^\s*notify\s*=/.test(l))).join('\n')
      writeFileSync(configPath, cleaned, 'utf8')
    }
    console.log(`${c.green}✓${c.reset} ${source} Hooks 已卸载`)
  }
}

async function cmdStart(foreground = false) {
  const health = await apiGet('/health')
  if (health?.ok) {
    console.log(`${c.cyan}👾 Gravi Pet 已在运行${c.reset} ${c.dim}(PID ${health.pid} · 127.0.0.1:${health.port})${c.reset}`)
    return
  }

  const mainEntry = join(pkgRoot, 'out', 'main', 'index.js')
  if (!existsSync(mainEntry)) {
    console.error(`${c.red}✗ 未找到构建产物 out/main/index.js，请先运行 npm run build${c.reset}`)
    process.exit(1)
  }

  const electronBin = resolveElectronBinary()
  const env = { ...process.env }
  delete env.ELECTRON_RUN_AS_NODE

  if (foreground) {
    console.log(`${c.cyan}👾 正在前台启动 Gravi Pet...${c.reset}`)
    const child = spawn(electronBin, [pkgRoot], { stdio: 'inherit', env })
    child.on('exit', (code) => process.exit(code ?? 0))
    return
  }

  const child = spawn(electronBin, [pkgRoot], {
    detached: true,
    stdio: 'ignore',
    windowsHide: true,
    env,
  })
  child.unref()

  // Wait up to 4 seconds for local HTTP server to come up
  for (let i = 0; i < 20; i++) {
    await new Promise((r) => setTimeout(r, 200))
    const h = await apiGet('/health', 400)
    if (h?.ok) {
      console.log(`${c.green}✓${c.reset} ${c.bold}Gravi Pet 已启动${c.reset} ${c.dim}(PID ${h.pid} · 127.0.0.1:${h.port})${c.reset}`)
      return
    }
  }
  console.log(`${c.green}✓${c.reset} Gravi Pet 已在后台启动`)
}

async function cmdStop() {
  const res = await apiPost('/cmd/quit')
  if (res?.ok) {
    console.log(`${c.green}✓${c.reset} Gravi Pet 已关闭`)
  } else {
    console.log(`${c.dim}Gravi Pet 当前未运行${c.reset}`)
  }
}

async function cmdStatus() {
  const live = await apiGet('/status')
  const snap = live?.snapshot ?? loadOfflineSnapshot()
  const running = Boolean(live)
  const hooksOn = live ? live.hooks.installed : checkHooksInstalled()

  const FORM_NAME = {
    egg: '🥚 数码蛋 (Digitama)',
    bit: '🐾 幼年期 (Gravi Bit)',
    byte: '⚡ 成长期 (Gravi Byte)',
  }

  console.log('')
  console.log(`  ${c.bold}${c.cyan}👾 ${snap.name}${c.reset}  ${c.bold}${c.gold}Lv.${snap.level}${c.reset}  ${FORM_NAME[snap.form] || snap.form}  ${c.dim}[效率 ${snap.efficiencyGrade}]${c.reset}`)
  console.log(`  ${progressBar(snap.levelProgress)}  ${c.dim}${snap.xpInLevel.toLocaleString()} / ${snap.xpForNextLevel.toLocaleString()} XP${c.reset}`)
  console.log('')
  console.log(`  累计经验    ${c.bold}${snap.totalXp.toLocaleString()} XP${c.reset}  ${c.dim}(${snap.totals?.requests ?? 0} 次调用)${c.reset}`)
  console.log(`  今日经验    ${c.cyan}+${(snap.today?.xp ?? 0).toLocaleString()} XP${c.reset}  ${c.dim}(${snap.today?.requests ?? 0} 次调用)${c.reset}`)
  console.log(`  Token 统计  输出 ${c.gold}${fmtNum(snap.totals?.outputTokens ?? 0)}${c.reset} · 输入 ${fmtNum(snap.totals?.inputTokens ?? 0)} · 缓存命中 ${Math.round((snap.cacheHitRate ?? 0) * 100)}%`)
  console.log(`  运行状态    ${running ? `${c.green}● 运行中${c.reset} ${c.dim}(PID ${live.pid} · :${live.hooks.serverPort})${c.reset}` : `${c.dim}○ 未运行（输入 gravi-pet start 启动）${c.reset}`}`)
  console.log(`  Hooks 联动  ${hooksOn ? `${c.green}✓ 已安装${c.reset}` : `${c.gold}○ 未安装（输入 gravi-pet hooks install）${c.reset}`}`)
  if (snap.pendingEvolution) {
    console.log(`  ${c.gold}✨ 有待执行的进化 (${snap.pendingEvolution})！运行 gravi-pet evolve 观看演出${c.reset}`)
  }
  console.log('')
}

function printHelp() {
  console.log(`
${c.bold}${c.cyan}Gravi Pet CLI${c.reset} ${c.dim}v${pkg.version}${c.reset}
面向 Antigravity 的 AI Agent 桌面宠物命令行工具

${c.bold}用法:${c.reset}
  gravi-pet [命令]

${c.bold}命令:${c.reset}
  start [--fg]          后台启动桌宠浮层（默认命令；--fg 前台运行）
  stop                  关闭运行中的桌宠
  status                终端查看等级、经验进度条、Token 与 Hooks 状态
  dashboard             打开图形化状态与统计面板
  evolve                触发待执行的孵化 / 进化演出
  sync                  重新同步全部 Antigravity 历史日志
  reset                 重置为 Lv.1 数码蛋（从零新养）
  hooks status                        查看三平台 Hooks 安装状态
  hooks install [平台|all]            安装 Hooks（antigravity / claude-code / codex / all）
  hooks uninstall [平台|all]          卸载 Hooks
  help, -h, --help      显示此帮助
  -v, --version         显示版本号
`)
}

async function main() {
  const args = process.argv.slice(2)
  const cmd = args[0] ?? 'start'

  switch (cmd) {
    case 'start':
      await cmdStart(args.includes('--fg') || args.includes('--foreground'))
      break
    case 'stop':
      await cmdStop()
      break
    case 'status':
      await cmdStatus()
      break
    case 'dashboard': {
      const h = await apiGet('/health')
      if (!h?.ok) await cmdStart(false)
      await apiPost('/cmd/dashboard')
      console.log(`${c.green}✓${c.reset} 已打开状态面板`)
      break
    }
    case 'evolve': {
      const res = await apiPost('/cmd/evolve')
      if (!res?.ok) {
        console.log(`${c.gold}请先运行 gravi-pet start 启动桌宠后再触发进化演出${c.reset}`)
      } else {
        console.log(`${c.cyan}✨ 已发送进化演出指令！${c.reset}`)
      }
      break
    }
    case 'sync': {
      const res = await apiPost('/cmd/sync')
      if (!res?.ok) {
        console.log(`${c.gold}请先运行 gravi-pet start 启动桌宠后再执行同步${c.reset}`)
      } else {
        console.log(`${c.green}✓${c.reset} 已同步历史：Lv.${res.snapshot.level} (${res.snapshot.totalXp.toLocaleString()} XP)`)
      }
      break
    }
    case 'reset': {
      const res = await apiPost('/cmd/reset')
      if (!res?.ok) {
        console.log(`${c.gold}请先运行 gravi-pet start 启动桌宠后再重置${c.reset}`)
      } else {
        console.log(`${c.green}✓${c.reset} 已重置为 Lv.1 数码蛋`)
      }
      break
    }
    case 'hooks': {
      const sub = args[1] ?? 'status'
      const target = args[2] ?? 'antigravity'
      if (sub === 'install') cliInstallHooks(target)
      else if (sub === 'uninstall') cliUninstallHooks(target)
      else {
        for (const s of ['antigravity', 'claude-code', 'codex']) {
          const on = checkHooksInstalled(s)
          console.log(`  ${s.padEnd(13)} ${on ? `${c.green}✓ 已安装${c.reset}` : `${c.dim}○ 未安装${c.reset}`}  ${c.dim}${getHooksConfigPath(s)}${c.reset}`)
        }
      }
      break
    }
    case '-v':
    case '--version':
      console.log(`gravi-pet v${pkg.version}`)
      break
    case 'help':
    case '-h':
    case '--help':
      printHelp()
      break
    default:
      console.error(`${c.red}未知命令: ${cmd}${c.reset}`)
      printHelp()
      process.exit(1)
  }
}

main().catch((err) => {
  console.error(`${c.red}错误: ${err?.message ?? err}${c.reset}`)
  process.exit(1)
})
