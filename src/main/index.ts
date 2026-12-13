import { app, BrowserWindow, ipcMain, Menu } from 'electron'
import type { ActivityKind, AgentSource, PetAnim, PetCommand, PetFacing, PetForm, PetSnapshot } from '@shared/types'
import {
  computeFacingForWindow,
  createDashboardWindow,
  createPetWindow,
  getDefaultPosition,
  saveWindowPosition,
} from './windows'
import { PetService } from './petService'
import { AppTray, getAutoLaunchEnabled, setAutoLaunchEnabled } from './tray'

let petWindow: BrowserWindow | null = null
let dashboardWindow: BrowserWindow | null = null
let petService: PetService | null = null
let appTray: AppTray | null = null
let alwaysOnTop = true
let currentFacing: PetFacing | null = null

function sendCommand(cmd: PetCommand): void {
  if (petWindow && !petWindow.isDestroyed()) {
    petWindow.webContents.send('pet:command', cmd)
  }
}

function broadcastSnapshot(snap: PetSnapshot): void {
  if (petWindow && !petWindow.isDestroyed()) {
    petWindow.webContents.send('pet:snapshot', snap)
  }
  if (dashboardWindow && !dashboardWindow.isDestroyed()) {
    dashboardWindow.webContents.send('pet:snapshot', snap)
  }
  appTray?.refresh()
}

function openOrFocusDashboard(): void {
  if (dashboardWindow && !dashboardWindow.isDestroyed()) {
    if (dashboardWindow.isMinimized()) dashboardWindow.restore()
    dashboardWindow.focus()
    return
  }
  dashboardWindow = createDashboardWindow()
  dashboardWindow.on('closed', () => {
    dashboardWindow = null
  })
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

  ipcMain.on('pet:open-dashboard', () => {
    openOrFocusDashboard()
  })

  ipcMain.handle('pet:get-snapshot', () => petService!.getSnapshot())
  ipcMain.handle('pet:sync-history', () => petService!.syncHistory())
  ipcMain.handle('pet:reset-as-egg', () => petService!.resetAsEgg())
  ipcMain.handle('pet:scan-now', () => petService!.scanIncremental(true))
  ipcMain.handle('pet:trigger-evolution', () => petService!.triggerEvolution())
  ipcMain.handle('pet:complete-evolution', (_event, newForm: PetForm) =>
    petService!.completeEvolution(newForm)
  )
  ipcMain.handle('pet:get-hook-status', () => petService!.getHookStatus())
  ipcMain.handle('pet:install-hooks', (_event, source?: AgentSource) => petService!.installHooks(source ?? 'antigravity'))
  ipcMain.handle('pet:uninstall-hooks', (_event, source?: AgentSource) => petService!.uninstallHooks(source ?? 'antigravity'))
  ipcMain.handle('pet:simulate-activity', (_event, kind: ActivityKind, toolName?: string) => {
    petService!.handleActivity({
      source: 'antigravity',
      sessionId: 'simulate',
      kind,
      toolName,
      timestamp: Date.now(),
    })
  })
  ipcMain.handle('app:get-auto-launch', () => getAutoLaunchEnabled())
  ipcMain.handle('app:set-auto-launch', (_event, enabled: boolean) => {
    const next = setAutoLaunchEnabled(enabled)
    appTray?.refresh()
    return next
  })

  ipcMain.on('pet:open-context-menu', (_event, state: { form: PetForm; anim: PetAnim }) => {
    if (!petWindow || petWindow.isDestroyed()) return
    const snap = petService!.getSnapshot()
    const evoItem: Electron.MenuItemConstructorOptions[] = snap.pendingEvolution
      ? [
          {
            label: snap.pendingEvolution === 'bit' ? '🥚 立即孵化！(egg → bit)' : '✨ 立即进化！(bit → byte)',
            click: () => petService!.triggerEvolution(),
          },
          { type: 'separator' },
        ]
      : []

    const menu = Menu.buildFromTemplate([
      {
        label: `Gravi · Lv.${snap.level} (${snap.totalXp.toLocaleString()} XP)`,
        enabled: false,
      },
      { type: 'separator' },
      ...evoItem,
      {
        label: '📊 打开状态与统计面板',
        click: () => openOrFocusDashboard(),
      },
      {
        label: '🔄 立即扫描 Antigravity 日志',
        click: () => petService!.scanIncremental(true),
      },
      { type: 'separator' },
      {
        label: '调试：切换形态',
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
        label: '调试：切换动作',
        submenu: (['idle', 'think', 'work', 'happy', 'error', 'sleep'] as PetAnim[]).map((anim) => ({
          label: anim,
          type: 'radio' as const,
          checked: state.anim === anim,
          click: () => sendCommand({ type: 'set-anim', anim }),
        })),
      },
      {
        label: '调试：播放过渡演出',
        submenu: [
          { label: '🥚 孵化演出 (egg → bit)', click: () => sendCommand({ type: 'play-hatch' }) },
          { label: '✨ 进化演出 (bit → byte)', click: () => sendCommand({ type: 'play-evolve' }) },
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
  app.whenReady().then(async () => {
    petService = new PetService({
      onSnapshot: broadcastSnapshot,
      onPetCommand: sendCommand,
    })
    petService.setControlHandlers({
      getStatus: () => ({
        snapshot: petService!.getSnapshot(),
        hooks: petService!.getHookStatus(),
        pid: process.pid,
      }),
      openDashboard: () => openOrFocusDashboard(),
      syncHistory: () => petService!.syncHistory(),
      resetAsEgg: () => petService!.resetAsEgg(),
      triggerEvolution: () => petService!.triggerEvolution(),
      quit: () => app.quit(),
    })
    await petService.start()
    registerIpc()
    petWindow = createPetWindow()
    petWindow.webContents.on('did-finish-load', () => {
      syncFacing(true)
      if (petService) {
        broadcastSnapshot(petService.getSnapshot())
      }
    })

    appTray = new AppTray({
      getSnapshot: () => petService!.getSnapshot(),
      openDashboard: () => openOrFocusDashboard(),
      isPetVisible: () => Boolean(petWindow && !petWindow.isDestroyed() && petWindow.isVisible()),
      togglePetVisible: () => {
        if (!petWindow || petWindow.isDestroyed()) return false
        if (petWindow.isVisible()) {
          petWindow.hide()
          return false
        } else {
          petWindow.show()
          return true
        }
      },
      resetPosition: () => {
        if (!petWindow || petWindow.isDestroyed()) return
        const pos = getDefaultPosition()
        petWindow.setPosition(pos.x, pos.y)
        saveWindowPosition(petWindow)
        syncFacing(true)
      },
      quit: () => app.quit(),
    })
    appTray.init()
  })

  app.on('before-quit', async () => {
    appTray?.destroy()
    await petService?.stop()
  })

  app.on('window-all-closed', () => {
    if (process.platform !== 'darwin') app.quit()
  })
}
