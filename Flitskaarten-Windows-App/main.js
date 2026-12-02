const { app, BrowserWindow, ipcMain, Menu, nativeTheme } = require('electron');
const path = require('path');

let win = null;

function createWindow() {
  Menu.setApplicationMenu(null);
  win = new BrowserWindow({
    width: 1180, height: 820, minWidth: 760, minHeight: 560,
    title: 'Flitskaarten',
    show: false,
    backgroundColor: nativeTheme.shouldUseDarkColors ? '#111114' : '#f2f2f7',
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
      spellcheck: false
    }
  });
  win.once('ready-to-show', () => win.show());
  win.loadFile(path.join(__dirname, 'index.html'));
  win.webContents.setWindowOpenHandler(() => ({ action: 'deny' }));
  win.webContents.on('will-navigate', e => e.preventDefault());
}

// Het echte Windows-printvenster: A4, 100%, geen marges, dubbelzijdig vooraf ingesteld.
ipcMain.handle('print', (event, opts) => new Promise(resolve => {
  const allowed = ['simplex', 'shortEdge', 'longEdge'];
  const duplexMode = allowed.includes(opts && opts.duplex) ? opts.duplex : 'simplex';
  event.sender.print({
    silent: false,
    printBackground: true,
    color: true,
    landscape: false,
    pageSize: 'A4',
    margins: { marginType: 'none' },
    duplexMode
  }, (success, reason) => resolve({ ok: success, reason: reason || '' }));
}));

if (!app.requestSingleInstanceLock()) {
  app.quit();
} else {
  app.on('second-instance', () => {
    if (win) { if (win.isMinimized()) win.restore(); win.focus(); }
  });
  app.whenReady().then(createWindow);
  app.on('window-all-closed', () => app.quit());
}
