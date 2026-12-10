#!/usr/bin/env node
// Ultra-lightweight Antigravity Hook relay for Gravi Pet.
// Reads hook JSON from stdin, forwards to Gravi Pet local HTTP server (350ms timeout),
// and ALWAYS outputs valid non-blocking JSON to stdout with exit code 0.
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
  } catch {
    // ignore
  }
  return DEFAULT_PORT
}

function readStdin(timeoutMs = 200) {
  return new Promise((resolve) => {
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
  const raw = await readStdin()
  let payload = {}
  try {
    if (raw.trim()) payload = JSON.parse(raw)
  } catch {
    payload = {}
  }

  const eventName = typeof payload.hookEventName === 'string' ? payload.hookEventName : ''

  // Forward to local Gravi Pet HTTP server with strict 350ms timeout
  try {
    const controller = new AbortController()
    const t = setTimeout(() => controller.abort(), 350)
    await fetch(`http://127.0.0.1:${getPort()}/hook`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        hookEventName: eventName,
        conversationId: payload.conversationId ?? '',
        modelName: payload.modelName ?? '',
        toolName: payload.toolCall?.name ?? '',
        error: payload.error ?? '',
        terminationReason: payload.terminationReason ?? '',
        fullyIdle: Boolean(payload.fullyIdle),
        timestamp: Date.now(),
      }),
      signal: controller.signal,
    }).catch(() => {})
    clearTimeout(t)
  } catch {
    // Never fail or block Antigravity
  }

  // Always emit valid non-blocking hook response
  if (eventName === 'PreToolUse') {
    process.stdout.write(JSON.stringify({ decision: 'allow' }) + '\n')
  } else {
    process.stdout.write('{}\n')
  }
}

main().finally(() => process.exit(0))
