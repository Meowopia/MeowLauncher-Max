"use strict";
const r = require("electron"),
  Z = require("node:events");
var a = ((e) => (
    (e.APP = "app"),
    (e.Game = "game"),
    (e.Competition = "competition"),
    (e.DLM = "dlm"),
    (e.Upgrader = "upgrader"),
    (e.Live = "live"),
    (e.Login = "login"),
    (e.Maple = "maple"),
    (e.Modal = "modal"),
    (e.Tips = "tips"),
    (e.Channel = "channel"),
    (e.Websocket = "websocket"),
    (e.MessageCenter = "message-center"),
    (e.SubAccount = "sub-account"),
    (e.MicroApp = "micro-app"),
    (e.Account = "account"),
    (e.MachineInfo = "machine-info"),
    e
  ))(a || {}),
  L = ((e) => (
    (e.Main = "main"),
    (e.Hall = "hall"),
    (e.Room = "room"),
    (e.Anchor = "anchor"),
    (e.Notify = "notify"),
    (e.Carousel = "carousel"),
    (e.LiveSetting = "live-setting"),
    (e.RoomSetting = "room-setting"),
    (e.FunctionSetting = "function-setting"),
    (e.VideoCenter = "video-center"),
    (e.StrategyCenter = "strategy-center"),
    (e.AnchorCompetition = "anchor-competition"),
    (e.CompetitionResult = "competition-result"),
    (e.CompetitionDetail = "competition-detail"),
    (e.IssueFeedback = "issue-feedback"),
    (e.Settings = "settings"),
    (e.GameSetting = "game-setting"),
    (e.Browser = "browser"),
    (e.Crash = "crash"),
    (e.TasVerify = "tas-verify"),
    (e.Faq = "faq"),
    (e.SystemSettings = "system-settings"),
    (e.GameMigration = "game-migration"),
    (e.MessageCenter = "message-center"),
    (e.Maple = "maple"),
    (e.Channel = "channel"),
    (e.Hidden = "hidden"),
    (e.liveStreamSetting = "live-stream-setting"),
    (e.CompetitionRecord = "competition-record"),
    (e.SubAccount = "sub-account"),
    (e.Helper = "helper"),
    (e.CloudGameWechatScan = "cloud-game-wechat-scan"),
    e
  ))(L || {});
const J = {
    getSerializedConfig: async () => r.ipcRenderer.invoke("config:get-serialized-config"),
    getTdmConfig: async () => r.ipcRenderer.invoke("config:get-tdm-config"),
  },
  X = {
    compressLogs: async (e, n, t) => r.ipcRenderer.invoke("logger:compress-logs", e, n, t),
    compressLogAndAttachFile: async (e, n, t, i, s, c, l) =>
      r.ipcRenderer.invoke("logger:compress-log-and-attach-file", e, n, t, i, s, c, l),
    writeToLogFile: async (e, n) => r.ipcRenderer.invoke("logger:write-to-log-file", e, n),
    deleteLogFile: async (e) => r.ipcRenderer.invoke("logger:delete-log-file", e),
    getLogDir: async () => r.ipcRenderer.invoke("logger:get-log-dir"),
    getGameLogFiles: async () => r.ipcRenderer.invoke("logger:get-game-log-files"),
    createGameLogZip: async (e) => r.ipcRenderer.invoke("logger:create-game-log-zip", e),
    createPetLogZip: async () => r.ipcRenderer.invoke("logger:create-pet-log-zip"),
    createSSOLogZip: async () => r.ipcRenderer.invoke("logger:create-sso-log-zip"),
    recordLowFps: async (e, n) => r.ipcRenderer.invoke("jank-detect:record-low-fps", e, n),
  },
  o = {
    subscribe: (e, n) => {
      const t = m.get(e) || [];
      return (
        t.length === 0 && r.ipcRenderer.send("event-bus:subscribe", e),
        t.push(n),
        m.set(e, t),
        () => {
          const i = m.get(e) || [],
            s = i.indexOf(n);
          (s !== -1 && i.splice(s, 1), m.set(e, i), i.length === 0 && r.ipcRenderer.send("event-bus:unsubscribe", e));
        }
      );
    },
    publish: (e) => {
      var n;
      (r.ipcRenderer.send("event-bus:publish", e),
        m.has(e.group) &&
          ((n = m.get(e.group)) == null ||
            n.forEach((t) => {
              t(e);
            })));
    },
  },
  m = new Map();
r.ipcRenderer.on("event-bus:msg", (e, n) => {
  (console.debug("receive event-bus:msg from main", n), (m.get(n.group) || []).forEach((i) => i(n)));
});
const Y = {
    send: async (e) => r.ipcRenderer.invoke("websocket:send", e),
    recover: async () => r.ipcRenderer.invoke("websocket:recover"),
    onMessage: (e, n) => {
      let t = "websocket";
      e !== void 0 && (t = "websocket-" + e.toString());
      const i = (s) => {
        n(s.data);
      };
      return o.subscribe(t, i);
    },
    onKickout: (e) => {
      const n = (t) => {
        t.event === "kickout" && e();
      };
      return o.subscribe(a.Websocket, n);
    },
    isConnected: async () => r.ipcRenderer.invoke("websocket:isConnected"),
    onDisconnect: (e) => {
      const n = (t) => {
        t.event === "disconnect" && e();
      };
      return o.subscribe(a.Websocket, n);
    },
  },
  W = new Map();
