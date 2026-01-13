const { app, BrowserWindow, Menu } = require('electron');
const path = require('path');

function createWindow() {
  const win = new BrowserWindow({
    width: 800,
    height: 600,
    resizable: false, // заборона зміни розміру
    webPreferences: {
      preload: path.join(__dirname, 'preload.js')
    }
  });

  Menu.setApplicationMenu(null); // вимкнення стандартного меню
  win.loadFile(path.join(__dirname, '../index.html'));
}

app.whenReady().then(createWindow);
