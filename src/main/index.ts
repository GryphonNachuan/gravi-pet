import { app, BrowserWindow, ipcMain, Menu } from 'electron'
import type { PetAnim, PetCommand, PetFacing, PetForm } from '@shared/types'
import { computeFacingForWindow, createPetWindow, getDefaultPosition, saveWindowPosition } from './windows'

let petWindow: BrowserWindow | null = null
let alwaysOnTop = true
let currentFacing: PetFacing | null = null

function sendCommand(cmd: PetCommand): void {
  petWindow?.webContents.send('pet:command', cmd)
}

function syncFacing(force = false): void {
  if (!petWindow || petWindow.isDestroyed()) return
  const next = computeFacingForWindow(petWindow)
  if (force || next !== currentFacing) {
    currentFacing = next
    sendCommand({ type: 'set-facing', facing: next })
  }
}

function registerIpc(): void {
  ipcMain.on('pet:set-ignore-mouse', (_event, ignore: boolean) => {
    if (!petWindow || petWindow.isDestroyed()) return
    if (ignore) {
      petWindow.setIgnoreMouseEvents(true, { forward: true })
    } else {
      petWindow.setIgnoreMouseEvents(false)
    }
  })

  ipcMain.on('pet:drag-move', (_event, dx: number, dy: number) => {
    if (!petWindow || petWindow.isDestroyed()) return
    const [x, y] = petWindow.getPosition()
    petWindow.setPosition(Math.round(x + dx), Math.round(y + dy), false)
    syncFacing()
  })

  ipcMain.on('pet:drag-end', () => {
    if (!petWindow || petWindow.isDestroyed()) return
    saveWindowPosition(petWindow)
  })

  ipcMain.on('pet:open-context-menu', (_event, state: { form: PetForm; anim: PetAnim }) => {
    if (!petWindow || petWindow.isDestroyed()) return
    const menu = Menu.buildFromTemplate([
      { label: `Gravi Pet · 当前：${state.form} / ${state.anim}`, enabled: false },
      { type: 'separator' },
      {
        label: '切换形态（调试）',
        submenu: [
          {
            label: '🥚 数码蛋 (egg)',
            type: 'radio',
            checked: state.form === 'egg',
            click: () => sendCommand({ type: 'set-form', form: 'egg' }),
          },
          {
            label: '🐾 幼年期 Gravi Bit (bit)',
            type: 'radio',
            checked: state.form === 'bit',
            click: () => sendCommand({ type: 'set-form', form: 'bit' }),
          },
          {
            label: '⚡ 成长期 Gravi Byte (byte)',
            type: 'radio',
            checked: state.form === 'byte',
            click: () => sendCommand({ type: 'set-form', form: 'byte' }),
          },
        ],
      },
      {
        label: '切换动作（调试）',
        submenu: (['idle', 'think', 'work', 'happy', 'error', 'sleep'] as PetAnim[]).map((anim) => ({
          label: anim,
          type: 'radio' as const,
          checked: state.anim === anim,
          click: () => sendCommand({ type: 'set-anim', anim }),
        })),
      },
      {
        label: '播放过渡演出',
        submenu: [
          {
            label: '🥚 孵化演出 (egg → bit)',
            click: () => sendCommand({ type: 'play-hatch' }),
          },
          {
            label: '✨ 进化演出 (bit → byte)',
            click: () => sendCommand({ type: 'play-evolve' }),
          },
        ],
      },
      { type: 'separator' },
      {
        label: '窗口置顶',
        type: 'checkbox',
        checked: alwaysOnTop,
        click: (item) => {
          alwaysOnTop = item.checked
          petWindow?.setAlwaysOnTop(alwaysOnTop, 'screen-saver')
        },
      },
      {
        label: '重置位置到右下角',
        click: () => {
          if (!petWindow) return
          const pos = getDefaultPosition()
          petWindow.setPosition(pos.x, pos.y)
          saveWindowPosition(petWindow)
          syncFacing(true)
        },
      },
      { type: 'separator' },
      { label: '退出 Gravi Pet', click: () => app.quit() },
    ])
    menu.popup({ window: petWindow })
  })
}

const gotLock = app.requestSingleInstanceLock()
if (!gotLock) {
  app.quit()
} else {
  app.whenReady().then(() => {
    registerIpc()
    petWindow = createPetWindow()
    petWindow.webContents.on('did-finish-load', () => {
      syncFacing(true)
    })
  })

  app.on('window-all-closed', () => {
    if (process.platform !== 'darwin') app.quit()
  })
}