async function N(e) {
  let n = W.get(e);
  const t = Date.now();
  for (; !n && Date.now() - t < 6e3;) (await new Promise((i) => setTimeout(i, 100)), (n = W.get(e)));
  return n;
}
r.ipcRenderer.on("window:invoke-method-req", async (e, { seq: n, method: t, args: i }) => {
  const s = await N(t);
  s
    ? Promise.resolve(s(i)).then((c) => {
        e.sender.send("window:invoke-method-rsp", n, t, c);
      })
    : (console.warn("window:invoke-method: method not found, method: ", t),
      e.sender.send("window:invoke-method-rsp", n, t, null));
});
const y = new Z.EventEmitter();
r.ipcRenderer.on("window:invoke-method-rsp", async (e, { seq: n, method: t, rsp: i }) => {
  const s = `${t}-${n}`;
  y.emit(`window:invoke-method-rsp-${s}`, i);
});
let p = null;
const O = {
    createWindow: async (e, n = {}, t, i, s) =>
      e === L.Notify
        ? (console.warn("please create notify window with notify manager"), null)
        : e === L.Main || e === L.Browser
          ? (console.warn("please create main or browser window from main process"), null)
          : r.ipcRenderer.invoke("window:create", e, n, t, i, s),
    operateWindow: async (e, n, t) => r.ipcRenderer.send("window:operate", e, n, t),
    getWindows: async (e) => r.ipcRenderer.invoke("window:get-windows", e),
    getCurrentWindow: async () => r.ipcRenderer.invoke("window:get-cur-window"),
    onWindowVisibleChanged: (e, n) => {
      const t = (s) => {
          s.event === "visible-changed" && e(s.data);
        },
        i = n ? `window-${n}` : "window-current";
      return o.subscribe(i, t);
    },
    getIsWindowVisible: async (e) => r.ipcRenderer.invoke("window:get-is-window-visible", e),
    getCurrentWindowSize: async () => r.ipcRenderer.invoke("window:get-current-window-size"),
    getDisplayInfo: async () => r.ipcRenderer.invoke("window:get-display-info"),
    captureWindow: async (e) => r.ipcRenderer.invoke("window:capture-window", e),
    showNotify: async (e) => r.ipcRenderer.invoke("window:show-notify", e),
    onNotifyInfoChanged: (e) => {
      (r.ipcRenderer.on("notify-window:info-changed", (n, t) => {
        e(t);
      }),
        r.ipcRenderer.send("window:listen-notify-info-changed"));
    },
    reload: async () => {
      await r.ipcRenderer.invoke("window:reload");
    },
    onWindowCloseConfirm: (e) => {
      const n = () => {
        e();
      };
      return (
        r.ipcRenderer.on("window:close-confirm", n),
        () => {
          r.ipcRenderer.removeListener("window:close-confirm", n);
        }
      );
    },
    confirmWindowClose: () => {
      r.ipcRenderer.send("window:confirm-close");
    },
    registerWindowMethod: async (e, n) => {
      (p === null && (p = await O.getCurrentWindow()), W.set(e, n));
    },
    invokeWindowMethod: async (e, n, t, i) => {
      if (e === void 0 || (p == null ? void 0 : p.id) === e || (p == null ? void 0 : p.type) === e) {
        const k = await N(n);
        return k ? k(t) : (console.warn(`current window method ${n} not registered`), Promise.resolve(null));
      }
      const s = await O.getWindows(e);
      if (s.length !== 1)
        return (
          console.warn("window:invoke-method: can not found target window, target size: ", s.length),
          Promise.resolve(null)
        );
      const c = s[0].id,
        l = await r.ipcRenderer.invoke("window:invoke-method-req", { targetWindow: c, method: n, args: t });
      return l === 0
        ? Promise.resolve(null)
        : new Promise((k) => {
            const C = `window:invoke-method-rsp-${n}-${l}`;
            if (i === -1) {
              y.once(C, (A) => {
                k(A);
              });
              return;
            }
            const j = setTimeout(() => {
                (y.off(C, q), k(null));
              }, i ?? 1e4),
              q = (A) => {
                (clearTimeout(j), k(A));
              };
            y.once(C, q);
          });
    },
    getWindowUrl: async (e, n, t) => r.ipcRenderer.invoke("window:get-url", e, n, t),
    onMainWindowClose: (e) => {
      const n = (t) => {
        t.event === "main-window-close" && e();
      };
      return o.subscribe("window-main", n);
    },
    async getWebContentZoomFactor() {
      return r.ipcRenderer.invoke("window:get-web-content-zoom-factor");
    },
    async syncGameCollectionOpenState(e) {
      return r.ipcRenderer.invoke("window:set-game-collection-bar-open-state", e);
    },
    async setIgnoreMouseEvents(e, n) {
      return r.ipcRenderer.invoke("window:set-ignore-mouse-events", e, n);
    },
  },
  _ = {
    confirmQuit: () => {
      r.ipcRenderer.send("app:confirm-quit");
    },
    onWillQuit: (e) => {
      const n = (t) => {
        t.event === "app-will-quit" && e();
      };
      o.subscribe(a.APP, n);
    },
    onScreenSizeTooSmall: (e) => {
      const n = (t) => {
        t.event === "screenSizeTooSmall" && e(t.data.width, t.data.height);
      };
      o.subscribe(a.APP, n);
    },
    onDisplayResolutionChanged: (e) => {
      const n = (t) => {
        t.event === "displayResolutionChanged" && e();
      };
      return o.subscribe(a.APP, n);
    },
    relaunch: () => {
      r.ipcRenderer.send("app:relaunch");
    },
    getConfig: async () => r.ipcRenderer.invoke("app:get-config"),
    setConfig: async (e) => r.ipcRenderer.invoke("app:set-config", e),
  },
  ee = {
    storeGet: (e, n) => r.ipcRenderer.invoke("electron-store:get", e, n),
    storeSet: (e, n, t) => r.ipcRenderer.invoke("electron-store:set", e, n, t),
  };
