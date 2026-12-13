#!/usr/bin/env node
// Universal ultra-lightweight Hook relay for Gravi Pet.
// Supports: Antigravity (stdin), Claude Code (stdin, --source claude-code), Codex (argv JSON, --source codex).
// Always forwards with 350ms hard timeout and exits 0 without ever blocking the host agent.
import { existsSync, readFileSync } from 'node:fs'
import { homedir } from 'node:os'
import { join } from 'node:path'

const DEFAULT_PORT = 49123

function getPort() {
  try {
    const p = join(homedir(), '.gemini', 'gravi-pet-port')
    if (existsSync(p)) {
      const n = Number(readFileSync(p, 'utf8').trim())
      if (Number.isInteger(n) && n > 0 && n < 65536) return n
    }
  } catch {}
  return DEFAULT_PORT
}

function parseSourceArg() {
  const args = process.argv.slice(2)
  const idx = args.indexOf('--source')
  const val = idx >= 0 ? args[idx + 1] : 'antigravity'
  const positional = args.filter((_, i) => i !== idx && i !== idx + 1)
  return { source: val || 'antigravity', positional }
}

function readStdin(timeoutMs = 200) {
  return new Promise((resolve) => {
    if (process.stdin.isTTY) return resolve('')
    let data = ''
    let done = false
    const finish = () => {
      if (done) return
      done = true
      clearTimeout(timer)
      resolve(data)
    }
    const timer = setTimeout(finish, timeoutMs)
    process.stdin.setEncoding('utf8')
    process.stdin.on('data', (chunk) => {
      data += chunk
    })
    process.stdin.on('end', finish)
    process.stdin.on('error', finish)
    process.stdin.resume()
  })
}

async function main() {
  const { source, positional } = parseSourceArg()
  let raw = ''
  if (source === 'codex' && positional.length > 0) {
    raw = positional[positional.length - 1]
  } else {
    raw = await readStdin()
  }

  let payload = {}
  try {
    if (raw.trim()) payload = JSON.parse(raw)
  } catch {
    payload = {}
  }

  const eventName =
    typeof payload.hookEventName === 'string'
      ? payload.hookEventName
      : typeof payload.hook_event_name === 'string'
        ? payload.hook_event_name
        : typeof payload.type === 'string'
          ? payload.type
          : ''

  const toolName =
    payload.toolCall?.name ??
    payload.tool_name ??
    ''

  const hasError =
    (typeof payload.error === 'string' && payload.error.trim().length > 0)
      ? payload.error
      : payload.tool_response?.is_error
        ? 'tool error'
        : ''

  try {
    const controller = new AbortController()
    const t = setTimeout(() => controller.abort(), 350)
    await fetch(`http://127.0.0.1:${getPort()}/hook`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        source,
        hookEventName: eventName,
        conversationId: payload.conversationId ?? payload.session_id ?? payload['thread-id'] ?? '',
        modelName: payload.modelName ?? '',
        toolName,
        error: hasError,
        terminationReason: payload.terminationReason ?? '',
        fullyIdle: Boolean(payload.fullyIdle),
        timestamp: Date.now(),
      }),
      signal: controller.signal,
    }).catch(() => {})
    clearTimeout(t)
  } catch {
    // Never fail or block host agent
  }

  if (source === 'antigravity') {
    if (eventName === 'PreToolUse') {
      process.stdout.write(JSON.stringify({ decision: 'allow' }) + '\n')
    } else {
      process.stdout.write('{}\n')
    }
  } else if (source === 'claude-code') {
    process.stdout.write('{}\n')
  }
}

main().finally(() => process.exit(0))
