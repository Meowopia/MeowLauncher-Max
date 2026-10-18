const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      "./index-D6Ai1IUW.js",
      "./tailwind-DQtP6n5j.js",
      "./tailwind-g2nTid1M.css",
      "./lodash-CCyj-dLb.js",
      "./message-center-D-tHVsMO.js",
      "./configs-4OMm7zpv.js",
      "./basesrv-74goQQzz.js",
      "./mitt-Jadc1If9.js",
      "./aiseesrv-Dupj8Cka.js",
      "./service-cQURVrXX.js",
      "./window-BSEMtA91.js",
      "./websocket-B1Mj7-OZ.js",
      "./upgrader-CICuTijd.js",
      "./event-DdbNMbUw.js",
      "./index-DNT89nIR.js",
      "./pet-nZa_Q1Is.js",
      "./index-DA3Umzzy.css",
      "./index-CGSyTzBA.css",
      "./index-DIaeDziN.js",
    ]),
) => i.map((i) => d[i]);
import { a5 as h, m as d, ae as D, a4 as O, a8 as p, z as r, f as I, a9 as g } from "./tailwind-DQtP6n5j.js";
/* empty css              */ import { B as R } from "./websocket-B1Mj7-OZ.js";
import { aj as V, ak as F, al as S } from "./mitt-Jadc1If9.js";
import { d as U } from "./upgrader-CICuTijd.js";
import { d as G } from "./window-BSEMtA91.js";
import { l as H } from "./lodash-CCyj-dLb.js";
import { q as Q, r as q, t as J, u as Z, s as $ } from "./event-DdbNMbUw.js";
const X = (o, n, i) => {
  const s = o[n];
  return s
    ? typeof s == "function"
      ? s()
      : Promise.resolve(s)
    : new Promise((y, m) => {
        (typeof queueMicrotask == "function" ? queueMicrotask : setTimeout)(
          m.bind(
            null,
            new Error(
              "Unknown variable dynamic import: " +
                n +
                (n.split("/").length !== i ? ". Note that variables only represent file names one level deep." : ""),
            ),
          ),
        );
      });
};
class w {
  websocket;
  windowModule;
  initialized = !1;
  currentInfo = null;
  activeClose = !1;
  static instance = new w();
  constructor() {
    ((this.websocket = window.infras.websocket), (this.windowModule = window.infras.window));
  }
  static getInstance() {
    return (w.instance.initialize(), w.instance);
  }
  initialize() {
    this.initialized || ((this.initialized = !0), V().autoClose === "true" && this.startNotifyListener());
  }
  onNotifyInfoChanged(n) {
    this.windowModule.onNotifyInfoChanged(async (i) => {
      ((this.currentInfo = i), (this.activeClose = !1), await n(i), this.windowModule.operateWindow(void 0, h.Show));
    });
  }
  close() {
    if (!this.currentInfo) {
      console.log("closeNotify no currentInfo");
      return;
    }
    ((this.activeClose = !0),
      this.currentInfo.autoCloseDuration > 0
        ? (console.log("closeNotify autoCloseDuration > 0, hide window"),
          this.windowModule.operateWindow(void 0, h.Hide))
        : this.windowModule.operateWindow(void 0, h.Close));
  }
  onceClosed(n) {
    if (!this.currentInfo || this.currentInfo.autoCloseDuration <= 0) return;
    const i = this.windowModule.onWindowVisibleChanged((s) => {
      s || (i(), this.activeClose || n());
    });
  }
  startNotifyListener() {
    this.websocket.onMessage(R.Esport, (n) => {
      n.competition_msg_body;
    });
  }
}
const Y = () => {
    const [o, n] = d.useState(null),
      i = d.useRef(w.getInstance()),
      [s, y] = d.useState({ comp: null }),
      m = () => {
        (console.log("closeNotify"), i.current.close(), n(null));
      },
      C = async (l) => {
        const { customType: u } = l,
          N = await X(
            Object.assign({
              "../games/DNF/components/Notify/components/CustomNotify/SystemNotify/index.tsx": () =>
                D(
                  () => import("./index-D6Ai1IUW.js"),
                  __vite__mapDeps([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17]),
                  import.meta.url,
                ),
              "../games/DNF/components/Notify/components/CustomNotify/Test/index.tsx": () =>
                D(() => import("./index-DIaeDziN.js"), __vite__mapDeps([18, 1, 2]), import.meta.url),
            }),
            `../games/DNF/components/Notify/components/CustomNotify/${u}/index.tsx`,
            9,
          ),
          _ = N.default || N[u];
        _ ? y({ comp: _ }) : (y({ comp: null }), console.error("dynamic import custom component failed", u));
      },
      b = () => {
        (console.log("initNotifyListener"),
          i.current.onNotifyInfoChanged(async (l) => {
            (console.log("renderer onNotifyInfoChanged", JSON.stringify(l)), n(l), "customData" in l && (await C(l)));
          }));
      };
    return {
      isCustomNotify: o && "customData" in o,
      notifyInfo: o,
      CustomNotifyComponent: s,
      setNotifyInfo: n,
      closeNotify: m,
      initNotifyListener: b,
    };
  },
  K = "notify__xza4N",
  oo = "notifyGame__2Qogx",
  to = "notifyGameCompact__GzIYI",
  eo = "notifyIcon__Bm-w0",
  no = "iconGame__kb26A",
  so = "iconSuccess__N6Nph",
  io = "iconWarning__QHFhl",
  ao = "iconError__xADXR",
  co = "closeButton__jmM0D",
  ro = "titleGame__QkF8t",
  mo = "messageGame__4zCwN",
  lo = "messageGameSingle__UZD0E",
  uo = "titleIcon__6SL8J",
  fo = "messageIcon__ZHLG0",
  yo = "buttonArea__-6wJO",
  po = "buttonAreaBottom__AIvzB",
  go = "buttonAreaCompact__xbhtj",
  wo = "actionButton__N7uuh",
  Co = "cancelButton__PZ0m7",
  t = {
    notify: K,
    notifyGame: oo,
    notifyGameCompact: to,
    notifyIcon: eo,
    iconGame: no,
    iconSuccess: so,
    iconWarning: io,
    iconError: ao,
    closeButton: co,
    titleGame: ro,
    messageGame: mo,
    messageGameSingle: lo,
    titleIcon: uo,
    messageIcon: fo,
    buttonArea: yo,
    buttonAreaBottom: po,
    buttonAreaCompact: go,
    actionButton: wo,
    cancelButton: Co,
  },
  x = (o) => o === g.Game,
  No = (o) => !x(o.icon) && !o.button,
  _o = (o) => x(o.icon) && !!o.button && (!o.message || o.message.length <= 15),
  Io = () => {
    const { notifyInfo: o, isCustomNotify: n, CustomNotifyComponent: i, closeNotify: s, initNotifyListener: y } = Y(),
      [m, C] = d.useState("");
    (d.useEffect(() => {
      y();
    }, []),
      d.useEffect(() => {
        o && (window.infras.window.operateWindow(O.Notify, h.Show), b(o.gameIdentify));
      }, [o]));
    const b = async (a) => {
        if (a)
          try {
            const e = await F(a);
            C(e?.gameName);
          } catch (e) {
            console.error(`refresh GameCollection Notify Info error ${e}`);
          }
        else C("");
      },
      l = H.debounce(() => {
        const { button: a, gameIdentify: e } = o;
        switch (a?.onClickAction) {
          case p.StartGame:
            (G(), $(3, e), s());
            break;
          case p.UpgradeGame:
            (G(), J(e), Z(e), s());
            break;
          case p.Restart:
            (U(), s());
            break;
          case p.PreDownloadGame:
            (G(), Q(e), q(e), s(), S({ Para1: 2, Para2: m }, e));
            break;
        }
      }, 300),
      u = () => {
        s();
        const { button: a } = o;
        a?.onClickAction === p.PreDownloadGame && S({ Para1: 1, Para2: m }, o?.gameIdentify);
      },
      N = () => (o ? (n ? _() : E()) : null),
      _ = () => (n && o && i.comp ? r.jsx(i.comp, { ...o }) : null),
      E = () => {
        if (!o) return null;
        const a = o,
          { icon: e, title: k, message: v, button: j, cancelButton: B } = a,
          A = j?.text || "",
          c = x(e),
          T = No(a),
          f = _o(a),
          P = I(t.notify, { [t.notifyGame]: c && !f, [t.notifyGameCompact]: c && f, [t.notifyIcon]: !c }),
          W = I({
            [t.iconGame]: e === g.Game,
            [t.iconSuccess]: e === g.Success,
            [t.iconWarning]: e === g.Warning,
            [t.iconError]: e === g.Error,
          }),
          M = c ? t.titleGame : t.titleIcon,
          z = I({ [t.messageGame]: c && !f, [t.messageGameSingle]: c && f, [t.messageIcon]: !c }),
          L = I(t.buttonArea, { [t.buttonAreaBottom]: c && !f, [t.buttonAreaCompact]: c && f });
        return r.jsxs("div", {
          className: P,
          children: [
            r.jsx("i", { className: W }),
            k && r.jsxs("p", { className: M, children: [m ? m + " " : "", k] }),
            v && r.jsx("p", { className: z, children: v }),
            A &&
              r.jsxs("div", {
                className: L,
                children: [
                  r.jsx("span", { className: t.actionButton, onClick: l, children: A }),
                  B && r.jsx("span", { className: t.cancelButton, onClick: u, children: B.text }),
                ],
              }),
            !T && r.jsx("div", { className: t.closeButton, onClick: u }),
          ],
        });
      };
    return N();
  },
  Do = Object.defineProperty({ __proto__: null, default: Io }, Symbol.toStringTag, { value: "Module" });
export { Do as i, Y as u };