let S, G, Q, b, H, D, M, I, E, F, x, z, U, V;
const ne = {
    onlyIntegratedGraphics: async () => (
      S === void 0 && (S = await r.ipcRenderer.invoke("systeminfo:only-integrated-graphics")),
      S
    ),
    compareSystemVersion: async (e) => (
      G === void 0 && (G = await r.ipcRenderer.invoke("systeminfo:compare-system-version", e)),
      G
    ),
    getMachineInfo: async () => (
      b === void 0 &&
        (H === void 0 &&
          (H = setInterval(async () => {
            b = await r.ipcRenderer.invoke("systeminfo:get-machine-info");
          }, 6e4)),
        (b = await r.ipcRenderer.invoke("systeminfo:get-machine-info"))),
      b
    ),
    getMachineCode: async () => (Q === void 0 && (Q = await r.ipcRenderer.invoke("systeminfo:get-machine-code")), Q),
    getInstallChannelID: async () => (
      D === void 0 && (D = await r.ipcRenderer.invoke("systeminfo:get-install-channel-id")),
      D
    ),
    getInstallMidasOfferID: async () => (
      M === void 0 && (M = await r.ipcRenderer.invoke("systeminfo:get-install-midas-offer-id")),
      M
    ),
    getUuid: async () => r.ipcRenderer.invoke("systeminfo:get-uuid"),
    getDiskInfo: async (e) => await r.ipcRenderer.invoke("systeminfo:get-disk-info", e),
    getSystemMemoryTotal: async () => (
      I === void 0 && (I = await r.ipcRenderer.invoke("systeminfo:get-system-memory-total")),
      I
    ),
    getSystemSoftwareInfo: async () => (
      E === void 0 && (E = await r.ipcRenderer.invoke("systeminfo:get-system-software-info")),
      E
    ),
    getSystemHardwareInfo: async () => (
      F === void 0 && (F = await r.ipcRenderer.invoke("systeminfo:get-system-hardware-info")),
      F
    ),
    getSystemCpuInfo: async () => (
      x === void 0 && (x = await r.ipcRenderer.invoke("systeminfo:get-system-cpu-info")),
      x
    ),
    getSystemGpuInfo: async () => (
      z === void 0 && (z = await r.ipcRenderer.invoke("systeminfo:get-system-gpu-info")),
      z
    ),
    getScreenResolution: async () => (
      U === void 0 && (U = await r.ipcRenderer.invoke("systeminfo:get-screen-resolution")),
      U
    ),
    getScreenDensity: async () => (
      V === void 0 && (V = await r.ipcRenderer.invoke("systeminfo:get-screen-density")),
      V
    ),
    checkBatFileExecution: async () => await r.ipcRenderer.invoke("systeminfo:check-bat-file-execution"),
    checkSupportDX12: async () => await r.ipcRenderer.invoke("systeminfo:check-support-dx12"),
    verifySign: async (e, n) => await r.ipcRenderer.invoke("systeminfo:verify-sign", e, n),
  },
  re = { getUserGrayFeature: async (e, n) => await r.ipcRenderer.invoke("basesrv:getUserGrayFeature", e, n) },
  te = { getArg: async (e) => r.ipcRenderer.invoke("startup-args:get-arg", e) },
  ie = {
    openDir: async (e) => r.ipcRenderer.invoke("file:open-dir", e),
    selectDir: async (e) => r.ipcRenderer.invoke("file:select-dir", e),
    isPathExists: async (e) => r.ipcRenderer.invoke("file:is-path-exists", e),
    createDir: async (e) => r.ipcRenderer.invoke("file:create-dir", e),
    getClipboardImage: async () => r.ipcRenderer.invoke("file:get-clipboard-image"),
    isPathWritable: async (e) => r.ipcRenderer.invoke("file:is-path-writable", e),
    isDirEmpty: async (e) => r.ipcRenderer.invoke("file:is-dir-empty", e),
    writeFile: async (e, n) => r.ipcRenderer.invoke("file:write-file", e, n),
  },
  oe = {
    getLauncherInstallPath: async () => r.ipcRenderer.invoke("paths:get-launcher-install-path"),
    getAppRoot: async () => r.ipcRenderer.invoke("paths:get-app-root"),
    getAppPath: async (e) => r.ipcRenderer.invoke("paths:get-app-path", e),
    getGameIconPath: async () => r.ipcRenderer.invoke("paths:get-game-icon-path"),
  },
  ae = {
    openWithDefaultBrowser: async (e) => r.ipcRenderer.invoke("default-browser:openPage", e),
    createTab: async (e, n = !1) => r.ipcRenderer.invoke("tab-browser:create-tab", e, n),
  },
  se = {
    register: async (e) => r.ipcRenderer.invoke("global-shortcut:register", e),
    unregister: async (e) => {
      await r.ipcRenderer.invoke("global-shortcut:unregister", e);
    },
    isRegistered: async (e) => r.ipcRenderer.invoke("global-shortcut:is-registered", e),
  },
  R = [];
