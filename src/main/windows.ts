import { app, BrowserWindow, nativeImage, screen } from 'electron'
import { existsSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import type { PetFacing } from '@shared/types'
import { resolveResourcePath } from './tray'

export const PET_WINDOW_WIDTH = 220
export const PET_WINDOW_HEIGHT = 240

export function computeFacingForWindow(win: BrowserWindow): PetFacing {
  const bounds = win.getBounds()
  const display = screen.getDisplayMatching(bounds)
  const petCenterX = bounds.x + bounds.width / 2
  const screenCenterX = display.workArea.x + display.workArea.width / 2
  // Left half of screen -> face right; right half of screen -> face left
  return petCenterX < screenCenterX ? 'right' : 'left'
}

interface SavedPos {
  x: number
  y: number
}

function posFilePath(): string {
  return join(app.getPath('userData'), 'window-pos.json')
}

export function getDefaultPosition(): SavedPos {
  const { workArea } = screen.getPrimaryDisplay()
  return {
    x: Math.round(workArea.x + workArea.width - PET_WINDOW_WIDTH - 36),
    y: Math.round(workArea.y + workArea.height - PET_WINDOW_HEIGHT - 24),
  }
}

function loadSavedPosition(): SavedPos {
  const fallback = getDefaultPosition()
  try {
    const file = posFilePath()
    if (!existsSync(file)) return fallback
    const parsed = JSON.parse(readFileSync(file, 'utf8')) as Partial<SavedPos>
    if (typeof parsed.x !== 'number' || typeof parsed.y !== 'number') return fallback
    // Ensure saved position is still inside at least one connected display
    const displays = screen.getAllDisplays()
    const visible = displays.some((d) => {
      const b = d.workArea
      return (
        parsed.x! + PET_WINDOW_WIDTH > b.x + 20 &&
        parsed.x! < b.x + b.width - 20 &&
        parsed.y! + PET_WINDOW_HEIGHT > b.y + 20 &&
        parsed.y! < b.y + b.height - 20
      )
    })
    return visible ? { x: Math.round(parsed.x), y: Math.round(parsed.y) } : fallback
  } catch {
    return fallback
  }
}

export function saveWindowPosition(win: BrowserWindow): void {
  try {
    const [x, y] = win.getPosition()
    writeFileSync(posFilePath(), JSON.stringify({ x, y }), 'utf8')
  } catch {
    // ignore disk errors
  }
}

export function createPetWindow(): BrowserWindow {
  const pos = loadSavedPosition()
  const win = new BrowserWindow({
    width: PET_WINDOW_WIDTH,
    height: PET_WINDOW_HEIGHT,
    x: pos.x,
    y: pos.y,
    transparent: true,
    frame: false,
    alwaysOnTop: true,
    skipTaskbar: true,
    resizable: false,
    hasShadow: false,
    focusable: true,
    webPreferences: {
      preload: join(__dirname, '../preload/index.js'),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: false,
    },
  })

  win.setAlwaysOnTop(true, 'screen-saver')
  win.setIgnoreMouseEvents(true, { forward: true })

  if (process.env.ELECTRON_RENDERER_URL) {
    win.loadURL(process.env.ELECTRON_RENDERER_URL)
  } else {
    win.loadFile(join(__dirname, '../renderer/index.html'))
  }

  return win
}

export function createDashboardWindow(): BrowserWindow {
  const iconPath = resolveResourcePath('icon.png')
  const win = new BrowserWindow({
    width: 600,
    height: 700,
    minWidth: 520,
    minHeight: 560,
    title: 'Gravi Pet · 状态与成长面板',
    icon: nativeImage.createFromPath(iconPath),
    backgroundColor: '#131522',
    autoHideMenuBar: true,
    webPreferences: {
      preload: join(__dirname, '../preload/index.js'),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: false,
    },
  })

  if (process.env.ELECTRON_RENDERER_URL) {
    win.loadURL(`${process.env.ELECTRON_RENDERER_URL}/dashboard.html`)
  } else {
    win.loadFile(join(__dirname, '../renderer/dashboard.html'))
  }

  return win
}
