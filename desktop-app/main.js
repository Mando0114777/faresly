// فارسلي للكمبيوتر — تطبيق ويندوز محلي مفتوح من غير بيانات دخول.
// البيانات تتحفظ في قاعدة محلية على الجهاز (localStorage داخل مجلد
// بيانات التطبيق) وترجع بعد القفل والفتح.
const { app, BrowserWindow, Menu } = require('electron');
const path = require('path');

function createWindow() {
  const win = new BrowserWindow({
    width: 1400,
    height: 900,
    minWidth: 1024,
    minHeight: 640,
    autoHideMenuBar: true,
    title: 'فارسلي للكمبيوتر — موارد بشرية وحسابات',
    webPreferences: { contextIsolation: true, nodeIntegration: false },
  });
  Menu.setApplicationMenu(null);
  win.loadFile(path.join(__dirname, 'index.html'));
}

app.whenReady().then(createWindow);
app.on('window-all-closed', () => app.quit());
app.on('activate', () => {
  if (BrowserWindow.getAllWindows().length === 0) createWindow();
});
