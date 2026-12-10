import { app, Menu, nativeImage, Tray } from 'electron'
import { existsSync } from 'node:fs'
import { resolve } from 'node:path'
import type { PetSnapshot } from '@shared/types'

export function resolveResourcePath(fileName: string): string {
  const candidates = [
    resolve(process.resourcesPath ?? '', fileName),
    resolve(app.getAppPath(), 'resources', fileName),
    resolve(__dirname, '../../resources', fileName),
  ]
  for (const c of candidates) {
    if (existsSync(c)) return c
  }
  return candidates[0]
}

export function getAutoLaunchEnabled(): boolean {
  try {
    return app.getLoginItemSettings().openAtLogin
  } catch {
    return false
  }
}

export function setAutoLaunchEnabled(enabled: boolean): boolean {
  try {
    app.setLoginItemSettings({ openAtLogin: enabled })
    return getAutoLaunchEnabled()
  } catch {
    return false
  }
}

export interface TrayCallbacks {
  getSnapshot: () => PetSnapshot
  openDashboard: () => void
  togglePetVisible: () => boolean
  isPetVisible: () => boolean
  resetPosition: () => void
  quit: () => void
}

export class AppTray {
  private tray: Tray | null = null

  constructor(private readonly cb: TrayCallbacks) {}

  init(): void {
    const iconPath = resolveResourcePath('tray-icon.png')
    const icon = nativeImage.createFromPath(iconPath)
    this.tray = new Tray(icon)
    this.tray.setToolTip('Gravi Pet')

    this.tray.on('click', () => {
      this.cb.openDashboard()
    })

    this.tray.on('right-click', () => {
      this.tray?.popUpContextMenu(this.buildMenu())
    })

    this.refresh()
  }

  refresh(): void {
    if (!this.tray) return
    const snap = this.cb.getSnapshot()
    this.tray.setToolTip(`Gravi Pet · Lv.${snap.level} (${snap.totalXp.toLocaleString()} XP)`)
    this.tray.setContextMenu(this.buildMenu())
  }

  destroy(): void {
    this.tray?.destroy()
    this.tray = null
  }

  private buildMenu(): Electron.Menu {
    const snap = this.cb.getSnapshot()
    return Menu.buildFromTemplate([
      { label: `Gravi · Lv.${snap.level} (${snap.totalXp.toLocaleString()} XP)`, enabled: false },
      { type: 'separator' },
      { label: '📊 打开状态与统计面板', click: () => this.cb.openDashboard() },
      {
        label: this.cb.isPetVisible() ? '🙈 隐藏桌宠' : '👀 显示桌宠',
        click: () => {
          this.cb.togglePetVisible()
          this.refresh()
        },
      },
      { label: '📍 重置位置到右下角', click: () => this.cb.resetPosition() },
      { type: 'separator' },
      {
        label: '⚡ 开机自动启动',
        type: 'checkbox',
        checked: getAutoLaunchEnabled(),
        click: (item) => {
          setAutoLaunchEnabled(item.checked)
          this.refresh()
        },
      },
      { type: 'separator' },
      { label: '🚪 退出 Gravi Pet', click: () => this.cb.quit() },
    ])
  }
}
