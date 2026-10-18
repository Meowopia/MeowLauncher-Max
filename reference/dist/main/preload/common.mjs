"use strict";
const o = require("electron");
console.log("common preload init");
o.contextBridge.exposeInMainWorld("electron", {
  openBrowser: (n) => {
    o.ipcRenderer.sendToHost("create-browser-window", n);
  },
  openMapleModal: () => {
    o.ipcRenderer.sendToHost("open-maple-modal");
  },
  sendIpcMessage: (n, e) => {
    o.ipcRenderer.sendToHost(n, e);
  },
  log: (n, e) => {
    o.ipcRenderer.sendToHost("log", n, e);
  },
  report: (n, e, i) => {
    o.ipcRenderer.sendToHost("report", n, e, i);
  },
});
o.ipcRenderer.on("login-launcher", (n, e) => {
  window.dispatchEvent(new CustomEvent("launcher-login-change", { detail: { data: e } }));
});
o.ipcRenderer.on("login-game", (n, e) => {
  window.dispatchEvent(new CustomEvent("game-login-change", { detail: { data: e } }));
});
o.ipcRenderer.on("background-disabled", (n, e) => {
  window.dispatchEvent(new CustomEvent("background-disabled-change", { detail: { data: e } }));
});
o.ipcRenderer.on("maple-services", (n, e) => {
  window.dispatchEvent(new CustomEvent("maple-services-change", { detail: { data: e } }));
});
o.ipcRenderer.on("switch-tab", (n, e) => {
  window.dispatchEvent(new CustomEvent("switch-tab", { detail: { data: e } }));
});
o.ipcRenderer.on("main-window-hidden", (n, e) => {
  window.dispatchEvent(new CustomEvent("main-window-hidden", { detail: { data: e } }));
});
o.ipcRenderer.on("base-config", (n, e) => {
  window.dispatchEvent(new CustomEvent("base-config", { detail: { data: e } }));
});
o.ipcRenderer.on("ipc-msg", (n, e, i) => {
  window.dispatchEvent(new CustomEvent(e, { detail: { data: i } }));
});
o.ipcRenderer.on("scroll-to-view", (n, e) => {
  const i = document.querySelector(e.selector);
  (console.log("data", e, i), i == null || i.scrollIntoView(e.options));
});