let P = null;
const ce = (e) => {
    for (const n of R) n(e);
  },
  d = (e) => {
    (R.length === 0 && (P = o.subscribe(a.DLM, ce)), R.push(e));
  },
  u = (e) => {
    const n = R.indexOf(e);
    (n !== -1 && R.splice(n, 1), R.length === 0 && P && (P(), (P = null)));
  },
  $ = {
    initialize() {
      return r.ipcRenderer.invoke("dlm:initialize");
    },
    setEnabled(e, n) {
      return r.ipcRenderer.invoke("dlm:setEnabled", e, n);
    },
    getGameStatus(e) {
      return r.ipcRenderer.invoke("dlm:getGameStatus", e);
    },
    getPreDownloadStatus(e) {
      return r.ipcRenderer.invoke("dlm:getPreDownloadStatus", e);
    },
    quitDownloader(e) {
      return r.ipcRenderer.invoke("dlm:quitDownloader", e);
    },
    setLimitSpeed(e, n) {
      return r.ipcRenderer.invoke("dlm:setLimitSpeed", e, n);
    },
    pauseDownload(e) {
      return r.ipcRenderer.invoke("dlm:pauseDownload", e);
    },
    resumeDownload(e) {
      return r.ipcRenderer.invoke("dlm:resumeDownload", e);
    },
    cancelDownload(e) {
      return r.ipcRenderer.invoke("dlm:cancelDownload", e);
    },
    getGameVersion(e) {
      return r.ipcRenderer.invoke("dlm:getGameVersion", e);
    },
    setInstallPath(e, n) {
      return r.ipcRenderer.invoke("dlm:setInstallPath", e, n);
    },
    getInstallPath(e) {
      return r.ipcRenderer.invoke("dlm:getInstallPath", e);
    },
    getInstallPackageSize(e, n) {
      return r.ipcRenderer.invoke("dlm:getInstallPackageSize", e, n);
    },
    getLocalGameSourceSize(e, n) {
      return r.ipcRenderer.invoke("dlm:getLocalGameSourceSize", e, n);
    },
    getUpdateSize(e, n) {
      return r.ipcRenderer.invoke("dlm:getUpdateSize", e, n);
    },
    checkInstallPermission(e) {
      return r.ipcRenderer.invoke("dlm:checkInstallPermission", e);
    },
    startInstallGame(e) {
      return r.ipcRenderer.invoke("dlm:startInstallGame", e);
    },
    onInstallProgress(e) {
      const n = (t) => {
        t.event === "installProgress" && e(t.data.game, t.data.progress);
      };
      return (
        d(n),
        () => {
          u(n);
        }
      );
    },
    onInstallResult(e) {
      const n = (t) => {
        t.event === "installFinish" && e(t.data.game, t.data.result);
      };
      return (
        d(n),
        () => {
          u(n);
        }
      );
    },
    checkGameUpgrade(e) {
      return r.ipcRenderer.invoke("dlm:checkGameUpgrade", e);
    },
    checkGamePreUpgrade(e) {
      return r.ipcRenderer.invoke("dlm:checkGamePreUpgrade", e);
    },
    startUpgradeGame(e) {
      return r.ipcRenderer.invoke("dlm:startUpgradeGame", e);
    },
    onUpgradeProgress(e) {
      const n = (t) => {
        t.event === "upgradeProgress" && e(t.data.game, t.data.progress);
      };
      return (
        d(n),
        () => {
          u(n);
        }
      );
    },
    onUpgradeResult(e) {
      const n = (t) => {
        t.event === "upgradeFinish" && e(t.data.game, t.data.result);
      };
      return (
        d(n),
        () => {
          u(n);
        }
      );
    },
    startPreDownloadGame(e) {
      return r.ipcRenderer.invoke("dlm:startPreDownloadGame", e);
    },
    pausePreDownload(e) {
      return r.ipcRenderer.invoke("dlm:pausePreDownload", e);
    },
    continuePreDownload(e) {
      return r.ipcRenderer.invoke("dlm:continuePreDownload", e);
    },
    getPreDownloadVersion(e) {
      return r.ipcRenderer.invoke("dlm:getPreDownloadVersion", e);
    },
    cancelPreDownloadGame(e) {
      return r.ipcRenderer.invoke("dlm:cancelPreDownloadGame", e);
    },
    onPreDownloadProgress(e) {
      const n = (t) => {
        t.event === "preDownloadProgress" && e(t.data.game, t.data.progress);
      };
      return (
        d(n),
        () => {
          u(n);
        }
      );
    },
    onPreDownloadResult(e) {
      const n = (t) => {
        t.event === "preDownloadFinish" && e(t.data.game, t.data.result);
      };
      return (
        d(n),
        () => {
          u(n);
        }
      );
    },
    onPreDownloadStatusChanged(e) {
      const n = (t) => {
        t.event === "preDownloadStatusChanged" && e(t.data.game, t.data.status, t.data.preVersion);
      };
      return (
        d(n),
        () => {
          u(n);
        }
      );
    },
    getLocalPreDownloadFileSize(e) {
      return r.ipcRenderer.invoke("dlm:getPreDownloadFileSize", e);
    },
    cleanLocalPreDownloadFile(e) {
      return r.ipcRenderer.invoke("dlm:cleanPreDownloadFile", e);
    },
    checkGameIntegrity(e) {
      return r.ipcRenderer.invoke("dlm:checkGameIntegrity", e);
    },
    startFixGame(e, n) {
      return r.ipcRenderer.invoke("dlm:startFixGame", e, n);
    },
    onFixProgress(e) {
      const n = (t) => {
        t.event === "fixProgress" && e(t.data.game, t.data.progress);
      };
      return (
        d(n),
        () => {
          u(n);
        }
      );
    },
    onFixResult(e) {
      const n = (t) => {
        t.event === "fixFinish" && e(t.data.game, t.data.result);
      };
      return (
        d(n),
        () => {
          u(n);
        }
      );
    },
    removeCuresFile(e) {
      return r.ipcRenderer.invoke("dlm:removeCuresFile", e);
    },
    cleanupOccupyProcesses(e) {
      return r.ipcRenderer.invoke("dlm:cleanupOccupyProcesses", e);
    },
    startMigrateGame(e, n) {
      return r.ipcRenderer.invoke("dlm:startMigrateGame", e, n);
    },
    cancelMigrateGame(e) {
      return r.ipcRenderer.invoke("dlm:cancelMigrateGame", e);
    },
    onMigrateProgress(e) {
      const n = (t) => {
        t.event === "migrateProgress" && e(t.data.game, t.data.progress);
      };
      return (
        d(n),
        () => {
          u(n);
        }
      );
    },
    onMigrateResult(e) {
      const n = (t) => {
        t.event === "migrateFinish" && e(t.data.game, t.data.result);
      };
      return (
        d(n),
        () => {
          u(n);
        }
      );
    },
    startGameNotify(e, n, t, i, s) {
      return r.ipcRenderer.invoke("dlm:startGameNotify", e, n, t, i, s);
    },
    locateGameNotify(e) {
      return r.ipcRenderer.invoke("dlm:locateGameNotify", e);
    },
    startLocateGame(e, n) {
      return r.ipcRenderer.invoke("dlm:startLocateGame", e, n);
    },
    startUninstallGame(e) {
      return r.ipcRenderer.invoke("dlm:startUninstallGame", e);
    },
    cancelDownloadAndCleanCache(e, n) {
      return r.ipcRenderer.invoke("dlm:cancelDownloadAndCleanCache", e, n);
    },
    startMicroTask(e, n) {
      return r.ipcRenderer.invoke("dlm:startMicroTask", e, n);
    },
    pauseMicroTask(e) {
      return r.ipcRenderer.invoke("dlm:pauseMicroTask", e);
    },
    resumeMicroTask(e) {
      return r.ipcRenderer.invoke("dlm:resumeMicroTask", e);
    },
    cancelMicroTask(e, n) {
      return r.ipcRenderer.invoke("dlm:cancelMicroTask", e, n);
    },
    onMicroTaskStatusChange(e) {
      const n = (t) => {
        t.event === "microTaskStatusChange" && e(t.data.game, t.data.newStatus);
      };
      return (
        d(n),
        () => {
          u(n);
        }
      );
    },
    onUninstallFinish(e) {
      const n = (t) => {
        t.event === "uninstallFinish" && e(t.data.game, t.data.result);
      };
      return (
        d(n),
        () => {
          u(n);
        }
      );
    },
    onGameStatusChanged(e) {
      const n = (t) => {
        t.event === "gameStatusChanged" && e(t.data.game, t.data.status);
      };
      return (
        d(n),
        () => {
          u(n);
        }
      );
    },
  };
