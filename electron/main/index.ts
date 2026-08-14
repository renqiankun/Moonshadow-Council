import { app, BrowserWindow, ipcMain, session, shell } from 'electron'
import { writeFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const currentDir = path.dirname(fileURLToPath(import.meta.url))
const isSmokeTest = process.env.MOONSHADOW_SMOKE === '1'
const capturePath = process.env.MOONSHADOW_CAPTURE
const isAutomatedRun = isSmokeTest || Boolean(capturePath)

if (!app.requestSingleInstanceLock()) {
  app.quit()
}

const isAllowedExternalUrl = (rawUrl: string) => {
  try {
    const url = new URL(rawUrl)
    return url.protocol === 'https:'
  } catch {
    return false
  }
}

const createWindow = () => {
  const window = new BrowserWindow({
    width: 1586,
    height: 992,
    minWidth: 1180,
    minHeight: 760,
    show: false,
    backgroundColor: '#050c12',
    frame: false,
    webPreferences: {
      preload: path.join(currentDir, '../preload/index.cjs'),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
      devTools: !app.isPackaged,
    },
  })

  window.once('ready-to-show', () => {
    if (!isAutomatedRun) window.show()
  })
  window.webContents.setWindowOpenHandler(({ url }) => {
    if (isAllowedExternalUrl(url)) void shell.openExternal(url)
    return { action: 'deny' }
  })
  window.webContents.on('will-navigate', (event, url) => {
    const currentUrl = window.webContents.getURL()
    if (url !== currentUrl) event.preventDefault()
  })

  const devServer = process.env.VITE_DEV_SERVER_URL
  if (devServer) void window.loadURL(devServer)
  else void window.loadFile(path.join(currentDir, '../../dist/index.html'))

  if (isAutomatedRun) {
    window.webContents.once('did-finish-load', () => {
      void window.webContents
        .executeJavaScript("document.querySelectorAll('.seat-card').length === 9 && Boolean(document.querySelector('.app-shell'))")
        .then(async (isReady) => {
          if (isReady && capturePath) {
            await new Promise((resolve) => setTimeout(resolve, 250))
            const image = await window.webContents.capturePage()
            await writeFile(capturePath, image.toPNG())
          }
          console.log(isReady ? 'ELECTRON_SMOKE_OK' : 'ELECTRON_SMOKE_FAILED')
          app.exit(isReady ? 0 : 1)
        })
        .catch(() => app.exit(1))
    })
  }
}

app.on('second-instance', () => {
  const window = BrowserWindow.getAllWindows()[0]
  if (!window) return
  if (window.isMinimized()) window.restore()
  window.focus()
})

app.whenReady().then(() => {
  session.defaultSession.setPermissionRequestHandler((_webContents, _permission, callback) => {
    callback(false)
  })
  session.defaultSession.webRequest.onHeadersReceived((details, callback) => {
    callback({
      responseHeaders: {
        ...details.responseHeaders,
        'Content-Security-Policy': [
          "default-src 'self'; img-src 'self' data:; style-src 'self' 'unsafe-inline'; font-src 'self'; script-src 'self'; connect-src 'self' ws://127.0.0.1:* http://127.0.0.1:*",
        ],
      },
    })
  })

  ipcMain.handle('app:get-version', () => app.getVersion())
  ipcMain.on('window:minimize', (event) => BrowserWindow.fromWebContents(event.sender)?.minimize())
  ipcMain.on('window:toggle-maximize', (event) => {
    const window = BrowserWindow.fromWebContents(event.sender)
    if (!window) return
    window.isMaximized() ? window.unmaximize() : window.maximize()
  })
  ipcMain.on('window:close', (event) => BrowserWindow.fromWebContents(event.sender)?.close())

  createWindow()
  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow()
  })
})

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit()
})
