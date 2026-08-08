const { app, BrowserWindow } = require('electron');
const path = require('path');
const fs = require('fs');

function createWindow() {
  const win = new BrowserWindow({
    width: 1200,
    height: 780,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false
    }
  });

  const wwwIndex = path.join(__dirname, '..', 'www', 'index.html');
  const fallbackIndex = path.join(__dirname, '..', 'index.html');
  const loadPath = fs.existsSync(wwwIndex) ? `file://${wwwIndex}` : `file://${fallbackIndex}`;

  win.loadURL(loadPath);

  // Optional: open devtools when in development
  if (process.env.ELECTRON_DEBUG) {
    win.webContents.openDevTools();
  }
}

app.whenReady().then(createWindow);

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});

app.on('activate', () => {
  if (BrowserWindow.getAllWindows().length === 0) createWindow();
});
