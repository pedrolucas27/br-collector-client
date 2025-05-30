const { contextBridge, ipcRenderer } = require('electron')

contextBridge.exposeInMainWorld('call', {
  createGrpcClient: (host, port, serviceName) => ipcRenderer.invoke("grpc:create-client", host, port, serviceName),
  listServers: (hostname) => ipcRenderer.invoke('grpc:list-servers', hostname),
  connect: (hostname, server) => ipcRenderer.invoke('grpc:connect', hostname, server),
  readCurrentValue: (connectionId, tag) =>
    ipcRenderer.invoke('grpc:read-current-value', connectionId, tag),
  getItemProperties: (connectionId, tag) =>
    ipcRenderer.invoke('grpc:get-item-properties', connectionId, tag),
  disconnect: (connectionId) => ipcRenderer.invoke('grpc:disconnect', connectionId),
  browseNode: (connectionId, node) => ipcRenderer.invoke('grpc:browse-node', connectionId, node),
  createGroup: (connectionId, groupName, percentDeadband, updateRate) => ipcRenderer.invoke('grpc:create-group', connectionId, groupName, percentDeadband, updateRate),
  listBRCollectorServices: (host) => ipcRenderer.invoke("windows:list-brc", host)
})


