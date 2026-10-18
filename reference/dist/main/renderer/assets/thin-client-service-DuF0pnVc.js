import { an as J, ao as x, Q, l as A } from "./mitt-Jadc1If9.js";
import { G as c, P as l, D as u, S as V, b as X, c as G } from "./configs-4OMm7zpv.js";
import { M as R, az as D, J as T } from "./tailwind-DQtP6n5j.js";
import { T as r, e as b, a as p, C as k, b as f, c as O, D as K, d as z } from "./thin-client-dnf-KKRpFLK5.js";
import { i as j, b as Y } from "./index-DNT89nIR.js";
var d = ((i) => ((i.Base = "base"), (i.Extension = "extension"), (i.Hotspot = "hotspot"), (i.Full = "full"), i))(
    d || {},
  ),
  L = ((i) => (
    (i.NotAllowed = "not-allowed"),
    (i.AllowWithConfirm = "allow-with-confirm"),
    (i.AllowDirectly = "allow-directly"),
    i
  ))(L || {});
const M = {
    install: { base: 30, hotspot: 20, full: 50 },
    upgrade: { base: 20, extension: 10, hotspot: 20, full: 50 },
    fix: { base: 30, extension: 70 },
  },
  U = { base: "not-allowed", extension: "not-allowed", hotspot: "allow-with-confirm", full: "allow-directly" },
  Z = {
    [c.Installing]: l.Install,
    [c.InstallPaused]: l.Install,
    [c.InstallFailed]: l.Install,
    [c.Updating]: l.Upgrade,
    [c.UpdatePaused]: l.Upgrade,
    [c.UpdateFailed]: l.Upgrade,
    [c.Fixing]: l.Fix,
    [c.FixPaused]: l.Fix,
    [c.FixFailed]: l.Fix,
  },
  F = [c.Installing, c.Updating, c.Fixing],
  _ = [c.InstallPaused, c.InstallFailed, c.UpdatePaused, c.UpdateFailed, c.FixPaused, c.FixFailed];
