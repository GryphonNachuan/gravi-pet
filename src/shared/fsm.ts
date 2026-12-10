import type { PetAnim, PetForm } from './types'

export type LogicalAction = 'idle' | 'think' | 'work' | 'happy' | 'error' | 'sleep' | 'hatch' | 'evolve'

const PRIORITY: Record<LogicalAction, number> = {
  sleep: 0,
  idle: 1,
  think: 2,
  work: 3,
  happy: 4,
  error: 5,
  hatch: 10,
  evolve: 10,
}

/**
 * Maps a logical action to the concrete sprite animation available for the given form.
 */
export function resolveAnim(form: PetForm, action: LogicalAction): PetAnim {
  if (form === 'egg') {
    if (action === 'hatch') return 'hatch'
    if (action === 'idle' || action === 'sleep') return 'idle'
    return 'wobble'
  }
  if (action === 'hatch') return 'idle'
  if (action === 'evolve') return form === 'bit' ? 'evolve' : 'happy'
  return action
}

export function canPreempt(current: LogicalAction, incoming: LogicalAction): boolean {
  if (current === 'hatch' || current === 'evolve') return false
  return PRIORITY[incoming] >= PRIORITY[current] || incoming === 'idle' || incoming === 'sleep'
}

export function nextFormAfterTransition(form: PetForm, anim: PetAnim): PetForm | null {
  if (form === 'egg' && anim === 'hatch') return 'bit'
  if (form === 'bit' && anim === 'evolve') return 'byte'
  return null
}
