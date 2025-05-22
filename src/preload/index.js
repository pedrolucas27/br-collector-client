const { contextBridge, ipcRenderer } = require('electron')

contextBridge.exposeInMainWorld('call', {
  listServers: (hostname) => ipcRenderer.invoke('grpc:list-servers', hostname),
  connect: (hostname, server) => ipcRenderer.invoke('grpc:connect', hostname, server),
  readCurrentValue: (connectionId, tag) =>
    ipcRenderer.invoke('grpc:read-current-value', connectionId, tag),
  getItemProperties: (connectionId, tag) =>
    ipcRenderer.invoke('grpc:get-item-properties', connectionId, tag),
  disconnect: (connectionId) => ipcRenderer.invoke('grpc:disconnect', connectionId),
  listBRCollectorServices: (host) => ipcRenderer.invoke("windows:list-brc", host)
})
