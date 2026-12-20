const { app, BrowserWindow, shell } = require('electron');
const path = require('path');

const APP_URL = 'https://zohr.vercel.app/';

function createWindow() {
  const win = new BrowserWindow({
    width: 1280,
    height: 820,
    minWidth: 380,
    minHeight: 600,
    title: 'Zohr — Learn Islam, Quran & Prayer Times',
    backgroundColor: '#08110f',
    icon: path.join(__dirname, 'build', 'icon.png'),
    autoHideMenuBar: true,
    show: false,
    webPreferences: {
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true
    }
  });

  win.once('ready-to-show', () => win.show());

  // Open external links outside Zohr / Google OAuth / Supabase in the system browser
  win.webContents.setWindowOpenHandler(({ url }) => {
    const allowed =
      url.startsWith('https://zohr.vercel.app') ||
      url.startsWith('https://accounts.google.com') ||
      url.startsWith('https://luzwpjetrpaaooffimdz.supabase.co');
    if (allowed) return { action: 'allow' };
    shell.openExternal(url).catch(() => {});
    return { action: 'deny' };
  });

  // Friendly dark offline fallback if internet is disconnected
  win.webContents.on('did-fail-load', (_event, errorCode, _desc, validatedURL, isMainFrame) => {
    if (!isMainFrame || errorCode === -3) return;
    if (validatedURL.startsWith('file://')) return;
    win.loadFile(path.join(__dirname, 'offline.html')).catch(() => {});
  });

  win.loadURL(APP_URL).catch(() => {
    win.loadFile(path.join(__dirname, 'offline.html')).catch(() => {});
  });
}

app.setName('Zohr');
app.whenReady().then(() => {
  createWindow();
  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});