function W(i) {
  return F.includes(i) || _.includes(i);
}
function B(i) {
  return (
    i === r.HotspotResourcesCompleted || i === r.OptionalResourcesPendingDownload || i === r.OptionalResourcesCompleted
  );
}
function q(i) {
  switch (i) {
    case b.Extension:
      return d.Extension;
    case b.Hotspot:
      return d.Hotspot;
    case b.Full:
      return d.Full;
  }
}
function N(i) {
  return i === d.Extension ? d.Base : i;
}
function E(i, e, t, s, a) {
  if (e === d.Extension) {
    if (t === r.Queued) return { gameStatus: s === l.Fix ? c.FixQueued : c.UpdateQueued, downloadStatus: r.Idle };
    const n = t === r.Downloading,
      o = s === l.Fix;
    let h;
    return (
      o
        ? (h = n ? c.Fixing : a ? c.FixFailed : c.FixPaused)
        : (h = n ? c.Updating : a ? c.UpdateFailed : c.UpdatePaused),
      { gameStatus: h, downloadStatus: t }
    );
  }
  return { gameStatus: i, downloadStatus: t };
}
function $(i, e) {
  return W(i)
    ? { gameStatus: i, downloadStatus: F.includes(i) ? r.Downloading : r.Paused, operationType: e }
    : { gameStatus: i, downloadStatus: r.Idle };
}
class ee {
  constructor(e) {
    this.game = e;
  }
  isCurrentGame(e) {
    return e.gameId === this.game.gameId && e.channelId === this.game.channelId;
  }
  subscribe(e, t) {
    return window.modules.microApp.subscribeAppMsg(R.THIN_CLIENT, e, (s) => {
      this.isCurrentGame(this.getEventGame(s)) && t(s);
    });
  }
  invoke(e, ...t) {
    return this.invokeInternal(e, [this.game, ...t]);
  }
  invokeWithoutGame(e, ...t) {
    return this.invokeInternal(e, t);
  }
  invokeInternal(e, t) {
    const s = D(this.game),
      a = Date.now();
    console.log(`[ThinClientDownloaderService] invokeAppMethod >> method=${e} game=${s}`);
    const n = window.modules.microApp.invokeAppMethod,
      o = n(R.THIN_CLIENT, e, ...t);
    return (
      o instanceof Promise
        ? o.then(
            (h) =>
              console.log(
                `[ThinClientDownloaderService] invokeAppMethod << method=${e} game=${s} cost=${Date.now() - a}ms result=${JSON.stringify(h)}`,
              ),
            (h) =>
              console.warn(
                `[ThinClientDownloaderService] invokeAppMethod << method=${e} game=${s} cost=${Date.now() - a}ms error=${String(h)}`,
              ),
          )
        : console.log(
            `[ThinClientDownloaderService] invokeAppMethod << method=${e} game=${s} cost=${Date.now() - a}ms result=${JSON.stringify(o)}`,
          ),
      o
    );
  }
  getEventGame(e) {
    return "game" in e ? e.game : e;
  }
}
class I {
  constructor(e) {
    this.fetcher = e;
  }
  value = void 0;
  promise = void 0;
  get() {
    return this.value
      ? Promise.resolve(this.value)
      : this.promise
        ? this.promise
        : ((this.promise = (async () => {
            const e = await this.fetcher();
            return (e && (this.value = e), e);
          })()),
          this.promise.finally(() => {
            this.promise = void 0;
          }),
          this.promise);
  }
  clear() {
    this.value = void 0;
  }
}
class te {
  base;
  micro;
  microRequiredDiskSpace;
  hotspot;
  extension;
  constructor(e, t, s, a, n) {
    ((this.base = new I(e)),
      (this.micro = new I(t)),
      (this.microRequiredDiskSpace = new I(s)),
      (this.hotspot = new I(a)),
      (this.extension = new I(n)));
  }
  getBase() {
    return this.base.get();
  }
  getMicro() {
    return this.micro.get();
  }
  getMicroRequiredDiskSpace() {
    return this.microRequiredDiskSpace.get();
  }
  getHotspot() {
    return this.hotspot.get();
  }
  getExtension() {
    return this.extension.get();
  }
  async getTotal() {
    return (await this.getBase()) + (await this.getMicro());
  }
  clear() {
    (this.base.clear(),
      this.micro.clear(),
      this.microRequiredDiskSpace.clear(),
      this.hotspot.clear(),
      this.extension.clear());
  }
}
class se {
  constructor(e) {
    this.sizeCache = e;
  }
  getFixedWeightsByType(e) {
    return e === l.Install ? M.install : e === l.Upgrade ? M.upgrade : M.fix;
  }
  async getWeights(e) {
    const [t, s] = await Promise.all([this.sizeCache.getBase(), this.sizeCache.getMicro()]);
    let a = t + s;
    if (a <= 0) return this.getFixedWeightsByType(e);
    const n = (o) => (Math.max(o, 0) / a) * 100;
    if (e === l.Install) {
      const o = await this.sizeCache.getHotspot(),
        h = s - o;
      return { [d.Base]: n(t), [d.Hotspot]: n(o), [d.Full]: n(h) };
    }
    if (e === l.Upgrade) {
      const [o, h] = await Promise.all([this.sizeCache.getHotspot(), this.sizeCache.getExtension()]);
      a += h;
      const S = s - o;
      return { [d.Base]: n(t), [d.Extension]: n(h), [d.Hotspot]: n(o), [d.Full]: n(S) };
    }
    return { [d.Base]: n(t), [d.Extension]: n(s) };
  }
  calcMilestones(e) {
    const t = parseFloat(((e[d.Base] ?? 0) + (e[d.Extension] ?? 0)).toFixed(2)),
      s = parseFloat((t + (e[d.Hotspot] ?? 0)).toFixed(2));
    return { playable: t, hotspotDone: s };
  }
  calcTotalPercent(e, t, s, a) {
    if (t === l.Upgrade && s === d.Extension) return e;
    const n = a[d.Base] ?? 0,
      o = [d.Extension, d.Hotspot, d.Full],
      h = o.reduce((S, m) => S + (a[m] ?? 0), 0);
    if (s && h > 0) {
      const m = (o.slice(0, o.indexOf(s)).reduce((P, v) => P + (a[v] ?? 0), 0) / h) * 100;
      e = Math.max(e, m);
    }
    return parseFloat((n + h * (e / 100)).toFixed(2));
  }
  async buildOverallProgress(e, t) {
    const s = q(e.phase),
      a = await this.getWeights(t);
    if (a[s] === void 0) {
      console.warn(`[ThinClientDownloaderService] unexpected phase ${e.phase} for type ${t}`);
      return;
    }
    const n = t === l.Upgrade && s === d.Extension ? e.phaseProgress.progress : e.totalPercent,
      o = this.calcTotalPercent(n, t, s, a),
      h = this.calcMilestones(a);
    if (t === l.Upgrade && s === d.Extension)
      return {
        totalPercent: o,
        phase: N(s),
        rawPhase: s,
        stages: [e.phaseProgress],
        startGamePolicy: U[s],
        installStage: e.phaseProgress.stage,
        downloadSpeed: e.phaseProgress.downloadSpeed,
        leftTime: e.phaseProgress.leftTime,
        nowSize: 0,
        totalSize: 0,
        playablePercent: h.playable,
        hotspotPercent: h.hotspotDone,
      };
    const S = e.totalProgress;
    return {
      totalPercent: o,
      phase: N(s),
      rawPhase: s,
      stages: [S],
      startGamePolicy: U[s],
      installStage: S.stage,
      downloadSpeed: S.downloadSpeed,
      leftTime: S.leftTime,
      isOptionalResource: e.isOptionalResourceDownloading,
      nowSize: t === l.Fix ? 0 : (await this.sizeCache.getBase()) + (S.nowSize ?? 0),
      totalSize: t === l.Fix ? 0 : await this.sizeCache.getTotal(),
      playablePercent: h.playable,
      hotspotPercent: h.hotspotDone,
    };
  }
}
class H {
  constructor(e = () => Date.now() / 1e3) {
    this.now = e;
  }
  startSec;
  accumulatedSec;
  start() {
    this.startSec === void 0 && (this.startSec = this.now());
  }
  accumulate() {
    this.startSec !== void 0 &&
      ((this.accumulatedSec = (this.accumulatedSec ?? 0) + (this.now() - this.startSec)), (this.startSec = void 0));
  }
  reset() {
    ((this.startSec = void 0), (this.accumulatedSec = void 0));
  }
  elapsed() {
    const e = this.startSec !== void 0 ? this.now() - this.startSec : 0;
    return (this.accumulatedSec ?? 0) + e;
  }
  elapsedSec() {
    return Math.round(this.elapsed());
  }
}
class ae {
  base;
  ext;
  constructor(e = () => Date.now() / 1e3) {
    ((this.base = new H(e)), (this.ext = new H(e)));
  }
  startBase() {
    this.base.start();
  }
  accumulateBase() {
    this.base.accumulate();
  }
  startExt() {
    this.ext.start();
  }
  accumulateExt() {
    this.ext.accumulate();
  }
  getBaseTimeSec() {
    return this.base.elapsedSec();
  }
  getExtTimeSec() {
    return this.ext.elapsedSec();
  }
  reset() {
    (this.base.reset(), this.ext.reset());
  }
}
class w {
  static instances = new Map();
  static initPromises = new Map();
  gameIdentify;
  bridge;
  downloaderService;
  dlm;
  cleanups = [];
  initialized = !1;
  listeners = [];
  static thinClientMicroAppReadyPromise = void 0;
  restoreCurrentPhasePromise;
  isRestoringPhase = !1;
  getStatusPromise;
  packageSizeCache;
  progressBuilder;
  currentPhase;
  previousPhase;
  lastProgress;
  lastOperationType;
  downloadStatus = r.Idle;
  downloadStatusSeq = 0;
  lastGameStatus;
  downloadTiming = new ae();
  constructor(e) {
    ((this.gameIdentify = e),
      (this.bridge = new ee(e)),
      (this.packageSizeCache = new te(
        async () => await this.downloaderService.getInstallPackageSize(),
        async () => (await this.bridge.invoke(p.GetDownloadPackageSize))?.result ?? 0,
        async () => (await this.bridge.invoke(p.GetRequiredDiskSpace))?.result ?? 0,
        async () => (await this.bridge.invoke(p.GetHotspotDownloadPackageSize))?.result ?? 0,
        async () => (await this.bridge.invoke(p.GetExtensionDownloadPackageSize))?.result ?? 0,
      )),
      (this.progressBuilder = new se(this.packageSizeCache)));
  }
  static async getInstance(e, t = !0) {
    const s = D(e);
    if (w.instances.has(s)) return w.instances.get(s);
    if (w.initPromises.has(s)) return w.initPromises.get(s);
    const a = (async () => {
      try {
        const n = new w(e);
        return (await n.init(t), w.instances.set(s, n), n);
      } finally {
        w.initPromises.delete(s);
      }
    })();
    return (w.initPromises.set(s, a), a);
  }
  static async destroyInstance(e) {
    const t = D(e);
    if (w.initPromises.has(t))
      try {
        await w.initPromises.get(t);
      } catch {
        console.log(`[ThinClientDownloaderService] cannot get initPromise of ${t}`);
      }
    const s = w.instances.get(t);
    s && (s.destroy(), w.instances.delete(t));
  }
  async init(e = !0) {
    this.initialized ||
      (await w.waitThinClientMicroAppReady(),
      (this.downloaderService = await J.getInstance(this.gameIdentify, e)),
      (this.dlm = window.modules.dlm),
      this.registerDownloaderListener(),
      this.registerMicroAppListeners(),
      this.registerLoginListeners(),
      this.registerGameEventListeners(),
      (this.initialized = !0));
  }
  destroy() {
    (this.cleanups.forEach((e) => e()),
      (this.cleanups = []),
      (this.restoreCurrentPhasePromise = void 0),
      (this.getStatusPromise = void 0),
      (this.isRestoringPhase = !1),
      (this.listeners = []),
      this.clearPackageSizeCache(),
      (this.previousPhase = void 0),
      (this.currentPhase = void 0),
      (this.lastProgress = void 0),
      (this.lastOperationType = void 0),
      (this.downloadStatus = r.Idle),
      (this.downloadStatusSeq = 0),
      (this.lastGameStatus = void 0),
      this.downloadTiming.reset(),
      (this.initialized = !1));
  }
  static async waitThinClientMicroAppReady() {
    if (!j(R.THIN_CLIENT))
      return (console.log("[ThinClientDownloaderService] microApp is not enabled"), Promise.resolve());
    const e = window.modules.microApp;
    return (await e.getAppStatus(R.THIN_CLIENT)) === Y.Ready
      ? (console.log("[ThinClientDownloaderService] microApp is already ready"), Promise.resolve())
      : (w.thinClientMicroAppReadyPromise ||
          (w.thinClientMicroAppReadyPromise = new Promise((s) => {
            const a = e.onAppReady(R.THIN_CLIENT, () => {
              (console.log("[ThinClientDownloaderService] microApp is ready"), a(), s());
            });
          }).finally(() => {
            w.thinClientMicroAppReadyPromise = void 0;
          })),
        w.thinClientMicroAppReadyPromise);
  }
  registerDownloaderListener() {
    const e = {
        onInstallPathInvalid: (s) => this.handleBaseInstallPathInvalid(s),
        onProgress: (s, a) => this.handleBaseProgress(s, a),
        onResult: (s, a, n) => this.handleBaseResult(s, a, n),
        onNewVersion: async (s, a, n, o) => {
          await this.handleNewVersion(o);
        },
        onGameStatusChanged: (s) => this.handleBaseGameStatusChanged(s),
        onMigrateProgress: async (s) => {
          this.notifyListeners((a) => a.onMigrateProgress?.(s));
        },
        onMigrateResult: async (s) => {
          this.notifyListeners((a) => a.onMigrateResult?.(s));
        },
      },
      t = this.downloaderService.setListener(e);
    this.cleanups.push(t);
  }
  setListener(e) {
    return (
      this.listeners.includes(e) || this.listeners.push(e),
      () => {
        const t = this.listeners.indexOf(e);
        t !== -1 && this.listeners.splice(t, 1);
      }
    );
  }
  resetTaskState() {
    (this.setCurrentPhase(void 0), (this.lastProgress = void 0), (this.lastOperationType = void 0));
  }
  setCurrentPhase(e) {
    ((this.previousPhase = this.currentPhase), (this.currentPhase = e));
  }
  async setDownloadStatus(e, t) {
    const s = ++this.downloadStatusSeq;
    if (
      ((this.downloadStatus = e),
      this.lastGameStatus || (this.lastGameStatus = (await this.downloaderService.getStatus()).gameStatus),
      s !== this.downloadStatusSeq)
    )
      return;
    if (e === r.Idle) {
      this.notifyListeners((n) => n.onGameStatusChanged?.(this.lastGameStatus ?? c.Ready, r.Idle));
      return;
    }
    const { gameStatus: a } = E(this.lastGameStatus, this.currentPhase, this.downloadStatus, this.lastOperationType, t);
    this.notifyListeners((n) => n.onGameStatusChanged?.(a, this.downloadStatus));
  }
  notifyListeners(e) {
    this.listeners.forEach(e);
  }
  registerLoginListeners() {
    const e = window.modules.launcherLogin,
      t = e.onUserLogin(() => {
        this.triggerRestoreCurrentPhase();
      }),
      s = e.onUserLogout(() => {
        this.restoreCurrentPhasePromise = void 0;
      });
    this.cleanups.push(t, s);
  }
  triggerRestoreCurrentPhase() {
    this.restoreCurrentPhasePromise || (this.restoreCurrentPhasePromise = this.restoreCurrentPhase());
  }
  registerGameEventListeners() {
    const e = window.modules.game,
      t = e.onGameStarted((a) => {
        this.bridge.isCurrentGame(a) && this.handleGameEnterReport();
      }),
      s = e.onGameExited((a) => {
        this.bridge.isCurrentGame(a) && this.handleGameExitReport();
      });
    this.cleanups.push(t, s);
  }
  async handleGameEnterReport() {
    try {
      const e = await this.getInstalledFirstEnter(),
        [t, s] = await Promise.all([this.downloaderService.getInstallPackageSize(), this.getDownloadedExtensionSize()]),
        a = this.getDisplayProgressRatio();
      (await x
        .getInstance()
        .reportThinClientEnterGame(
          e,
          t,
          s,
          a,
          this.gameIdentify,
          e ? this.downloadTiming.getBaseTimeSec() : void 0,
          e ? this.downloadTiming.getExtTimeSec() : void 0,
        ),
        e && (await this.setInstalledFirstEnter(!1)));
    } catch (e) {
      console.warn("[ThinClientDownloaderService] handleGameEnterReport failed:", e);
    }
  }
  async handleGameExitReport() {
    try {
      const [e, t] = await Promise.all([
          this.downloaderService.getInstallPackageSize(),
          this.getDownloadedExtensionSize(),
        ]),
        s = e + t,
        a = this.getDisplayProgressRatio();
      await x.getInstance().reportThinClientExitGame(s, a, this.gameIdentify);
    } catch (e) {
      console.warn("[ThinClientDownloaderService] handleGameExitReport failed:", e);
    }
  }
  async getDownloadedExtensionSize() {
    try {
      return (await this.bridge.invoke(p.GetDownloadedFileSize))?.result ?? 0;
    } catch (e) {
      return (console.warn("[ThinClientDownloaderService] getDownloadedExtensionSize failed:", e), 0);
    }
  }
  getDisplayProgressRatio(e = 0) {
    const s = (this.lastProgress?.progress.totalPercent ?? e) / 100;
    return Math.max(0, Math.min(1, parseFloat(s.toFixed(2))));
  }
  async getInstalledFirstEnter() {
    try {
      return (await window.utils.electronStore.storeGet(T.ThinClientInstalledFirstEnter))?.[D(this.gameIdentify)] ?? !1;
    } catch (e) {
      return (console.warn("[ThinClientDownloaderService] getInstalledFirstEnter failed:", e), !1);
    }
  }
  async setInstalledFirstEnter(e) {
    try {
      const t = D(this.gameIdentify),
        s = (await window.utils.electronStore.storeGet(T.ThinClientInstalledFirstEnter)) ?? {};
      ((s[t] = e), await window.utils.electronStore.storeSet(T.ThinClientInstalledFirstEnter, s));
    } catch (t) {
      console.warn("[ThinClientDownloaderService] setInstalledFirstEnter failed:", t);
    }
  }
  async ensurePhaseRestored() {
    this.isRestoringPhase || (this.restoreCurrentPhasePromise && (await this.restoreCurrentPhasePromise));
  }
  async restoreCurrentPhase() {
    this.isRestoringPhase = !0;
    try {
      const e = await this.doGetStatus(),
        { downloadStatus: t, operationType: s, progress: a } = e;
      s && (this.lastOperationType = s);
      const n = (await this.downloaderService.getStatus()).gameStatus;
      if (W(n)) {
        (this.setCurrentPhase(d.Base),
          this.lastOperationType || (this.lastOperationType = Z[n]),
          console.log(
            "[ThinClientDownloaderService] restored currentPhase: Base",
            `(baseGameStatus: ${n}, operationType: ${this.lastOperationType})`,
          ));
        return;
      }
      if (t === r.Idle || !a) {
        this.setCurrentPhase(void 0);
        return;
      }
      (this.setCurrentPhase(a.rawPhase),
        console.log(
          `[ThinClientDownloaderService] restored currentPhase: ${this.currentPhase}`,
          `(downloadStatus: ${t}, operationType: ${s})`,
        ));
    } catch (e) {
      console.warn("[ThinClientDownloaderService] restoreCurrentPhase failed:", e);
    } finally {
      this.isRestoringPhase = !1;
    }
  }
  async handleNewVersion(e) {
    if (this.currentPhase && this.currentPhase !== d.Base) {
      console.log(
        "[ThinClientDownloaderService] new version detected, cancel micro task,",
        "phase:",
        this.currentPhase,
      );
      const t = await this.dlm.cancelMicroTask(this.gameIdentify, k.VersionUpdateDetected);
      (t &&
        t.code !== u.Success &&
        console.warn(
          "[ThinClientDownloaderService] handleNewVersion: cancelMicroTask failed,",
          "result:",
          t,
          "game:",
          JSON.stringify(this.gameIdentify),
        ),
        this.resetTaskState(),
        this.downloadTiming.reset(),
        await this.setDownloadStatus(r.Idle));
    }
    this.notifyListeners((t) => t.onNewVersion?.(L.NotAllowed, e));
  }
  async buildThinClientInstallPathInfo(e) {
    const [t, s, a] = await Promise.all([
        this.packageSizeCache.getMicro(),
        this.packageSizeCache.getMicroRequiredDiskSpace(),
        this.packageSizeCache.getHotspot(),
      ]),
      n = e.packageSize,
      o = e.extractSize,
      h = {
        ...e,
        packageSize: n + t,
        extractSize: o + s,
        basePackageSize: n,
        baseExtractSize: o,
        microPackageSize: t,
        hotspotPackageSize: a,
      };
    return (!h.invalidReason && o + a > h.freeSpace && (h.invalidReason = Q.HotspotDiskSpaceNotEnough), h);
  }
  async handleBaseInstallPathInvalid(e) {
    const t = await this.buildThinClientInstallPathInfo(e);
    this.notifyListeners((s) => s.onInstallPathInvalid?.(t));
  }
  async handleBaseProgress(e, t) {
    if (e !== l.Install && e !== l.Upgrade && e !== l.Fix) return;
    if (this.lastProgress && t.totalPercent === 0 && t.stageProgress.length === 0) {
      console.log(`[ThinClientDownloaderService] skipping zero-progress frame on resume for ${e}`);
      return;
    }
    e === l.Install && this.downloadTiming.startBase();
    const s = t.stageProgress.find((P) => P.stage === V.SourceDownloading);
    if (e === l.Upgrade) {
      const P = t.totalPercent,
        v = this.progressBuilder.calcMilestones(await this.progressBuilder.getWeights(e)),
        C = {
          totalPercent: P,
          phase: d.Base,
          rawPhase: d.Base,
          stages: t.stageProgress,
          startGamePolicy: L.NotAllowed,
          installStage: t.installStage,
          downloadSpeed: t.downloadSpeed,
          leftTime: t.leftTime,
          nowSize: 0,
          totalSize: 0,
          isFastFix: t.isFastFix,
          newVersion: t.newVersion,
          playablePercent: v.playable,
          hotspotPercent: v.hotspotDone,
        };
      ((this.lastProgress = { type: e, progress: C }), this.notifyListeners((y) => y.onProgress?.(e, C)));
      return;
    }
    const a = await this.progressBuilder.getWeights(e),
      n = a[d.Base] ?? 0,
      o = this.progressBuilder.calcMilestones(a),
      h = parseFloat((n * (t.totalPercent / 100)).toFixed(2));
    let S = 0;
    s?.nowSize != null && s.nowSize > 0
      ? (S = s.nowSize)
      : t.installStage > X.SourceDownloading && (S = await this.getBasePackageSize());
    const m = {
      totalPercent: h,
      phase: d.Base,
      rawPhase: d.Base,
      stages: t.stageProgress,
      startGamePolicy: L.NotAllowed,
      installStage: t.installStage,
      downloadSpeed: t.downloadSpeed,
      leftTime: t.leftTime,
      nowSize: e === l.Fix ? 0 : S,
      totalSize: e === l.Fix ? 0 : await this.getTotalSize(),
      isFastFix: t.isFastFix,
      playablePercent: o.playable,
      hotspotPercent: o.hotspotDone,
    };
    ((this.lastProgress = { type: e, progress: m }), this.notifyListeners((P) => P.onProgress?.(e, m)));
  }
  async handleBaseResult(e, t, s) {
    if (e !== l.Install && e !== l.Upgrade && e !== l.Fix) {
      this.notifyListeners((h) => h.onResult?.(e, t, s));
      return;
    }
    if (t.code !== u.Success) {
      (this.resetTaskState(), this.notifyListeners((h) => h.onResult?.(e, t, s)));
      return;
    }
    const a = e === l.Install ? "install" : e === l.Upgrade ? "upgrade" : "fix",
      n = e === l.Install ? d.Hotspot : d.Extension;
    (e === l.Install && (this.downloadTiming.accumulateBase(), this.setInstalledFirstEnter(!0)),
      console.log(`[ThinClientDownloaderService] base ${a} done, delegating micro task to main process`),
      this.setCurrentPhase(n));
    const o = await this.dlm.startMicroTask(this.gameIdentify, a);
    o?.code !== u.Success &&
      (console.error(`[ThinClientDownloaderService] micro-app ${a} failed:`, o),
      this.setDownloadStatus(r.Paused, !0),
      this.notifyListeners((h) => h.onResult?.(e, o, s)));
  }
  async handleBaseGameStatusChanged(e) {
    if (this.lastGameStatus === e) return;
    if (
      e === c.NotInstalled ||
      e === c.DownloadQueued ||
      e === c.Migrating ||
      e === c.Uninstalling ||
      e === c.NeedFix
    ) {
      (e === c.NotInstalled && this.cleanupStateCache(),
        e === c.NeedFix && this.bridge.invoke(p.CancelDownload),
        this.notifyListeners((o) => o.onGameStatusChanged?.(e, r.Idle)),
        (this.lastGameStatus = e));
      return;
    }
    const t = F.includes(e),
      s = _.includes(e),
      a = this.lastGameStatus !== c.Migrating && e === c.Ready && this.lastOperationType !== void 0,
      n = this.lastGameStatus === c.Migrating && e === c.Ready;
    if (
      (t
        ? (this.downloadStatus = r.Downloading)
        : s
          ? ((this.downloadStatus = r.Paused), this.downloadTiming.accumulateBase())
          : !a && e !== c.Ready && (this.downloadStatus = r.Idle),
      (this.lastGameStatus = e),
      n && this.downloadStatus === r.Downloading)
    ) {
      this.setDownloadStatus(r.Paused);
      return;
    }
    if (a) {
      this.lastOperationType === l.Install
        ? (console.log("[ThinClientDownloaderService] base done for Install, pushing Ready directly"),
          this.notifyListeners((o) => o.onGameStatusChanged?.(c.Ready, this.downloadStatus)))
        : console.log(
            `[ThinClientDownloaderService] base done, holding Ready until ExtensionUpgradeComplete (operationType: ${this.lastOperationType})`,
          );
      return;
    }
    if (e === c.Ready && this.currentPhase === d.Extension) {
      const { gameStatus: o } = E(e, this.currentPhase, this.downloadStatus, this.lastOperationType);
      (console.log(
        `[ThinClientDownloaderService] base Ready during Extension phase, mapped to ${o} (downloadStatus: ${this.downloadStatus})`,
      ),
        this.notifyListeners((h) => h.onGameStatusChanged?.(o, this.downloadStatus)));
      return;
    }
    this.notifyListeners((o) => o.onGameStatusChanged?.(e, this.downloadStatus));
  }
  registerMicroProgressListener(e, t, s) {
    const a = this.bridge.subscribe(e, (o) => {
        this.handleMicroProgress(o.progress, s);
      }),
      n = this.bridge.subscribe(t, (o) => {
        this.handleMicroResult(o.result, s);
      });
    return [a, n];
  }
  registerExtensionUpgradeCompleteListener() {
    return this.bridge.subscribe(f.EXTENSION_UPGRADE_COMPLETE, (e) => {
      this.handleExtensionUpgradeComplete(e.totalProgress);
    });
  }
  async handleExtensionUpgradeComplete(e) {
    const t = q(e.phase);
    this.setCurrentPhase(t);
    const s = await this.progressBuilder.buildOverallProgress(e, l.Upgrade);
    ((this.lastProgress = { type: l.Upgrade, progress: s }),
      this.notifyListeners((a) => a.onProgress?.(l.Upgrade, s)),
      B(this.downloadStatus) ||
        ((this.downloadStatus = r.Paused),
        this.notifyListeners((a) => a.onGameStatusChanged?.(c.Ready, this.downloadStatus))));
  }
  async handleMicroProgress(e, t) {
    const s = await this.progressBuilder.buildOverallProgress(e, t);
    s &&
      (this.setCurrentPhase(s.rawPhase),
      (this.lastProgress = { type: t, progress: s }),
      t === l.Install && this.downloadTiming.startExt(),
      this.notifyListeners((a) => a.onProgress?.(t, s)));
  }
  handleMicroResult(e, t) {
    e.code === u.Success && this.downloadTiming.accumulateExt();
    const s = e.code === u.Success ? r.Idle : r.Paused;
    (this.setDownloadStatus(s, e.code !== u.Success),
      e.code === u.Success && this.resetTaskState(),
      this.notifyListeners((a) => a.onResult?.(t, e)),
      e.code === u.Success &&
        t === l.Fix &&
        this.getStatus().then((a) => {
          a.downloadStatus &&
            a.progress &&
            a.downloadStatus !== r.Idle &&
            (this.notifyListeners((n) => n.onGameStatusChanged?.(a.gameStatus, a.downloadStatus)),
            this.notifyListeners((n) => n.onProgress?.(a.operationType ?? l.Install, a.progress)));
        }));
  }
  registerAutoDownloadListeners() {
    const e = this.bridge.subscribe(f.DOWNLOAD_AUTO_PAUSE, (s) => {
        const { reason: a } = s;
        if ((this.downloadTiming.accumulateExt(), a === O.ExtensionUpdateDonePaused)) {
          B(this.downloadStatus) || (this.downloadStatus = r.Paused);
          return;
        }
        if (a === O.OptionalResourcesDownloadDonePaused) {
          if (this.currentPhase === d.Hotspot || this.previousPhase === d.Hotspot) {
            this.setDownloadStatus(r.HotspotResourcesCompleted);
            return;
          }
          this.setDownloadStatus(r.OptionalResourcesCompleted);
          return;
        }
        if (this.downloadStatus === r.Queued) {
          console.log("[ThinClientDownloaderService] auto pause: queued");
          return;
        }
        this.setDownloadStatus(r.Paused);
      }),
      t = this.bridge.subscribe(f.DOWNLOAD_AUTO_RESUME, () => {
        this.setDownloadStatus(r.Downloading);
      });
    return [e, t];
  }
  registerMicroAppListeners() {
    const e = [
      ...this.registerMicroProgressListener(f.INSTALL_PROGRESS, f.INSTALL_RESULT, l.Install),
      ...this.registerMicroProgressListener(f.UPGRADE_PROGRESS, f.UPGRADE_RESULT, l.Upgrade),
      ...this.registerMicroProgressListener(f.FIX_PROGRESS, f.FIX_RESULT, l.Fix),
      this.registerExtensionUpgradeCompleteListener(),
      ...this.registerDownloadCenterListeners(),
      this.registerMicroTaskStatusChangeListener(),
      ...this.registerAutoDownloadListeners(),
    ];
    this.cleanups.push(...e);
  }
  registerMicroTaskStatusChangeListener() {
    return this.dlm.onMicroTaskStatusChange((e, t) => {
      e.gameId !== this.gameIdentify.gameId ||
        e.channelId !== this.gameIdentify.channelId ||
        (console.log(`[ThinClientDownloaderService] microTaskStatusChange: game=${JSON.stringify(e)}, newStatus=${t}`),
        this.setDownloadStatus(t));
    });
  }
  registerDownloadCenterListeners() {
    const e = this.bridge.subscribe(f.DOWNLOAD_CENTER_DOWNLOAD_PROGRESS, (a) => {
        this.notifyListeners((n) => n.onDownloadCenterDownloadProgress?.(a));
      }),
      t = this.bridge.subscribe(f.DOWNLOAD_CENTER_DOWNLOAD_RESULT, (a) => {
        this.notifyListeners((n) => n.onDownloadCenterDownloadResult?.(a));
      }),
      s = this.bridge.subscribe(f.DOWNLOAD_CENTER_DELETE_RESULT, (a) => {
        (this.notifyListeners((n) => n.onDownloadCenterDeleteResult?.(a)),
          a.result.code === u.Success && this.rollbackStateAfterDelete());
      });
    return [e, t, s];
  }
  async setEnabled(e) {
    return (
      await this.ensurePhaseRestored(),
      e ||
        (this.currentPhase !== void 0 &&
          this.currentPhase !== d.Base &&
          (this.downloadStatus === r.Downloading &&
            (console.log("[ThinClientDownloaderService] setEnabled(false): micro-app is downloading, pausing first"),
            await this.pause()),
          this.downloadStatus === r.Queued && this.setDownloadStatus(r.Paused))),
      this.downloaderService.setEnabled(e)
    );
  }
  setUserConfig(e) {
    return this.downloaderService.setUserConfig(e);
  }
  async setDownloadSpeedLimit(e) {
    const t = await this.getDownloadSpeedLimit(),
      s = t.result?.micro ?? 0,
      a = t.result?.inGame ?? 0,
      n = e.micro !== void 0 && e.micro !== s,
      o = e.inGame !== void 0 && e.inGame !== a;
    if (!n && !o) return { code: u.Success };
    const h = { micro: e.micro ?? s, inGame: e.inGame ?? a };
    await window.utils.electronStore.storeSet(T.ThinClientDownloadSpeedLimit, h);
    let S;
    const m = async (P, v, C) => {
      const y = await this.bridge.invokeWithoutGame(P, v);
      (!y || y.code !== u.Success) && (S = y ?? { code: u.Unknown, codeDesc: C });
    };
    return (
      n && (await m(p.SetMicroDownloadSpeedLimit, h.micro, "MicroApp setMicroDownloadSpeedLimit failed")),
      o &&
        !S &&
        (await m(p.SetMicroInGameDownloadSpeedLimit, h.inGame, "MicroApp setMicroInGameDownloadSpeedLimit failed")),
      S ?? { code: u.Success }
    );
  }
  async getDownloadSpeedLimit() {
    const e = await window.utils.electronStore.storeGet(T.ThinClientDownloadSpeedLimit);
    return { code: u.Success, result: { micro: e?.micro ?? 0, inGame: e?.inGame ?? K } };
  }
  getUserConfig() {
    return this.downloaderService.getUserConfig();
  }
  async checkInstallPath(e) {
    (await this.ensurePhaseRestored(), console.log(`[ThinClientDownloaderService] checkInstallPath path: ${e}`));
    const t = await this.downloaderService.checkInstallPath(e),
      s = await this.buildThinClientInstallPathInfo(t);
    return (console.log(`[ThinClientDownloaderService] checkInstallPath result: ${JSON.stringify(s)}`), s);
  }
  async setInstallPath(e) {
    const t = await this.downloaderService.setInstallPath(e);
    if (!t.result) return t;
    const s = await this.buildThinClientInstallPathInfo(t.result);
    return t.code !== u.Success ? { ...t, result: s } : { ...t, result: s };
  }
  async locateGame(e) {
    const t = await this.downloaderService.locateGame(e),
      s = await this.downloaderService.getStatus();
    return (s.gameStatus === c.Ready && (await this.restoreMicroStateAfterLocate(s.gameStatus)), t);
  }
  needAutoLocateGame() {
    return this.downloaderService.needAutoLocateGame();
  }
  startLocateGame(e) {
    return this.downloaderService.startLocateGame(e);
  }
  checkInstallPermission() {
    return this.downloaderService.checkInstallPermission();
  }
  removeCuresFile() {
    return this.downloaderService.removeCuresFile();
  }
  cleanupOccupyProcesses() {
    return this.downloaderService.cleanupOccupyProcesses();
  }
  async startMigrateGame(e) {
    console.log(`[ThinClientDownloaderService] startMigrateGame targetPath: ${e}`);
    const t = await this.cancelDownload();
    return t.code !== u.Success ? t : this.downloaderService.startMigrateGame(e);
  }
  cancelMigrateGame() {
    return this.downloaderService.cancelMigrateGame();
  }
  async uninstallGame() {
    if (
      (await this.bridge.invoke(p.CancelDownload),
      this.currentPhase &&
        this.currentPhase !== d.Base &&
        this.downloadStatus === r.Downloading &&
        this.setDownloadStatus(r.Paused),
      (await this.bridge.invoke(p.CleanupThinClientProcess)).code !== u.Success)
    )
      return { code: u.ThirdErr, codeDesc: G.CleanupProcessesFailed };
    const t = await this.downloaderService.uninstallGame();
    return (t.code === u.Success && this.cleanupStateCache(), t);
  }
  async getStatus() {
    return (
      await this.ensurePhaseRestored(),
      this.getStatusPromise
        ? this.getStatusPromise
        : ((this.getStatusPromise = this.doGetStatus().finally(() => {
            this.getStatusPromise = void 0;
          })),
          this.getStatusPromise)
    );
  }
  async doGetStatus() {
    const e = await this.downloaderService.getStatus();
    let { gameStatus: t } = e;
    if (t !== c.Ready) return $(t, this.lastOperationType);
    if (this.lastProgress) {
      const a = this.lastProgress.type,
        { gameStatus: n, downloadStatus: o } = E(t, this.lastProgress.progress.rawPhase, this.downloadStatus, a);
      return { gameStatus: n, progress: this.lastProgress.progress, downloadStatus: o, operationType: a };
    }
    const s = await this.getStatusFromMicroState(t);
    return (
      (t = (await this.downloaderService.getStatus()).gameStatus),
      t !== c.Ready
        ? $(t, this.lastOperationType)
        : ((this.downloadStatus = s.downloadStatus ?? r.Idle), this.setCurrentPhase(s.progress?.rawPhase), s)
    );
  }
  async getStatusFromMicroState(e) {
    const s = (await this.bridge.invoke(p.GetDownloadState))?.result;
    if (!s || s.status === r.Idle) return { gameStatus: e, downloadStatus: r.Idle };
    const { status: a, progress: n } = s,
      o = s.operationType ?? l.Install,
      h = await this.progressBuilder.buildOverallProgress(n, o),
      S = h?.rawPhase;
    let m = a;
    if (S === d.Full) {
      const v = await this.getResourceLabelList();
      v.code === u.Success &&
        v.result?.every((y) => y.status === z.Canceled || y.status === z.Completed) &&
        (console.log(
          "[ThinClientDownloaderService] getStatusFromMicroState: Full phase with all hotspot resources done, setting HotspotResourcesCompleted",
        ),
        (m = r.OptionalResourcesCompleted));
    }
    const { gameStatus: P } = E(e, S, m, o);
    return (
      P !== e &&
        console.log(`[ThinClientDownloaderService] getStatus: Base/Extension phase on restart, mapping Ready -> ${P}`),
      { gameStatus: P, progress: h, downloadStatus: m, operationType: o }
    );
  }
  async restoreMicroStateAfterLocate(e) {
    try {
      const t = await this.getStatusFromMicroState(e);
      if (
        ((this.downloadStatus = t.downloadStatus ?? r.Idle),
        this.setCurrentPhase(t.progress?.rawPhase),
        (await this.downloaderService.getStatus()).gameStatus !== c.Ready || t.downloadStatus === r.Idle)
      )
        return;
      const a = t.operationType;
      ((this.lastOperationType = a),
        console.log(
          "[ThinClientDownloaderService] restoreMicroStateAfterLocate: micro has task",
          `phase=${t.progress?.rawPhase}, status=${t.downloadStatus}, resolvedStatus=${t.gameStatus}`,
        ),
        this.notifyListeners((n) => n.onGameStatusChanged?.(t.gameStatus, this.downloadStatus)),
        t.progress &&
          ((this.lastProgress = { type: a, progress: t.progress }),
          this.notifyListeners((n) => n.onProgress?.(a, t.progress))));
    } catch (t) {
      console.warn("[ThinClientDownloaderService] restoreMicroStateAfterLocate failed:", t);
    }
  }
  async getStorageInfo(e) {
    return await this.downloaderService.getStorageInfo(e);
  }
  async startInstallGame() {
    return (
      await this.ensurePhaseRestored(),
      (this.lastOperationType = l.Install),
      this.clearPackageSizeCache(),
      this.downloadTiming.reset(),
      this.downloaderService.startInstallGame()
    );
  }
  async resume() {
    if (
      (await this.ensurePhaseRestored(),
      this.lastProgress || this.clearPackageSizeCache(),
      !this.currentPhase || this.currentPhase === d.Base)
    )
      return this.downloaderService.resume();
    const e = await this.dlm.resumeMicroTask(this.gameIdentify);
    if (!e || e.code === u.Success) this.setDownloadStatus(r.Downloading);
    else if (e.code === u.ErrTaskQueued) return (this.setDownloadStatus(r.Queued), { code: u.Success });
    return e ?? { code: u.Success };
  }
  async pause() {
    if (
      (await this.ensurePhaseRestored(),
      x.getInstance().reportThinClientPauseProgress(this.getDisplayProgressRatio(), this.gameIdentify),
      !this.currentPhase || this.currentPhase === d.Base
        ? this.downloadTiming.accumulateBase()
        : this.downloadTiming.accumulateExt(),
      !this.currentPhase || this.currentPhase === d.Base)
    )
      return this.downloaderService.pause();
    const e = await this.dlm.pauseMicroTask(this.gameIdentify);
    return ((!e || e.code === u.Success) && this.setDownloadStatus(r.Paused), e ?? { code: u.Success });
  }
  async cancelDownload() {
    if ((await this.ensurePhaseRestored(), !this.currentPhase || this.currentPhase === d.Base)) {
      const t = await this.downloaderService.cancelDownload();
      return (
        t.code === u.Success &&
          (this.downloadTiming.reset(),
          this.getStatus().then((s) => {
            s.downloadStatus &&
              s.downloadStatus !== r.Idle &&
              this.notifyListeners((a) => a.onGameStatusChanged?.(s.gameStatus, s.downloadStatus));
          })),
        t
      );
    }
    const e = await this.dlm.cancelMicroTask(this.gameIdentify, k.UserCanceled);
    return (
      e && e.code !== u.Success
        ? console.warn(
            "[ThinClientDownloaderService] cancelDownload: micro cancel failed,",
            "phase:",
            this.currentPhase ?? "base",
            "result:",
            e,
            "game:",
            JSON.stringify(this.gameIdentify),
          )
        : this.downloadTiming.reset(),
      e
    );
  }
  async cancelDownloadAndCleanCache() {
    await this.ensurePhaseRestored();
    const e = await this.dlm.cancelMicroTask(this.gameIdentify, k.UserCanceled);
    return (
      e &&
        e.code !== u.Success &&
        console.warn(
          "[ThinClientDownloaderService] cancelDownloadAndCleanCache: micro cancel failed,",
          "phase:",
          this.currentPhase ?? "base",
          "result:",
          e,
          "game:",
          JSON.stringify(this.gameIdentify),
        ),
      this.resetTaskState(),
      this.downloadTiming.reset(),
      this.downloaderService.cancelDownloadAndCleanCache(!0)
    );
  }
  async checkGameUpgrade() {
    return this.downloaderService.checkGameUpgrade();
  }
  async startUpdateGame() {
    return (
      await this.ensurePhaseRestored(),
      (this.lastOperationType = l.Upgrade),
      this.setCurrentPhase(d.Base),
      this.clearPackageSizeCache(),
      this.downloaderService.startUpdateGame()
    );
  }
  async startFixGame(e) {
    await this.ensurePhaseRestored();
    const t = await this.cancelDownload();
    return t.code !== u.Success
      ? t
      : ((this.lastOperationType = l.Fix),
        this.setCurrentPhase(d.Base),
        this.clearPackageSizeCache(),
        this.bridge.invoke(p.CancelDownload),
        this.downloaderService.startFixGame(e));
  }
  clearPackageSizeCache() {
    this.packageSizeCache.clear();
  }
  getTotalSize() {
    return this.packageSizeCache.getTotal();
  }
  getBasePackageSize() {
    return this.packageSizeCache.getBase();
  }
  cleanupStateCache() {
    (this.resetTaskState(), this.clearPackageSizeCache(), this.downloadTiming.reset(), this.setInstalledFirstEnter(!1));
  }
  isDownloadCenterAvailable() {
    return this.bridge.invoke(p.IsDownloadCenterAvailable);
  }
  getResourceLabelList() {
    return this.bridge.invoke(p.GetResourceLabelList);
  }
  async setResourceDownloadPriority(e) {
    console.log("[ThinClientDownloaderService] setResourceDownloadPriority: labels:", JSON.stringify(e));
    const s = (await this.bridge.invoke(p.SetResourceDownloadPriority, e)) ?? {
      code: u.ErrMicroAppFailed,
      codeDesc: G.MicroAppFailed,
    };
    return Promise.resolve(s);
  }
  async setSelectedDownloadLabels(e) {
    console.log("setSelectedDownloadLabels", e);
    const s = (await this.bridge.invoke(p.SetSelectedDownloadLabels, e)) ?? {
      code: u.ErrMicroAppFailed,
      codeDesc: G.MicroAppFailed,
    };
    if (s.code !== u.Success) return s;
    if (e.length === 0)
      this.downloadStatus !== r.HotspotResourcesCompleted && this.setDownloadStatus(r.OptionalResourcesCompleted);
    else if (this.downloadStatus === r.HotspotResourcesCompleted) {
      if ((this.setDownloadStatus(r.OptionalResourcesPendingDownload), this.lastProgress)) {
        const a = { ...this.lastProgress.progress, isOptionalResource: !0 };
        ((this.lastProgress = { type: this.lastProgress.type, progress: a }),
          this.notifyListeners((n) => n.onProgress?.(this.lastProgress.type, a)));
      }
    } else this.downloadStatus === r.OptionalResourcesCompleted && this.setDownloadStatus(r.Paused);
    return s;
  }
  async deleteResource(e) {
    return (
      console.log("[ThinClientDownloaderService] deleteResource: labels:", JSON.stringify(e)),
      (await this.bridge.invoke(p.DeleteResource, e)) ?? { code: u.ErrMicroAppFailed, codeDesc: G.MicroAppFailed }
    );
  }
  async rollbackStateAfterDelete() {
    const e = await this.downloaderService.getStatus();
    if (e.gameStatus !== c.Ready || this.downloadStatus === r.Downloading) return;
    const t = await this.getStatusFromMicroState(e.gameStatus),
      s = await this.downloaderService.getStatus();
    if (s.gameStatus === c.Ready) {
      if (
        ((this.lastGameStatus = s.gameStatus),
        this.setCurrentPhase(t.progress?.rawPhase),
        t.operationType && (this.lastOperationType = t.operationType),
        t.progress)
      ) {
        const a = t.operationType ?? l.Install;
        ((this.lastProgress = { type: a, progress: t.progress }),
          this.notifyListeners((n) => n.onProgress?.(a, t.progress)));
      } else this.lastProgress = void 0;
      await this.setDownloadStatus(t.downloadStatus ?? r.Idle);
    }
  }
}
class g {
  static instances = new Map();
  static async getInstance(e, t = !0) {
    const s = e || (await window.modules.game.getCurrentGame())?.identify;
    let a = A(s);
    if (!a) {
      const n = await window.modules.game.getCurrentGame();
      a = A(n.identify);
    }
    if (!this.instances.has(a)) {
      const n = await w.getInstance(s, t);
      this.instances.set(a, n);
    }
    return this.instances.get(a);
  }
}
const ce = async (i) => await (await g.getInstance(i)).getStatus(),
  de = async (i) => await (await g.getInstance(i)).resume(),
  he = async (i) => await (await g.getInstance(i)).pause(),
  ue = async (i) => await (await g.getInstance(i)).uninstallGame(),
  ge = async (i) => await (await g.getInstance(i)).startInstallGame(),
  Se = async (i, e) => await (await g.getInstance(i)).startFixGame(e),
  we = async (i) => await (await g.getInstance(i)).startUpdateGame(),
  pe = async (i, e) => await (await g.getInstance(e)).getStorageInfo(i),
  me = async (i, e) => {
    console.log("setInstallPathThinClientService", i, JSON.stringify(e));
    const s = await (await g.getInstance(e)).setInstallPath(i);
    return (console.log("setInstallPathThinClientService-result", s, JSON.stringify(s)), s);
  },
  Pe = async (i, e) => {
    console.log("checkInstallPathThinClientService", i, JSON.stringify(e));
    const s = await (await g.getInstance(e)).checkInstallPath(i);
    return (console.log("checkInstallPathThinClientService-result", s, JSON.stringify(s)), s);
  },
  fe = async (i, e) => await (await g.getInstance(e)).locateGame(i),
  ve = async (i, e) => await (await g.getInstance(e)).setUserConfig(i),
  ye = async (i) => await (await g.getInstance(i)).getUserConfig(),
  Ce = async (i) => await (await g.getInstance(i)).removeCuresFile(),
  Te = async (i) => await (await g.getInstance(i)).checkGameUpgrade(),
  Ie = async (i) => await (await g.getInstance(i)).cancelDownloadAndCleanCache(),
  De = async (i, e) => await (await g.getInstance(e)).startMigrateGame(i),
  Re = async (i) => await (await g.getInstance(i)).cancelMigrateGame(),
  Ge = async (i, e) => await (await g.getInstance(e)).startLocateGame(i),
  Ee = async (i) => await (await g.getInstance(i)).checkInstallPermission(),
  Le = async (i) => await (await g.getInstance(i)).cancelDownload(),
  xe = async (i, e) => (
    console.log("setEnabledService", i, JSON.stringify(e)),
    await (await g.getInstance(e)).setEnabled(i)
  ),
  be = async (i) => await (await g.getInstance(i)).cleanupOccupyProcesses(),
  ke = async (i) => await (await g.getInstance(i)).needAutoLocateGame();
export {
  d as D,
  L as S,
  g as T,
  De as a,
  Ie as b,
  Le as c,
  ce as d,
  we as e,
  Se as f,
  pe as g,
  ge as h,
  be as i,
  Ce as j,
  Te as k,
  ye as l,
  ve as m,
  Pe as n,
  me as o,
  he as p,
  fe as q,
  de as r,
  Ge as s,
  Ee as t,
  ue as u,
  xe as v,
  ke as w,
  Re as x,
};
