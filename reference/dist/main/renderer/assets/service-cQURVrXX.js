import { l as r, an as i } from "./mitt-Jadc1If9.js";
class t {
  static instances = new Map();
  static async getInstance(a, s = !0) {
    let c = r(a);
    if (!c) {
      const n = await window.modules.game.getCurrentGame();
      c = r(n.identify);
    }
    if (!this.instances.has(c)) {
      const n = await i.getInstance(a, s);
      this.instances.set(c, n);
    }
    return this.instances.get(c);
  }
  static removeInstance(a) {
    const s = r(a);
    this.instances.has(s) && this.instances.delete(s);
  }
}
const v = async (e) => await (await t.getInstance(e)).getStatus(),
  l = async (e) => await (await t.getInstance(e)).resume(),
  w = async (e) => await (await t.getInstance(e)).pause(),
  g = async (e) => await (await t.getInstance(e)).uninstallGame(),
  u = async (e) => await (await t.getInstance(e)).startInstallGame(),
  S = async (e, a) => await (await t.getInstance(e)).startFixGame(a),
  I = async (e) => await (await t.getInstance(e)).startUpdateGame(),
  y = async (e, a) => await (await t.getInstance(a)).getStorageInfo(e),
  m = async (e, a) => {
    console.log("setInstallPathService", e, JSON.stringify(a));
    const c = await (await t.getInstance(a)).setInstallPath(e);
    return (console.log("setInstallPathService-result", c, JSON.stringify(c)), c);
  },
  d = async (e, a) => {
    console.log("checkInstallPathService", e, JSON.stringify(a));
    const c = await (await t.getInstance(a)).checkInstallPath(e);
    return (console.log("checkInstallPathService-result", c, JSON.stringify(c)), c);
  },
  G = async (e, a) => await (await t.getInstance(a)).locateGame(e),
  h = async (e, a) => await (await t.getInstance(a)).setUserConfig(e),
  P = async (e) => await (await t.getInstance(e)).getUserConfig(),
  D = async (e) => await (await t.getInstance(e)).removeCuresFile(),
  f = async (e) => await (await t.getInstance(e)).startPreDownloadGame(),
  p = async (e) => await (await t.getInstance(e)).pausePreDownload(),
  C = async (e) => await (await t.getInstance(e)).continuePreDownload(),
  k = async (e) => await (await t.getInstance(e)).checkGameUpgrade(),
  O = async (e) => await (await t.getInstance(e)).cancelPreDownloadGame(),
  U = async (e) => await (await t.getInstance(e)).cleanLocalPreDownloadFile(),
  F = async (e) => await (await t.getInstance(e)).cancelDownloadAndCleanCache(),
  L = async (e, a) => await (await t.getInstance(a)).startMigrateGame(e),
  M = async (e) => await (await t.getInstance(e)).cancelMigrateGame(),
  A = async (e, a) => await (await t.getInstance(a)).startLocateGame(e),
  J = async (e) => await (await t.getInstance(e)).checkInstallPermission(),
  N = async (e) => await (await t.getInstance(e)).cancelDownload(),
  x = async (e, a) => (
    console.log("setEnabledService", e, JSON.stringify(a)),
    await (await t.getInstance(a)).setEnabled(e)
  ),
  b = async (e) => await (await t.getInstance(e)).cleanupOccupyProcesses(),
  E = async (e) => await (await t.getInstance(e)).needAutoLocateGame();
export {
  E as A,
  O as B,
  U as C,
  t as D,
  L as a,
  F as b,
  N as c,
  C as d,
  f as e,
  w as f,
  y as g,
  v as h,
  h as i,
  I as j,
  S as k,
  u as l,
  b as m,
  D as n,
  k as o,
  p,
  P as q,
  l as r,
  A as s,
  d as t,
  g as u,
  m as v,
  G as w,
  M as x,
  J as y,
  x as z,
};
