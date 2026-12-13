import { app } from 'electron'
import { copyFileSync, existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { homedir } from 'node:os'
import { dirname, join, resolve } from 'node:path'
import type { AgentSource, HookStatus, PlatformHookState } from '@shared/types'

const HOOK_KEY = 'gravi-pet'
const RELAY_MARKER = 'hook-relay.mjs'

export function getAntigravityHooksConfigPath(): string {
  return join(homedir(), '.gemini', 'config', 'hooks.json')
}

export function getClaudeSettingsPath(): string {
  return join(homedir(), '.claude', 'settings.json')
}

export function getCodexConfigPath(): string {
  const codexHome = process.env.CODEX_HOME || join(homedir(), '.codex')
  return join(codexHome, 'config.toml')
}

export function getInstalledRelayPath(): string {
  return join(app.getPath('userData'), 'hook-relay.mjs')
}

function getBundledRelaySourcePath(): string {
  const candidates = [
    resolve(app.getAppPath(), 'resources/hook-relay.mjs'),
    resolve(process.resourcesPath ?? '', 'hook-relay.mjs'),
    resolve(__dirname, '../../resources/hook-relay.mjs'),
  ]
  for (const c of candidates) {
    if (existsSync(c)) return c
  }
  return candidates[0]
}

function ensureRelayInstalled(): string {
  const relayPath = getInstalledRelayPath()
  const srcRelay = getBundledRelaySourcePath()
  mkdirSync(dirname(relayPath), { recursive: true })
  if (existsSync(srcRelay)) {
    copyFileSync(srcRelay, relayPath)
  }
  return relayPath
}

function readJsonObj(filePath: string): Record<string, unknown> {
  if (!existsSync(filePath)) return {}
  try {
    const parsed = JSON.parse(readFileSync(filePath, 'utf8'))
    return parsed && typeof parsed === 'object' ? (parsed as Record<string, unknown>) : {}
  } catch {
    return {}
  }
}

function backupOnce(filePath: string): void {
  if (existsSync(filePath) && !existsSync(`${filePath}.bak`)) {
    try {
      copyFileSync(filePath, `${filePath}.bak`)
    } catch {}
  }
}

function isClaudeEntryOurs(entry: unknown): boolean {
  if (!entry || typeof entry !== 'object') return false
  const hooks = (entry as { hooks?: Array<{ command?: string }> }).hooks
  return Array.isArray(hooks) && hooks.some((h) => typeof h?.command === 'string' && h.command.includes(RELAY_MARKER))
}

function getClaudeHookState(relayExists: boolean): PlatformHookState {
  const configPath = getClaudeSettingsPath()
  const detected = existsSync(join(homedir(), '.claude'))
  const settings = readJsonObj(configPath)
  const hooks = (settings.hooks ?? {}) as Record<string, unknown[]>
  const hasAny = Object.values(hooks).some((arr) => Array.isArray(arr) && arr.some(isClaudeEntryOurs))
  return {
    source: 'claude-code',
    installed: hasAny && relayExists,
    detected,
    configPath,
  }
}

function getCodexHookState(relayExists: boolean): PlatformHookState {
  const configPath = getCodexConfigPath()
  const codexHome = dirname(configPath)
  const detected = existsSync(codexHome)
  let installed = false
  if (existsSync(configPath)) {
    try {
      const content = readFileSync(configPath, 'utf8')
      installed = content.includes(RELAY_MARKER) && /^\s*notify\s*=/m.test(content)
    } catch {}
  }
  return {
    source: 'codex',
    installed: installed && relayExists,
    detected,
    configPath,
  }
}

export function getHookStatus(serverPort: number): HookStatus {
  const configPath = getAntigravityHooksConfigPath()
  const relayPath = getInstalledRelayPath()
  const relayExists = existsSync(relayPath)
  const agyExisting = readJsonObj(configPath)
  const agyInstalled = Boolean(agyExisting[HOOK_KEY]) && relayExists

  const platforms: Record<AgentSource, PlatformHookState> = {
    antigravity: {
      source: 'antigravity',
      installed: agyInstalled,
      detected: existsSync(join(homedir(), '.gemini')),
      configPath,
    },
    'claude-code': getClaudeHookState(relayExists),
    codex: getCodexHookState(relayExists),
  }

  return {
    installed: agyInstalled,
    configPath,
    relayPath,
    serverPort,
    platforms,
  }
}

export function installPlatformHooks(source: AgentSource, serverPort: number): HookStatus {
  const relayPath = ensureRelayInstalled()
  const relayPosix = relayPath.replace(/\\/g, '/')

  if (source === 'antigravity') {
    const configPath = getAntigravityHooksConfigPath()
    mkdirSync(dirname(configPath), { recursive: true })
    backupOnce(configPath)
    const existing = readJsonObj(configPath)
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
    const configPath = getClaudeSettingsPath()
    mkdirSync(dirname(configPath), { recursive: true })
    backupOnce(configPath)
    const settings = readJsonObj(configPath)
    const hooks = (settings.hooks && typeof settings.hooks === 'object' ? settings.hooks : {}) as Record<
      string,
      unknown[]
    >
    const cmd = `node "${relayPosix}" --source claude-code`
    const toolEntry = { matcher: '.*', hooks: [{ type: 'command', command: cmd }] }
    const plainEntry = { hooks: [{ type: 'command', command: cmd }] }

    const mapping: Array<[string, unknown]> = [
      ['UserPromptSubmit', plainEntry],
      ['PreToolUse', toolEntry],
      ['PostToolUse', toolEntry],
      ['Notification', plainEntry],
      ['Stop', plainEntry],
    ]
    for (const [evName, entry] of mapping) {
      const list = Array.isArray(hooks[evName]) ? hooks[evName].filter((x) => !isClaudeEntryOurs(x)) : []
      list.push(entry)
      hooks[evName] = list
    }
    settings.hooks = hooks
    writeFileSync(configPath, JSON.stringify(settings, null, 2) + '\n', 'utf8')
  } else if (source === 'codex') {
    const configPath = getCodexConfigPath()
    mkdirSync(dirname(configPath), { recursive: true })
    backupOnce(configPath)
    const notifyLine = `notify = ["node", "${relayPosix}", "--source", "codex"] # gravi-pet`
    let content = existsSync(configPath) ? readFileSync(configPath, 'utf8') : ''
    if (content.includes(RELAY_MARKER)) {
      content = content.replace(/^\s*notify\s*=.*hook-relay\.mjs.*$/m, notifyLine)
    } else if (/^\s*notify\s*=/m.test(content)) {
      // Respect user's existing custom notify command — do not overwrite silently
      return getHookStatus(serverPort)
    } else {
      // Insert at top level (before any [section] table header) so TOML top-level key stays valid
      const firstSection = content.search(/^\s*\[/m)
      if (firstSection >= 0) {
        content = content.slice(0, firstSection) + notifyLine + '\n\n' + content.slice(firstSection)
      } else {
        content = (content.trimEnd() ? content.trimEnd() + '\n' : '') + notifyLine + '\n'
      }
    }
    writeFileSync(configPath, content, 'utf8')
  }

  return getHookStatus(serverPort)
}

export function uninstallPlatformHooks(source: AgentSource, serverPort: number): HookStatus {
  if (source === 'antigravity') {
    const configPath = getAntigravityHooksConfigPath()
    if (existsSync(configPath)) {
      const existing = readJsonObj(configPath)
      if (HOOK_KEY in existing) {
        delete existing[HOOK_KEY]
        writeFileSync(configPath, JSON.stringify(existing, null, 2) + '\n', 'utf8')
      }
    }
  } else if (source === 'claude-code') {
    const configPath = getClaudeSettingsPath()
    if (existsSync(configPath)) {
      const settings = readJsonObj(configPath)
      const hooks = settings.hooks as Record<string, unknown[]> | undefined
      if (hooks && typeof hooks === 'object') {
        for (const key of Object.keys(hooks)) {
          if (Array.isArray(hooks[key])) {
            hooks[key] = hooks[key].filter((x) => !isClaudeEntryOurs(x))
            if (hooks[key].length === 0) delete hooks[key]
          }
        }
        writeFileSync(configPath, JSON.stringify(settings, null, 2) + '\n', 'utf8')
      }
    }
  } else if (source === 'codex') {
    const configPath = getCodexConfigPath()
    if (existsSync(configPath)) {
      const content = readFileSync(configPath, 'utf8')
      const cleaned = content
        .split('\n')
        .filter((line) => !(line.includes(RELAY_MARKER) && /^\s*notify\s*=/.test(line)))
        .join('\n')
      writeFileSync(configPath, cleaned, 'utf8')
    }
  }

  return getHookStatus(serverPort)
}
