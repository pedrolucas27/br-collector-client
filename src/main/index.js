import { electronApp, is, optimizer } from '@electron-toolkit/utils';
import { app, BrowserWindow, ipcMain, shell } from 'electron';
import { join, resolve } from 'path';

import { GRPCClient } from './grpc_client';
import { listBRCollectorServices } from './windows_client';

function createWindow() {
  const iconPath = resolve(__dirname, '..', '..', 'resources', 'br-collector.ico');

  // Create the browser window.
  const mainWindow = new BrowserWindow({
    width: 900,
    height: 900,
    show: false,
    autoHideMenuBar: true,
    icon: iconPath,
    webPreferences: {
      preload: join(__dirname, '../preload/index.js'),
      //sandbox: false
    },
  })

  mainWindow.on('ready-to-show', () => {
    mainWindow.show()
  })

  mainWindow.webContents.setWindowOpenHandler((details) => {
    shell.openExternal(details.url)
    return { action: 'deny' }
  })

  // HMR for renderer base on electron-vite cli.
  // Load the remote URL for development or the local html file for production.
  if (is.dev && process.env['ELECTRON_RENDERER_URL']) {
    mainWindow.loadURL(process.env['ELECTRON_RENDERER_URL'])
  } else {
    mainWindow.loadFile(join(__dirname, '../renderer/index.html'))
  }
}

// This method will be called when Electron has finished
// initialization and is ready to create browser windows.
// Some APIs can only be used after this event occurs.
app.whenReady().then(() => {
  app.setName('Cliente BR-Collector');

  // Set app user model id for windows
  electronApp.setAppUserModelId('lii.imd.ufrn.br')

  // Default open or close DevTools by F12 in development
  // and ignore CommandOrControl + R in production.
  // see https://github.com/alex8088/electron-toolkit/tree/master/packages/utils
  app.on('browser-window-created', (_, window) => {
    optimizer.watchWindowShortcuts(window)
  })

  // IPC test
  ipcMain.on('ping', () => console.log('pong'))

  createWindow()

  app.on('activate', function () {
    // On macOS it's common to re-create a window in the app when the
    // dock icon is clicked and there are no other windows open.
    if (BrowserWindow.getAllWindows().length === 0) createWindow()
  })
})

// Quit when all windows are closed, except on macOS. There, it's common
// for applications and their menu bar to stay active until the user quits
// explicitly with Cmd + Q.
app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit()
  }
})

// gRPC Calls
let client = new GRPCClient();

ipcMain.handle("grpc:create-client", async (__, host, port, serviceName) => {
  client.setConfig(host, port);
});

ipcMain.handle("grpc:list-servers", async (__, hostname) => {
  return await client.listServers(hostname);
});

ipcMain.handle("grpc:connect", async (__, hostname, server) => {
  return await client.connect(hostname, server);
});

ipcMain.handle("grpc:read-current-value", async (__, connectionId, tag) => {
  return await client.readCurrentValue(connectionId, tag);
});

ipcMain.handle("grpc:get-item-properties", async (__, connectionId, tag) => {
  return await client.getItemProperties(connectionId, tag);
});

ipcMain.handle("grpc:disconnect", async (__, connectionId) => {
  return await client.disconnect(connectionId);
});

ipcMain.handle("grpc:browse-node", async (__, connectionId, node) => {
  return await client.browseNode(connectionId, node);
});

ipcMain.handle("grpc:create-group", async (__, connectionId, groupName, percentDeadband, updateRate) => {
  return await client.createGroup(connectionId, groupName, percentDeadband, updateRate);
});

// Windows calls
ipcMain.handle("windows:list-brc", async (__, host = "localhost") => {
  return new Promise((resolve) => {
    listBRCollectorServices((services) => {
      resolve(services);
    });
  });
})

