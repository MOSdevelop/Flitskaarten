const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('nativePrint', opts =>
  ipcRenderer.invoke('print', { duplex: opts && opts.duplex })
);
