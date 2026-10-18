import { I as D } from "./configs-4OMm7zpv.js";
import {
  u as j,
  r as J,
  b6 as tt,
  m as p,
  aZ as T,
  f as w,
  R as f,
  b7 as et,
  b8 as ot,
  ac as nt,
  b9 as at,
} from "./tailwind-DQtP6n5j.js";
import { N as it, u as rt, a as ct, A as st } from "./context-Ban6dx9f.js";
import { c as I, C as lt, a as W, d as dt, e as ft, f as ut, g as pt, h as gt, j as mt } from "./index-CzrgshKH.js";
import { g as bt, m as ht, b as vt } from "./index-WCnLFWUe.js";
const $t = (t) => {
    const { componentCls: e, notificationMarginEdge: o, animationMaxHeight: n } = t,
      a = `${e}-notice`,
      i = new I("antNotificationFadeIn", {
        "0%": { transform: "translate3d(100%, 0, 0)", opacity: 0 },
        "100%": { transform: "translate3d(0, 0, 0)", opacity: 1 },
      }),
      s = new I("antNotificationTopFadeIn", { "0%": { top: -n, opacity: 0 }, "100%": { top: 0, opacity: 1 } }),
      r = new I("antNotificationBottomFadeIn", {
        "0%": { bottom: t.calc(n).mul(-1).equal(), opacity: 0 },
        "100%": { bottom: 0, opacity: 1 },
      }),
      c = new I("antNotificationLeftFadeIn", {
        "0%": { transform: "translate3d(-100%, 0, 0)", opacity: 0 },
        "100%": { transform: "translate3d(0, 0, 0)", opacity: 1 },
      });
    return {
      [e]: {
        [`&${e}-top, &${e}-bottom`]: { marginInline: 0, [a]: { marginInline: "auto auto" } },
        [`&${e}-top`]: {
          [`${e}-fade-enter${e}-fade-enter-active, ${e}-fade-appear${e}-fade-appear-active`]: { animationName: s },
        },
        [`&${e}-bottom`]: {
          [`${e}-fade-enter${e}-fade-enter-active, ${e}-fade-appear${e}-fade-appear-active`]: { animationName: r },
        },
        [`&${e}-topRight, &${e}-bottomRight`]: {
          [`${e}-fade-enter${e}-fade-enter-active, ${e}-fade-appear${e}-fade-appear-active`]: { animationName: i },
        },
        [`&${e}-topLeft, &${e}-bottomLeft`]: {
          marginRight: { value: 0, _skip_check_: !0 },
          marginLeft: { value: o, _skip_check_: !0 },
          [a]: { marginInlineEnd: "auto", marginInlineStart: 0 },
          [`${e}-fade-enter${e}-fade-enter-active, ${e}-fade-appear${e}-fade-appear-active`]: { animationName: c },
        },
      },
    };
  },
  yt = ["top", "topLeft", "topRight", "bottom", "bottomLeft", "bottomRight"],
  Ct = { topLeft: "left", topRight: "right", bottomLeft: "left", bottomRight: "right", top: "left", bottom: "left" },
  St = (t, e) => {
    const { componentCls: o } = t;
    return {
      [`${o}-${e}`]: {
        [`&${o}-stack > ${o}-notice-wrapper`]: {
          [e.startsWith("top") ? "top" : "bottom"]: 0,
          [Ct[e]]: { value: 0, _skip_check_: !0 },
        },
      },
    };
  },
  Ot = (t) => {
    const e = {};
    for (let o = 1; o < t.notificationStackLayer; o++)
      e[`&:nth-last-child(${o + 1})`] = {
        overflow: "hidden",
        [`& > ${t.componentCls}-notice`]: { opacity: 0, transition: `opacity ${t.motionDurationMid}` },
      };
    return Object.assign(
      {
        [`&:not(:nth-last-child(-n+${t.notificationStackLayer}))`]: {
          opacity: 0,
          overflow: "hidden",
          color: "transparent",
          pointerEvents: "none",
        },
      },
      e,
    );
  },
  Nt = (t) => {
    const e = {};
    for (let o = 1; o < t.notificationStackLayer; o++)
      e[`&:nth-last-child(${o + 1})`] = {
        background: t.colorBgBlur,
        backdropFilter: "blur(10px)",
        "-webkit-backdrop-filter": "blur(10px)",
      };
    return Object.assign({}, e);
  },
  wt = (t) => {
    const { componentCls: e } = t;
    return Object.assign(
      {
        [`${e}-stack`]: {
          [`& > ${e}-notice-wrapper`]: Object.assign(
            {
              transition: `transform ${t.motionDurationSlow}, backdrop-filter 0s`,
              willChange: "transform, opacity",
              position: "absolute",
            },
            Ot(t),
          ),
        },
        [`${e}-stack:not(${e}-stack-expanded)`]: { [`& > ${e}-notice-wrapper`]: Object.assign({}, Nt(t)) },
        [`${e}-stack${e}-stack-expanded`]: {
          [`& > ${e}-notice-wrapper`]: {
            "&:not(:nth-last-child(-n + 1))": {
              opacity: 1,
              overflow: "unset",
              color: "inherit",
              pointerEvents: "auto",
              [`& > ${t.componentCls}-notice`]: { opacity: 1 },
            },
            "&:after": {
              content: '""',
              position: "absolute",
              height: t.margin,
              width: "100%",
              insetInline: 0,
              bottom: t.calc(t.margin).mul(-1).equal(),
              background: "transparent",
              pointerEvents: "auto",
            },
          },
        },
      },
      yt.map((o) => St(t, o)).reduce((o, n) => Object.assign(Object.assign({}, o), n), {}),
    );
  },
  q = (t) => {
    const {
        iconCls: e,
        componentCls: o,
        boxShadow: n,
        fontSizeLG: a,
        notificationMarginBottom: i,
        borderRadiusLG: s,
        colorSuccess: r,
        colorInfo: c,
        colorWarning: l,
        colorError: b,
        colorTextHeading: u,
        notificationBg: $,
        notificationPadding: O,
        notificationMarginEdge: y,
        notificationProgressBg: g,
        notificationProgressHeight: v,
        fontSize: C,
        lineHeight: m,
        width: N,
        notificationIconSize: S,
        colorText: x,
      } = t,
      d = `${o}-notice`;
    return {
      position: "relative",
      marginBottom: i,
      marginInlineStart: "auto",
      background: $,
      borderRadius: s,
      boxShadow: n,
      [d]: {
        padding: O,
        width: N,
        maxWidth: `calc(100vw - ${j(t.calc(y).mul(2).equal())})`,
        overflow: "hidden",
        lineHeight: m,
        wordWrap: "break-word",
      },
      [`${d}-message`]: { color: u, fontSize: a, lineHeight: t.lineHeightLG },
      [`${d}-description`]: { fontSize: C, color: x, marginTop: t.marginXS },
      [`${d}-closable ${d}-message`]: { paddingInlineEnd: t.paddingLG },
      [`${d}-with-icon ${d}-message`]: { marginInlineStart: t.calc(t.marginSM).add(S).equal(), fontSize: a },
      [`${d}-with-icon ${d}-description`]: { marginInlineStart: t.calc(t.marginSM).add(S).equal(), fontSize: C },
      [`${d}-icon`]: {
        position: "absolute",
        fontSize: S,
        lineHeight: 1,
        [`&-success${e}`]: { color: r },
        [`&-info${e}`]: { color: c },
        [`&-warning${e}`]: { color: l },
        [`&-error${e}`]: { color: b },
      },
      [`${d}-close`]: Object.assign(
        {
          position: "absolute",
          top: t.notificationPaddingVertical,
          insetInlineEnd: t.notificationPaddingHorizontal,
          color: t.colorIcon,
          outline: "none",
          width: t.notificationCloseButtonSize,
          height: t.notificationCloseButtonSize,
          borderRadius: t.borderRadiusSM,
          transition: `background-color ${t.motionDurationMid}, color ${t.motionDurationMid}`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "none",
          border: "none",
          "&:hover": { color: t.colorIconHover, backgroundColor: t.colorBgTextHover },
          "&:active": { backgroundColor: t.colorBgTextActive },
        },
        tt(t),
      ),
      [`${d}-progress`]: {
        position: "absolute",
        display: "block",
        appearance: "none",
        inlineSize: `calc(100% - ${j(s)} * 2)`,
        left: { _skip_check_: !0, value: s },
        right: { _skip_check_: !0, value: s },
        bottom: 0,
        blockSize: v,
        border: 0,
        "&, &::-webkit-progress-bar": { borderRadius: s, backgroundColor: "rgba(0, 0, 0, 0.04)" },
        "&::-moz-progress-bar": { background: g },
        "&::-webkit-progress-value": { borderRadius: s, background: g },
      },
      [`${d}-actions`]: { float: "right", marginTop: t.marginSM },
    };
  },
  xt = (t) => {
    const {
        componentCls: e,
        notificationMarginBottom: o,
        notificationMarginEdge: n,
        motionDurationMid: a,
        motionEaseInOut: i,
      } = t,
      s = `${e}-notice`,
      r = new I("antNotificationFadeOut", {
        "0%": { maxHeight: t.animationMaxHeight, marginBottom: o },
        "100%": { maxHeight: 0, marginBottom: 0, paddingTop: 0, paddingBottom: 0, opacity: 0 },
      });
    return [
      {
        [e]: Object.assign(Object.assign({}, J(t)), {
          position: "fixed",
          zIndex: t.zIndexPopup,
          marginRight: { value: n, _skip_check_: !0 },
          [`${e}-hook-holder`]: { position: "relative" },
          [`${e}-fade-appear-prepare`]: { opacity: "0 !important" },
          [`${e}-fade-enter, ${e}-fade-appear`]: {
            animationDuration: t.motionDurationMid,
            animationTimingFunction: i,
            animationFillMode: "both",
            opacity: 0,
            animationPlayState: "paused",
          },
          [`${e}-fade-leave`]: {
            animationTimingFunction: i,
            animationFillMode: "both",
            animationDuration: a,
            animationPlayState: "paused",
          },
          [`${e}-fade-enter${e}-fade-enter-active, ${e}-fade-appear${e}-fade-appear-active`]: {
            animationPlayState: "running",
          },
          [`${e}-fade-leave${e}-fade-leave-active`]: { animationName: r, animationPlayState: "running" },
          "&-rtl": { direction: "rtl", [`${s}-actions`]: { float: "left" } },
        }),
      },
      { [e]: { [`${s}-wrapper`]: Object.assign({}, q(t)) } },
    ];
  },
  V = (t) => ({ zIndexPopup: t.zIndexPopupBase + lt + 50, width: 384 }),
  U = (t) => {
    const e = t.paddingMD,
      o = t.paddingLG;
    return ht(t, {
      notificationBg: t.colorBgElevated,
      notificationPaddingVertical: e,
      notificationPaddingHorizontal: o,
      notificationIconSize: t.calc(t.fontSizeLG).mul(t.lineHeightLG).equal(),
      notificationCloseButtonSize: t.calc(t.controlHeightLG).mul(0.55).equal(),
      notificationMarginBottom: t.margin,
      notificationPadding: `${j(t.paddingMD)} ${j(t.paddingContentHorizontalLG)}`,
      notificationMarginEdge: t.marginLG,
      animationMaxHeight: 150,
      notificationStackLayer: 3,
      notificationProgressHeight: 2,
      notificationProgressBg: `linear-gradient(90deg, ${t.colorPrimaryBorderHover}, ${t.colorPrimary})`,
    });
  },
  X = bt(
    "Notification",
    (t) => {
      const e = U(t);
      return [xt(e), $t(e), wt(e)];
    },
    V,
  ),
  Pt = vt(
    ["Notification", "PurePanel"],
    (t) => {
      const e = `${t.componentCls}-notice`,
        o = U(t);
      return {
        [`${e}-pure-panel`]: Object.assign(Object.assign({}, q(o)), {
          width: o.width,
          maxWidth: `calc(100vw - ${j(t.calc(o.notificationMarginEdge).mul(2).equal())})`,
          margin: 0,
        }),
      };
    },
    V,
  );
