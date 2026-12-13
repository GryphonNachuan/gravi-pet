import { createServer, type IncomingMessage, type Server, type ServerResponse } from 'node:http'
import { mkdirSync, writeFileSync } from 'node:fs'
import { homedir } from 'node:os'
import { dirname, join } from 'node:path'
import type { ActivityEvent, HookStatus, PetSnapshot } from '@shared/types'

export const DEFAULT_HOOK_PORT = 49123

interface RawRelayPayload {
  source?: 'antigravity' | 'claude-code' | 'codex'
  hookEventName?: string
  conversationId?: string
  modelName?: string
  toolName?: string
  error?: string
  terminationReason?: string
  fullyIdle?: boolean
  timestamp?: number
}

export interface ControlHandlers {
  getStatus: () => { snapshot: PetSnapshot; hooks: HookStatus; pid: number }
  openDashboard: () => void
  syncHistory: () => PetSnapshot
  resetAsEgg: () => PetSnapshot
  triggerEvolution: () => PetSnapshot
  quit: () => void
}

function writePortFile(port: number): void {
  try {
    const file = join(homedir(), '.gemini', 'gravi-pet-port')
    mkdirSync(dirname(file), { recursive: true })
    writeFileSync(file, String(port), 'utf8')
  } catch {
    // ignore
  }
}

function mapRelayToActivity(p: RawRelayPayload): { activity: ActivityEvent | null; triggerScan: boolean } {
  const ts = typeof p.timestamp === 'number' ? p.timestamp : Date.now()
  const sessionId = p.conversationId ?? ''
  const source = p.source ?? 'antigravity'
  const base = { source, sessionId, timestamp: ts }

  switch (p.hookEventName) {
    case 'SessionStart':
      return { activity: { ...base, kind: 'session_start' }, triggerScan: false }
    case 'PreInvocation':
    case 'UserPromptSubmit':
      return { activity: { ...base, kind: 'thinking' }, triggerScan: false }
    case 'PostInvocation':
      return { activity: null, triggerScan: true }
    case 'PreToolUse':
      return { activity: { ...base, kind: 'tool_start', toolName: p.toolName }, triggerScan: false }
    case 'PostToolUse':
      if (p.error && p.error.trim().length > 0) {
        return {
          activity: { ...base, kind: 'error', toolName: p.toolName, error: p.error },
          triggerScan: false,
        }
      }
      return { activity: { ...base, kind: 'tool_end', toolName: p.toolName }, triggerScan: false }
    case 'Notification':
      return { activity: { ...base, kind: 'need_approval' }, triggerScan: false }
    case 'agent-turn-complete':
      return { activity: { ...base, kind: 'done' }, triggerScan: true }
    case 'Stop':
      if (p.error && p.error.trim().length > 0) {
        return { activity: { ...base, kind: 'error', error: p.error }, triggerScan: true }
      }
      if (source === 'claude-code' || p.fullyIdle || p.terminationReason === 'NO_TOOL_CALL') {
        return { activity: { ...base, kind: 'done' }, triggerScan: true }
      }
      return { activity: null, triggerScan: true }
    default:
      return { activity: null, triggerScan: false }
  }
}

export class HookServer {
  private server: Server | null = null
  private port = DEFAULT_HOOK_PORT
  private control: ControlHandlers | null = null

  constructor(
    private readonly onActivity: (ev: ActivityEvent) => void,
    private readonly onPostInvocation: () => void
  ) {}

  setControlHandlers(handlers: ControlHandlers): void {
    this.control = handlers
  }

  getPort(): number {
    return this.port
  }

  start(): Promise<number> {
    return new Promise((resolve) => {
      const server = createServer((req, res) => this.handleRequest(req, res))
      this.server = server

      server.on('error', () => {
        server.listen(0, '127.0.0.1', () => {
          const addr = server.address()
          if (addr && typeof addr === 'object') {
            this.port = addr.port
            writePortFile(this.port)
          }
          resolve(this.port)
        })
      })

      server.listen(DEFAULT_HOOK_PORT, '127.0.0.1', () => {
        this.port = DEFAULT_HOOK_PORT
        writePortFile(this.port)
        resolve(this.port)
      })
    })
  }

  stop(): Promise<void> {
    return new Promise((resolve) => {
      if (!this.server) return resolve()
      this.server.close(() => {
        this.server = null
        resolve()
      })
    })
  }

  private sendJson(res: ServerResponse, status: number, payload: unknown): void {
    res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8' })
    res.end(JSON.stringify(payload))
  }

  private handleRequest(req: IncomingMessage, res: ServerResponse): void {
    const url = req.url ?? ''

    if (req.method === 'GET' && url === '/health') {
      this.sendJson(res, 200, { ok: true, port: this.port, pid: process.pid })
      return
    }

    if (req.method === 'GET' && url === '/status' && this.control) {
      this.sendJson(res, 200, this.control.getStatus())
      return
    }

    if (req.method === 'POST' && url.startsWith('/cmd/') && this.control) {
      switch (url) {
        case '/cmd/dashboard':
          this.control.openDashboard()
          this.sendJson(res, 200, { ok: true })
          return
        case '/cmd/sync':
          this.sendJson(res, 200, { ok: true, snapshot: this.control.syncHistory() })
          return
        case '/cmd/reset':
          this.sendJson(res, 200, { ok: true, snapshot: this.control.resetAsEgg() })
          return
        case '/cmd/evolve':
          this.sendJson(res, 200, { ok: true, snapshot: this.control.triggerEvolution() })
          return
        case '/cmd/quit':
          this.sendJson(res, 200, { ok: true })
          setTimeout(() => this.control?.quit(), 80)
          return
      }
    }

    if (req.method !== 'POST' || url !== '/hook') {
      res.writeHead(404)
      res.end()
      return
    }

    let body = ''
    req.setEncoding('utf8')
    req.on('data', (chunk) => {
      if (body.length < 65536) body += chunk
    })
    req.on('end', () => {
      this.sendJson(res, 200, { ok: true })
      try {
        const parsed = JSON.parse(body) as RawRelayPayload
        const { activity, triggerScan } = mapRelayToActivity(parsed)
        if (activity) this.onActivity(activity)
        if (triggerScan) this.onPostInvocation()
      } catch {
        // ignore malformed JSON
      }
    })
  }
}
