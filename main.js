const { app, BrowserWindow } = require('electron');
const path = require('path');

function createWindow () {
  // 브라우저 창을 생성합니다.
  const mainWindow = new BrowserWindow({
    width: 800,
    height: 600,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js') // preload 스크립트를 사용한다면, 하지만 지금은 사용하지 않습니다.
    }
  });

  // index.html 파일을 로드합니다.
  mainWindow.loadFile('index.html');

  // 개발자 도구를 엽니다. (디버깅용)
  // mainWindow.webContents.openDevTools();
}

// 이 메서드는 Electron의 초기화가 완료되고
// 브라우저 창을 생성할 준비가 되었을 때 호출됩니다.
app.whenReady().then(() => {
  createWindow();

  app.on('activate', function () {
    // macOS에서는 dock 아이콘이 클릭되고 다른 윈도우가 열려있지 않을 때
    // 앱에서 새로운 창을 다시 여는 것이 일반적입니다.
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

// 모든 창이 닫혔을 때 앱을 종료합니다. (Windows & Linux)
app.on('window-all-closed', function () {
  if (process.platform !== 'darwin') app.quit();
});