var It = function (t, e) {
  var o = {};
  for (var n in t) Object.prototype.hasOwnProperty.call(t, n) && e.indexOf(n) < 0 && (o[n] = t[n]);
  if (t != null && typeof Object.getOwnPropertySymbols == "function")
    for (var a = 0, n = Object.getOwnPropertySymbols(t); a < n.length; a++)
      e.indexOf(n[a]) < 0 && Object.prototype.propertyIsEnumerable.call(t, n[a]) && (o[n[a]] = t[n[a]]);
  return o;
};
function B(t, e) {
  return e === null || e === !1 ? null : e || p.createElement(dt, { className: `${t}-close-icon` });
}
const Et = { success: gt, info: pt, error: ut, warning: ft },
  K = (t) => {
    const { prefixCls: e, icon: o, type: n, message: a, description: i, actions: s, role: r = "alert" } = t;
    let c = null;
    return (
      o
        ? (c = p.createElement("span", { className: `${e}-icon` }, o))
        : n && (c = p.createElement(Et[n] || null, { className: w(`${e}-icon`, `${e}-icon-${n}`) })),
      p.createElement(
        "div",
        { className: w({ [`${e}-with-icon`]: c }), role: r },
        c,
        p.createElement("div", { className: `${e}-message` }, a),
        i && p.createElement("div", { className: `${e}-description` }, i),
        s && p.createElement("div", { className: `${e}-actions` }, s),
      )
    );
  },
  jt = (t) => {
    const {
        prefixCls: e,
        className: o,
        icon: n,
        type: a,
        message: i,
        description: s,
        btn: r,
        actions: c,
        closable: l = !0,
        closeIcon: b,
        className: u,
      } = t,
      $ = It(t, [
        "prefixCls",
        "className",
        "icon",
        "type",
        "message",
        "description",
        "btn",
        "actions",
        "closable",
        "closeIcon",
        "className",
      ]),
      { getPrefixCls: O } = p.useContext(T),
      y = c ?? r,
      g = e || O("notification"),
      v = `${g}-notice`,
      C = W(g),
      [m, N, S] = X(g, C);
    return m(
      p.createElement(
        "div",
        { className: w(`${v}-pure-panel`, N, o, S, C) },
        p.createElement(Pt, { prefixCls: g }),
        p.createElement(
          it,
          Object.assign({}, $, {
            prefixCls: g,
            eventKey: "pure",
            duration: null,
            closable: l,
            className: w({ notificationClassName: u }),
            closeIcon: B(g, b),
            content: p.createElement(K, { prefixCls: v, icon: n, type: a, message: i, description: s, actions: y }),
          }),
        ),
      ),
    );
  };
