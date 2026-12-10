export type PetForm = 'egg' | 'bit' | 'byte'

export type PetFacing = 'left' | 'right'

export type PetAnim =
  | 'idle'
  | 'wobble'
  | 'hatch'
  | 'think'
  | 'work'
  | 'happy'
  | 'error'
  | 'sleep'
  | 'evolve'

export interface SpriteEntry {
  src: string
  frameWidth: number
  frameHeight: number
  frames: number
  fps: number
  loop: boolean
}

export type SpriteManifest = Record<PetForm, Partial<Record<PetAnim, SpriteEntry>>>

export interface PetCommand {
  type: 'set-form' | 'set-anim' | 'set-facing' | 'play-hatch' | 'play-evolve' | 'toast'
  form?: PetForm
  anim?: PetAnim
  facing?: PetFacing
  text?: string
}

export interface GraviApi {
  setIgnoreMouseEvents: (ignore: boolean) => void
  dragMove: (dx: number, dy: number) => void
  dragEnd: () => void
  openContextMenu: (state: { form: PetForm; anim: PetAnim }) => void
  onCommand: (cb: (cmd: PetCommand) => void) => () => void
}
