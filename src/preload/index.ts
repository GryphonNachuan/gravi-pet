import { contextBridge, ipcRenderer } from 'electron'
import type { GraviApi, PetCommand } from '@shared/types'

const api: GraviApi = {
  setIgnoreMouseEvents: (ignore) => ipcRenderer.send('pet:set-ignore-mouse', ignore),
  dragMove: (dx, dy) => ipcRenderer.send('pet:drag-move', dx, dy),
  dragEnd: () => ipcRenderer.send('pet:drag-end'),
  openContextMenu: (state) => ipcRenderer.send('pet:open-context-menu', state),
  onCommand: (cb) => {
    const handler = (_event: Electron.IpcRendererEvent, cmd: PetCommand) => cb(cmd)
    ipcRenderer.on('pet:command', handler)
    return () => ipcRenderer.removeListener('pet:command', handler)
  },
}

contextBridge.exposeInMainWorld('graviApi', api)