function Rt(t, e, o) {
  let n;
  switch (t) {
    case "top":
      n = { left: "50%", transform: "translateX(-50%)", right: "auto", top: e, bottom: "auto" };
      break;
    case "topLeft":
      n = { left: 0, top: e, bottom: "auto" };
      break;
    case "topRight":
      n = { right: 0, top: e, bottom: "auto" };
      break;
    case "bottom":
      n = { left: "50%", transform: "translateX(-50%)", right: "auto", top: "auto", bottom: o };
      break;
    case "bottomLeft":
      n = { left: 0, top: "auto", bottom: o };
      break;
    default:
      n = { right: 0, top: "auto", bottom: o };
      break;
  }
  return n;
}
function _t(t) {
  return { motionName: `${t}-fade` };
}
function Mt(t, e, o) {
  return typeof t < "u" ? t : typeof e?.closeIcon < "u" ? e.closeIcon : o?.closeIcon;
}
var Lt = function (t, e) {
  var o = {};
  for (var n in t) Object.prototype.hasOwnProperty.call(t, n) && e.indexOf(n) < 0 && (o[n] = t[n]);
  if (t != null && typeof Object.getOwnPropertySymbols == "function")
    for (var a = 0, n = Object.getOwnPropertySymbols(t); a < n.length; a++)
      e.indexOf(n[a]) < 0 && Object.prototype.propertyIsEnumerable.call(t, n[a]) && (o[n[a]] = t[n[a]]);
  return o;
};
const k = 24,
  Ht = 4.5,
  Ft = "topRight",
  Tt = ({ children: t, prefixCls: e }) => {
    const o = W(e),
      [n, a, i] = X(e, o);
    return n(f.createElement(ct, { classNames: { list: w(a, i, o) } }, t));
  },
  Bt = (t, { prefixCls: e, key: o }) => f.createElement(Tt, { prefixCls: e, key: o }, t),
  zt = f.forwardRef((t, e) => {
    const {
        top: o,
        bottom: n,
        prefixCls: a,
        getContainer: i,
        maxCount: s,
        rtl: r,
        onAllRemoved: c,
        stack: l,
        duration: b,
        pauseOnHover: u = !0,
        showProgress: $,
      } = t,
      { getPrefixCls: O, getPopupContainer: y, notification: g, direction: v } = p.useContext(T),
      [, C] = ot(),
      m = a || O("notification"),
      N = (H) => Rt(H, o ?? k, n ?? k),
      S = () => w({ [`${m}-rtl`]: r ?? v === "rtl" }),
      x = () => _t(m),
      [d, P] = rt({
        prefixCls: m,
        style: N,
        className: S,
        motion: x,
        closable: !0,
        closeIcon: B(m),
        duration: b ?? Ht,
        getContainer: () => i?.() || y?.() || document.body,
        maxCount: s,
        pauseOnHover: u,
        showProgress: $,
        onAllRemoved: c,
        renderNotifications: Bt,
        stack: l === !1 ? !1 : { threshold: typeof l == "object" ? l?.threshold : void 0, offset: 8, gap: C.margin },
      });
    return (f.useImperativeHandle(e, () => Object.assign(Object.assign({}, d), { prefixCls: m, notification: g })), P);
  });
