import { A as n, e as a } from "./mitt-Jadc1If9.js";
import { a4 as i, M as s } from "./tailwind-DQtP6n5j.js";
import { i as t } from "./index-DNT89nIR.js";
import { a as r } from "./pet-nZa_Q1Is.js";
const g = async (e) => {
    window.infras.window.registerWindowMethod(n.FixGame, (o) => e(o[0], o[1]));
  },
  G = async (e, o) => window.infras.window.invokeWindowMethod(i.Main, n.FixGame, [e, o], -1),
  h = async (e) => {
    window.infras.window.registerWindowMethod(n.StartGame, (o) => e(o[0], o[1], o[2], o[3], o[4]));
  },
  M = async (e, o, w, d, m) => window.infras.window.invokeWindowMethod(i.Main, n.StartGame, [e, o, w, d, m], -1),
  f = async (e) => {
    window.infras.window.registerWindowMethod(n.UpgradeGame, (o) => e(o[0]));
  },
  P = async (e) => window.infras.window.invokeWindowMethod(i.Main, n.UpgradeGame, [e]),
  y = async (e) => {
    window.infras.window.registerWindowMethod(n.ShowAutoUpgradeTip, (o) => {
      e(o[0]);
    });
  },
  T = async (e) => {
    window.infras.window.invokeWindowMethod(i.Main, n.ShowAutoUpgradeTip, [e]);
  },
  W = (e) => {
    a.emit(n.StartFixSuccess, { gameIdentify: e });
  },
  S = async (e) => {
    window.infras.window.registerWindowMethod(n.UninstallGameConfirm, (o) => {
      e(o[0]);
    });
  },
  A = async (e) => {
    window.infras.window.invokeWindowMethod(i.Main, n.UninstallGameConfirm, [e]);
  },
  E = async (e) => {
    window.infras.window.registerWindowMethod(n.PreDownloadGame, (o) => e(o[0]));
  },
  R = async (e) => window.infras.window.invokeWindowMethod(i.Main, n.PreDownloadGame, [e]),
  v = async (e) => {
    window.infras.window.registerWindowMethod(n.ShowAutoPreDownloadTip, (o) => {
      e(o[0]);
    });
  },
  k = async (e) => {
    window.infras.window.invokeWindowMethod(i.Main, n.ShowAutoPreDownloadTip, [e]);
  },
  D = async (e) => {
    window.infras.window.registerWindowMethod(n.PausePreDownloadGame, (o) => e(o[0]));
  },
  b = async (e) => {
    window.infras.window.registerWindowMethod(n.ResumePreDownloadGame, (o) => e(o[0]));
  },
  U = async (e) => {
    window.infras.window.registerWindowMethod(n.DownloadGame, (o) => e(o[0]));
  },
  O = async (e) => {
    window.infras.window.registerWindowMethod(n.PauseGame, (o) => e(o[0]));
  },
  C = async (e) => {
    window.infras.window.registerWindowMethod(n.ResumeGame, (o) => e(o[0]));
  },
  x = (e) => {
    (console.log("publishPetGameStateEvent", JSON.stringify(e), e),
      t(s.PET) &&
        (console.log("publishPetGameStateEvent--enable"),
        window.modules.microApp.publishAppMsg(s.PET, r.GAME_BUTTON_STATE, e)));
  },
  I = (e) => {
    (console.log("publishPetGameCollectionState", e, JSON.stringify(e)),
      !(!e || !t(s.PET)) &&
        (console.log("publishPetGameCollectionState--enable"),
        window.modules.microApp.publishAppMsg(s.PET, r.GAME_COLLECTION_STATE, e)));
  },
  N = () => {
    window.modules.microApp.subscribeAppMsg(s.PET, r.OPERATE_HELPER_WINDOW, (e) => {
      (console.log("onPetOperateHelperWindowRegister", JSON.stringify(e)), a.emit("pet:operate-helper-window", e));
    });
  };
export {
  x as a,
  g as b,
  f as c,
  y as d,
  E as e,
  W as f,
  v as g,
  S as h,
  h as i,
  U as j,
  O as k,
  C as l,
  D as m,
  b as n,
  N as o,
  I as p,
  k as q,
  R as r,
  M as s,
  T as t,
  P as u,
  G as v,
  A as w,
};
