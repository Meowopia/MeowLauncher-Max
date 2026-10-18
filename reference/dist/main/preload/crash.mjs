"use strict";
const e = require("electron");
e.contextBridge.exposeInMainWorld("api", {
  onErrorInfo: (r) => {
    (e.ipcRenderer.send("crash-window:ready-to-show"),
      e.ipcRenderer.once("crash-window:error-info", (o, n) => {
        r(n);
      }));
  },
  confirmQuit: () => {
    e.ipcRenderer.send("app:confirm-quit");
  },
  relaunch: () => {
    e.ipcRenderer.send("app:relaunch");
  },
});