function Q(t) {
  const e = f.useRef(null);
  return (
    et(),
    [
      f.useMemo(() => {
        const n = (r) => {
            var c;
            if (!e.current) return;
            const { open: l, prefixCls: b, notification: u } = e.current,
              $ = `${b}-notice`,
              {
                message: O,
                description: y,
                icon: g,
                type: v,
                btn: C,
                actions: m,
                className: N,
                style: S,
                role: x = "alert",
                closeIcon: d,
                closable: P,
              } = r,
              H = Lt(r, [
                "message",
                "description",
                "icon",
                "type",
                "btn",
                "actions",
                "className",
                "style",
                "role",
                "closeIcon",
                "closable",
              ]),
              Z = m ?? C,
              G = B($, Mt(d, t, u));
            return l(
              Object.assign(Object.assign({ placement: (c = t?.placement) !== null && c !== void 0 ? c : Ft }, H), {
                content: f.createElement(K, {
                  prefixCls: $,
                  icon: g,
                  type: v,
                  message: O,
                  description: y,
                  actions: Z,
                  role: x,
                }),
                className: w(v && `${$}-${v}`, N, u?.className),
                style: Object.assign(Object.assign({}, u?.style), S),
                closeIcon: G,
                closable: P ?? !!G,
              }),
            );
          },
          i = {
            open: n,
            destroy: (r) => {
              var c, l;
              r !== void 0
                ? (c = e.current) === null || c === void 0 || c.close(r)
                : (l = e.current) === null || l === void 0 || l.destroy();
            },
          };
        return (
          ["success", "info", "warning", "error"].forEach((r) => {
            i[r] = (c) => n(Object.assign(Object.assign({}, c), { type: r }));
          }),
          i
        );
      }, []),
      f.createElement(zt, Object.assign({ key: "notification-holder" }, t, { ref: e })),
    ]
  );
}
function Gt(t) {
  return Q(t);
}
let h = null,
  _ = (t) => t(),
  L = [],
  R = {};
