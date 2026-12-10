import { app } from 'electron'
import { copyFileSync, existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { homedir } from 'node:os'
import { dirname, join, resolve } from 'node:path'
import type { HookStatus } from '@shared/types'

const HOOK_KEY = 'gravi-pet'

export function getAntigravityHooksConfigPath(): string {
  return join(homedir(), '.gemini', 'config', 'hooks.json')
}

export function getInstalledRelayPath(): string {
  return join(app.getPath('userData'), 'hook-relay.mjs')
}

function getBundledRelaySourcePath(): string {
  // Dev mode: <projectRoot>/resources/hook-relay.mjs
  // Packaged mode: <resourcesPath>/hook-relay.mjs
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

function readHooksJson(configPath: string): Record<string, unknown> {
  if (!existsSync(configPath)) return {}
  try {
    const parsed = JSON.parse(readFileSync(configPath, 'utf8'))
    return parsed && typeof parsed === 'object' ? (parsed as Record<string, unknown>) : {}
  } catch {
    return {}
  }
}

export function getHookStatus(serverPort: number): HookStatus {
  const configPath = getAntigravityHooksConfigPath()
  const relayPath = getInstalledRelayPath()
  const existing = readHooksJson(configPath)
  const installed = Boolean(existing[HOOK_KEY]) && existsSync(relayPath)
  return {
    installed,
    configPath,
    relayPath,
    serverPort,
  }
}

export function installAntigravityHooks(serverPort: number): HookStatus {
  const configPath = getAntigravityHooksConfigPath()
  const relayPath = getInstalledRelayPath()
  const srcRelay = getBundledRelaySourcePath()

  // 1. Copy relay script into stable userData location
  mkdirSync(dirname(relayPath), { recursive: true })
  if (existsSync(srcRelay)) {
    copyFileSync(srcRelay, relayPath)
  }

  // 2. Backup existing hooks.json once if present
  mkdirSync(dirname(configPath), { recursive: true })
  if (existsSync(configPath) && !existsSync(`${configPath}.bak`)) {
    try {
      copyFileSync(configPath, `${configPath}.bak`)
    } catch {
      // ignore backup error
    }
  }

  // 3. Merge ONLY the "gravi-pet" hook namespace
  const existing = readHooksJson(configPath)
  const cmd = `node "${relayPath.replace(/\\/g, '/')}"`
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
  return getHookStatus(serverPort)
}

export function uninstallAntigravityHooks(serverPort: number): HookStatus {
  const configPath = getAntigravityHooksConfigPath()
  if (existsSync(configPath)) {
    const existing = readHooksJson(configPath)
    if (HOOK_KEY in existing) {
      delete existing[HOOK_KEY]
      writeFileSync(configPath, JSON.stringify(existing, null, 2) + '\n', 'utf8')
    }
  }
  return getHookStatus(serverPort)
}
