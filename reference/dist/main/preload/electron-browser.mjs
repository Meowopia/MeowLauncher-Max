"use strict";
const r = require("electron"),
  i = {
    close() {
      return r.ipcRenderer.invoke("tab-browser:close");
    },
    minimize() {
      return r.ipcRenderer.invoke("tab-browser:minimize");
    },
    maximize() {
      return r.ipcRenderer.invoke("tab-browser:maximize");
    },
    unmaximize() {
      return r.ipcRenderer.invoke("tab-browser:unmaximize");
    },
    setActiveTab: async (e) => r.ipcRenderer.invoke("tab-browser:set-active-tab", e),
    closeTab: async (e) => r.ipcRenderer.invoke("tab-browser:close-tab", e),
    getTabs: async () => r.ipcRenderer.invoke("tab-browser:get-tabs"),
    getActiveTab: async () => r.ipcRenderer.invoke("tab-browser:get-active-tab"),
    reload: async (e) => r.ipcRenderer.invoke("tab-browser:reload", e),
    goBack: async (e) => r.ipcRenderer.invoke("tab-browser:go-back", e),
    goForward: async (e) => r.ipcRenderer.invoke("tab-browser:go-forward", e),
    openWithDefaultBrowser: async (e) => r.ipcRenderer.invoke("default-browser:openPage", e),
    onTabActivated: (e) => {
      r.ipcRenderer.on("tab-activated", (t, n) => {
        e(n);
      });
    },
    onTabClosed: (e) => {
      r.ipcRenderer.on("tab-closed", (t, n) => {
        e(n);
      });
    },
    onTabTitleUpdated: (e) => {
      r.ipcRenderer.on("tab-title-updated", (t, n, o) => {
        e(n, o);
      });
    },
    onTabStartLoading: (e) => {
      r.ipcRenderer.on("tab-start-loading", (t, n) => {
        e(n);
      });
    },
    onTabFinishedLoading: (e) => {
      r.ipcRenderer.on("tab-finished-loading", (t, n, o) => {
        e(n, o);
      });
    },
    onTabLoadError: (e) => {
      r.ipcRenderer.on("tab-load-error", (t, n, o, a) => {
        e(n, o, a);
      });
    },
    onTabNavigationUpdated: (e) => {
      r.ipcRenderer.on("tab-navigation-updated", (t, n, o) => {
        e(n, o);
      });
    },
    onTabFaviconUpdated: (e) => {
      r.ipcRenderer.on("tab-favicon-updated", (t, n, o) => {
        e(n, o);
      });
    },
  },
  c = {
    storeGet: (e) => r.ipcRenderer.invoke("electron-store:get", e),
    storeSet: (e, t) => r.ipcRenderer.invoke("electron-store:set", e, t),
  };
r.contextBridge.exposeInMainWorld("api", i);
r.contextBridge.exposeInMainWorld("utils", { electronStore: c });