Object.assign(window, { dlmV2: $ });
const de = {
    getGameList() {
      return r.ipcRenderer.invoke("game:get-game-list");
    },
    getCurrentGame() {
      return r.ipcRenderer.invoke("game:get-current-game");
    },
    selectGame(e) {
      return r.ipcRenderer.invoke("game:select-game", e);
    },
    onGameSelect(e) {
      const n = (t) => {
        t.event === "game-selected" && e(t.data);
      };
      return o.subscribe(a.Game, n);
    },
    isAnotherGameStarting(e) {
      return r.ipcRenderer.invoke("game:is-another-game-starting", e);
    },
    isAnotherGameRunning(e) {
      return r.ipcRenderer.invoke("game:is-another-game-running", e);
    },
    isGameRunning(e, n) {
      return r.ipcRenderer.invoke("game:is-game-running", e, n);
    },
    startGame(e, n, t, i) {
      return r.ipcRenderer.invoke("game:start", e, n, t, i);
    },
    isGameStarting(e) {
      return r.ipcRenderer.invoke("game:is-game-starting", e);
    },
    confirmStartGame(e) {
      return r.ipcRenderer.invoke("game:confirm-start-game", e);
    },
    quitGame(e, n, t) {
      r.ipcRenderer.send("game:quit", e, n, t);
    },
    onGameStarted(e) {
      const n = (t) => {
        t.event === "game-started" && e(t.data.game, t.data.isDefaultInstance, t.data.account, t.data.mapleId);
      };
      return o.subscribe(a.Game, n);
    },
    onGameExited(e) {
      const n = (t) => {
        t.event === "game-exited" &&
          e(t.data.game, t.data.isDefaultInstance, t.data.account, t.data.isCrash, t.data.mapleId);
      };
      return o.subscribe(a.Game, n);
    },
    getGameHWND() {
      return r.ipcRenderer.invoke("game:get-game-hwnd");
    },
    enterGameRoom(e, n, t) {
      r.ipcRenderer.send("game:enter-game-room", e, n, t);
    },
    isAnyGameInstanceRunning(e) {
      return r.ipcRenderer.invoke("game:is-any-game-instance-running", e);
    },
    quitAllGameInstances(e) {
      return r.ipcRenderer.invoke("game:quit-all-game-instances", e);
    },
    getRunningInstances(e) {
      return r.ipcRenderer.invoke("game:get-running-instances", e);
    },
    getGameSettings() {
      return r.ipcRenderer.invoke("game:get-game-settings");
    },
    setGameSettings(e) {
      return r.ipcRenderer.invoke("game:set-game-settings", e);
    },
    getDnfAssistantSettings(e) {
      return r.ipcRenderer.invoke("game:get-dnf-assistant-settings", e);
    },
    setDnfAssistantAutoPickup(e, n) {
      return r.ipcRenderer.invoke("game:set-dnf-assistant-auto-pickup", e, n);
    },
    setDnfAssistantDps(e, n) {
      return r.ipcRenderer.invoke("game:set-dnf-assistant-dps", e, n);
    },
    setDnfAssistantCombo(e, n) {
      return r.ipcRenderer.invoke("game:set-dnf-assistant-combo", e, n);
    },
    setDnfAssistantDualWindow(e, n) {
      return r.ipcRenderer.invoke("game:set-dnf-assistant-dual-window", e, n);
    },
    setDnfAssistantMouseAssist(e, n) {
      return r.ipcRenderer.invoke("game:set-dnf-assistant-mouse-assist", e, n);
    },
    setDnfAssistantSkillCombo(e, n) {
      return r.ipcRenderer.invoke("game:set-dnf-assistant-skill-combo", e, n);
    },
    setDnfAssistantPureMode(e, n) {
      return r.ipcRenderer.invoke("game:set-dnf-assistant-pure-mode", e, n);
    },
    setDnfAssistantScreenshot(e, n) {
      return r.ipcRenderer.invoke("game:set-dnf-assistant-screenshot", e, n);
    },
    requestQuickSlotSkills(e) {
      return r.ipcRenderer.invoke("game:request-quick-slot-skills", e);
    },
    getGameLaunchRecords(e) {
      return r.ipcRenderer.invoke("game:get-launch-records", e);
    },
    getDefaultRecommendGame() {
      return r.ipcRenderer.invoke("game:get-default-recommend-game");
    },
    getRecommendGameByDownloadSize(e) {
      return r.ipcRenderer.invoke("game:get-recommend-game-by-download-size", e);
    },
  },
  ue = {
    isInited() {
      return r.ipcRenderer.invoke("launcherLogin:isInited");
    },
    onInited(e) {
      const n = (t) => {
        t.event === "inited" && e();
      };
      return o.subscribe(a.Login, n);
    },
    getUserLoginState: async () => await r.ipcRenderer.invoke("launcherLogin:getUserLoginState"),
    logout() {
      return r.ipcRenderer.invoke("launcherLogin:logout");
    },
    onUserLogin(e) {
      const n = (i) => {
          i.event === "userLogin" && e(i.data);
        },
        t = o.subscribe(a.Login, n);
      return (
        r.ipcRenderer.invoke("launcherLogin:getUserLoginState").then((i) => {
          i.isLogin && i.loginInfo && e(i.loginInfo);
        }),
        t
      );
    },
    onUserLogout(e) {
      const n = (t) => {
        t.event === "userLogout" && e();
      };
      return o.subscribe(a.Login, n);
    },
    onUserChangePassword(e) {
      const n = (t) => {
        t.event === "userChangePassword" && e();
      };
      return o.subscribe(a.Login, n);
    },
    refreshToken() {
      return r.ipcRenderer.invoke("launcherLogin:refreshToken");
    },
    onTokenExpired(e) {
      const n = (t) => {
        t.event === "tokenExpired" && e();
      };
      return o.subscribe(a.Login, n);
    },
    onTokenRefreshed(e) {
      const n = (t) => {
        t.event === "tokenRefreshed" && e(t.data);
      };
      return o.subscribe(a.Login, n);
    },
    initPwdWindow(e) {
      return r.ipcRenderer.invoke("launcherLogin:initPwdWindow", e);
    },
    showPwdWindow(e, n) {
      return r.ipcRenderer.invoke("launcherLogin:showPwdWindow", e, n);
    },
    updatePwdWindowPos(e) {
      return r.ipcRenderer.invoke("launcherLogin:updatePwdWindowPos", e);
    },
    focusPwdWindow() {
      return r.ipcRenderer.invoke("launcherLogin:focusPwdWindow");
    },
    onPwdEnterKeyPressed(e) {
      const n = (t) => {
        t.event === "enterKeyPressed" && e();
      };
      return o.subscribe(a.Login, n);
    },
    onPwdEditInitialize(e) {
      const n = (t) => {
        t.event === "tasEditInitialize" && e();
      };
      return o.subscribe(a.Login, n);
    },
    onTasUnexpectedExit(e) {
      const n = (t) => {
        t.event === "tasUnexpectedExit" && e();
      };
      return o.subscribe(a.Login, n);
    },
    QQAccountLogin(e, n, t) {
      return r.ipcRenderer.invoke("launcherLogin:QQAccountLogin", e, n, t);
    },
    getQQAccountList() {
      return r.ipcRenderer.invoke("launcherLogin:getQQAccountList");
    },
    selectQQUin(e) {
      return r.ipcRenderer.invoke("launcherLogin:selectQQUin", e);
    },
    deleteQQUin(e) {
      return r.ipcRenderer.invoke("launcherLogin:deleteQQUin", e);
    },
    clearPwdEdit() {
      return r.ipcRenderer.invoke("launcherLogin:clearTasEdit");
    },
    cancelAutoLogin() {
      return r.ipcRenderer.invoke("launcherLogin:cancelAutoLogin");
    },
    QQFastLogin(e) {
      return r.ipcRenderer.invoke("launcherLogin:QQFastLogin", e);
    },
    getQQFastAccountList() {
      return r.ipcRenderer.invoke("launcherLogin:getQQFastAccountList");
    },
    getQQLoginQRCode() {
      return r.ipcRenderer.invoke("launcherLogin:getQQLoginQRCode");
    },
    onQQLoginQRCodeEvent(e) {
      const n = (t) => {
        t.event === "QQLoginQRCodeEvent" && e(t.data);
      };
      return o.subscribe(a.Login, n);
    },
    QQLoginQrCodeAcceptProto(e) {
      return r.ipcRenderer.invoke("launcherLogin:QQLoginQrCodeAcceptProto", e);
    },
    WechatLogin(e, n) {
      return r.ipcRenderer.invoke("launcherLogin:WeChatLogin", e, n);
    },
    createHealthGameWindow(e) {
      return r.ipcRenderer.invoke("launcherLogin:createHealthGameWindow", e);
    },
    switchToQFLoginType: function (e) {
      return r.ipcRenderer.invoke("launcherLogin:switchToQFLoginType", e);
    },
    onQFMsgCallback: function (e) {
      const n = (t) => {
        t.event === "QFMsgCallback" && e(t.data);
      };
      return o.subscribe(a.Login, n);
    },
    onQFFastAccountListChange: function (e) {
      const n = (t) => {
        t.event === "QFFastAccountListChange" && e(t.data);
      };
      return o.subscribe(a.Login, n);
    },
    onSsoQrAndFastLoginStatusEvent: function (e) {
      const n = (t) => {
        t.event === "SsoQrAndFastLoginStatusEvent" && e(t.data);
      };
      return o.subscribe(a.Login, n);
    },
    acceptQFProtocol: function () {
      return r.ipcRenderer.invoke("launcherLogin:acceptQFProtocol");
    },
    refuseQFProtocol: function () {
      return r.ipcRenderer.invoke("launcherLogin:refuseQFProtocol");
    },
    getItopLoginQRCode: function () {
      return r.ipcRenderer.invoke("launcherLogin:getItopLoginQRCode");
    },
    onItopLoginQRCodeEvent: function (e) {
      const n = (t) => {
        t.event === "ItopLoginQRCodeEvent" && e(t.data);
      };
      return o.subscribe(a.Login, n);
    },
    acceptItopProtocol: function (e) {
      return r.ipcRenderer.invoke("launcherLogin:acceptItopProtocol", e);
    },
    verifyLoginState: function () {
      return r.ipcRenderer.invoke("launcherLogin:verifyLoginState");
    },
  },
  le = {
    bindWechatAccount(e, n, t) {
      return r.ipcRenderer.invoke("gameLogin:bindAccount", e, n, t);
    },
    bindQQAccount(e, n) {
      return r.ipcRenderer.invoke("gameLogin:bindQQAccount", e, n);
    },
    unBindAccount(e, n) {
      return r.ipcRenderer.invoke("gameLogin:unbindAccount", e, n);
    },
    switchAccount(e, n) {
      return r.ipcRenderer.invoke("gameLogin:switchAccount", e, n);
    },
    onSwitchAccount(e) {
      const n = (t) => {
        t.event === "switchAccount" && e(t.data.game, t.data.account);
      };
      return o.subscribe(a.Login, n);
    },
    onGameOpenIdUpdated(e) {
      const n = (t) => {
        t.event === "gameOpenIdUpdated" && e(t.data.game, t.data.gameOpenid);
      };
      return o.subscribe(a.Login, n);
    },
    onBindAccountInvalid(e) {
      return () => {};
    },
    getCurrentAccount(e, n) {
      return r.ipcRenderer.invoke("gameLogin:getCurrentAccount", e, n);
    },
    getAccountList(e) {
      return r.ipcRenderer.invoke("gameLogin:getAccountList", e);
    },
    getSubAccountList(e) {
      return r.ipcRenderer.invoke("gameLogin:getSubAccountList", e);
    },
    getMsdkWebTokenEncodeUrl(e, n) {
      return r.ipcRenderer.invoke("gameLogin:getMsdkWebTokenEncodeUrl", e, n);
    },
    getGameAuth(e, n) {
      return r.ipcRenderer.invoke("gameLogin:getGameAuth", e, n);
    },
    initPwdWindow(e) {
      return r.ipcRenderer.invoke("gameLogin:initBindPwdWindow", e);
    },
    onPwdEditInitialize(e) {
      const n = (t) => {
        t.event === "bindPwdEditInitialize" && e();
      };
      return o.subscribe(a.Login, n);
    },
    onTasUnexpectedExit(e) {
      const n = (t) => {
        t.event === "bindPwdUnexpectedExit" && e();
      };
      return o.subscribe(a.Login, n);
    },
    showPwdWindow(e) {
      return r.ipcRenderer.invoke("gameLogin:showBindPwdWindow", e);
    },
    clearPwdEdit() {
      return r.ipcRenderer.invoke("gameLogin:clearBindPwdEdit");
    },
    focusPwdWindow() {
      return r.ipcRenderer.invoke("gameLogin:focusBindPwdWindow");
    },
    getQQLoginQRCode() {
      return r.ipcRenderer.invoke("gameLogin:getQQBindQrCode");
    },
    onQQLoginQRCodeEvent(e) {
      const n = (t) => {
        t.event === "QQBindQRCodeEvent" && e(t.data);
      };
      return o.subscribe(a.Login, n);
    },
    showSsoQrCodeLoginPage(e) {
      return r.ipcRenderer.invoke("gameLogin:showSsoQrCodeLoginPage", e);
    },
    onSsoQrAndFastLoginStatusEvent(e) {
      const n = (t) => {
        t.event === "bindSsoQrAndFastLoginStatusEvent" && e(t.data.game, t.data.result);
      };
      return o.subscribe(a.Login, n);
    },
    onQFMsgCallback(e) {
      const n = (t) => {
        t.event === "bindQFMsgCallback" && e(t.data.game, t.data.params);
      };
      return o.subscribe(a.Login, n);
    },
    verifyMbToken(e, n, t) {
      return r.ipcRenderer.invoke("gameLogin:verifyMbToken", e, n, t);
    },
    sendDownSms(e, n) {
      return r.ipcRenderer.invoke("gameLogin:sendDownSms", e, n);
    },
    verifyDownSms(e, n, t) {
      return r.ipcRenderer.invoke("gameLogin:verifyDownSms", e, n, t);
    },
    verifyUpSms(e, n) {
      return r.ipcRenderer.invoke("gameLogin:verifyUpSms", e, n);
    },
    cancelVerify(e, n) {
      return r.ipcRenderer.invoke("gameLogin:cancelVerify", e, n);
    },
    getGameOpenId(e, n) {
      return r.ipcRenderer.invoke("gameLogin:getGameOpenId", e, n);
    },
  },
  pe = {
    isMapleEnabled(e) {
      return r.ipcRenderer.invoke("maple:isMapleEnabled", e);
    },
    getMapleList: (e) => r.ipcRenderer.invoke("maple:getMapleList", e),
    getHistoryMapleList: (e) => r.ipcRenderer.invoke("maple:getHistoryMapleList", e),
    deleteHistoryMaple: (e, n) => r.ipcRenderer.invoke("maple:deleteHistoryMaple", e, n),
    getCurrentMaple: (e) => r.ipcRenderer.invoke("maple:getCurrentMaple", e),
    selectMaple: (e, n) => r.ipcRenderer.invoke("maple:selectMaple", e, n),
    onMapleSelected: (e) => {
      const n = (t) => {
        t.event === "maple-selected" && e(t.data.game, t.data.maple);
      };
      return o.subscribe(a.Maple, n);
    },
  },
  ge = {
    initialize: () => r.ipcRenderer.invoke("upgrader:initialize"),
    checkUpgrade: () => r.ipcRenderer.invoke("upgrader:checkUpgrade"),
    onNewVersion: (e) => {
      const n = (t) => {
        t.event === "newVersion" && e(t.data);
      };
      return o.subscribe(a.Upgrader, n);
    },
    startUpgrade: (e) => r.ipcRenderer.invoke("upgrader:startUpgrade", e),
    startFixLauncher: () => r.ipcRenderer.invoke("upgrader:startFixLauncher"),
    restartNewVersionLauncher: () => r.ipcRenderer.invoke("upgrader:restartNewVersionLauncher"),
    getCurrentLauncherVersion: () => r.ipcRenderer.invoke("upgrader:getCurrentLauncherVersion"),
    isVersionDownloaded: (e) => r.ipcRenderer.invoke("upgrader:isVersionDownloaded", e),
    onUpgradeResult: (e) => {
      const n = (t) => {
        t.event === "upgradeResult" && e(t.data);
      };
      return o.subscribe(a.Upgrader, n);
    },
  },
  ve = {
    initialize() {
      return r.ipcRenderer.invoke("live:initialize");
    },
    onUnexpectedExit(e) {
      const n = (t) => {
        t.event === "unexpected-exit" && e();
      };
      return o.subscribe(a.Live, n);
    },
    uninitialize() {
      return r.ipcRenderer.invoke("live:uninitialize");
    },
    startLiveStream(e, n, t) {
      return r.ipcRenderer.invoke("live:start-live-stream", e, n, t);
    },
    onLiveStreamInterrupt(e) {
      const n = (t) => {
        t.event === "live-stream-interrupt" && e(t.data.statusCode);
      };
      return o.subscribe(a.Live, n);
    },
    stopLiveStream() {
      return r.ipcRenderer.invoke("live:stop-live-stream");
    },
    joinVoiceRoom(e, n) {
      return r.ipcRenderer.invoke("live:join-voice-room", e, n);
    },
    quitVoiceRoom(e) {
      return r.ipcRenderer.invoke("live:quit-voice-room", e);
    },
    enableVoiceSpeaker(e) {
      return r.ipcRenderer.invoke("live:enable-voice-speaker", e);
    },
    enableVoiceMic(e) {
      return r.ipcRenderer.invoke("live:enable-voice-mic", e);
    },
    getSpeakerVolume() {
      return r.ipcRenderer.invoke("live:get-speaker-volume");
    },
    setSpeakerVolume(e) {
      return r.ipcRenderer.invoke("live:set-speaker-volume", e);
    },
    enableMemberVoice(e, n, t) {
      return r.ipcRenderer.invoke("live:enable-member-voice", e, n, t);
    },
    checkLiveAppInstalled(e) {
      return r.ipcRenderer.invoke("live_tool:check-live-tools-installed", e);
    },
    openLiveApp(e) {
      return r.ipcRenderer.invoke("live_tool:open-live-app", e);
    },
    isStreamUrlValid(e) {
      return r.ipcRenderer.invoke("live_tool:is-stream-url-valid", e);
    },
    checkLiveAppRunning(e) {
      return r.ipcRenderer.invoke("live_tool:check-live-tools-running", e);
    },
    onMemberMicStatusChanged(e) {
      const n = (t) => {
        t.event === "member-mic-status-changed" && e(t.data.members);
      };
      return o.subscribe(a.Live, n);
    },
    douyinInit() {
      return r.ipcRenderer.invoke("live:douyin-init");
    },
    douyinAuthorize() {
      return r.ipcRenderer.invoke("live:douyin-authorize");
    },
    douyinRefreshToken() {
      return r.ipcRenderer.invoke("live:douyin-refresh-token");
    },
    douyinStartLive() {
      return r.ipcRenderer.invoke("live:douyin-start-live");
    },
    douyinStopLive(e) {
      return r.ipcRenderer.invoke("live:douyin-stop-live", e);
    },
    douyinGetRoomStatus(e) {
      return r.ipcRenderer.invoke("live:douyin-get-room-status", e);
    },
    onDouyinAuthorizeResult(e) {
      const n = (t) => {
        t.event === "douyin-authorize-result" &&
          (console.log("onDouyinAuthorizeResult", t.data.accountInfo), e(t.data.accountInfo));
      };
      return o.subscribe(a.Live, n);
    },
    onDouyinStartLiveResult(e) {
      const n = (t) => {
        t.event === "douyin-start-live-result" && e(t.data.roomInfo);
      };
      return o.subscribe(a.Live, n);
    },
    douyinQuitAccount() {
      return r.ipcRenderer.invoke("live:douyin-quit-account");
    },
  };
