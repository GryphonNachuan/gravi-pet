import { app } from 'electron'
import { existsSync, mkdirSync, readFileSync, renameSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import type { PetSaveData } from '@shared/types'
import { createInitialSave } from '@shared/progression'

export interface FileCursor {
  byteOffset: number
  lastStepIndex: number
  seenIds?: string[]
  lastModel?: string
}

export type CursorMap = Record<string, FileCursor>

function atomicWriteJson(filePath: string, data: unknown): void {
  mkdirSync(dirname(filePath), { recursive: true })
  const tmp = `${filePath}.tmp`
  writeFileSync(tmp, JSON.stringify(data, null, 2), 'utf8')
  renameSync(tmp, filePath)
}

export class SaveStore {
  private readonly savePath: string
  private readonly cursorPath: string
  private save: PetSaveData
  private cursors: CursorMap

  constructor(baseDir?: string) {
    const dir = baseDir ?? app.getPath('userData')
    this.savePath = join(dir, 'save.json')
    this.cursorPath = join(dir, 'cursors.json')
    this.save = this.loadSave()
    this.cursors = this.loadCursors()
  }

  private loadSave(): PetSaveData {
    try {
      if (!existsSync(this.savePath)) return createInitialSave()
      const parsed = JSON.parse(readFileSync(this.savePath, 'utf8')) as Partial<PetSaveData>
      return { ...createInitialSave(), ...parsed }
    } catch {
      return createInitialSave()
    }
  }

  private loadCursors(): CursorMap {
    try {
      if (!existsSync(this.cursorPath)) return {}
      return JSON.parse(readFileSync(this.cursorPath, 'utf8')) as CursorMap
    } catch {
      return {}
    }
  }

  hasExistingSaveFile(): boolean {
    return existsSync(this.savePath)
  }

  getSave(): PetSaveData {
    return this.save
  }

  setSave(next: PetSaveData): void {
    this.save = next
    this.flushSave()
  }

  flushSave(): void {
    atomicWriteJson(this.savePath, this.save)
  }

  getCursors(): CursorMap {
    return this.cursors
  }

  setCursor(filePath: string, cursor: FileCursor): void {
    this.cursors[filePath] = cursor
  }

  clearCursors(): void {
    this.cursors = {}
    this.flushCursors()
  }

  flushCursors(): void {
    atomicWriteJson(this.cursorPath, this.cursors)
  }
}
