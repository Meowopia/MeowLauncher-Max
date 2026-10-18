import { m as o, a4 as W, a5 as v, z as t, f as h } from "./tailwind-DQtP6n5j.js";
/* empty css              */ import { u as y } from "./index-DzZUZkZW.js";
import { l as E } from "./lodash-CCyj-dLb.js";
import { f as B } from "./message-center-D-tHVsMO.js";
import "./websocket-B1Mj7-OZ.js";
import "./mitt-Jadc1If9.js";
import "./configs-4OMm7zpv.js";
import "./upgrader-CICuTijd.js";
import "./window-BSEMtA91.js";
import "./event-DdbNMbUw.js";
import "./index-DNT89nIR.js";
import "./pet-nZa_Q1Is.js";
import "./basesrv-74goQQzz.js";
import "./aiseesrv-Dupj8Cka.js";
import "./service-cQURVrXX.js";
const b = "notify__Wlv2N",
  M = "contentWrapper__uhDOH",
  S = "iconGame__p6MFp",
  k = "textContent__Cz-jK",
  O = "title__f4rl0",
  G = "message__rIvo5",
  R = "messageClamped__pZjCI",
  D = "actionWrapper__EYNOU",
  H = "actionButton__Sn3Fk",
  T = "closeButton__4bK91",
  e = {
    notify: b,
    contentWrapper: M,
    iconGame: S,
    textContent: k,
    title: O,
    message: G,
    messageClamped: R,
    actionWrapper: D,
    actionButton: H,
    closeButton: T,
  },
  te = (s) => {
    const { closeNotify: p } = y(),
      c = o.useRef(null),
      [u, d] = o.useState(!1),
      [i, f] = o.useState(!1),
      [g, x] = o.useState(!0);
    (o.useEffect(() => {
      const a = c.current;
      d(a ? a.scrollHeight > a.clientHeight + 1 : !1);
    }, [s]),
      o.useEffect(() => {
        s && window.infras.window.operateWindow(W.Notify, v.Show);
      }, [s]));
    const l = o.useMemo(
      () =>
        E.debounce(async (a = !1) => {
          const { type: r, button: n } = s?.customData || { button: {} };
          (n?.actionId && B({ type: r, id: n.actionId, needOpenUrl: a }), p());
        }, 300),
      [s, p],
    );
    return o.useCallback(() => {
      if (!s) return null;
      const { button: a, title: r = "", message: n = "", imgUrl: C } = s?.customData || {},
        { text: N = "" } = a || {},
        m = !!C && !1,
        j = !!N,
        _ = i && u && !1;
      return t.jsxs("div", {
        className: h(e.notify, m, _),
        onMouseEnter: () => {
          (f(!0), x(!1));
        },
        onMouseLeave: () => {
          (f(!1), c.current && (c.current.scrollTop = 0));
        },
        children: [
          t.jsxs("div", {
            className: e.contentWrapper,
            children: [
              t.jsx("i", { className: e.iconGame }),
              t.jsxs("div", {
                className: e.textContent,
                children: [
                  r && t.jsx("p", { className: e.title, children: r }),
                  n &&
                    t.jsx("p", {
                      ref: c,
                      onTransitionEnd: (w) => {
                        w.propertyName === "max-height" && !i && x(!0);
                      },
                      className: h(e.message, m, _, g && e.messageClamped),
                      children: n,
                    }),
                  m,
                  j &&
                    t.jsx("div", {
                      className: e.actionWrapper,
                      children: t.jsx("span", { className: e.actionButton, onClick: () => l(!0), children: N }),
                    }),
                ],
              }),
            ],
          }),
          t.jsx("div", { className: e.closeButton, onClick: () => l(!1) }),
        ],
      });
    }, [s, l, i, u])();
  };
export { te as default };