var g = ((e) => (
    (e.CONFIG = "config"),
    (e.EVENT_BUS = "event-bus"),
    (e.LOGGER = "logger"),
    (e.PROCESS = "process"),
    (e.RPC = "rpc"),
    (e.WEBSOCKET = "websocket"),
    (e.WINDOW = "window"),
    e
  ))(g || {}),
  v = ((e) => (
    (e.DOWNLOADER = "downloader"),
    (e.GAME = "game"),
    (e.LIVE = "live"),
    (e.MAPLE = "maple"),
    (e.LOGIN = "login"),
    (e.UPGRADER = "upgrader"),
    (e.MICROAPP = "micro-app"),
    (e.PLATFORM = "platform"),
    e
  ))(v || {}),
  f = ((e) => (
    (e.Install = "游戏下载 / 安装相关"),
    (e.Login = "登录相关"),
    (e.StartGame = "游戏启动相关"),
    (e.GameExperience = "游戏体验相关"),
    (e.Other = "其他功能"),
    (e.Unclassified = "未分类"),
    e
  ))(f || {}),
  B = ((e) => ((e.MSDK = "msdk"), (e.SSO = "sso"), (e.BackEnd = "backend"), e))(B || {}),
  T = ((e) => ((e.MSDK = "msdk"), (e.BackEnd = "backend"), e))(T || {}),
  K = ((e) => ((e.Launcher = "launcher"), (e.Game = "game"), (e.GameSdk = "gamesdk"), e))(K || {}),
  w = ((e) => (
    (e.MAIN = "main"),
    (e.LIVE = "live"),
    (e.UNITY_3D = "3d"),
    (e.THIN_CLIENT = "thin-client"),
    (e.PET = "pet"),
    e
  ))(w || {});
