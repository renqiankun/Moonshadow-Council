import { contextBridge, ipcRenderer } from 'electron'

const desktopApi = Object.freeze({
  getVersion: (): Promise<string> => ipcRenderer.invoke('app:get-version'),
  window: Object.freeze({
    minimize: () => ipcRenderer.send('window:minimize'),
    toggleMaximize: () => ipcRenderer.send('window:toggle-maximize'),
    close: () => ipcRenderer.send('window:close'),
  }),
})

contextBridge.exposeInMainWorld('desktop', desktopApi)
