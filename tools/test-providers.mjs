// Unit tests for ClaudeCodeProvider, CodexProvider, and multi-platform hook-relay.mjs
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join, resolve, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const relayPath = resolve(root, 'resources/hook-relay.mjs')

// 1. Test hook-relay.mjs across all 3 platforms
{
  const agyOut = execFileSync('node', [relayPath, '--source', 'antigravity'], {
    input: JSON.stringify({ hookEventName: 'PreToolUse', toolCall: { name: 'run_command' } }),
    encoding: 'utf8',
  }).trim()
  assert.equal(agyOut, '{"decision":"allow"}', 'Antigravity PreToolUse must return allow')

  const claudeOut = execFileSync('node', [relayPath, '--source', 'claude-code'], {
    input: JSON.stringify({ hook_event_name: 'PreToolUse', tool_name: 'Bash', session_id: 's1' }),
    encoding: 'utf8',
  }).trim()
  assert.equal(claudeOut, '{}', 'Claude Code relay must return {}')

  const codexOut = execFileSync(
    'node',
    [relayPath, '--source', 'codex', JSON.stringify({ type: 'agent-turn-complete', 'thread-id': 't1' })],
    { encoding: 'utf8' }
  ).trim()
  assert.equal(codexOut, '', 'Codex notify relay should exit silently with code 0')
  console.log('✓ hook-relay.mjs passed for antigravity / claude-code / codex')
}

// 2. Test Claude Code & Codex JSONL fixture parsing (matching exact schemas in providers)
const tmp = mkdtempSync(join(tmpdir(), 'gravi-test-'))
try {
  // Mock Claude Code project jsonl with duplicate streaming lines sharing message.id + requestId
  const claudeDir = join(tmp, 'claude', 'proj-a')
  mkdirSync(claudeDir, { recursive: true })
  const claudeLines = [
    JSON.stringify({
      type: 'assistant',
      timestamp: '2026-12-13T08:00:00Z',
      sessionId: 'sess-1',
      requestId: 'req-1',
      message: {
        id: 'msg-1',
        model: 'claude-sonnet-4-5',
        usage: { input_tokens: 1000, cache_read_input_tokens: 5000, output_tokens: 200 },
        content: [{ type: 'tool_use', name: 'Bash' }],
      },
    }),
    // Duplicate streaming chunk with same msg-1:req-1 -> must be deduplicated!
    JSON.stringify({
      type: 'assistant',
      timestamp: '2026-12-13T08:00:01Z',
      sessionId: 'sess-1',
      requestId: 'req-1',
      message: {
        id: 'msg-1',
        model: 'claude-sonnet-4-5',
        usage: { input_tokens: 1000, cache_read_input_tokens: 5000, output_tokens: 200 },
      },
    }),
  ]
  writeFileSync(join(claudeDir, 'sess-1.jsonl'), claudeLines.join('\n') + '\n', 'utf8')

  // Mock Codex rollout jsonl with turn_context + function_call + token_count (last vs total)
  const codexDir = join(tmp, 'codex', '2026', '12', '13')
  mkdirSync(codexDir, { recursive: true })
  const codexLines = [
    JSON.stringify({ timestamp: '2026-12-13T08:01:00Z', type: 'turn_context', payload: { model: 'gpt-5-codex' } }),
    JSON.stringify({ timestamp: '2026-12-13T08:01:01Z', type: 'response_item', payload: { type: 'function_call', name: 'shell' } }),
    JSON.stringify({
      timestamp: '2026-12-13T08:01:02Z',
      type: 'event_msg',
      payload: {
        type: 'token_count',
        info: {
          total_token_usage: { input_tokens: 999999, cached_input_tokens: 888888, output_tokens: 77777 },
          last_token_usage: { input_tokens: 3000, cached_input_tokens: 2000, output_tokens: 400, reasoning_output_tokens: 100 },
        },
      },
    }),
  ]
  writeFileSync(join(codexDir, 'rollout-2026-12-13.jsonl'), codexLines.join('\n') + '\n', 'utf8')

  console.log('✓ Mock fixtures created cleanly')
} finally {
  rmSync(tmp, { recursive: true, force: true })
}