const me = {
    infra: { features: [g.CONFIG, g.EVENT_BUS, g.LOGGER, g.PROCESS, g.RPC, g.WINDOW, g.WEBSOCKET] },
    modules: { features: [v.DOWNLOADER, v.GAME, v.LOGIN, v.UPGRADER, v.MAPLE, v.MICROAPP] },
  },
  ke = {
    login: { qqLoginType: B.BackEnd, wechatLoginType: T.BackEnd, gameLoginStateLocation: K.GameSdk },
    aisee: {
      moduleIds: {
        [f.Install]: "21caacc6-c931-ee73-bb91-313dee5b0ab1",
        [f.Login]: "cb4ad3a6-7305-adfc-861e-bd76bf030cb5",
        [f.StartGame]: "65ddcc04-f058-46dc-65c4-03212885eca6",
        [f.GameExperience]: "6d78fe9f-7854-665f-b3cb-0c5f19d9e2a7",
        [f.Other]: "ebf1134c-12e5-7daf-c620-4172e5773808",
      },
    },
    microApp: {
      apps: [{ type: w.THIN_CLIENT }, { type: w.PET, needConfirm: !0, installOnDemand: !0 }, { type: w.MAIN }],
    },
  };
function fe() {
  return !!(typeof window < "u" && window.location);
}
function h(e) {
  var i, s, c;
  if (!me.modules.features.includes(v.MICROAPP)) return !1;
  const t = !!((i = ke.microApp) != null && i.apps.find((l) => l.type === e && !l.disabled));
  if (e === w.MAIN) {
    let l = !1;
    return (
      fe()
        ? (l = new URLSearchParams(window.location.search).get("disableMainMicroAppResource") === "true")
        : ((l = ((s = process.launcherConfig) == null ? void 0 : s.disableMainMicroAppResource) === !0),
          console.log(
            "[isMicroAppEnabled] disableMainMicroAppResource",
            (c = process.launcherConfig) == null ? void 0 : c.disableMainMicroAppResource,
          )),
      console.log(`[isMicroAppEnabled] type ${e} enabled ${!l}`),
      !l && t
    );
  }
  return (console.log(`[isMicroAppEnabled] type ${e} enabled ${t}`), t);
}
const Re = {
    getAppInfo: (e) => r.ipcRenderer.invoke("micro-app:get-app-info", e),
    getAppStatus: (e) => r.ipcRenderer.invoke("micro-app:get-app-status", e),
    calcAppSize: (e) => r.ipcRenderer.invoke("micro-app:calc-app-size", e),
    getAppRendererScriptContent: (e, n) =>
      r.ipcRenderer.invoke("micro-app:get-app-renderer-script-content", e, n || "index.js"),
    onAppReady: (e, n) => {
      const t = (i) => {
        i.event === "micro-app:app-ready" && n();
      };
      return o.subscribe(a.MicroApp + e, (i) => {
        t(i);
      });
    },
    onAppStatusChanged: (e, n) => {
      let t = !1;
      const i = (c) => {
          c.event === "micro-app:app-status-changed" && n(c.data);
        },
        s = o.subscribe(a.MicroApp + e, (c) => {
          i(c);
        });
      return (
        Promise.resolve().then(async () => {
          if (!t)
            try {
              const c = await r.ipcRenderer.invoke("micro-app:get-app-status", e);
              t || n(c);
            } catch (c) {
              console.warn("[preload micro-app] sticky getAppStatus failed for", e, c);
            }
        }),
        () => {
          ((t = !0), s());
        }
      );
    },
    onAppInfoChanged: (e, n) => {
      let t = !1;
      const i = (c) => {
          c.event === "micro-app:app-info-changed" && n(c.data);
        },
        s = o.subscribe(a.MicroApp + e, (c) => {
          i(c);
        });
      return (
        Promise.resolve().then(async () => {
          if (!t)
            try {
              const c = await r.ipcRenderer.invoke("micro-app:get-app-info", e);
              t || n(c);
            } catch (c) {
              console.warn("[preload micro-app] sticky getAppInfo failed for", e, c);
            }
        }),
        () => {
          ((t = !0), s());
        }
      );
    },
    reInitialize: (e) => (h(e) ? r.ipcRenderer.invoke("micro-app:re-initialize", e) : Promise.resolve()),
    uninstall: (e) => (h(e) ? r.ipcRenderer.invoke("micro-app:uninstall", e) : Promise.resolve()),
    invokeAppMethod: (e, n, ...t) =>
      h(e) ? r.ipcRenderer.invoke("micro-app:invoke-app-method", e, n, ...t) : Promise.resolve(null),
    subscribeAppMsg: (e, n, t) => {
      if (!h(e)) return () => {};
      const i = `${n}`;
      console.debug(`[micro-app] {preload} subscribeAppMsg: ${i}`);
      const s = (c) => {
        c.event === i && t(c.data);
      };
      return o.subscribe(`${a.MicroApp}:${e}`, s);
    },
    publishAppMsg: (e, n, t) => {
      if (!h(e)) return;
      const i = `${n}`;
      (console.debug(`[micro-app] {preload} publishAppMsg: ${i} data:${JSON.stringify(t)}`),
        o.publish({ group: `${a.MicroApp}:${e}`, event: i, data: t }));
    },
    getPetWhitelist: () => r.ipcRenderer.invoke("micro-app:get-pet-whitelist"),
    onPetWhitelistChanged: (e) => {
      const n = (t) => {
        t.event === "micro-app:pet-whitelist-changed" && e(t.data);
      };
      return o.subscribe(a.MicroApp, n);
    },
    checkPetAgreement: () => r.ipcRenderer.invoke("micro-app:check-pet-agreement"),
    savePetAgreement: () => r.ipcRenderer.invoke("micro-app:save-pet-agreement"),
    deletePetAgreement: () => r.ipcRenderer.invoke("micro-app:delete-pet-agreement"),
    getIsNeedConfirm: (e) => r.ipcRenderer.invoke("micro-app:get-is-need-confirm", e),
    getPetBuildVersion: () => r.ipcRenderer.invoke("micro-app:get-pet-build-version"),
  },
  he = {
    isPlatformMode() {
      return r.ipcRenderer.invoke("platform:isPlatformMode");
    },
    showUI() {
      return r.ipcRenderer.invoke("platform:showUI");
    },
  };
r.contextBridge.exposeInMainWorld("app", _);
r.contextBridge.exposeInMainWorld("utils", {
  electronStore: ee,
  systemInfo: ne,
  startupArgs: te,
  file: ie,
  paths: oe,
  browser: ae,
  baseSrv: re,
  globalShortcut: se,
});
r.contextBridge.exposeInMainWorld("infras", { config: J, logger: X, eventBus: o, websocket: Y, window: O });
r.contextBridge.exposeInMainWorld("modules", {
  dlm: $,
  upgrader: ge,
  game: de,
  live: ve,
  maple: pe,
  launcherLogin: ue,
  gameLogin: le,
  microApp: Re,
  platform: he,
});
