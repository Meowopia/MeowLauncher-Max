const e =
  typeof require < "u"
    ? (function () {
        return require("electron");
      })()
    : (function () {
        return (
          console.error(
            'If you need to use "electron" in the Renderer process, make sure that "nodeIntegration" is enabled in the Main process.',
          ),
          {}
        );
      })();
let o;
if (typeof document > "u") {
  o = {};
  const n = [
    "invoke",
    "postMessage",
    "send",
    "sendSync",
    "sendTo",
    "sendToHost",
    "addListener",
    "emit",
    "eventNames",
    "getMaxListeners",
    "listenerCount",
    "listeners",
    "off",
    "on",
    "once",
    "prependListener",
    "prependOnceListener",
    "rawListeners",
    "removeAllListeners",
    "removeListener",
    "setMaxListeners",
  ];
  for (const r of n)
    o[r] = () => {
      throw new Error(`ipcRenderer doesn't work in a Web Worker.
You can see https://github.com/electron-vite/vite-plugin-electron/issues/69`);
    };
} else o = e.ipcRenderer;
const t = e.clipboard;
e.contextBridge;
e.crashReporter;
e.nativeImage;
const s = e.shell;
e.webFrame;
e.deprecate;
const i = e.app;
e.autoUpdater;
e.BaseWindow;
e.BrowserView;
const a = e.BrowserWindow;
e.contentTracing;
e.desktopCapturer;
const c = e.dialog,
  p = e.globalShortcut;
e.inAppPurchase;
const d = e.ipcMain,
  l = e.Menu;
e.MessageChannelMain;
e.MessagePortMain;
e.nativeTheme;
e.netLog;
e.Notification;
e.powerMonitor;
e.powerSaveBlocker;
const u = e.protocol;
e.pushNotifications;
e.safeStorage;
const w = e.screen,
  g = e.session;
e.ShareMenu;
e.TouchBar;
const h = e.Tray;
e.utilityProcess;
e.webContents;
const f = e.WebContentsView;
e.webFrameMain;
e.View;
export {
  a as BrowserWindow,
  l as Menu,
  h as Tray,
  f as WebContentsView,
  i as app,
  t as clipboard,
  e as default,
  c as dialog,
  p as globalShortcut,
  d as ipcMain,
  u as protocol,
  w as screen,
  g as session,
  s as shell,
};
