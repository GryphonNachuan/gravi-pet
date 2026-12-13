import { contextBridge, ipcRenderer } from 'electron'
import type { ActivityKind, AgentSource, GraviApi, PetCommand, PetForm, PetSnapshot } from '@shared/types'

const api: GraviApi = {
  setIgnoreMouseEvents: (ignore) => ipcRenderer.send('pet:set-ignore-mouse', ignore),
  dragMove: (dx, dy) => ipcRenderer.send('pet:drag-move', dx, dy),
  dragEnd: () => ipcRenderer.send('pet:drag-end'),
  openContextMenu: (state) => ipcRenderer.send('pet:open-context-menu', state),
  openDashboard: () => ipcRenderer.send('pet:open-dashboard'),
  getSnapshot: () => ipcRenderer.invoke('pet:get-snapshot'),
  syncHistory: () => ipcRenderer.invoke('pet:sync-history'),
  resetAsEgg: () => ipcRenderer.invoke('pet:reset-as-egg'),
  scanNow: () => ipcRenderer.invoke('pet:scan-now'),
  triggerEvolution: () => ipcRenderer.invoke('pet:trigger-evolution'),
  completeEvolution: (newForm: PetForm) => ipcRenderer.invoke('pet:complete-evolution', newForm),
  getHookStatus: () => ipcRenderer.invoke('pet:get-hook-status'),
  installHooks: (source?: AgentSource) => ipcRenderer.invoke('pet:install-hooks', source),
  uninstallHooks: (source?: AgentSource) => ipcRenderer.invoke('pet:uninstall-hooks', source),
  simulateActivity: (kind: ActivityKind, toolName?: string) =>
    ipcRenderer.invoke('pet:simulate-activity', kind, toolName),
  getAutoLaunch: () => ipcRenderer.invoke('app:get-auto-launch'),
  setAutoLaunch: (enabled: boolean) => ipcRenderer.invoke('app:set-auto-launch', enabled),
  onCommand: (cb) => {
    const handler = (_event: Electron.IpcRendererEvent, cmd: PetCommand) => cb(cmd)
    ipcRenderer.on('pet:command', handler)
    return () => ipcRenderer.removeListener('pet:command', handler)
  },
  onSnapshot: (cb) => {
    const handler = (_event: Electron.IpcRendererEvent, snap: PetSnapshot) => cb(snap)
    ipcRenderer.on('pet:snapshot', handler)
    return () => ipcRenderer.removeListener('pet:snapshot', handler)
  },
}

contextBridge.exposeInMainWorld('graviApi', api)