function A() {
  const { getContainer: t, rtl: e, maxCount: o, top: n, bottom: a, showProgress: i, pauseOnHover: s } = R,
    r = t?.() || document.body;
  return { getContainer: () => r, rtl: e, maxCount: o, top: n, bottom: a, showProgress: i, pauseOnHover: s };
}
const kt = f.forwardRef((t, e) => {
    const { notificationConfig: o, sync: n } = t,
      { getPrefixCls: a } = p.useContext(T),
      i = R.prefixCls || a("notification"),
      s = p.useContext(st),
      [r, c] = Q(Object.assign(Object.assign(Object.assign({}, o), { prefixCls: i }), s.notification));
    return (
      f.useEffect(n, []),
      f.useImperativeHandle(e, () => {
        const l = Object.assign({}, r);
        return (
          Object.keys(l).forEach((b) => {
            l[b] = (...u) => (n(), r[b].apply(r, u));
          }),
          { instance: l, sync: n }
        );
      }),
      c
    );
  }),
  At = f.forwardRef((t, e) => {
    const [o, n] = f.useState(A),
      a = () => {
        n(A);
      };
    f.useEffect(a, []);
    const i = at(),
      s = i.getRootPrefixCls(),
      r = i.getIconPrefixCls(),
      c = i.getTheme(),
      l = f.createElement(kt, { ref: e, sync: a, notificationConfig: o });
    return f.createElement(nt, { prefixCls: s, iconPrefixCls: r, theme: c }, i.holderRender ? i.holderRender(l) : l);
  }),
  z = () => {
    if (!h) {
      const t = document.createDocumentFragment(),
        e = { fragment: t };
      ((h = e),
        _(() => {
          mt()(
            f.createElement(At, {
              ref: (n) => {
                const { instance: a, sync: i } = n || {};
                Promise.resolve().then(() => {
                  !e.instance && a && ((e.instance = a), (e.sync = i), z());
                });
              },
            }),
            t,
          );
        }));
      return;
    }
    h.instance &&
      (L.forEach((t) => {
        switch (t.type) {
          case "open": {
            _(() => {
              h.instance.open(Object.assign(Object.assign({}, R), t.config));
            });
            break;
          }
          case "destroy":
            _(() => {
              var e;
              (e = h?.instance) === null || e === void 0 || e.destroy(t.key);
            });
            break;
        }
      }),
      (L = []));
  };
function Dt(t) {
  ((R = Object.assign(Object.assign({}, R), t)),
    _(() => {
      var e;
      (e = h?.sync) === null || e === void 0 || e.call(h);
    }));
}
function Y(t) {
  (L.push({ type: "open", config: t }), z());
}
const Wt = (t) => {
    (L.push({ type: "destroy", key: t }), z());
  },
  qt = ["success", "info", "warning", "error"],
  Vt = { open: Y, destroy: Wt, config: Dt, useNotification: Gt, _InternalPanelDoNotUseOrYouWillBeFired: jt },
  M = Vt;
qt.forEach((t) => {
  M[t] = (e) => Y(Object.assign(Object.assign({}, e), { type: t }));
});
var E = ((t) => (
  (t.OperationSuccess = "operation-success"),
  (t.OperationFailed = "operation-failed"),
  (t.CustomNotification = "custom-notification"),
  t
))(E || {});
const F = {
    placement: "bottomRight",
    duration: 5,
    className: "c-antd-notification",
    style: { width: 296, height: 64, right: 0 },
  },
  Zt = (t) => {
    const e = (o) => {
      switch (o.event) {
        case E.OperationSuccess:
          M.success({ message: o.data?.message ?? "成功", ...F, ...o.data });
          break;
        case E.OperationFailed:
          M.error({ message: o.data?.message ?? "失败", ...F, ...o.data });
          break;
        case E.CustomNotification:
          if (o.data) {
            const { message: n, type: a = "info", ...i } = o.data;
            M[a]({ message: n, ...F, ...i });
          }
          break;
      }
    };
    return window.infras.eventBus.subscribe(D.Tips, e);
  },
  Jt = (t) => {
    window.infras.eventBus.publish({ group: D.Tips, event: E.OperationSuccess, data: t });
  };
export { Jt as o, Zt as t };
