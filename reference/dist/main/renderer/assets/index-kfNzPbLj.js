import {
  y as Qt,
  bb as Wi,
  r as kt,
  m as i,
  aZ as At,
  f as F,
  n as _r,
  bd as Ss,
  be as Cs,
  bf as ws,
  u as z,
  bg as Er,
  b1 as Gi,
  b0 as bo,
  F as rn,
  ba as Vi,
  s as Dt,
  b6 as yo,
  b7 as Lr,
  b8 as Kr,
  j as Rt,
  _ as ae,
  w as Xt,
  t as Le,
  k as wt,
  c as Se,
  b as Ao,
  d as Fo,
  e as K,
  o as ke,
  q as Kt,
  bh as ro,
  x as $s,
  D as Ns,
  ac as Ui,
  R as oe,
  bi as Es,
  p as Is,
  v as rr,
  bj as $a,
  bk as qi,
  bl as Ho,
  bm as Na,
  bn as Wo,
  b3 as ks,
  a as Rs,
  a_ as js,
  a$ as Me,
  bo as Os,
  b5 as Ts,
  a4 as Ir,
  z as m,
  N as mt,
  I as Ms,
  O as Ps,
  an as Ds,
  C as Xi,
  J as Bs,
  E as _s,
} from "./tailwind-DQtP6n5j.js";
import {
  l as Go,
  P as Ls,
  c as ln,
  C as xo,
  m as Ks,
  n as zs,
  d as As,
  B as Pn,
  e as Fs,
  o as Qi,
  q as zr,
  M as Vo,
  j as Uo,
  W as Hs,
} from "./index-BbZvsS9U.js";
import { R as So, M as _n, a as Ea } from "./index-B4hdJJoS.js";
import { s as Ws, e as Gs, c as Vs, l as Us } from "./window-BSEMtA91.js";
import { I as or } from "./index-ia6WZ_dL.js";
import { g as Jt, m as zt, t as qo, u as Ar, a as Yi, S as Xe, b as qs } from "./index-WCnLFWUe.js";
import {
  e as Ji,
  f as Zi,
  h as el,
  P as Xs,
  T as Sn,
  j as Ia,
  k as Qs,
  a as ka,
  l as tl,
  g as Ys,
  S as Js,
  L as nl,
  R as Zs,
  E as Ra,
  D as ec,
} from "./index-CpGumliM.js";
import {
  u as ar,
  l as tc,
  K as lt,
  o as Ln,
  k as rl,
  a as Fr,
  i as ol,
  z as nc,
  I as $t,
  p as ir,
  c as Xo,
  m as rc,
  n as ja,
  q as Oa,
  R as al,
  B as lr,
} from "./index-CzrgshKH.js";
import { I as bn } from "./index-D3KfuIHC.js";
import { ap as oc, aq as Ta, a2 as ac, l as ic, e as Ma, a as Pa, u as lc, C as sc } from "./mitt-Jadc1If9.js";
import { I as sr, D as cc, G as il } from "./configs-4OMm7zpv.js";
import { g as ll, a as kr, u as dc, b as uc, C as yn } from "./index-CvhCrDcB.js";
import { M as ht } from "./index-DXo20xKw.js";
import {
  B as fc,
  t as mc,
  a as sl,
  i as cl,
  e as Qo,
  f as pc,
  h as gc,
  j as hc,
  k as vc,
  l as bc,
  m as yc,
  n as xc,
  o as Sc,
  p as Cc,
  q as wc,
  s as $c,
  I as Nc,
} from "./Input-B9KWeLR4.js";
import { a as Rr, s as Ec, b as Ic, c as kc, d as Rc, e as jc, R as Yo } from "./index-7zMq70QV.js";
import { u as Oc } from "./useVariants-BQ3E5JMd.js";
import { R as Co, a as Da } from "./addEventListener-DFlBRjSI.js";
import { D as Tc, M as Mc, u as Pc, S as Dc, E as Bc, R as dl, a as _c, b as Lc } from "./index-Dr7TFaGR.js";
import { d as ul, e as Pt, R as Qe, C as Ee, u as Kc, c as zc, S as sn, a as fl, b as On } from "./index-C7Z26VPw.js";
import { M as pr, a as Ac, b as Fc } from "./dnf-game-assist-DeIVt-Rn.js";
import { C as Tt, h as Hc, S as kn, u as Wc, c as Gc } from "./sub-account-BCSATaWo.js";
import { l as Vc } from "./icon-light-loading-CcTsF_3N.js";
import { l as wo } from "./lodash-CCyj-dLb.js";
import { y as Uc } from "./service-cQURVrXX.js";
import { H as qc, g as Xc } from "./wechat-CRyBKYKn.js";
import { W as Qc } from "./index-CizlcRe1.js";
import { s as Ba } from "./event-DdbNMbUw.js";
function $o(e) {
  return e != null && e === e.window;
}
const Yc = (e) => {
  var t, r;
  if (typeof window > "u") return 0;
  let n = 0;
  return (
    $o(e)
      ? (n = e.pageYOffset)
      : e instanceof Document
        ? (n = e.documentElement.scrollTop)
        : (e instanceof HTMLElement || e) && (n = e.scrollTop),
    e &&
      !$o(e) &&
      typeof n != "number" &&
      (n =
        (r = ((t = e.ownerDocument) !== null && t !== void 0 ? t : e).documentElement) === null || r === void 0
          ? void 0
          : r.scrollTop),
    n
  );
};
function Jc(e, t, r, n) {
  const o = r - t;
  return ((e /= n / 2), e < 1 ? (o / 2) * e * e * e + t : (o / 2) * ((e -= 2) * e * e + 2) + t);
}
function Zc(e, t = {}) {
  const { getContainer: r = () => window, callback: n, duration: o = 450 } = t,
    a = r(),
    s = Yc(a),
    l = Date.now(),
    c = () => {
      const f = Date.now() - l,
        u = Jc(f > o ? o : f, s, e, o);
      ($o(a)
        ? a.scrollTo(window.pageXOffset, u)
        : a instanceof Document || a.constructor.name === "HTMLDocument"
          ? (a.documentElement.scrollTop = u)
          : (a.scrollTop = u),
        f < o ? Qt(c) : typeof n == "function" && n());
    };
  Qt(c);
}
var ml = function (t) {
    if (Wi() && window.document.documentElement) {
      var r = Array.isArray(t) ? t : [t],
        n = window.document.documentElement;
      return r.some(function (o) {
        return o in n.style;
      });
    }
    return !1;
  },
  ed = function (t, r) {
    if (!ml(t)) return !1;
    var n = document.createElement("div"),
      o = n.style[t];
    return ((n.style[t] = r), n.style[t] !== o);
  };
function td(e, t) {
  return !Array.isArray(e) && t !== void 0 ? ed(e, t) : ml(e);
}
const jr = (e) => (e ? (typeof e == "function" ? e() : e) : null),
  nd = (e) => {
    const {
      componentCls: t,
      popoverColor: r,
      titleMinWidth: n,
      fontWeightStrong: o,
      innerPadding: a,
      boxShadowSecondary: s,
      colorTextHeading: l,
      borderRadiusLG: c,
      zIndexPopup: d,
      titleMarginBottom: f,
      colorBgElevated: u,
      popoverBg: g,
      titleBorderBottom: h,
      innerContentPadding: p,
      titlePadding: b,
    } = e;
    return [
      {
        [t]: Object.assign(Object.assign({}, kt(e)), {
          position: "absolute",
          top: 0,
          left: { _skip_check_: !0, value: 0 },
          zIndex: d,
          fontWeight: "normal",
          whiteSpace: "normal",
          textAlign: "start",
          cursor: "auto",
          userSelect: "text",
          "--valid-offset-x": "var(--arrow-offset-horizontal, var(--arrow-x))",
          transformOrigin: ["var(--valid-offset-x, 50%)", "var(--arrow-y, 50%)"].join(" "),
          "--antd-arrow-background-color": u,
          width: "max-content",
          maxWidth: "100vw",
          "&-rtl": { direction: "rtl" },
          "&-hidden": { display: "none" },
          [`${t}-content`]: { position: "relative" },
          [`${t}-inner`]: {
            backgroundColor: g,
            backgroundClip: "padding-box",
            borderRadius: c,
            boxShadow: s,
            padding: a,
          },
          [`${t}-title`]: { minWidth: n, marginBottom: f, color: l, fontWeight: o, borderBottom: h, padding: b },
          [`${t}-inner-content`]: { color: r, padding: p },
        }),
      },
      Ji(e, "var(--antd-arrow-background-color)"),
      {
        [`${t}-pure`]: {
          position: "relative",
          maxWidth: "none",
          margin: e.sizePopupArrow,
          display: "inline-block",
          [`${t}-content`]: { display: "inline-block" },
        },
      },
    ];
  },
  rd = (e) => {
    const { componentCls: t } = e;
    return {
      [t]: Ls.map((r) => {
        const n = e[`${r}6`];
        return {
          [`&${t}-${r}`]: {
            "--antd-arrow-background-color": n,
            [`${t}-inner`]: { backgroundColor: n },
            [`${t}-arrow`]: { background: "transparent" },
          },
        };
      }),
    };
  },
  od = (e) => {
    const {
        lineWidth: t,
        controlHeight: r,
        fontHeight: n,
        padding: o,
        wireframe: a,
        zIndexPopupBase: s,
        borderRadiusLG: l,
        marginXS: c,
        lineType: d,
        colorSplit: f,
        paddingSM: u,
      } = e,
      g = r - n,
      h = g / 2,
      p = g / 2 - t,
      b = o;
    return Object.assign(
      Object.assign(
        Object.assign({ titleMinWidth: 177, zIndexPopup: s + 30 }, Zi(e)),
        el({ contentRadius: l, limitVerticalRadius: !0 }),
      ),
      {
        innerPadding: a ? 0 : 12,
        titleMarginBottom: a ? 0 : c,
        titlePadding: a ? `${h}px ${b}px ${p}px` : 0,
        titleBorderBottom: a ? `${t}px ${d} ${f}` : "none",
        innerContentPadding: a ? `${u}px ${b}px` : 0,
      },
    );
  },
  pl = Jt(
    "Popover",
    (e) => {
      const { colorBgElevated: t, colorText: r } = e,
        n = zt(e, { popoverBg: t, popoverColor: r });
      return [nd(n), rd(n), Go(n, "zoom-big")];
    },
    od,
    {
      resetStyle: !1,
      deprecatedTokens: [
        ["width", "titleMinWidth"],
        ["minWidth", "titleMinWidth"],
      ],
    },
  );
var ad = function (e, t) {
  var r = {};
  for (var n in e) Object.prototype.hasOwnProperty.call(e, n) && t.indexOf(n) < 0 && (r[n] = e[n]);
  if (e != null && typeof Object.getOwnPropertySymbols == "function")
    for (var o = 0, n = Object.getOwnPropertySymbols(e); o < n.length; o++)
      t.indexOf(n[o]) < 0 && Object.prototype.propertyIsEnumerable.call(e, n[o]) && (r[n[o]] = e[n[o]]);
  return r;
};
const gl = ({ title: e, content: t, prefixCls: r }) =>
    !e && !t
      ? null
      : i.createElement(
          i.Fragment,
          null,
          e && i.createElement("div", { className: `${r}-title` }, e),
          t && i.createElement("div", { className: `${r}-inner-content` }, t),
        ),
  id = (e) => {
    const {
        hashId: t,
        prefixCls: r,
        className: n,
        style: o,
        placement: a = "top",
        title: s,
        content: l,
        children: c,
      } = e,
      d = jr(s),
      f = jr(l),
      u = F(t, r, `${r}-pure`, `${r}-placement-${a}`, n);
    return i.createElement(
      "div",
      { className: u, style: o },
      i.createElement("div", { className: `${r}-arrow` }),
      i.createElement(
        Xs,
        Object.assign({}, e, { className: t, prefixCls: r }),
        c || i.createElement(gl, { prefixCls: r, title: d, content: f }),
      ),
    );
  },
  ld = (e) => {
    const { prefixCls: t, className: r } = e,
      n = ad(e, ["prefixCls", "className"]),
      { getPrefixCls: o } = i.useContext(At),
      a = o("popover", t),
      [s, l, c] = pl(a);
    return s(i.createElement(id, Object.assign({}, n, { prefixCls: a, hashId: l, className: F(r, c) })));
  };
var sd = function (e, t) {
  var r = {};
  for (var n in e) Object.prototype.hasOwnProperty.call(e, n) && t.indexOf(n) < 0 && (r[n] = e[n]);
  if (e != null && typeof Object.getOwnPropertySymbols == "function")
    for (var o = 0, n = Object.getOwnPropertySymbols(e); o < n.length; o++)
      t.indexOf(n[o]) < 0 && Object.prototype.propertyIsEnumerable.call(e, n[o]) && (r[n[o]] = e[n[o]]);
  return r;
};
const cd = i.forwardRef((e, t) => {
    var r, n;
    const {
        prefixCls: o,
        title: a,
        content: s,
        overlayClassName: l,
        placement: c = "top",
        trigger: d = "hover",
        children: f,
        mouseEnterDelay: u = 0.1,
        mouseLeaveDelay: g = 0.1,
        onOpenChange: h,
        overlayStyle: p = {},
        styles: b,
        classNames: v,
      } = e,
      y = sd(e, [
        "prefixCls",
        "title",
        "content",
        "overlayClassName",
        "placement",
        "trigger",
        "children",
        "mouseEnterDelay",
        "mouseLeaveDelay",
        "onOpenChange",
        "overlayStyle",
        "styles",
        "classNames",
      ]),
      { getPrefixCls: w, className: E, style: $, classNames: N, styles: M } = _r("popover"),
      R = w("popover", o),
      [O, S, C] = pl(R),
      x = w(),
      k = F(l, S, C, E, N.root, v?.root),
      T = F(N.body, v?.body),
      [I, D] = ar(!1, {
        value: (r = e.open) !== null && r !== void 0 ? r : e.visible,
        defaultValue: (n = e.defaultOpen) !== null && n !== void 0 ? n : e.defaultVisible,
      }),
      j = (L, W) => {
        (D(L, !0), h?.(L, W));
      },
      P = (L) => {
        L.keyCode === lt.ESC && j(!1, L);
      },
      _ = (L) => {
        j(L);
      },
      B = jr(a),
      G = jr(s);
    return O(
      i.createElement(
        Sn,
        Object.assign({ placement: c, trigger: d, mouseEnterDelay: u, mouseLeaveDelay: g }, y, {
          prefixCls: R,
          classNames: { root: k, body: T },
          styles: {
            root: Object.assign(Object.assign(Object.assign(Object.assign({}, M.root), $), p), b?.root),
            body: Object.assign(Object.assign({}, M.body), b?.body),
          },
          ref: t,
          open: I,
          onOpenChange: _,
          overlay: B || G ? i.createElement(gl, { prefixCls: R, title: B, content: G }) : null,
          transitionName: tc(x, "zoom-big", y.transitionName),
          "data-popover-inject": !0,
        }),
        ln(f, {
          onKeyDown: (L) => {
            var W, A;
            (i.isValidElement(f) &&
              ((A = f == null ? void 0 : (W = f.props).onKeyDown) === null || A === void 0 || A.call(W, L)),
              P(L));
          },
        }),
      ),
    );
  }),
  hl = cd;
hl._InternalPanelDoNotUseOrYouWillBeFired = ld;
const dd = (e) => (typeof e != "object" && typeof e != "function") || e === null,
  vl = i.createContext({}),
  Or = i.createContext({ prefixCls: "", firstLevel: !0, inlineCollapsed: !1 });
var ud = function (e, t) {
  var r = {};
  for (var n in e) Object.prototype.hasOwnProperty.call(e, n) && t.indexOf(n) < 0 && (r[n] = e[n]);
  if (e != null && typeof Object.getOwnPropertySymbols == "function")
    for (var o = 0, n = Object.getOwnPropertySymbols(e); o < n.length; o++)
      t.indexOf(n[o]) < 0 && Object.prototype.propertyIsEnumerable.call(e, n[o]) && (r[n[o]] = e[n[o]]);
  return r;
};
const bl = (e) => {
    const { prefixCls: t, className: r, dashed: n } = e,
      o = ud(e, ["prefixCls", "className", "dashed"]),
      { getPrefixCls: a } = i.useContext(At),
      s = a("menu", t),
      l = F({ [`${s}-item-divider-dashed`]: !!n }, r);
    return i.createElement(Tc, Object.assign({ className: l }, o));
  },
  yl = (e) => {
    var t;
    const { className: r, children: n, icon: o, title: a, danger: s, extra: l } = e,
      {
        prefixCls: c,
        firstLevel: d,
        direction: f,
        disableMenuItemTitleTooltip: u,
        inlineCollapsed: g,
      } = i.useContext(Or),
      h = (E) => {
        const $ = n?.[0],
          N = i.createElement(
            "span",
            { className: F(`${c}-title-content`, { [`${c}-title-content-with-extra`]: !!l || l === 0 }) },
            n,
          );
        return (!o || (i.isValidElement(n) && n.type === "span")) && n && E && d && typeof $ == "string"
          ? i.createElement("div", { className: `${c}-inline-collapsed-noicon` }, $.charAt(0))
          : N;
      },
      { siderCollapsed: p } = i.useContext(vl);
    let b = a;
    typeof a > "u" ? (b = d ? n : "") : a === !1 && (b = "");
    const v = { title: b };
    !p && !g && ((v.title = null), (v.open = !1));
    const y = qo(n).length;
    let w = i.createElement(
      Mc,
      Object.assign({}, Ln(e, ["title", "icon", "danger"]), {
        className: F({ [`${c}-item-danger`]: s, [`${c}-item-only-child`]: (o ? y + 1 : y) === 1 }, r),
        title: typeof a == "string" ? a : void 0,
      }),
      ln(o, {
        className: F(
          i.isValidElement(o) ? ((t = o.props) === null || t === void 0 ? void 0 : t.className) : void 0,
          `${c}-item-icon`,
        ),
      }),
      h(g),
    );
    return (
      u ||
        (w = i.createElement(
          Sn,
          Object.assign({}, v, {
            placement: f === "rtl" ? "left" : "right",
            classNames: { root: `${c}-inline-collapsed-tooltip` },
          }),
          w,
        )),
      w
    );
  };
var fd = function (e, t) {
  var r = {};
  for (var n in e) Object.prototype.hasOwnProperty.call(e, n) && t.indexOf(n) < 0 && (r[n] = e[n]);
  if (e != null && typeof Object.getOwnPropertySymbols == "function")
    for (var o = 0, n = Object.getOwnPropertySymbols(e); o < n.length; o++)
      t.indexOf(n[o]) < 0 && Object.prototype.propertyIsEnumerable.call(e, n[o]) && (r[n[o]] = e[n[o]]);
  return r;
};
const Tr = i.createContext(null),
  xl = i.forwardRef((e, t) => {
    const { children: r } = e,
      n = fd(e, ["children"]),
      o = i.useContext(Tr),
      a = i.useMemo(
        () => Object.assign(Object.assign({}, o), n),
        [o, n.prefixCls, n.mode, n.selectable, n.rootClassName],
      ),
      s = Ss(r),
      l = Cs(t, s ? ws(r) : null);
    return i.createElement(
      Tr.Provider,
      { value: a },
      i.createElement(xo, { space: !0 }, s ? i.cloneElement(r, { ref: l }) : r),
    );
  }),
  md = (e) => {
    const {
      componentCls: t,
      motionDurationSlow: r,
      horizontalLineHeight: n,
      colorSplit: o,
      lineWidth: a,
      lineType: s,
      itemPaddingInline: l,
    } = e;
    return {
      [`${t}-horizontal`]: {
        lineHeight: n,
        border: 0,
        borderBottom: `${z(a)} ${s} ${o}`,
        boxShadow: "none",
        "&::after": { display: "block", clear: "both", height: 0, content: '"\\20"' },
        [`${t}-item, ${t}-submenu`]: {
          position: "relative",
          display: "inline-block",
          verticalAlign: "bottom",
          paddingInline: l,
        },
        [`> ${t}-item:hover,
        > ${t}-item-active,
        > ${t}-submenu ${t}-submenu-title:hover`]: { backgroundColor: "transparent" },
        [`${t}-item, ${t}-submenu-title`]: { transition: [`border-color ${r}`, `background ${r}`].join(",") },
        [`${t}-submenu-arrow`]: { display: "none" },
      },
    };
  },
  pd = ({ componentCls: e, menuArrowOffset: t, calc: r }) => ({
    [`${e}-rtl`]: { direction: "rtl" },
    [`${e}-submenu-rtl`]: { transformOrigin: "100% 0" },
    [`${e}-rtl${e}-vertical,
    ${e}-submenu-rtl ${e}-vertical`]: {
      [`${e}-submenu-arrow`]: {
        "&::before": { transform: `rotate(-45deg) translateY(${z(r(t).mul(-1).equal())})` },
        "&::after": { transform: `rotate(45deg) translateY(${z(t)})` },
      },
    },
  }),
  _a = (e) => Er(e),
  La = (e, t) => {
    const {
      componentCls: r,
      itemColor: n,
      itemSelectedColor: o,
      subMenuItemSelectedColor: a,
      groupTitleColor: s,
      itemBg: l,
      subMenuItemBg: c,
      itemSelectedBg: d,
      activeBarHeight: f,
      activeBarWidth: u,
      activeBarBorderWidth: g,
      motionDurationSlow: h,
      motionEaseInOut: p,
      motionEaseOut: b,
      itemPaddingInline: v,
      motionDurationMid: y,
      itemHoverColor: w,
      lineType: E,
      colorSplit: $,
      itemDisabledColor: N,
      dangerItemColor: M,
      dangerItemHoverColor: R,
      dangerItemSelectedColor: O,
      dangerItemActiveBg: S,
      dangerItemSelectedBg: C,
      popupBg: x,
      itemHoverBg: k,
      itemActiveBg: T,
      menuSubMenuBg: I,
      horizontalItemSelectedColor: D,
      horizontalItemSelectedBg: j,
      horizontalItemBorderRadius: P,
      horizontalItemHoverBg: _,
    } = e;
    return {
      [`${r}-${t}, ${r}-${t} > ${r}`]: {
        color: n,
        background: l,
        [`&${r}-root:focus-visible`]: Object.assign({}, _a(e)),
        [`${r}-item`]: { "&-group-title, &-extra": { color: s } },
        [`${r}-submenu-selected > ${r}-submenu-title`]: { color: a },
        [`${r}-item, ${r}-submenu-title`]: {
          color: n,
          [`&:not(${r}-item-disabled):focus-visible`]: Object.assign({}, _a(e)),
        },
        [`${r}-item-disabled, ${r}-submenu-disabled`]: { color: `${N} !important` },
        [`${r}-item:not(${r}-item-selected):not(${r}-submenu-selected)`]: {
          [`&:hover, > ${r}-submenu-title:hover`]: { color: w },
        },
        [`&:not(${r}-horizontal)`]: {
          [`${r}-item:not(${r}-item-selected)`]: {
            "&:hover": { backgroundColor: k },
            "&:active": { backgroundColor: T },
          },
          [`${r}-submenu-title`]: { "&:hover": { backgroundColor: k }, "&:active": { backgroundColor: T } },
        },
        [`${r}-item-danger`]: {
          color: M,
          [`&${r}-item:hover`]: { [`&:not(${r}-item-selected):not(${r}-submenu-selected)`]: { color: R } },
          [`&${r}-item:active`]: { background: S },
        },
        [`${r}-item a`]: { "&, &:hover": { color: "inherit" } },
        [`${r}-item-selected`]: { color: o, [`&${r}-item-danger`]: { color: O }, "a, a:hover": { color: "inherit" } },
        [`& ${r}-item-selected`]: { backgroundColor: d, [`&${r}-item-danger`]: { backgroundColor: C } },
        [`&${r}-submenu > ${r}`]: { backgroundColor: I },
        [`&${r}-popup > ${r}`]: { backgroundColor: x },
        [`&${r}-submenu-popup > ${r}`]: { backgroundColor: x },
        [`&${r}-horizontal`]: Object.assign(Object.assign({}, t === "dark" ? { borderBottom: 0 } : {}), {
          [`> ${r}-item, > ${r}-submenu`]: {
            top: g,
            marginTop: e.calc(g).mul(-1).equal(),
            marginBottom: 0,
            borderRadius: P,
            "&::after": {
              position: "absolute",
              insetInline: v,
              bottom: 0,
              borderBottom: `${z(f)} solid transparent`,
              transition: `border-color ${h} ${p}`,
              content: '""',
            },
            "&:hover, &-active, &-open": { background: _, "&::after": { borderBottomWidth: f, borderBottomColor: D } },
            "&-selected": {
              color: D,
              backgroundColor: j,
              "&:hover": { backgroundColor: j },
              "&::after": { borderBottomWidth: f, borderBottomColor: D },
            },
          },
        }),
        [`&${r}-root`]: { [`&${r}-inline, &${r}-vertical`]: { borderInlineEnd: `${z(g)} ${E} ${$}` } },
        [`&${r}-inline`]: {
          [`${r}-sub${r}-inline`]: { background: c },
          [`${r}-item`]: {
            position: "relative",
            "&::after": {
              position: "absolute",
              insetBlock: 0,
              insetInlineEnd: 0,
              borderInlineEnd: `${z(u)} solid ${o}`,
              transform: "scaleY(0.0001)",
              opacity: 0,
              transition: [`transform ${y} ${b}`, `opacity ${y} ${b}`].join(","),
              content: '""',
            },
            [`&${r}-item-danger`]: { "&::after": { borderInlineEndColor: O } },
          },
          [`${r}-selected, ${r}-item-selected`]: {
            "&::after": {
              transform: "scaleY(1)",
              opacity: 1,
              transition: [`transform ${y} ${p}`, `opacity ${y} ${p}`].join(","),
            },
          },
        },
      },
    };
  },
  Ka = (e) => {
    const {
        componentCls: t,
        itemHeight: r,
        itemMarginInline: n,
        padding: o,
        menuArrowSize: a,
        marginXS: s,
        itemMarginBlock: l,
        itemWidth: c,
        itemPaddingInline: d,
      } = e,
      f = e.calc(a).add(o).add(s).equal();
    return {
      [`${t}-item`]: { position: "relative", overflow: "hidden" },
      [`${t}-item, ${t}-submenu-title`]: {
        height: r,
        lineHeight: z(r),
        paddingInline: d,
        overflow: "hidden",
        textOverflow: "ellipsis",
        marginInline: n,
        marginBlock: l,
        width: c,
      },
      [`> ${t}-item,
            > ${t}-submenu > ${t}-submenu-title`]: { height: r, lineHeight: z(r) },
      [`${t}-item-group-list ${t}-submenu-title,
            ${t}-submenu-title`]: { paddingInlineEnd: f },
    };
  },
  gd = (e) => {
    const {
        componentCls: t,
        iconCls: r,
        itemHeight: n,
        colorTextLightSolid: o,
        dropdownWidth: a,
        controlHeightLG: s,
        motionEaseOut: l,
        paddingXL: c,
        itemMarginInline: d,
        fontSizeLG: f,
        motionDurationFast: u,
        motionDurationSlow: g,
        paddingXS: h,
        boxShadowSecondary: p,
        collapsedWidth: b,
        collapsedIconSize: v,
      } = e,
      y = { height: n, lineHeight: z(n), listStylePosition: "inside", listStyleType: "disc" };
    return [
      {
        [t]: { "&-inline, &-vertical": Object.assign({ [`&${t}-root`]: { boxShadow: "none" } }, Ka(e)) },
        [`${t}-submenu-popup`]: { [`${t}-vertical`]: Object.assign(Object.assign({}, Ka(e)), { boxShadow: p }) },
      },
      {
        [`${t}-submenu-popup ${t}-vertical${t}-sub`]: {
          minWidth: a,
          maxHeight: `calc(100vh - ${z(e.calc(s).mul(2.5).equal())})`,
          padding: "0",
          overflow: "hidden",
          borderInlineEnd: 0,
          "&:not([class*='-active'])": { overflowX: "hidden", overflowY: "auto" },
        },
      },
      {
        [`${t}-inline`]: {
          width: "100%",
          [`&${t}-root`]: {
            [`${t}-item, ${t}-submenu-title`]: {
              display: "flex",
              alignItems: "center",
              transition: [`border-color ${g}`, `background ${g}`, `padding ${u} ${l}`].join(","),
              [`> ${t}-title-content`]: { flex: "auto", minWidth: 0, overflow: "hidden", textOverflow: "ellipsis" },
              "> *": { flex: "none" },
            },
          },
          [`${t}-sub${t}-inline`]: {
            padding: 0,
            border: 0,
            borderRadius: 0,
            boxShadow: "none",
            [`& > ${t}-submenu > ${t}-submenu-title`]: y,
            [`& ${t}-item-group-title`]: { paddingInlineStart: c },
          },
          [`${t}-item`]: y,
        },
      },
      {
        [`${t}-inline-collapsed`]: {
          width: b,
          [`&${t}-root`]: {
            [`${t}-item, ${t}-submenu ${t}-submenu-title`]: {
              [`> ${t}-inline-collapsed-noicon`]: { fontSize: f, textAlign: "center" },
            },
          },
          [`> ${t}-item,
          > ${t}-item-group > ${t}-item-group-list > ${t}-item,
          > ${t}-item-group > ${t}-item-group-list > ${t}-submenu > ${t}-submenu-title,
          > ${t}-submenu > ${t}-submenu-title`]: {
            insetInlineStart: 0,
            paddingInline: `calc(50% - ${z(e.calc(v).div(2).equal())} - ${z(d)})`,
            textOverflow: "clip",
            [`
            ${t}-submenu-arrow,
            ${t}-submenu-expand-icon
          `]: { opacity: 0 },
            [`${t}-item-icon, ${r}`]: {
              margin: 0,
              fontSize: v,
              lineHeight: z(n),
              "+ span": { display: "inline-block", opacity: 0 },
            },
          },
          [`${t}-item-icon, ${r}`]: { display: "inline-block" },
          "&-tooltip": {
            pointerEvents: "none",
            [`${t}-item-icon, ${r}`]: { display: "none" },
            "a, a:hover": { color: o },
          },
          [`${t}-item-group-title`]: Object.assign(Object.assign({}, Gi), { paddingInline: h }),
        },
      },
    ];
  },
  za = (e) => {
    const {
      componentCls: t,
      motionDurationSlow: r,
      motionDurationMid: n,
      motionEaseInOut: o,
      motionEaseOut: a,
      iconCls: s,
      iconSize: l,
      iconMarginInlineEnd: c,
    } = e;
    return {
      [`${t}-item, ${t}-submenu-title`]: {
        position: "relative",
        display: "block",
        margin: 0,
        whiteSpace: "nowrap",
        cursor: "pointer",
        transition: [`border-color ${r}`, `background ${r}`, `padding calc(${r} + 0.1s) ${o}`].join(","),
        [`${t}-item-icon, ${s}`]: {
          minWidth: l,
          fontSize: l,
          transition: [`font-size ${n} ${a}`, `margin ${r} ${o}`, `color ${r}`].join(","),
          "+ span": {
            marginInlineStart: c,
            opacity: 1,
            transition: [`opacity ${r} ${o}`, `margin ${r}`, `color ${r}`].join(","),
          },
        },
        [`${t}-item-icon`]: Object.assign({}, Vi()),
        [`&${t}-item-only-child`]: { [`> ${s}, > ${t}-item-icon`]: { marginInlineEnd: 0 } },
      },
      [`${t}-item-disabled, ${t}-submenu-disabled`]: {
        background: "none !important",
        cursor: "not-allowed",
        "&::after": { borderColor: "transparent !important" },
        a: { color: "inherit !important", cursor: "not-allowed", pointerEvents: "none" },
        [`> ${t}-submenu-title`]: { color: "inherit !important", cursor: "not-allowed" },
      },
    };
  },
  Aa = (e) => {
    const {
      componentCls: t,
      motionDurationSlow: r,
      motionEaseInOut: n,
      borderRadius: o,
      menuArrowSize: a,
      menuArrowOffset: s,
    } = e;
    return {
      [`${t}-submenu`]: {
        "&-expand-icon, &-arrow": {
          position: "absolute",
          top: "50%",
          insetInlineEnd: e.margin,
          width: a,
          color: "currentcolor",
          transform: "translateY(-50%)",
          transition: `transform ${r} ${n}, opacity ${r}`,
        },
        "&-arrow": {
          "&::before, &::after": {
            position: "absolute",
            width: e.calc(a).mul(0.6).equal(),
            height: e.calc(a).mul(0.15).equal(),
            backgroundColor: "currentcolor",
            borderRadius: o,
            transition: [`background ${r} ${n}`, `transform ${r} ${n}`, `top ${r} ${n}`, `color ${r} ${n}`].join(","),
            content: '""',
          },
          "&::before": { transform: `rotate(45deg) translateY(${z(e.calc(s).mul(-1).equal())})` },
          "&::after": { transform: `rotate(-45deg) translateY(${z(s)})` },
        },
      },
    };
  },
  hd = (e) => {
    const {
      antCls: t,
      componentCls: r,
      fontSize: n,
      motionDurationSlow: o,
      motionDurationMid: a,
      motionEaseInOut: s,
      paddingXS: l,
      padding: c,
      colorSplit: d,
      lineWidth: f,
      zIndexPopup: u,
      borderRadiusLG: g,
      subMenuItemBorderRadius: h,
      menuArrowSize: p,
      menuArrowOffset: b,
      lineType: v,
      groupTitleLineHeight: y,
      groupTitleFontSize: w,
    } = e;
    return [
      {
        "": { [r]: Object.assign(Object.assign({}, bo()), { "&-hidden": { display: "none" } }) },
        [`${r}-submenu-hidden`]: { display: "none" },
      },
      {
        [r]: Object.assign(
          Object.assign(
            Object.assign(
              Object.assign(
                Object.assign(Object.assign(Object.assign({}, kt(e)), bo()), {
                  marginBottom: 0,
                  paddingInlineStart: 0,
                  fontSize: n,
                  lineHeight: 0,
                  listStyle: "none",
                  outline: "none",
                  transition: `width ${o} cubic-bezier(0.2, 0, 0, 1) 0s`,
                  "ul, ol": { margin: 0, padding: 0, listStyle: "none" },
                  "&-overflow": { display: "flex", [`${r}-item`]: { flex: "none" } },
                  [`${r}-item, ${r}-submenu, ${r}-submenu-title`]: { borderRadius: e.itemBorderRadius },
                  [`${r}-item-group-title`]: {
                    padding: `${z(l)} ${z(c)}`,
                    fontSize: w,
                    lineHeight: y,
                    transition: `all ${o}`,
                  },
                  [`&-horizontal ${r}-submenu`]: {
                    transition: [`border-color ${o} ${s}`, `background ${o} ${s}`].join(","),
                  },
                  [`${r}-submenu, ${r}-submenu-inline`]: {
                    transition: [`border-color ${o} ${s}`, `background ${o} ${s}`, `padding ${a} ${s}`].join(","),
                  },
                  [`${r}-submenu ${r}-sub`]: {
                    cursor: "initial",
                    transition: [`background ${o} ${s}`, `padding ${o} ${s}`].join(","),
                  },
                  [`${r}-title-content`]: {
                    transition: `color ${o}`,
                    "&-with-extra": { display: "inline-flex", alignItems: "center", width: "100%" },
                    [`> ${t}-typography-ellipsis-single-line`]: { display: "inline", verticalAlign: "unset" },
                    [`${r}-item-extra`]: { marginInlineStart: "auto", paddingInlineStart: e.padding },
                  },
                  [`${r}-item a`]: {
                    "&::before": { position: "absolute", inset: 0, backgroundColor: "transparent", content: '""' },
                  },
                  [`${r}-item-divider`]: {
                    overflow: "hidden",
                    lineHeight: 0,
                    borderColor: d,
                    borderStyle: v,
                    borderWidth: 0,
                    borderTopWidth: f,
                    marginBlock: f,
                    padding: 0,
                    "&-dashed": { borderStyle: "dashed" },
                  },
                }),
                za(e),
              ),
              {
                [`${r}-item-group`]: {
                  [`${r}-item-group-list`]: {
                    margin: 0,
                    padding: 0,
                    [`${r}-item, ${r}-submenu-title`]: { paddingInline: `${z(e.calc(n).mul(2).equal())} ${z(c)}` },
                  },
                },
                "&-submenu": {
                  "&-popup": {
                    position: "absolute",
                    zIndex: u,
                    borderRadius: g,
                    boxShadow: "none",
                    transformOrigin: "0 0",
                    [`&${r}-submenu`]: { background: "transparent" },
                    "&::before": {
                      position: "absolute",
                      inset: 0,
                      zIndex: -1,
                      width: "100%",
                      height: "100%",
                      opacity: 0,
                      content: '""',
                    },
                    [`> ${r}`]: Object.assign(Object.assign(Object.assign({ borderRadius: g }, za(e)), Aa(e)), {
                      [`${r}-item, ${r}-submenu > ${r}-submenu-title`]: { borderRadius: h },
                      [`${r}-submenu-title::after`]: { transition: `transform ${o} ${s}` },
                    }),
                  },
                  "\n          &-placement-leftTop,\n          &-placement-bottomRight,\n          ": {
                    transformOrigin: "100% 0",
                  },
                  "\n          &-placement-leftBottom,\n          &-placement-topRight,\n          ": {
                    transformOrigin: "100% 100%",
                  },
                  "\n          &-placement-rightBottom,\n          &-placement-topLeft,\n          ": {
                    transformOrigin: "0 100%",
                  },
                  "\n          &-placement-bottomLeft,\n          &-placement-rightTop,\n          ": {
                    transformOrigin: "0 0",
                  },
                  "\n          &-placement-leftTop,\n          &-placement-leftBottom\n          ": {
                    paddingInlineEnd: e.paddingXS,
                  },
                  "\n          &-placement-rightTop,\n          &-placement-rightBottom\n          ": {
                    paddingInlineStart: e.paddingXS,
                  },
                  "\n          &-placement-topRight,\n          &-placement-topLeft\n          ": {
                    paddingBottom: e.paddingXS,
                  },
                  "\n          &-placement-bottomRight,\n          &-placement-bottomLeft\n          ": {
                    paddingTop: e.paddingXS,
                  },
                },
              },
            ),
            Aa(e),
          ),
          {
            [`&-inline-collapsed ${r}-submenu-arrow,
        &-inline ${r}-submenu-arrow`]: {
              "&::before": { transform: `rotate(-45deg) translateX(${z(b)})` },
              "&::after": { transform: `rotate(45deg) translateX(${z(e.calc(b).mul(-1).equal())})` },
            },
            [`${r}-submenu-open${r}-submenu-inline > ${r}-submenu-title > ${r}-submenu-arrow`]: {
              transform: `translateY(${z(e.calc(p).mul(0.2).mul(-1).equal())})`,
              "&::after": { transform: `rotate(-45deg) translateX(${z(e.calc(b).mul(-1).equal())})` },
              "&::before": { transform: `rotate(45deg) translateX(${z(b)})` },
            },
          },
        ),
      },
      { [`${t}-layout-header`]: { [r]: { lineHeight: "inherit" } } },
    ];
  },
  vd = (e) => {
    var t, r, n;
    const {
        colorPrimary: o,
        colorError: a,
        colorTextDisabled: s,
        colorErrorBg: l,
        colorText: c,
        colorTextDescription: d,
        colorBgContainer: f,
        colorFillAlter: u,
        colorFillContent: g,
        lineWidth: h,
        lineWidthBold: p,
        controlItemBgActive: b,
        colorBgTextHover: v,
        controlHeightLG: y,
        lineHeight: w,
        colorBgElevated: E,
        marginXXS: $,
        padding: N,
        fontSize: M,
        controlHeightSM: R,
        fontSizeLG: O,
        colorTextLightSolid: S,
        colorErrorHover: C,
      } = e,
      x = (t = e.activeBarWidth) !== null && t !== void 0 ? t : 0,
      k = (r = e.activeBarBorderWidth) !== null && r !== void 0 ? r : h,
      T = (n = e.itemMarginInline) !== null && n !== void 0 ? n : e.marginXXS,
      I = new rn(S).setA(0.65).toRgbString();
    return {
      dropdownWidth: 160,
      zIndexPopup: e.zIndexPopupBase + 50,
      radiusItem: e.borderRadiusLG,
      itemBorderRadius: e.borderRadiusLG,
      radiusSubMenuItem: e.borderRadiusSM,
      subMenuItemBorderRadius: e.borderRadiusSM,
      colorItemText: c,
      itemColor: c,
      colorItemTextHover: c,
      itemHoverColor: c,
      colorItemTextHoverHorizontal: o,
      horizontalItemHoverColor: o,
      colorGroupTitle: d,
      groupTitleColor: d,
      colorItemTextSelected: o,
      itemSelectedColor: o,
      subMenuItemSelectedColor: o,
      colorItemTextSelectedHorizontal: o,
      horizontalItemSelectedColor: o,
      colorItemBg: f,
      itemBg: f,
      colorItemBgHover: v,
      itemHoverBg: v,
      colorItemBgActive: g,
      itemActiveBg: b,
      colorSubItemBg: u,
      subMenuItemBg: u,
      colorItemBgSelected: b,
      itemSelectedBg: b,
      colorItemBgSelectedHorizontal: "transparent",
      horizontalItemSelectedBg: "transparent",
      colorActiveBarWidth: 0,
      activeBarWidth: x,
      colorActiveBarHeight: p,
      activeBarHeight: p,
      colorActiveBarBorderSize: h,
      activeBarBorderWidth: k,
      colorItemTextDisabled: s,
      itemDisabledColor: s,
      colorDangerItemText: a,
      dangerItemColor: a,
      colorDangerItemTextHover: a,
      dangerItemHoverColor: a,
      colorDangerItemTextSelected: a,
      dangerItemSelectedColor: a,
      colorDangerItemBgActive: l,
      dangerItemActiveBg: l,
      colorDangerItemBgSelected: l,
      dangerItemSelectedBg: l,
      itemMarginInline: T,
      horizontalItemBorderRadius: 0,
      horizontalItemHoverBg: "transparent",
      itemHeight: y,
      groupTitleLineHeight: w,
      collapsedWidth: y * 2,
      popupBg: E,
      itemMarginBlock: $,
      itemPaddingInline: N,
      horizontalLineHeight: `${y * 1.15}px`,
      iconSize: M,
      iconMarginInlineEnd: R - M,
      collapsedIconSize: O,
      groupTitleFontSize: M,
      darkItemDisabledColor: new rn(S).setA(0.25).toRgbString(),
      darkItemColor: I,
      darkDangerItemColor: a,
      darkItemBg: "#001529",
      darkPopupBg: "#001529",
      darkSubMenuItemBg: "#000c17",
      darkItemSelectedColor: S,
      darkItemSelectedBg: o,
      darkDangerItemSelectedBg: a,
      darkItemHoverBg: "transparent",
      darkGroupTitleColor: I,
      darkItemHoverColor: S,
      darkDangerItemHoverColor: C,
      darkDangerItemSelectedColor: S,
      darkDangerItemActiveBg: a,
      itemWidth: x ? `calc(100% + ${k}px)` : `calc(100% - ${T * 2}px)`,
    };
  },
  bd = (e, t = e, r = !0) =>
    Jt(
      "Menu",
      (o) => {
        const {
            colorBgElevated: a,
            controlHeightLG: s,
            fontSize: l,
            darkItemColor: c,
            darkDangerItemColor: d,
            darkItemBg: f,
            darkSubMenuItemBg: u,
            darkItemSelectedColor: g,
            darkItemSelectedBg: h,
            darkDangerItemSelectedBg: p,
            darkItemHoverBg: b,
            darkGroupTitleColor: v,
            darkItemHoverColor: y,
            darkItemDisabledColor: w,
            darkDangerItemHoverColor: E,
            darkDangerItemSelectedColor: $,
            darkDangerItemActiveBg: N,
            popupBg: M,
            darkPopupBg: R,
          } = o,
          O = o.calc(l).div(7).mul(5).equal(),
          S = zt(o, {
            menuArrowSize: O,
            menuHorizontalHeight: o.calc(s).mul(1.15).equal(),
            menuArrowOffset: o.calc(O).mul(0.25).equal(),
            menuSubMenuBg: a,
            calc: o.calc,
            popupBg: M,
          }),
          C = zt(S, {
            itemColor: c,
            itemHoverColor: y,
            groupTitleColor: v,
            itemSelectedColor: g,
            subMenuItemSelectedColor: g,
            itemBg: f,
            popupBg: R,
            subMenuItemBg: u,
            itemActiveBg: "transparent",
            itemSelectedBg: h,
            activeBarHeight: 0,
            activeBarBorderWidth: 0,
            itemHoverBg: b,
            itemDisabledColor: w,
            dangerItemColor: d,
            dangerItemHoverColor: E,
            dangerItemSelectedColor: $,
            dangerItemActiveBg: N,
            dangerItemSelectedBg: p,
            menuSubMenuBg: u,
            horizontalItemSelectedColor: g,
            horizontalItemSelectedBg: h,
          });
        return [
          hd(S),
          md(S),
          gd(S),
          La(S, "light"),
          La(C, "dark"),
          pd(S),
          ll(S),
          Rr(S, "slide-up"),
          Rr(S, "slide-down"),
          Go(S, "zoom-big"),
        ];
      },
      vd,
      {
        deprecatedTokens: [
          ["colorGroupTitle", "groupTitleColor"],
          ["radiusItem", "itemBorderRadius"],
          ["radiusSubMenuItem", "subMenuItemBorderRadius"],
          ["colorItemText", "itemColor"],
          ["colorItemTextHover", "itemHoverColor"],
          ["colorItemTextHoverHorizontal", "horizontalItemHoverColor"],
          ["colorItemTextSelected", "itemSelectedColor"],
          ["colorItemTextSelectedHorizontal", "horizontalItemSelectedColor"],
          ["colorItemTextDisabled", "itemDisabledColor"],
          ["colorDangerItemText", "dangerItemColor"],
          ["colorDangerItemTextHover", "dangerItemHoverColor"],
          ["colorDangerItemTextSelected", "dangerItemSelectedColor"],
          ["colorDangerItemBgActive", "dangerItemActiveBg"],
          ["colorDangerItemBgSelected", "dangerItemSelectedBg"],
          ["colorItemBg", "itemBg"],
          ["colorItemBgHover", "itemHoverBg"],
          ["colorSubItemBg", "subMenuItemBg"],
          ["colorItemBgActive", "itemActiveBg"],
          ["colorItemBgSelectedHorizontal", "horizontalItemSelectedBg"],
          ["colorActiveBarWidth", "activeBarWidth"],
          ["colorActiveBarHeight", "activeBarHeight"],
          ["colorActiveBarBorderSize", "activeBarBorderWidth"],
          ["colorItemBgSelected", "itemSelectedBg"],
        ],
        injectStyle: r,
        unitless: { groupTitleLineHeight: !0 },
      },
    )(e, t),
  Sl = (e) => {
    var t;
    const { popupClassName: r, icon: n, title: o, theme: a } = e,
      s = i.useContext(Or),
      { prefixCls: l, inlineCollapsed: c, theme: d } = s,
      f = Pc();
    let u;
    if (!n)
      u =
        c && !f.length && o && typeof o == "string"
          ? i.createElement("div", { className: `${l}-inline-collapsed-noicon` }, o.charAt(0))
          : i.createElement("span", { className: `${l}-title-content` }, o);
    else {
      const p = i.isValidElement(o) && o.type === "span";
      u = i.createElement(
        i.Fragment,
        null,
        ln(n, {
          className: F(
            i.isValidElement(n) ? ((t = n.props) === null || t === void 0 ? void 0 : t.className) : void 0,
            `${l}-item-icon`,
          ),
        }),
        p ? o : i.createElement("span", { className: `${l}-title-content` }, o),
      );
    }
    const g = i.useMemo(() => Object.assign(Object.assign({}, s), { firstLevel: !1 }), [s]),
      [h] = rl("Menu");
    return i.createElement(
      Or.Provider,
      { value: g },
      i.createElement(
        Dc,
        Object.assign({}, Ln(e, ["icon"]), {
          title: u,
          popupClassName: F(l, r, `${l}-${a || d}`),
          popupStyle: Object.assign({ zIndex: h }, e.popupStyle),
        }),
      ),
    );
  };
var yd = function (e, t) {
  var r = {};
  for (var n in e) Object.prototype.hasOwnProperty.call(e, n) && t.indexOf(n) < 0 && (r[n] = e[n]);
  if (e != null && typeof Object.getOwnPropertySymbols == "function")
    for (var o = 0, n = Object.getOwnPropertySymbols(e); o < n.length; o++)
      t.indexOf(n[o]) < 0 && Object.prototype.propertyIsEnumerable.call(e, n[o]) && (r[n[o]] = e[n[o]]);
  return r;
};
function oo(e) {
  return e === null || e === !1;
}
const xd = { item: yl, submenu: Sl, divider: bl },
  Sd = i.forwardRef((e, t) => {
    var r;
    const n = i.useContext(Tr),
      o = n || {},
      { getPrefixCls: a, getPopupContainer: s, direction: l, menu: c } = i.useContext(At),
      d = a(),
      {
        prefixCls: f,
        className: u,
        style: g,
        theme: h = "light",
        expandIcon: p,
        _internalDisableMenuItemTitleTooltip: b,
        inlineCollapsed: v,
        siderCollapsed: y,
        rootClassName: w,
        mode: E,
        selectable: $,
        onClick: N,
        overflowedIndicatorPopupClassName: M,
      } = e,
      R = yd(e, [
        "prefixCls",
        "className",
        "style",
        "theme",
        "expandIcon",
        "_internalDisableMenuItemTitleTooltip",
        "inlineCollapsed",
        "siderCollapsed",
        "rootClassName",
        "mode",
        "selectable",
        "onClick",
        "overflowedIndicatorPopupClassName",
      ]),
      O = Ln(R, ["collapsedWidth"]);
    (r = o.validator) === null || r === void 0 || r.call(o, { mode: E });
    const S = Dt((...W) => {
        var A;
        (N?.apply(void 0, W), (A = o.onClick) === null || A === void 0 || A.call(o));
      }),
      C = o.mode || E,
      x = $ ?? o.selectable,
      k = v ?? y,
      T = { horizontal: { motionName: `${d}-slide-up` }, inline: ol(d), other: { motionName: `${d}-zoom-big` } },
      I = a("menu", f || o.prefixCls),
      D = Fr(I),
      [j, P, _] = bd(I, D, !n),
      B = F(`${I}-${h}`, c?.className, u),
      G = i.useMemo(() => {
        var W, A;
        if (typeof p == "function" || oo(p)) return p || null;
        if (typeof o.expandIcon == "function" || oo(o.expandIcon)) return o.expandIcon || null;
        if (typeof c?.expandIcon == "function" || oo(c?.expandIcon)) return c?.expandIcon || null;
        const J = (W = p ?? o?.expandIcon) !== null && W !== void 0 ? W : c?.expandIcon;
        return ln(J, {
          className: F(
            `${I}-submenu-expand-icon`,
            i.isValidElement(J) ? ((A = J.props) === null || A === void 0 ? void 0 : A.className) : void 0,
          ),
        });
      }, [p, o?.expandIcon, c?.expandIcon, I]),
      L = i.useMemo(
        () => ({
          prefixCls: I,
          inlineCollapsed: k || !1,
          direction: l,
          firstLevel: !0,
          theme: h,
          mode: C,
          disableMenuItemTitleTooltip: b,
        }),
        [I, k, l, b, h],
      );
    return j(
      i.createElement(
        Tr.Provider,
        { value: null },
        i.createElement(
          Or.Provider,
          { value: L },
          i.createElement(
            Bc,
            Object.assign(
              {
                getPopupContainer: s,
                overflowedIndicator: i.createElement(dl, null),
                overflowedIndicatorPopupClassName: F(I, `${I}-${h}`, M),
                mode: C,
                selectable: x,
                onClick: S,
              },
              O,
              {
                inlineCollapsed: k,
                style: Object.assign(Object.assign({}, c?.style), g),
                className: B,
                prefixCls: I,
                direction: l,
                defaultMotions: T,
                expandIcon: G,
                ref: t,
                rootClassName: F(w, P, o.rootClassName, _, D),
                _internalComponents: xd,
              },
            ),
          ),
        ),
      ),
    );
  }),
  Kn = i.forwardRef((e, t) => {
    const r = i.useRef(null),
      n = i.useContext(vl);
    return (
      i.useImperativeHandle(t, () => ({
        menu: r.current,
        focus: (o) => {
          var a;
          (a = r.current) === null || a === void 0 || a.focus(o);
        },
      })),
      i.createElement(Sd, Object.assign({ ref: r }, e, n))
    );
  });
Kn.Item = yl;
Kn.SubMenu = Sl;
Kn.Divider = bl;
Kn.ItemGroup = _c;
const Cd = (e) => {
    const { componentCls: t, menuCls: r, colorError: n, colorTextLightSolid: o } = e,
      a = `${r}-item`;
    return {
      [`${t}, ${t}-menu-submenu`]: {
        [`${r} ${a}`]: {
          [`&${a}-danger:not(${a}-disabled)`]: { color: n, "&:hover": { color: o, backgroundColor: n } },
        },
      },
    };
  },
  wd = (e) => {
    const {
      componentCls: t,
      menuCls: r,
      zIndexPopup: n,
      dropdownArrowDistance: o,
      sizePopupArrow: a,
      antCls: s,
      iconCls: l,
      motionDurationMid: c,
      paddingBlock: d,
      fontSize: f,
      dropdownEdgeChildPadding: u,
      colorTextDisabled: g,
      fontSizeIcon: h,
      controlPaddingHorizontal: p,
      colorBgElevated: b,
    } = e;
    return [
      {
        [t]: {
          position: "absolute",
          top: -9999,
          left: { _skip_check_: !0, value: -9999 },
          zIndex: n,
          display: "block",
          "&::before": {
            position: "absolute",
            insetBlock: e.calc(a).div(2).sub(o).equal(),
            zIndex: -9999,
            opacity: 1e-4,
            content: '""',
          },
          "&-menu-vertical": { maxHeight: "100vh", overflowY: "auto" },
          [`&-trigger${s}-btn`]: { [`& > ${l}-down, & > ${s}-btn-icon > ${l}-down`]: { fontSize: h } },
          [`${t}-wrap`]: {
            position: "relative",
            [`${s}-btn > ${l}-down`]: { fontSize: h },
            [`${l}-down::before`]: { transition: `transform ${c}` },
          },
          [`${t}-wrap-open`]: { [`${l}-down::before`]: { transform: "rotate(180deg)" } },
          "\n        &-hidden,\n        &-menu-hidden,\n        &-menu-submenu-hidden\n      ": { display: "none" },
          [`&${s}-slide-down-enter${s}-slide-down-enter-active${t}-placement-bottomLeft,
          &${s}-slide-down-appear${s}-slide-down-appear-active${t}-placement-bottomLeft,
          &${s}-slide-down-enter${s}-slide-down-enter-active${t}-placement-bottom,
          &${s}-slide-down-appear${s}-slide-down-appear-active${t}-placement-bottom,
          &${s}-slide-down-enter${s}-slide-down-enter-active${t}-placement-bottomRight,
          &${s}-slide-down-appear${s}-slide-down-appear-active${t}-placement-bottomRight`]: { animationName: Rc },
          [`&${s}-slide-up-enter${s}-slide-up-enter-active${t}-placement-topLeft,
          &${s}-slide-up-appear${s}-slide-up-appear-active${t}-placement-topLeft,
          &${s}-slide-up-enter${s}-slide-up-enter-active${t}-placement-top,
          &${s}-slide-up-appear${s}-slide-up-appear-active${t}-placement-top,
          &${s}-slide-up-enter${s}-slide-up-enter-active${t}-placement-topRight,
          &${s}-slide-up-appear${s}-slide-up-appear-active${t}-placement-topRight`]: { animationName: kc },
          [`&${s}-slide-down-leave${s}-slide-down-leave-active${t}-placement-bottomLeft,
          &${s}-slide-down-leave${s}-slide-down-leave-active${t}-placement-bottom,
          &${s}-slide-down-leave${s}-slide-down-leave-active${t}-placement-bottomRight`]: { animationName: Ic },
          [`&${s}-slide-up-leave${s}-slide-up-leave-active${t}-placement-topLeft,
          &${s}-slide-up-leave${s}-slide-up-leave-active${t}-placement-top,
          &${s}-slide-up-leave${s}-slide-up-leave-active${t}-placement-topRight`]: { animationName: Ec },
        },
      },
      Ji(e, b, { arrowPlacement: { top: !0, bottom: !0 } }),
      {
        [`${t} ${r}`]: { position: "relative", margin: 0 },
        [`${r}-submenu-popup`]: {
          position: "absolute",
          zIndex: n,
          background: "transparent",
          boxShadow: "none",
          transformOrigin: "0 0",
          "ul, li": { listStyle: "none", margin: 0 },
        },
        [`${t}, ${t}-menu-submenu`]: Object.assign(Object.assign({}, kt(e)), {
          [r]: Object.assign(
            Object.assign(
              {
                padding: u,
                listStyleType: "none",
                backgroundColor: b,
                backgroundClip: "padding-box",
                borderRadius: e.borderRadiusLG,
                outline: "none",
                boxShadow: e.boxShadowSecondary,
              },
              yo(e),
            ),
            {
              "&:empty": { padding: 0, boxShadow: "none" },
              [`${r}-item-group-title`]: {
                padding: `${z(d)} ${z(p)}`,
                color: e.colorTextDescription,
                transition: `all ${c}`,
              },
              [`${r}-item`]: { position: "relative", display: "flex", alignItems: "center" },
              [`${r}-item-icon`]: { minWidth: f, marginInlineEnd: e.marginXS, fontSize: e.fontSizeSM },
              [`${r}-title-content`]: {
                flex: "auto",
                "&-with-extra": { display: "inline-flex", alignItems: "center", width: "100%" },
                "> a": {
                  color: "inherit",
                  transition: `all ${c}`,
                  "&:hover": { color: "inherit" },
                  "&::after": { position: "absolute", inset: 0, content: '""' },
                },
                [`${r}-item-extra`]: {
                  paddingInlineStart: e.padding,
                  marginInlineStart: "auto",
                  fontSize: e.fontSizeSM,
                  color: e.colorTextDescription,
                },
              },
              [`${r}-item, ${r}-submenu-title`]: Object.assign(
                Object.assign(
                  {
                    display: "flex",
                    margin: 0,
                    padding: `${z(d)} ${z(p)}`,
                    color: e.colorText,
                    fontWeight: "normal",
                    fontSize: f,
                    lineHeight: e.lineHeight,
                    cursor: "pointer",
                    transition: `all ${c}`,
                    borderRadius: e.borderRadiusSM,
                    "&:hover, &-active": { backgroundColor: e.controlItemBgHover },
                  },
                  yo(e),
                ),
                {
                  "&-selected": {
                    color: e.colorPrimary,
                    backgroundColor: e.controlItemBgActive,
                    "&:hover, &-active": { backgroundColor: e.controlItemBgActiveHover },
                  },
                  "&-disabled": {
                    color: g,
                    cursor: "not-allowed",
                    "&:hover": { color: g, backgroundColor: b, cursor: "not-allowed" },
                    a: { pointerEvents: "none" },
                  },
                  "&-divider": {
                    height: 1,
                    margin: `${z(e.marginXXS)} 0`,
                    overflow: "hidden",
                    lineHeight: 0,
                    backgroundColor: e.colorSplit,
                  },
                  [`${t}-menu-submenu-expand-icon`]: {
                    position: "absolute",
                    insetInlineEnd: e.paddingXS,
                    [`${t}-menu-submenu-arrow-icon`]: {
                      marginInlineEnd: "0 !important",
                      color: e.colorIcon,
                      fontSize: h,
                      fontStyle: "normal",
                    },
                  },
                },
              ),
              [`${r}-item-group-list`]: { margin: `0 ${z(e.marginXS)}`, padding: 0, listStyle: "none" },
              [`${r}-submenu-title`]: { paddingInlineEnd: e.calc(p).add(e.fontSizeSM).equal() },
              [`${r}-submenu-vertical`]: { position: "relative" },
              [`${r}-submenu${r}-submenu-disabled ${t}-menu-submenu-title`]: {
                [`&, ${t}-menu-submenu-arrow-icon`]: { color: g, backgroundColor: b, cursor: "not-allowed" },
              },
              [`${r}-submenu-selected ${t}-menu-submenu-title`]: { color: e.colorPrimary },
            },
          ),
        }),
      },
      [Rr(e, "slide-up"), Rr(e, "slide-down"), Ia(e, "move-up"), Ia(e, "move-down"), Go(e, "zoom-big")],
    ];
  },
  $d = (e) =>
    Object.assign(
      Object.assign(
        { zIndexPopup: e.zIndexPopupBase + 50, paddingBlock: (e.controlHeight - e.fontSize * e.lineHeight) / 2 },
        el({ contentRadius: e.borderRadiusLG, limitVerticalRadius: !0 }),
      ),
      Zi(e),
    ),
  Nd = Jt(
    "Dropdown",
    (e) => {
      const { marginXXS: t, sizePopupArrow: r, paddingXXS: n, componentCls: o } = e,
        a = zt(e, {
          menuCls: `${o}-menu`,
          dropdownArrowDistance: e.calc(r).div(2).add(t).equal(),
          dropdownEdgeChildPadding: n,
        });
      return [wd(a), Cd(a)];
    },
    $d,
    { resetStyle: !1 },
  ),
  Hr = (e) => {
    var t;
    const {
        menu: r,
        arrow: n,
        prefixCls: o,
        children: a,
        trigger: s,
        disabled: l,
        dropdownRender: c,
        popupRender: d,
        getPopupContainer: f,
        overlayClassName: u,
        rootClassName: g,
        overlayStyle: h,
        open: p,
        onOpenChange: b,
        visible: v,
        onVisibleChange: y,
        mouseEnterDelay: w = 0.15,
        mouseLeaveDelay: E = 0.1,
        autoAdjustOverflow: $ = !0,
        placement: N = "",
        overlay: M,
        transitionName: R,
        destroyOnHidden: O,
        destroyPopupOnHide: S,
      } = e,
      { getPopupContainer: C, getPrefixCls: x, direction: k, dropdown: T } = i.useContext(At),
      I = d || c;
    Lr();
    const D = i.useMemo(() => {
        const ne = x();
        return R !== void 0 ? R : N.includes("top") ? `${ne}-slide-down` : `${ne}-slide-up`;
      }, [x, N, R]),
      j = i.useMemo(
        () =>
          N ? (N.includes("Center") ? N.slice(0, N.indexOf("Center")) : N) : k === "rtl" ? "bottomRight" : "bottomLeft",
        [N, k],
      ),
      P = x("dropdown", o),
      _ = Fr(P),
      [B, G, L] = Nd(P, _),
      [, W] = Kr(),
      A = i.Children.only(dd(a) ? i.createElement("span", null, a) : a),
      J = ln(A, {
        className: F(`${P}-trigger`, { [`${P}-rtl`]: k === "rtl" }, A.props.className),
        disabled: (t = A.props.disabled) !== null && t !== void 0 ? t : l,
      }),
      ue = l ? [] : s,
      se = !!ue?.includes("contextMenu"),
      [le, U] = ar(!1, { value: p ?? v }),
      ee = Dt((ne) => {
        (b?.(ne, { source: "trigger" }), y?.(ne), U(ne));
      }),
      de = F(u, g, G, L, _, T?.className, { [`${P}-rtl`]: k === "rtl" }),
      me = Qs({
        arrowPointAtCenter: typeof n == "object" && n.pointAtCenter,
        autoAdjustOverflow: $,
        offset: W.marginXXS,
        arrowWidth: n ? W.sizePopupArrow : 0,
        borderRadius: W.borderRadius,
      }),
      Z = Dt(() => {
        (r?.selectable && r?.multiple) || (b?.(!1, { source: "menu" }), U(!1));
      }),
      H = () => {
        let ne;
        return (
          r?.items ? (ne = i.createElement(Kn, Object.assign({}, r))) : typeof M == "function" ? (ne = M()) : (ne = M),
          I && (ne = I(ne)),
          (ne = i.Children.only(typeof ne == "string" ? i.createElement("span", null, ne) : ne)),
          i.createElement(
            xl,
            {
              prefixCls: `${P}-menu`,
              rootClassName: F(L, _),
              expandIcon: i.createElement(
                "span",
                { className: `${P}-menu-submenu-arrow` },
                k === "rtl"
                  ? i.createElement(Co, { className: `${P}-menu-submenu-arrow-icon` })
                  : i.createElement(So, { className: `${P}-menu-submenu-arrow-icon` }),
              ),
              mode: "vertical",
              selectable: !1,
              onClick: Z,
              validator: ({ mode: ge }) => {},
            },
            ne,
          )
        );
      },
      [V, Q] = rl("Dropdown", h?.zIndex);
    let q = i.createElement(
      Lc,
      Object.assign({ alignPoint: se }, Ln(e, ["rootClassName"]), {
        mouseEnterDelay: w,
        mouseLeaveDelay: E,
        visible: le,
        builtinPlacements: me,
        arrow: !!n,
        overlayClassName: de,
        prefixCls: P,
        getPopupContainer: f || C,
        transitionName: D,
        trigger: ue,
        overlay: H,
        placement: j,
        onVisibleChange: ee,
        overlayStyle: Object.assign(Object.assign(Object.assign({}, T?.style), h), { zIndex: V }),
        autoDestroy: O ?? S,
      }),
      J,
    );
    return (V && (q = i.createElement(nc.Provider, { value: Q }, q)), B(q));
  },
  Ed = Ks(Hr, "align", void 0, "dropdown", (e) => e),
  Id = (e) => i.createElement(Ed, Object.assign({}, e), i.createElement("span", null));
Hr._InternalPanelDoNotUseOrYouWillBeFired = Id;
function kd(e, t, r) {
  var n = r || {},
    o = n.noTrailing,
    a = o === void 0 ? !1 : o,
    s = n.noLeading,
    l = s === void 0 ? !1 : s,
    c = n.debounceMode,
    d = c === void 0 ? void 0 : c,
    f,
    u = !1,
    g = 0;
  function h() {
    f && clearTimeout(f);
  }
  function p(v) {
    var y = v || {},
      w = y.upcomingOnly,
      E = w === void 0 ? !1 : w;
    (h(), (u = !E));
  }
  function b() {
    for (var v = arguments.length, y = new Array(v), w = 0; w < v; w++) y[w] = arguments[w];
    var E = this,
      $ = Date.now() - g;
    if (u) return;
    function N() {
      ((g = Date.now()), t.apply(E, y));
    }
    function M() {
      f = void 0;
    }
    (!l && d && !f && N(),
      h(),
      d === void 0 && $ > e
        ? l
          ? ((g = Date.now()), a || (f = setTimeout(d ? M : N, e)))
          : N()
        : a !== !0 && (f = setTimeout(d ? M : N, d === void 0 ? e - $ : e)));
  }
  return ((b.cancel = p), b);
}
function Rd(e, t, r) {
  var n = {},
    o = n.atBegin,
    a = o === void 0 ? !1 : o;
  return kd(e, t, { debounceMode: a !== !1 });
}
function St(e, t) {
  return e[t];
}
var jd = ["children"];
function Cl(e, t) {
  return "".concat(e, "-").concat(t);
}
function Od(e) {
  return e && e.type && e.type.isTreeNode;
}
function dr(e, t) {
  return e ?? t;
}
function Dn(e) {
  var t = e || {},
    r = t.title,
    n = t._title,
    o = t.key,
    a = t.children,
    s = r || "title";
  return { title: s, _title: n || [s], key: o || "key", children: a || "children" };
}
function wl(e) {
  function t(r) {
    var n = qo(r);
    return n
      .map(function (o) {
        if (!Od(o)) return (Xt(!o, "Tree/TreeNode can only accept TreeNode as children."), null);
        var a = o.key,
          s = o.props,
          l = s.children,
          c = wt(s, jd),
          d = ae({ key: a }, c),
          f = t(l);
        return (f.length && (d.children = f), d);
      })
      .filter(function (o) {
        return o;
      });
  }
  return t(e);
}
function ao(e, t, r) {
  var n = Dn(r),
    o = n._title,
    a = n.key,
    s = n.children,
    l = new Set(t === !0 ? [] : t),
    c = [];
  function d(f) {
    var u = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : null;
    return f.map(function (g, h) {
      for (var p = Cl(u ? u.pos : "0", h), b = dr(g[a], p), v, y = 0; y < o.length; y += 1) {
        var w = o[y];
        if (g[w] !== void 0) {
          v = g[w];
          break;
        }
      }
      var E = Object.assign(Ln(g, [].concat(Le(o), [a, s])), {
        title: v,
        key: b,
        parent: u,
        pos: p,
        children: null,
        data: g,
        isStart: [].concat(Le(u ? u.isStart : []), [h === 0]),
        isEnd: [].concat(Le(u ? u.isEnd : []), [h === f.length - 1]),
      });
      return (c.push(E), t === !0 || l.has(b) ? (E.children = d(g[s] || [], E)) : (E.children = []), E);
    });
  }
  return (d(e), c);
}
function Td(e, t, r) {
  var n = {};
  (Rt(r) === "object" ? (n = r) : (n = { externalGetKey: r }), (n = n || {}));
  var o = n,
    a = o.childrenPropName,
    s = o.externalGetKey,
    l = o.fieldNames,
    c = Dn(l),
    d = c.key,
    f = c.children,
    u = a || f,
    g;
  s
    ? typeof s == "string"
      ? (g = function (b) {
          return b[s];
        })
      : typeof s == "function" &&
        (g = function (b) {
          return s(b);
        })
    : (g = function (b, v) {
        return dr(b[d], v);
      });
  function h(p, b, v, y) {
    var w = p ? p[u] : e,
      E = p ? Cl(v.pos, b) : "0",
      $ = p ? [].concat(Le(y), [p]) : [];
    if (p) {
      var N = g(p, E),
        M = { node: p, index: b, pos: E, key: N, parentPos: v.node ? v.pos : null, level: v.level + 1, nodes: $ };
      t(M);
    }
    w &&
      w.forEach(function (R, O) {
        h(R, O, { node: p, pos: E, level: v ? v.level + 1 : -1 }, $);
      });
  }
  h(null);
}
function Jo(e) {
  var t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {},
    r = t.initWrapper,
    n = t.processEntity,
    o = t.onProcessFinished,
    a = t.externalGetKey,
    s = t.childrenPropName,
    l = t.fieldNames,
    c = arguments.length > 2 ? arguments[2] : void 0,
    d = a || c,
    f = {},
    u = {},
    g = { posEntities: f, keyEntities: u };
  return (
    r && (g = r(g) || g),
    Td(
      e,
      function (h) {
        var p = h.node,
          b = h.index,
          v = h.pos,
          y = h.key,
          w = h.parentPos,
          E = h.level,
          $ = h.nodes,
          N = { node: p, nodes: $, index: b, key: y, pos: v, level: E },
          M = dr(y, v);
        ((f[v] = N),
          (u[M] = N),
          (N.parent = f[w]),
          N.parent && ((N.parent.children = N.parent.children || []), N.parent.children.push(N)),
          n && n(N, g));
      },
      { externalGetKey: d, childrenPropName: s, fieldNames: l },
    ),
    o && o(g),
    g
  );
}
function tr(e, t) {
  var r = t.expandedKeys,
    n = t.selectedKeys,
    o = t.loadedKeys,
    a = t.loadingKeys,
    s = t.checkedKeys,
    l = t.halfCheckedKeys,
    c = t.dragOverNodeKey,
    d = t.dropPosition,
    f = t.keyEntities,
    u = St(f, e),
    g = {
      eventKey: e,
      expanded: r.indexOf(e) !== -1,
      selected: n.indexOf(e) !== -1,
      loaded: o.indexOf(e) !== -1,
      loading: a.indexOf(e) !== -1,
      checked: s.indexOf(e) !== -1,
      halfChecked: l.indexOf(e) !== -1,
      pos: String(u ? u.pos : ""),
      dragOver: c === e && d === 0,
      dragOverGapTop: c === e && d === -1,
      dragOverGapBottom: c === e && d === 1,
    };
  return g;
}
function ot(e) {
  var t = e.data,
    r = e.expanded,
    n = e.selected,
    o = e.checked,
    a = e.loaded,
    s = e.loading,
    l = e.halfChecked,
    c = e.dragOver,
    d = e.dragOverGapTop,
    f = e.dragOverGapBottom,
    u = e.pos,
    g = e.active,
    h = e.eventKey,
    p = ae(
      ae({}, t),
      {},
      {
        expanded: r,
        selected: n,
        checked: o,
        loaded: a,
        loading: s,
        halfChecked: l,
        dragOver: c,
        dragOverGapTop: d,
        dragOverGapBottom: f,
        pos: u,
        active: g,
        key: h,
      },
    );
  return (
    "props" in p ||
      Object.defineProperty(p, "props", {
        get: function () {
          return (
            Xt(
              !1,
              "Second param return from event is node data instead of TreeNode instance. Please read value directly instead of reading from `props`.",
            ),
            e
          );
        },
      }),
    p
  );
}
function $l(e, t) {
  var r = new Set();
  return (
    e.forEach(function (n) {
      t.has(n) || r.add(n);
    }),
    r
  );
}
function Md(e) {
  var t = e || {},
    r = t.disabled,
    n = t.disableCheckbox,
    o = t.checkable;
  return !!(r || n) || o === !1;
}
function Pd(e, t, r, n) {
  for (var o = new Set(e), a = new Set(), s = 0; s <= r; s += 1) {
    var l = t.get(s) || new Set();
    l.forEach(function (u) {
      var g = u.key,
        h = u.node,
        p = u.children,
        b = p === void 0 ? [] : p;
      o.has(g) &&
        !n(h) &&
        b
          .filter(function (v) {
            return !n(v.node);
          })
          .forEach(function (v) {
            o.add(v.key);
          });
    });
  }
  for (var c = new Set(), d = r; d >= 0; d -= 1) {
    var f = t.get(d) || new Set();
    f.forEach(function (u) {
      var g = u.parent,
        h = u.node;
      if (!(n(h) || !u.parent || c.has(u.parent.key))) {
        if (n(u.parent.node)) {
          c.add(g.key);
          return;
        }
        var p = !0,
          b = !1;
        ((g.children || [])
          .filter(function (v) {
            return !n(v.node);
          })
          .forEach(function (v) {
            var y = v.key,
              w = o.has(y);
            (p && !w && (p = !1), !b && (w || a.has(y)) && (b = !0));
          }),
          p && o.add(g.key),
          b && a.add(g.key),
          c.add(g.key));
      }
    });
  }
  return { checkedKeys: Array.from(o), halfCheckedKeys: Array.from($l(a, o)) };
}
function Dd(e, t, r, n, o) {
  for (var a = new Set(e), s = new Set(t), l = 0; l <= n; l += 1) {
    var c = r.get(l) || new Set();
    c.forEach(function (g) {
      var h = g.key,
        p = g.node,
        b = g.children,
        v = b === void 0 ? [] : b;
      !a.has(h) &&
        !s.has(h) &&
        !o(p) &&
        v
          .filter(function (y) {
            return !o(y.node);
          })
          .forEach(function (y) {
            a.delete(y.key);
          });
    });
  }
  s = new Set();
  for (var d = new Set(), f = n; f >= 0; f -= 1) {
    var u = r.get(f) || new Set();
    u.forEach(function (g) {
      var h = g.parent,
        p = g.node;
      if (!(o(p) || !g.parent || d.has(g.parent.key))) {
        if (o(g.parent.node)) {
          d.add(h.key);
          return;
        }
        var b = !0,
          v = !1;
        ((h.children || [])
          .filter(function (y) {
            return !o(y.node);
          })
          .forEach(function (y) {
            var w = y.key,
              E = a.has(w);
            (b && !E && (b = !1), !v && (E || s.has(w)) && (v = !0));
          }),
          b || a.delete(h.key),
          v && s.add(h.key),
          d.add(h.key));
      }
    });
  }
  return { checkedKeys: Array.from(a), halfCheckedKeys: Array.from($l(s, a)) };
}
function Tn(e, t, r, n) {
  var o = [],
    a;
  n ? (a = n) : (a = Md);
  var s = new Set(
      e.filter(function (f) {
        var u = !!St(r, f);
        return (u || o.push(f), u);
      }),
    ),
    l = new Map(),
    c = 0;
  (Object.keys(r).forEach(function (f) {
    var u = r[f],
      g = u.level,
      h = l.get(g);
    (h || ((h = new Set()), l.set(g, h)), h.add(u), (c = Math.max(c, g)));
  }),
    Xt(
      !o.length,
      "Tree missing follow keys: ".concat(
        o
          .slice(0, 100)
          .map(function (f) {
            return "'".concat(f, "'");
          })
          .join(", "),
      ),
    ));
  var d;
  return (t === !0 ? (d = Pd(s, l, c, a)) : (d = Dd(s, t.halfCheckedKeys, l, c, a)), d);
}
const Bd = (e) => {
    const { componentCls: t } = e;
    return {
      [t]: {
        "&-horizontal": { [`&${t}`]: { "&-sm": { marginBlock: e.marginXS }, "&-md": { marginBlock: e.margin } } },
      },
    };
  },
  _d = (e) => {
    const {
      componentCls: t,
      sizePaddingEdgeHorizontal: r,
      colorSplit: n,
      lineWidth: o,
      textPaddingInline: a,
      orientationMargin: s,
      verticalMarginInline: l,
    } = e;
    return {
      [t]: Object.assign(Object.assign({}, kt(e)), {
        borderBlockStart: `${z(o)} solid ${n}`,
        "&-vertical": {
          position: "relative",
          top: "-0.06em",
          display: "inline-block",
          height: "0.9em",
          marginInline: l,
          marginBlock: 0,
          verticalAlign: "middle",
          borderTop: 0,
          borderInlineStart: `${z(o)} solid ${n}`,
        },
        "&-horizontal": {
          display: "flex",
          clear: "both",
          width: "100%",
          minWidth: "100%",
          margin: `${z(e.marginLG)} 0`,
        },
        [`&-horizontal${t}-with-text`]: {
          display: "flex",
          alignItems: "center",
          margin: `${z(e.dividerHorizontalWithTextGutterMargin)} 0`,
          color: e.colorTextHeading,
          fontWeight: 500,
          fontSize: e.fontSizeLG,
          whiteSpace: "nowrap",
          textAlign: "center",
          borderBlockStart: `0 ${n}`,
          "&::before, &::after": {
            position: "relative",
            width: "50%",
            borderBlockStart: `${z(o)} solid transparent`,
            borderBlockStartColor: "inherit",
            borderBlockEnd: 0,
            transform: "translateY(50%)",
            content: "''",
          },
        },
        [`&-horizontal${t}-with-text-start`]: {
          "&::before": { width: `calc(${s} * 100%)` },
          "&::after": { width: `calc(100% - ${s} * 100%)` },
        },
        [`&-horizontal${t}-with-text-end`]: {
          "&::before": { width: `calc(100% - ${s} * 100%)` },
          "&::after": { width: `calc(${s} * 100%)` },
        },
        [`${t}-inner-text`]: { display: "inline-block", paddingBlock: 0, paddingInline: a },
        "&-dashed": { background: "none", borderColor: n, borderStyle: "dashed", borderWidth: `${z(o)} 0 0` },
        [`&-horizontal${t}-with-text${t}-dashed`]: { "&::before, &::after": { borderStyle: "dashed none none" } },
        [`&-vertical${t}-dashed`]: {
          borderInlineStartWidth: o,
          borderInlineEnd: 0,
          borderBlockStart: 0,
          borderBlockEnd: 0,
        },
        "&-dotted": { background: "none", borderColor: n, borderStyle: "dotted", borderWidth: `${z(o)} 0 0` },
        [`&-horizontal${t}-with-text${t}-dotted`]: { "&::before, &::after": { borderStyle: "dotted none none" } },
        [`&-vertical${t}-dotted`]: {
          borderInlineStartWidth: o,
          borderInlineEnd: 0,
          borderBlockStart: 0,
          borderBlockEnd: 0,
        },
        [`&-plain${t}-with-text`]: { color: e.colorText, fontWeight: "normal", fontSize: e.fontSize },
        [`&-horizontal${t}-with-text-start${t}-no-default-orientation-margin-start`]: {
          "&::before": { width: 0 },
          "&::after": { width: "100%" },
          [`${t}-inner-text`]: { paddingInlineStart: r },
        },
        [`&-horizontal${t}-with-text-end${t}-no-default-orientation-margin-end`]: {
          "&::before": { width: "100%" },
          "&::after": { width: 0 },
          [`${t}-inner-text`]: { paddingInlineEnd: r },
        },
      }),
    };
  },
  Ld = (e) => ({ textPaddingInline: "1em", orientationMargin: 0.05, verticalMarginInline: e.marginXS }),
  Kd = Jt(
    "Divider",
    (e) => {
      const t = zt(e, { dividerHorizontalWithTextGutterMargin: e.margin, sizePaddingEdgeHorizontal: 0 });
      return [_d(t), Bd(t)];
    },
    Ld,
    { unitless: { orientationMargin: !0 } },
  );
var zd = function (e, t) {
  var r = {};
  for (var n in e) Object.prototype.hasOwnProperty.call(e, n) && t.indexOf(n) < 0 && (r[n] = e[n]);
  if (e != null && typeof Object.getOwnPropertySymbols == "function")
    for (var o = 0, n = Object.getOwnPropertySymbols(e); o < n.length; o++)
      t.indexOf(n[o]) < 0 && Object.prototype.propertyIsEnumerable.call(e, n[o]) && (r[n[o]] = e[n[o]]);
  return r;
};
const Ad = { small: "sm", middle: "md" },
  Fd = (e) => {
    const { getPrefixCls: t, direction: r, className: n, style: o } = _r("divider"),
      {
        prefixCls: a,
        type: s = "horizontal",
        orientation: l = "center",
        orientationMargin: c,
        className: d,
        rootClassName: f,
        children: u,
        dashed: g,
        variant: h = "solid",
        plain: p,
        style: b,
        size: v,
      } = e,
      y = zd(e, [
        "prefixCls",
        "type",
        "orientation",
        "orientationMargin",
        "className",
        "rootClassName",
        "children",
        "dashed",
        "variant",
        "plain",
        "style",
        "size",
      ]),
      w = t("divider", a),
      [E, $, N] = Kd(w),
      M = Ar(v),
      R = Ad[M],
      O = !!u,
      S = i.useMemo(
        () => (l === "left" ? (r === "rtl" ? "end" : "start") : l === "right" ? (r === "rtl" ? "start" : "end") : l),
        [r, l],
      ),
      C = S === "start" && c != null,
      x = S === "end" && c != null,
      k = F(
        w,
        n,
        $,
        N,
        `${w}-${s}`,
        {
          [`${w}-with-text`]: O,
          [`${w}-with-text-${S}`]: O,
          [`${w}-dashed`]: !!g,
          [`${w}-${h}`]: h !== "solid",
          [`${w}-plain`]: !!p,
          [`${w}-rtl`]: r === "rtl",
          [`${w}-no-default-orientation-margin-start`]: C,
          [`${w}-no-default-orientation-margin-end`]: x,
          [`${w}-${R}`]: !!R,
        },
        d,
        f,
      ),
      T = i.useMemo(() => (typeof c == "number" ? c : /^\d+$/.test(c) ? Number(c) : c), [c]),
      I = { marginInlineStart: C ? T : void 0, marginInlineEnd: x ? T : void 0 };
    return E(
      i.createElement(
        "div",
        Object.assign({ className: k, style: Object.assign(Object.assign({}, o), b) }, y, { role: "separator" }),
        u && s !== "vertical" && i.createElement("span", { className: `${w}-inner-text`, style: I }, u),
      ),
    );
  };
var Hd = {
    icon: {
      tag: "svg",
      attrs: { viewBox: "64 64 896 896", focusable: "false" },
      children: [
        {
          tag: "path",
          attrs: {
            d: "M890.5 755.3L537.9 269.2c-12.8-17.6-39-17.6-51.7 0L133.5 755.3A8 8 0 00140 768h75c5.1 0 9.9-2.5 12.9-6.6L512 369.8l284.1 391.6c3 4.1 7.8 6.6 12.9 6.6h75c6.5 0 10.3-7.4 6.5-12.7z",
          },
        },
      ],
    },
    name: "up",
    theme: "outlined",
  },
  Wd = function (t, r) {
    return i.createElement($t, Se({}, t, { ref: r, icon: Hd }));
  },
  Gd = i.forwardRef(Wd);
function No() {
  return typeof BigInt == "function";
}
function Nl(e) {
  return (!e && e !== 0 && !Number.isNaN(e)) || !String(e).trim();
}
function xn(e) {
  var t = e.trim(),
    r = t.startsWith("-");
  (r && (t = t.slice(1)),
    (t = t
      .replace(/(\.\d*[^0])0*$/, "$1")
      .replace(/\.0*$/, "")
      .replace(/^0+/, "")),
    t.startsWith(".") && (t = "0".concat(t)));
  var n = t || "0",
    o = n.split("."),
    a = o[0] || "0",
    s = o[1] || "0";
  a === "0" && s === "0" && (r = !1);
  var l = r ? "-" : "";
  return { negative: r, negativeStr: l, trimStr: n, integerStr: a, decimalStr: s, fullStr: "".concat(l).concat(n) };
}
function Zo(e) {
  var t = String(e);
  return !Number.isNaN(Number(t)) && t.includes("e");
}
function vn(e) {
  var t = String(e);
  if (Zo(e)) {
    var r = Number(t.slice(t.indexOf("e-") + 2)),
      n = t.match(/\.(\d+)/);
    return (n != null && n[1] && (r += n[1].length), r);
  }
  return t.includes(".") && ea(t) ? t.length - t.indexOf(".") - 1 : 0;
}
function Wr(e) {
  var t = String(e);
  if (Zo(e)) {
    if (e > Number.MAX_SAFE_INTEGER) return String(No() ? BigInt(e).toString() : Number.MAX_SAFE_INTEGER);
    if (e < Number.MIN_SAFE_INTEGER) return String(No() ? BigInt(e).toString() : Number.MIN_SAFE_INTEGER);
    t = e.toFixed(vn(t));
  }
  return xn(t).fullStr;
}
function ea(e) {
  return typeof e == "number"
    ? !Number.isNaN(e)
    : e
      ? /^\s*-?\d+(\.\d+)?\s*$/.test(e) || /^\s*-?\d+\.\s*$/.test(e) || /^\s*-?\.\d+\s*$/.test(e)
      : !1;
}
var Vd = (function () {
    function e(t) {
      if (
        (Fo(this, e),
        K(this, "origin", ""),
        K(this, "negative", void 0),
        K(this, "integer", void 0),
        K(this, "decimal", void 0),
        K(this, "decimalLen", void 0),
        K(this, "empty", void 0),
        K(this, "nan", void 0),
        Nl(t))
      ) {
        this.empty = !0;
        return;
      }
      if (((this.origin = String(t)), t === "-" || Number.isNaN(t))) {
        this.nan = !0;
        return;
      }
      var r = t;
      if ((Zo(r) && (r = Number(r)), (r = typeof r == "string" ? r : Wr(r)), ea(r))) {
        var n = xn(r);
        this.negative = n.negative;
        var o = n.trimStr.split(".");
        this.integer = BigInt(o[0]);
        var a = o[1] || "0";
        ((this.decimal = BigInt(a)), (this.decimalLen = a.length));
      } else this.nan = !0;
    }
    return (
      Ao(e, [
        {
          key: "getMark",
          value: function () {
            return this.negative ? "-" : "";
          },
        },
        {
          key: "getIntegerStr",
          value: function () {
            return this.integer.toString();
          },
        },
        {
          key: "getDecimalStr",
          value: function () {
            return this.decimal.toString().padStart(this.decimalLen, "0");
          },
        },
        {
          key: "alignDecimal",
          value: function (r) {
            var n = "".concat(this.getMark()).concat(this.getIntegerStr()).concat(this.getDecimalStr().padEnd(r, "0"));
            return BigInt(n);
          },
        },
        {
          key: "negate",
          value: function () {
            var r = new e(this.toString());
            return ((r.negative = !r.negative), r);
          },
        },
        {
          key: "cal",
          value: function (r, n, o) {
            var a = Math.max(this.getDecimalStr().length, r.getDecimalStr().length),
              s = this.alignDecimal(a),
              l = r.alignDecimal(a),
              c = n(s, l).toString(),
              d = o(a),
              f = xn(c),
              u = f.negativeStr,
              g = f.trimStr,
              h = "".concat(u).concat(g.padStart(d + 1, "0"));
            return new e("".concat(h.slice(0, -d), ".").concat(h.slice(-d)));
          },
        },
        {
          key: "add",
          value: function (r) {
            if (this.isInvalidate()) return new e(r);
            var n = new e(r);
            return n.isInvalidate()
              ? this
              : this.cal(
                  n,
                  function (o, a) {
                    return o + a;
                  },
                  function (o) {
                    return o;
                  },
                );
          },
        },
        {
          key: "multi",
          value: function (r) {
            var n = new e(r);
            return this.isInvalidate() || n.isInvalidate()
              ? new e(NaN)
              : this.cal(
                  n,
                  function (o, a) {
                    return o * a;
                  },
                  function (o) {
                    return o * 2;
                  },
                );
          },
        },
        {
          key: "isEmpty",
          value: function () {
            return this.empty;
          },
        },
        {
          key: "isNaN",
          value: function () {
            return this.nan;
          },
        },
        {
          key: "isInvalidate",
          value: function () {
            return this.isEmpty() || this.isNaN();
          },
        },
        {
          key: "equals",
          value: function (r) {
            return this.toString() === r?.toString();
          },
        },
        {
          key: "lessEquals",
          value: function (r) {
            return this.add(r.negate().toString()).toNumber() <= 0;
          },
        },
        {
          key: "toNumber",
          value: function () {
            return this.isNaN() ? NaN : Number(this.toString());
          },
        },
        {
          key: "toString",
          value: function () {
            var r = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : !0;
            return r
              ? this.isInvalidate()
                ? ""
                : xn("".concat(this.getMark()).concat(this.getIntegerStr(), ".").concat(this.getDecimalStr())).fullStr
              : this.origin;
          },
        },
      ]),
      e
    );
  })(),
  Ud = (function () {
    function e(t) {
      if ((Fo(this, e), K(this, "origin", ""), K(this, "number", void 0), K(this, "empty", void 0), Nl(t))) {
        this.empty = !0;
        return;
      }
      ((this.origin = String(t)), (this.number = Number(t)));
    }
    return (
      Ao(e, [
        {
          key: "negate",
          value: function () {
            return new e(-this.toNumber());
          },
        },
        {
          key: "add",
          value: function (r) {
            if (this.isInvalidate()) return new e(r);
            var n = Number(r);
            if (Number.isNaN(n)) return this;
            var o = this.number + n;
            if (o > Number.MAX_SAFE_INTEGER) return new e(Number.MAX_SAFE_INTEGER);
            if (o < Number.MIN_SAFE_INTEGER) return new e(Number.MIN_SAFE_INTEGER);
            var a = Math.max(vn(this.number), vn(n));
            return new e(o.toFixed(a));
          },
        },
        {
          key: "multi",
          value: function (r) {
            var n = Number(r);
            if (this.isInvalidate() || Number.isNaN(n)) return new e(NaN);
            var o = this.number * n;
            if (o > Number.MAX_SAFE_INTEGER) return new e(Number.MAX_SAFE_INTEGER);
            if (o < Number.MIN_SAFE_INTEGER) return new e(Number.MIN_SAFE_INTEGER);
            var a = Math.max(vn(this.number), vn(n));
            return new e(o.toFixed(a));
          },
        },
        {
          key: "isEmpty",
          value: function () {
            return this.empty;
          },
        },
        {
          key: "isNaN",
          value: function () {
            return Number.isNaN(this.number);
          },
        },
        {
          key: "isInvalidate",
          value: function () {
            return this.isEmpty() || this.isNaN();
          },
        },
        {
          key: "equals",
          value: function (r) {
            return this.toNumber() === r?.toNumber();
          },
        },
        {
          key: "lessEquals",
          value: function (r) {
            return this.add(r.negate().toString()).toNumber() <= 0;
          },
        },
        {
          key: "toNumber",
          value: function () {
            return this.number;
          },
        },
        {
          key: "toString",
          value: function () {
            var r = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : !0;
            return r ? (this.isInvalidate() ? "" : Wr(this.number)) : this.origin;
          },
        },
      ]),
      e
    );
  })();
function Mt(e) {
  return No() ? new Vd(e) : new Ud(e);
}
function Cr(e, t, r) {
  var n = arguments.length > 3 && arguments[3] !== void 0 ? arguments[3] : !1;
  if (e === "") return "";
  var o = xn(e),
    a = o.negativeStr,
    s = o.integerStr,
    l = o.decimalStr,
    c = "".concat(t).concat(l),
    d = "".concat(a).concat(s);
  if (r >= 0) {
    var f = Number(l[r]);
    if (f >= 5 && !n) {
      var u = Mt(e).add(
        ""
          .concat(a, "0.")
          .concat("0".repeat(r))
          .concat(10 - f),
      );
      return Cr(u.toString(), t, r, n);
    }
    return r === 0 ? d : "".concat(d).concat(t).concat(l.padEnd(r, "0").slice(0, r));
  }
  return c === ".0" ? d : "".concat(d).concat(c);
}
function qd(e, t) {
  return typeof Proxy < "u" && e
    ? new Proxy(e, {
        get: function (n, o) {
          if (t[o]) return t[o];
          var a = n[o];
          return typeof a == "function" ? a.bind(n) : a;
        },
      })
    : e;
}
function Xd(e, t) {
  var r = i.useRef(null);
  function n() {
    try {
      var a = e.selectionStart,
        s = e.selectionEnd,
        l = e.value,
        c = l.substring(0, a),
        d = l.substring(s);
      r.current = { start: a, end: s, value: l, beforeTxt: c, afterTxt: d };
    } catch {}
  }
  function o() {
    if (e && r.current && t)
      try {
        var a = e.value,
          s = r.current,
          l = s.beforeTxt,
          c = s.afterTxt,
          d = s.start,
          f = a.length;
        if (a.startsWith(l)) f = l.length;
        else if (a.endsWith(c)) f = a.length - r.current.afterTxt.length;
        else {
          var u = l[d - 1],
            g = a.indexOf(u, d - 1);
          g !== -1 && (f = g + 1);
        }
        e.setSelectionRange(f, f);
      } catch (h) {
        Xt(!1, "Something warning of cursor restore. Please fire issue about this: ".concat(h.message));
      }
  }
  return [n, o];
}
var Qd = function () {
    var t = i.useState(!1),
      r = ke(t, 2),
      n = r[0],
      o = r[1];
    return (
      Kt(function () {
        o(jc());
      }, []),
      n
    );
  },
  Yd = 200,
  Jd = 600;
function Zd(e) {
  var t = e.prefixCls,
    r = e.upNode,
    n = e.downNode,
    o = e.upDisabled,
    a = e.downDisabled,
    s = e.onStep,
    l = i.useRef(),
    c = i.useRef([]),
    d = i.useRef();
  d.current = s;
  var f = function () {
      clearTimeout(l.current);
    },
    u = function (E, $) {
      (E.preventDefault(), f(), d.current($));
      function N() {
        (d.current($), (l.current = setTimeout(N, Yd)));
      }
      l.current = setTimeout(N, Jd);
    };
  i.useEffect(function () {
    return function () {
      (f(),
        c.current.forEach(function (w) {
          return Qt.cancel(w);
        }));
    };
  }, []);
  var g = Qd();
  if (g) return null;
  var h = "".concat(t, "-handler"),
    p = F(h, "".concat(h, "-up"), K({}, "".concat(h, "-up-disabled"), o)),
    b = F(h, "".concat(h, "-down"), K({}, "".concat(h, "-down-disabled"), a)),
    v = function () {
      return c.current.push(Qt(f));
    },
    y = { unselectable: "on", role: "button", onMouseUp: v, onMouseLeave: v };
  return i.createElement(
    "div",
    { className: "".concat(h, "-wrap") },
    i.createElement(
      "span",
      Se({}, y, {
        onMouseDown: function (E) {
          u(E, !0);
        },
        "aria-label": "Increase Value",
        "aria-disabled": o,
        className: p,
      }),
      r || i.createElement("span", { unselectable: "on", className: "".concat(t, "-handler-up-inner") }),
    ),
    i.createElement(
      "span",
      Se({}, y, {
        onMouseDown: function (E) {
          u(E, !1);
        },
        "aria-label": "Decrease Value",
        "aria-disabled": a,
        className: b,
      }),
      n || i.createElement("span", { unselectable: "on", className: "".concat(t, "-handler-down-inner") }),
    ),
  );
}
function Fa(e) {
  var t = typeof e == "number" ? Wr(e) : xn(e).fullStr,
    r = t.includes(".");
  return r ? xn(t.replace(/(\d)\.(\d)/g, "$1$2.")).fullStr : e + "0";
}
const eu = function () {
  var e = i.useRef(0),
    t = function () {
      Qt.cancel(e.current);
    };
  return (
    i.useEffect(function () {
      return t;
    }, []),
    function (r) {
      (t(),
        (e.current = Qt(function () {
          r();
        })));
    }
  );
};
var tu = [
    "prefixCls",
    "className",
    "style",
    "min",
    "max",
    "step",
    "defaultValue",
    "value",
    "disabled",
    "readOnly",
    "upHandler",
    "downHandler",
    "keyboard",
    "changeOnWheel",
    "controls",
    "classNames",
    "stringMode",
    "parser",
    "formatter",
    "precision",
    "decimalSeparator",
    "onChange",
    "onInput",
    "onPressEnter",
    "onStep",
    "changeOnBlur",
    "domRef",
  ],
  nu = [
    "disabled",
    "style",
    "prefixCls",
    "value",
    "prefix",
    "suffix",
    "addonBefore",
    "addonAfter",
    "className",
    "classNames",
  ],
  Ha = function (t, r) {
    return t || r.isEmpty() ? r.toString() : r.toNumber();
  },
  Wa = function (t) {
    var r = Mt(t);
    return r.isInvalidate() ? null : r;
  },
  ru = i.forwardRef(function (e, t) {
    var r = e.prefixCls,
      n = e.className,
      o = e.style,
      a = e.min,
      s = e.max,
      l = e.step,
      c = l === void 0 ? 1 : l,
      d = e.defaultValue,
      f = e.value,
      u = e.disabled,
      g = e.readOnly,
      h = e.upHandler,
      p = e.downHandler,
      b = e.keyboard,
      v = e.changeOnWheel,
      y = v === void 0 ? !1 : v,
      w = e.controls,
      E = w === void 0 ? !0 : w;
    e.classNames;
    var $ = e.stringMode,
      N = e.parser,
      M = e.formatter,
      R = e.precision,
      O = e.decimalSeparator,
      S = e.onChange,
      C = e.onInput,
      x = e.onPressEnter,
      k = e.onStep,
      T = e.changeOnBlur,
      I = T === void 0 ? !0 : T,
      D = e.domRef,
      j = wt(e, tu),
      P = "".concat(r, "-input"),
      _ = i.useRef(null),
      B = i.useState(!1),
      G = ke(B, 2),
      L = G[0],
      W = G[1],
      A = i.useRef(!1),
      J = i.useRef(!1),
      ue = i.useRef(!1),
      se = i.useState(function () {
        return Mt(f ?? d);
      }),
      le = ke(se, 2),
      U = le[0],
      ee = le[1];
    function de(ie) {
      f === void 0 && ee(ie);
    }
    var me = i.useCallback(
        function (ie, pe) {
          if (!pe) return R >= 0 ? R : Math.max(vn(ie), vn(c));
        },
        [R, c],
      ),
      Z = i.useCallback(
        function (ie) {
          var pe = String(ie);
          if (N) return N(pe);
          var Ne = pe;
          return (O && (Ne = Ne.replace(O, ".")), Ne.replace(/[^\w.-]+/g, ""));
        },
        [N, O],
      ),
      H = i.useRef(""),
      V = i.useCallback(
        function (ie, pe) {
          if (M) return M(ie, { userTyping: pe, input: String(H.current) });
          var Ne = typeof ie == "number" ? Wr(ie) : ie;
          if (!pe) {
            var Ce = me(Ne, pe);
            if (ea(Ne) && (O || Ce >= 0)) {
              var Fe = O || ".";
              Ne = Cr(Ne, Fe, Ce);
            }
          }
          return Ne;
        },
        [M, me, O],
      ),
      Q = i.useState(function () {
        var ie = d ?? f;
        return U.isInvalidate() && ["string", "number"].includes(Rt(ie))
          ? Number.isNaN(ie)
            ? ""
            : ie
          : V(U.toString(), !1);
      }),
      q = ke(Q, 2),
      ne = q[0],
      ge = q[1];
    H.current = ne;
    function Ke(ie, pe) {
      ge(V(ie.isInvalidate() ? ie.toString(!1) : ie.toString(!pe), pe));
    }
    var Oe = i.useMemo(
        function () {
          return Wa(s);
        },
        [s, R],
      ),
      X = i.useMemo(
        function () {
          return Wa(a);
        },
        [a, R],
      ),
      te = i.useMemo(
        function () {
          return !Oe || !U || U.isInvalidate() ? !1 : Oe.lessEquals(U);
        },
        [Oe, U],
      ),
      re = i.useMemo(
        function () {
          return !X || !U || U.isInvalidate() ? !1 : U.lessEquals(X);
        },
        [X, U],
      ),
      ve = Xd(_.current, L),
      he = ke(ve, 2),
      Ie = he[0],
      He = he[1],
      We = function (pe) {
        return Oe && !pe.lessEquals(Oe) ? Oe : X && !X.lessEquals(pe) ? X : null;
      },
      Ae = function (pe) {
        return !We(pe);
      },
      we = function (pe, Ne) {
        var Ce = pe,
          Fe = Ae(Ce) || Ce.isEmpty();
        if ((!Ce.isEmpty() && !Ne && ((Ce = We(Ce) || Ce), (Fe = !0)), !g && !u && Fe)) {
          var Ye = Ce.toString(),
            at = me(Ye, Ne);
          return (
            at >= 0 && ((Ce = Mt(Cr(Ye, ".", at))), Ae(Ce) || (Ce = Mt(Cr(Ye, ".", at, !0)))),
            Ce.equals(U) || (de(Ce), S?.(Ce.isEmpty() ? null : Ha($, Ce)), f === void 0 && Ke(Ce, Ne)),
            Ce
          );
        }
        return U;
      },
      ce = eu(),
      Y = function ie(pe) {
        if ((Ie(), (H.current = pe), ge(pe), !J.current)) {
          var Ne = Z(pe),
            Ce = Mt(Ne);
          Ce.isNaN() || we(Ce, !0);
        }
        (C?.(pe),
          ce(function () {
            var Fe = pe;
            (N || (Fe = pe.replace(/。/g, ".")), Fe !== pe && ie(Fe));
          }));
      },
      be = function () {
        J.current = !0;
      },
      ze = function () {
        ((J.current = !1), Y(_.current.value));
      },
      De = function (pe) {
        Y(pe.target.value);
      },
      fe = function (pe) {
        var Ne;
        if (!((pe && te) || (!pe && re))) {
          A.current = !1;
          var Ce = Mt(ue.current ? Fa(c) : c);
          pe || (Ce = Ce.negate());
          var Fe = (U || Mt(0)).add(Ce.toString()),
            Ye = we(Fe, !1);
          (k?.(Ha($, Ye), { offset: ue.current ? Fa(c) : c, type: pe ? "up" : "down" }),
            (Ne = _.current) === null || Ne === void 0 || Ne.focus());
        }
      },
      Ue = function (pe) {
        var Ne = Mt(Z(ne)),
          Ce;
        (Ne.isNaN() ? (Ce = we(U, pe)) : (Ce = we(Ne, pe)), f !== void 0 ? Ke(U, !1) : Ce.isNaN() || Ke(Ce, !1));
      },
      $e = function () {
        A.current = !0;
      },
      Ge = function (pe) {
        var Ne = pe.key,
          Ce = pe.shiftKey;
        ((A.current = !0),
          (ue.current = Ce),
          Ne === "Enter" && (J.current || (A.current = !1), Ue(!1), x?.(pe)),
          b !== !1 &&
            !J.current &&
            ["Up", "ArrowUp", "Down", "ArrowDown"].includes(Ne) &&
            (fe(Ne === "Up" || Ne === "ArrowUp"), pe.preventDefault()));
      },
      et = function () {
        ((A.current = !1), (ue.current = !1));
      };
    i.useEffect(function () {
      if (y && L) {
        var ie = function (Ce) {
            (fe(Ce.deltaY < 0), Ce.preventDefault());
          },
          pe = _.current;
        if (pe)
          return (
            pe.addEventListener("wheel", ie, { passive: !1 }),
            function () {
              return pe.removeEventListener("wheel", ie);
            }
          );
      }
    });
    var tt = function () {
      (I && Ue(!1), W(!1), (A.current = !1));
    };
    return (
      ro(
        function () {
          U.isInvalidate() || Ke(U, !1);
        },
        [R, M],
      ),
      ro(
        function () {
          var ie = Mt(f);
          ee(ie);
          var pe = Mt(Z(ne));
          (!ie.equals(pe) || !A.current || M) && Ke(ie, A.current);
        },
        [f],
      ),
      ro(
        function () {
          M && He();
        },
        [ne],
      ),
      i.createElement(
        "div",
        {
          ref: D,
          className: F(
            r,
            n,
            K(
              K(
                K(K(K({}, "".concat(r, "-focused"), L), "".concat(r, "-disabled"), u), "".concat(r, "-readonly"), g),
                "".concat(r, "-not-a-number"),
                U.isNaN(),
              ),
              "".concat(r, "-out-of-range"),
              !U.isInvalidate() && !Ae(U),
            ),
          ),
          style: o,
          onFocus: function () {
            W(!0);
          },
          onBlur: tt,
          onKeyDown: Ge,
          onKeyUp: et,
          onCompositionStart: be,
          onCompositionEnd: ze,
          onBeforeInput: $e,
        },
        E &&
          i.createElement(Zd, { prefixCls: r, upNode: h, downNode: p, upDisabled: te, downDisabled: re, onStep: fe }),
        i.createElement(
          "div",
          { className: "".concat(P, "-wrap") },
          i.createElement(
            "input",
            Se(
              {
                autoComplete: "off",
                role: "spinbutton",
                "aria-valuemin": a,
                "aria-valuemax": s,
                "aria-valuenow": U.isInvalidate() ? null : U.toString(),
                step: c,
              },
              j,
              { ref: $s(_, t), className: P, value: ne, onChange: De, disabled: u, readOnly: g },
            ),
          ),
        ),
      )
    );
  }),
  ou = i.forwardRef(function (e, t) {
    var r = e.disabled,
      n = e.style,
      o = e.prefixCls,
      a = o === void 0 ? "rc-input-number" : o,
      s = e.value,
      l = e.prefix,
      c = e.suffix,
      d = e.addonBefore,
      f = e.addonAfter,
      u = e.className,
      g = e.classNames,
      h = wt(e, nu),
      p = i.useRef(null),
      b = i.useRef(null),
      v = i.useRef(null),
      y = function (E) {
        v.current && mc(v.current, E);
      };
    return (
      i.useImperativeHandle(t, function () {
        return qd(v.current, { focus: y, nativeElement: p.current.nativeElement || b.current });
      }),
      i.createElement(
        fc,
        {
          className: u,
          triggerFocus: y,
          prefixCls: a,
          value: s,
          disabled: r,
          style: n,
          prefix: l,
          suffix: c,
          addonAfter: f,
          addonBefore: d,
          classNames: g,
          components: { affixWrapper: "div", groupWrapper: "div", wrapper: "div", groupAddon: "div" },
          ref: p,
        },
        i.createElement(ru, Se({ prefixCls: a, disabled: r, ref: v, domRef: b, className: g?.input }, h)),
      )
    );
  });
const au = (e) => {
    var t;
    const r = (t = e.handleVisible) !== null && t !== void 0 ? t : "auto",
      n = e.controlHeightSM - e.lineWidth * 2;
    return Object.assign(Object.assign({}, sl(e)), {
      controlWidth: 90,
      handleWidth: n,
      handleFontSize: e.fontSize / 2,
      handleVisible: r,
      handleActiveBg: e.colorFillAlter,
      handleBg: e.colorBgContainer,
      filledHandleBg: new rn(e.colorFillSecondary).onBackground(e.colorBgContainer).toHexString(),
      handleHoverColor: e.colorPrimary,
      handleBorderColor: e.colorBorder,
      handleOpacity: r === !0 ? 1 : 0,
      handleVisibleWidth: r === !0 ? n : 0,
    });
  },
  Ga = ({ componentCls: e, borderRadiusSM: t, borderRadiusLG: r }, n) => {
    const o = n === "lg" ? r : t;
    return {
      [`&-${n}`]: {
        [`${e}-handler-wrap`]: { borderStartEndRadius: o, borderEndEndRadius: o },
        [`${e}-handler-up`]: { borderStartEndRadius: o },
        [`${e}-handler-down`]: { borderEndEndRadius: o },
      },
    };
  },
  iu = (e) => {
    const {
      componentCls: t,
      lineWidth: r,
      lineType: n,
      borderRadius: o,
      inputFontSizeSM: a,
      inputFontSizeLG: s,
      controlHeightLG: l,
      controlHeightSM: c,
      colorError: d,
      paddingInlineSM: f,
      paddingBlockSM: u,
      paddingBlockLG: g,
      paddingInlineLG: h,
      colorIcon: p,
      motionDurationMid: b,
      handleHoverColor: v,
      handleOpacity: y,
      paddingInline: w,
      paddingBlock: E,
      handleBg: $,
      handleActiveBg: N,
      colorTextDisabled: M,
      borderRadiusSM: R,
      borderRadiusLG: O,
      controlWidth: S,
      handleBorderColor: C,
      filledHandleBg: x,
      lineHeightLG: k,
      calc: T,
    } = e;
    return [
      {
        [t]: Object.assign(
          Object.assign(
            Object.assign(
              Object.assign(
                Object.assign(
                  Object.assign(Object.assign(Object.assign({}, kt(e)), Qo(e)), {
                    display: "inline-block",
                    width: S,
                    margin: 0,
                    padding: 0,
                    borderRadius: o,
                  }),
                  pc(e, {
                    [`${t}-handler-wrap`]: {
                      background: $,
                      [`${t}-handler-down`]: { borderBlockStart: `${z(r)} ${n} ${C}` },
                    },
                  }),
                ),
                gc(e, {
                  [`${t}-handler-wrap`]: {
                    background: x,
                    [`${t}-handler-down`]: { borderBlockStart: `${z(r)} ${n} ${C}` },
                  },
                  "&:focus-within": { [`${t}-handler-wrap`]: { background: $ } },
                }),
              ),
              hc(e, {
                [`${t}-handler-wrap`]: {
                  background: $,
                  [`${t}-handler-down`]: { borderBlockStart: `${z(r)} ${n} ${C}` },
                },
              }),
            ),
            vc(e),
          ),
          {
            "&-rtl": { direction: "rtl", [`${t}-input`]: { direction: "rtl" } },
            "&-lg": {
              padding: 0,
              fontSize: s,
              lineHeight: k,
              borderRadius: O,
              [`input${t}-input`]: { height: T(l).sub(T(r).mul(2)).equal(), padding: `${z(g)} ${z(h)}` },
            },
            "&-sm": {
              padding: 0,
              fontSize: a,
              borderRadius: R,
              [`input${t}-input`]: { height: T(c).sub(T(r).mul(2)).equal(), padding: `${z(u)} ${z(f)}` },
            },
            "&-out-of-range": { [`${t}-input-wrap`]: { input: { color: d } } },
            "&-group": Object.assign(Object.assign(Object.assign({}, kt(e)), yc(e)), {
              "&-wrapper": Object.assign(
                Object.assign(
                  Object.assign(
                    {
                      display: "inline-block",
                      textAlign: "start",
                      verticalAlign: "top",
                      [`${t}-affix-wrapper`]: { width: "100%" },
                      "&-lg": { [`${t}-group-addon`]: { borderRadius: O, fontSize: e.fontSizeLG } },
                      "&-sm": { [`${t}-group-addon`]: { borderRadius: R } },
                    },
                    xc(e),
                  ),
                  Sc(e),
                ),
                {
                  [`&:not(${t}-compact-first-item):not(${t}-compact-last-item)${t}-compact-item`]: {
                    [`${t}, ${t}-group-addon`]: { borderRadius: 0 },
                  },
                  [`&:not(${t}-compact-last-item)${t}-compact-first-item`]: {
                    [`${t}, ${t}-group-addon`]: { borderStartEndRadius: 0, borderEndEndRadius: 0 },
                  },
                  [`&:not(${t}-compact-first-item)${t}-compact-last-item`]: {
                    [`${t}, ${t}-group-addon`]: { borderStartStartRadius: 0, borderEndStartRadius: 0 },
                  },
                },
              ),
            }),
            [`&-disabled ${t}-input`]: { cursor: "not-allowed" },
            [t]: {
              "&-input": Object.assign(
                Object.assign(
                  Object.assign(Object.assign({}, kt(e)), {
                    width: "100%",
                    padding: `${z(E)} ${z(w)}`,
                    textAlign: "start",
                    backgroundColor: "transparent",
                    border: 0,
                    borderRadius: o,
                    outline: 0,
                    transition: `all ${b} linear`,
                    appearance: "textfield",
                    fontSize: "inherit",
                  }),
                  bc(e.colorTextPlaceholder),
                ),
                {
                  '&[type="number"]::-webkit-inner-spin-button, &[type="number"]::-webkit-outer-spin-button': {
                    margin: 0,
                    appearance: "none",
                  },
                },
              ),
            },
            [`&:hover ${t}-handler-wrap, &-focused ${t}-handler-wrap`]: { width: e.handleWidth, opacity: 1 },
          },
        ),
      },
      {
        [t]: Object.assign(
          Object.assign(
            Object.assign(
              {
                [`${t}-handler-wrap`]: {
                  position: "absolute",
                  insetBlockStart: 0,
                  insetInlineEnd: 0,
                  width: e.handleVisibleWidth,
                  opacity: y,
                  height: "100%",
                  borderStartStartRadius: 0,
                  borderStartEndRadius: o,
                  borderEndEndRadius: o,
                  borderEndStartRadius: 0,
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "stretch",
                  transition: `all ${b}`,
                  overflow: "hidden",
                  [`${t}-handler`]: {
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flex: "auto",
                    height: "40%",
                    [`
              ${t}-handler-up-inner,
              ${t}-handler-down-inner
            `]: { marginInlineEnd: 0, fontSize: e.handleFontSize },
                  },
                },
                [`${t}-handler`]: {
                  height: "50%",
                  overflow: "hidden",
                  color: p,
                  fontWeight: "bold",
                  lineHeight: 0,
                  textAlign: "center",
                  cursor: "pointer",
                  borderInlineStart: `${z(r)} ${n} ${C}`,
                  transition: `all ${b} linear`,
                  "&:active": { background: N },
                  "&:hover": {
                    height: "60%",
                    [`
              ${t}-handler-up-inner,
              ${t}-handler-down-inner
            `]: { color: v },
                  },
                  "&-up-inner, &-down-inner": Object.assign(Object.assign({}, Vi()), {
                    color: p,
                    transition: `all ${b} linear`,
                    userSelect: "none",
                  }),
                },
                [`${t}-handler-up`]: { borderStartEndRadius: o },
                [`${t}-handler-down`]: { borderEndEndRadius: o },
              },
              Ga(e, "lg"),
            ),
            Ga(e, "sm"),
          ),
          {
            "&-disabled, &-readonly": {
              [`${t}-handler-wrap`]: { display: "none" },
              [`${t}-input`]: { color: "inherit" },
            },
            [`
          ${t}-handler-up-disabled,
          ${t}-handler-down-disabled
        `]: { cursor: "not-allowed" },
            [`
          ${t}-handler-up-disabled:hover &-handler-up-inner,
          ${t}-handler-down-disabled:hover &-handler-down-inner
        `]: { color: M },
          },
        ),
      },
    ];
  },
  lu = (e) => {
    const {
      componentCls: t,
      paddingBlock: r,
      paddingInline: n,
      inputAffixPadding: o,
      controlWidth: a,
      borderRadiusLG: s,
      borderRadiusSM: l,
      paddingInlineLG: c,
      paddingInlineSM: d,
      paddingBlockLG: f,
      paddingBlockSM: u,
      motionDurationMid: g,
    } = e;
    return {
      [`${t}-affix-wrapper`]: Object.assign(Object.assign({ [`input${t}-input`]: { padding: `${z(r)} 0` } }, Qo(e)), {
        position: "relative",
        display: "inline-flex",
        alignItems: "center",
        width: a,
        padding: 0,
        paddingInlineStart: n,
        "&-lg": { borderRadius: s, paddingInlineStart: c, [`input${t}-input`]: { padding: `${z(f)} 0` } },
        "&-sm": { borderRadius: l, paddingInlineStart: d, [`input${t}-input`]: { padding: `${z(u)} 0` } },
        [`&:not(${t}-disabled):hover`]: { zIndex: 1 },
        "&-focused, &:focus": { zIndex: 1 },
        [`&-disabled > ${t}-disabled`]: { background: "transparent" },
        [`> div${t}`]: {
          width: "100%",
          border: "none",
          outline: "none",
          [`&${t}-focused`]: { boxShadow: "none !important" },
        },
        "&::before": { display: "inline-block", width: 0, visibility: "hidden", content: '"\\a0"' },
        [`${t}-handler-wrap`]: { zIndex: 2 },
        [t]: {
          position: "static",
          color: "inherit",
          "&-prefix, &-suffix": { display: "flex", flex: "none", alignItems: "center", pointerEvents: "none" },
          "&-prefix": { marginInlineEnd: o },
          "&-suffix": {
            insetBlockStart: 0,
            insetInlineEnd: 0,
            height: "100%",
            marginInlineEnd: n,
            marginInlineStart: o,
            transition: `margin ${g}`,
          },
        },
        [`&:hover ${t}-handler-wrap, &-focused ${t}-handler-wrap`]: { width: e.handleWidth, opacity: 1 },
        [`&:not(${t}-affix-wrapper-without-controls):hover ${t}-suffix`]: {
          marginInlineEnd: e.calc(e.handleWidth).add(n).equal(),
        },
      }),
      [`${t}-underlined`]: { borderRadius: 0 },
    };
  },
  su = Jt(
    "InputNumber",
    (e) => {
      const t = zt(e, cl(e));
      return [iu(t), lu(t), zs(t)];
    },
    au,
    { unitless: { handleOpacity: !0 }, resetFont: !1 },
  );
var cu = function (e, t) {
  var r = {};
  for (var n in e) Object.prototype.hasOwnProperty.call(e, n) && t.indexOf(n) < 0 && (r[n] = e[n]);
  if (e != null && typeof Object.getOwnPropertySymbols == "function")
    for (var o = 0, n = Object.getOwnPropertySymbols(e); o < n.length; o++)
      t.indexOf(n[o]) < 0 && Object.prototype.propertyIsEnumerable.call(e, n[o]) && (r[n[o]] = e[n[o]]);
  return r;
};
const El = i.forwardRef((e, t) => {
    const { getPrefixCls: r, direction: n } = i.useContext(At),
      o = i.useRef(null);
    i.useImperativeHandle(t, () => o.current);
    const {
        className: a,
        rootClassName: s,
        size: l,
        disabled: c,
        prefixCls: d,
        addonBefore: f,
        addonAfter: u,
        prefix: g,
        suffix: h,
        bordered: p,
        readOnly: b,
        status: v,
        controls: y,
        variant: w,
      } = e,
      E = cu(e, [
        "className",
        "rootClassName",
        "size",
        "disabled",
        "prefixCls",
        "addonBefore",
        "addonAfter",
        "prefix",
        "suffix",
        "bordered",
        "readOnly",
        "status",
        "controls",
        "variant",
      ]),
      $ = r("input-number", d),
      N = Fr($),
      [M, R, O] = su($, N),
      { compactSize: S, compactItemClassnames: C } = Yi($, n);
    let x = i.createElement(Gd, { className: `${$}-handler-up-inner` }),
      k = i.createElement(tl, { className: `${$}-handler-down-inner` });
    const T = typeof y == "boolean" ? y : void 0;
    typeof y == "object" &&
      ((x = typeof y.upIcon > "u" ? x : i.createElement("span", { className: `${$}-handler-up-inner` }, y.upIcon)),
      (k =
        typeof y.downIcon > "u" ? k : i.createElement("span", { className: `${$}-handler-down-inner` }, y.downIcon)));
    const { hasFeedback: I, status: D, isFormItemInput: j, feedbackIcon: P } = i.useContext(As),
      _ = Ys(D, v),
      B = Ar((U) => {
        var ee;
        return (ee = l ?? S) !== null && ee !== void 0 ? ee : U;
      }),
      G = i.useContext(Ns),
      L = c ?? G,
      [W, A] = Oc("inputNumber", w, p),
      J = I && i.createElement(i.Fragment, null, P),
      ue = F(
        { [`${$}-lg`]: B === "large", [`${$}-sm`]: B === "small", [`${$}-rtl`]: n === "rtl", [`${$}-in-form-item`]: j },
        R,
      ),
      se = `${$}-group`,
      le = i.createElement(
        ou,
        Object.assign(
          {
            ref: o,
            disabled: L,
            className: F(O, N, a, s, C),
            upHandler: x,
            downHandler: k,
            prefixCls: $,
            readOnly: b,
            controls: T,
            prefix: g,
            suffix: J || h,
            addonBefore: f && i.createElement(xo, { form: !0, space: !0 }, f),
            addonAfter: u && i.createElement(xo, { form: !0, space: !0 }, u),
            classNames: {
              input: ue,
              variant: F({ [`${$}-${W}`]: A }, ka($, _, I)),
              affixWrapper: F(
                {
                  [`${$}-affix-wrapper-sm`]: B === "small",
                  [`${$}-affix-wrapper-lg`]: B === "large",
                  [`${$}-affix-wrapper-rtl`]: n === "rtl",
                  [`${$}-affix-wrapper-without-controls`]: y === !1 || L || b,
                },
                R,
              ),
              wrapper: F({ [`${se}-rtl`]: n === "rtl" }, R),
              groupWrapper: F(
                {
                  [`${$}-group-wrapper-sm`]: B === "small",
                  [`${$}-group-wrapper-lg`]: B === "large",
                  [`${$}-group-wrapper-rtl`]: n === "rtl",
                  [`${$}-group-wrapper-${W}`]: A,
                },
                ka(`${$}-group-wrapper`, _, I),
                R,
              ),
            },
          },
          E,
        ),
      );
    return M(le);
  }),
  Il = El,
  du = (e) =>
    i.createElement(
      Ui,
      { theme: { components: { InputNumber: { handleVisible: !0 } } } },
      i.createElement(El, Object.assign({}, e)),
    );
Il._InternalPanelDoNotUseOrYouWillBeFired = du;
var uu = function (e, t) {
  var r = {};
  for (var n in e) Object.prototype.hasOwnProperty.call(e, n) && t.indexOf(n) < 0 && (r[n] = e[n]);
  if (e != null && typeof Object.getOwnPropertySymbols == "function")
    for (var o = 0, n = Object.getOwnPropertySymbols(e); o < n.length; o++)
      t.indexOf(n[o]) < 0 && Object.prototype.propertyIsEnumerable.call(e, n[o]) && (r[n[o]] = e[n[o]]);
  return r;
};
const kl = (e) => {
  const { getPopupContainer: t, getPrefixCls: r, direction: n } = i.useContext(At),
    {
      prefixCls: o,
      type: a = "default",
      danger: s,
      disabled: l,
      loading: c,
      onClick: d,
      htmlType: f,
      children: u,
      className: g,
      menu: h,
      arrow: p,
      autoFocus: b,
      overlay: v,
      trigger: y,
      align: w,
      open: E,
      onOpenChange: $,
      placement: N,
      getPopupContainer: M,
      href: R,
      icon: O = i.createElement(dl, null),
      title: S,
      buttonsRender: C = (me) => me,
      mouseEnterDelay: x,
      mouseLeaveDelay: k,
      overlayClassName: T,
      overlayStyle: I,
      destroyOnHidden: D,
      destroyPopupOnHide: j,
      dropdownRender: P,
      popupRender: _,
    } = e,
    B = uu(e, [
      "prefixCls",
      "type",
      "danger",
      "disabled",
      "loading",
      "onClick",
      "htmlType",
      "children",
      "className",
      "menu",
      "arrow",
      "autoFocus",
      "overlay",
      "trigger",
      "align",
      "open",
      "onOpenChange",
      "placement",
      "getPopupContainer",
      "href",
      "icon",
      "title",
      "buttonsRender",
      "mouseEnterDelay",
      "mouseLeaveDelay",
      "overlayClassName",
      "overlayStyle",
      "destroyOnHidden",
      "destroyPopupOnHide",
      "dropdownRender",
      "popupRender",
    ]),
    G = r("dropdown", o),
    L = `${G}-button`,
    A = {
      menu: h,
      arrow: p,
      autoFocus: b,
      align: w,
      disabled: l,
      trigger: l ? [] : y,
      onOpenChange: $,
      getPopupContainer: M || t,
      mouseEnterDelay: x,
      mouseLeaveDelay: k,
      overlayClassName: T,
      overlayStyle: I,
      destroyOnHidden: D,
      popupRender: _ || P,
    },
    { compactSize: J, compactItemClassnames: ue } = Yi(G, n),
    se = F(L, ue, g);
  ("destroyPopupOnHide" in e && (A.destroyPopupOnHide = j),
    "overlay" in e && (A.overlay = v),
    "open" in e && (A.open = E),
    "placement" in e ? (A.placement = N) : (A.placement = n === "rtl" ? "bottomLeft" : "bottomRight"));
  const le = i.createElement(
      Pn,
      { type: a, danger: s, disabled: l, loading: c, onClick: d, htmlType: f, href: R, title: S },
      u,
    ),
    U = i.createElement(Pn, { type: a, danger: s, icon: O }),
    [ee, de] = C([le, U]);
  return i.createElement(
    Xe.Compact,
    Object.assign({ className: se, size: J, block: !0 }, B),
    ee,
    i.createElement(Hr, Object.assign({}, A), de),
  );
};
kl.__ANT_BUTTON = !0;
const ta = Hr;
ta.Button = kl;
var fu = {
    icon: {
      tag: "svg",
      attrs: { viewBox: "64 64 896 896", focusable: "false" },
      children: [
        {
          tag: "path",
          attrs: {
            d: "M272.9 512l265.4-339.1c4.1-5.2.4-12.9-6.3-12.9h-77.3c-4.9 0-9.6 2.3-12.6 6.1L186.8 492.3a31.99 31.99 0 000 39.5l255.3 326.1c3 3.9 7.7 6.1 12.6 6.1H532c6.7 0 10.4-7.7 6.3-12.9L272.9 512zm304 0l265.4-339.1c4.1-5.2.4-12.9-6.3-12.9h-77.3c-4.9 0-9.6 2.3-12.6 6.1L490.8 492.3a31.99 31.99 0 000 39.5l255.3 326.1c3 3.9 7.7 6.1 12.6 6.1H836c6.7 0 10.4-7.7 6.3-12.9L576.9 512z",
          },
        },
      ],
    },
    name: "double-left",
    theme: "outlined",
  },
  mu = function (t, r) {
    return i.createElement($t, Se({}, t, { ref: r, icon: fu }));
  },
  Va = i.forwardRef(mu),
  pu = {
    icon: {
      tag: "svg",
      attrs: { viewBox: "64 64 896 896", focusable: "false" },
      children: [
        {
          tag: "path",
          attrs: {
            d: "M533.2 492.3L277.9 166.1c-3-3.9-7.7-6.1-12.6-6.1H188c-6.7 0-10.4 7.7-6.3 12.9L447.1 512 181.7 851.1A7.98 7.98 0 00188 864h77.3c4.9 0 9.6-2.3 12.6-6.1l255.3-326.1c9.1-11.7 9.1-27.9 0-39.5zm304 0L581.9 166.1c-3-3.9-7.7-6.1-12.6-6.1H492c-6.7 0-10.4 7.7-6.3 12.9L751.1 512 485.7 851.1A7.98 7.98 0 00492 864h77.3c4.9 0 9.6-2.3 12.6-6.1l255.3-326.1c9.1-11.7 9.1-27.9 0-39.5z",
          },
        },
      ],
    },
    name: "double-right",
    theme: "outlined",
  },
  gu = function (t, r) {
    return i.createElement($t, Se({}, t, { ref: r, icon: pu }));
  },
  Ua = i.forwardRef(gu),
  hu = {
    items_per_page: "条/页",
    jump_to: "跳至",
    jump_to_confirm: "确定",
    page: "页",
    prev_page: "上一页",
    next_page: "下一页",
    prev_5: "向前 5 页",
    next_5: "向后 5 页",
    prev_3: "向前 3 页",
    next_3: "向后 3 页",
    page_size: "页码",
  },
  vu = [10, 20, 50, 100],
  bu = function (t) {
    var r = t.pageSizeOptions,
      n = r === void 0 ? vu : r,
      o = t.locale,
      a = t.changeSize,
      s = t.pageSize,
      l = t.goButton,
      c = t.quickGo,
      d = t.rootPrefixCls,
      f = t.disabled,
      u = t.buildOptionText,
      g = t.showSizeChanger,
      h = t.sizeChangerRender,
      p = oe.useState(""),
      b = ke(p, 2),
      v = b[0],
      y = b[1],
      w = function () {
        return !v || Number.isNaN(v) ? void 0 : Number(v);
      },
      E =
        typeof u == "function"
          ? u
          : function (k) {
              return "".concat(k, " ").concat(o.items_per_page);
            },
      $ = function (T) {
        y(T.target.value);
      },
      N = function (T) {
        l ||
          v === "" ||
          (y(""),
          !(
            T.relatedTarget &&
            (T.relatedTarget.className.indexOf("".concat(d, "-item-link")) >= 0 ||
              T.relatedTarget.className.indexOf("".concat(d, "-item")) >= 0)
          ) && c?.(w()));
      },
      M = function (T) {
        v !== "" && (T.keyCode === lt.ENTER || T.type === "click") && (y(""), c?.(w()));
      },
      R = function () {
        return n.some(function (T) {
          return T.toString() === s.toString();
        })
          ? n
          : n.concat([s]).sort(function (T, I) {
              var D = Number.isNaN(Number(T)) ? 0 : Number(T),
                j = Number.isNaN(Number(I)) ? 0 : Number(I);
              return D - j;
            });
      },
      O = "".concat(d, "-options");
    if (!g && !c) return null;
    var S = null,
      C = null,
      x = null;
    return (
      g &&
        h &&
        (S = h({
          disabled: f,
          size: s,
          onSizeChange: function (T) {
            a?.(Number(T));
          },
          "aria-label": o.page_size,
          className: "".concat(O, "-size-changer"),
          options: R().map(function (k) {
            return { label: E(k), value: k };
          }),
        })),
      c &&
        (l &&
          (x =
            typeof l == "boolean"
              ? oe.createElement(
                  "button",
                  {
                    type: "button",
                    onClick: M,
                    onKeyUp: M,
                    disabled: f,
                    className: "".concat(O, "-quick-jumper-button"),
                  },
                  o.jump_to_confirm,
                )
              : oe.createElement("span", { onClick: M, onKeyUp: M }, l)),
        (C = oe.createElement(
          "div",
          { className: "".concat(O, "-quick-jumper") },
          o.jump_to,
          oe.createElement("input", {
            disabled: f,
            type: "text",
            value: v,
            onChange: $,
            onKeyUp: M,
            onBlur: N,
            "aria-label": o.page,
          }),
          o.page,
          x,
        ))),
      oe.createElement("li", { className: O }, S, C)
    );
  },
  Yn = function (t) {
    var r = t.rootPrefixCls,
      n = t.page,
      o = t.active,
      a = t.className,
      s = t.showTitle,
      l = t.onClick,
      c = t.onKeyPress,
      d = t.itemRender,
      f = "".concat(r, "-item"),
      u = F(f, "".concat(f, "-").concat(n), K(K({}, "".concat(f, "-active"), o), "".concat(f, "-disabled"), !n), a),
      g = function () {
        l(n);
      },
      h = function (v) {
        c(v, l, n);
      },
      p = d(n, "page", oe.createElement("a", { rel: "nofollow" }, n));
    return p
      ? oe.createElement("li", { title: s ? String(n) : null, className: u, onClick: g, onKeyDown: h, tabIndex: 0 }, p)
      : null;
  },
  yu = function (t, r, n) {
    return n;
  };
function qa() {}
function Xa(e) {
  var t = Number(e);
  return typeof t == "number" && !Number.isNaN(t) && isFinite(t) && Math.floor(t) === t;
}
function gn(e, t, r) {
  var n = typeof e > "u" ? t : e;
  return Math.floor((r - 1) / n) + 1;
}
var xu = function (t) {
  var r = t.prefixCls,
    n = r === void 0 ? "rc-pagination" : r,
    o = t.selectPrefixCls,
    a = o === void 0 ? "rc-select" : o,
    s = t.className,
    l = t.current,
    c = t.defaultCurrent,
    d = c === void 0 ? 1 : c,
    f = t.total,
    u = f === void 0 ? 0 : f,
    g = t.pageSize,
    h = t.defaultPageSize,
    p = h === void 0 ? 10 : h,
    b = t.onChange,
    v = b === void 0 ? qa : b,
    y = t.hideOnSinglePage,
    w = t.align,
    E = t.showPrevNextJumpers,
    $ = E === void 0 ? !0 : E,
    N = t.showQuickJumper,
    M = t.showLessItems,
    R = t.showTitle,
    O = R === void 0 ? !0 : R,
    S = t.onShowSizeChange,
    C = S === void 0 ? qa : S,
    x = t.locale,
    k = x === void 0 ? hu : x,
    T = t.style,
    I = t.totalBoundaryShowSizeChanger,
    D = I === void 0 ? 50 : I,
    j = t.disabled,
    P = t.simple,
    _ = t.showTotal,
    B = t.showSizeChanger,
    G = B === void 0 ? u > D : B,
    L = t.sizeChangerRender,
    W = t.pageSizeOptions,
    A = t.itemRender,
    J = A === void 0 ? yu : A,
    ue = t.jumpPrevIcon,
    se = t.jumpNextIcon,
    le = t.prevIcon,
    U = t.nextIcon,
    ee = oe.useRef(null),
    de = ar(10, { value: g, defaultValue: p }),
    me = ke(de, 2),
    Z = me[0],
    H = me[1],
    V = ar(1, {
      value: l,
      defaultValue: d,
      postState: function (_e) {
        return Math.max(1, Math.min(_e, gn(void 0, Z, u)));
      },
    }),
    Q = ke(V, 2),
    q = Q[0],
    ne = Q[1],
    ge = oe.useState(q),
    Ke = ke(ge, 2),
    Oe = Ke[0],
    X = Ke[1];
  i.useEffect(
    function () {
      X(q);
    },
    [q],
  );
  var te = Math.max(1, q - (M ? 3 : 5)),
    re = Math.min(gn(void 0, Z, u), q + (M ? 3 : 5));
  function ve(ye, _e) {
    var qe =
      ye || oe.createElement("button", { type: "button", "aria-label": _e, className: "".concat(n, "-item-link") });
    return (typeof ye == "function" && (qe = oe.createElement(ye, ae({}, t))), qe);
  }
  function he(ye) {
    var _e = ye.target.value,
      qe = gn(void 0, Z, u),
      jt;
    return (
      _e === "" ? (jt = _e) : Number.isNaN(Number(_e)) ? (jt = Oe) : _e >= qe ? (jt = qe) : (jt = Number(_e)),
      jt
    );
  }
  function Ie(ye) {
    return Xa(ye) && ye !== q && Xa(u) && u > 0;
  }
  var He = u > Z ? N : !1;
  function We(ye) {
    (ye.keyCode === lt.UP || ye.keyCode === lt.DOWN) && ye.preventDefault();
  }
  function Ae(ye) {
    var _e = he(ye);
    switch ((_e !== Oe && X(_e), ye.keyCode)) {
      case lt.ENTER:
        Y(_e);
        break;
      case lt.UP:
        Y(_e - 1);
        break;
      case lt.DOWN:
        Y(_e + 1);
        break;
    }
  }
  function we(ye) {
    Y(he(ye));
  }
  function ce(ye) {
    var _e = gn(ye, Z, u),
      qe = q > _e && _e !== 0 ? _e : q;
    (H(ye), X(qe), C?.(q, ye), ne(qe), v?.(qe, ye));
  }
  function Y(ye) {
    if (Ie(ye) && !j) {
      var _e = gn(void 0, Z, u),
        qe = ye;
      return (ye > _e ? (qe = _e) : ye < 1 && (qe = 1), qe !== Oe && X(qe), ne(qe), v?.(qe, Z), qe);
    }
    return q;
  }
  var be = q > 1,
    ze = q < gn(void 0, Z, u);
  function De() {
    be && Y(q - 1);
  }
  function fe() {
    ze && Y(q + 1);
  }
  function Ue() {
    Y(te);
  }
  function $e() {
    Y(re);
  }
  function Ge(ye, _e) {
    if (ye.key === "Enter" || ye.charCode === lt.ENTER || ye.keyCode === lt.ENTER) {
      for (var qe = arguments.length, jt = new Array(qe > 2 ? qe - 2 : 0), Nn = 2; Nn < qe; Nn++)
        jt[Nn - 2] = arguments[Nn];
      _e.apply(void 0, jt);
    }
  }
  function et(ye) {
    Ge(ye, De);
  }
  function tt(ye) {
    Ge(ye, fe);
  }
  function ie(ye) {
    Ge(ye, Ue);
  }
  function pe(ye) {
    Ge(ye, $e);
  }
  function Ne(ye) {
    var _e = J(ye, "prev", ve(le, "prev page"));
    return oe.isValidElement(_e) ? oe.cloneElement(_e, { disabled: !be }) : _e;
  }
  function Ce(ye) {
    var _e = J(ye, "next", ve(U, "next page"));
    return oe.isValidElement(_e) ? oe.cloneElement(_e, { disabled: !ze }) : _e;
  }
  function Fe(ye) {
    (ye.type === "click" || ye.keyCode === lt.ENTER) && Y(Oe);
  }
  var Ye = null,
    at = ir(t, { aria: !0, data: !0 }),
    it =
      _ &&
      oe.createElement(
        "li",
        { className: "".concat(n, "-total-text") },
        _(u, [u === 0 ? 0 : (q - 1) * Z + 1, q * Z > u ? u : q * Z]),
      ),
    nt = null,
    Te = gn(void 0, Z, u);
  if (y && u <= Z) return null;
  var Ze = [],
    yt = { rootPrefixCls: n, onClick: Y, onKeyPress: Ge, showTitle: O, itemRender: J, page: -1 },
    Nt = q - 1 > 0 ? q - 1 : 0,
    Wn = q + 1 < Te ? q + 1 : Te,
    Ht = N && N.goButton,
    Gn = Rt(P) === "object" ? P.readOnly : !P,
    xe = Ht,
    Be = null;
  P &&
    (Ht &&
      (typeof Ht == "boolean"
        ? (xe = oe.createElement("button", { type: "button", onClick: Fe, onKeyUp: Fe }, k.jump_to_confirm))
        : (xe = oe.createElement("span", { onClick: Fe, onKeyUp: Fe }, Ht)),
      (xe = oe.createElement(
        "li",
        { title: O ? "".concat(k.jump_to).concat(q, "/").concat(Te) : null, className: "".concat(n, "-simple-pager") },
        xe,
      ))),
    (Be = oe.createElement(
      "li",
      { title: O ? "".concat(q, "/").concat(Te) : null, className: "".concat(n, "-simple-pager") },
      Gn
        ? Oe
        : oe.createElement("input", {
            type: "text",
            "aria-label": k.jump_to,
            value: Oe,
            disabled: j,
            onKeyDown: We,
            onKeyUp: Ae,
            onChange: Ae,
            onBlur: we,
            size: 3,
          }),
      oe.createElement("span", { className: "".concat(n, "-slash") }, "/"),
      Te,
    )));
  var Re = M ? 1 : 2;
  if (Te <= 3 + Re * 2) {
    Te ||
      Ze.push(oe.createElement(Yn, Se({}, yt, { key: "noPager", page: 1, className: "".concat(n, "-item-disabled") })));
    for (var Ve = 1; Ve <= Te; Ve += 1)
      Ze.push(oe.createElement(Yn, Se({}, yt, { key: Ve, page: Ve, active: q === Ve })));
  } else {
    var dt = M ? k.prev_3 : k.prev_5,
      pt = M ? k.next_3 : k.next_5,
      gt = J(te, "jump-prev", ve(ue, "prev page")),
      rt = J(re, "jump-next", ve(se, "next page"));
    $ &&
      ((Ye = gt
        ? oe.createElement(
            "li",
            {
              title: O ? dt : null,
              key: "prev",
              onClick: Ue,
              tabIndex: 0,
              onKeyDown: ie,
              className: F("".concat(n, "-jump-prev"), K({}, "".concat(n, "-jump-prev-custom-icon"), !!ue)),
            },
            gt,
          )
        : null),
      (nt = rt
        ? oe.createElement(
            "li",
            {
              title: O ? pt : null,
              key: "next",
              onClick: $e,
              tabIndex: 0,
              onKeyDown: pe,
              className: F("".concat(n, "-jump-next"), K({}, "".concat(n, "-jump-next-custom-icon"), !!se)),
            },
            rt,
          )
        : null));
    var Vn = Math.max(1, q - Re),
      wn = Math.min(q + Re, Te);
    (q - 1 <= Re && (wn = 1 + Re * 2), Te - q <= Re && (Vn = Te - Re * 2));
    for (var fn = Vn; fn <= wn; fn += 1)
      Ze.push(oe.createElement(Yn, Se({}, yt, { key: fn, page: fn, active: q === fn })));
    if (
      (q - 1 >= Re * 2 &&
        q !== 3 &&
        ((Ze[0] = oe.cloneElement(Ze[0], {
          className: F("".concat(n, "-item-after-jump-prev"), Ze[0].props.className),
        })),
        Ze.unshift(Ye)),
      Te - q >= Re * 2 && q !== Te - 2)
    ) {
      var Un = Ze[Ze.length - 1];
      ((Ze[Ze.length - 1] = oe.cloneElement(Un, {
        className: F("".concat(n, "-item-before-jump-next"), Un.props.className),
      })),
        Ze.push(nt));
    }
    (Vn !== 1 && Ze.unshift(oe.createElement(Yn, Se({}, yt, { key: 1, page: 1 }))),
      wn !== Te && Ze.push(oe.createElement(Yn, Se({}, yt, { key: Te, page: Te }))));
  }
  var Wt = Ne(Nt);
  if (Wt) {
    var Bt = !be || !Te;
    Wt = oe.createElement(
      "li",
      {
        title: O ? k.prev_page : null,
        onClick: De,
        tabIndex: Bt ? null : 0,
        onKeyDown: et,
        className: F("".concat(n, "-prev"), K({}, "".concat(n, "-disabled"), Bt)),
        "aria-disabled": Bt,
      },
      Wt,
    );
  }
  var $n = Ce(Wn);
  if ($n) {
    var Zt, qn;
    (P ? ((Zt = !ze), (qn = be ? 0 : null)) : ((Zt = !ze || !Te), (qn = Zt ? null : 0)),
      ($n = oe.createElement(
        "li",
        {
          title: O ? k.next_page : null,
          onClick: fe,
          tabIndex: qn,
          onKeyDown: tt,
          className: F("".concat(n, "-next"), K({}, "".concat(n, "-disabled"), Zt)),
          "aria-disabled": Zt,
        },
        $n,
      )));
  }
  var fr = F(
    n,
    s,
    K(
      K(
        K(
          K(K({}, "".concat(n, "-start"), w === "start"), "".concat(n, "-center"), w === "center"),
          "".concat(n, "-end"),
          w === "end",
        ),
        "".concat(n, "-simple"),
        P,
      ),
      "".concat(n, "-disabled"),
      j,
    ),
  );
  return oe.createElement(
    "ul",
    Se({ className: fr, style: T, ref: ee }, at),
    it,
    Wt,
    P ? Be : Ze,
    $n,
    oe.createElement(bu, {
      locale: k,
      rootPrefixCls: n,
      disabled: j,
      selectPrefixCls: a,
      changeSize: ce,
      pageSize: Z,
      pageSizeOptions: W,
      quickGo: He ? Y : null,
      goButton: xe,
      showSizeChanger: G,
      sizeChangerRender: L,
    }),
  );
};
const Su = (e) => {
    const { componentCls: t } = e;
    return {
      [`${t}-disabled`]: {
        "&, &:hover": {
          cursor: "not-allowed",
          [`${t}-item-link`]: { color: e.colorTextDisabled, cursor: "not-allowed" },
        },
        "&:focus-visible": {
          cursor: "not-allowed",
          [`${t}-item-link`]: { color: e.colorTextDisabled, cursor: "not-allowed" },
        },
      },
      [`&${t}-disabled`]: {
        cursor: "not-allowed",
        [`${t}-item`]: {
          cursor: "not-allowed",
          backgroundColor: "transparent",
          "&:hover, &:active": { backgroundColor: "transparent" },
          a: { color: e.colorTextDisabled, backgroundColor: "transparent", border: "none", cursor: "not-allowed" },
          "&-active": {
            borderColor: e.colorBorder,
            backgroundColor: e.itemActiveBgDisabled,
            "&:hover, &:active": { backgroundColor: e.itemActiveBgDisabled },
            a: { color: e.itemActiveColorDisabled },
          },
        },
        [`${t}-item-link`]: {
          color: e.colorTextDisabled,
          cursor: "not-allowed",
          "&:hover, &:active": { backgroundColor: "transparent" },
          [`${t}-simple&`]: { backgroundColor: "transparent", "&:hover, &:active": { backgroundColor: "transparent" } },
        },
        [`${t}-simple-pager`]: { color: e.colorTextDisabled },
        [`${t}-jump-prev, ${t}-jump-next`]: {
          [`${t}-item-link-icon`]: { opacity: 0 },
          [`${t}-item-ellipsis`]: { opacity: 1 },
        },
      },
    };
  },
  Cu = (e) => {
    const { componentCls: t } = e;
    return {
      [`&${t}-mini ${t}-total-text, &${t}-mini ${t}-simple-pager`]: {
        height: e.itemSizeSM,
        lineHeight: z(e.itemSizeSM),
      },
      [`&${t}-mini ${t}-item`]: {
        minWidth: e.itemSizeSM,
        height: e.itemSizeSM,
        margin: 0,
        lineHeight: z(e.calc(e.itemSizeSM).sub(2).equal()),
      },
      [`&${t}-mini ${t}-prev, &${t}-mini ${t}-next`]: {
        minWidth: e.itemSizeSM,
        height: e.itemSizeSM,
        margin: 0,
        lineHeight: z(e.itemSizeSM),
      },
      [`&${t}-mini:not(${t}-disabled)`]: {
        [`${t}-prev, ${t}-next`]: {
          [`&:hover ${t}-item-link`]: { backgroundColor: e.colorBgTextHover },
          [`&:active ${t}-item-link`]: { backgroundColor: e.colorBgTextActive },
          [`&${t}-disabled:hover ${t}-item-link`]: { backgroundColor: "transparent" },
        },
      },
      [`
    &${t}-mini ${t}-prev ${t}-item-link,
    &${t}-mini ${t}-next ${t}-item-link
    `]: {
        backgroundColor: "transparent",
        borderColor: "transparent",
        "&::after": { height: e.itemSizeSM, lineHeight: z(e.itemSizeSM) },
      },
      [`&${t}-mini ${t}-jump-prev, &${t}-mini ${t}-jump-next`]: {
        height: e.itemSizeSM,
        marginInlineEnd: 0,
        lineHeight: z(e.itemSizeSM),
      },
      [`&${t}-mini ${t}-options`]: {
        marginInlineStart: e.paginationMiniOptionsMarginInlineStart,
        "&-size-changer": { top: e.miniOptionsSizeChangerTop },
        "&-quick-jumper": {
          height: e.itemSizeSM,
          lineHeight: z(e.itemSizeSM),
          input: Object.assign(Object.assign({}, $c(e)), {
            width: e.paginationMiniQuickJumperInputWidth,
            height: e.controlHeightSM,
          }),
        },
      },
    };
  },
  wu = (e) => {
    const { componentCls: t } = e;
    return {
      [`&${t}-simple`]: {
        [`${t}-prev, ${t}-next`]: {
          height: e.itemSize,
          lineHeight: z(e.itemSize),
          verticalAlign: "top",
          [`${t}-item-link`]: {
            height: e.itemSize,
            backgroundColor: "transparent",
            border: 0,
            "&:hover": { backgroundColor: e.colorBgTextHover },
            "&:active": { backgroundColor: e.colorBgTextActive },
            "&::after": { height: e.itemSize, lineHeight: z(e.itemSize) },
          },
        },
        [`${t}-simple-pager`]: {
          display: "inline-flex",
          alignItems: "center",
          height: e.itemSize,
          marginInlineEnd: e.marginXS,
          input: {
            boxSizing: "border-box",
            height: "100%",
            width: e.quickJumperInputWidth,
            padding: `0 ${z(e.paginationItemPaddingInline)}`,
            textAlign: "center",
            backgroundColor: e.itemInputBg,
            border: `${z(e.lineWidth)} ${e.lineType} ${e.colorBorder}`,
            borderRadius: e.borderRadius,
            outline: "none",
            transition: `border-color ${e.motionDurationMid}`,
            color: "inherit",
            "&:hover": { borderColor: e.colorPrimary },
            "&:focus": {
              borderColor: e.colorPrimaryHover,
              boxShadow: `${z(e.inputOutlineOffset)} 0 ${z(e.controlOutlineWidth)} ${e.controlOutline}`,
            },
            "&[disabled]": {
              color: e.colorTextDisabled,
              backgroundColor: e.colorBgContainerDisabled,
              borderColor: e.colorBorder,
              cursor: "not-allowed",
            },
          },
        },
        [`&${t}-disabled`]: {
          [`${t}-prev, ${t}-next`]: { [`${t}-item-link`]: { "&:hover, &:active": { backgroundColor: "transparent" } } },
        },
        [`&${t}-mini`]: {
          [`${t}-prev, ${t}-next`]: {
            height: e.itemSizeSM,
            lineHeight: z(e.itemSizeSM),
            [`${t}-item-link`]: {
              height: e.itemSizeSM,
              "&::after": { height: e.itemSizeSM, lineHeight: z(e.itemSizeSM) },
            },
          },
          [`${t}-simple-pager`]: { height: e.itemSizeSM, input: { width: e.paginationMiniQuickJumperInputWidth } },
        },
      },
    };
  },
  $u = (e) => {
    const { componentCls: t } = e;
    return {
      [`${t}-jump-prev, ${t}-jump-next`]: {
        outline: 0,
        [`${t}-item-container`]: {
          position: "relative",
          [`${t}-item-link-icon`]: {
            color: e.colorPrimary,
            fontSize: e.fontSizeSM,
            opacity: 0,
            transition: `all ${e.motionDurationMid}`,
            "&-svg": { top: 0, insetInlineEnd: 0, bottom: 0, insetInlineStart: 0, margin: "auto" },
          },
          [`${t}-item-ellipsis`]: {
            position: "absolute",
            top: 0,
            insetInlineEnd: 0,
            bottom: 0,
            insetInlineStart: 0,
            display: "block",
            margin: "auto",
            color: e.colorTextDisabled,
            letterSpacing: e.paginationEllipsisLetterSpacing,
            textAlign: "center",
            textIndent: e.paginationEllipsisTextIndent,
            opacity: 1,
            transition: `all ${e.motionDurationMid}`,
          },
        },
        "&:hover": { [`${t}-item-link-icon`]: { opacity: 1 }, [`${t}-item-ellipsis`]: { opacity: 0 } },
      },
      [`
    ${t}-prev,
    ${t}-jump-prev,
    ${t}-jump-next
    `]: { marginInlineEnd: e.marginXS },
      [`
    ${t}-prev,
    ${t}-next,
    ${t}-jump-prev,
    ${t}-jump-next
    `]: {
        display: "inline-block",
        minWidth: e.itemSize,
        height: e.itemSize,
        color: e.colorText,
        fontFamily: e.fontFamily,
        lineHeight: z(e.itemSize),
        textAlign: "center",
        verticalAlign: "middle",
        listStyle: "none",
        borderRadius: e.borderRadius,
        cursor: "pointer",
        transition: `all ${e.motionDurationMid}`,
      },
      [`${t}-prev, ${t}-next`]: {
        outline: 0,
        button: { color: e.colorText, cursor: "pointer", userSelect: "none" },
        [`${t}-item-link`]: {
          display: "block",
          width: "100%",
          height: "100%",
          padding: 0,
          fontSize: e.fontSizeSM,
          textAlign: "center",
          backgroundColor: "transparent",
          border: `${z(e.lineWidth)} ${e.lineType} transparent`,
          borderRadius: e.borderRadius,
          outline: "none",
          transition: `all ${e.motionDurationMid}`,
        },
        [`&:hover ${t}-item-link`]: { backgroundColor: e.colorBgTextHover },
        [`&:active ${t}-item-link`]: { backgroundColor: e.colorBgTextActive },
        [`&${t}-disabled:hover`]: { [`${t}-item-link`]: { backgroundColor: "transparent" } },
      },
      [`${t}-slash`]: {
        marginInlineEnd: e.paginationSlashMarginInlineEnd,
        marginInlineStart: e.paginationSlashMarginInlineStart,
      },
      [`${t}-options`]: {
        display: "inline-block",
        marginInlineStart: e.margin,
        verticalAlign: "middle",
        "&-size-changer": { display: "inline-block", width: "auto" },
        "&-quick-jumper": {
          display: "inline-block",
          height: e.controlHeight,
          marginInlineStart: e.marginXS,
          lineHeight: z(e.controlHeight),
          verticalAlign: "top",
          input: Object.assign(
            Object.assign(
              Object.assign({}, Qo(e)),
              Cc(e, {
                borderColor: e.colorBorder,
                hoverBorderColor: e.colorPrimaryHover,
                activeBorderColor: e.colorPrimary,
                activeShadow: e.activeShadow,
              }),
            ),
            {
              "&[disabled]": Object.assign({}, wc(e)),
              width: e.quickJumperInputWidth,
              height: e.controlHeight,
              boxSizing: "border-box",
              margin: 0,
              marginInlineStart: e.marginXS,
              marginInlineEnd: e.marginXS,
            },
          ),
        },
      },
    };
  },
  Nu = (e) => {
    const { componentCls: t } = e;
    return {
      [`${t}-item`]: {
        display: "inline-block",
        minWidth: e.itemSize,
        height: e.itemSize,
        marginInlineEnd: e.marginXS,
        fontFamily: e.fontFamily,
        lineHeight: z(e.calc(e.itemSize).sub(2).equal()),
        textAlign: "center",
        verticalAlign: "middle",
        listStyle: "none",
        backgroundColor: e.itemBg,
        border: `${z(e.lineWidth)} ${e.lineType} transparent`,
        borderRadius: e.borderRadius,
        outline: 0,
        cursor: "pointer",
        userSelect: "none",
        a: {
          display: "block",
          padding: `0 ${z(e.paginationItemPaddingInline)}`,
          color: e.colorText,
          "&:hover": { textDecoration: "none" },
        },
        [`&:not(${t}-item-active)`]: {
          "&:hover": { transition: `all ${e.motionDurationMid}`, backgroundColor: e.colorBgTextHover },
          "&:active": { backgroundColor: e.colorBgTextActive },
        },
        "&-active": {
          fontWeight: e.fontWeightStrong,
          backgroundColor: e.itemActiveBg,
          borderColor: e.colorPrimary,
          a: { color: e.colorPrimary },
          "&:hover": { borderColor: e.colorPrimaryHover },
          "&:hover a": { color: e.colorPrimaryHover },
        },
      },
    };
  },
  Eu = (e) => {
    const { componentCls: t } = e;
    return {
      [t]: Object.assign(
        Object.assign(
          Object.assign(
            Object.assign(
              Object.assign(
                Object.assign(
                  Object.assign(Object.assign({}, kt(e)), {
                    display: "flex",
                    "&-start": { justifyContent: "start" },
                    "&-center": { justifyContent: "center" },
                    "&-end": { justifyContent: "end" },
                    "ul, ol": { margin: 0, padding: 0, listStyle: "none" },
                    "&::after": {
                      display: "block",
                      clear: "both",
                      height: 0,
                      overflow: "hidden",
                      visibility: "hidden",
                      content: '""',
                    },
                    [`${t}-total-text`]: {
                      display: "inline-block",
                      height: e.itemSize,
                      marginInlineEnd: e.marginXS,
                      lineHeight: z(e.calc(e.itemSize).sub(2).equal()),
                      verticalAlign: "middle",
                    },
                  }),
                  Nu(e),
                ),
                $u(e),
              ),
              wu(e),
            ),
            Cu(e),
          ),
          Su(e),
        ),
        {
          [`@media only screen and (max-width: ${e.screenLG}px)`]: {
            [`${t}-item`]: { "&-after-jump-prev, &-before-jump-next": { display: "none" } },
          },
          [`@media only screen and (max-width: ${e.screenSM}px)`]: { [`${t}-options`]: { display: "none" } },
        },
      ),
      [`&${e.componentCls}-rtl`]: { direction: "rtl" },
    };
  },
  Iu = (e) => {
    const { componentCls: t } = e;
    return {
      [`${t}:not(${t}-disabled)`]: {
        [`${t}-item`]: Object.assign({}, yo(e)),
        [`${t}-jump-prev, ${t}-jump-next`]: {
          "&:focus-visible": Object.assign(
            { [`${t}-item-link-icon`]: { opacity: 1 }, [`${t}-item-ellipsis`]: { opacity: 0 } },
            Er(e),
          ),
        },
        [`${t}-prev, ${t}-next`]: { [`&:focus-visible ${t}-item-link`]: Er(e) },
      },
    };
  },
  Rl = (e) =>
    Object.assign(
      {
        itemBg: e.colorBgContainer,
        itemSize: e.controlHeight,
        itemSizeSM: e.controlHeightSM,
        itemActiveBg: e.colorBgContainer,
        itemLinkBg: e.colorBgContainer,
        itemActiveColorDisabled: e.colorTextDisabled,
        itemActiveBgDisabled: e.controlItemBgActiveDisabled,
        itemInputBg: e.colorBgContainer,
        miniOptionsSizeChangerTop: 0,
      },
      sl(e),
    ),
  jl = (e) =>
    zt(
      e,
      {
        inputOutlineOffset: 0,
        quickJumperInputWidth: e.calc(e.controlHeightLG).mul(1.25).equal(),
        paginationMiniOptionsMarginInlineStart: e.calc(e.marginXXS).div(2).equal(),
        paginationMiniQuickJumperInputWidth: e.calc(e.controlHeightLG).mul(1.1).equal(),
        paginationItemPaddingInline: e.calc(e.marginXXS).mul(1.5).equal(),
        paginationEllipsisLetterSpacing: e.calc(e.marginXXS).div(2).equal(),
        paginationSlashMarginInlineStart: e.marginSM,
        paginationSlashMarginInlineEnd: e.marginSM,
        paginationEllipsisTextIndent: "0.13em",
      },
      cl(e),
    ),
  ku = Jt(
    "Pagination",
    (e) => {
      const t = jl(e);
      return [Eu(t), Iu(t)];
    },
    Rl,
  ),
  Ru = (e) => {
    const { componentCls: t } = e;
    return {
      [`${t}${t}-bordered${t}-disabled:not(${t}-mini)`]: {
        "&, &:hover": { [`${t}-item-link`]: { borderColor: e.colorBorder } },
        "&:focus-visible": { [`${t}-item-link`]: { borderColor: e.colorBorder } },
        [`${t}-item, ${t}-item-link`]: {
          backgroundColor: e.colorBgContainerDisabled,
          borderColor: e.colorBorder,
          [`&:hover:not(${t}-item-active)`]: {
            backgroundColor: e.colorBgContainerDisabled,
            borderColor: e.colorBorder,
            a: { color: e.colorTextDisabled },
          },
          [`&${t}-item-active`]: { backgroundColor: e.itemActiveBgDisabled },
        },
        [`${t}-prev, ${t}-next`]: {
          "&:hover button": {
            backgroundColor: e.colorBgContainerDisabled,
            borderColor: e.colorBorder,
            color: e.colorTextDisabled,
          },
          [`${t}-item-link`]: { backgroundColor: e.colorBgContainerDisabled, borderColor: e.colorBorder },
        },
      },
      [`${t}${t}-bordered:not(${t}-mini)`]: {
        [`${t}-prev, ${t}-next`]: {
          "&:hover button": { borderColor: e.colorPrimaryHover, backgroundColor: e.itemBg },
          [`${t}-item-link`]: { backgroundColor: e.itemLinkBg, borderColor: e.colorBorder },
          [`&:hover ${t}-item-link`]: { borderColor: e.colorPrimary, backgroundColor: e.itemBg, color: e.colorPrimary },
          [`&${t}-disabled`]: { [`${t}-item-link`]: { borderColor: e.colorBorder, color: e.colorTextDisabled } },
        },
        [`${t}-item`]: {
          backgroundColor: e.itemBg,
          border: `${z(e.lineWidth)} ${e.lineType} ${e.colorBorder}`,
          [`&:hover:not(${t}-item-active)`]: {
            borderColor: e.colorPrimary,
            backgroundColor: e.itemBg,
            a: { color: e.colorPrimary },
          },
          "&-active": { borderColor: e.colorPrimary },
        },
      },
    };
  },
  ju = qs(
    ["Pagination", "bordered"],
    (e) => {
      const t = jl(e);
      return Ru(t);
    },
    Rl,
  );
function Qa(e) {
  return i.useMemo(
    () => (typeof e == "boolean" ? [e, {}] : e && typeof e == "object" ? [!0, e] : [void 0, void 0]),
    [e],
  );
}
var Ou = function (e, t) {
  var r = {};
  for (var n in e) Object.prototype.hasOwnProperty.call(e, n) && t.indexOf(n) < 0 && (r[n] = e[n]);
  if (e != null && typeof Object.getOwnPropertySymbols == "function")
    for (var o = 0, n = Object.getOwnPropertySymbols(e); o < n.length; o++)
      t.indexOf(n[o]) < 0 && Object.prototype.propertyIsEnumerable.call(e, n[o]) && (r[n[o]] = e[n[o]]);
  return r;
};
const Tu = (e) => {
    const {
        align: t,
        prefixCls: r,
        selectPrefixCls: n,
        className: o,
        rootClassName: a,
        style: s,
        size: l,
        locale: c,
        responsive: d,
        showSizeChanger: f,
        selectComponentClass: u,
        pageSizeOptions: g,
      } = e,
      h = Ou(e, [
        "align",
        "prefixCls",
        "selectPrefixCls",
        "className",
        "rootClassName",
        "style",
        "size",
        "locale",
        "responsive",
        "showSizeChanger",
        "selectComponentClass",
        "pageSizeOptions",
      ]),
      { xs: p } = ul(d),
      [, b] = Kr(),
      { getPrefixCls: v, direction: y, showSizeChanger: w, className: E, style: $ } = _r("pagination"),
      N = v("pagination", r),
      [M, R, O] = ku(N),
      S = Ar(l),
      C = S === "small" || !!(p && !S && d),
      [x] = Fs("Pagination", Es),
      k = Object.assign(Object.assign({}, x), c),
      [T, I] = Qa(f),
      [D, j] = Qa(w),
      P = T ?? D,
      _ = I ?? j,
      B = u || Js,
      G = i.useMemo(() => (g ? g.map((se) => Number(se)) : void 0), [g]),
      L = (se) => {
        var le;
        const { disabled: U, size: ee, onSizeChange: de, "aria-label": me, className: Z, options: H } = se,
          { className: V, onChange: Q } = _ || {},
          q = (le = H.find((ne) => String(ne.value) === String(ee))) === null || le === void 0 ? void 0 : le.value;
        return i.createElement(
          B,
          Object.assign(
            {
              disabled: U,
              showSearch: !0,
              popupMatchSelectWidth: !1,
              getPopupContainer: (ne) => ne.parentNode,
              "aria-label": me,
              options: H,
            },
            _,
            {
              value: q,
              onChange: (ne, ge) => {
                (de?.(ne), Q?.(ne, ge));
              },
              size: C ? "small" : "middle",
              className: F(Z, V),
            },
          ),
        );
      },
      W = i.useMemo(() => {
        const se = i.createElement("span", { className: `${N}-item-ellipsis` }, "•••"),
          le = i.createElement(
            "button",
            { className: `${N}-item-link`, type: "button", tabIndex: -1 },
            y === "rtl" ? i.createElement(So, null) : i.createElement(Co, null),
          ),
          U = i.createElement(
            "button",
            { className: `${N}-item-link`, type: "button", tabIndex: -1 },
            y === "rtl" ? i.createElement(Co, null) : i.createElement(So, null),
          ),
          ee = i.createElement(
            "a",
            { className: `${N}-item-link` },
            i.createElement(
              "div",
              { className: `${N}-item-container` },
              y === "rtl"
                ? i.createElement(Ua, { className: `${N}-item-link-icon` })
                : i.createElement(Va, { className: `${N}-item-link-icon` }),
              se,
            ),
          ),
          de = i.createElement(
            "a",
            { className: `${N}-item-link` },
            i.createElement(
              "div",
              { className: `${N}-item-container` },
              y === "rtl"
                ? i.createElement(Va, { className: `${N}-item-link-icon` })
                : i.createElement(Ua, { className: `${N}-item-link-icon` }),
              se,
            ),
          );
        return { prevIcon: le, nextIcon: U, jumpPrevIcon: ee, jumpNextIcon: de };
      }, [y, N]),
      A = v("select", n),
      J = F(
        { [`${N}-${t}`]: !!t, [`${N}-mini`]: C, [`${N}-rtl`]: y === "rtl", [`${N}-bordered`]: b.wireframe },
        E,
        o,
        a,
        R,
        O,
      ),
      ue = Object.assign(Object.assign({}, $), s);
    return M(
      i.createElement(
        i.Fragment,
        null,
        b.wireframe && i.createElement(ju, { prefixCls: N }),
        i.createElement(
          xu,
          Object.assign({}, W, h, {
            style: ue,
            prefixCls: N,
            selectPrefixCls: A,
            className: J,
            locale: k,
            pageSizeOptions: G,
            showSizeChanger: P,
            sizeChangerRender: L,
          }),
        ),
      ),
    );
  },
  Mr = 100,
  Ol = Mr / 5,
  Tl = Mr / 2 - Ol / 2,
  io = Tl * 2 * Math.PI,
  Ya = 50,
  Ja = (e) => {
    const { dotClassName: t, style: r, hasCircleCls: n } = e;
    return i.createElement("circle", {
      className: F(`${t}-circle`, { [`${t}-circle-bg`]: n }),
      r: Tl,
      cx: Ya,
      cy: Ya,
      strokeWidth: Ol,
      style: r,
    });
  },
  Mu = ({ percent: e, prefixCls: t }) => {
    const r = `${t}-dot`,
      n = `${r}-holder`,
      o = `${n}-hidden`,
      [a, s] = i.useState(!1);
    Kt(() => {
      e !== 0 && s(!0);
    }, [e !== 0]);
    const l = Math.max(Math.min(e, 100), 0);
    if (!a) return null;
    const c = { strokeDashoffset: `${io / 4}`, strokeDasharray: `${(io * l) / 100} ${(io * (100 - l)) / 100}` };
    return i.createElement(
      "span",
      { className: F(n, `${r}-progress`, l <= 0 && o) },
      i.createElement(
        "svg",
        {
          viewBox: `0 0 ${Mr} ${Mr}`,
          role: "progressbar",
          "aria-valuemin": 0,
          "aria-valuemax": 100,
          "aria-valuenow": l,
        },
        i.createElement(Ja, { dotClassName: r, hasCircleCls: !0 }),
        i.createElement(Ja, { dotClassName: r, style: c }),
      ),
    );
  };
function Pu(e) {
  const { prefixCls: t, percent: r = 0 } = e,
    n = `${t}-dot`,
    o = `${n}-holder`,
    a = `${o}-hidden`;
  return i.createElement(
    i.Fragment,
    null,
    i.createElement(
      "span",
      { className: F(o, r > 0 && a) },
      i.createElement(
        "span",
        { className: F(n, `${t}-dot-spin`) },
        [1, 2, 3, 4].map((s) => i.createElement("i", { className: `${t}-dot-item`, key: s })),
      ),
    ),
    i.createElement(Mu, { prefixCls: t, percent: r }),
  );
}
function Du(e) {
  var t;
  const { prefixCls: r, indicator: n, percent: o } = e,
    a = `${r}-dot`;
  return n && i.isValidElement(n)
    ? ln(n, { className: F((t = n.props) === null || t === void 0 ? void 0 : t.className, a), percent: o })
    : i.createElement(Pu, { prefixCls: r, percent: o });
}
const Bu = new Xo("antSpinMove", { to: { opacity: 1 } }),
  _u = new Xo("antRotate", { to: { transform: "rotate(405deg)" } }),
  Lu = (e) => {
    const { componentCls: t, calc: r } = e;
    return {
      [t]: Object.assign(Object.assign({}, kt(e)), {
        position: "absolute",
        display: "none",
        color: e.colorPrimary,
        fontSize: 0,
        textAlign: "center",
        verticalAlign: "middle",
        opacity: 0,
        transition: `transform ${e.motionDurationSlow} ${e.motionEaseInOutCirc}`,
        "&-spinning": { position: "relative", display: "inline-block", opacity: 1 },
        [`${t}-text`]: { fontSize: e.fontSize, paddingTop: r(r(e.dotSize).sub(e.fontSize)).div(2).add(2).equal() },
        "&-fullscreen": {
          position: "fixed",
          width: "100vw",
          height: "100vh",
          backgroundColor: e.colorBgMask,
          zIndex: e.zIndexPopupBase,
          inset: 0,
          display: "flex",
          alignItems: "center",
          flexDirection: "column",
          justifyContent: "center",
          opacity: 0,
          visibility: "hidden",
          transition: `all ${e.motionDurationMid}`,
          "&-show": { opacity: 1, visibility: "visible" },
          [t]: { [`${t}-dot-holder`]: { color: e.colorWhite }, [`${t}-text`]: { color: e.colorTextLightSolid } },
        },
        "&-nested-loading": {
          position: "relative",
          [`> div > ${t}`]: {
            position: "absolute",
            top: 0,
            insetInlineStart: 0,
            zIndex: 4,
            display: "block",
            width: "100%",
            height: "100%",
            maxHeight: e.contentHeight,
            [`${t}-dot`]: {
              position: "absolute",
              top: "50%",
              insetInlineStart: "50%",
              margin: r(e.dotSize).mul(-1).div(2).equal(),
            },
            [`${t}-text`]: {
              position: "absolute",
              top: "50%",
              width: "100%",
              textShadow: `0 1px 2px ${e.colorBgContainer}`,
            },
            [`&${t}-show-text ${t}-dot`]: { marginTop: r(e.dotSize).div(2).mul(-1).sub(10).equal() },
            "&-sm": {
              [`${t}-dot`]: { margin: r(e.dotSizeSM).mul(-1).div(2).equal() },
              [`${t}-text`]: { paddingTop: r(r(e.dotSizeSM).sub(e.fontSize)).div(2).add(2).equal() },
              [`&${t}-show-text ${t}-dot`]: { marginTop: r(e.dotSizeSM).div(2).mul(-1).sub(10).equal() },
            },
            "&-lg": {
              [`${t}-dot`]: { margin: r(e.dotSizeLG).mul(-1).div(2).equal() },
              [`${t}-text`]: { paddingTop: r(r(e.dotSizeLG).sub(e.fontSize)).div(2).add(2).equal() },
              [`&${t}-show-text ${t}-dot`]: { marginTop: r(e.dotSizeLG).div(2).mul(-1).sub(10).equal() },
            },
          },
          [`${t}-container`]: {
            position: "relative",
            transition: `opacity ${e.motionDurationSlow}`,
            "&::after": {
              position: "absolute",
              top: 0,
              insetInlineEnd: 0,
              bottom: 0,
              insetInlineStart: 0,
              zIndex: 10,
              width: "100%",
              height: "100%",
              background: e.colorBgContainer,
              opacity: 0,
              transition: `all ${e.motionDurationSlow}`,
              content: '""',
              pointerEvents: "none",
            },
          },
          [`${t}-blur`]: {
            clear: "both",
            opacity: 0.5,
            userSelect: "none",
            pointerEvents: "none",
            "&::after": { opacity: 0.4, pointerEvents: "auto" },
          },
        },
        "&-tip": { color: e.spinDotDefault },
        [`${t}-dot-holder`]: {
          width: "1em",
          height: "1em",
          fontSize: e.dotSize,
          display: "inline-block",
          transition: `transform ${e.motionDurationSlow} ease, opacity ${e.motionDurationSlow} ease`,
          transformOrigin: "50% 50%",
          lineHeight: 1,
          color: e.colorPrimary,
          "&-hidden": { transform: "scale(0.3)", opacity: 0 },
        },
        [`${t}-dot-progress`]: { position: "absolute", inset: 0 },
        [`${t}-dot`]: {
          position: "relative",
          display: "inline-block",
          fontSize: e.dotSize,
          width: "1em",
          height: "1em",
          "&-item": {
            position: "absolute",
            display: "block",
            width: r(e.dotSize).sub(r(e.marginXXS).div(2)).div(2).equal(),
            height: r(e.dotSize).sub(r(e.marginXXS).div(2)).div(2).equal(),
            background: "currentColor",
            borderRadius: "100%",
            transform: "scale(0.75)",
            transformOrigin: "50% 50%",
            opacity: 0.3,
            animationName: Bu,
            animationDuration: "1s",
            animationIterationCount: "infinite",
            animationTimingFunction: "linear",
            animationDirection: "alternate",
            "&:nth-child(1)": { top: 0, insetInlineStart: 0, animationDelay: "0s" },
            "&:nth-child(2)": { top: 0, insetInlineEnd: 0, animationDelay: "0.4s" },
            "&:nth-child(3)": { insetInlineEnd: 0, bottom: 0, animationDelay: "0.8s" },
            "&:nth-child(4)": { bottom: 0, insetInlineStart: 0, animationDelay: "1.2s" },
          },
          "&-spin": {
            transform: "rotate(45deg)",
            animationName: _u,
            animationDuration: "1.2s",
            animationIterationCount: "infinite",
            animationTimingFunction: "linear",
          },
          "&-circle": {
            strokeLinecap: "round",
            transition: ["stroke-dashoffset", "stroke-dasharray", "stroke", "stroke-width", "opacity"]
              .map((n) => `${n} ${e.motionDurationSlow} ease`)
              .join(","),
            fillOpacity: 0,
            stroke: "currentcolor",
          },
          "&-circle-bg": { stroke: e.colorFillSecondary },
        },
        [`&-sm ${t}-dot`]: { "&, &-holder": { fontSize: e.dotSizeSM } },
        [`&-sm ${t}-dot-holder`]: {
          i: {
            width: r(r(e.dotSizeSM).sub(r(e.marginXXS).div(2)))
              .div(2)
              .equal(),
            height: r(r(e.dotSizeSM).sub(r(e.marginXXS).div(2)))
              .div(2)
              .equal(),
          },
        },
        [`&-lg ${t}-dot`]: { "&, &-holder": { fontSize: e.dotSizeLG } },
        [`&-lg ${t}-dot-holder`]: {
          i: {
            width: r(r(e.dotSizeLG).sub(e.marginXXS)).div(2).equal(),
            height: r(r(e.dotSizeLG).sub(e.marginXXS)).div(2).equal(),
          },
        },
        [`&${t}-show-text ${t}-text`]: { display: "block" },
      }),
    };
  },
  Ku = (e) => {
    const { controlHeightLG: t, controlHeight: r } = e;
    return { contentHeight: 400, dotSize: t / 2, dotSizeSM: t * 0.35, dotSizeLG: r };
  },
  zu = Jt(
    "Spin",
    (e) => {
      const t = zt(e, { spinDotDefault: e.colorTextDescription });
      return Lu(t);
    },
    Ku,
  ),
  Au = 200,
  Za = [
    [30, 0.05],
    [70, 0.03],
    [96, 0.01],
  ];
function Fu(e, t) {
  const [r, n] = i.useState(0),
    o = i.useRef(null),
    a = t === "auto";
  return (
    i.useEffect(
      () => (
        a &&
          e &&
          (n(0),
          (o.current = setInterval(() => {
            n((s) => {
              const l = 100 - s;
              for (let c = 0; c < Za.length; c += 1) {
                const [d, f] = Za[c];
                if (s <= d) return s + l * f;
              }
              return s;
            });
          }, Au))),
        () => {
          clearInterval(o.current);
        }
      ),
      [a, e],
    ),
    a ? r : t
  );
}
var Hu = function (e, t) {
  var r = {};
  for (var n in e) Object.prototype.hasOwnProperty.call(e, n) && t.indexOf(n) < 0 && (r[n] = e[n]);
  if (e != null && typeof Object.getOwnPropertySymbols == "function")
    for (var o = 0, n = Object.getOwnPropertySymbols(e); o < n.length; o++)
      t.indexOf(n[o]) < 0 && Object.prototype.propertyIsEnumerable.call(e, n[o]) && (r[n[o]] = e[n[o]]);
  return r;
};
let Ml;
function Wu(e, t) {
  return !!e && !!t && !Number.isNaN(Number(t));
}
const na = (e) => {
  var t;
  const {
      prefixCls: r,
      spinning: n = !0,
      delay: o = 0,
      className: a,
      rootClassName: s,
      size: l = "default",
      tip: c,
      wrapperClassName: d,
      style: f,
      children: u,
      fullscreen: g = !1,
      indicator: h,
      percent: p,
    } = e,
    b = Hu(e, [
      "prefixCls",
      "spinning",
      "delay",
      "className",
      "rootClassName",
      "size",
      "tip",
      "wrapperClassName",
      "style",
      "children",
      "fullscreen",
      "indicator",
      "percent",
    ]),
    { getPrefixCls: v, direction: y, className: w, style: E, indicator: $ } = _r("spin"),
    N = v("spin", r),
    [M, R, O] = zu(N),
    [S, C] = i.useState(() => n && !Wu(n, o)),
    x = Fu(S, p);
  i.useEffect(() => {
    if (n) {
      const _ = Rd(o, () => {
        C(!0);
      });
      return (
        _(),
        () => {
          var B;
          (B = _?.cancel) === null || B === void 0 || B.call(_);
        }
      );
    }
    C(!1);
  }, [o, n]);
  const k = i.useMemo(() => typeof u < "u" && !g, [u, g]),
    T = F(
      N,
      w,
      {
        [`${N}-sm`]: l === "small",
        [`${N}-lg`]: l === "large",
        [`${N}-spinning`]: S,
        [`${N}-show-text`]: !!c,
        [`${N}-rtl`]: y === "rtl",
      },
      a,
      !g && s,
      R,
      O,
    ),
    I = F(`${N}-container`, { [`${N}-blur`]: S }),
    D = (t = h ?? $) !== null && t !== void 0 ? t : Ml,
    j = Object.assign(Object.assign({}, E), f),
    P = i.createElement(
      "div",
      Object.assign({}, b, { style: j, className: T, "aria-live": "polite", "aria-busy": S }),
      i.createElement(Du, { prefixCls: N, indicator: D, percent: x }),
      c && (k || g) ? i.createElement("div", { className: `${N}-text` }, c) : null,
    );
  return M(
    k
      ? i.createElement(
          "div",
          Object.assign({}, b, { className: F(`${N}-nested-loading`, d, R, O) }),
          S && i.createElement("div", { key: "loading" }, P),
          i.createElement("div", { className: I, key: "container" }, u),
        )
      : g
        ? i.createElement("div", { className: F(`${N}-fullscreen`, { [`${N}-fullscreen-show`]: S }, s, R, O) }, P)
        : P,
  );
};
na.setDefaultIndicator = (e) => {
  Ml = e;
};
var nn = {},
  ur = "rc-table-internal-hook";
function ra(e) {
  var t = i.createContext(void 0),
    r = function (o) {
      var a = o.value,
        s = o.children,
        l = i.useRef(a);
      l.current = a;
      var c = i.useState(function () {
          return {
            getValue: function () {
              return l.current;
            },
            listeners: new Set(),
          };
        }),
        d = ke(c, 1),
        f = d[0];
      return (
        Kt(
          function () {
            Is.unstable_batchedUpdates(function () {
              f.listeners.forEach(function (u) {
                u(a);
              });
            });
          },
          [a],
        ),
        i.createElement(t.Provider, { value: f }, s)
      );
    };
  return { Context: t, Provider: r, defaultValue: e };
}
function ct(e, t) {
  var r = Dt(
      typeof t == "function"
        ? t
        : function (u) {
            if (t === void 0) return u;
            if (!Array.isArray(t)) return u[t];
            var g = {};
            return (
              t.forEach(function (h) {
                g[h] = u[h];
              }),
              g
            );
          },
    ),
    n = i.useContext(e?.Context),
    o = n || {},
    a = o.listeners,
    s = o.getValue,
    l = i.useRef();
  l.current = r(n ? s() : e?.defaultValue);
  var c = i.useState({}),
    d = ke(c, 2),
    f = d[1];
  return (
    Kt(
      function () {
        if (!n) return;
        function u(g) {
          var h = r(g);
          rr(l.current, h, !0) || f({});
        }
        return (
          a.add(u),
          function () {
            a.delete(u);
          }
        );
      },
      [n],
    ),
    l.current
  );
}
function Gu() {
  var e = i.createContext(null);
  function t() {
    return i.useContext(e);
  }
  function r(o, a) {
    var s = $a(o),
      l = function (d, f) {
        var u = s ? { ref: f } : {},
          g = i.useRef(0),
          h = i.useRef(d),
          p = t();
        return p !== null
          ? i.createElement(o, Se({}, d, u))
          : ((!a || a(h.current, d)) && (g.current += 1),
            (h.current = d),
            i.createElement(e.Provider, { value: g.current }, i.createElement(o, Se({}, d, u))));
      };
    return s ? i.forwardRef(l) : l;
  }
  function n(o, a) {
    var s = $a(o),
      l = function (d, f) {
        var u = s ? { ref: f } : {};
        return (t(), i.createElement(o, Se({}, d, u)));
      };
    return s ? i.memo(i.forwardRef(l), a) : i.memo(l, a);
  }
  return { makeImmutable: r, responseImmutable: n, useImmutableMark: t };
}
var oa = Gu(),
  Pl = oa.makeImmutable,
  zn = oa.responseImmutable,
  Vu = oa.useImmutableMark,
  vt = ra(),
  Dl = i.createContext({ renderWithProps: !1 }),
  Uu = "RC_TABLE_KEY";
function qu(e) {
  return e == null ? [] : Array.isArray(e) ? e : [e];
}
function Gr(e) {
  var t = [],
    r = {};
  return (
    e.forEach(function (n) {
      for (var o = n || {}, a = o.key, s = o.dataIndex, l = a || qu(s).join("-") || Uu; r[l];)
        l = "".concat(l, "_next");
      ((r[l] = !0), t.push(l));
    }),
    t
  );
}
function Eo(e) {
  return e != null;
}
function Xu(e) {
  return typeof e == "number" && !Number.isNaN(e);
}
function Qu(e) {
  return e && Rt(e) === "object" && !Array.isArray(e) && !i.isValidElement(e);
}
function Yu(e, t, r, n, o, a) {
  var s = i.useContext(Dl),
    l = Vu(),
    c = qi(
      function () {
        if (Eo(n)) return [n];
        var d = t == null || t === "" ? [] : Array.isArray(t) ? t : [t],
          f = Ho(e, d),
          u = f,
          g = void 0;
        if (o) {
          var h = o(f, e, r);
          Qu(h) ? ((u = h.children), (g = h.props), (s.renderWithProps = !0)) : (u = h);
        }
        return [u, g];
      },
      [l, e, n, t, o, r],
      function (d, f) {
        if (a) {
          var u = ke(d, 2),
            g = u[1],
            h = ke(f, 2),
            p = h[1];
          return a(p, g);
        }
        return s.renderWithProps ? !0 : !rr(d, f, !0);
      },
    );
  return c;
}
function Ju(e, t, r, n) {
  var o = e + t - 1;
  return e <= n && o >= r;
}
function Zu(e, t) {
  return ct(vt, function (r) {
    var n = Ju(e, t || 1, r.hoverStartRow, r.hoverEndRow);
    return [n, r.onHover];
  });
}
var ef = function (t) {
  var r = t.ellipsis,
    n = t.rowType,
    o = t.children,
    a,
    s = r === !0 ? { showTitle: !0 } : r;
  return (
    s &&
      (s.showTitle || n === "header") &&
      (typeof o == "string" || typeof o == "number"
        ? (a = o.toString())
        : i.isValidElement(o) && typeof o.props.children == "string" && (a = o.props.children)),
    a
  );
};
function tf(e) {
  var t,
    r,
    n,
    o,
    a,
    s,
    l,
    c,
    d = e.component,
    f = e.children,
    u = e.ellipsis,
    g = e.scope,
    h = e.prefixCls,
    p = e.className,
    b = e.align,
    v = e.record,
    y = e.render,
    w = e.dataIndex,
    E = e.renderIndex,
    $ = e.shouldCellUpdate,
    N = e.index,
    M = e.rowType,
    R = e.colSpan,
    O = e.rowSpan,
    S = e.fixLeft,
    C = e.fixRight,
    x = e.firstFixLeft,
    k = e.lastFixLeft,
    T = e.firstFixRight,
    I = e.lastFixRight,
    D = e.appendNode,
    j = e.additionalProps,
    P = j === void 0 ? {} : j,
    _ = e.isSticky,
    B = "".concat(h, "-cell"),
    G = ct(vt, ["supportSticky", "allColumnsFixedLeft", "rowHoverable"]),
    L = G.supportSticky,
    W = G.allColumnsFixedLeft,
    A = G.rowHoverable,
    J = Yu(v, w, E, f, y, $),
    ue = ke(J, 2),
    se = ue[0],
    le = ue[1],
    U = {},
    ee = typeof S == "number" && L,
    de = typeof C == "number" && L;
  (ee && ((U.position = "sticky"), (U.left = S)), de && ((U.position = "sticky"), (U.right = C)));
  var me =
      (t = (r = (n = le?.colSpan) !== null && n !== void 0 ? n : P.colSpan) !== null && r !== void 0 ? r : R) !==
        null && t !== void 0
        ? t
        : 1,
    Z =
      (o = (a = (s = le?.rowSpan) !== null && s !== void 0 ? s : P.rowSpan) !== null && a !== void 0 ? a : O) !==
        null && o !== void 0
        ? o
        : 1,
    H = Zu(N, Z),
    V = ke(H, 2),
    Q = V[0],
    q = V[1],
    ne = Dt(function (ve) {
      var he;
      (v && q(N, N + Z - 1), P == null || (he = P.onMouseEnter) === null || he === void 0 || he.call(P, ve));
    }),
    ge = Dt(function (ve) {
      var he;
      (v && q(-1, -1), P == null || (he = P.onMouseLeave) === null || he === void 0 || he.call(P, ve));
    });
  if (me === 0 || Z === 0) return null;
  var Ke = (l = P.title) !== null && l !== void 0 ? l : ef({ rowType: M, ellipsis: u, children: se }),
    Oe = F(
      B,
      p,
      ((c = {}),
      K(
        K(
          K(
            K(
              K(
                K(
                  K(
                    K(
                      K(K(c, "".concat(B, "-fix-left"), ee && L), "".concat(B, "-fix-left-first"), x && L),
                      "".concat(B, "-fix-left-last"),
                      k && L,
                    ),
                    "".concat(B, "-fix-left-all"),
                    k && W && L,
                  ),
                  "".concat(B, "-fix-right"),
                  de && L,
                ),
                "".concat(B, "-fix-right-first"),
                T && L,
              ),
              "".concat(B, "-fix-right-last"),
              I && L,
            ),
            "".concat(B, "-ellipsis"),
            u,
          ),
          "".concat(B, "-with-append"),
          D,
        ),
        "".concat(B, "-fix-sticky"),
        (ee || de) && _ && L,
      ),
      K(c, "".concat(B, "-row-hover"), !le && Q)),
      P.className,
      le?.className,
    ),
    X = {};
  b && (X.textAlign = b);
  var te = ae(ae(ae(ae({}, le?.style), U), X), P.style),
    re = se;
  return (
    Rt(re) === "object" && !Array.isArray(re) && !i.isValidElement(re) && (re = null),
    u && (k || T) && (re = i.createElement("span", { className: "".concat(B, "-content") }, re)),
    i.createElement(
      d,
      Se({}, le, P, {
        className: Oe,
        style: te,
        title: Ke,
        scope: g,
        onMouseEnter: A ? ne : void 0,
        onMouseLeave: A ? ge : void 0,
        colSpan: me !== 1 ? me : null,
        rowSpan: Z !== 1 ? Z : null,
      }),
      D,
      re,
    )
  );
}
const An = i.memo(tf);
function aa(e, t, r, n, o) {
  var a = r[e] || {},
    s = r[t] || {},
    l,
    c;
  a.fixed === "left" ? (l = n.left[o === "rtl" ? t : e]) : s.fixed === "right" && (c = n.right[o === "rtl" ? e : t]);
  var d = !1,
    f = !1,
    u = !1,
    g = !1,
    h = r[t + 1],
    p = r[e - 1],
    b =
      (h && !h.fixed) ||
      (p && !p.fixed) ||
      r.every(function ($) {
        return $.fixed === "left";
      });
  if (o === "rtl") {
    if (l !== void 0) {
      var v = p && p.fixed === "left";
      g = !v && b;
    } else if (c !== void 0) {
      var y = h && h.fixed === "right";
      u = !y && b;
    }
  } else if (l !== void 0) {
    var w = h && h.fixed === "left";
    d = !w && b;
  } else if (c !== void 0) {
    var E = p && p.fixed === "right";
    f = !E && b;
  }
  return {
    fixLeft: l,
    fixRight: c,
    lastFixLeft: d,
    firstFixRight: f,
    lastFixRight: u,
    firstFixLeft: g,
    isSticky: n.isSticky,
  };
}
var Bl = i.createContext({});
function nf(e) {
  var t = e.className,
    r = e.index,
    n = e.children,
    o = e.colSpan,
    a = o === void 0 ? 1 : o,
    s = e.rowSpan,
    l = e.align,
    c = ct(vt, ["prefixCls", "direction"]),
    d = c.prefixCls,
    f = c.direction,
    u = i.useContext(Bl),
    g = u.scrollColumnIndex,
    h = u.stickyOffsets,
    p = u.flattenColumns,
    b = r + a - 1,
    v = b + 1 === g ? a + 1 : a,
    y = aa(r, r + v - 1, p, h, f);
  return i.createElement(
    An,
    Se(
      {
        className: t,
        index: r,
        component: "td",
        prefixCls: d,
        record: null,
        dataIndex: null,
        align: l,
        colSpan: v,
        rowSpan: s,
        render: function () {
          return n;
        },
      },
      y,
    ),
  );
}
var rf = ["children"];
function of(e) {
  var t = e.children,
    r = wt(e, rf);
  return i.createElement("tr", r, t);
}
function Vr(e) {
  var t = e.children;
  return t;
}
Vr.Row = of;
Vr.Cell = nf;
function af(e) {
  var t = e.children,
    r = e.stickyOffsets,
    n = e.flattenColumns,
    o = ct(vt, "prefixCls"),
    a = n.length - 1,
    s = n[a],
    l = i.useMemo(
      function () {
        return { stickyOffsets: r, flattenColumns: n, scrollColumnIndex: s != null && s.scrollbar ? a : null };
      },
      [s, n, a, r],
    );
  return i.createElement(
    Bl.Provider,
    { value: l },
    i.createElement("tfoot", { className: "".concat(o, "-summary") }, t),
  );
}
const gr = zn(af);
var _l = Vr;
function lf(e) {
  return null;
}
function sf(e) {
  return null;
}
function Ll(e, t, r, n, o, a, s) {
  var l = a(t, s);
  e.push({ record: t, indent: r, index: s, rowKey: l });
  var c = o?.has(l);
  if (t && Array.isArray(t[n]) && c) for (var d = 0; d < t[n].length; d += 1) Ll(e, t[n][d], r + 1, n, o, a, d);
}
function Kl(e, t, r, n) {
  var o = i.useMemo(
    function () {
      if (r != null && r.size) {
        for (var a = [], s = 0; s < e?.length; s += 1) {
          var l = e[s];
          Ll(a, l, 0, t, r, n, s);
        }
        return a;
      }
      return e?.map(function (c, d) {
        return { record: c, indent: 0, index: d, rowKey: n(c, d) };
      });
    },
    [e, t, r, n],
  );
  return o;
}
function zl(e, t, r, n) {
  var o = ct(vt, [
      "prefixCls",
      "fixedInfoList",
      "flattenColumns",
      "expandableType",
      "expandRowByClick",
      "onTriggerExpand",
      "rowClassName",
      "expandedRowClassName",
      "indentSize",
      "expandIcon",
      "expandedRowRender",
      "expandIconColumnIndex",
      "expandedKeys",
      "childrenColumnName",
      "rowExpandable",
      "onRow",
    ]),
    a = o.flattenColumns,
    s = o.expandableType,
    l = o.expandedKeys,
    c = o.childrenColumnName,
    d = o.onTriggerExpand,
    f = o.rowExpandable,
    u = o.onRow,
    g = o.expandRowByClick,
    h = o.rowClassName,
    p = s === "nest",
    b = s === "row" && (!f || f(e)),
    v = b || p,
    y = l && l.has(t),
    w = c && e && e[c],
    E = Dt(d),
    $ = u?.(e, r),
    N = $?.onClick,
    M = function (C) {
      g && v && d(e, C);
      for (var x = arguments.length, k = new Array(x > 1 ? x - 1 : 0), T = 1; T < x; T++) k[T - 1] = arguments[T];
      N?.apply(void 0, [C].concat(k));
    },
    R;
  typeof h == "string" ? (R = h) : typeof h == "function" && (R = h(e, r, n));
  var O = Gr(a);
  return ae(
    ae({}, o),
    {},
    {
      columnsKey: O,
      nestExpandable: p,
      expanded: y,
      hasNestChildren: w,
      record: e,
      onTriggerExpand: E,
      rowSupportExpand: b,
      expandable: v,
      rowProps: ae(ae({}, $), {}, { className: F(R, $?.className), onClick: M }),
    },
  );
}
function Al(e) {
  var t = e.prefixCls,
    r = e.children,
    n = e.component,
    o = e.cellComponent,
    a = e.className,
    s = e.expanded,
    l = e.colSpan,
    c = e.isEmpty,
    d = e.stickyOffset,
    f = d === void 0 ? 0 : d,
    u = ct(vt, ["scrollbarSize", "fixHeader", "fixColumn", "componentWidth", "horizonScroll"]),
    g = u.scrollbarSize,
    h = u.fixHeader,
    p = u.fixColumn,
    b = u.componentWidth,
    v = u.horizonScroll,
    y = r;
  return (
    (c ? v && b : p) &&
      (y = i.createElement(
        "div",
        {
          style: { width: b - f - (h && !c ? g : 0), position: "sticky", left: f, overflow: "hidden" },
          className: "".concat(t, "-expanded-row-fixed"),
        },
        y,
      )),
    i.createElement(
      n,
      { className: a, style: { display: s ? null : "none" } },
      i.createElement(An, { component: o, prefixCls: t, colSpan: l }, y),
    )
  );
}
function cf(e) {
  var t = e.prefixCls,
    r = e.record,
    n = e.onExpand,
    o = e.expanded,
    a = e.expandable,
    s = "".concat(t, "-row-expand-icon");
  if (!a) return i.createElement("span", { className: F(s, "".concat(t, "-row-spaced")) });
  var l = function (d) {
    (n(r, d), d.stopPropagation());
  };
  return i.createElement("span", {
    className: F(s, K(K({}, "".concat(t, "-row-expanded"), o), "".concat(t, "-row-collapsed"), !o)),
    onClick: l,
  });
}
function df(e, t, r) {
  var n = [];
  function o(a) {
    (a || []).forEach(function (s, l) {
      (n.push(t(s, l)), o(s[r]));
    });
  }
  return (o(e), n);
}
function Fl(e, t, r, n) {
  return typeof e == "string" ? e : typeof e == "function" ? e(t, r, n) : "";
}
function Hl(e, t, r, n, o) {
  var a,
    s = arguments.length > 5 && arguments[5] !== void 0 ? arguments[5] : [],
    l = arguments.length > 6 && arguments[6] !== void 0 ? arguments[6] : 0,
    c = e.record,
    d = e.prefixCls,
    f = e.columnsKey,
    u = e.fixedInfoList,
    g = e.expandIconColumnIndex,
    h = e.nestExpandable,
    p = e.indentSize,
    b = e.expandIcon,
    v = e.expanded,
    y = e.hasNestChildren,
    w = e.onTriggerExpand,
    E = e.expandable,
    $ = e.expandedKeys,
    N = f[r],
    M = u[r],
    R;
  r === (g || 0) &&
    h &&
    (R = i.createElement(
      i.Fragment,
      null,
      i.createElement("span", {
        style: { paddingLeft: "".concat(p * n, "px") },
        className: "".concat(d, "-row-indent indent-level-").concat(n),
      }),
      b({ prefixCls: d, expanded: v, expandable: y, record: c, onExpand: w }),
    ));
  var O = ((a = t.onCell) === null || a === void 0 ? void 0 : a.call(t, c, o)) || {};
  if (l) {
    var S = O.rowSpan,
      C = S === void 0 ? 1 : S;
    if (E && C && r < l) {
      for (var x = C, k = o; k < o + C; k += 1) {
        var T = s[k];
        $.has(T) && (x += 1);
      }
      O.rowSpan = x;
    }
  }
  return { key: N, fixedInfo: M, appendCellNode: R, additionalCellProps: O };
}
function uf(e) {
  var t = e.className,
    r = e.style,
    n = e.record,
    o = e.index,
    a = e.renderIndex,
    s = e.rowKey,
    l = e.rowKeys,
    c = e.indent,
    d = c === void 0 ? 0 : c,
    f = e.rowComponent,
    u = e.cellComponent,
    g = e.scopeCellComponent,
    h = e.expandedRowInfo,
    p = zl(n, s, o, d),
    b = p.prefixCls,
    v = p.flattenColumns,
    y = p.expandedRowClassName,
    w = p.expandedRowRender,
    E = p.rowProps,
    $ = p.expanded,
    N = p.rowSupportExpand,
    M = i.useRef(!1);
  M.current || (M.current = $);
  var R = Fl(y, n, o, d),
    O = i.createElement(
      f,
      Se({}, E, {
        "data-row-key": s,
        className: F(t, "".concat(b, "-row"), "".concat(b, "-row-level-").concat(d), E?.className, K({}, R, d >= 1)),
        style: ae(ae({}, r), E?.style),
      }),
      v.map(function (x, k) {
        var T = x.render,
          I = x.dataIndex,
          D = x.className,
          j = Hl(p, x, k, d, o, l, h?.offset),
          P = j.key,
          _ = j.fixedInfo,
          B = j.appendCellNode,
          G = j.additionalCellProps;
        return i.createElement(
          An,
          Se(
            {
              className: D,
              ellipsis: x.ellipsis,
              align: x.align,
              scope: x.rowScope,
              component: x.rowScope ? g : u,
              prefixCls: b,
              key: P,
              record: n,
              index: o,
              renderIndex: a,
              dataIndex: I,
              render: T,
              shouldCellUpdate: x.shouldCellUpdate,
            },
            _,
            { appendNode: B, additionalProps: G },
          ),
        );
      }),
    ),
    S;
  if (N && (M.current || $)) {
    var C = w(n, o, d + 1, $);
    S = i.createElement(
      Al,
      {
        expanded: $,
        className: F("".concat(b, "-expanded-row"), "".concat(b, "-expanded-row-level-").concat(d + 1), R),
        prefixCls: b,
        component: f,
        cellComponent: u,
        colSpan: h ? h.colSpan : v.length,
        stickyOffset: h?.sticky,
        isEmpty: !1,
      },
      C,
    );
  }
  return i.createElement(i.Fragment, null, O, S);
}
const ff = zn(uf);
function mf(e) {
  var t = e.columnKey,
    r = e.onColumnResize,
    n = e.column,
    o = i.useRef();
  return (
    Kt(function () {
      o.current && r(t, o.current.offsetWidth);
    }, []),
    i.createElement(
      Yo,
      { data: t },
      i.createElement(
        "td",
        { ref: o, style: { paddingTop: 0, paddingBottom: 0, borderTop: 0, borderBottom: 0, height: 0 } },
        i.createElement("div", { style: { height: 0, overflow: "hidden", fontWeight: "bold" } }, n?.title || " "),
      ),
    )
  );
}
function pf(e) {
  var t = e.prefixCls,
    r = e.columnsKey,
    n = e.onColumnResize,
    o = e.columns,
    a = i.useRef(null),
    s = ct(vt, ["measureRowRender"]),
    l = s.measureRowRender,
    c = i.createElement(
      "tr",
      { "aria-hidden": "true", className: "".concat(t, "-measure-row"), style: { height: 0 }, ref: a },
      i.createElement(
        Yo.Collection,
        {
          onBatchResize: function (f) {
            rc(a.current) &&
              f.forEach(function (u) {
                var g = u.data,
                  h = u.size;
                n(g, h.offsetWidth);
              });
          },
        },
        r.map(function (d) {
          var f = o.find(function (u) {
            return u.key === d;
          });
          return i.createElement(mf, { key: d, columnKey: d, onColumnResize: n, column: f });
        }),
      ),
    );
  return l ? l(c) : c;
}
function gf(e) {
  var t = e.data,
    r = e.measureColumnWidth,
    n = ct(vt, [
      "prefixCls",
      "getComponent",
      "onColumnResize",
      "flattenColumns",
      "getRowKey",
      "expandedKeys",
      "childrenColumnName",
      "emptyNode",
      "expandedRowOffset",
      "fixedInfoList",
      "colWidths",
    ]),
    o = n.prefixCls,
    a = n.getComponent,
    s = n.onColumnResize,
    l = n.flattenColumns,
    c = n.getRowKey,
    d = n.expandedKeys,
    f = n.childrenColumnName,
    u = n.emptyNode,
    g = n.expandedRowOffset,
    h = g === void 0 ? 0 : g,
    p = n.colWidths,
    b = Kl(t, f, d, c),
    v = i.useMemo(
      function () {
        return b.map(function (S) {
          return S.rowKey;
        });
      },
      [b],
    ),
    y = i.useRef({ renderWithProps: !1 }),
    w = i.useMemo(
      function () {
        for (var S = l.length - h, C = 0, x = 0; x < h; x += 1) C += p[x] || 0;
        return { offset: h, colSpan: S, sticky: C };
      },
      [l.length, h, p],
    ),
    E = a(["body", "wrapper"], "tbody"),
    $ = a(["body", "row"], "tr"),
    N = a(["body", "cell"], "td"),
    M = a(["body", "cell"], "th"),
    R;
  t.length
    ? (R = b.map(function (S, C) {
        var x = S.record,
          k = S.indent,
          T = S.index,
          I = S.rowKey;
        return i.createElement(ff, {
          key: I,
          rowKey: I,
          rowKeys: v,
          record: x,
          index: C,
          renderIndex: T,
          rowComponent: $,
          cellComponent: N,
          scopeCellComponent: M,
          indent: k,
          expandedRowInfo: w,
        });
      }))
    : (R = i.createElement(
        Al,
        {
          expanded: !0,
          className: "".concat(o, "-placeholder"),
          prefixCls: o,
          component: $,
          cellComponent: N,
          colSpan: l.length,
          isEmpty: !0,
        },
        u,
      ));
  var O = Gr(l);
  return i.createElement(
    Dl.Provider,
    { value: y.current },
    i.createElement(
      E,
      { className: "".concat(o, "-tbody") },
      r && i.createElement(pf, { prefixCls: o, columnsKey: O, onColumnResize: s, columns: l }),
      R,
    ),
  );
}
const hf = zn(gf);
var vf = ["expandable"],
  nr = "RC_TABLE_INTERNAL_COL_DEFINE";
function bf(e) {
  var t = e.expandable,
    r = wt(e, vf),
    n;
  return (
    "expandable" in e ? (n = ae(ae({}, r), t)) : (n = r),
    n.showExpandColumn === !1 && (n.expandIconColumnIndex = -1),
    n
  );
}
var yf = ["columnType"];
function Wl(e) {
  for (
    var t = e.colWidths,
      r = e.columns,
      n = e.columCount,
      o = ct(vt, ["tableLayout"]),
      a = o.tableLayout,
      s = [],
      l = n || r.length,
      c = !1,
      d = l - 1;
    d >= 0;
    d -= 1
  ) {
    var f = t[d],
      u = r && r[d],
      g = void 0,
      h = void 0;
    if ((u && ((g = u[nr]), a === "auto" && (h = u.minWidth)), f || h || g || c)) {
      var p = g || {};
      p.columnType;
      var b = wt(p, yf);
      (s.unshift(i.createElement("col", Se({ key: d, style: { width: f, minWidth: h } }, b))), (c = !0));
    }
  }
  return s.length > 0 ? i.createElement("colgroup", null, s) : null;
}
var xf = [
  "className",
  "noData",
  "columns",
  "flattenColumns",
  "colWidths",
  "colGroup",
  "columCount",
  "stickyOffsets",
  "direction",
  "fixHeader",
  "stickyTopOffset",
  "stickyBottomOffset",
  "stickyClassName",
  "scrollX",
  "tableLayout",
  "onScroll",
  "children",
];
function Sf(e, t) {
  return i.useMemo(
    function () {
      for (var r = [], n = 0; n < t; n += 1) {
        var o = e[n];
        if (o !== void 0) r[n] = o;
        else return null;
      }
      return r;
    },
    [e.join("_"), t],
  );
}
var Cf = i.forwardRef(function (e, t) {
  var r = e.className,
    n = e.noData,
    o = e.columns,
    a = e.flattenColumns,
    s = e.colWidths,
    l = e.colGroup,
    c = e.columCount,
    d = e.stickyOffsets,
    f = e.direction,
    u = e.fixHeader,
    g = e.stickyTopOffset,
    h = e.stickyBottomOffset,
    p = e.stickyClassName,
    b = e.scrollX,
    v = e.tableLayout,
    y = v === void 0 ? "fixed" : v,
    w = e.onScroll,
    E = e.children,
    $ = wt(e, xf),
    N = ct(vt, ["prefixCls", "scrollbarSize", "isSticky", "getComponent"]),
    M = N.prefixCls,
    R = N.scrollbarSize,
    O = N.isSticky,
    S = N.getComponent,
    C = S(["header", "table"], "table"),
    x = O && !u ? 0 : R,
    k = i.useRef(null),
    T = i.useCallback(function (L) {
      (Na(t, L), Na(k, L));
    }, []);
  i.useEffect(function () {
    function L(A) {
      var J = A,
        ue = J.currentTarget,
        se = J.deltaX;
      se && (w({ currentTarget: ue, scrollLeft: ue.scrollLeft + se }), A.preventDefault());
    }
    var W = k.current;
    return (
      W?.addEventListener("wheel", L, { passive: !1 }),
      function () {
        W?.removeEventListener("wheel", L);
      }
    );
  }, []);
  var I = a[a.length - 1],
    D = {
      fixed: I ? I.fixed : null,
      scrollbar: !0,
      onHeaderCell: function () {
        return { className: "".concat(M, "-cell-scrollbar") };
      },
    },
    j = i.useMemo(
      function () {
        return x ? [].concat(Le(o), [D]) : o;
      },
      [x, o],
    ),
    P = i.useMemo(
      function () {
        return x ? [].concat(Le(a), [D]) : a;
      },
      [x, a],
    ),
    _ = i.useMemo(
      function () {
        var L = d.right,
          W = d.left;
        return ae(
          ae({}, d),
          {},
          {
            left:
              f === "rtl"
                ? [].concat(
                    Le(
                      W.map(function (A) {
                        return A + x;
                      }),
                    ),
                    [0],
                  )
                : W,
            right:
              f === "rtl"
                ? L
                : [].concat(
                    Le(
                      L.map(function (A) {
                        return A + x;
                      }),
                    ),
                    [0],
                  ),
            isSticky: O,
          },
        );
      },
      [x, d, O],
    ),
    B = Sf(s, c),
    G = i.useMemo(
      function () {
        return n ||
          !B ||
          B.length === 0 ||
          B.every(function (L) {
            return !L;
          })
          ? l
          : i.createElement(Wl, { colWidths: [].concat(Le(B), [x]), columCount: c + 1, columns: P });
      },
      [n, B, l, x, c, P],
    );
  return i.createElement(
    "div",
    { style: ae({ overflow: "hidden" }, O ? { top: g, bottom: h } : {}), ref: T, className: F(r, K({}, p, !!p)) },
    i.createElement(
      C,
      { style: { tableLayout: y, minWidth: "100%", width: b } },
      G,
      E(ae(ae({}, $), {}, { stickyOffsets: _, columns: j, flattenColumns: P })),
    ),
  );
});
const ei = i.memo(Cf);
var wf = function (t) {
  var r = t.cells,
    n = t.stickyOffsets,
    o = t.flattenColumns,
    a = t.rowComponent,
    s = t.cellComponent,
    l = t.onHeaderRow,
    c = t.index,
    d = ct(vt, ["prefixCls", "direction"]),
    f = d.prefixCls,
    u = d.direction,
    g;
  l &&
    (g = l(
      r.map(function (p) {
        return p.column;
      }),
      c,
    ));
  var h = Gr(
    r.map(function (p) {
      return p.column;
    }),
  );
  return i.createElement(
    a,
    g,
    r.map(function (p, b) {
      var v = p.column,
        y = aa(p.colStart, p.colEnd, o, n, u),
        w;
      return (
        v && v.onHeaderCell && (w = p.column.onHeaderCell(v)),
        i.createElement(
          An,
          Se(
            {},
            p,
            {
              scope: v.title ? (p.colSpan > 1 ? "colgroup" : "col") : null,
              ellipsis: v.ellipsis,
              align: v.align,
              component: s,
              prefixCls: f,
              key: h[b],
            },
            y,
            { additionalProps: w, rowType: "header" },
          ),
        )
      );
    }),
  );
};
function $f(e) {
  var t = [];
  function r(s, l) {
    var c = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : 0;
    t[c] = t[c] || [];
    var d = l,
      f = s.filter(Boolean).map(function (u) {
        var g = { key: u.key, className: u.className || "", children: u.title, column: u, colStart: d },
          h = 1,
          p = u.children;
        return (
          p &&
            p.length > 0 &&
            ((h = r(p, d, c + 1).reduce(function (b, v) {
              return b + v;
            }, 0)),
            (g.hasSubColumns = !0)),
          "colSpan" in u && (h = u.colSpan),
          "rowSpan" in u && (g.rowSpan = u.rowSpan),
          (g.colSpan = h),
          (g.colEnd = g.colStart + h - 1),
          t[c].push(g),
          (d += h),
          h
        );
      });
    return f;
  }
  r(e, 0);
  for (
    var n = t.length,
      o = function (l) {
        t[l].forEach(function (c) {
          !("rowSpan" in c) && !c.hasSubColumns && (c.rowSpan = n - l);
        });
      },
      a = 0;
    a < n;
    a += 1
  )
    o(a);
  return t;
}
var Nf = function (t) {
  var r = t.stickyOffsets,
    n = t.columns,
    o = t.flattenColumns,
    a = t.onHeaderRow,
    s = ct(vt, ["prefixCls", "getComponent"]),
    l = s.prefixCls,
    c = s.getComponent,
    d = i.useMemo(
      function () {
        return $f(n);
      },
      [n],
    ),
    f = c(["header", "wrapper"], "thead"),
    u = c(["header", "row"], "tr"),
    g = c(["header", "cell"], "th");
  return i.createElement(
    f,
    { className: "".concat(l, "-thead") },
    d.map(function (h, p) {
      var b = i.createElement(wf, {
        key: p,
        flattenColumns: o,
        cells: h,
        stickyOffsets: r,
        rowComponent: u,
        cellComponent: g,
        onHeaderRow: a,
        index: p,
      });
      return b;
    }),
  );
};
const ti = zn(Nf);
function ni(e) {
  var t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : "";
  return typeof t == "number" ? t : t.endsWith("%") ? (e * parseFloat(t)) / 100 : null;
}
function Ef(e, t, r) {
  return i.useMemo(
    function () {
      if (t && t > 0) {
        var n = 0,
          o = 0;
        e.forEach(function (g) {
          var h = ni(t, g.width);
          h ? (n += h) : (o += 1);
        });
        var a = Math.max(t, r),
          s = Math.max(a - n, o),
          l = o,
          c = s / o,
          d = 0,
          f = e.map(function (g) {
            var h = ae({}, g),
              p = ni(t, h.width);
            if (p) h.width = p;
            else {
              var b = Math.floor(c);
              ((h.width = l === 1 ? s : b), (s -= b), (l -= 1));
            }
            return ((d += h.width), h);
          });
        if (d < a) {
          var u = a / d;
          ((s = a),
            f.forEach(function (g, h) {
              var p = Math.floor(g.width * u);
              ((g.width = h === f.length - 1 ? s : p), (s -= p));
            }));
        }
        return [f, Math.max(d, a)];
      }
      return [e, t];
    },
    [e, t, r],
  );
}
var If = ["children"],
  kf = ["fixed"];
function ia(e) {
  return qo(e)
    .filter(function (t) {
      return i.isValidElement(t);
    })
    .map(function (t) {
      var r = t.key,
        n = t.props,
        o = n.children,
        a = wt(n, If),
        s = ae({ key: r }, a);
      return (o && (s.children = ia(o)), s);
    });
}
function Gl(e) {
  return e
    .filter(function (t) {
      return t && Rt(t) === "object" && !t.hidden;
    })
    .map(function (t) {
      var r = t.children;
      return r && r.length > 0 ? ae(ae({}, t), {}, { children: Gl(r) }) : t;
    });
}
function Io(e) {
  var t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : "key";
  return e
    .filter(function (r) {
      return r && Rt(r) === "object";
    })
    .reduce(function (r, n, o) {
      var a = n.fixed,
        s = a === !0 ? "left" : a,
        l = "".concat(t, "-").concat(o),
        c = n.children;
      return c && c.length > 0
        ? [].concat(
            Le(r),
            Le(
              Io(c, l).map(function (d) {
                var f;
                return ae(ae({}, d), {}, { fixed: (f = d.fixed) !== null && f !== void 0 ? f : s });
              }),
            ),
          )
        : [].concat(Le(r), [ae(ae({ key: l }, n), {}, { fixed: s })]);
    }, []);
}
function Rf(e) {
  return e.map(function (t) {
    var r = t.fixed,
      n = wt(t, kf),
      o = r;
    return (r === "left" ? (o = "right") : r === "right" && (o = "left"), ae({ fixed: o }, n));
  });
}
function jf(e, t) {
  var r = e.prefixCls,
    n = e.columns,
    o = e.children,
    a = e.expandable,
    s = e.expandedKeys,
    l = e.columnTitle,
    c = e.getRowKey,
    d = e.onTriggerExpand,
    f = e.expandIcon,
    u = e.rowExpandable,
    g = e.expandIconColumnIndex,
    h = e.expandedRowOffset,
    p = h === void 0 ? 0 : h,
    b = e.direction,
    v = e.expandRowByClick,
    y = e.columnWidth,
    w = e.fixed,
    E = e.scrollWidth,
    $ = e.clientWidth,
    N = i.useMemo(
      function () {
        var I = n || ia(o) || [];
        return Gl(I.slice());
      },
      [n, o],
    ),
    M = i.useMemo(
      function () {
        if (a) {
          var I = N.slice();
          if (!I.includes(nn)) {
            var D = g || 0,
              j = D === 0 && w === "right" ? N.length : D;
            j >= 0 && I.splice(j, 0, nn);
          }
          var P = I.indexOf(nn);
          I = I.filter(function (L, W) {
            return L !== nn || W === P;
          });
          var _ = N[P],
            B;
          w ? (B = w) : (B = _ ? _.fixed : null);
          var G = K(
            K(
              K(
                K(
                  K(
                    K({}, nr, { className: "".concat(r, "-expand-icon-col"), columnType: "EXPAND_COLUMN" }),
                    "title",
                    l,
                  ),
                  "fixed",
                  B,
                ),
                "className",
                "".concat(r, "-row-expand-icon-cell"),
              ),
              "width",
              y,
            ),
            "render",
            function (W, A, J) {
              var ue = c(A, J),
                se = s.has(ue),
                le = u ? u(A) : !0,
                U = f({ prefixCls: r, expanded: se, expandable: le, record: A, onExpand: d });
              return v
                ? i.createElement(
                    "span",
                    {
                      onClick: function (de) {
                        return de.stopPropagation();
                      },
                    },
                    U,
                  )
                : U;
            },
          );
          return I.map(function (L, W) {
            var A = L === nn ? G : L;
            return W < p ? ae(ae({}, A), {}, { fixed: A.fixed || "left" }) : A;
          });
        }
        return N.filter(function (L) {
          return L !== nn;
        });
      },
      [a, N, c, s, f, b, p],
    ),
    R = i.useMemo(
      function () {
        var I = M;
        return (
          t && (I = t(I)),
          I.length ||
            (I = [
              {
                render: function () {
                  return null;
                },
              },
            ]),
          I
        );
      },
      [t, M, b],
    ),
    O = i.useMemo(
      function () {
        return b === "rtl" ? Rf(Io(R)) : Io(R);
      },
      [R, b, E],
    ),
    S = i.useMemo(
      function () {
        for (var I = -1, D = O.length - 1; D >= 0; D -= 1) {
          var j = O[D].fixed;
          if (j === "left" || j === !0) {
            I = D;
            break;
          }
        }
        if (I >= 0)
          for (var P = 0; P <= I; P += 1) {
            var _ = O[P].fixed;
            if (_ !== "left" && _ !== !0) return !0;
          }
        var B = O.findIndex(function (W) {
          var A = W.fixed;
          return A === "right";
        });
        if (B >= 0)
          for (var G = B; G < O.length; G += 1) {
            var L = O[G].fixed;
            if (L !== "right") return !0;
          }
        return !1;
      },
      [O],
    ),
    C = Ef(O, E, $),
    x = ke(C, 2),
    k = x[0],
    T = x[1];
  return [R, k, T, S];
}
function Of(e, t, r) {
  var n = bf(e),
    o = n.expandIcon,
    a = n.expandedRowKeys,
    s = n.defaultExpandedRowKeys,
    l = n.defaultExpandAllRows,
    c = n.expandedRowRender,
    d = n.onExpand,
    f = n.onExpandedRowsChange,
    u = n.childrenColumnName,
    g = o || cf,
    h = u || "children",
    p = i.useMemo(
      function () {
        return c
          ? "row"
          : (e.expandable && e.internalHooks === ur && e.expandable.__PARENT_RENDER_ICON__) ||
              t.some(function (N) {
                return N && Rt(N) === "object" && N[h];
              })
            ? "nest"
            : !1;
      },
      [!!c, t],
    ),
    b = i.useState(function () {
      return s || (l ? df(t, r, h) : []);
    }),
    v = ke(b, 2),
    y = v[0],
    w = v[1],
    E = i.useMemo(
      function () {
        return new Set(a || y || []);
      },
      [a, y],
    ),
    $ = i.useCallback(
      function (N) {
        var M = r(N, t.indexOf(N)),
          R,
          O = E.has(M);
        (O ? (E.delete(M), (R = Le(E))) : (R = [].concat(Le(E), [M])), w(R), d && d(!O, N), f && f(R));
      },
      [r, E, t, d, f],
    );
  return [n, p, E, g, h, $];
}
function Tf(e, t, r) {
  var n = e.map(function (o, a) {
    return aa(a, a, e, t, r);
  });
  return qi(
    function () {
      return n;
    },
    [n],
    function (o, a) {
      return !rr(o, a);
    },
  );
}
function Mf(e) {
  var t = i.useRef(e),
    r = i.useState({}),
    n = ke(r, 2),
    o = n[1],
    a = i.useRef(null),
    s = i.useRef([]);
  function l(c) {
    s.current.push(c);
    var d = Promise.resolve();
    ((a.current = d),
      d.then(function () {
        if (a.current === d) {
          var f = s.current,
            u = t.current;
          ((s.current = []),
            f.forEach(function (g) {
              t.current = g(t.current);
            }),
            (a.current = null),
            u !== t.current && o({}));
        }
      }));
  }
  return (
    i.useEffect(function () {
      return function () {
        a.current = null;
      };
    }, []),
    [t.current, l]
  );
}
function Pf(e) {
  var t = i.useRef(null),
    r = i.useRef();
  function n() {
    window.clearTimeout(r.current);
  }
  function o(s) {
    ((t.current = s),
      n(),
      (r.current = window.setTimeout(function () {
        ((t.current = null), (r.current = void 0));
      }, 100)));
  }
  function a() {
    return t.current;
  }
  return (
    i.useEffect(function () {
      return n;
    }, []),
    [o, a]
  );
}
function Df() {
  var e = i.useState(-1),
    t = ke(e, 2),
    r = t[0],
    n = t[1],
    o = i.useState(-1),
    a = ke(o, 2),
    s = a[0],
    l = a[1],
    c = i.useCallback(function (d, f) {
      (n(d), l(f));
    }, []);
  return [r, s, c];
}
var ri = Wi() ? window : null;
function Bf(e, t) {
  var r = Rt(e) === "object" ? e : {},
    n = r.offsetHeader,
    o = n === void 0 ? 0 : n,
    a = r.offsetSummary,
    s = a === void 0 ? 0 : a,
    l = r.offsetScroll,
    c = l === void 0 ? 0 : l,
    d = r.getContainer,
    f =
      d === void 0
        ? function () {
            return ri;
          }
        : d,
    u = f() || ri,
    g = !!e;
  return i.useMemo(
    function () {
      return {
        isSticky: g,
        stickyClassName: g ? "".concat(t, "-sticky-holder") : "",
        offsetHeader: o,
        offsetSummary: s,
        offsetScroll: c,
        container: u,
      };
    },
    [g, c, o, s, t, u],
  );
}
function _f(e, t, r) {
  var n = i.useMemo(
    function () {
      var o = t.length,
        a = function (d, f, u) {
          for (var g = [], h = 0, p = d; p !== f; p += u) (g.push(h), t[p].fixed && (h += e[p] || 0));
          return g;
        },
        s = a(0, o, 1),
        l = a(o - 1, -1, -1).reverse();
      return r === "rtl" ? { left: l, right: s } : { left: s, right: l };
    },
    [e, t, r],
  );
  return n;
}
function oi(e) {
  var t = e.className,
    r = e.children;
  return i.createElement("div", { className: t }, r);
}
function ai(e) {
  var t = Wo(e),
    r = t.getBoundingClientRect(),
    n = document.documentElement;
  return {
    left: r.left + (window.pageXOffset || n.scrollLeft) - (n.clientLeft || document.body.clientLeft || 0),
    top: r.top + (window.pageYOffset || n.scrollTop) - (n.clientTop || document.body.clientTop || 0),
  };
}
var Lf = function (t, r) {
  var n,
    o,
    a = t.scrollBodyRef,
    s = t.onScroll,
    l = t.offsetScroll,
    c = t.container,
    d = t.direction,
    f = ct(vt, "prefixCls"),
    u = ((n = a.current) === null || n === void 0 ? void 0 : n.scrollWidth) || 0,
    g = ((o = a.current) === null || o === void 0 ? void 0 : o.clientWidth) || 0,
    h = u && g * (g / u),
    p = i.useRef(),
    b = Mf({ scrollLeft: 0, isHiddenScrollBar: !0 }),
    v = ke(b, 2),
    y = v[0],
    w = v[1],
    E = i.useRef({ delta: 0, x: 0 }),
    $ = i.useState(!1),
    N = ke($, 2),
    M = N[0],
    R = N[1],
    O = i.useRef(null);
  i.useEffect(function () {
    return function () {
      Qt.cancel(O.current);
    };
  }, []);
  var S = function () {
      R(!1);
    },
    C = function (D) {
      (D.persist(), (E.current.delta = D.pageX - y.scrollLeft), (E.current.x = 0), R(!0), D.preventDefault());
    },
    x = function (D) {
      var j,
        P = D || ((j = window) === null || j === void 0 ? void 0 : j.event),
        _ = P.buttons;
      if (!M || _ === 0) {
        M && R(!1);
        return;
      }
      var B = E.current.x + D.pageX - E.current.x - E.current.delta,
        G = d === "rtl";
      B = Math.max(G ? h - g : 0, Math.min(G ? 0 : g - h, B));
      var L = !G || Math.abs(B) + Math.abs(h) < g;
      L && (s({ scrollLeft: (B / g) * (u + 2) }), (E.current.x = D.pageX));
    },
    k = function () {
      (Qt.cancel(O.current),
        (O.current = Qt(function () {
          if (a.current) {
            var D = ai(a.current).top,
              j = D + a.current.offsetHeight,
              P = c === window ? document.documentElement.scrollTop + window.innerHeight : ai(c).top + c.clientHeight;
            w(function (_) {
              return ae(ae({}, _), {}, { isHiddenScrollBar: j - ja() <= P || D >= P - l });
            });
          }
        })));
    },
    T = function (D) {
      w(function (j) {
        return ae(ae({}, j), {}, { scrollLeft: u ? (D / u) * g : 0 });
      });
    };
  return (
    i.useImperativeHandle(r, function () {
      return { setScrollLeft: T, checkScrollBarVisible: k };
    }),
    i.useEffect(
      function () {
        var I = Da(document.body, "mouseup", S, !1),
          D = Da(document.body, "mousemove", x, !1);
        return (
          k(),
          function () {
            (I.remove(), D.remove());
          }
        );
      },
      [h, M],
    ),
    i.useEffect(
      function () {
        if (a.current) {
          for (var I = [], D = Wo(a.current); D;) (I.push(D), (D = D.parentElement));
          return (
            I.forEach(function (j) {
              return j.addEventListener("scroll", k, !1);
            }),
            window.addEventListener("resize", k, !1),
            window.addEventListener("scroll", k, !1),
            c.addEventListener("scroll", k, !1),
            function () {
              (I.forEach(function (j) {
                return j.removeEventListener("scroll", k);
              }),
                window.removeEventListener("resize", k),
                window.removeEventListener("scroll", k),
                c.removeEventListener("scroll", k));
            }
          );
        }
      },
      [c],
    ),
    i.useEffect(
      function () {
        y.isHiddenScrollBar ||
          w(function (I) {
            var D = a.current;
            return D ? ae(ae({}, I), {}, { scrollLeft: (D.scrollLeft / D.scrollWidth) * D.clientWidth }) : I;
          });
      },
      [y.isHiddenScrollBar],
    ),
    u <= g || !h || y.isHiddenScrollBar
      ? null
      : i.createElement(
          "div",
          { style: { height: ja(), width: g, bottom: l }, className: "".concat(f, "-sticky-scroll") },
          i.createElement("div", {
            onMouseDown: C,
            ref: p,
            className: F("".concat(f, "-sticky-scroll-bar"), K({}, "".concat(f, "-sticky-scroll-bar-active"), M)),
            style: { width: "".concat(h, "px"), transform: "translate3d(".concat(y.scrollLeft, "px, 0, 0)") },
          }),
        )
  );
};
const Kf = i.forwardRef(Lf);
var Vl = "rc-table",
  zf = [],
  Af = {};
function Ff() {
  return "No Data";
}
function Hf(e, t) {
  var r = ae({ rowKey: "key", prefixCls: Vl, emptyText: Ff }, e),
    n = r.prefixCls,
    o = r.className,
    a = r.rowClassName,
    s = r.style,
    l = r.data,
    c = r.rowKey,
    d = r.scroll,
    f = r.tableLayout,
    u = r.direction,
    g = r.title,
    h = r.footer,
    p = r.summary,
    b = r.caption,
    v = r.id,
    y = r.showHeader,
    w = r.components,
    E = r.emptyText,
    $ = r.onRow,
    N = r.onHeaderRow,
    M = r.measureRowRender,
    R = r.onScroll,
    O = r.internalHooks,
    S = r.transformColumns,
    C = r.internalRefs,
    x = r.tailor,
    k = r.getContainerWidth,
    T = r.sticky,
    I = r.rowHoverable,
    D = I === void 0 ? !0 : I,
    j = l || zf,
    P = !!j.length,
    _ = O === ur,
    B = i.useCallback(
      function (je, Pe) {
        return Ho(w, je) || Pe;
      },
      [w],
    ),
    G = i.useMemo(
      function () {
        return typeof c == "function"
          ? c
          : function (je) {
              var Pe = je && je[c];
              return Pe;
            };
      },
      [c],
    ),
    L = B(["body"]),
    W = Df(),
    A = ke(W, 3),
    J = A[0],
    ue = A[1],
    se = A[2],
    le = Of(r, j, G),
    U = ke(le, 6),
    ee = U[0],
    de = U[1],
    me = U[2],
    Z = U[3],
    H = U[4],
    V = U[5],
    Q = d?.x,
    q = i.useState(0),
    ne = ke(q, 2),
    ge = ne[0],
    Ke = ne[1],
    Oe = jf(
      ae(
        ae(ae({}, r), ee),
        {},
        {
          expandable: !!ee.expandedRowRender,
          columnTitle: ee.columnTitle,
          expandedKeys: me,
          getRowKey: G,
          onTriggerExpand: V,
          expandIcon: Z,
          expandIconColumnIndex: ee.expandIconColumnIndex,
          direction: u,
          scrollWidth: _ && x && typeof Q == "number" ? Q : null,
          clientWidth: ge,
        },
      ),
      _ ? S : null,
    ),
    X = ke(Oe, 4),
    te = X[0],
    re = X[1],
    ve = X[2],
    he = X[3],
    Ie = ve ?? Q,
    He = i.useMemo(
      function () {
        return { columns: te, flattenColumns: re };
      },
      [te, re],
    ),
    We = i.useRef(),
    Ae = i.useRef(),
    we = i.useRef(),
    ce = i.useRef();
  i.useImperativeHandle(t, function () {
    return {
      nativeElement: We.current,
      scrollTo: function (Pe) {
        var ut;
        if (we.current instanceof HTMLElement) {
          var Et = Pe.index,
            ft = Pe.top,
            En = Pe.key;
          if (Xu(ft)) {
            var mn;
            (mn = we.current) === null || mn === void 0 || mn.scrollTo({ top: ft });
          } else {
            var pn,
              Qn = En ?? G(j[Et]);
            (pn = we.current.querySelector('[data-row-key="'.concat(Qn, '"]'))) === null ||
              pn === void 0 ||
              pn.scrollIntoView();
          }
        } else (ut = we.current) !== null && ut !== void 0 && ut.scrollTo && we.current.scrollTo(Pe);
      },
    };
  });
  var Y = i.useRef(),
    be = i.useState(!1),
    ze = ke(be, 2),
    De = ze[0],
    fe = ze[1],
    Ue = i.useState(!1),
    $e = ke(Ue, 2),
    Ge = $e[0],
    et = $e[1],
    tt = i.useState(new Map()),
    ie = ke(tt, 2),
    pe = ie[0],
    Ne = ie[1],
    Ce = Gr(re),
    Fe = Ce.map(function (je) {
      return pe.get(je);
    }),
    Ye = i.useMemo(
      function () {
        return Fe;
      },
      [Fe.join("_")],
    ),
    at = _f(Ye, re, u),
    it = d && Eo(d.y),
    nt = (d && Eo(Ie)) || !!ee.fixed,
    Te =
      nt &&
      re.some(function (je) {
        var Pe = je.fixed;
        return Pe;
      }),
    Ze = i.useRef(),
    yt = Bf(T, n),
    Nt = yt.isSticky,
    Wn = yt.offsetHeader,
    Ht = yt.offsetSummary,
    Gn = yt.offsetScroll,
    xe = yt.stickyClassName,
    Be = yt.container,
    Re = i.useMemo(
      function () {
        return p?.(j);
      },
      [p, j],
    ),
    Ve = (it || Nt) && i.isValidElement(Re) && Re.type === Vr && Re.props.fixed,
    dt,
    pt,
    gt;
  (it && (pt = { overflowY: P ? "scroll" : "auto", maxHeight: d.y }),
    nt &&
      ((dt = { overflowX: "auto" }),
      it || (pt = { overflowY: "hidden" }),
      (gt = { width: Ie === !0 ? "auto" : Ie, minWidth: "100%" })));
  var rt = i.useCallback(function (je, Pe) {
      Ne(function (ut) {
        if (ut.get(je) !== Pe) {
          var Et = new Map(ut);
          return (Et.set(je, Pe), Et);
        }
        return ut;
      });
    }, []),
    Vn = Pf(),
    wn = ke(Vn, 2),
    fn = wn[0],
    Un = wn[1];
  function Wt(je, Pe) {
    Pe &&
      (typeof Pe == "function"
        ? Pe(je)
        : Pe.scrollLeft !== je &&
          ((Pe.scrollLeft = je),
          Pe.scrollLeft !== je &&
            setTimeout(function () {
              Pe.scrollLeft = je;
            }, 0)));
  }
  var Bt = Dt(function (je) {
      var Pe = je.currentTarget,
        ut = je.scrollLeft,
        Et = u === "rtl",
        ft = typeof ut == "number" ? ut : Pe.scrollLeft,
        En = Pe || Af;
      if (!Un() || Un() === En) {
        var mn;
        (fn(En),
          Wt(ft, Ae.current),
          Wt(ft, we.current),
          Wt(ft, Y.current),
          Wt(ft, (mn = Ze.current) === null || mn === void 0 ? void 0 : mn.setScrollLeft));
      }
      var pn = Pe || Ae.current;
      if (pn) {
        var Qn = _ && x && typeof Ie == "number" ? Ie : pn.scrollWidth,
          no = pn.clientWidth;
        if (Qn === no) {
          (fe(!1), et(!1));
          return;
        }
        Et ? (fe(-ft < Qn - no), et(-ft > 0)) : (fe(ft > 0), et(ft < Qn - no));
      }
    }),
    $n = Dt(function (je) {
      (Bt(je), R?.(je));
    }),
    Zt = function () {
      if (nt && we.current) {
        var Pe;
        Bt({
          currentTarget: Wo(we.current),
          scrollLeft: (Pe = we.current) === null || Pe === void 0 ? void 0 : Pe.scrollLeft,
        });
      } else (fe(!1), et(!1));
    },
    qn = function (Pe) {
      var ut,
        Et = Pe.width;
      (ut = Ze.current) === null || ut === void 0 || ut.checkScrollBarVisible();
      var ft = We.current ? We.current.offsetWidth : Et;
      (_ && k && We.current && (ft = k(We.current, ft) || ft), ft !== ge && (Zt(), Ke(ft)));
    },
    fr = i.useRef(!1);
  (i.useEffect(
    function () {
      fr.current && Zt();
    },
    [nt, l, te.length],
  ),
    i.useEffect(function () {
      fr.current = !0;
    }, []));
  var ye = i.useState(0),
    _e = ke(ye, 2),
    qe = _e[0],
    jt = _e[1],
    Nn = i.useState(!0),
    ga = ke(Nn, 2),
    ha = ga[0],
    hs = ga[1];
  (Kt(function () {
    ((!x || !_) && (we.current instanceof Element ? jt(Oa(we.current).width) : jt(Oa(ce.current).width)),
      hs(td("position", "sticky")));
  }, []),
    i.useEffect(function () {
      _ && C && (C.body.current = we.current);
    }));
  var vs = i.useCallback(
      function (je) {
        return i.createElement(i.Fragment, null, i.createElement(ti, je), Ve === "top" && i.createElement(gr, je, Re));
      },
      [Ve, Re],
    ),
    bs = i.useCallback(
      function (je) {
        return i.createElement(gr, je, Re);
      },
      [Re],
    ),
    va = B(["table"], "table"),
    Xn = i.useMemo(
      function () {
        return (
          f ||
          (Te
            ? Ie === "max-content"
              ? "auto"
              : "fixed"
            : it ||
                Nt ||
                re.some(function (je) {
                  var Pe = je.ellipsis;
                  return Pe;
                })
              ? "fixed"
              : "auto")
        );
      },
      [it, Te, re, f, Nt],
    ),
    Jr,
    Zr = { colWidths: Ye, columCount: re.length, stickyOffsets: at, onHeaderRow: N, fixHeader: it, scroll: d },
    ba = i.useMemo(
      function () {
        return P ? null : typeof E == "function" ? E() : E;
      },
      [P, E],
    ),
    ya = i.createElement(hf, { data: j, measureColumnWidth: it || nt || Nt }),
    mr = i.createElement(Wl, {
      colWidths: re.map(function (je) {
        var Pe = je.width;
        return Pe;
      }),
      columns: re,
    }),
    xa = b != null ? i.createElement("caption", { className: "".concat(n, "-caption") }, b) : void 0,
    ys = ir(r, { data: !0 }),
    Sa = ir(r, { aria: !0 });
  if (it || Nt) {
    var eo;
    typeof L == "function"
      ? ((eo = L(j, { scrollbarSize: qe, ref: we, onScroll: Bt })),
        (Zr.colWidths = re.map(function (je, Pe) {
          var ut = je.width,
            Et = Pe === re.length - 1 ? ut - qe : ut;
          return typeof Et == "number" && !Number.isNaN(Et) ? Et : 0;
        })))
      : (eo = i.createElement(
          "div",
          { style: ae(ae({}, dt), pt), onScroll: $n, ref: we, className: F("".concat(n, "-body")) },
          i.createElement(
            va,
            Se({ style: ae(ae({}, gt), {}, { tableLayout: Xn }) }, Sa),
            xa,
            mr,
            ya,
            !Ve && Re && i.createElement(gr, { stickyOffsets: at, flattenColumns: re }, Re),
          ),
        ));
    var Ca = ae(
      ae(ae({ noData: !j.length }, Zr), He),
      {},
      { direction: u, stickyClassName: xe, scrollX: Ie, tableLayout: Xn, onScroll: Bt },
    );
    Jr = i.createElement(
      i.Fragment,
      null,
      y !== !1 &&
        i.createElement(
          ei,
          Se({}, Ca, { stickyTopOffset: Wn, className: "".concat(n, "-header"), ref: Ae, colGroup: mr }),
          vs,
        ),
      eo,
      Ve &&
        Ve !== "top" &&
        i.createElement(
          ei,
          Se({}, Ca, { stickyBottomOffset: Ht, className: "".concat(n, "-summary"), ref: Y, colGroup: mr }),
          bs,
        ),
      Nt &&
        we.current &&
        we.current instanceof Element &&
        i.createElement(Kf, {
          ref: Ze,
          offsetScroll: Gn,
          scrollBodyRef: we,
          onScroll: Bt,
          container: Be,
          direction: u,
        }),
    );
  } else
    Jr = i.createElement(
      "div",
      { style: ae(ae({}, dt), pt), className: F("".concat(n, "-content")), onScroll: Bt, ref: we },
      i.createElement(
        va,
        Se({ style: ae(ae({}, gt), {}, { tableLayout: Xn }) }, Sa),
        xa,
        mr,
        y !== !1 && i.createElement(ti, Se({}, Zr, He)),
        ya,
        Re && i.createElement(gr, { stickyOffsets: at, flattenColumns: re }, Re),
      ),
    );
  var to = i.createElement(
    "div",
    Se(
      {
        className: F(
          n,
          o,
          K(
            K(
              K(
                K(
                  K(
                    K(
                      K(
                        K(
                          K(K({}, "".concat(n, "-rtl"), u === "rtl"), "".concat(n, "-ping-left"), De),
                          "".concat(n, "-ping-right"),
                          Ge,
                        ),
                        "".concat(n, "-layout-fixed"),
                        f === "fixed",
                      ),
                      "".concat(n, "-fixed-header"),
                      it,
                    ),
                    "".concat(n, "-fixed-column"),
                    Te,
                  ),
                  "".concat(n, "-fixed-column-gapped"),
                  Te && he,
                ),
                "".concat(n, "-scroll-horizontal"),
                nt,
              ),
              "".concat(n, "-has-fix-left"),
              re[0] && re[0].fixed,
            ),
            "".concat(n, "-has-fix-right"),
            re[re.length - 1] && re[re.length - 1].fixed === "right",
          ),
        ),
        style: s,
        id: v,
        ref: We,
      },
      ys,
    ),
    g && i.createElement(oi, { className: "".concat(n, "-title") }, g(j)),
    i.createElement("div", { ref: ce, className: "".concat(n, "-container") }, Jr),
    h && i.createElement(oi, { className: "".concat(n, "-footer") }, h(j)),
  );
  nt && (to = i.createElement(Yo, { onResize: qn }, to));
  var wa = Tf(re, at, u),
    xs = i.useMemo(
      function () {
        return {
          scrollX: Ie,
          prefixCls: n,
          getComponent: B,
          scrollbarSize: qe,
          direction: u,
          fixedInfoList: wa,
          isSticky: Nt,
          supportSticky: ha,
          componentWidth: ge,
          fixHeader: it,
          fixColumn: Te,
          horizonScroll: nt,
          tableLayout: Xn,
          rowClassName: a,
          expandedRowClassName: ee.expandedRowClassName,
          expandIcon: Z,
          expandableType: de,
          expandRowByClick: ee.expandRowByClick,
          expandedRowRender: ee.expandedRowRender,
          expandedRowOffset: ee.expandedRowOffset,
          onTriggerExpand: V,
          expandIconColumnIndex: ee.expandIconColumnIndex,
          indentSize: ee.indentSize,
          allColumnsFixedLeft: re.every(function (je) {
            return je.fixed === "left";
          }),
          emptyNode: ba,
          columns: te,
          flattenColumns: re,
          onColumnResize: rt,
          colWidths: Ye,
          hoverStartRow: J,
          hoverEndRow: ue,
          onHover: se,
          rowExpandable: ee.rowExpandable,
          onRow: $,
          getRowKey: G,
          expandedKeys: me,
          childrenColumnName: H,
          rowHoverable: D,
          measureRowRender: M,
        };
      },
      [
        Ie,
        n,
        B,
        qe,
        u,
        wa,
        Nt,
        ha,
        ge,
        it,
        Te,
        nt,
        Xn,
        a,
        ee.expandedRowClassName,
        Z,
        de,
        ee.expandRowByClick,
        ee.expandedRowRender,
        ee.expandedRowOffset,
        V,
        ee.expandIconColumnIndex,
        ee.indentSize,
        ba,
        te,
        re,
        rt,
        Ye,
        J,
        ue,
        se,
        ee.rowExpandable,
        $,
        G,
        me,
        H,
        D,
        M,
      ],
    );
  return i.createElement(vt.Provider, { value: xs }, to);
}
var Wf = i.forwardRef(Hf);
function Ul(e) {
  return Pl(Wf, e);
}
var Fn = Ul();
Fn.EXPAND_COLUMN = nn;
Fn.INTERNAL_HOOKS = ur;
Fn.Column = lf;
Fn.ColumnGroup = sf;
Fn.Summary = _l;
var la = ra(null),
  ql = ra(null);
function Gf(e, t, r) {
  var n = t || 1;
  return r[e + n] - (r[e] || 0);
}
function Vf(e) {
  var t = e.rowInfo,
    r = e.column,
    n = e.colIndex,
    o = e.indent,
    a = e.index,
    s = e.component,
    l = e.renderIndex,
    c = e.record,
    d = e.style,
    f = e.className,
    u = e.inverse,
    g = e.getHeight,
    h = r.render,
    p = r.dataIndex,
    b = r.className,
    v = r.width,
    y = ct(ql, ["columnsOffset"]),
    w = y.columnsOffset,
    E = Hl(t, r, n, o, a),
    $ = E.key,
    N = E.fixedInfo,
    M = E.appendCellNode,
    R = E.additionalCellProps,
    O = R.style,
    S = R.colSpan,
    C = S === void 0 ? 1 : S,
    x = R.rowSpan,
    k = x === void 0 ? 1 : x,
    T = n - 1,
    I = Gf(T, C, w),
    D = C > 1 ? v - I : 0,
    j = ae(
      ae(ae({}, O), d),
      {},
      { flex: "0 0 ".concat(I, "px"), width: "".concat(I, "px"), marginRight: D, pointerEvents: "auto" },
    ),
    P = i.useMemo(
      function () {
        return u ? k <= 1 : C === 0 || k === 0 || k > 1;
      },
      [k, C, u],
    );
  P ? (j.visibility = "hidden") : u && (j.height = g?.(k));
  var _ = P
      ? function () {
          return null;
        }
      : h,
    B = {};
  return (
    (k === 0 || C === 0) && ((B.rowSpan = 1), (B.colSpan = 1)),
    i.createElement(
      An,
      Se(
        {
          className: F(b, f),
          ellipsis: r.ellipsis,
          align: r.align,
          scope: r.rowScope,
          component: s,
          prefixCls: t.prefixCls,
          key: $,
          record: c,
          index: a,
          renderIndex: l,
          dataIndex: p,
          render: _,
          shouldCellUpdate: r.shouldCellUpdate,
        },
        N,
        { appendNode: M, additionalProps: ae(ae({}, R), {}, { style: j }, B) },
      ),
    )
  );
}
var Uf = ["data", "index", "className", "rowKey", "style", "extra", "getHeight"],
  qf = i.forwardRef(function (e, t) {
    var r = e.data,
      n = e.index,
      o = e.className,
      a = e.rowKey,
      s = e.style,
      l = e.extra,
      c = e.getHeight,
      d = wt(e, Uf),
      f = r.record,
      u = r.indent,
      g = r.index,
      h = ct(vt, ["prefixCls", "flattenColumns", "fixColumn", "componentWidth", "scrollX"]),
      p = h.scrollX,
      b = h.flattenColumns,
      v = h.prefixCls,
      y = h.fixColumn,
      w = h.componentWidth,
      E = ct(la, ["getComponent"]),
      $ = E.getComponent,
      N = zl(f, a, n, u),
      M = $(["body", "row"], "div"),
      R = $(["body", "cell"], "div"),
      O = N.rowSupportExpand,
      S = N.expanded,
      C = N.rowProps,
      x = N.expandedRowRender,
      k = N.expandedRowClassName,
      T;
    if (O && S) {
      var I = x(f, n, u + 1, S),
        D = Fl(k, f, n, u),
        j = {};
      y && (j = { style: K({}, "--virtual-width", "".concat(w, "px")) });
      var P = "".concat(v, "-expanded-row-cell");
      T = i.createElement(
        M,
        { className: F("".concat(v, "-expanded-row"), "".concat(v, "-expanded-row-level-").concat(u + 1), D) },
        i.createElement(
          An,
          { component: R, prefixCls: v, className: F(P, K({}, "".concat(P, "-fixed"), y)), additionalProps: j },
          I,
        ),
      );
    }
    var _ = ae(ae({}, s), {}, { width: p });
    l && ((_.position = "absolute"), (_.pointerEvents = "none"));
    var B = i.createElement(
      M,
      Se({}, C, d, {
        "data-row-key": a,
        ref: O ? null : t,
        className: F(o, "".concat(v, "-row"), C?.className, K({}, "".concat(v, "-row-extra"), l)),
        style: ae(ae({}, _), C?.style),
      }),
      b.map(function (G, L) {
        return i.createElement(Vf, {
          key: L,
          component: R,
          rowInfo: N,
          column: G,
          colIndex: L,
          indent: u,
          index: n,
          renderIndex: g,
          record: f,
          inverse: l,
          getHeight: c,
        });
      }),
    );
    return O ? i.createElement("div", { ref: t }, B, T) : B;
  }),
  ii = zn(qf),
  Xf = i.forwardRef(function (e, t) {
    var r = e.data,
      n = e.onScroll,
      o = ct(vt, [
        "flattenColumns",
        "onColumnResize",
        "getRowKey",
        "prefixCls",
        "expandedKeys",
        "childrenColumnName",
        "scrollX",
        "direction",
      ]),
      a = o.flattenColumns,
      s = o.onColumnResize,
      l = o.getRowKey,
      c = o.expandedKeys,
      d = o.prefixCls,
      f = o.childrenColumnName,
      u = o.scrollX,
      g = o.direction,
      h = ct(la),
      p = h.sticky,
      b = h.scrollY,
      v = h.listItemHeight,
      y = h.getComponent,
      w = h.onScroll,
      E = i.useRef(),
      $ = Kl(r, f, c, l),
      N = i.useMemo(
        function () {
          var T = 0;
          return a.map(function (I) {
            var D = I.width,
              j = I.minWidth,
              P = I.key,
              _ = Math.max(D || 0, j || 0);
            return ((T += _), [P, _, T]);
          });
        },
        [a],
      ),
      M = i.useMemo(
        function () {
          return N.map(function (T) {
            return T[2];
          });
        },
        [N],
      );
    (i.useEffect(
      function () {
        N.forEach(function (T) {
          var I = ke(T, 2),
            D = I[0],
            j = I[1];
          s(D, j);
        });
      },
      [N],
    ),
      i.useImperativeHandle(t, function () {
        var T,
          I = {
            scrollTo: function (j) {
              var P;
              (P = E.current) === null || P === void 0 || P.scrollTo(j);
            },
            nativeElement: (T = E.current) === null || T === void 0 ? void 0 : T.nativeElement,
          };
        return (
          Object.defineProperty(I, "scrollLeft", {
            get: function () {
              var j;
              return ((j = E.current) === null || j === void 0 ? void 0 : j.getScrollInfo().x) || 0;
            },
            set: function (j) {
              var P;
              (P = E.current) === null || P === void 0 || P.scrollTo({ left: j });
            },
          }),
          Object.defineProperty(I, "scrollTop", {
            get: function () {
              var j;
              return ((j = E.current) === null || j === void 0 ? void 0 : j.getScrollInfo().y) || 0;
            },
            set: function (j) {
              var P;
              (P = E.current) === null || P === void 0 || P.scrollTo({ top: j });
            },
          }),
          I
        );
      }));
    var R = function (I, D) {
        var j,
          P = (j = $[D]) === null || j === void 0 ? void 0 : j.record,
          _ = I.onCell;
        if (_) {
          var B,
            G = _(P, D);
          return (B = G?.rowSpan) !== null && B !== void 0 ? B : 1;
        }
        return 1;
      },
      O = function (I) {
        var D = I.start,
          j = I.end,
          P = I.getSize,
          _ = I.offsetY;
        if (j < 0) return null;
        for (
          var B = a.filter(function (me) {
              return R(me, D) === 0;
            }),
            G = D,
            L = function (Z) {
              if (
                ((B = B.filter(function (H) {
                  return R(H, Z) === 0;
                })),
                !B.length)
              )
                return ((G = Z), 1);
            },
            W = D;
          W >= 0 && !L(W);
          W -= 1
        );
        for (
          var A = a.filter(function (me) {
              return R(me, j) !== 1;
            }),
            J = j,
            ue = function (Z) {
              if (
                ((A = A.filter(function (H) {
                  return R(H, Z) !== 1;
                })),
                !A.length)
              )
                return ((J = Math.max(Z - 1, j)), 1);
            },
            se = j;
          se < $.length && !ue(se);
          se += 1
        );
        for (
          var le = [],
            U = function (Z) {
              var H = $[Z];
              if (!H) return 1;
              a.some(function (V) {
                return R(V, Z) > 1;
              }) && le.push(Z);
            },
            ee = G;
          ee <= J;
          ee += 1
        )
          U(ee);
        var de = le.map(function (me) {
          var Z = $[me],
            H = l(Z.record, me),
            V = function (ne) {
              var ge = me + ne - 1,
                Ke = l($[ge].record, ge),
                Oe = P(H, Ke);
              return Oe.bottom - Oe.top;
            },
            Q = P(H);
          return i.createElement(ii, {
            key: me,
            data: Z,
            rowKey: H,
            index: me,
            style: { top: -_ + Q.top },
            extra: !0,
            getHeight: V,
          });
        });
        return de;
      },
      S = i.useMemo(
        function () {
          return { columnsOffset: M };
        },
        [M],
      ),
      C = "".concat(d, "-tbody"),
      x = y(["body", "wrapper"]),
      k = {};
    return (
      p &&
        ((k.position = "sticky"), (k.bottom = 0), Rt(p) === "object" && p.offsetScroll && (k.bottom = p.offsetScroll)),
      i.createElement(
        ql.Provider,
        { value: S },
        i.createElement(
          nl,
          {
            fullHeight: !1,
            ref: E,
            prefixCls: "".concat(C, "-virtual"),
            styles: { horizontalScrollBar: k },
            className: C,
            height: b,
            itemHeight: v || 24,
            data: $,
            itemKey: function (I) {
              return l(I.record);
            },
            component: x,
            scrollWidth: u,
            direction: g,
            onVirtualScroll: function (I) {
              var D,
                j = I.x;
              n({ currentTarget: (D = E.current) === null || D === void 0 ? void 0 : D.nativeElement, scrollLeft: j });
            },
            onScroll: w,
            extraRender: O,
          },
          function (T, I, D) {
            var j = l(T.record, I);
            return i.createElement(ii, { data: T, rowKey: j, index: I, style: D.style });
          },
        ),
      )
    );
  }),
  Qf = zn(Xf),
  Yf = function (t, r) {
    var n = r.ref,
      o = r.onScroll;
    return i.createElement(Qf, { ref: n, data: t, onScroll: o });
  };
function Jf(e, t) {
  var r = e.data,
    n = e.columns,
    o = e.scroll,
    a = e.sticky,
    s = e.prefixCls,
    l = s === void 0 ? Vl : s,
    c = e.className,
    d = e.listItemHeight,
    f = e.components,
    u = e.onScroll,
    g = o || {},
    h = g.x,
    p = g.y;
  (typeof h != "number" && (h = 1), typeof p != "number" && (p = 500));
  var b = Dt(function (w, E) {
      return Ho(f, w) || E;
    }),
    v = Dt(u),
    y = i.useMemo(
      function () {
        return { sticky: a, scrollY: p, listItemHeight: d, getComponent: b, onScroll: v };
      },
      [a, p, d, b, v],
    );
  return i.createElement(
    la.Provider,
    { value: y },
    i.createElement(
      Fn,
      Se({}, e, {
        className: F(c, "".concat(l, "-virtual")),
        scroll: ae(ae({}, o), {}, { x: h }),
        components: ae(ae({}, f), {}, { body: r != null && r.length ? Yf : void 0 }),
        columns: n,
        internalHooks: ur,
        tailor: !0,
        ref: t,
      }),
    ),
  );
}
var Zf = i.forwardRef(Jf);
function Xl(e) {
  return Pl(Zf, e);
}
Xl();
const em = (e) => null,
  tm = (e) => null;
var sa = i.createContext(null),
  nm = i.createContext({}),
  rm = function (t) {
    for (
      var r = t.prefixCls, n = t.level, o = t.isStart, a = t.isEnd, s = "".concat(r, "-indent-unit"), l = [], c = 0;
      c < n;
      c += 1
    )
      l.push(
        i.createElement("span", {
          key: c,
          className: F(s, K(K({}, "".concat(s, "-start"), o[c]), "".concat(s, "-end"), a[c])),
        }),
      );
    return i.createElement("span", { "aria-hidden": "true", className: "".concat(r, "-indent") }, l);
  };
const om = i.memo(rm);
var am = [
    "eventKey",
    "className",
    "style",
    "dragOver",
    "dragOverGapTop",
    "dragOverGapBottom",
    "isLeaf",
    "isStart",
    "isEnd",
    "expanded",
    "selected",
    "checked",
    "halfChecked",
    "loading",
    "domRef",
    "active",
    "data",
    "onMouseMove",
    "selectable",
  ],
  li = "open",
  si = "close",
  im = "---",
  cr = function (t) {
    var r,
      n,
      o,
      a = t.eventKey,
      s = t.className,
      l = t.style,
      c = t.dragOver,
      d = t.dragOverGapTop,
      f = t.dragOverGapBottom,
      u = t.isLeaf,
      g = t.isStart,
      h = t.isEnd,
      p = t.expanded,
      b = t.selected,
      v = t.checked,
      y = t.halfChecked,
      w = t.loading,
      E = t.domRef,
      $ = t.active,
      N = t.data,
      M = t.onMouseMove,
      R = t.selectable,
      O = wt(t, am),
      S = oe.useContext(sa),
      C = oe.useContext(nm),
      x = oe.useRef(null),
      k = oe.useState(!1),
      T = ke(k, 2),
      I = T[0],
      D = T[1],
      j = !!(S.disabled || t.disabled || ((r = C.nodeDisabled) !== null && r !== void 0 && r.call(C, N))),
      P = oe.useMemo(
        function () {
          return !S.checkable || t.checkable === !1 ? !1 : S.checkable;
        },
        [S.checkable, t.checkable],
      ),
      _ = function (Y) {
        j || S.onNodeSelect(Y, ot(t));
      },
      B = function (Y) {
        j || !P || t.disableCheckbox || S.onNodeCheck(Y, ot(t), !v);
      },
      G = oe.useMemo(
        function () {
          return typeof R == "boolean" ? R : S.selectable;
        },
        [R, S.selectable],
      ),
      L = function (Y) {
        (S.onNodeClick(Y, ot(t)), G ? _(Y) : B(Y));
      },
      W = function (Y) {
        S.onNodeDoubleClick(Y, ot(t));
      },
      A = function (Y) {
        S.onNodeMouseEnter(Y, ot(t));
      },
      J = function (Y) {
        S.onNodeMouseLeave(Y, ot(t));
      },
      ue = function (Y) {
        S.onNodeContextMenu(Y, ot(t));
      },
      se = oe.useMemo(
        function () {
          return !!(S.draggable && (!S.draggable.nodeDraggable || S.draggable.nodeDraggable(N)));
        },
        [S.draggable, N],
      ),
      le = function (Y) {
        (Y.stopPropagation(), D(!0), S.onNodeDragStart(Y, t));
        try {
          Y.dataTransfer.setData("text/plain", "");
        } catch {}
      },
      U = function (Y) {
        (Y.preventDefault(), Y.stopPropagation(), S.onNodeDragEnter(Y, t));
      },
      ee = function (Y) {
        (Y.preventDefault(), Y.stopPropagation(), S.onNodeDragOver(Y, t));
      },
      de = function (Y) {
        (Y.stopPropagation(), S.onNodeDragLeave(Y, t));
      },
      me = function (Y) {
        (Y.stopPropagation(), D(!1), S.onNodeDragEnd(Y, t));
      },
      Z = function (Y) {
        (Y.preventDefault(), Y.stopPropagation(), D(!1), S.onNodeDrop(Y, t));
      },
      H = function (Y) {
        w || S.onNodeExpand(Y, ot(t));
      },
      V = oe.useMemo(
        function () {
          var ce = St(S.keyEntities, a) || {},
            Y = ce.children;
          return !!(Y || []).length;
        },
        [S.keyEntities, a],
      ),
      Q = oe.useMemo(
        function () {
          return u === !1 ? !1 : u || (!S.loadData && !V) || (S.loadData && t.loaded && !V);
        },
        [u, S.loadData, V, t.loaded],
      );
    oe.useEffect(
      function () {
        w || (typeof S.loadData == "function" && p && !Q && !t.loaded && S.onNodeLoad(ot(t)));
      },
      [w, S.loadData, S.onNodeLoad, p, Q, t],
    );
    var q = oe.useMemo(
        function () {
          var ce;
          return (ce = S.draggable) !== null && ce !== void 0 && ce.icon
            ? oe.createElement("span", { className: "".concat(S.prefixCls, "-draggable-icon") }, S.draggable.icon)
            : null;
        },
        [S.draggable],
      ),
      ne = function (Y) {
        var be = t.switcherIcon || S.switcherIcon;
        return typeof be == "function" ? be(ae(ae({}, t), {}, { isLeaf: Y })) : be;
      },
      ge = function () {
        if (Q) {
          var Y = ne(!0);
          return Y !== !1
            ? oe.createElement(
                "span",
                { className: F("".concat(S.prefixCls, "-switcher"), "".concat(S.prefixCls, "-switcher-noop")) },
                Y,
              )
            : null;
        }
        var be = ne(!1);
        return be !== !1
          ? oe.createElement(
              "span",
              {
                onClick: H,
                className: F(
                  "".concat(S.prefixCls, "-switcher"),
                  "".concat(S.prefixCls, "-switcher_").concat(p ? li : si),
                ),
              },
              be,
            )
          : null;
      },
      Ke = oe.useMemo(
        function () {
          if (!P) return null;
          var ce = typeof P != "boolean" ? P : null;
          return oe.createElement(
            "span",
            {
              className: F(
                "".concat(S.prefixCls, "-checkbox"),
                K(
                  K(
                    K({}, "".concat(S.prefixCls, "-checkbox-checked"), v),
                    "".concat(S.prefixCls, "-checkbox-indeterminate"),
                    !v && y,
                  ),
                  "".concat(S.prefixCls, "-checkbox-disabled"),
                  j || t.disableCheckbox,
                ),
              ),
              onClick: B,
              role: "checkbox",
              "aria-checked": y ? "mixed" : v,
              "aria-disabled": j || t.disableCheckbox,
              "aria-label": "Select ".concat(typeof t.title == "string" ? t.title : "tree node"),
            },
            ce,
          );
        },
        [P, v, y, j, t.disableCheckbox, t.title],
      ),
      Oe = oe.useMemo(
        function () {
          return Q ? null : p ? li : si;
        },
        [Q, p],
      ),
      X = oe.useMemo(
        function () {
          return oe.createElement("span", {
            className: F(
              "".concat(S.prefixCls, "-iconEle"),
              "".concat(S.prefixCls, "-icon__").concat(Oe || "docu"),
              K({}, "".concat(S.prefixCls, "-icon_loading"), w),
            ),
          });
        },
        [S.prefixCls, Oe, w],
      ),
      te = oe.useMemo(
        function () {
          var ce = !!S.draggable,
            Y = !t.disabled && ce && S.dragOverNodeKey === a;
          return Y
            ? S.dropIndicatorRender({
                dropPosition: S.dropPosition,
                dropLevelOffset: S.dropLevelOffset,
                indent: S.indent,
                prefixCls: S.prefixCls,
                direction: S.direction,
              })
            : null;
        },
        [
          S.dropPosition,
          S.dropLevelOffset,
          S.indent,
          S.prefixCls,
          S.direction,
          S.draggable,
          S.dragOverNodeKey,
          S.dropIndicatorRender,
        ],
      ),
      re = oe.useMemo(
        function () {
          var ce = t.title,
            Y = ce === void 0 ? im : ce,
            be = "".concat(S.prefixCls, "-node-content-wrapper"),
            ze;
          if (S.showIcon) {
            var De = t.icon || S.icon;
            ze = De
              ? oe.createElement(
                  "span",
                  { className: F("".concat(S.prefixCls, "-iconEle"), "".concat(S.prefixCls, "-icon__customize")) },
                  typeof De == "function" ? De(t) : De,
                )
              : X;
          } else S.loadData && w && (ze = X);
          var fe;
          return (
            typeof Y == "function" ? (fe = Y(N)) : S.titleRender ? (fe = S.titleRender(N)) : (fe = Y),
            oe.createElement(
              "span",
              {
                ref: x,
                title: typeof Y == "string" ? Y : "",
                className: F(
                  be,
                  "".concat(be, "-").concat(Oe || "normal"),
                  K({}, "".concat(S.prefixCls, "-node-selected"), !j && (b || I)),
                ),
                onMouseEnter: A,
                onMouseLeave: J,
                onContextMenu: ue,
                onClick: L,
                onDoubleClick: W,
              },
              ze,
              oe.createElement("span", { className: "".concat(S.prefixCls, "-title") }, fe),
              te,
            )
          );
        },
        [S.prefixCls, S.showIcon, t, S.icon, X, S.titleRender, N, Oe, A, J, ue, L, W],
      ),
      ve = ir(O, { aria: !0, data: !0 }),
      he = St(S.keyEntities, a) || {},
      Ie = he.level,
      He = h[h.length - 1],
      We = !j && se,
      Ae = S.draggingNodeKey === a,
      we = R !== void 0 ? { "aria-selected": !!R } : void 0;
    return oe.createElement(
      "div",
      Se(
        {
          ref: E,
          role: "treeitem",
          "aria-expanded": u ? void 0 : p,
          className: F(
            s,
            "".concat(S.prefixCls, "-treenode"),
            ((o = {}),
            K(
              K(
                K(
                  K(
                    K(
                      K(
                        K(
                          K(
                            K(
                              K(o, "".concat(S.prefixCls, "-treenode-disabled"), j),
                              "".concat(S.prefixCls, "-treenode-switcher-").concat(p ? "open" : "close"),
                              !u,
                            ),
                            "".concat(S.prefixCls, "-treenode-checkbox-checked"),
                            v,
                          ),
                          "".concat(S.prefixCls, "-treenode-checkbox-indeterminate"),
                          y,
                        ),
                        "".concat(S.prefixCls, "-treenode-selected"),
                        b,
                      ),
                      "".concat(S.prefixCls, "-treenode-loading"),
                      w,
                    ),
                    "".concat(S.prefixCls, "-treenode-active"),
                    $,
                  ),
                  "".concat(S.prefixCls, "-treenode-leaf-last"),
                  He,
                ),
                "".concat(S.prefixCls, "-treenode-draggable"),
                se,
              ),
              "dragging",
              Ae,
            ),
            K(
              K(
                K(
                  K(
                    K(
                      K(K(o, "drop-target", S.dropTargetKey === a), "drop-container", S.dropContainerKey === a),
                      "drag-over",
                      !j && c,
                    ),
                    "drag-over-gap-top",
                    !j && d,
                  ),
                  "drag-over-gap-bottom",
                  !j && f,
                ),
                "filter-node",
                (n = S.filterTreeNode) === null || n === void 0 ? void 0 : n.call(S, ot(t)),
              ),
              "".concat(S.prefixCls, "-treenode-leaf"),
              Q,
            )),
          ),
          style: l,
          draggable: We,
          onDragStart: We ? le : void 0,
          onDragEnter: se ? U : void 0,
          onDragOver: se ? ee : void 0,
          onDragLeave: se ? de : void 0,
          onDrop: se ? Z : void 0,
          onDragEnd: se ? me : void 0,
          onMouseMove: M,
        },
        we,
        ve,
      ),
      oe.createElement(om, { prefixCls: S.prefixCls, level: Ie, isStart: g, isEnd: h }),
      q,
      ge(),
      Ke,
      re,
    );
  };
cr.isTreeNode = 1;
function _t(e, t) {
  if (!e) return [];
  var r = e.slice(),
    n = r.indexOf(t);
  return (n >= 0 && r.splice(n, 1), r);
}
function qt(e, t) {
  var r = (e || []).slice();
  return (r.indexOf(t) === -1 && r.push(t), r);
}
function ca(e) {
  return e.split("-");
}
function lm(e, t) {
  var r = [],
    n = St(t, e);
  function o() {
    var a = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : [];
    a.forEach(function (s) {
      var l = s.key,
        c = s.children;
      (r.push(l), o(c));
    });
  }
  return (o(n.children), r);
}
function sm(e) {
  if (e.parent) {
    var t = ca(e.pos);
    return Number(t[t.length - 1]) === e.parent.children.length - 1;
  }
  return !1;
}
function cm(e) {
  var t = ca(e.pos);
  return Number(t[t.length - 1]) === 0;
}
function ci(e, t, r, n, o, a, s, l, c, d) {
  var f,
    u = e.clientX,
    g = e.clientY,
    h = e.target.getBoundingClientRect(),
    p = h.top,
    b = h.height,
    v = (d === "rtl" ? -1 : 1) * ((o?.x || 0) - u),
    y = (v - 12) / n,
    w = c.filter(function (j) {
      var P;
      return (P = l[j]) === null || P === void 0 || (P = P.children) === null || P === void 0 ? void 0 : P.length;
    }),
    E = St(l, r.eventKey);
  if (g < p + b / 2) {
    var $ = s.findIndex(function (j) {
        return j.key === E.key;
      }),
      N = $ <= 0 ? 0 : $ - 1,
      M = s[N].key;
    E = St(l, M);
  }
  var R = E.key,
    O = E,
    S = E.key,
    C = 0,
    x = 0;
  if (!w.includes(R)) for (var k = 0; k < y && sm(E); k += 1) ((E = E.parent), (x += 1));
  var T = t.data,
    I = E.node,
    D = !0;
  return (
    cm(E) && E.level === 0 && g < p + b / 2 && a({ dragNode: T, dropNode: I, dropPosition: -1 }) && E.key === r.eventKey
      ? (C = -1)
      : (O.children || []).length && w.includes(S)
        ? a({ dragNode: T, dropNode: I, dropPosition: 0 })
          ? (C = 0)
          : (D = !1)
        : x === 0
          ? y > -1.5
            ? a({ dragNode: T, dropNode: I, dropPosition: 1 })
              ? (C = 1)
              : (D = !1)
            : a({ dragNode: T, dropNode: I, dropPosition: 0 })
              ? (C = 0)
              : a({ dragNode: T, dropNode: I, dropPosition: 1 })
                ? (C = 1)
                : (D = !1)
          : a({ dragNode: T, dropNode: I, dropPosition: 1 })
            ? (C = 1)
            : (D = !1),
    {
      dropPosition: C,
      dropLevelOffset: x,
      dropTargetKey: E.key,
      dropTargetPos: E.pos,
      dragOverNodeKey: S,
      dropContainerKey: C === 0 ? null : ((f = E.parent) === null || f === void 0 ? void 0 : f.key) || null,
      dropAllowed: D,
    }
  );
}
function di(e, t) {
  if (e) {
    var r = t.multiple;
    return r ? e.slice() : e.length ? [e[0]] : e;
  }
}
function lo(e) {
  if (!e) return null;
  var t;
  if (Array.isArray(e)) t = { checkedKeys: e, halfCheckedKeys: void 0 };
  else if (Rt(e) === "object") t = { checkedKeys: e.checked || void 0, halfCheckedKeys: e.halfChecked || void 0 };
  else return (Xt(!1, "`checkedKeys` is not an array or an object"), null);
  return t;
}
function ko(e, t) {
  var r = new Set();
  function n(o) {
    if (!r.has(o)) {
      var a = St(t, o);
      if (a) {
        r.add(o);
        var s = a.parent,
          l = a.node;
        l.disabled || (s && n(s.key));
      }
    }
  }
  return (
    (e || []).forEach(function (o) {
      n(o);
    }),
    Le(r)
  );
}
function dm(e) {
  const [t, r] = i.useState(null);
  return [
    i.useCallback(
      (a, s, l) => {
        const c = t ?? a,
          d = Math.min(c || 0, a),
          f = Math.max(c || 0, a),
          u = s.slice(d, f + 1).map((p) => e(p)),
          g = u.some((p) => !l.has(p)),
          h = [];
        return (
          u.forEach((p) => {
            g ? (l.has(p) || h.push(p), l.add(p)) : (l.delete(p), h.push(p));
          }),
          r(g ? f : null),
          h
        );
      },
      [t],
    ),
    (a) => {
      r(a);
    },
  ];
}
const tn = {},
  Ro = "SELECT_ALL",
  jo = "SELECT_INVERT",
  Oo = "SELECT_NONE",
  ui = [],
  Ql = (e, t, r = []) => (
    (t || []).forEach((n) => {
      (r.push(n), n && typeof n == "object" && e in n && Ql(e, n[e], r));
    }),
    r
  ),
  um = (e, t) => {
    const {
        preserveSelectedRowKeys: r,
        selectedRowKeys: n,
        defaultSelectedRowKeys: o,
        getCheckboxProps: a,
        getTitleCheckboxProps: s,
        onChange: l,
        onSelect: c,
        onSelectAll: d,
        onSelectInvert: f,
        onSelectNone: u,
        onSelectMultiple: g,
        columnWidth: h,
        type: p,
        selections: b,
        fixed: v,
        renderCell: y,
        hideSelectAll: w,
        checkStrictly: E = !0,
      } = t || {},
      {
        prefixCls: $,
        data: N,
        pageData: M,
        getRecordByKey: R,
        getRowKey: O,
        expandType: S,
        childrenColumnName: C,
        locale: x,
        getPopupContainer: k,
      } = e,
      T = Lr(),
      [I, D] = dm((Z) => Z),
      [j, P] = ar(n || o || ui, { value: n }),
      _ = i.useRef(new Map()),
      B = i.useCallback(
        (Z) => {
          if (r) {
            const H = new Map();
            (Z.forEach((V) => {
              let Q = R(V);
              (!Q && _.current.has(V) && (Q = _.current.get(V)), H.set(V, Q));
            }),
              (_.current = H));
          }
        },
        [R, r],
      );
    i.useEffect(() => {
      B(j);
    }, [j]);
    const G = i.useMemo(() => Ql(C, M), [C, M]),
      { keyEntities: L } = i.useMemo(() => {
        if (E) return { keyEntities: null };
        let Z = N;
        if (r) {
          const H = new Set(G.map((Q, q) => O(Q, q))),
            V = Array.from(_.current).reduce((Q, [q, ne]) => (H.has(q) ? Q : Q.concat(ne)), []);
          Z = [].concat(Le(Z), Le(V));
        }
        return Jo(Z, { externalGetKey: O, childrenPropName: C });
      }, [N, O, E, C, r, G]),
      W = i.useMemo(() => {
        const Z = new Map();
        return (
          G.forEach((H, V) => {
            const Q = O(H, V),
              q = (a ? a(H) : null) || {};
            Z.set(Q, q);
          }),
          Z
        );
      }, [G, O, a]),
      A = i.useCallback(
        (Z) => {
          const H = O(Z);
          let V;
          return (W.has(H) ? (V = W.get(O(Z))) : (V = a ? a(Z) : void 0), !!V?.disabled);
        },
        [W, O],
      ),
      [J, ue] = i.useMemo(() => {
        if (E) return [j || [], []];
        const { checkedKeys: Z, halfCheckedKeys: H } = Tn(j, !0, L, A);
        return [Z || [], H];
      }, [j, E, L, A]),
      se = i.useMemo(() => {
        const Z = p === "radio" ? J.slice(0, 1) : J;
        return new Set(Z);
      }, [J, p]),
      le = i.useMemo(() => (p === "radio" ? new Set() : new Set(ue)), [ue, p]);
    i.useEffect(() => {
      t || P(ui);
    }, [!!t]);
    const U = i.useCallback(
        (Z, H) => {
          let V, Q;
          (B(Z),
            r
              ? ((V = Z), (Q = Z.map((q) => _.current.get(q))))
              : ((V = []),
                (Q = []),
                Z.forEach((q) => {
                  const ne = R(q);
                  ne !== void 0 && (V.push(q), Q.push(ne));
                })),
            P(V),
            l?.(V, Q, { type: H }));
        },
        [P, R, l, r],
      ),
      ee = i.useCallback(
        (Z, H, V, Q) => {
          if (c) {
            const q = V.map((ne) => R(ne));
            c(R(Z), H, q, Q);
          }
          U(V, "single");
        },
        [c, R, U],
      ),
      de = i.useMemo(
        () =>
          !b || w
            ? null
            : (b === !0 ? [Ro, jo, Oo] : b)
                .map((H) =>
                  H === Ro
                    ? {
                        key: "all",
                        text: x.selectionAll,
                        onSelect() {
                          U(
                            N.map((V, Q) => O(V, Q)).filter((V) => {
                              const Q = W.get(V);
                              return !Q?.disabled || se.has(V);
                            }),
                            "all",
                          );
                        },
                      }
                    : H === jo
                      ? {
                          key: "invert",
                          text: x.selectInvert,
                          onSelect() {
                            const V = new Set(se);
                            M.forEach((q, ne) => {
                              const ge = O(q, ne),
                                Ke = W.get(ge);
                              Ke?.disabled || (V.has(ge) ? V.delete(ge) : V.add(ge));
                            });
                            const Q = Array.from(V);
                            (f && (T.deprecated(!1, "onSelectInvert", "onChange"), f(Q)), U(Q, "invert"));
                          },
                        }
                      : H === Oo
                        ? {
                            key: "none",
                            text: x.selectNone,
                            onSelect() {
                              (u?.(),
                                U(
                                  Array.from(se).filter((V) => {
                                    const Q = W.get(V);
                                    return Q?.disabled;
                                  }),
                                  "none",
                                ));
                            },
                          }
                        : H,
                )
                .map((H) =>
                  Object.assign(Object.assign({}, H), {
                    onSelect: (...V) => {
                      var Q, q;
                      ((q = H.onSelect) === null || q === void 0 || (Q = q).call.apply(Q, [H].concat(V)), D(null));
                    },
                  }),
                ),
        [b, se, M, O, f, U],
      );
    return [
      i.useCallback(
        (Z) => {
          var H;
          if (!t) return Z.filter((ce) => ce !== tn);
          let V = Le(Z);
          const Q = new Set(se),
            q = G.map(O).filter((ce) => !W.get(ce).disabled),
            ne = q.every((ce) => Q.has(ce)),
            ge = q.some((ce) => Q.has(ce)),
            Ke = () => {
              const ce = [];
              ne
                ? q.forEach((be) => {
                    (Q.delete(be), ce.push(be));
                  })
                : q.forEach((be) => {
                    Q.has(be) || (Q.add(be), ce.push(be));
                  });
              const Y = Array.from(Q);
              (d?.(
                !ne,
                Y.map((be) => R(be)),
                ce.map((be) => R(be)),
              ),
                U(Y, "all"),
                D(null));
            };
          let Oe, X;
          if (p !== "radio") {
            let ce;
            if (de) {
              const Ge = {
                getPopupContainer: k,
                items: de.map((et, tt) => {
                  const { key: ie, text: pe, onSelect: Ne } = et;
                  return {
                    key: ie ?? tt,
                    onClick: () => {
                      Ne?.(q);
                    },
                    label: pe,
                  };
                }),
              };
              ce = i.createElement(
                "div",
                { className: `${$}-selection-extra` },
                i.createElement(
                  ta,
                  { menu: Ge, getPopupContainer: k },
                  i.createElement("span", null, i.createElement(tl, null)),
                ),
              );
            }
            const Y = G.map((Ge, et) => {
                const tt = O(Ge, et),
                  ie = W.get(tt) || {};
                return Object.assign({ checked: Q.has(tt) }, ie);
              }).filter(({ disabled: Ge }) => Ge),
              be = !!Y.length && Y.length === G.length,
              ze = be && Y.every(({ checked: Ge }) => Ge),
              De = be && Y.some(({ checked: Ge }) => Ge),
              fe = s?.() || {},
              { onChange: Ue, disabled: $e } = fe;
            ((X = i.createElement(
              kr,
              Object.assign({ "aria-label": ce ? "Custom selection" : "Select all" }, fe, {
                checked: be ? ze : !!G.length && ne,
                indeterminate: be ? !ze && De : !ne && ge,
                onChange: (Ge) => {
                  (Ke(), Ue?.(Ge));
                },
                disabled: $e ?? (G.length === 0 || be),
                skipGroup: !0,
              }),
            )),
              (Oe = !w && i.createElement("div", { className: `${$}-selection` }, X, ce)));
          }
          let te;
          p === "radio"
            ? (te = (ce, Y, be) => {
                const ze = O(Y, be),
                  De = Q.has(ze),
                  fe = W.get(ze);
                return {
                  node: i.createElement(
                    Pt,
                    Object.assign({}, fe, {
                      checked: De,
                      onClick: (Ue) => {
                        var $e;
                        (Ue.stopPropagation(), ($e = fe?.onClick) === null || $e === void 0 || $e.call(fe, Ue));
                      },
                      onChange: (Ue) => {
                        var $e;
                        (Q.has(ze) || ee(ze, !0, [ze], Ue.nativeEvent),
                          ($e = fe?.onChange) === null || $e === void 0 || $e.call(fe, Ue));
                      },
                    }),
                  ),
                  checked: De,
                };
              })
            : (te = (ce, Y, be) => {
                var ze;
                const De = O(Y, be),
                  fe = Q.has(De),
                  Ue = le.has(De),
                  $e = W.get(De);
                let Ge;
                return (
                  S === "nest" ? (Ge = Ue) : (Ge = (ze = $e?.indeterminate) !== null && ze !== void 0 ? ze : Ue),
                  {
                    node: i.createElement(
                      kr,
                      Object.assign({}, $e, {
                        indeterminate: Ge,
                        checked: fe,
                        skipGroup: !0,
                        onClick: (et) => {
                          var tt;
                          (et.stopPropagation(), (tt = $e?.onClick) === null || tt === void 0 || tt.call($e, et));
                        },
                        onChange: (et) => {
                          var tt;
                          const { nativeEvent: ie } = et,
                            { shiftKey: pe } = ie,
                            Ne = q.findIndex((Fe) => Fe === De),
                            Ce = J.some((Fe) => q.includes(Fe));
                          if (pe && E && Ce) {
                            const Fe = I(Ne, q, Q),
                              Ye = Array.from(Q);
                            (g?.(
                              !fe,
                              Ye.map((at) => R(at)),
                              Fe.map((at) => R(at)),
                            ),
                              U(Ye, "multiple"));
                          } else {
                            const Fe = J;
                            if (E) {
                              const Ye = fe ? _t(Fe, De) : qt(Fe, De);
                              ee(De, !fe, Ye, ie);
                            } else {
                              const Ye = Tn([].concat(Le(Fe), [De]), !0, L, A),
                                { checkedKeys: at, halfCheckedKeys: it } = Ye;
                              let nt = at;
                              if (fe) {
                                const Te = new Set(at);
                                (Te.delete(De), (nt = Tn(Array.from(Te), { halfCheckedKeys: it }, L, A).checkedKeys));
                              }
                              ee(De, !fe, nt, ie);
                            }
                          }
                          (D(fe ? null : Ne), (tt = $e?.onChange) === null || tt === void 0 || tt.call($e, et));
                        },
                      }),
                    ),
                    checked: fe,
                  }
                );
              });
          const re = (ce, Y, be) => {
            const { node: ze, checked: De } = te(ce, Y, be);
            return y ? y(De, Y, be, ze) : ze;
          };
          if (!V.includes(tn))
            if (
              V.findIndex((ce) => {
                var Y;
                return ((Y = ce[nr]) === null || Y === void 0 ? void 0 : Y.columnType) === "EXPAND_COLUMN";
              }) === 0
            ) {
              const [ce, ...Y] = V;
              V = [ce, tn].concat(Le(Y));
            } else V = [tn].concat(Le(V));
          const ve = V.indexOf(tn);
          V = V.filter((ce, Y) => ce !== tn || Y === ve);
          const he = V[ve - 1],
            Ie = V[ve + 1];
          let He = v;
          (He === void 0 && (Ie?.fixed !== void 0 ? (He = Ie.fixed) : he?.fixed !== void 0 && (He = he.fixed)),
            He &&
              he &&
              ((H = he[nr]) === null || H === void 0 ? void 0 : H.columnType) === "EXPAND_COLUMN" &&
              he.fixed === void 0 &&
              (he.fixed = He));
          const We = F(`${$}-selection-col`, { [`${$}-selection-col-with-dropdown`]: b && p === "checkbox" }),
            Ae = () => (t?.columnTitle ? (typeof t.columnTitle == "function" ? t.columnTitle(X) : t.columnTitle) : Oe),
            we = {
              fixed: He,
              width: h,
              className: `${$}-selection-column`,
              title: Ae(),
              render: re,
              onCell: t.onCell,
              align: t.align,
              [nr]: { className: We },
            };
          return V.map((ce) => (ce === tn ? we : ce));
        },
        [O, G, t, J, se, le, h, de, S, W, g, ee, A],
      ),
      se,
    ];
  };
function fm(e, t) {
  return (
    (e._antProxy = e._antProxy || {}),
    Object.keys(t).forEach((r) => {
      if (!(r in e._antProxy)) {
        const n = e[r];
        ((e._antProxy[r] = n), (e[r] = t[r]));
      }
    }),
    e
  );
}
function mm(e, t) {
  return i.useImperativeHandle(e, () => {
    const r = t(),
      { nativeElement: n } = r;
    return typeof Proxy < "u"
      ? new Proxy(n, {
          get(o, a) {
            return r[a] ? r[a] : Reflect.get(o, a);
          },
        })
      : fm(n, r);
  });
}
function pm(e) {
  return (t) => {
    const { prefixCls: r, onExpand: n, record: o, expanded: a, expandable: s } = t,
      l = `${r}-row-expand-icon`;
    return i.createElement("button", {
      type: "button",
      onClick: (c) => {
        (n(o, c), c.stopPropagation());
      },
      className: F(l, { [`${l}-spaced`]: !s, [`${l}-expanded`]: s && a, [`${l}-collapsed`]: s && !a }),
      "aria-label": a ? e.collapse : e.expand,
      "aria-expanded": a,
    });
  };
}
function gm(e) {
  return (r, n) => {
    const o = r.querySelector(`.${e}-container`);
    let a = n;
    if (o) {
      const s = getComputedStyle(o),
        l = parseInt(s.borderLeftWidth, 10),
        c = parseInt(s.borderRightWidth, 10);
      a = n - l - c;
    }
    return a;
  };
}
const cn = (e, t) =>
  "key" in e && e.key !== void 0 && e.key !== null
    ? e.key
    : e.dataIndex
      ? Array.isArray(e.dataIndex)
        ? e.dataIndex.join(".")
        : e.dataIndex
      : t;
function Hn(e, t) {
  return t ? `${t}-${e}` : `${e}`;
}
const Ur = (e, t) => (typeof e == "function" ? e(t) : e),
  hm = (e, t) => {
    const r = Ur(e, t);
    return Object.prototype.toString.call(r) === "[object Object]" ? "" : r;
  };
var vm = {
    icon: {
      tag: "svg",
      attrs: { viewBox: "64 64 896 896", focusable: "false" },
      children: [
        {
          tag: "path",
          attrs: {
            d: "M349 838c0 17.7 14.2 32 31.8 32h262.4c17.6 0 31.8-14.3 31.8-32V642H349v196zm531.1-684H143.9c-24.5 0-39.8 26.7-27.5 48l221.3 376h348.8l221.3-376c12.1-21.3-3.2-48-27.7-48z",
          },
        },
      ],
    },
    name: "filter",
    theme: "filled",
  },
  bm = function (t, r) {
    return i.createElement($t, Se({}, t, { ref: r, icon: vm }));
  },
  ym = i.forwardRef(bm);
function xm(e) {
  const t = i.useRef(e),
    r = dc();
  return [
    () => t.current,
    (n) => {
      ((t.current = n), r());
    },
  ];
}
var Sm = function (t) {
  var r = t.dropPosition,
    n = t.dropLevelOffset,
    o = t.indent,
    a = { pointerEvents: "none", position: "absolute", right: 0, backgroundColor: "red", height: 2 };
  switch (r) {
    case -1:
      ((a.top = 0), (a.left = -n * o));
      break;
    case 1:
      ((a.bottom = 0), (a.left = -n * o));
      break;
    case 0:
      ((a.bottom = 0), (a.left = o));
      break;
  }
  return oe.createElement("div", { style: a });
};
function Yl(e) {
  if (e == null) throw new TypeError("Cannot destructure " + e);
}
function Cm(e, t) {
  var r = i.useState(!1),
    n = ke(r, 2),
    o = n[0],
    a = n[1];
  (Kt(
    function () {
      if (o)
        return (
          e(),
          function () {
            t();
          }
        );
    },
    [o],
  ),
    Kt(function () {
      return (
        a(!0),
        function () {
          a(!1);
        }
      );
    }, []));
}
var wm = [
    "className",
    "style",
    "motion",
    "motionNodes",
    "motionType",
    "onMotionStart",
    "onMotionEnd",
    "active",
    "treeNodeRequiredProps",
  ],
  $m = i.forwardRef(function (e, t) {
    var r = e.className,
      n = e.style,
      o = e.motion,
      a = e.motionNodes,
      s = e.motionType,
      l = e.onMotionStart,
      c = e.onMotionEnd,
      d = e.active,
      f = e.treeNodeRequiredProps,
      u = wt(e, wm),
      g = i.useState(!0),
      h = ke(g, 2),
      p = h[0],
      b = h[1],
      v = i.useContext(sa),
      y = v.prefixCls,
      w = a && s !== "hide";
    Kt(
      function () {
        a && w !== p && b(w);
      },
      [a],
    );
    var E = function () {
        a && l();
      },
      $ = i.useRef(!1),
      N = function () {
        a && !$.current && (($.current = !0), c());
      };
    Cm(E, N);
    var M = function (O) {
      w === O && N();
    };
    return a
      ? i.createElement(
          ks,
          Se({ ref: t, visible: p }, o, { motionAppear: s === "show", onVisibleChanged: M }),
          function (R, O) {
            var S = R.className,
              C = R.style;
            return i.createElement(
              "div",
              { ref: O, className: F("".concat(y, "-treenode-motion"), S), style: C },
              a.map(function (x) {
                var k = Object.assign({}, (Yl(x.data), x.data)),
                  T = x.title,
                  I = x.key,
                  D = x.isStart,
                  j = x.isEnd;
                delete k.children;
                var P = tr(I, f);
                return i.createElement(
                  cr,
                  Se({}, k, P, { title: T, active: d, data: x.data, key: I, isStart: D, isEnd: j }),
                );
              }),
            );
          },
        )
      : i.createElement(cr, Se({ domRef: t, className: r, style: n }, u, { active: d }));
  });
function Nm() {
  var e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : [],
    t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : [],
    r = e.length,
    n = t.length;
  if (Math.abs(r - n) !== 1) return { add: !1, key: null };
  function o(a, s) {
    var l = new Map();
    a.forEach(function (d) {
      l.set(d, !0);
    });
    var c = s.filter(function (d) {
      return !l.has(d);
    });
    return c.length === 1 ? c[0] : null;
  }
  return r < n ? { add: !0, key: o(e, t) } : { add: !1, key: o(t, e) };
}
function fi(e, t, r) {
  var n = e.findIndex(function (l) {
      return l.key === r;
    }),
    o = e[n + 1],
    a = t.findIndex(function (l) {
      return l.key === r;
    });
  if (o) {
    var s = t.findIndex(function (l) {
      return l.key === o.key;
    });
    return t.slice(a + 1, s);
  }
  return t.slice(a + 1);
}
var Em = [
    "prefixCls",
    "data",
    "selectable",
    "checkable",
    "expandedKeys",
    "selectedKeys",
    "checkedKeys",
    "loadedKeys",
    "loadingKeys",
    "halfCheckedKeys",
    "keyEntities",
    "disabled",
    "dragging",
    "dragOverNodeKey",
    "dropPosition",
    "motion",
    "height",
    "itemHeight",
    "virtual",
    "scrollWidth",
    "focusable",
    "activeItem",
    "focused",
    "tabIndex",
    "onKeyDown",
    "onFocus",
    "onBlur",
    "onActiveChange",
    "onListChangeStart",
    "onListChangeEnd",
  ],
  mi = { width: 0, height: 0, display: "flex", overflow: "hidden", opacity: 0, border: 0, padding: 0, margin: 0 },
  Im = function () {},
  Cn = "RC_TREE_MOTION_".concat(Math.random()),
  To = { key: Cn },
  Jl = { key: Cn, level: 0, index: 0, pos: "0", node: To, nodes: [To] },
  pi = { parent: null, children: [], pos: Jl.pos, data: To, title: null, key: Cn, isStart: [], isEnd: [] };
function gi(e, t, r, n) {
  return t === !1 || !r ? e : e.slice(0, Math.ceil(r / n) + 1);
}
function hi(e) {
  var t = e.key,
    r = e.pos;
  return dr(t, r);
}
function km(e) {
  for (var t = String(e.data.key), r = e; r.parent;) ((r = r.parent), (t = "".concat(r.data.key, " > ").concat(t)));
  return t;
}
var Rm = i.forwardRef(function (e, t) {
    var r = e.prefixCls,
      n = e.data;
    (e.selectable, e.checkable);
    var o = e.expandedKeys,
      a = e.selectedKeys,
      s = e.checkedKeys,
      l = e.loadedKeys,
      c = e.loadingKeys,
      d = e.halfCheckedKeys,
      f = e.keyEntities,
      u = e.disabled,
      g = e.dragging,
      h = e.dragOverNodeKey,
      p = e.dropPosition,
      b = e.motion,
      v = e.height,
      y = e.itemHeight,
      w = e.virtual,
      E = e.scrollWidth,
      $ = e.focusable,
      N = e.activeItem,
      M = e.focused,
      R = e.tabIndex,
      O = e.onKeyDown,
      S = e.onFocus,
      C = e.onBlur,
      x = e.onActiveChange,
      k = e.onListChangeStart,
      T = e.onListChangeEnd,
      I = wt(e, Em),
      D = i.useRef(null),
      j = i.useRef(null);
    i.useImperativeHandle(t, function () {
      return {
        scrollTo: function (te) {
          D.current.scrollTo(te);
        },
        getIndentWidth: function () {
          return j.current.offsetWidth;
        },
      };
    });
    var P = i.useState(o),
      _ = ke(P, 2),
      B = _[0],
      G = _[1],
      L = i.useState(n),
      W = ke(L, 2),
      A = W[0],
      J = W[1],
      ue = i.useState(n),
      se = ke(ue, 2),
      le = se[0],
      U = se[1],
      ee = i.useState([]),
      de = ke(ee, 2),
      me = de[0],
      Z = de[1],
      H = i.useState(null),
      V = ke(H, 2),
      Q = V[0],
      q = V[1],
      ne = i.useRef(n);
    ne.current = n;
    function ge() {
      var X = ne.current;
      (J(X), U(X), Z([]), q(null), T());
    }
    (Kt(
      function () {
        G(o);
        var X = Nm(B, o);
        if (X.key !== null)
          if (X.add) {
            var te = A.findIndex(function (We) {
                var Ae = We.key;
                return Ae === X.key;
              }),
              re = gi(fi(A, n, X.key), w, v, y),
              ve = A.slice();
            (ve.splice(te + 1, 0, pi), U(ve), Z(re), q("show"));
          } else {
            var he = n.findIndex(function (We) {
                var Ae = We.key;
                return Ae === X.key;
              }),
              Ie = gi(fi(n, A, X.key), w, v, y),
              He = n.slice();
            (He.splice(he + 1, 0, pi), U(He), Z(Ie), q("hide"));
          }
        else A !== n && (J(n), U(n));
      },
      [o, n],
    ),
      i.useEffect(
        function () {
          g || ge();
        },
        [g],
      ));
    var Ke = b ? le : n,
      Oe = {
        expandedKeys: o,
        selectedKeys: a,
        loadedKeys: l,
        loadingKeys: c,
        checkedKeys: s,
        halfCheckedKeys: d,
        dragOverNodeKey: h,
        dropPosition: p,
        keyEntities: f,
      };
    return i.createElement(
      i.Fragment,
      null,
      M && N && i.createElement("span", { style: mi, "aria-live": "assertive" }, km(N)),
      i.createElement(
        "div",
        null,
        i.createElement("input", {
          style: mi,
          disabled: $ === !1 || u,
          tabIndex: $ !== !1 ? R : null,
          onKeyDown: O,
          onFocus: S,
          onBlur: C,
          value: "",
          onChange: Im,
          "aria-label": "for screen reader",
        }),
      ),
      i.createElement(
        "div",
        {
          className: "".concat(r, "-treenode"),
          "aria-hidden": !0,
          style: {
            position: "absolute",
            pointerEvents: "none",
            visibility: "hidden",
            height: 0,
            overflow: "hidden",
            border: 0,
            padding: 0,
          },
        },
        i.createElement(
          "div",
          { className: "".concat(r, "-indent") },
          i.createElement("div", { ref: j, className: "".concat(r, "-indent-unit") }),
        ),
      ),
      i.createElement(
        nl,
        Se({}, I, {
          data: Ke,
          itemKey: hi,
          height: v,
          fullHeight: !1,
          virtual: w,
          itemHeight: y,
          scrollWidth: E,
          prefixCls: "".concat(r, "-list"),
          ref: D,
          role: "tree",
          onVisibleChange: function (te) {
            te.every(function (re) {
              return hi(re) !== Cn;
            }) && ge();
          },
        }),
        function (X) {
          var te = X.pos,
            re = Object.assign({}, (Yl(X.data), X.data)),
            ve = X.title,
            he = X.key,
            Ie = X.isStart,
            He = X.isEnd,
            We = dr(he, te);
          (delete re.key, delete re.children);
          var Ae = tr(We, Oe);
          return i.createElement(
            $m,
            Se({}, re, Ae, {
              title: ve,
              active: !!N && he === N.key,
              pos: te,
              data: X.data,
              isStart: Ie,
              isEnd: He,
              motion: b,
              motionNodes: he === Cn ? me : null,
              motionType: Q,
              onMotionStart: k,
              onMotionEnd: ge,
              treeNodeRequiredProps: Oe,
              onMouseMove: function () {
                x(null);
              },
            }),
          );
        },
      ),
    );
  }),
  jm = 10,
  da = (function (e) {
    Rs(r, e);
    var t = js(r);
    function r() {
      var n;
      Fo(this, r);
      for (var o = arguments.length, a = new Array(o), s = 0; s < o; s++) a[s] = arguments[s];
      return (
        (n = t.call.apply(t, [this].concat(a))),
        K(Me(n), "destroyed", !1),
        K(Me(n), "delayedDragEnterLogic", void 0),
        K(Me(n), "loadingRetryTimes", {}),
        K(Me(n), "state", {
          keyEntities: {},
          indent: null,
          selectedKeys: [],
          checkedKeys: [],
          halfCheckedKeys: [],
          loadedKeys: [],
          loadingKeys: [],
          expandedKeys: [],
          draggingNodeKey: null,
          dragChildrenKeys: [],
          dropTargetKey: null,
          dropPosition: null,
          dropContainerKey: null,
          dropLevelOffset: null,
          dropTargetPos: null,
          dropAllowed: !0,
          dragOverNodeKey: null,
          treeData: [],
          flattenNodes: [],
          focused: !1,
          activeKey: null,
          listChanging: !1,
          prevProps: null,
          fieldNames: Dn(),
        }),
        K(Me(n), "dragStartMousePosition", null),
        K(Me(n), "dragNodeProps", null),
        K(Me(n), "currentMouseOverDroppableNodeKey", null),
        K(Me(n), "listRef", i.createRef()),
        K(Me(n), "onNodeDragStart", function (l, c) {
          var d = n.state,
            f = d.expandedKeys,
            u = d.keyEntities,
            g = n.props.onDragStart,
            h = c.eventKey;
          ((n.dragNodeProps = c), (n.dragStartMousePosition = { x: l.clientX, y: l.clientY }));
          var p = _t(f, h);
          (n.setState({ draggingNodeKey: h, dragChildrenKeys: lm(h, u), indent: n.listRef.current.getIndentWidth() }),
            n.setExpandedKeys(p),
            window.addEventListener("dragend", n.onWindowDragEnd),
            g?.({ event: l, node: ot(c) }));
        }),
        K(Me(n), "onNodeDragEnter", function (l, c) {
          var d = n.state,
            f = d.expandedKeys,
            u = d.keyEntities,
            g = d.dragChildrenKeys,
            h = d.flattenNodes,
            p = d.indent,
            b = n.props,
            v = b.onDragEnter,
            y = b.onExpand,
            w = b.allowDrop,
            E = b.direction,
            $ = c.pos,
            N = c.eventKey;
          if (
            (n.currentMouseOverDroppableNodeKey !== N && (n.currentMouseOverDroppableNodeKey = N), !n.dragNodeProps)
          ) {
            n.resetDragState();
            return;
          }
          var M = ci(l, n.dragNodeProps, c, p, n.dragStartMousePosition, w, h, u, f, E),
            R = M.dropPosition,
            O = M.dropLevelOffset,
            S = M.dropTargetKey,
            C = M.dropContainerKey,
            x = M.dropTargetPos,
            k = M.dropAllowed,
            T = M.dragOverNodeKey;
          if (g.includes(S) || !k) {
            n.resetDragState();
            return;
          }
          if (
            (n.delayedDragEnterLogic || (n.delayedDragEnterLogic = {}),
            Object.keys(n.delayedDragEnterLogic).forEach(function (I) {
              clearTimeout(n.delayedDragEnterLogic[I]);
            }),
            n.dragNodeProps.eventKey !== c.eventKey &&
              (l.persist(),
              (n.delayedDragEnterLogic[$] = window.setTimeout(function () {
                if (n.state.draggingNodeKey !== null) {
                  var I = Le(f),
                    D = St(u, c.eventKey);
                  (D && (D.children || []).length && (I = qt(f, c.eventKey)),
                    n.props.hasOwnProperty("expandedKeys") || n.setExpandedKeys(I),
                    y?.(I, { node: ot(c), expanded: !0, nativeEvent: l.nativeEvent }));
                }
              }, 800))),
            n.dragNodeProps.eventKey === S && O === 0)
          ) {
            n.resetDragState();
            return;
          }
          (n.setState({
            dragOverNodeKey: T,
            dropPosition: R,
            dropLevelOffset: O,
            dropTargetKey: S,
            dropContainerKey: C,
            dropTargetPos: x,
            dropAllowed: k,
          }),
            v?.({ event: l, node: ot(c), expandedKeys: f }));
        }),
        K(Me(n), "onNodeDragOver", function (l, c) {
          var d = n.state,
            f = d.dragChildrenKeys,
            u = d.flattenNodes,
            g = d.keyEntities,
            h = d.expandedKeys,
            p = d.indent,
            b = n.props,
            v = b.onDragOver,
            y = b.allowDrop,
            w = b.direction;
          if (n.dragNodeProps) {
            var E = ci(l, n.dragNodeProps, c, p, n.dragStartMousePosition, y, u, g, h, w),
              $ = E.dropPosition,
              N = E.dropLevelOffset,
              M = E.dropTargetKey,
              R = E.dropContainerKey,
              O = E.dropTargetPos,
              S = E.dropAllowed,
              C = E.dragOverNodeKey;
            f.includes(M) ||
              !S ||
              (n.dragNodeProps.eventKey === M && N === 0
                ? (n.state.dropPosition === null &&
                    n.state.dropLevelOffset === null &&
                    n.state.dropTargetKey === null &&
                    n.state.dropContainerKey === null &&
                    n.state.dropTargetPos === null &&
                    n.state.dropAllowed === !1 &&
                    n.state.dragOverNodeKey === null) ||
                  n.resetDragState()
                : ($ === n.state.dropPosition &&
                    N === n.state.dropLevelOffset &&
                    M === n.state.dropTargetKey &&
                    R === n.state.dropContainerKey &&
                    O === n.state.dropTargetPos &&
                    S === n.state.dropAllowed &&
                    C === n.state.dragOverNodeKey) ||
                  n.setState({
                    dropPosition: $,
                    dropLevelOffset: N,
                    dropTargetKey: M,
                    dropContainerKey: R,
                    dropTargetPos: O,
                    dropAllowed: S,
                    dragOverNodeKey: C,
                  }),
              v?.({ event: l, node: ot(c) }));
          }
        }),
        K(Me(n), "onNodeDragLeave", function (l, c) {
          n.currentMouseOverDroppableNodeKey === c.eventKey &&
            !l.currentTarget.contains(l.relatedTarget) &&
            (n.resetDragState(), (n.currentMouseOverDroppableNodeKey = null));
          var d = n.props.onDragLeave;
          d?.({ event: l, node: ot(c) });
        }),
        K(Me(n), "onWindowDragEnd", function (l) {
          (n.onNodeDragEnd(l, null, !0), window.removeEventListener("dragend", n.onWindowDragEnd));
        }),
        K(Me(n), "onNodeDragEnd", function (l, c) {
          var d = n.props.onDragEnd;
          (n.setState({ dragOverNodeKey: null }),
            n.cleanDragState(),
            d?.({ event: l, node: ot(c) }),
            (n.dragNodeProps = null),
            window.removeEventListener("dragend", n.onWindowDragEnd));
        }),
        K(Me(n), "onNodeDrop", function (l, c) {
          var d,
            f = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : !1,
            u = n.state,
            g = u.dragChildrenKeys,
            h = u.dropPosition,
            p = u.dropTargetKey,
            b = u.dropTargetPos,
            v = u.dropAllowed;
          if (v) {
            var y = n.props.onDrop;
            if ((n.setState({ dragOverNodeKey: null }), n.cleanDragState(), p !== null)) {
              var w = ae(
                  ae({}, tr(p, n.getTreeNodeRequiredProps())),
                  {},
                  {
                    active: ((d = n.getActiveItem()) === null || d === void 0 ? void 0 : d.key) === p,
                    data: St(n.state.keyEntities, p).node,
                  },
                ),
                E = g.includes(p);
              Xt(!E, "Can not drop to dragNode's children node. This is a bug of rc-tree. Please report an issue.");
              var $ = ca(b),
                N = {
                  event: l,
                  node: ot(w),
                  dragNode: n.dragNodeProps ? ot(n.dragNodeProps) : null,
                  dragNodesKeys: [n.dragNodeProps.eventKey].concat(g),
                  dropToGap: h !== 0,
                  dropPosition: h + Number($[$.length - 1]),
                };
              (f || y?.(N), (n.dragNodeProps = null));
            }
          }
        }),
        K(Me(n), "cleanDragState", function () {
          var l = n.state.draggingNodeKey;
          (l !== null &&
            n.setState({
              draggingNodeKey: null,
              dropPosition: null,
              dropContainerKey: null,
              dropTargetKey: null,
              dropLevelOffset: null,
              dropAllowed: !0,
              dragOverNodeKey: null,
            }),
            (n.dragStartMousePosition = null),
            (n.currentMouseOverDroppableNodeKey = null));
        }),
        K(Me(n), "triggerExpandActionExpand", function (l, c) {
          var d = n.state,
            f = d.expandedKeys,
            u = d.flattenNodes,
            g = c.expanded,
            h = c.key,
            p = c.isLeaf;
          if (!(p || l.shiftKey || l.metaKey || l.ctrlKey)) {
            var b = u.filter(function (y) {
                return y.key === h;
              })[0],
              v = ot(ae(ae({}, tr(h, n.getTreeNodeRequiredProps())), {}, { data: b.data }));
            (n.setExpandedKeys(g ? _t(f, h) : qt(f, h)), n.onNodeExpand(l, v));
          }
        }),
        K(Me(n), "onNodeClick", function (l, c) {
          var d = n.props,
            f = d.onClick,
            u = d.expandAction;
          (u === "click" && n.triggerExpandActionExpand(l, c), f?.(l, c));
        }),
        K(Me(n), "onNodeDoubleClick", function (l, c) {
          var d = n.props,
            f = d.onDoubleClick,
            u = d.expandAction;
          (u === "doubleClick" && n.triggerExpandActionExpand(l, c), f?.(l, c));
        }),
        K(Me(n), "onNodeSelect", function (l, c) {
          var d = n.state.selectedKeys,
            f = n.state,
            u = f.keyEntities,
            g = f.fieldNames,
            h = n.props,
            p = h.onSelect,
            b = h.multiple,
            v = c.selected,
            y = c[g.key],
            w = !v;
          w ? (b ? (d = qt(d, y)) : (d = [y])) : (d = _t(d, y));
          var E = d
            .map(function ($) {
              var N = St(u, $);
              return N ? N.node : null;
            })
            .filter(Boolean);
          (n.setUncontrolledState({ selectedKeys: d }),
            p?.(d, { event: "select", selected: w, node: c, selectedNodes: E, nativeEvent: l.nativeEvent }));
        }),
        K(Me(n), "onNodeCheck", function (l, c, d) {
          var f = n.state,
            u = f.keyEntities,
            g = f.checkedKeys,
            h = f.halfCheckedKeys,
            p = n.props,
            b = p.checkStrictly,
            v = p.onCheck,
            y = c.key,
            w,
            E = { event: "check", node: c, checked: d, nativeEvent: l.nativeEvent };
          if (b) {
            var $ = d ? qt(g, y) : _t(g, y),
              N = _t(h, y);
            ((w = { checked: $, halfChecked: N }),
              (E.checkedNodes = $.map(function (x) {
                return St(u, x);
              })
                .filter(Boolean)
                .map(function (x) {
                  return x.node;
                })),
              n.setUncontrolledState({ checkedKeys: $ }));
          } else {
            var M = Tn([].concat(Le(g), [y]), !0, u),
              R = M.checkedKeys,
              O = M.halfCheckedKeys;
            if (!d) {
              var S = new Set(R);
              S.delete(y);
              var C = Tn(Array.from(S), { halfCheckedKeys: O }, u);
              ((R = C.checkedKeys), (O = C.halfCheckedKeys));
            }
            ((w = R),
              (E.checkedNodes = []),
              (E.checkedNodesPositions = []),
              (E.halfCheckedKeys = O),
              R.forEach(function (x) {
                var k = St(u, x);
                if (k) {
                  var T = k.node,
                    I = k.pos;
                  (E.checkedNodes.push(T), E.checkedNodesPositions.push({ node: T, pos: I }));
                }
              }),
              n.setUncontrolledState({ checkedKeys: R }, !1, { halfCheckedKeys: O }));
          }
          v?.(w, E);
        }),
        K(Me(n), "onNodeLoad", function (l) {
          var c,
            d = l.key,
            f = n.state.keyEntities,
            u = St(f, d);
          if (!(u != null && (c = u.children) !== null && c !== void 0 && c.length)) {
            var g = new Promise(function (h, p) {
              n.setState(function (b) {
                var v = b.loadedKeys,
                  y = v === void 0 ? [] : v,
                  w = b.loadingKeys,
                  E = w === void 0 ? [] : w,
                  $ = n.props,
                  N = $.loadData,
                  M = $.onLoad;
                if (!N || y.includes(d) || E.includes(d)) return null;
                var R = N(l);
                return (
                  R.then(function () {
                    var O = n.state.loadedKeys,
                      S = qt(O, d);
                    (M?.(S, { event: "load", node: l }),
                      n.setUncontrolledState({ loadedKeys: S }),
                      n.setState(function (C) {
                        return { loadingKeys: _t(C.loadingKeys, d) };
                      }),
                      h());
                  }).catch(function (O) {
                    if (
                      (n.setState(function (C) {
                        return { loadingKeys: _t(C.loadingKeys, d) };
                      }),
                      (n.loadingRetryTimes[d] = (n.loadingRetryTimes[d] || 0) + 1),
                      n.loadingRetryTimes[d] >= jm)
                    ) {
                      var S = n.state.loadedKeys;
                      (Xt(!1, "Retry for `loadData` many times but still failed. No more retry."),
                        n.setUncontrolledState({ loadedKeys: qt(S, d) }),
                        h());
                    }
                    p(O);
                  }),
                  { loadingKeys: qt(E, d) }
                );
              });
            });
            return (g.catch(function () {}), g);
          }
        }),
        K(Me(n), "onNodeMouseEnter", function (l, c) {
          var d = n.props.onMouseEnter;
          d?.({ event: l, node: c });
        }),
        K(Me(n), "onNodeMouseLeave", function (l, c) {
          var d = n.props.onMouseLeave;
          d?.({ event: l, node: c });
        }),
        K(Me(n), "onNodeContextMenu", function (l, c) {
          var d = n.props.onRightClick;
          d && (l.preventDefault(), d({ event: l, node: c }));
        }),
        K(Me(n), "onFocus", function () {
          var l = n.props.onFocus;
          n.setState({ focused: !0 });
          for (var c = arguments.length, d = new Array(c), f = 0; f < c; f++) d[f] = arguments[f];
          l?.apply(void 0, d);
        }),
        K(Me(n), "onBlur", function () {
          var l = n.props.onBlur;
          (n.setState({ focused: !1 }), n.onActiveChange(null));
          for (var c = arguments.length, d = new Array(c), f = 0; f < c; f++) d[f] = arguments[f];
          l?.apply(void 0, d);
        }),
        K(Me(n), "getTreeNodeRequiredProps", function () {
          var l = n.state,
            c = l.expandedKeys,
            d = l.selectedKeys,
            f = l.loadedKeys,
            u = l.loadingKeys,
            g = l.checkedKeys,
            h = l.halfCheckedKeys,
            p = l.dragOverNodeKey,
            b = l.dropPosition,
            v = l.keyEntities;
          return {
            expandedKeys: c || [],
            selectedKeys: d || [],
            loadedKeys: f || [],
            loadingKeys: u || [],
            checkedKeys: g || [],
            halfCheckedKeys: h || [],
            dragOverNodeKey: p,
            dropPosition: b,
            keyEntities: v,
          };
        }),
        K(Me(n), "setExpandedKeys", function (l) {
          var c = n.state,
            d = c.treeData,
            f = c.fieldNames,
            u = ao(d, l, f);
          n.setUncontrolledState({ expandedKeys: l, flattenNodes: u }, !0);
        }),
        K(Me(n), "onNodeExpand", function (l, c) {
          var d = n.state.expandedKeys,
            f = n.state,
            u = f.listChanging,
            g = f.fieldNames,
            h = n.props,
            p = h.onExpand,
            b = h.loadData,
            v = c.expanded,
            y = c[g.key];
          if (!u) {
            var w = d.includes(y),
              E = !v;
            if (
              (Xt((v && w) || (!v && !w), "Expand state not sync with index check"),
              (d = E ? qt(d, y) : _t(d, y)),
              n.setExpandedKeys(d),
              p?.(d, { node: c, expanded: E, nativeEvent: l.nativeEvent }),
              E && b)
            ) {
              var $ = n.onNodeLoad(c);
              $ &&
                $.then(function () {
                  var N = ao(n.state.treeData, d, g);
                  n.setUncontrolledState({ flattenNodes: N });
                }).catch(function () {
                  var N = n.state.expandedKeys,
                    M = _t(N, y);
                  n.setExpandedKeys(M);
                });
            }
          }
        }),
        K(Me(n), "onListChangeStart", function () {
          n.setUncontrolledState({ listChanging: !0 });
        }),
        K(Me(n), "onListChangeEnd", function () {
          setTimeout(function () {
            n.setUncontrolledState({ listChanging: !1 });
          });
        }),
        K(Me(n), "onActiveChange", function (l) {
          var c = n.state.activeKey,
            d = n.props,
            f = d.onActiveChange,
            u = d.itemScrollOffset,
            g = u === void 0 ? 0 : u;
          c !== l && (n.setState({ activeKey: l }), l !== null && n.scrollTo({ key: l, offset: g }), f?.(l));
        }),
        K(Me(n), "getActiveItem", function () {
          var l = n.state,
            c = l.activeKey,
            d = l.flattenNodes;
          return c === null
            ? null
            : d.find(function (f) {
                var u = f.key;
                return u === c;
              }) || null;
        }),
        K(Me(n), "offsetActiveKey", function (l) {
          var c = n.state,
            d = c.flattenNodes,
            f = c.activeKey,
            u = d.findIndex(function (p) {
              var b = p.key;
              return b === f;
            });
          (u === -1 && l < 0 && (u = d.length), (u = (u + l + d.length) % d.length));
          var g = d[u];
          if (g) {
            var h = g.key;
            n.onActiveChange(h);
          } else n.onActiveChange(null);
        }),
        K(Me(n), "onKeyDown", function (l) {
          var c = n.state,
            d = c.activeKey,
            f = c.expandedKeys,
            u = c.checkedKeys,
            g = c.fieldNames,
            h = n.props,
            p = h.onKeyDown,
            b = h.checkable,
            v = h.selectable;
          switch (l.which) {
            case lt.UP: {
              (n.offsetActiveKey(-1), l.preventDefault());
              break;
            }
            case lt.DOWN: {
              (n.offsetActiveKey(1), l.preventDefault());
              break;
            }
          }
          var y = n.getActiveItem();
          if (y && y.data) {
            var w = n.getTreeNodeRequiredProps(),
              E = y.data.isLeaf === !1 || !!(y.data[g.children] || []).length,
              $ = ot(ae(ae({}, tr(d, w)), {}, { data: y.data, active: !0 }));
            switch (l.which) {
              case lt.LEFT: {
                (E && f.includes(d) ? n.onNodeExpand({}, $) : y.parent && n.onActiveChange(y.parent.key),
                  l.preventDefault());
                break;
              }
              case lt.RIGHT: {
                (E && !f.includes(d)
                  ? n.onNodeExpand({}, $)
                  : y.children && y.children.length && n.onActiveChange(y.children[0].key),
                  l.preventDefault());
                break;
              }
              case lt.ENTER:
              case lt.SPACE: {
                b && !$.disabled && $.checkable !== !1 && !$.disableCheckbox
                  ? n.onNodeCheck({}, $, !u.includes(d))
                  : !b && v && !$.disabled && $.selectable !== !1 && n.onNodeSelect({}, $);
                break;
              }
            }
          }
          p?.(l);
        }),
        K(Me(n), "setUncontrolledState", function (l) {
          var c = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : !1,
            d = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : null;
          if (!n.destroyed) {
            var f = !1,
              u = !0,
              g = {};
            (Object.keys(l).forEach(function (h) {
              if (n.props.hasOwnProperty(h)) {
                u = !1;
                return;
              }
              ((f = !0), (g[h] = l[h]));
            }),
              f && (!c || u) && n.setState(ae(ae({}, g), d)));
          }
        }),
        K(Me(n), "scrollTo", function (l) {
          n.listRef.current.scrollTo(l);
        }),
        n
      );
    }
    return (
      Ao(
        r,
        [
          {
            key: "componentDidMount",
            value: function () {
              ((this.destroyed = !1), this.onUpdated());
            },
          },
          {
            key: "componentDidUpdate",
            value: function () {
              this.onUpdated();
            },
          },
          {
            key: "onUpdated",
            value: function () {
              var o = this.props,
                a = o.activeKey,
                s = o.itemScrollOffset,
                l = s === void 0 ? 0 : s;
              a !== void 0 &&
                a !== this.state.activeKey &&
                (this.setState({ activeKey: a }), a !== null && this.scrollTo({ key: a, offset: l }));
            },
          },
          {
            key: "componentWillUnmount",
            value: function () {
              (window.removeEventListener("dragend", this.onWindowDragEnd), (this.destroyed = !0));
            },
          },
          {
            key: "resetDragState",
            value: function () {
              this.setState({
                dragOverNodeKey: null,
                dropPosition: null,
                dropLevelOffset: null,
                dropTargetKey: null,
                dropContainerKey: null,
                dropTargetPos: null,
                dropAllowed: !1,
              });
            },
          },
          {
            key: "render",
            value: function () {
              var o = this.state,
                a = o.focused,
                s = o.flattenNodes,
                l = o.keyEntities,
                c = o.draggingNodeKey,
                d = o.activeKey,
                f = o.dropLevelOffset,
                u = o.dropContainerKey,
                g = o.dropTargetKey,
                h = o.dropPosition,
                p = o.dragOverNodeKey,
                b = o.indent,
                v = this.props,
                y = v.prefixCls,
                w = v.className,
                E = v.style,
                $ = v.showLine,
                N = v.focusable,
                M = v.tabIndex,
                R = M === void 0 ? 0 : M,
                O = v.selectable,
                S = v.showIcon,
                C = v.icon,
                x = v.switcherIcon,
                k = v.draggable,
                T = v.checkable,
                I = v.checkStrictly,
                D = v.disabled,
                j = v.motion,
                P = v.loadData,
                _ = v.filterTreeNode,
                B = v.height,
                G = v.itemHeight,
                L = v.scrollWidth,
                W = v.virtual,
                A = v.titleRender,
                J = v.dropIndicatorRender,
                ue = v.onContextMenu,
                se = v.onScroll,
                le = v.direction,
                U = v.rootClassName,
                ee = v.rootStyle,
                de = ir(this.props, { aria: !0, data: !0 }),
                me;
              k && (Rt(k) === "object" ? (me = k) : typeof k == "function" ? (me = { nodeDraggable: k }) : (me = {}));
              var Z = {
                prefixCls: y,
                selectable: O,
                showIcon: S,
                icon: C,
                switcherIcon: x,
                draggable: me,
                draggingNodeKey: c,
                checkable: T,
                checkStrictly: I,
                disabled: D,
                keyEntities: l,
                dropLevelOffset: f,
                dropContainerKey: u,
                dropTargetKey: g,
                dropPosition: h,
                dragOverNodeKey: p,
                indent: b,
                direction: le,
                dropIndicatorRender: J,
                loadData: P,
                filterTreeNode: _,
                titleRender: A,
                onNodeClick: this.onNodeClick,
                onNodeDoubleClick: this.onNodeDoubleClick,
                onNodeExpand: this.onNodeExpand,
                onNodeSelect: this.onNodeSelect,
                onNodeCheck: this.onNodeCheck,
                onNodeLoad: this.onNodeLoad,
                onNodeMouseEnter: this.onNodeMouseEnter,
                onNodeMouseLeave: this.onNodeMouseLeave,
                onNodeContextMenu: this.onNodeContextMenu,
                onNodeDragStart: this.onNodeDragStart,
                onNodeDragEnter: this.onNodeDragEnter,
                onNodeDragOver: this.onNodeDragOver,
                onNodeDragLeave: this.onNodeDragLeave,
                onNodeDragEnd: this.onNodeDragEnd,
                onNodeDrop: this.onNodeDrop,
              };
              return i.createElement(
                sa.Provider,
                { value: Z },
                i.createElement(
                  "div",
                  {
                    className: F(
                      y,
                      w,
                      U,
                      K(
                        K(K({}, "".concat(y, "-show-line"), $), "".concat(y, "-focused"), a),
                        "".concat(y, "-active-focused"),
                        d !== null,
                      ),
                    ),
                    style: ee,
                  },
                  i.createElement(
                    Rm,
                    Se(
                      {
                        ref: this.listRef,
                        prefixCls: y,
                        style: E,
                        data: s,
                        disabled: D,
                        selectable: O,
                        checkable: !!T,
                        motion: j,
                        dragging: c !== null,
                        height: B,
                        itemHeight: G,
                        virtual: W,
                        focusable: N,
                        focused: a,
                        tabIndex: R,
                        activeItem: this.getActiveItem(),
                        onFocus: this.onFocus,
                        onBlur: this.onBlur,
                        onKeyDown: this.onKeyDown,
                        onActiveChange: this.onActiveChange,
                        onListChangeStart: this.onListChangeStart,
                        onListChangeEnd: this.onListChangeEnd,
                        onContextMenu: ue,
                        onScroll: se,
                        scrollWidth: L,
                      },
                      this.getTreeNodeRequiredProps(),
                      de,
                    ),
                  ),
                ),
              );
            },
          },
        ],
        [
          {
            key: "getDerivedStateFromProps",
            value: function (o, a) {
              var s = a.prevProps,
                l = { prevProps: o };
              function c(R) {
                return (!s && o.hasOwnProperty(R)) || (s && s[R] !== o[R]);
              }
              var d,
                f = a.fieldNames;
              if (
                (c("fieldNames") && ((f = Dn(o.fieldNames)), (l.fieldNames = f)),
                c("treeData")
                  ? (d = o.treeData)
                  : c("children") &&
                    (Xt(!1, "`children` of Tree is deprecated. Please use `treeData` instead."), (d = wl(o.children))),
                d)
              ) {
                l.treeData = d;
                var u = Jo(d, { fieldNames: f });
                l.keyEntities = ae(K({}, Cn, Jl), u.keyEntities);
              }
              var g = l.keyEntities || a.keyEntities;
              if (c("expandedKeys") || (s && c("autoExpandParent")))
                l.expandedKeys =
                  o.autoExpandParent || (!s && o.defaultExpandParent) ? ko(o.expandedKeys, g) : o.expandedKeys;
              else if (!s && o.defaultExpandAll) {
                var h = ae({}, g);
                delete h[Cn];
                var p = [];
                (Object.keys(h).forEach(function (R) {
                  var O = h[R];
                  O.children && O.children.length && p.push(O.key);
                }),
                  (l.expandedKeys = p));
              } else
                !s &&
                  o.defaultExpandedKeys &&
                  (l.expandedKeys =
                    o.autoExpandParent || o.defaultExpandParent ? ko(o.defaultExpandedKeys, g) : o.defaultExpandedKeys);
              if ((l.expandedKeys || delete l.expandedKeys, d || l.expandedKeys)) {
                var b = ao(d || a.treeData, l.expandedKeys || a.expandedKeys, f);
                l.flattenNodes = b;
              }
              if (
                (o.selectable &&
                  (c("selectedKeys")
                    ? (l.selectedKeys = di(o.selectedKeys, o))
                    : !s && o.defaultSelectedKeys && (l.selectedKeys = di(o.defaultSelectedKeys, o))),
                o.checkable)
              ) {
                var v;
                if (
                  (c("checkedKeys")
                    ? (v = lo(o.checkedKeys) || {})
                    : !s && o.defaultCheckedKeys
                      ? (v = lo(o.defaultCheckedKeys) || {})
                      : d &&
                        (v = lo(o.checkedKeys) || { checkedKeys: a.checkedKeys, halfCheckedKeys: a.halfCheckedKeys }),
                  v)
                ) {
                  var y = v,
                    w = y.checkedKeys,
                    E = w === void 0 ? [] : w,
                    $ = y.halfCheckedKeys,
                    N = $ === void 0 ? [] : $;
                  if (!o.checkStrictly) {
                    var M = Tn(E, !0, g);
                    ((E = M.checkedKeys), (N = M.halfCheckedKeys));
                  }
                  ((l.checkedKeys = E), (l.halfCheckedKeys = N));
                }
              }
              return (c("loadedKeys") && (l.loadedKeys = o.loadedKeys), l);
            },
          },
        ],
      ),
      r
    );
  })(i.Component);
K(da, "defaultProps", {
  prefixCls: "rc-tree",
  showLine: !1,
  showIcon: !0,
  selectable: !0,
  multiple: !1,
  checkable: !1,
  disabled: !1,
  checkStrictly: !1,
  draggable: !1,
  defaultExpandParent: !0,
  autoExpandParent: !1,
  defaultExpandAll: !1,
  defaultExpandedKeys: [],
  defaultCheckedKeys: [],
  defaultSelectedKeys: [],
  dropIndicatorRender: Sm,
  allowDrop: function () {
    return !0;
  },
  expandAction: !1,
});
K(da, "TreeNode", cr);
var Om = {
    icon: {
      tag: "svg",
      attrs: { viewBox: "64 64 896 896", focusable: "false" },
      children: [
        {
          tag: "path",
          attrs: {
            d: "M854.6 288.6L639.4 73.4c-6-6-14.1-9.4-22.6-9.4H192c-17.7 0-32 14.3-32 32v832c0 17.7 14.3 32 32 32h640c17.7 0 32-14.3 32-32V311.3c0-8.5-3.4-16.7-9.4-22.7zM790.2 326H602V137.8L790.2 326zm1.8 562H232V136h302v216a42 42 0 0042 42h216v494z",
          },
        },
      ],
    },
    name: "file",
    theme: "outlined",
  },
  Tm = function (t, r) {
    return i.createElement($t, Se({}, t, { ref: r, icon: Om }));
  },
  Zl = i.forwardRef(Tm),
  Mm = {
    icon: {
      tag: "svg",
      attrs: { viewBox: "64 64 896 896", focusable: "false" },
      children: [
        {
          tag: "path",
          attrs: {
            d: "M928 444H820V330.4c0-17.7-14.3-32-32-32H473L355.7 186.2a8.15 8.15 0 00-5.5-2.2H96c-17.7 0-32 14.3-32 32v592c0 17.7 14.3 32 32 32h698c13 0 24.8-7.9 29.7-20l134-332c1.5-3.8 2.3-7.9 2.3-12 0-17.7-14.3-32-32-32zM136 256h188.5l119.6 114.4H748V444H238c-13 0-24.8 7.9-29.7 20L136 643.2V256zm635.3 512H159l103.3-256h612.4L771.3 768z",
          },
        },
      ],
    },
    name: "folder-open",
    theme: "outlined",
  },
  Pm = function (t, r) {
    return i.createElement($t, Se({}, t, { ref: r, icon: Mm }));
  },
  Dm = i.forwardRef(Pm),
  Bm = {
    icon: {
      tag: "svg",
      attrs: { viewBox: "64 64 896 896", focusable: "false" },
      children: [
        {
          tag: "path",
          attrs: {
            d: "M880 298.4H521L403.7 186.2a8.15 8.15 0 00-5.5-2.2H144c-17.7 0-32 14.3-32 32v592c0 17.7 14.3 32 32 32h736c17.7 0 32-14.3 32-32V330.4c0-17.7-14.3-32-32-32zM840 768H184V256h188.5l119.6 114.4H840V768z",
          },
        },
      ],
    },
    name: "folder",
    theme: "outlined",
  },
  _m = function (t, r) {
    return i.createElement($t, Se({}, t, { ref: r, icon: Bm }));
  },
  Lm = i.forwardRef(_m),
  Km = {
    icon: {
      tag: "svg",
      attrs: { viewBox: "64 64 896 896", focusable: "false" },
      children: [
        {
          tag: "path",
          attrs: {
            d: "M300 276.5a56 56 0 1056-97 56 56 0 00-56 97zm0 284a56 56 0 1056-97 56 56 0 00-56 97zM640 228a56 56 0 10112 0 56 56 0 00-112 0zm0 284a56 56 0 10112 0 56 56 0 00-112 0zM300 844.5a56 56 0 1056-97 56 56 0 00-56 97zM640 796a56 56 0 10112 0 56 56 0 00-112 0z",
          },
        },
      ],
    },
    name: "holder",
    theme: "outlined",
  },
  zm = function (t, r) {
    return i.createElement($t, Se({}, t, { ref: r, icon: Km }));
  },
  Am = i.forwardRef(zm);
const Fm = ({
    treeCls: e,
    treeNodeCls: t,
    directoryNodeSelectedBg: r,
    directoryNodeSelectedColor: n,
    motionDurationMid: o,
    borderRadius: a,
    controlItemBgHover: s,
  }) => ({
    [`${e}${e}-directory ${t}`]: {
      [`${e}-node-content-wrapper`]: {
        position: "static",
        [`&:has(${e}-drop-indicator)`]: { position: "relative" },
        [`> *:not(${e}-drop-indicator)`]: { position: "relative" },
        "&:hover": { background: "transparent" },
        "&:before": {
          position: "absolute",
          inset: 0,
          transition: `background-color ${o}`,
          content: '""',
          borderRadius: a,
        },
        "&:hover:before": { background: s },
      },
      [`${e}-switcher, ${e}-checkbox, ${e}-draggable-icon`]: { zIndex: 1 },
      "&-selected": {
        background: r,
        borderRadius: a,
        [`${e}-switcher, ${e}-draggable-icon`]: { color: n },
        [`${e}-node-content-wrapper`]: {
          color: n,
          background: "transparent",
          "&, &:hover": { color: n },
          "&:before, &:hover:before": { background: r },
        },
      },
    },
  }),
  Hm = new Xo("ant-tree-node-fx-do-not-use", { "0%": { opacity: 0 }, "100%": { opacity: 1 } }),
  Wm = (e, t) => ({
    [`.${e}-switcher-icon`]: {
      display: "inline-block",
      fontSize: 10,
      verticalAlign: "baseline",
      svg: { transition: `transform ${t.motionDurationSlow}` },
    },
  }),
  Gm = (e, t) => ({
    [`.${e}-drop-indicator`]: {
      position: "absolute",
      zIndex: 1,
      height: 2,
      backgroundColor: t.colorPrimary,
      borderRadius: 1,
      pointerEvents: "none",
      "&:after": {
        position: "absolute",
        top: -3,
        insetInlineStart: -6,
        width: 8,
        height: 8,
        backgroundColor: "transparent",
        border: `${z(t.lineWidthBold)} solid ${t.colorPrimary}`,
        borderRadius: "50%",
        content: '""',
      },
    },
  }),
  Vm = (e, t) => {
    const {
      treeCls: r,
      treeNodeCls: n,
      treeNodePadding: o,
      titleHeight: a,
      indentSize: s,
      nodeSelectedBg: l,
      nodeHoverBg: c,
      colorTextQuaternary: d,
      controlItemBgActiveDisabled: f,
    } = t;
    return {
      [r]: Object.assign(Object.assign({}, kt(t)), {
        "--rc-virtual-list-scrollbar-bg": t.colorSplit,
        background: t.colorBgContainer,
        borderRadius: t.borderRadius,
        transition: `background-color ${t.motionDurationSlow}`,
        "&-rtl": { direction: "rtl" },
        [`&${r}-rtl ${r}-switcher_close ${r}-switcher-icon svg`]: { transform: "rotate(90deg)" },
        [`&-focused:not(:hover):not(${r}-active-focused)`]: Er(t),
        [`${r}-list-holder-inner`]: { alignItems: "flex-start" },
        [`&${r}-block-node`]: {
          [`${r}-list-holder-inner`]: {
            alignItems: "stretch",
            [`${r}-node-content-wrapper`]: { flex: "auto" },
            [`${n}.dragging:after`]: {
              position: "absolute",
              inset: 0,
              border: `1px solid ${t.colorPrimary}`,
              opacity: 0,
              animationName: Hm,
              animationDuration: t.motionDurationSlow,
              animationPlayState: "running",
              animationFillMode: "forwards",
              content: '""',
              pointerEvents: "none",
              borderRadius: t.borderRadius,
            },
          },
        },
        [n]: {
          display: "flex",
          alignItems: "flex-start",
          marginBottom: o,
          lineHeight: z(a),
          position: "relative",
          "&:before": {
            content: '""',
            position: "absolute",
            zIndex: 1,
            insetInlineStart: 0,
            width: "100%",
            top: "100%",
            height: o,
          },
          [`&-disabled ${r}-node-content-wrapper`]: {
            color: t.colorTextDisabled,
            cursor: "not-allowed",
            "&:hover": { background: "transparent" },
          },
          [`${r}-checkbox-disabled + ${r}-node-selected,&${n}-disabled${n}-selected ${r}-node-content-wrapper`]: {
            backgroundColor: f,
          },
          [`${r}-checkbox-disabled`]: { pointerEvents: "unset" },
          [`&:not(${n}-disabled)`]: { [`${r}-node-content-wrapper`]: { "&:hover": { color: t.nodeHoverColor } } },
          [`&-active ${r}-node-content-wrapper`]: { background: t.controlItemBgHover },
          [`&:not(${n}-disabled).filter-node ${r}-title`]: { color: t.colorPrimary, fontWeight: t.fontWeightStrong },
          "&-draggable": {
            cursor: "grab",
            [`${r}-draggable-icon`]: { flexShrink: 0, width: a, textAlign: "center", visibility: "visible", color: d },
            [`&${n}-disabled ${r}-draggable-icon`]: { visibility: "hidden" },
          },
        },
        [`${r}-indent`]: {
          alignSelf: "stretch",
          whiteSpace: "nowrap",
          userSelect: "none",
          "&-unit": { display: "inline-block", width: s },
        },
        [`${r}-draggable-icon`]: { visibility: "hidden" },
        [`${r}-switcher, ${r}-checkbox`]: {
          marginInlineEnd: t.calc(t.calc(a).sub(t.controlInteractiveSize)).div(2).equal(),
        },
        [`${r}-switcher`]: Object.assign(Object.assign({}, Wm(e, t)), {
          position: "relative",
          flex: "none",
          alignSelf: "stretch",
          width: a,
          textAlign: "center",
          cursor: "pointer",
          userSelect: "none",
          transition: `all ${t.motionDurationSlow}`,
          "&-noop": { cursor: "unset" },
          "&:before": {
            pointerEvents: "none",
            content: '""',
            width: a,
            height: a,
            position: "absolute",
            left: { _skip_check_: !0, value: 0 },
            top: 0,
            borderRadius: t.borderRadius,
            transition: `all ${t.motionDurationSlow}`,
          },
          [`&:not(${r}-switcher-noop):hover:before`]: { backgroundColor: t.colorBgTextHover },
          [`&_close ${r}-switcher-icon svg`]: { transform: "rotate(-90deg)" },
          "&-loading-icon": { color: t.colorPrimary },
          "&-leaf-line": {
            position: "relative",
            zIndex: 1,
            display: "inline-block",
            width: "100%",
            height: "100%",
            "&:before": {
              position: "absolute",
              top: 0,
              insetInlineEnd: t.calc(a).div(2).equal(),
              bottom: t.calc(o).mul(-1).equal(),
              marginInlineStart: -1,
              borderInlineEnd: `1px solid ${t.colorBorder}`,
              content: '""',
            },
            "&:after": {
              position: "absolute",
              width: t.calc(t.calc(a).div(2).equal()).mul(0.8).equal(),
              height: t.calc(a).div(2).equal(),
              borderBottom: `1px solid ${t.colorBorder}`,
              content: '""',
            },
          },
        }),
        [`${r}-node-content-wrapper`]: Object.assign(
          Object.assign(
            {
              position: "relative",
              minHeight: a,
              paddingBlock: 0,
              paddingInline: t.paddingXS,
              background: "transparent",
              borderRadius: t.borderRadius,
              cursor: "pointer",
              transition: `all ${t.motionDurationMid}, border 0s, line-height 0s, box-shadow 0s`,
            },
            Gm(e, t),
          ),
          {
            "&:hover": { backgroundColor: c },
            [`&${r}-node-selected`]: { color: t.nodeSelectedColor, backgroundColor: l },
            [`${r}-iconEle`]: {
              display: "inline-block",
              width: a,
              height: a,
              textAlign: "center",
              verticalAlign: "top",
              "&:empty": { display: "none" },
            },
          },
        ),
        [`${r}-unselectable ${r}-node-content-wrapper:hover`]: { backgroundColor: "transparent" },
        [`${n}.drop-container > [draggable]`]: { boxShadow: `0 0 0 2px ${t.colorPrimary}` },
        "&-show-line": {
          [`${r}-indent-unit`]: {
            position: "relative",
            height: "100%",
            "&:before": {
              position: "absolute",
              top: 0,
              insetInlineEnd: t.calc(a).div(2).equal(),
              bottom: t.calc(o).mul(-1).equal(),
              borderInlineEnd: `1px solid ${t.colorBorder}`,
              content: '""',
            },
            "&-end:before": { display: "none" },
          },
          [`${r}-switcher`]: { background: "transparent", "&-line-icon": { verticalAlign: "-0.15em" } },
        },
        [`${n}-leaf-last ${r}-switcher-leaf-line:before`]: {
          top: "auto !important",
          bottom: "auto !important",
          height: `${z(t.calc(a).div(2).equal())} !important`,
        },
      }),
    };
  },
  Um = (e, t, r = !0) => {
    const n = `.${e}`,
      o = `${n}-treenode`,
      a = t.calc(t.paddingXS).div(2).equal(),
      s = zt(t, { treeCls: n, treeNodeCls: o, treeNodePadding: a });
    return [Vm(e, s), r && Fm(s)].filter(Boolean);
  },
  qm = (e) => {
    const { controlHeightSM: t, controlItemBgHover: r, controlItemBgActive: n } = e,
      o = t;
    return {
      titleHeight: o,
      indentSize: o,
      nodeHoverBg: r,
      nodeHoverColor: e.colorText,
      nodeSelectedBg: n,
      nodeSelectedColor: e.colorText,
    };
  },
  Xm = (e) => {
    const { colorTextLightSolid: t, colorPrimary: r } = e;
    return Object.assign(Object.assign({}, qm(e)), { directoryNodeSelectedColor: t, directoryNodeSelectedBg: r });
  },
  Qm = Jt("Tree", (e, { prefixCls: t }) => [{ [e.componentCls]: uc(`${t}-checkbox`, e) }, Um(t, e), ll(e)], Xm),
  vi = 4;
function Ym(e) {
  const { dropPosition: t, dropLevelOffset: r, prefixCls: n, indent: o, direction: a = "ltr" } = e,
    s = a === "ltr" ? "left" : "right",
    l = a === "ltr" ? "right" : "left",
    c = { [s]: -r * o + vi, [l]: 0 };
  switch (t) {
    case -1:
      c.top = -3;
      break;
    case 1:
      c.bottom = -3;
      break;
    default:
      ((c.bottom = -3), (c[s] = o + vi));
      break;
  }
  return oe.createElement("div", { style: c, className: `${n}-drop-indicator` });
}
var Jm = {
    icon: {
      tag: "svg",
      attrs: { viewBox: "0 0 1024 1024", focusable: "false" },
      children: [
        {
          tag: "path",
          attrs: {
            d: "M840.4 300H183.6c-19.7 0-30.7 20.8-18.5 35l328.4 380.8c9.4 10.9 27.5 10.9 37 0L858.9 335c12.2-14.2 1.2-35-18.5-35z",
          },
        },
      ],
    },
    name: "caret-down",
    theme: "filled",
  },
  Zm = function (t, r) {
    return i.createElement($t, Se({}, t, { ref: r, icon: Jm }));
  },
  ep = i.forwardRef(Zm),
  tp = {
    icon: {
      tag: "svg",
      attrs: { viewBox: "64 64 896 896", focusable: "false" },
      children: [
        {
          tag: "path",
          attrs: { d: "M328 544h368c4.4 0 8-3.6 8-8v-48c0-4.4-3.6-8-8-8H328c-4.4 0-8 3.6-8 8v48c0 4.4 3.6 8 8 8z" },
        },
        {
          tag: "path",
          attrs: {
            d: "M880 112H144c-17.7 0-32 14.3-32 32v736c0 17.7 14.3 32 32 32h736c17.7 0 32-14.3 32-32V144c0-17.7-14.3-32-32-32zm-40 728H184V184h656v656z",
          },
        },
      ],
    },
    name: "minus-square",
    theme: "outlined",
  },
  np = function (t, r) {
    return i.createElement($t, Se({}, t, { ref: r, icon: tp }));
  },
  rp = i.forwardRef(np),
  op = {
    icon: {
      tag: "svg",
      attrs: { viewBox: "64 64 896 896", focusable: "false" },
      children: [
        {
          tag: "path",
          attrs: {
            d: "M328 544h152v152c0 4.4 3.6 8 8 8h48c4.4 0 8-3.6 8-8V544h152c4.4 0 8-3.6 8-8v-48c0-4.4-3.6-8-8-8H544V328c0-4.4-3.6-8-8-8h-48c-4.4 0-8 3.6-8 8v152H328c-4.4 0-8 3.6-8 8v48c0 4.4 3.6 8 8 8z",
          },
        },
        {
          tag: "path",
          attrs: {
            d: "M880 112H144c-17.7 0-32 14.3-32 32v736c0 17.7 14.3 32 32 32h736c17.7 0 32-14.3 32-32V144c0-17.7-14.3-32-32-32zm-40 728H184V184h656v656z",
          },
        },
      ],
    },
    name: "plus-square",
    theme: "outlined",
  },
  ap = function (t, r) {
    return i.createElement($t, Se({}, t, { ref: r, icon: op }));
  },
  ip = i.forwardRef(ap);
const lp = (e) => {
    var t, r;
    const { prefixCls: n, switcherIcon: o, treeNodeProps: a, showLine: s, switcherLoadingIcon: l } = e,
      { isLeaf: c, expanded: d, loading: f } = a;
    if (f) return i.isValidElement(l) ? l : i.createElement(al, { className: `${n}-switcher-loading-icon` });
    let u;
    if ((s && typeof s == "object" && (u = s.showLeafIcon), c)) {
      if (!s) return null;
      if (typeof u != "boolean" && u) {
        const p = typeof u == "function" ? u(a) : u,
          b = `${n}-switcher-line-custom-icon`;
        return i.isValidElement(p)
          ? ln(p, { className: F((t = p.props) === null || t === void 0 ? void 0 : t.className, b) })
          : p;
      }
      return u
        ? i.createElement(Zl, { className: `${n}-switcher-line-icon` })
        : i.createElement("span", { className: `${n}-switcher-leaf-line` });
    }
    const g = `${n}-switcher-icon`,
      h = typeof o == "function" ? o(a) : o;
    return i.isValidElement(h)
      ? ln(h, { className: F((r = h.props) === null || r === void 0 ? void 0 : r.className, g) })
      : h !== void 0
        ? h
        : s
          ? d
            ? i.createElement(rp, { className: `${n}-switcher-line-icon` })
            : i.createElement(ip, { className: `${n}-switcher-line-icon` })
          : i.createElement(ep, { className: g });
  },
  es = oe.forwardRef((e, t) => {
    var r;
    const { getPrefixCls: n, direction: o, virtual: a, tree: s } = oe.useContext(At),
      {
        prefixCls: l,
        className: c,
        showIcon: d = !1,
        showLine: f,
        switcherIcon: u,
        switcherLoadingIcon: g,
        blockNode: h = !1,
        children: p,
        checkable: b = !1,
        selectable: v = !0,
        draggable: y,
        motion: w,
        style: E,
      } = e,
      $ = n("tree", l),
      N = n(),
      M = w ?? Object.assign(Object.assign({}, ol(N)), { motionAppear: !1 }),
      R = Object.assign(Object.assign({}, e), {
        checkable: b,
        selectable: v,
        showIcon: d,
        motion: M,
        blockNode: h,
        showLine: !!f,
        dropIndicatorRender: Ym,
      }),
      [O, S, C] = Qm($),
      [, x] = Kr(),
      k = x.paddingXS / 2 + (((r = x.Tree) === null || r === void 0 ? void 0 : r.titleHeight) || x.controlHeightSM),
      T = oe.useMemo(() => {
        if (!y) return !1;
        let D = {};
        switch (typeof y) {
          case "function":
            D.nodeDraggable = y;
            break;
          case "object":
            D = Object.assign({}, y);
            break;
        }
        return (D.icon !== !1 && (D.icon = D.icon || oe.createElement(Am, null)), D);
      }, [y]),
      I = (D) =>
        oe.createElement(lp, { prefixCls: $, switcherIcon: u, switcherLoadingIcon: g, treeNodeProps: D, showLine: f });
    return O(
      oe.createElement(
        da,
        Object.assign({ itemHeight: k, ref: t, virtual: a }, R, {
          style: Object.assign(Object.assign({}, s?.style), E),
          prefixCls: $,
          className: F(
            { [`${$}-icon-hide`]: !d, [`${$}-block-node`]: h, [`${$}-unselectable`]: !v, [`${$}-rtl`]: o === "rtl" },
            s?.className,
            c,
            S,
            C,
          ),
          direction: o,
          checkable: b && oe.createElement("span", { className: `${$}-checkbox-inner` }),
          selectable: v,
          switcherIcon: I,
          draggable: T,
        }),
        p,
      ),
    );
  }),
  bi = 0,
  so = 1,
  yi = 2;
function ua(e, t, r) {
  const { key: n, children: o } = r;
  function a(s) {
    const l = s[n],
      c = s[o];
    t(l, s) !== !1 && ua(c || [], t, r);
  }
  e.forEach(a);
}
function sp({ treeData: e, expandedKeys: t, startKey: r, endKey: n, fieldNames: o }) {
  const a = [];
  let s = bi;
  if (r && r === n) return [r];
  if (!r || !n) return [];
  function l(c) {
    return c === r || c === n;
  }
  return (
    ua(
      e,
      (c) => {
        if (s === yi) return !1;
        if (l(c)) {
          if ((a.push(c), s === bi)) s = so;
          else if (s === so) return ((s = yi), !1);
        } else s === so && a.push(c);
        return t.includes(c);
      },
      Dn(o),
    ),
    a
  );
}
function co(e, t, r) {
  const n = Le(t),
    o = [];
  return (
    ua(
      e,
      (a, s) => {
        const l = n.indexOf(a);
        return (l !== -1 && (o.push(s), n.splice(l, 1)), !!n.length);
      },
      Dn(r),
    ),
    o
  );
}
var xi = function (e, t) {
  var r = {};
  for (var n in e) Object.prototype.hasOwnProperty.call(e, n) && t.indexOf(n) < 0 && (r[n] = e[n]);
  if (e != null && typeof Object.getOwnPropertySymbols == "function")
    for (var o = 0, n = Object.getOwnPropertySymbols(e); o < n.length; o++)
      t.indexOf(n[o]) < 0 && Object.prototype.propertyIsEnumerable.call(e, n[o]) && (r[n[o]] = e[n[o]]);
  return r;
};
function cp(e) {
  const { isLeaf: t, expanded: r } = e;
  return t ? i.createElement(Zl, null) : r ? i.createElement(Dm, null) : i.createElement(Lm, null);
}
function Si({ treeData: e, children: t }) {
  return e || wl(t);
}
const dp = (e, t) => {
    var { defaultExpandAll: r, defaultExpandParent: n, defaultExpandedKeys: o } = e,
      a = xi(e, ["defaultExpandAll", "defaultExpandParent", "defaultExpandedKeys"]);
    const s = i.useRef(null),
      l = i.useRef(null),
      c = () => {
        const { keyEntities: O } = Jo(Si(a));
        let S;
        return (
          r ? (S = Object.keys(O)) : n ? (S = ko(a.expandedKeys || o || [], O)) : (S = a.expandedKeys || o || []),
          S
        );
      },
      [d, f] = i.useState(a.selectedKeys || a.defaultSelectedKeys || []),
      [u, g] = i.useState(() => c());
    (i.useEffect(() => {
      "selectedKeys" in a && f(a.selectedKeys);
    }, [a.selectedKeys]),
      i.useEffect(() => {
        "expandedKeys" in a && g(a.expandedKeys);
      }, [a.expandedKeys]));
    const h = (O, S) => {
        var C;
        return ("expandedKeys" in a || g(O), (C = a.onExpand) === null || C === void 0 ? void 0 : C.call(a, O, S));
      },
      p = (O, S) => {
        var C;
        const { multiple: x, fieldNames: k } = a,
          { node: T, nativeEvent: I } = S,
          { key: D = "" } = T,
          j = Si(a),
          P = Object.assign(Object.assign({}, S), { selected: !0 }),
          _ = I?.ctrlKey || I?.metaKey,
          B = I?.shiftKey;
        let G;
        (x && _
          ? ((G = O), (s.current = D), (l.current = G), (P.selectedNodes = co(j, G, k)))
          : x && B
            ? ((G = Array.from(
                new Set(
                  [].concat(
                    Le(l.current || []),
                    Le(sp({ treeData: j, expandedKeys: u, startKey: D, endKey: s.current, fieldNames: k })),
                  ),
                ),
              )),
              (P.selectedNodes = co(j, G, k)))
            : ((G = [D]), (s.current = D), (l.current = G), (P.selectedNodes = co(j, G, k))),
          (C = a.onSelect) === null || C === void 0 || C.call(a, G, P),
          "selectedKeys" in a || f(G));
      },
      { getPrefixCls: b, direction: v } = i.useContext(At),
      { prefixCls: y, className: w, showIcon: E = !0, expandAction: $ = "click" } = a,
      N = xi(a, ["prefixCls", "className", "showIcon", "expandAction"]),
      M = b("tree", y),
      R = F(`${M}-directory`, { [`${M}-directory-rtl`]: v === "rtl" }, w);
    return i.createElement(
      es,
      Object.assign({ icon: cp, ref: t, blockNode: !0 }, N, {
        showIcon: E,
        expandAction: $,
        prefixCls: M,
        className: R,
        expandedKeys: u,
        selectedKeys: d,
        onSelect: p,
        onExpand: h,
      }),
    );
  },
  up = i.forwardRef(dp),
  fa = es;
fa.DirectoryTree = up;
fa.TreeNode = cr;
const Ci = (e) => {
    const { value: t, filterSearch: r, tablePrefixCls: n, locale: o, onChange: a } = e;
    return r
      ? i.createElement(
          "div",
          { className: `${n}-filter-dropdown-search` },
          i.createElement(Nc, {
            prefix: i.createElement(Zs, null),
            placeholder: o.filterSearchPlaceholder,
            onChange: a,
            value: t,
            htmlSize: 1,
            className: `${n}-filter-dropdown-search-input`,
          }),
        )
      : null;
  },
  fp = (e) => {
    const { keyCode: t } = e;
    t === lt.ENTER && e.stopPropagation();
  },
  mp = i.forwardRef((e, t) =>
    i.createElement(
      "div",
      { className: e.className, onClick: (r) => r.stopPropagation(), onKeyDown: fp, ref: t },
      e.children,
    ),
  );
function Mn(e) {
  let t = [];
  return (
    (e || []).forEach(({ value: r, children: n }) => {
      (t.push(r), n && (t = [].concat(Le(t), Le(Mn(n)))));
    }),
    t
  );
}
function pp(e) {
  return e.some(({ children: t }) => t);
}
function ts(e, t) {
  return typeof t == "string" || typeof t == "number"
    ? t?.toString().toLowerCase().includes(e.trim().toLowerCase())
    : !1;
}
function ns({ filters: e, prefixCls: t, filteredKeys: r, filterMultiple: n, searchValue: o, filterSearch: a }) {
  return e.map((s, l) => {
    const c = String(s.value);
    if (s.children)
      return {
        key: c || l,
        label: s.text,
        popupClassName: `${t}-dropdown-submenu`,
        children: ns({
          filters: s.children,
          prefixCls: t,
          filteredKeys: r,
          filterMultiple: n,
          searchValue: o,
          filterSearch: a,
        }),
      };
    const d = n ? kr : Pt,
      f = {
        key: s.value !== void 0 ? c : l,
        label: i.createElement(
          i.Fragment,
          null,
          i.createElement(d, { checked: r.includes(c) }),
          i.createElement("span", null, s.text),
        ),
      };
    return o.trim() ? (typeof a == "function" ? (a(o, s) ? f : null) : ts(o, s.text) ? f : null) : f;
  });
}
function uo(e) {
  return e || [];
}
const gp = (e) => {
    var t, r, n, o;
    const {
        tablePrefixCls: a,
        prefixCls: s,
        column: l,
        dropdownPrefixCls: c,
        columnKey: d,
        filterOnClose: f,
        filterMultiple: u,
        filterMode: g = "menu",
        filterSearch: h = !1,
        filterState: p,
        triggerFilter: b,
        locale: v,
        children: y,
        getPopupContainer: w,
        rootClassName: E,
      } = e,
      {
        filterResetToDefaultFilteredValue: $,
        defaultFilteredValue: N,
        filterDropdownProps: M = {},
        filterDropdownOpen: R,
        filterDropdownVisible: O,
        onFilterDropdownVisibleChange: S,
        onFilterDropdownOpenChange: C,
      } = l,
      [x, k] = i.useState(!1),
      T = !!(p && ((!((t = p.filteredKeys) === null || t === void 0) && t.length) || p.forceFiltered)),
      I = (X) => {
        var te;
        (k(X), (te = M.onOpenChange) === null || te === void 0 || te.call(M, X), C?.(X), S?.(X));
      },
      D =
        (o = (n = (r = M.open) !== null && r !== void 0 ? r : R) !== null && n !== void 0 ? n : O) !== null &&
        o !== void 0
          ? o
          : x,
      j = p?.filteredKeys,
      [P, _] = xm(uo(j)),
      B = ({ selectedKeys: X }) => {
        _(X);
      },
      G = (X, { node: te, checked: re }) => {
        B(u ? { selectedKeys: X } : { selectedKeys: re && te.key ? [te.key] : [] });
      };
    i.useEffect(() => {
      x && B({ selectedKeys: uo(j) });
    }, [j]);
    const [L, W] = i.useState([]),
      A = (X) => {
        W(X);
      },
      [J, ue] = i.useState(""),
      se = (X) => {
        const { value: te } = X.target;
        ue(te);
      };
    i.useEffect(() => {
      x || ue("");
    }, [x]);
    const le = (X) => {
        const te = X?.length ? X : null;
        if ((te === null && (!p || !p.filteredKeys)) || rr(te, p?.filteredKeys, !0)) return null;
        b({ column: l, key: d, filteredKeys: te });
      },
      U = () => {
        (I(!1), le(P()));
      },
      ee = ({ confirm: X, closeDropdown: te } = { confirm: !1, closeDropdown: !1 }) => {
        (X && le([]), te && I(!1), ue(""), _($ ? (N || []).map((re) => String(re)) : []));
      },
      de = ({ closeDropdown: X } = { closeDropdown: !0 }) => {
        (X && I(!1), le(P()));
      },
      me = (X, te) => {
        te.source === "trigger" && (X && j !== void 0 && _(uo(j)), I(X), !X && !l.filterDropdown && f && U());
      },
      Z = F({ [`${c}-menu-without-submenu`]: !pp(l.filters || []) }),
      H = (X) => {
        if (X.target.checked) {
          const te = Mn(l?.filters).map((re) => String(re));
          _(te);
        } else _([]);
      },
      V = ({ filters: X }) =>
        (X || []).map((te, re) => {
          const ve = String(te.value),
            he = { title: te.text, key: te.value !== void 0 ? ve : String(re) };
          return (te.children && (he.children = V({ filters: te.children })), he);
        }),
      Q = (X) => {
        var te;
        return Object.assign(Object.assign({}, X), {
          text: X.title,
          value: X.key,
          children: ((te = X.children) === null || te === void 0 ? void 0 : te.map((re) => Q(re))) || [],
        });
      };
    let q;
    const { direction: ne, renderEmpty: ge } = i.useContext(At);
    if (typeof l.filterDropdown == "function")
      q = l.filterDropdown({
        prefixCls: `${c}-custom`,
        setSelectedKeys: (X) => B({ selectedKeys: X }),
        selectedKeys: P(),
        confirm: de,
        clearFilters: ee,
        filters: l.filters,
        visible: D,
        close: () => {
          I(!1);
        },
      });
    else if (l.filterDropdown) q = l.filterDropdown;
    else {
      const X = P() || [],
        te = () => {
          var ve, he;
          const Ie =
            (ve = ge?.("Table.filter")) !== null && ve !== void 0
              ? ve
              : i.createElement(Ra, {
                  image: Ra.PRESENTED_IMAGE_SIMPLE,
                  description: v.filterEmptyText,
                  styles: { image: { height: 24 } },
                  style: { margin: 0, padding: "16px 0" },
                });
          if ((l.filters || []).length === 0) return Ie;
          if (g === "tree")
            return i.createElement(
              i.Fragment,
              null,
              i.createElement(Ci, { filterSearch: h, value: J, onChange: se, tablePrefixCls: a, locale: v }),
              i.createElement(
                "div",
                { className: `${a}-filter-dropdown-tree` },
                u
                  ? i.createElement(
                      kr,
                      {
                        checked: X.length === Mn(l.filters).length,
                        indeterminate: X.length > 0 && X.length < Mn(l.filters).length,
                        className: `${a}-filter-dropdown-checkall`,
                        onChange: H,
                      },
                      (he = v?.filterCheckall) !== null && he !== void 0 ? he : v?.filterCheckAll,
                    )
                  : null,
                i.createElement(fa, {
                  checkable: !0,
                  selectable: !1,
                  blockNode: !0,
                  multiple: u,
                  checkStrictly: !u,
                  className: `${c}-menu`,
                  onCheck: G,
                  checkedKeys: X,
                  selectedKeys: X,
                  showIcon: !1,
                  treeData: V({ filters: l.filters }),
                  autoExpandParent: !0,
                  defaultExpandAll: !0,
                  filterTreeNode: J.trim() ? (Ae) => (typeof h == "function" ? h(J, Q(Ae)) : ts(J, Ae.title)) : void 0,
                }),
              ),
            );
          const He = ns({
              filters: l.filters || [],
              filterSearch: h,
              prefixCls: s,
              filteredKeys: P(),
              filterMultiple: u,
              searchValue: J,
            }),
            We = He.every((Ae) => Ae === null);
          return i.createElement(
            i.Fragment,
            null,
            i.createElement(Ci, { filterSearch: h, value: J, onChange: se, tablePrefixCls: a, locale: v }),
            We
              ? Ie
              : i.createElement(Kn, {
                  selectable: !0,
                  multiple: u,
                  prefixCls: `${c}-menu`,
                  className: Z,
                  onSelect: B,
                  onDeselect: B,
                  selectedKeys: X,
                  getPopupContainer: w,
                  openKeys: L,
                  onOpenChange: A,
                  items: He,
                }),
          );
        },
        re = () =>
          $
            ? rr(
                (N || []).map((ve) => String(ve)),
                X,
                !0,
              )
            : X.length === 0;
      q = i.createElement(
        i.Fragment,
        null,
        te(),
        i.createElement(
          "div",
          { className: `${s}-dropdown-btns` },
          i.createElement(Pn, { type: "link", size: "small", disabled: re(), onClick: () => ee() }, v.filterReset),
          i.createElement(Pn, { type: "primary", size: "small", onClick: U }, v.filterConfirm),
        ),
      );
    }
    (l.filterDropdown && (q = i.createElement(xl, { selectable: void 0 }, q)),
      (q = i.createElement(mp, { className: `${s}-dropdown` }, q)));
    const Oe = Qi(
      {
        trigger: ["click"],
        placement: ne === "rtl" ? "bottomLeft" : "bottomRight",
        children: (() => {
          let X;
          return (
            typeof l.filterIcon == "function"
              ? (X = l.filterIcon(T))
              : l.filterIcon
                ? (X = l.filterIcon)
                : (X = i.createElement(ym, null)),
            i.createElement(
              "span",
              {
                role: "button",
                tabIndex: -1,
                className: F(`${s}-trigger`, { active: T }),
                onClick: (te) => {
                  te.stopPropagation();
                },
              },
              X,
            )
          );
        })(),
        getPopupContainer: w,
      },
      Object.assign(Object.assign({}, M), {
        rootClassName: F(E, M.rootClassName),
        open: D,
        onOpenChange: me,
        popupRender: () => (typeof M?.dropdownRender == "function" ? M.dropdownRender(q) : q),
      }),
    );
    return i.createElement(
      "div",
      { className: `${s}-column` },
      i.createElement("span", { className: `${a}-column-title` }, y),
      i.createElement(ta, Object.assign({}, Oe)),
    );
  },
  Mo = (e, t, r) => {
    let n = [];
    return (
      (e || []).forEach((o, a) => {
        var s;
        const l = Hn(a, r),
          c = o.filterDropdown !== void 0;
        if (o.filters || c || "onFilter" in o)
          if ("filteredValue" in o) {
            let d = o.filteredValue;
            (c || (d = (s = d?.map(String)) !== null && s !== void 0 ? s : d),
              n.push({ column: o, key: cn(o, l), filteredKeys: d, forceFiltered: o.filtered }));
          } else
            n.push({
              column: o,
              key: cn(o, l),
              filteredKeys: t && o.defaultFilteredValue ? o.defaultFilteredValue : void 0,
              forceFiltered: o.filtered,
            });
        "children" in o && (n = [].concat(Le(n), Le(Mo(o.children, t, l))));
      }),
      n
    );
  };
function rs(e, t, r, n, o, a, s, l, c) {
  return r.map((d, f) => {
    const u = Hn(f, l),
      { filterOnClose: g = !0, filterMultiple: h = !0, filterMode: p, filterSearch: b } = d;
    let v = d;
    if (v.filters || v.filterDropdown) {
      const y = cn(v, u),
        w = n.find(({ key: E }) => y === E);
      v = Object.assign(Object.assign({}, v), {
        title: (E) =>
          i.createElement(
            gp,
            {
              tablePrefixCls: e,
              prefixCls: `${e}-filter`,
              dropdownPrefixCls: t,
              column: v,
              columnKey: y,
              filterState: w,
              filterOnClose: g,
              filterMultiple: h,
              filterMode: p,
              filterSearch: b,
              triggerFilter: a,
              locale: o,
              getPopupContainer: s,
              rootClassName: c,
            },
            Ur(d.title, E),
          ),
      });
    }
    return (
      "children" in v &&
        (v = Object.assign(Object.assign({}, v), { children: rs(e, t, v.children, n, o, a, s, u, c) })),
      v
    );
  });
}
const wi = (e) => {
    const t = {};
    return (
      e.forEach(({ key: r, filteredKeys: n, column: o }) => {
        const a = r,
          { filters: s, filterDropdown: l } = o;
        if (l) t[a] = n || null;
        else if (Array.isArray(n)) {
          const c = Mn(s);
          t[a] = c.filter((d) => n.includes(String(d)));
        } else t[a] = null;
      }),
      t
    );
  },
  Po = (e, t, r) =>
    t.reduce((o, a) => {
      const {
        column: { onFilter: s, filters: l },
        filteredKeys: c,
      } = a;
      return s && c && c.length
        ? o
            .map((d) => Object.assign({}, d))
            .filter((d) =>
              c.some((f) => {
                const u = Mn(l),
                  g = u.findIndex((p) => String(p) === String(f)),
                  h = g !== -1 ? u[g] : f;
                return (d[r] && (d[r] = Po(d[r], t, r)), s(h, d));
              }),
            )
        : o;
    }, e),
  os = (e) => e.flatMap((t) => ("children" in t ? [t].concat(Le(os(t.children || []))) : [t])),
  hp = (e) => {
    const {
      prefixCls: t,
      dropdownPrefixCls: r,
      mergedColumns: n,
      onFilterChange: o,
      getPopupContainer: a,
      locale: s,
      rootClassName: l,
    } = e;
    Lr();
    const c = i.useMemo(() => os(n || []), [n]),
      [d, f] = i.useState(() => Mo(c, !0)),
      u = i.useMemo(() => {
        const b = Mo(c, !1);
        if (b.length === 0) return b;
        let v = !0;
        if (
          (b.forEach(({ filteredKeys: y }) => {
            y !== void 0 && (v = !1);
          }),
          v)
        ) {
          const y = (c || []).map((w, E) => cn(w, Hn(E)));
          return d
            .filter(({ key: w }) => y.includes(w))
            .map((w) => {
              const E = c[y.findIndex(($) => $ === w.key)];
              return Object.assign(Object.assign({}, w), {
                column: Object.assign(Object.assign({}, w.column), E),
                forceFiltered: E.filtered,
              });
            });
        }
        return b;
      }, [c, d]),
      g = i.useMemo(() => wi(u), [u]),
      h = (b) => {
        const v = u.filter(({ key: y }) => y !== b.key);
        (v.push(b), f(v), o(wi(v), v));
      };
    return [(b) => rs(t, r, b, u, s, h, a, void 0, l), u, g];
  },
  vp = (e, t, r) => {
    const n = i.useRef({});
    function o(a) {
      var s;
      if (!n.current || n.current.data !== e || n.current.childrenColumnName !== t || n.current.getRowKey !== r) {
        let c = function (d) {
          d.forEach((f, u) => {
            const g = r(f, u);
            (l.set(g, f), f && typeof f == "object" && t in f && c(f[t] || []));
          });
        };
        const l = new Map();
        (c(e), (n.current = { data: e, childrenColumnName: t, kvMap: l, getRowKey: r }));
      }
      return (s = n.current.kvMap) === null || s === void 0 ? void 0 : s.get(a);
    }
    return [o];
  };
var bp = function (e, t) {
  var r = {};
  for (var n in e) Object.prototype.hasOwnProperty.call(e, n) && t.indexOf(n) < 0 && (r[n] = e[n]);
  if (e != null && typeof Object.getOwnPropertySymbols == "function")
    for (var o = 0, n = Object.getOwnPropertySymbols(e); o < n.length; o++)
      t.indexOf(n[o]) < 0 && Object.prototype.propertyIsEnumerable.call(e, n[o]) && (r[n[o]] = e[n[o]]);
  return r;
};
const as = 10;
function yp(e, t) {
  const r = { current: e.current, pageSize: e.pageSize };
  return (
    Object.keys(t && typeof t == "object" ? t : {}).forEach((o) => {
      const a = e[o];
      typeof a != "function" && (r[o] = a);
    }),
    r
  );
}
function xp(e, t, r) {
  const n = r && typeof r == "object" ? r : {},
    { total: o = 0 } = n,
    a = bp(n, ["total"]),
    [s, l] = i.useState(() => ({
      current: "defaultCurrent" in a ? a.defaultCurrent : 1,
      pageSize: "defaultPageSize" in a ? a.defaultPageSize : as,
    })),
    c = Qi(s, a, { total: o > 0 ? o : e }),
    d = Math.ceil((o || e) / c.pageSize);
  c.current > d && (c.current = d || 1);
  const f = (g, h) => {
      l({ current: g ?? 1, pageSize: h || c.pageSize });
    },
    u = (g, h) => {
      var p;
      (r && ((p = r.onChange) === null || p === void 0 || p.call(r, g, h)), f(g, h), t(g, h || c?.pageSize));
    };
  return r === !1 ? [{}, () => {}] : [Object.assign(Object.assign({}, c), { onChange: u }), f];
}
var Sp = {
    icon: {
      tag: "svg",
      attrs: { viewBox: "0 0 1024 1024", focusable: "false" },
      children: [
        {
          tag: "path",
          attrs: {
            d: "M840.4 300H183.6c-19.7 0-30.7 20.8-18.5 35l328.4 380.8c9.4 10.9 27.5 10.9 37 0L858.9 335c12.2-14.2 1.2-35-18.5-35z",
          },
        },
      ],
    },
    name: "caret-down",
    theme: "outlined",
  },
  Cp = function (t, r) {
    return i.createElement($t, Se({}, t, { ref: r, icon: Sp }));
  },
  wp = i.forwardRef(Cp),
  $p = {
    icon: {
      tag: "svg",
      attrs: { viewBox: "0 0 1024 1024", focusable: "false" },
      children: [
        {
          tag: "path",
          attrs: {
            d: "M858.9 689L530.5 308.2c-9.4-10.9-27.5-10.9-37 0L165.1 689c-12.2 14.2-1.2 35 18.5 35h656.8c19.7 0 30.7-20.8 18.5-35z",
          },
        },
      ],
    },
    name: "caret-up",
    theme: "outlined",
  },
  Np = function (t, r) {
    return i.createElement($t, Se({}, t, { ref: r, icon: $p }));
  },
  Ep = i.forwardRef(Np);
const wr = "ascend",
  fo = "descend",
  Pr = (e) => (typeof e.sorter == "object" && typeof e.sorter.multiple == "number" ? e.sorter.multiple : !1),
  $i = (e) => (typeof e == "function" ? e : e && typeof e == "object" && e.compare ? e.compare : !1),
  Ip = (e, t) => (t ? e[e.indexOf(t) + 1] : e[0]),
  Do = (e, t, r) => {
    let n = [];
    const o = (a, s) => {
      n.push({ column: a, key: cn(a, s), multiplePriority: Pr(a), sortOrder: a.sortOrder });
    };
    return (
      (e || []).forEach((a, s) => {
        const l = Hn(s, r);
        a.children
          ? ("sortOrder" in a && o(a, l), (n = [].concat(Le(n), Le(Do(a.children, t, l)))))
          : a.sorter &&
            ("sortOrder" in a
              ? o(a, l)
              : t &&
                a.defaultSortOrder &&
                n.push({ column: a, key: cn(a, l), multiplePriority: Pr(a), sortOrder: a.defaultSortOrder }));
      }),
      n
    );
  },
  is = (e, t, r, n, o, a, s, l) =>
    (t || []).map((d, f) => {
      const u = Hn(f, l);
      let g = d;
      if (g.sorter) {
        const h = g.sortDirections || o,
          p = g.showSorterTooltip === void 0 ? s : g.showSorterTooltip,
          b = cn(g, u),
          v = r.find(({ key: S }) => S === b),
          y = v ? v.sortOrder : null,
          w = Ip(h, y);
        let E;
        if (d.sortIcon) E = d.sortIcon({ sortOrder: y });
        else {
          const S =
              h.includes(wr) && i.createElement(Ep, { className: F(`${e}-column-sorter-up`, { active: y === wr }) }),
            C =
              h.includes(fo) && i.createElement(wp, { className: F(`${e}-column-sorter-down`, { active: y === fo }) });
          E = i.createElement(
            "span",
            { className: F(`${e}-column-sorter`, { [`${e}-column-sorter-full`]: !!(S && C) }) },
            i.createElement("span", { className: `${e}-column-sorter-inner`, "aria-hidden": "true" }, S, C),
          );
        }
        const { cancelSort: $, triggerAsc: N, triggerDesc: M } = a || {};
        let R = $;
        w === fo ? (R = M) : w === wr && (R = N);
        const O = typeof p == "object" ? Object.assign({ title: R }, p) : { title: R };
        g = Object.assign(Object.assign({}, g), {
          className: F(g.className, { [`${e}-column-sort`]: y }),
          title: (S) => {
            const C = `${e}-column-sorters`,
              x = i.createElement("span", { className: `${e}-column-title` }, Ur(d.title, S)),
              k = i.createElement("div", { className: C }, x, E);
            return p
              ? typeof p != "boolean" && p?.target === "sorter-icon"
                ? i.createElement(
                    "div",
                    { className: `${C} ${e}-column-sorters-tooltip-target-sorter` },
                    x,
                    i.createElement(Sn, Object.assign({}, O), E),
                  )
                : i.createElement(Sn, Object.assign({}, O), k)
              : k;
          },
          onHeaderCell: (S) => {
            var C;
            const x = ((C = d.onHeaderCell) === null || C === void 0 ? void 0 : C.call(d, S)) || {},
              k = x.onClick,
              T = x.onKeyDown;
            ((x.onClick = (j) => {
              (n({ column: d, key: b, sortOrder: w, multiplePriority: Pr(d) }), k?.(j));
            }),
              (x.onKeyDown = (j) => {
                j.keyCode === lt.ENTER && (n({ column: d, key: b, sortOrder: w, multiplePriority: Pr(d) }), T?.(j));
              }));
            const I = hm(d.title, {}),
              D = I?.toString();
            return (
              y && (x["aria-sort"] = y === "ascend" ? "ascending" : "descending"),
              (x["aria-label"] = D || ""),
              (x.className = F(x.className, `${e}-column-has-sorters`)),
              (x.tabIndex = 0),
              d.ellipsis && (x.title = (I ?? "").toString()),
              x
            );
          },
        });
      }
      return (
        "children" in g && (g = Object.assign(Object.assign({}, g), { children: is(e, g.children, r, n, o, a, s, u) })),
        g
      );
    }),
  Ni = (e) => {
    const { column: t, sortOrder: r } = e;
    return { column: t, order: r, field: t.dataIndex, columnKey: t.key };
  },
  Ei = (e) => {
    const t = e.filter(({ sortOrder: r }) => r).map(Ni);
    if (t.length === 0 && e.length) {
      const r = e.length - 1;
      return Object.assign(Object.assign({}, Ni(e[r])), {
        column: void 0,
        order: void 0,
        field: void 0,
        columnKey: void 0,
      });
    }
    return t.length <= 1 ? t[0] || {} : t;
  },
  Bo = (e, t, r) => {
    const n = t.slice().sort((s, l) => l.multiplePriority - s.multiplePriority),
      o = e.slice(),
      a = n.filter(({ column: { sorter: s }, sortOrder: l }) => $i(s) && l);
    return a.length
      ? o
          .sort((s, l) => {
            for (let c = 0; c < a.length; c += 1) {
              const d = a[c],
                {
                  column: { sorter: f },
                  sortOrder: u,
                } = d,
                g = $i(f);
              if (g && u) {
                const h = g(s, l, u);
                if (h !== 0) return u === wr ? h : -h;
              }
            }
            return 0;
          })
          .map((s) => {
            const l = s[r];
            return l ? Object.assign(Object.assign({}, s), { [r]: Bo(l, t, r) }) : s;
          })
      : o;
  },
  kp = (e) => {
    const {
        prefixCls: t,
        mergedColumns: r,
        sortDirections: n,
        tableLocale: o,
        showSorterTooltip: a,
        onSorterChange: s,
      } = e,
      [l, c] = i.useState(() => Do(r, !0)),
      d = (b, v) => {
        const y = [];
        return (
          b.forEach((w, E) => {
            const $ = Hn(E, v);
            if ((y.push(cn(w, $)), Array.isArray(w.children))) {
              const N = d(w.children, $);
              y.push.apply(y, Le(N));
            }
          }),
          y
        );
      },
      f = i.useMemo(() => {
        let b = !0;
        const v = Do(r, !1);
        if (!v.length) {
          const $ = d(r);
          return l.filter(({ key: N }) => $.includes(N));
        }
        const y = [];
        function w($) {
          b ? y.push($) : y.push(Object.assign(Object.assign({}, $), { sortOrder: null }));
        }
        let E = null;
        return (
          v.forEach(($) => {
            E === null
              ? (w($), $.sortOrder && ($.multiplePriority === !1 ? (b = !1) : (E = !0)))
              : ((E && $.multiplePriority !== !1) || (b = !1), w($));
          }),
          y
        );
      }, [r, l]),
      u = i.useMemo(() => {
        var b, v;
        const y = f.map(({ column: w, sortOrder: E }) => ({ column: w, order: E }));
        return {
          sortColumns: y,
          sortColumn: (b = y[0]) === null || b === void 0 ? void 0 : b.column,
          sortOrder: (v = y[0]) === null || v === void 0 ? void 0 : v.order,
        };
      }, [f]),
      g = (b) => {
        let v;
        (b.multiplePriority === !1 || !f.length || f[0].multiplePriority === !1
          ? (v = [b])
          : (v = [].concat(Le(f.filter(({ key: y }) => y !== b.key)), [b])),
          c(v),
          s(Ei(v), v));
      };
    return [(b) => is(t, b, f, g, n, o, a), f, u, () => Ei(f)];
  },
  ls = (e, t) =>
    e.map((n) => {
      const o = Object.assign({}, n);
      return ((o.title = Ur(n.title, t)), "children" in o && (o.children = ls(o.children, t)), o);
    }),
  Rp = (e) => [i.useCallback((r) => ls(r, e), [e])],
  jp = Ul((e, t) => {
    const { _renderTimes: r } = e,
      { _renderTimes: n } = t;
    return r !== n;
  }),
  Op = Xl((e, t) => {
    const { _renderTimes: r } = e,
      { _renderTimes: n } = t;
    return r !== n;
  }),
  Tp = (e) => {
    const {
        componentCls: t,
        lineWidth: r,
        lineType: n,
        tableBorderColor: o,
        tableHeaderBg: a,
        tablePaddingVertical: s,
        tablePaddingHorizontal: l,
        calc: c,
      } = e,
      d = `${z(r)} ${n} ${o}`,
      f = (u, g, h) => ({
        [`&${t}-${u}`]: {
          [`> ${t}-container`]: {
            [`> ${t}-content, > ${t}-body`]: {
              "\n            > table > tbody > tr > th,\n            > table > tbody > tr > td\n          ": {
                [`> ${t}-expanded-row-fixed`]: {
                  margin: `${z(c(g).mul(-1).equal())}
              ${z(c(c(h).add(r)).mul(-1).equal())}`,
                },
              },
            },
          },
        },
      });
    return {
      [`${t}-wrapper`]: {
        [`${t}${t}-bordered`]: Object.assign(
          Object.assign(
            Object.assign(
              {
                [`> ${t}-title`]: { border: d, borderBottom: 0 },
                [`> ${t}-container`]: {
                  borderInlineStart: d,
                  borderTop: d,
                  [`
            > ${t}-content,
            > ${t}-header,
            > ${t}-body,
            > ${t}-summary
          `]: {
                    "> table": {
                      "\n                > thead > tr > th,\n                > thead > tr > td,\n                > tbody > tr > th,\n                > tbody > tr > td,\n                > tfoot > tr > th,\n                > tfoot > tr > td\n              ":
                        { borderInlineEnd: d },
                      "> thead": {
                        "> tr:not(:last-child) > th": { borderBottom: d },
                        "> tr > th::before": { backgroundColor: "transparent !important" },
                      },
                      "\n                > thead > tr,\n                > tbody > tr,\n                > tfoot > tr\n              ":
                        { [`> ${t}-cell-fix-right-first::after`]: { borderInlineEnd: d } },
                      "\n                > tbody > tr > th,\n                > tbody > tr > td\n              ": {
                        [`> ${t}-expanded-row-fixed`]: {
                          margin: `${z(c(s).mul(-1).equal())} ${z(c(c(l).add(r)).mul(-1).equal())}`,
                          "&::after": {
                            position: "absolute",
                            top: 0,
                            insetInlineEnd: r,
                            bottom: 0,
                            borderInlineEnd: d,
                            content: '""',
                          },
                        },
                      },
                    },
                  },
                },
                [`&${t}-scroll-horizontal`]: {
                  [`> ${t}-container > ${t}-body`]: {
                    "> table > tbody": {
                      [`
                > tr${t}-expanded-row,
                > tr${t}-placeholder
              `]: { "> th, > td": { borderInlineEnd: 0 } },
                    },
                  },
                },
              },
              f("middle", e.tablePaddingVerticalMiddle, e.tablePaddingHorizontalMiddle),
            ),
            f("small", e.tablePaddingVerticalSmall, e.tablePaddingHorizontalSmall),
          ),
          { [`> ${t}-footer`]: { border: d, borderTop: 0 } },
        ),
        [`${t}-cell`]: {
          [`${t}-container:first-child`]: { borderTop: 0 },
          "&-scrollbar:not([rowspan])": { boxShadow: `0 ${z(r)} 0 ${z(r)} ${a}` },
        },
        [`${t}-bordered ${t}-cell-scrollbar`]: { borderInlineEnd: d },
      },
    };
  },
  Mp = (e) => {
    const { componentCls: t } = e;
    return {
      [`${t}-wrapper`]: {
        [`${t}-cell-ellipsis`]: Object.assign(Object.assign({}, Gi), {
          wordBreak: "keep-all",
          [`
          &${t}-cell-fix-left-last,
          &${t}-cell-fix-right-first
        `]: {
            overflow: "visible",
            [`${t}-cell-content`]: { display: "block", overflow: "hidden", textOverflow: "ellipsis" },
          },
          [`${t}-column-title`]: { overflow: "hidden", textOverflow: "ellipsis", wordBreak: "keep-all" },
        }),
      },
    };
  },
  Pp = (e) => {
    const { componentCls: t } = e;
    return {
      [`${t}-wrapper`]: {
        [`${t}-tbody > tr${t}-placeholder`]: {
          textAlign: "center",
          color: e.colorTextDisabled,
          "\n          &:hover > th,\n          &:hover > td,\n        ": { background: e.colorBgContainer },
        },
      },
    };
  },
  Dp = (e) => {
    const {
        componentCls: t,
        antCls: r,
        motionDurationSlow: n,
        lineWidth: o,
        paddingXS: a,
        lineType: s,
        tableBorderColor: l,
        tableExpandIconBg: c,
        tableExpandColumnWidth: d,
        borderRadius: f,
        tablePaddingVertical: u,
        tablePaddingHorizontal: g,
        tableExpandedRowBg: h,
        paddingXXS: p,
        expandIconMarginTop: b,
        expandIconSize: v,
        expandIconHalfInner: y,
        expandIconScale: w,
        calc: E,
      } = e,
      $ = `${z(o)} ${s} ${l}`,
      N = E(p).sub(o).equal();
    return {
      [`${t}-wrapper`]: {
        [`${t}-expand-icon-col`]: { width: d },
        [`${t}-row-expand-icon-cell`]: {
          textAlign: "center",
          [`${t}-row-expand-icon`]: { display: "inline-flex", float: "none", verticalAlign: "sub" },
        },
        [`${t}-row-indent`]: { height: 1, float: "left" },
        [`${t}-row-expand-icon`]: Object.assign(Object.assign({}, Os(e)), {
          position: "relative",
          float: "left",
          width: v,
          height: v,
          color: "inherit",
          lineHeight: z(v),
          background: c,
          border: $,
          borderRadius: f,
          transform: `scale(${w})`,
          "&:focus, &:hover, &:active": { borderColor: "currentcolor" },
          "&::before, &::after": {
            position: "absolute",
            background: "currentcolor",
            transition: `transform ${n} ease-out`,
            content: '""',
          },
          "&::before": { top: y, insetInlineEnd: N, insetInlineStart: N, height: o },
          "&::after": { top: N, bottom: N, insetInlineStart: y, width: o, transform: "rotate(90deg)" },
          "&-collapsed::before": { transform: "rotate(-180deg)" },
          "&-collapsed::after": { transform: "rotate(0deg)" },
          "&-spaced": {
            "&::before, &::after": { display: "none", content: "none" },
            background: "transparent",
            border: 0,
            visibility: "hidden",
          },
        }),
        [`${t}-row-indent + ${t}-row-expand-icon`]: { marginTop: b, marginInlineEnd: a },
        [`tr${t}-expanded-row`]: {
          "&, &:hover": { "> th, > td": { background: h } },
          [`${r}-descriptions-view`]: { display: "flex", table: { flex: "auto", width: "100%" } },
        },
        [`${t}-expanded-row-fixed`]: {
          position: "relative",
          margin: `${z(E(u).mul(-1).equal())} ${z(E(g).mul(-1).equal())}`,
          padding: `${z(u)} ${z(g)}`,
        },
      },
    };
  },
  Bp = (e) => {
    const {
        componentCls: t,
        antCls: r,
        iconCls: n,
        tableFilterDropdownWidth: o,
        tableFilterDropdownSearchWidth: a,
        paddingXXS: s,
        paddingXS: l,
        colorText: c,
        lineWidth: d,
        lineType: f,
        tableBorderColor: u,
        headerIconColor: g,
        fontSizeSM: h,
        tablePaddingHorizontal: p,
        borderRadius: b,
        motionDurationSlow: v,
        colorIcon: y,
        colorPrimary: w,
        tableHeaderFilterActiveBg: E,
        colorTextDisabled: $,
        tableFilterDropdownBg: N,
        tableFilterDropdownHeight: M,
        controlItemBgHover: R,
        controlItemBgActive: O,
        boxShadowSecondary: S,
        filterDropdownMenuBg: C,
        calc: x,
      } = e,
      k = `${r}-dropdown`,
      T = `${t}-filter-dropdown`,
      I = `${r}-tree`,
      D = `${z(d)} ${f} ${u}`;
    return [
      {
        [`${t}-wrapper`]: {
          [`${t}-filter-column`]: { display: "flex", justifyContent: "space-between" },
          [`${t}-filter-trigger`]: {
            position: "relative",
            display: "flex",
            alignItems: "center",
            marginBlock: x(s).mul(-1).equal(),
            marginInline: `${z(s)} ${z(x(p).div(2).mul(-1).equal())}`,
            padding: `0 ${z(s)}`,
            color: g,
            fontSize: h,
            borderRadius: b,
            cursor: "pointer",
            transition: `all ${v}`,
            "&:hover": { color: y, background: E },
            "&.active": { color: w },
          },
        },
      },
      {
        [`${r}-dropdown`]: {
          [T]: Object.assign(Object.assign({}, kt(e)), {
            minWidth: o,
            backgroundColor: N,
            borderRadius: b,
            boxShadow: S,
            overflow: "hidden",
            [`${k}-menu`]: {
              maxHeight: M,
              overflowX: "hidden",
              border: 0,
              boxShadow: "none",
              borderRadius: "unset",
              backgroundColor: C,
              "&:empty::after": {
                display: "block",
                padding: `${z(l)} 0`,
                color: $,
                fontSize: h,
                textAlign: "center",
                content: '"Not Found"',
              },
            },
            [`${T}-tree`]: {
              paddingBlock: `${z(l)} 0`,
              paddingInline: l,
              [I]: { padding: 0 },
              [`${I}-treenode ${I}-node-content-wrapper:hover`]: { backgroundColor: R },
              [`${I}-treenode-checkbox-checked ${I}-node-content-wrapper`]: { "&, &:hover": { backgroundColor: O } },
            },
            [`${T}-search`]: { padding: l, borderBottom: D, "&-input": { input: { minWidth: a }, [n]: { color: $ } } },
            [`${T}-checkall`]: { width: "100%", marginBottom: s, marginInlineStart: s },
            [`${T}-btns`]: {
              display: "flex",
              justifyContent: "space-between",
              padding: `${z(x(l).sub(d).equal())} ${z(l)}`,
              overflow: "hidden",
              borderTop: D,
            },
          }),
        },
      },
      {
        [`${r}-dropdown ${T}, ${T}-submenu`]: {
          [`${r}-checkbox-wrapper + span`]: { paddingInlineStart: l, color: c },
          "> ul": { maxHeight: "calc(100vh - 130px)", overflowX: "hidden", overflowY: "auto" },
        },
      },
    ];
  },
  _p = (e) => {
    const {
        componentCls: t,
        lineWidth: r,
        colorSplit: n,
        motionDurationSlow: o,
        zIndexTableFixed: a,
        tableBg: s,
        zIndexTableSticky: l,
        calc: c,
      } = e,
      d = n;
    return {
      [`${t}-wrapper`]: {
        [`
        ${t}-cell-fix-left,
        ${t}-cell-fix-right
      `]: { position: "sticky !important", zIndex: a, background: s },
        [`
        ${t}-cell-fix-left-first::after,
        ${t}-cell-fix-left-last::after
      `]: {
          position: "absolute",
          top: 0,
          right: { _skip_check_: !0, value: 0 },
          bottom: c(r).mul(-1).equal(),
          width: 30,
          transform: "translateX(100%)",
          transition: `box-shadow ${o}`,
          content: '""',
          pointerEvents: "none",
          willChange: "transform",
        },
        [`${t}-cell-fix-left-all::after`]: { display: "none" },
        [`
        ${t}-cell-fix-right-first::after,
        ${t}-cell-fix-right-last::after
      `]: {
          position: "absolute",
          top: 0,
          bottom: c(r).mul(-1).equal(),
          left: { _skip_check_: !0, value: 0 },
          width: 30,
          transform: "translateX(-100%)",
          transition: `box-shadow ${o}`,
          content: '""',
          pointerEvents: "none",
        },
        [`${t}-container`]: {
          position: "relative",
          "&::before, &::after": {
            position: "absolute",
            top: 0,
            bottom: 0,
            zIndex: c(l).add(1).equal({ unit: !1 }),
            width: 30,
            transition: `box-shadow ${o}`,
            content: '""',
            pointerEvents: "none",
          },
          "&::before": { insetInlineStart: 0 },
          "&::after": { insetInlineEnd: 0 },
        },
        [`${t}-ping-left`]: {
          [`&:not(${t}-has-fix-left) ${t}-container::before`]: { boxShadow: `inset 10px 0 8px -8px ${d}` },
          [`
          ${t}-cell-fix-left-first::after,
          ${t}-cell-fix-left-last::after
        `]: { boxShadow: `inset 10px 0 8px -8px ${d}` },
          [`${t}-cell-fix-left-last::before`]: { backgroundColor: "transparent !important" },
        },
        [`${t}-ping-right`]: {
          [`&:not(${t}-has-fix-right) ${t}-container::after`]: { boxShadow: `inset -10px 0 8px -8px ${d}` },
          [`
          ${t}-cell-fix-right-first::after,
          ${t}-cell-fix-right-last::after
        `]: { boxShadow: `inset -10px 0 8px -8px ${d}` },
        },
        [`${t}-fixed-column-gapped`]: {
          [`
        ${t}-cell-fix-left-first::after,
        ${t}-cell-fix-left-last::after,
        ${t}-cell-fix-right-first::after,
        ${t}-cell-fix-right-last::after
      `]: { boxShadow: "none" },
        },
      },
    };
  },
  Lp = (e) => {
    const { componentCls: t, antCls: r, margin: n } = e;
    return {
      [`${t}-wrapper`]: {
        [`${t}-pagination${r}-pagination`]: { margin: `${z(n)} 0` },
        [`${t}-pagination`]: {
          display: "flex",
          flexWrap: "wrap",
          rowGap: e.paddingXS,
          "> *": { flex: "none" },
          "&-left": { justifyContent: "flex-start" },
          "&-center": { justifyContent: "center" },
          "&-right": { justifyContent: "flex-end" },
        },
      },
    };
  },
  Kp = (e) => {
    const { componentCls: t, tableRadius: r } = e;
    return {
      [`${t}-wrapper`]: {
        [t]: {
          [`${t}-title, ${t}-header`]: { borderRadius: `${z(r)} ${z(r)} 0 0` },
          [`${t}-title + ${t}-container`]: {
            borderStartStartRadius: 0,
            borderStartEndRadius: 0,
            [`${t}-header, table`]: { borderRadius: 0 },
            "table > thead > tr:first-child": {
              "th:first-child, th:last-child, td:first-child, td:last-child": { borderRadius: 0 },
            },
          },
          "&-container": {
            borderStartStartRadius: r,
            borderStartEndRadius: r,
            "table > thead > tr:first-child": {
              "> *:first-child": { borderStartStartRadius: r },
              "> *:last-child": { borderStartEndRadius: r },
            },
          },
          "&-footer": { borderRadius: `0 0 ${z(r)} ${z(r)}` },
        },
      },
    };
  },
  zp = (e) => {
    const { componentCls: t } = e;
    return {
      [`${t}-wrapper-rtl`]: {
        direction: "rtl",
        table: { direction: "rtl" },
        [`${t}-pagination-left`]: { justifyContent: "flex-end" },
        [`${t}-pagination-right`]: { justifyContent: "flex-start" },
        [`${t}-row-expand-icon`]: {
          float: "right",
          "&::after": { transform: "rotate(-90deg)" },
          "&-collapsed::before": { transform: "rotate(180deg)" },
          "&-collapsed::after": { transform: "rotate(0deg)" },
        },
        [`${t}-container`]: {
          "&::before": { insetInlineStart: "unset", insetInlineEnd: 0 },
          "&::after": { insetInlineStart: 0, insetInlineEnd: "unset" },
          [`${t}-row-indent`]: { float: "right" },
        },
      },
    };
  },
  Ap = (e) => {
    const {
      componentCls: t,
      antCls: r,
      iconCls: n,
      fontSizeIcon: o,
      padding: a,
      paddingXS: s,
      headerIconColor: l,
      headerIconHoverColor: c,
      tableSelectionColumnWidth: d,
      tableSelectedRowBg: f,
      tableSelectedRowHoverBg: u,
      tableRowHoverBg: g,
      tablePaddingHorizontal: h,
      calc: p,
    } = e;
    return {
      [`${t}-wrapper`]: {
        [`${t}-selection-col`]: {
          width: d,
          [`&${t}-selection-col-with-dropdown`]: { width: p(d).add(o).add(p(a).div(4)).equal() },
        },
        [`${t}-bordered ${t}-selection-col`]: {
          width: p(d).add(p(s).mul(2)).equal(),
          [`&${t}-selection-col-with-dropdown`]: { width: p(d).add(o).add(p(a).div(4)).add(p(s).mul(2)).equal() },
        },
        [`
        table tr th${t}-selection-column,
        table tr td${t}-selection-column,
        ${t}-selection-column
      `]: {
          paddingInlineEnd: e.paddingXS,
          paddingInlineStart: e.paddingXS,
          textAlign: "center",
          [`${r}-radio-wrapper`]: { marginInlineEnd: 0 },
        },
        [`table tr th${t}-selection-column${t}-cell-fix-left`]: {
          zIndex: p(e.zIndexTableFixed).add(1).equal({ unit: !1 }),
        },
        [`table tr th${t}-selection-column::after`]: { backgroundColor: "transparent !important" },
        [`${t}-selection`]: { position: "relative", display: "inline-flex", flexDirection: "column" },
        [`${t}-selection-extra`]: {
          position: "absolute",
          top: 0,
          zIndex: 1,
          cursor: "pointer",
          transition: `all ${e.motionDurationSlow}`,
          marginInlineStart: "100%",
          paddingInlineStart: z(p(h).div(4).equal()),
          [n]: { color: l, fontSize: o, verticalAlign: "baseline", "&:hover": { color: c } },
        },
        [`${t}-tbody`]: {
          [`${t}-row`]: {
            [`&${t}-row-selected`]: { [`> ${t}-cell`]: { background: f, "&-row-hover": { background: u } } },
            [`> ${t}-cell-row-hover`]: { background: g },
          },
        },
      },
    };
  },
  Fp = (e) => {
    const { componentCls: t, tableExpandColumnWidth: r, calc: n } = e,
      o = (a, s, l, c) => ({
        [`${t}${t}-${a}`]: {
          fontSize: c,
          [`
        ${t}-title,
        ${t}-footer,
        ${t}-cell,
        ${t}-thead > tr > th,
        ${t}-tbody > tr > th,
        ${t}-tbody > tr > td,
        tfoot > tr > th,
        tfoot > tr > td
      `]: { padding: `${z(s)} ${z(l)}` },
          [`${t}-filter-trigger`]: { marginInlineEnd: z(n(l).div(2).mul(-1).equal()) },
          [`${t}-expanded-row-fixed`]: { margin: `${z(n(s).mul(-1).equal())} ${z(n(l).mul(-1).equal())}` },
          [`${t}-tbody`]: {
            [`${t}-wrapper:only-child ${t}`]: {
              marginBlock: z(n(s).mul(-1).equal()),
              marginInline: `${z(n(r).sub(l).equal())} ${z(n(l).mul(-1).equal())}`,
            },
          },
          [`${t}-selection-extra`]: { paddingInlineStart: z(n(l).div(4).equal()) },
        },
      });
    return {
      [`${t}-wrapper`]: Object.assign(
        Object.assign(
          {},
          o("middle", e.tablePaddingVerticalMiddle, e.tablePaddingHorizontalMiddle, e.tableFontSizeMiddle),
        ),
        o("small", e.tablePaddingVerticalSmall, e.tablePaddingHorizontalSmall, e.tableFontSizeSmall),
      ),
    };
  },
  Hp = (e) => {
    const { componentCls: t, marginXXS: r, fontSizeIcon: n, headerIconColor: o, headerIconHoverColor: a } = e;
    return {
      [`${t}-wrapper`]: {
        [`${t}-thead th${t}-column-has-sorters`]: {
          outline: "none",
          cursor: "pointer",
          transition: `all ${e.motionDurationSlow}, left 0s`,
          "&:hover": {
            background: e.tableHeaderSortHoverBg,
            "&::before": { backgroundColor: "transparent !important" },
          },
          "&:focus-visible": { color: e.colorPrimary },
          [`
          &${t}-cell-fix-left:hover,
          &${t}-cell-fix-right:hover
        `]: { background: e.tableFixedHeaderSortActiveBg },
        },
        [`${t}-thead th${t}-column-sort`]: {
          background: e.tableHeaderSortBg,
          "&::before": { backgroundColor: "transparent !important" },
        },
        [`td${t}-column-sort`]: { background: e.tableBodySortBg },
        [`${t}-column-title`]: { position: "relative", zIndex: 1, flex: 1, minWidth: 0 },
        [`${t}-column-sorters`]: {
          display: "flex",
          flex: "auto",
          alignItems: "center",
          justifyContent: "space-between",
          "&::after": { position: "absolute", inset: 0, width: "100%", height: "100%", content: '""' },
        },
        [`${t}-column-sorters-tooltip-target-sorter`]: { "&::after": { content: "none" } },
        [`${t}-column-sorter`]: {
          marginInlineStart: r,
          color: o,
          fontSize: 0,
          transition: `color ${e.motionDurationSlow}`,
          "&-inner": { display: "inline-flex", flexDirection: "column", alignItems: "center" },
          "&-up, &-down": { fontSize: n, "&.active": { color: e.colorPrimary } },
          [`${t}-column-sorter-up + ${t}-column-sorter-down`]: { marginTop: "-0.3em" },
        },
        [`${t}-column-sorters:hover ${t}-column-sorter`]: { color: a },
      },
    };
  },
  Wp = (e) => {
    const {
        componentCls: t,
        opacityLoading: r,
        tableScrollThumbBg: n,
        tableScrollThumbBgHover: o,
        tableScrollThumbSize: a,
        tableScrollBg: s,
        zIndexTableSticky: l,
        stickyScrollBarBorderRadius: c,
        lineWidth: d,
        lineType: f,
        tableBorderColor: u,
      } = e,
      g = `${z(d)} ${f} ${u}`;
    return {
      [`${t}-wrapper`]: {
        [`${t}-sticky`]: {
          "&-holder": { position: "sticky", zIndex: l, background: e.colorBgContainer },
          "&-scroll": {
            position: "sticky",
            bottom: 0,
            height: `${z(a)} !important`,
            zIndex: l,
            display: "flex",
            alignItems: "center",
            background: s,
            borderTop: g,
            opacity: r,
            "&:hover": { transformOrigin: "center bottom" },
            "&-bar": {
              height: a,
              backgroundColor: n,
              borderRadius: c,
              transition: `all ${e.motionDurationSlow}, transform 0s`,
              position: "absolute",
              bottom: 0,
              "&:hover, &-active": { backgroundColor: o },
            },
          },
        },
      },
    };
  },
  Ii = (e) => {
    const { componentCls: t, lineWidth: r, tableBorderColor: n, calc: o } = e,
      a = `${z(r)} ${e.lineType} ${n}`;
    return {
      [`${t}-wrapper`]: {
        [`${t}-summary`]: {
          position: "relative",
          zIndex: e.zIndexTableFixed,
          background: e.tableBg,
          "> tr": { "> th, > td": { borderBottom: a } },
        },
        [`div${t}-summary`]: { boxShadow: `0 ${z(o(r).mul(-1).equal())} 0 ${n}` },
      },
    };
  },
  Gp = (e) => {
    const { componentCls: t, motionDurationMid: r, lineWidth: n, lineType: o, tableBorderColor: a, calc: s } = e,
      l = `${z(n)} ${o} ${a}`,
      c = `${t}-expanded-row-cell`;
    return {
      [`${t}-wrapper`]: {
        [`${t}-tbody-virtual`]: {
          [`${t}-tbody-virtual-holder-inner`]: {
            [`
            & > ${t}-row, 
            & > div:not(${t}-row) > ${t}-row
          `]: { display: "flex", boxSizing: "border-box", width: "100%" },
          },
          [`${t}-cell`]: { borderBottom: l, transition: `background ${r}` },
          [`${t}-expanded-row`]: {
            [`${c}${c}-fixed`]: {
              position: "sticky",
              insetInlineStart: 0,
              overflow: "hidden",
              width: `calc(var(--virtual-width) - ${z(n)})`,
              borderInlineEnd: "none",
            },
          },
        },
        [`${t}-bordered`]: {
          [`${t}-tbody-virtual`]: {
            "&:after": { content: '""', insetInline: 0, bottom: 0, borderBottom: l, position: "absolute" },
            [`${t}-cell`]: {
              borderInlineEnd: l,
              [`&${t}-cell-fix-right-first:before`]: {
                content: '""',
                position: "absolute",
                insetBlock: 0,
                insetInlineStart: s(n).mul(-1).equal(),
                borderInlineStart: l,
              },
            },
          },
          [`&${t}-virtual`]: { [`${t}-placeholder ${t}-cell`]: { borderInlineEnd: l, borderBottom: l } },
        },
      },
    };
  },
  Vp = (e) => {
    const {
        componentCls: t,
        fontWeightStrong: r,
        tablePaddingVertical: n,
        tablePaddingHorizontal: o,
        tableExpandColumnWidth: a,
        lineWidth: s,
        lineType: l,
        tableBorderColor: c,
        tableFontSize: d,
        tableBg: f,
        tableRadius: u,
        tableHeaderTextColor: g,
        motionDurationMid: h,
        tableHeaderBg: p,
        tableHeaderCellSplitColor: b,
        tableFooterTextColor: v,
        tableFooterBg: y,
        calc: w,
      } = e,
      E = `${z(s)} ${l} ${c}`;
    return {
      [`${t}-wrapper`]: Object.assign(
        Object.assign({ clear: "both", maxWidth: "100%", "--rc-virtual-list-scrollbar-bg": e.tableScrollBg }, bo()),
        {
          [t]: Object.assign(Object.assign({}, kt(e)), {
            fontSize: d,
            background: f,
            borderRadius: `${z(u)} ${z(u)} 0 0`,
            scrollbarColor: `${e.tableScrollThumbBg} ${e.tableScrollBg}`,
          }),
          table: {
            width: "100%",
            textAlign: "start",
            borderRadius: `${z(u)} ${z(u)} 0 0`,
            borderCollapse: "separate",
            borderSpacing: 0,
          },
          [`
          ${t}-cell,
          ${t}-thead > tr > th,
          ${t}-tbody > tr > th,
          ${t}-tbody > tr > td,
          tfoot > tr > th,
          tfoot > tr > td
        `]: { position: "relative", padding: `${z(n)} ${z(o)}`, overflowWrap: "break-word" },
          [`${t}-title`]: { padding: `${z(n)} ${z(o)}` },
          [`${t}-thead`]: {
            "\n          > tr > th,\n          > tr > td\n        ": {
              position: "relative",
              color: g,
              fontWeight: r,
              textAlign: "start",
              background: p,
              borderBottom: E,
              transition: `background ${h} ease`,
              "&[colspan]:not([colspan='1'])": { textAlign: "center" },
              [`&:not(:last-child):not(${t}-selection-column):not(${t}-row-expand-icon-cell):not([colspan])::before`]: {
                position: "absolute",
                top: "50%",
                insetInlineEnd: 0,
                width: 1,
                height: "1.6em",
                backgroundColor: b,
                transform: "translateY(-50%)",
                transition: `background-color ${h}`,
                content: '""',
              },
            },
            "> tr:not(:last-child) > th[colspan]": { borderBottom: 0 },
          },
          [`${t}-tbody`]: {
            "> tr": {
              "> th, > td": {
                transition: `background ${h}, border-color ${h}`,
                borderBottom: E,
                [`
              > ${t}-wrapper:only-child,
              > ${t}-expanded-row-fixed > ${t}-wrapper:only-child
            `]: {
                  [t]: {
                    marginBlock: z(w(n).mul(-1).equal()),
                    marginInline: `${z(w(a).sub(o).equal())}
                ${z(w(o).mul(-1).equal())}`,
                    [`${t}-tbody > tr:last-child > td`]: {
                      borderBottomWidth: 0,
                      "&:first-child, &:last-child": { borderRadius: 0 },
                    },
                  },
                },
              },
              "> th": {
                position: "relative",
                color: g,
                fontWeight: r,
                textAlign: "start",
                background: p,
                borderBottom: E,
                transition: `background ${h} ease`,
              },
            },
          },
          [`${t}-footer`]: { padding: `${z(n)} ${z(o)}`, color: v, background: y },
        },
      ),
    };
  },
  Up = (e) => {
    const {
        colorFillAlter: t,
        colorBgContainer: r,
        colorTextHeading: n,
        colorFillSecondary: o,
        colorFillContent: a,
        controlItemBgActive: s,
        controlItemBgActiveHover: l,
        padding: c,
        paddingSM: d,
        paddingXS: f,
        colorBorderSecondary: u,
        borderRadiusLG: g,
        controlHeight: h,
        colorTextPlaceholder: p,
        fontSize: b,
        fontSizeSM: v,
        lineHeight: y,
        lineWidth: w,
        colorIcon: E,
        colorIconHover: $,
        opacityLoading: N,
        controlInteractiveSize: M,
      } = e,
      R = new rn(o).onBackground(r).toHexString(),
      O = new rn(a).onBackground(r).toHexString(),
      S = new rn(t).onBackground(r).toHexString(),
      C = new rn(E),
      x = new rn($),
      k = M / 2 - w,
      T = k * 2 + w * 3;
    return {
      headerBg: S,
      headerColor: n,
      headerSortActiveBg: R,
      headerSortHoverBg: O,
      bodySortBg: S,
      rowHoverBg: S,
      rowSelectedBg: s,
      rowSelectedHoverBg: l,
      rowExpandedBg: t,
      cellPaddingBlock: c,
      cellPaddingInline: c,
      cellPaddingBlockMD: d,
      cellPaddingInlineMD: f,
      cellPaddingBlockSM: f,
      cellPaddingInlineSM: f,
      borderColor: u,
      headerBorderRadius: g,
      footerBg: S,
      footerColor: n,
      cellFontSize: b,
      cellFontSizeMD: b,
      cellFontSizeSM: b,
      headerSplitColor: u,
      fixedHeaderSortActiveBg: R,
      headerFilterHoverBg: a,
      filterDropdownMenuBg: r,
      filterDropdownBg: r,
      expandIconBg: r,
      selectionColumnWidth: h,
      stickyScrollBarBg: p,
      stickyScrollBarBorderRadius: 100,
      expandIconMarginTop: (b * y - w * 3) / 2 - Math.ceil((v * 1.4 - w * 3) / 2),
      headerIconColor: C.clone()
        .setA(C.a * N)
        .toRgbString(),
      headerIconHoverColor: x
        .clone()
        .setA(x.a * N)
        .toRgbString(),
      expandIconHalfInner: k,
      expandIconSize: T,
      expandIconScale: M / T,
    };
  },
  ki = 2,
  qp = Jt(
    "Table",
    (e) => {
      const {
          colorTextHeading: t,
          colorSplit: r,
          colorBgContainer: n,
          controlInteractiveSize: o,
          headerBg: a,
          headerColor: s,
          headerSortActiveBg: l,
          headerSortHoverBg: c,
          bodySortBg: d,
          rowHoverBg: f,
          rowSelectedBg: u,
          rowSelectedHoverBg: g,
          rowExpandedBg: h,
          cellPaddingBlock: p,
          cellPaddingInline: b,
          cellPaddingBlockMD: v,
          cellPaddingInlineMD: y,
          cellPaddingBlockSM: w,
          cellPaddingInlineSM: E,
          borderColor: $,
          footerBg: N,
          footerColor: M,
          headerBorderRadius: R,
          cellFontSize: O,
          cellFontSizeMD: S,
          cellFontSizeSM: C,
          headerSplitColor: x,
          fixedHeaderSortActiveBg: k,
          headerFilterHoverBg: T,
          filterDropdownBg: I,
          expandIconBg: D,
          selectionColumnWidth: j,
          stickyScrollBarBg: P,
          calc: _,
        } = e,
        B = zt(e, {
          tableFontSize: O,
          tableBg: n,
          tableRadius: R,
          tablePaddingVertical: p,
          tablePaddingHorizontal: b,
          tablePaddingVerticalMiddle: v,
          tablePaddingHorizontalMiddle: y,
          tablePaddingVerticalSmall: w,
          tablePaddingHorizontalSmall: E,
          tableBorderColor: $,
          tableHeaderTextColor: s,
          tableHeaderBg: a,
          tableFooterTextColor: M,
          tableFooterBg: N,
          tableHeaderCellSplitColor: x,
          tableHeaderSortBg: l,
          tableHeaderSortHoverBg: c,
          tableBodySortBg: d,
          tableFixedHeaderSortActiveBg: k,
          tableHeaderFilterActiveBg: T,
          tableFilterDropdownBg: I,
          tableRowHoverBg: f,
          tableSelectedRowBg: u,
          tableSelectedRowHoverBg: g,
          zIndexTableFixed: ki,
          zIndexTableSticky: _(ki).add(1).equal({ unit: !1 }),
          tableFontSizeMiddle: S,
          tableFontSizeSmall: C,
          tableSelectionColumnWidth: j,
          tableExpandIconBg: D,
          tableExpandColumnWidth: _(o).add(_(e.padding).mul(2)).equal(),
          tableExpandedRowBg: h,
          tableFilterDropdownWidth: 120,
          tableFilterDropdownHeight: 264,
          tableFilterDropdownSearchWidth: 140,
          tableScrollThumbSize: 8,
          tableScrollThumbBg: P,
          tableScrollThumbBgHover: t,
          tableScrollBg: r,
        });
      return [
        Vp(B),
        Lp(B),
        Ii(B),
        Hp(B),
        Bp(B),
        Tp(B),
        Kp(B),
        Dp(B),
        Ii(B),
        Pp(B),
        Ap(B),
        _p(B),
        Wp(B),
        Mp(B),
        Fp(B),
        zp(B),
        Gp(B),
      ];
    },
    Up,
    { unitless: { expandIconScale: !0 } },
  ),
  Ri = [],
  Xp = (e, t) => {
    var r, n;
    const {
      prefixCls: o,
      className: a,
      rootClassName: s,
      style: l,
      size: c,
      bordered: d,
      dropdownPrefixCls: f,
      dataSource: u,
      pagination: g,
      rowSelection: h,
      rowKey: p = "key",
      rowClassName: b,
      columns: v,
      children: y,
      childrenColumnName: w,
      onChange: E,
      getPopupContainer: $,
      loading: N,
      expandIcon: M,
      expandable: R,
      expandedRowRender: O,
      expandIconColumnIndex: S,
      indentSize: C,
      scroll: x,
      sortDirections: k,
      locale: T,
      showSorterTooltip: I = { target: "full-header" },
      virtual: D,
    } = e;
    Lr();
    const j = i.useMemo(() => v || ia(y), [v, y]),
      P = i.useMemo(() => j.some((xe) => xe.responsive), [j]),
      _ = ul(P),
      B = i.useMemo(() => {
        const xe = new Set(Object.keys(_).filter((Be) => _[Be]));
        return j.filter((Be) => !Be.responsive || Be.responsive.some((Re) => xe.has(Re)));
      }, [j, _]),
      G = Ln(e, ["className", "style", "columns"]),
      {
        locale: L = Ts,
        direction: W,
        table: A,
        renderEmpty: J,
        getPrefixCls: ue,
        getPopupContainer: se,
      } = i.useContext(At),
      le = Ar(c),
      U = Object.assign(Object.assign({}, L.Table), T),
      ee = u || Ri,
      de = ue("table", o),
      me = ue("dropdown", f),
      [, Z] = Kr(),
      H = Fr(de),
      [V, Q, q] = qp(de, H),
      ne = Object.assign(Object.assign({ childrenColumnName: w, expandIconColumnIndex: S }, R), {
        expandIcon:
          (r = R?.expandIcon) !== null && r !== void 0
            ? r
            : (n = A?.expandable) === null || n === void 0
              ? void 0
              : n.expandIcon,
      }),
      { childrenColumnName: ge = "children" } = ne,
      Ke = i.useMemo(() => (ee.some((xe) => xe?.[ge]) ? "nest" : O || R?.expandedRowRender ? "row" : null), [ee]),
      Oe = { body: i.useRef(null) },
      X = gm(de),
      te = i.useRef(null),
      re = i.useRef(null);
    mm(t, () => Object.assign(Object.assign({}, re.current), { nativeElement: te.current }));
    const ve = i.useMemo(() => (typeof p == "function" ? p : (xe) => xe?.[p]), [p]),
      [he] = vp(ee, ge, ve),
      Ie = {},
      He = (xe, Be, Re = !1) => {
        var Ve, dt, pt, gt;
        const rt = Object.assign(Object.assign({}, Ie), xe);
        (Re &&
          ((Ve = Ie.resetPagination) === null || Ve === void 0 || Ve.call(Ie),
          !((dt = rt.pagination) === null || dt === void 0) && dt.current && (rt.pagination.current = 1),
          g &&
            ((pt = g.onChange) === null ||
              pt === void 0 ||
              pt.call(g, 1, (gt = rt.pagination) === null || gt === void 0 ? void 0 : gt.pageSize))),
          x && x.scrollToFirstRowOnChange !== !1 && Oe.body.current && Zc(0, { getContainer: () => Oe.body.current }),
          E?.(rt.pagination, rt.filters, rt.sorter, {
            currentDataSource: Po(Bo(ee, rt.sorterStates, ge), rt.filterStates, ge),
            action: Be,
          }));
      },
      We = (xe, Be) => {
        He({ sorter: xe, sorterStates: Be }, "sort", !1);
      },
      [Ae, we, ce, Y] = kp({
        prefixCls: de,
        mergedColumns: B,
        onSorterChange: We,
        sortDirections: k || ["ascend", "descend"],
        tableLocale: U,
        showSorterTooltip: I,
      }),
      be = i.useMemo(() => Bo(ee, we, ge), [ee, we]);
    ((Ie.sorter = Y()), (Ie.sorterStates = we));
    const ze = (xe, Be) => {
        He({ filters: xe, filterStates: Be }, "filter", !0);
      },
      [De, fe, Ue] = hp({
        prefixCls: de,
        locale: U,
        dropdownPrefixCls: me,
        mergedColumns: B,
        onFilterChange: ze,
        getPopupContainer: $ || se,
        rootClassName: F(s, H),
      }),
      $e = Po(be, fe, ge);
    ((Ie.filters = Ue), (Ie.filterStates = fe));
    const Ge = i.useMemo(() => {
        const xe = {};
        return (
          Object.keys(Ue).forEach((Be) => {
            Ue[Be] !== null && (xe[Be] = Ue[Be]);
          }),
          Object.assign(Object.assign({}, ce), { filters: xe })
        );
      }, [ce, Ue]),
      [et] = Rp(Ge),
      tt = (xe, Be) => {
        He({ pagination: Object.assign(Object.assign({}, Ie.pagination), { current: xe, pageSize: Be }) }, "paginate");
      },
      [ie, pe] = xp($e.length, tt, g);
    ((Ie.pagination = g === !1 ? {} : yp(ie, g)), (Ie.resetPagination = pe));
    const Ne = i.useMemo(() => {
        if (g === !1 || !ie.pageSize) return $e;
        const { current: xe = 1, total: Be, pageSize: Re = as } = ie;
        return $e.length < Be
          ? $e.length > Re
            ? $e.slice((xe - 1) * Re, xe * Re)
            : $e
          : $e.slice((xe - 1) * Re, xe * Re);
      }, [!!g, $e, ie?.current, ie?.pageSize, ie?.total]),
      [Ce, Fe] = um(
        {
          prefixCls: de,
          data: $e,
          pageData: Ne,
          getRowKey: ve,
          getRecordByKey: he,
          expandType: Ke,
          childrenColumnName: ge,
          locale: U,
          getPopupContainer: $ || se,
        },
        h,
      ),
      Ye = (xe, Be, Re) => {
        let Ve;
        return (
          typeof b == "function" ? (Ve = F(b(xe, Be, Re))) : (Ve = F(b)),
          F({ [`${de}-row-selected`]: Fe.has(ve(xe, Be)) }, Ve)
        );
      };
    ((ne.__PARENT_RENDER_ICON__ = ne.expandIcon),
      (ne.expandIcon = ne.expandIcon || M || pm(U)),
      Ke === "nest" && ne.expandIconColumnIndex === void 0
        ? (ne.expandIconColumnIndex = h ? 1 : 0)
        : ne.expandIconColumnIndex > 0 && h && (ne.expandIconColumnIndex -= 1),
      typeof ne.indentSize != "number" && (ne.indentSize = typeof C == "number" ? C : 15));
    const at = i.useCallback((xe) => et(Ce(De(Ae(xe)))), [Ae, De, Ce]);
    let it, nt;
    if (g !== !1 && ie?.total) {
      let xe;
      ie.size ? (xe = ie.size) : (xe = le === "small" || le === "middle" ? "small" : void 0);
      const Be = (dt) =>
          i.createElement(
            Tu,
            Object.assign({}, ie, { className: F(`${de}-pagination ${de}-pagination-${dt}`, ie.className), size: xe }),
          ),
        Re = W === "rtl" ? "left" : "right",
        { position: Ve } = ie;
      if (Ve !== null && Array.isArray(Ve)) {
        const dt = Ve.find((rt) => rt.includes("top")),
          pt = Ve.find((rt) => rt.includes("bottom")),
          gt = Ve.every((rt) => `${rt}` == "none");
        (!dt && !pt && !gt && (nt = Be(Re)),
          dt && (it = Be(dt.toLowerCase().replace("top", ""))),
          pt && (nt = Be(pt.toLowerCase().replace("bottom", ""))));
      } else nt = Be(Re);
    }
    let Te;
    typeof N == "boolean" ? (Te = { spinning: N }) : typeof N == "object" && (Te = Object.assign({ spinning: !0 }, N));
    const Ze = F(q, H, `${de}-wrapper`, A?.className, { [`${de}-wrapper-rtl`]: W === "rtl" }, a, s, Q),
      yt = Object.assign(Object.assign({}, A?.style), l),
      Nt = i.useMemo(
        () =>
          Te?.spinning && ee === Ri
            ? null
            : typeof T?.emptyText < "u"
              ? T.emptyText
              : J?.("Table") || i.createElement(ec, { componentName: "Table" }),
        [Te?.spinning, ee, T?.emptyText, J],
      ),
      Wn = D ? Op : jp,
      Ht = {},
      Gn = i.useMemo(() => {
        const { fontSize: xe, lineHeight: Be, lineWidth: Re, padding: Ve, paddingXS: dt, paddingSM: pt } = Z,
          gt = Math.floor(xe * Be);
        switch (le) {
          case "middle":
            return pt * 2 + gt + Re;
          case "small":
            return dt * 2 + gt + Re;
          default:
            return Ve * 2 + gt + Re;
        }
      }, [Z, le]);
    return (
      D && (Ht.listItemHeight = Gn),
      V(
        i.createElement(
          "div",
          { ref: te, className: Ze, style: yt },
          i.createElement(
            na,
            Object.assign({ spinning: !1 }, Te),
            it,
            i.createElement(
              Wn,
              Object.assign({}, Ht, G, {
                ref: re,
                columns: B,
                direction: W,
                expandable: ne,
                prefixCls: de,
                className: F(
                  {
                    [`${de}-middle`]: le === "middle",
                    [`${de}-small`]: le === "small",
                    [`${de}-bordered`]: d,
                    [`${de}-empty`]: ee.length === 0,
                  },
                  q,
                  H,
                  Q,
                ),
                data: Ne,
                rowKey: ve,
                rowClassName: Ye,
                emptyText: Nt,
                internalHooks: ur,
                internalRefs: Oe,
                transformColumns: at,
                getContainerWidth: X,
                measureRowRender: (xe) => i.createElement(Ui, { getPopupContainer: (Be) => Be }, xe),
              }),
            ),
            nt,
          ),
        ),
      )
    );
  },
  Qp = i.forwardRef(Xp),
  Yp = (e, t) => {
    const r = i.useRef(0);
    return ((r.current += 1), i.createElement(Qp, Object.assign({}, e, { ref: t, _renderTimes: r.current })));
  },
  Ft = i.forwardRef(Yp);
Ft.SELECTION_COLUMN = tn;
Ft.EXPAND_COLUMN = nn;
Ft.SELECTION_ALL = Ro;
Ft.SELECTION_INVERT = jo;
Ft.SELECTION_NONE = Oo;
Ft.Column = em;
Ft.ColumnGroup = tm;
Ft.Summary = _l;
const Sb = (e, t, r) => {
    window.infras.eventBus.publish({
      group: sr.Maple,
      event: "switch-maple-dialog",
      data: { open: e, openBindWeChat: !!t, needStartGame: r },
    });
  },
  Dr = (e) => {
    switch (e?.flag) {
      case "TnFLagHeavy":
        return "busy";
      case "TnFlagCrown":
        return "full";
      case "TnFlagUnavailable":
        return "maintained";
      default:
        return "smooth";
    }
  },
  ss = (e) => {
    const t = {};
    return (
      e.forEach((r) => {
        if (r.zoneId || r.zoneId === 0) {
          const n = `${r.zoneId}`;
          t[n] || (t[n] = { key: n, label: r.zoneName || "" });
        } else console.warn("mapleList zone id为空");
      }),
      Object.values(t).sort((r, n) => +r.key - +n.key)
    );
  },
  ji = (e) => (e && (e.zoneId || e.zoneId === 0) ? e.zoneId.toString() : ""),
  Jp = "btnSltServerWrapper__AeXw5",
  Zp = "iconLoading__9DGsD",
  eg = "buttonMapleText__aNtRa",
  tg = "mappleTime__sXQhY",
  ng = "isSmooth__R0Ljg",
  rg = "isBusy__E8-Pa",
  og = "isFull__sdQbP",
  ag = "isMaintained__E2m0N",
  Gt = {
    btnSltServerWrapper: Jp,
    iconLoading: Zp,
    buttonMapleText: eg,
    mappleTime: tg,
    isSmooth: ng,
    isBusy: rg,
    isFull: og,
    isMaintained: ag,
  },
  ig = {
    historyMaples: [],
    tempHistoryMaples: [],
    currentMaple: void 0,
    tempCurrentMaple: void 0,
    mapleList: [],
    historyMaples_: [],
    tempHistoryMaples_: [],
    currentMaple_: void 0,
    tempCurrentMaple_: void 0,
    mapleList_: [],
    gameList: [],
    currentGame: void 0,
    hasGamePermission: !1,
  },
  Bn = zr(() => ig),
  { setState: bt, getState: un } = Bn,
  qr = (e, t) =>
    e
      .map((r) => {
        const n = (t || [])?.find((o) => o.id === r.mapleId);
        return n ? { ...n, selectTime: r.selectTime, nickname: r.nickname, mapleId: r.mapleId } : null;
      })
      .filter((r) => r !== null),
  lg = () => {
    const { mapleList: e, tempCurrentMaple: t } = un();
    return (e || [])?.find((r) => r.id === t?.id);
  },
  sg = (e) => {
    bt({ mapleList: e });
    const { tempHistoryMaples: t } = un(),
      r = qr(t, e);
    bt({ historyMaples: r, currentMaple: lg() });
  },
  Oi = (e) => {
    bt({ tempHistoryMaples: e });
    const { mapleList: t } = un(),
      r = qr(e, t);
    bt({ historyMaples: r });
  },
  Ti = (e) => {
    bt({ tempCurrentMaple: e });
    const { mapleList: t } = un(),
      r = (t || [])?.find((n) => n.id === e?.id);
    bt({ currentMaple: r ? e : void 0 });
  },
  cg = (e) => {
    bt({ gameList: e });
  },
  cs = (e) => {
    bt({ currentGame: e });
  },
  dg = (e) => {
    bt({ hasGamePermission: e });
  },
  ug = () => {
    const { mapleList_: e, tempCurrentMaple_: t } = un();
    return (e || [])?.find((r) => r.id === t?.id);
  },
  fg = (e) => {
    bt({ mapleList_: e });
    const { tempHistoryMaples_: t } = un(),
      r = qr(t, e);
    bt({ historyMaples_: r, currentMaple_: ug() });
  },
  Mi = (e) => {
    bt({ tempHistoryMaples_: e });
    const { mapleList_: t } = un(),
      r = qr(e, t);
    bt({ historyMaples_: r });
  },
  Pi = (e) => {
    bt({ tempCurrentMaple_: e });
    const { mapleList_: t } = un(),
      r = (t || [])?.find((n) => n.id === e?.id);
    bt({ currentMaple_: r });
  },
  ma = (e = {}) => {
    const { enableGameCollection: t = !1, enableMaple: r = !0 } = e,
      n = i.useRef(),
      o = async () => {
        const p = await window.modules.game.getGameList();
        let b = [];
        for (const v of p) (await Uc(v.identify)).code === cc.Success && b.push(v);
        (console.log("getGameList", b), cg(b), dg(b.length > 1));
      },
      a = async () => {
        const p = await window.modules.game.getCurrentGame();
        return (cs(p), p);
      },
      s = async (p) => {
        if (!r) return [];
        const b = await window.modules.maple.getMapleList(p);
        t ? fg(b) : sg(b);
      },
      l = async (p) => {
        if (!r) return [];
        const b = await window.modules.maple.getHistoryMapleList(p);
        Array.isArray(b) ? (t ? Mi(b.slice(0, 3)) : Oi(b.slice(0, 3))) : t ? Mi([]) : Oi([]);
      },
      c = async (p) => {
        if (!r) return;
        const b = await window.modules.maple.getCurrentMaple(p);
        return (console.log(`[getCurrentMaple]-currentMaple:${JSON.stringify(b)}`), t ? Pi(b) : Ti(b), b);
      },
      d = async (p, b) => {
        if (!r) return;
        const v = await window.modules.maple.selectMaple(p, b);
        if (v === pr.Success) await c(b);
        else {
          let y = "区服选择失败";
          switch (v) {
            case pr.GameAccountNotBound:
              y = "请先绑定游戏账号";
              break;
            case pr.GameVersionNotMatch:
              y = "游戏版本不匹配";
              break;
          }
          await ht.info({ title: "选择区服", height: 438, width: 600, content: y });
        }
        return v === pr.Success;
      },
      f = async (p, b) => {
        r && (await window.modules.maple.deleteHistoryMaple(p.id, b), l(b));
      },
      u = () => {
        const p = wo.debounce((N) => {
            (console.log("[useMaple] refresh maple data"), s(N), c(N), l(N));
          }, 300),
          b = window.modules.game.onGameExited((N) => {
            p(N);
          });
        new URLSearchParams(window.location.search).get("windowType") === Ir.Main &&
          (clearInterval(n.current),
          (n.current = setInterval(
            async () => {
              const M = (await window.modules.game.getCurrentGame()).identify;
              (console.log("[useMaple] refresh maple data", M), p(M));
            },
            5 * 60 * 1e3,
          )));
        const y = async (N) => {
            if (N.event === "maple-popup-close") {
              const R = (await window.modules.game.getCurrentGame()).identify;
              p(R);
            }
          },
          w = window.infras.eventBus.subscribe(sr.Maple, y),
          E = window.modules.game.onGameSelect((N) => {
            p(N.identify);
          }),
          $ = h();
        return () => {
          (b(), w(), $(), E(), p.cancel(), n.current && (clearInterval(n.current), (n.current = void 0)));
        };
      },
      g = (p) => {
        const b = (v) => {
          v.event === "switch-maple-dialog" && p(v.data);
        };
        return window.infras.eventBus.subscribe(sr.Maple, b);
      },
      h = () =>
        window.modules.maple.onMapleSelected(async (p, b) => {
          console.log(`[onMapleSelected]-maple:${JSON.stringify(b)}`);
          const v = await window.modules.game.getCurrentGame();
          v.identify.gameId === p.gameId && v.identify.channelId === p.channelId && (t ? Pi(b) : Ti(b), s(p), c(p));
        });
    return {
      getHistoryMapleList: l,
      getCurrentMaple: c,
      getMapleList: s,
      selectMaple: d,
      deleteHistoryMaple: f,
      onMapleSelected: h,
      listenerOpenMaple: g,
      initMapleRefreshListener: u,
      getGameList: o,
      getCurrentGame: a,
    };
  },
  mg = "btnSltServer__Wqd-k",
  pg = "isPointStrip__MeIs-",
  gg = "btnSltServerText__ob71I",
  hg = "text__5SaAO",
  vg = "isHasShadow__3VFIO",
  bg = "isSmooth__zBQzK",
  yg = "isBusy__BO6-U",
  xg = "isFull__xmouS",
  Sg = "isMaintained__qrp2R",
  Cg = "isCompact__AQ61d",
  wg = "hasPoint__lfaml",
  $g = "extraText__dGx36",
  Ng = "isLight__w0GOP",
  Eg = "isDark__S12Zv",
  xt = {
    btnSltServer: mg,
    isPointStrip: pg,
    btnSltServerText: gg,
    text: hg,
    isHasShadow: vg,
    isSmooth: bg,
    isBusy: yg,
    isFull: xg,
    isMaintained: Sg,
    isCompact: Cg,
    hasPoint: wg,
    extraText: $g,
    isLight: Ng,
    isDark: Eg,
  },
  Lt = (e) => {
    const t = e.typeColor || "dark";
    return m.jsx("div", {
      className: F(
        xt.btnSltServer,
        e.type && xt.hasPoint,
        e.pointStrip && xt.isPointStrip,
        e.hasShadow && xt.isHasShadow,
        e.compact && xt.isCompact,
        (e.type === "smooth" && xt.isSmooth) ||
          (e.type === "busy" && xt.isBusy) ||
          (e.type === "full" && xt.isFull) ||
          (e.type === "maintained" && xt.isMaintained),
        e.className,
      ),
      children: m.jsxs("div", {
        className: F(xt.btnSltServerText, t === "light" && xt.isLight, t === "dark" && xt.isDark),
        children: [
          e.text && m.jsx("span", { className: F(xt.text, "text-color"), children: e.text }),
          e.extraText && m.jsx("span", { className: xt.extraText, children: e.extraText }),
        ],
      }),
    });
  },
  Ig = "modalServerTitle__DIis9",
  kg = "modalServerListItem__Ad2K0",
  Rg = "isDisabled__QmwqV",
  jg = "deleteIcon__-GptA",
  Og = "tipType__StutY",
  Tg = "mapleListWrapper__oCM9t",
  Mg = "zoneItem__Jqzye",
  Pg = "zoneItemText__cesUM",
  Dg = "bindAccount__maSzV",
  It = {
    modalServerTitle: Ig,
    modalServerListItem: kg,
    isDisabled: Rg,
    deleteIcon: jg,
    tipType: Og,
    mapleListWrapper: Tg,
    zoneItem: Mg,
    zoneItemText: Pg,
    bindAccount: Dg,
  },
  Bg = { QQ: void 0, WeChat: void 0, Steam: void 0, currentAccount: null, accountList: [] },
  Xr = zr(() => Bg),
  Br = Xr.setState,
  _g = Xr.getState,
  mo = (e) => {
    const { accountList: t } = _g();
    return t.find((r) => r.channel === e);
  },
  ds = () => ({ QQ: mo(mt.QQ), WeChat: mo(mt.Wechat), Steam: mo(mt.Steam) }),
  Lg = (e) => {
    (Br({ currentAccount: e }), Br(ds()));
  },
  Kg = (e) => {
    (Br({ accountList: e }), Br(ds()));
  },
  us = () => {
    const [e, t] = i.useState(null),
      [r, n] = i.useState([]),
      o = async (y) => {
        const w = await window.modules.gameLogin.getAccountList(y);
        return (console.log("getAccountList", JSON.stringify(w)), n(w), Kg(w), w);
      },
      a = async (y) => {
        const w = await window.modules.gameLogin.getCurrentAccount(y, !1);
        return (console.log("getCurrentAccount", JSON.stringify(w)), t(w || null), Lg(w || null), w);
      },
      s = (y) =>
        window.modules.gameLogin.onBindAccountInvalid(async (w) => {
          (await d(w), o(w), a(w));
          const E = await window.modules.game.getCurrentGame();
          E ? wo.isEqual(E.identify, w) && y() : y();
        }),
      l = () =>
        window.modules.gameLogin.onSwitchAccount((y) => {
          (o(y), a(y));
        }),
      c = async (y, w) => {
        const E = await window.modules.gameLogin.bindWechatAccount(y, w);
        return (console.log("bindAccount", E), E);
      },
      d = async (y) => {
        const w = await window.modules.gameLogin.unBindAccount(y);
        return (console.log("unBindAccount", w), w);
      },
      f = async (y, w) => {
        const E = await window.modules.gameLogin.switchAccount(y, w);
        return (console.log("switchAccount", E), E.code === 0 ? (o(), a(), !0) : !1);
      },
      u = (y) => r.find((w) => w.channel === y),
      g = () => {
        const y = wo.debounce(($) => {
            (console.log("[useAccount] refresh account data"), o($.identify), a($.identify));
          }, 300),
          w = window.modules.game.onGameSelect(($) => {
            y($);
          }),
          E = window.modules.gameLogin.onSwitchAccount(($) => {
            (o($), a($));
          });
        return () => {
          (w(), E(), y.cancel());
        };
      },
      h = async () => {
        const y = await window.modules.game.getCurrentGame();
        await Promise.all([o(y.identify), a(y.identify)]);
      };
    return {
      getAccountList: o,
      getCurrentAccount: a,
      bindAccount: c,
      unBindAccount: d,
      switchAccount: f,
      adaptEmptyAccount: async () => {
        const y = await window.modules.game.getCurrentGame(),
          [w, E] = await Promise.all([o(y.identify), a(y.identify)]);
        if (E || !w.length) return !1;
        const $ = await f(w[0].channel, y.identify);
        return (console.log(`当前账号不存在，切换到${w[0].channel}登录`, "is succeed", $), $);
      },
      initAccountData: async () => await h(),
      onBindAccountInvalid: s,
      onSwitchAccount: l,
      currentAccount: e,
      accountList: r,
      QQ: u(mt.QQ),
      WeChat: u(mt.Wechat),
      Steam: u(mt.Steam),
      initRefreshAccountListener: g,
    };
  },
  zg = (e) => {
    switch (e) {
      case mt.Wechat:
        return "微信";
      case mt.QQ:
        return "QQ";
      case mt.Steam:
        return "Steam";
      default:
        return e;
    }
  },
  Ag = "" + new URL("default-avatar-DoKtAENr.png", import.meta.url).href,
  Fg = 10 * 60 * 1e3,
  Hg = (e) => {
    const { onClose: t, onConfirm: r, setBindOpen: n, refreshWeChat: o, isShowAccountBind: a } = e,
      { mapleList: s, currentMaple: l, historyMaples: c } = Bn(),
      {
        selectMaple: d,
        getMapleList: f,
        getHistoryMapleList: u,
        getCurrentMaple: g,
        deleteHistoryMaple: h,
        getCurrentGame: p,
      } = ma(),
      { currentGame: b } = Bn(),
      { getAccountList: v, getCurrentAccount: y } = us(),
      { WeChat: w, Steam: E } = Xr(),
      $ = i.useRef(!1),
      N = i.useRef(void 0),
      M = i.useRef(g);
    M.current = g;
    const R = i.useRef(b?.identify);
    R.current = b?.identify;
    const O = i.useCallback(() => {
        N.current ||
          (N.current = setInterval(() => {
            M.current(R.current);
          }, Fg));
      }, []),
      S = i.useCallback(() => {
        N.current && (clearInterval(N.current), (N.current = void 0));
      }, []);
    i.useEffect(() => {
      if (!l) {
        S();
        return;
      }
      return (
        O(),
        () => {
          S();
        }
      );
    }, [l]);
    const [C, x] = i.useState(),
      [k, T] = i.useState(),
      [I, D] = i.useState([]),
      [j, P] = i.useState(""),
      _ = async () => {
        const V = (await p()).identify;
        (g(V), f(V), u(V));
      },
      B = (H) => s.find((V) => V.id === H),
      G = (H) => {
        const V = H.mapleId ?? H.id;
        return s.find((Q) => Q.id === V);
      },
      L = () => {
        t();
      },
      W = async () => {
        let H = C;
        ((!H || (A && H.zoneId !== +A)) && J.length && (H = J[0]),
          !(H && H.id !== l?.id && !(await d(H, k?.identify))) && (r?.(), t()));
      },
      A = i.useMemo(() => {
        if (j) return j;
        if (C) {
          const H = ji(C);
          if (I.some((Q) => Q.key === H)) return H;
        }
        return I.length ? I[0].key : "";
      }, [j, C, I]),
      J = i.useMemo(() => (A ? s.filter((H) => H.zoneId === +A) : s), [s, A]),
      ue = (H) => {
        const V = c.find((ne) => (ne.mapleId ?? ne.id) === H.target.value);
        if (!V) return;
        const Q = G(V) ?? V,
          q = ji(Q);
        (P(q), x(Q));
      },
      se = (H) => {
        const V = H.target.value;
        if ((P(V), l && l.zoneId === +V)) {
          x(l);
          return;
        }
        const Q = c.map((ne) => G(ne)).find((ne) => ne && ne.zoneId === +V);
        if (Q) {
          x(Q);
          return;
        }
        const q = s.find((ne) => ne.zoneId === +V);
        q && x(q);
      },
      le = (H) => {
        const V = B(H.target.value);
        V && x(V);
      },
      U = (H) => {
        h(H);
      },
      ee = () => {
        (v(), y());
      },
      de = async () => {
        (await o?.(), n?.(!0));
      };
    (i.useEffect(() => {
      _();
    }, []),
      i.useEffect(() => {
        a && ee();
      }, [a]),
      i.useEffect(() => {
        D(ss(s));
      }, [s]),
      i.useEffect(() => {
        if (!$.current) {
          if (l) {
            (x(l), ($.current = !0));
            return;
          }
          if (c.length > 0) {
            const H = c[0],
              V = G(H) ?? H;
            (x(V), ($.current = !0));
            return;
          }
          s.length > 0 && (x(s[0]), ($.current = !0));
        }
      }, [l, s, c]),
      i.useEffect(() => {
        T(b);
      }, [b]));
    const me = (H, V, Q, q, ne) =>
        m.jsxs(Pt, {
          className: F(It.modalServerListItem, ne && It.isDisabled),
          value: H?.id,
          disabled: ne,
          children: [
            m.jsx(Lt, { type: V, text: H?.name, hasShadow: !0 }),
            m.jsx("span", { className: It.tipType, children: Q && "更新" }),
            q &&
              m.jsx("i", {
                className: It.deleteIcon,
                onClick: (ge) => {
                  (ge.stopPropagation(), q(ge));
                },
              }),
          ],
        }),
      Z = (H) => {
        const V = "未绑定",
          Q = H === mt.Wechat,
          q = Q ? "微信账号" : "Steam账号";
        console.log(w, "WeChat---tzx");
        const ne = [w, E].some((Ke) => Ke) ? (Q ? w?.userName : E?.userName || "") : V,
          ge = Q ? w : E;
        return m.jsxs(Xe, {
          size: 28,
          align: "center",
          className: It.bindAccount,
          children: [
            m.jsxs("p", {
              className: "text-white/70 text-[20px] account",
              children: [
                q,
                "：",
                " ",
                ge && m.jsx("img", { src: ge?.avatar || Ag, alt: "avatar" }),
                m.jsx("span", { className: "text-white", children: ne }),
              ],
            }),
            m.jsx(Xe, {
              children: ge
                ? m.jsx(m.Fragment, {
                    children: m.jsx(lr, {
                      type: "third",
                      onClick: async () => {
                        (await o?.(), n?.(!0));
                      },
                      children: "切换账号",
                    }),
                  })
                : m.jsxs(lr, { type: "third", onClick: () => de(), children: ["绑定", zg(H)] }),
            }),
          ],
        });
      };
    return m.jsx(m.Fragment, {
      children: m.jsx(Vo, {
        title: "区服选择",
        width: 880,
        height: 660,
        onModalCancel: L,
        onCancel: L,
        onConfirm: W,
        open: !0,
        children: m.jsxs("div", {
          style: { display: "flex", flexDirection: "column", gap: 32, width: "100%", marginTop: 8 },
          children: [
            m.jsxs("div", {
              className: "flex justify-center gap-8",
              children: [
                m.jsx(Lt, { type: "smooth", text: "流畅", hasShadow: !0 }),
                m.jsx(Lt, { type: "busy", text: "繁忙", hasShadow: !0 }),
                m.jsx(Lt, { type: "full", text: "爆满", hasShadow: !0 }),
                m.jsx(Lt, { type: "maintained", text: "维护", hasShadow: !0 }),
              ],
            }),
            c.length > 0
              ? m.jsxs("div", {
                  style: { display: "flex", flexDirection: "column", gap: 16, width: "100%" },
                  children: [
                    m.jsx("p", {
                      className: It.modalServerTitle,
                      children: m.jsx("span", { className: "title-text", children: "上次登录" }),
                    }),
                    m.jsx(Pt.Group, {
                      style: { width: "100%" },
                      value: C?.id,
                      onChange: ue,
                      children: m.jsx(Qe, {
                        gutter: [8, 8],
                        children: c.map((H) => {
                          const Q = G(H) ?? H,
                            q = H.mapleId ?? H.id;
                          return m.jsx(Ee, { span: 8, children: me(Q, Dr(Q), !1, () => U(H), !1) }, `history-${q}`);
                        }),
                      }),
                    }),
                  ],
                })
              : null,
            m.jsx("div", {
              className: It.mapleListWrapper,
              children: m.jsxs("div", {
                style: { display: "flex", flexDirection: "column", gap: 16, width: "100%" },
                children: [
                  m.jsx("p", {
                    className: It.modalServerTitle,
                    children: m.jsx("span", { className: "title-text", children: "选择大区" }),
                  }),
                  I.length
                    ? m.jsx(Pt.Group, {
                        style: { width: "100%" },
                        value: A,
                        onChange: se,
                        children: m.jsx(Qe, {
                          gutter: [8, 8],
                          wrap: !0,
                          children: I.map((H) =>
                            m.jsx(
                              Ee,
                              {
                                span: 6,
                                children: m.jsx(Pt, {
                                  className: F(It.modalServerListItem, It.zoneItem),
                                  value: H.key,
                                  children: m.jsx("span", { className: It.zoneItemText, children: H.label }),
                                }),
                              },
                              H.key,
                            ),
                          ),
                        }),
                      })
                    : null,
                ],
              }),
            }),
            m.jsxs("div", {
              style: { display: "flex", flexDirection: "column", gap: 16, width: "100%" },
              children: [
                m.jsx("p", {
                  className: It.modalServerTitle,
                  children: m.jsx("span", { className: "title-text", children: "选择服务器" }),
                }),
                m.jsx(Pt.Group, {
                  style: { width: "100%" },
                  value: C?.id,
                  onChange: le,
                  children: m.jsx(Qe, {
                    gutter: [8, 8],
                    wrap: !0,
                    children: J.map((H) => m.jsx(Ee, { span: 6, children: me(H, Dr(H)) }, H?.id)),
                  }),
                }),
              ],
            }),
            a &&
              m.jsxs("div", {
                className: "flex flex-col gap-[4px] pb-[24px]!",
                children: [
                  m.jsx("p", { className: "text-white opacity-70 text-[22px]", children: "选择登录账号" }),
                  Z(mt.Wechat),
                ],
              }),
          ],
        }),
      }),
    });
  },
  Wg = "wechatContainer__9ydHy",
  Gg = "success__favHR",
  Vg = "wechatTips__CENem",
  Ug = "iconSuccess__j3xXa",
  qg = "iconTipSuccess__4MSHt",
  Xg = "isScannedClass__IiXwq",
  Qg = "scanned__N7lzz",
  Vt = {
    wechatContainer: Wg,
    success: Gg,
    wechatTips: Vg,
    iconSuccess: Ug,
    iconTipSuccess: qg,
    isScannedClass: Xg,
    scanned: Qg,
  },
  Yg = (e) => {
    const { wechatData: t, onBind: r, refreshQRCode: n, closeBindModal: o, onWeChatStateChange: a } = e,
      [s, l] = i.useState(Tt.Pending),
      [c, d] = i.useState(!1),
      [f, u] = i.useState(!1),
      [g, h] = i.useState(!1),
      p = i.useRef(null),
      b = async (y) => {
        const { code: w, state: E } = y;
        if ((console.log("wechat bind code", w, "state", E), w)) {
          const $ = await r(w);
          console.log("wechat bind ret", JSON.stringify($));
          const N = $.code === 0 ? Tt.Resolved : Tt.Reject;
          (l(N),
            console.log("wechat QRCodeState", N),
            Hc({ loginResult: $, type: qc.AccountBind, okText: "重试", onModalCancel: () => o(), onOK: () => v() }));
        } else {
          const $ = "code不存在";
          (ht.error({ title: "提示", content: $, feedback: () => Ws({ module: Ms.Login, description: $ }) }),
            console.log("wechat QRCodeState", Tt.Reject),
            l(Tt.Reject));
        }
      };
    (i.useEffect(() => {
      const y = () => {
        p.current && (clearTimeout(p.current), (p.current = null));
      };
      return (
        s === Tt.Resolved
          ? (y(),
            (p.current = setTimeout(() => {
              (o(), y());
            }, 3e3)))
          : y(),
        () => {
          y();
        }
      );
    }, [s]),
      i.useEffect(() => {
        a({ isCancel: c, isScanned: f, isExpired: g, QRCodeState: s });
      }, [f, c, g, s]));
    const v = () => {
      (d(!1), u(!1), n(), l(Tt.Pending));
    };
    if (s === Tt.Resolved)
      return m.jsxs("p", {
        className: Vt.success,
        children: [m.jsx("span", { className: Vt.iconSuccess }), "绑定成功"],
      });
    if (s === Tt.Reject) return m.jsx("p", { className: Vt.success, children: "绑定失败，请重新绑定" });
    if (s === Tt.Pending)
      return m.jsxs("div", {
        className: Vt.wechatContainer,
        children: [
          !c && !f
            ? m.jsxs(m.Fragment, {
                children: [
                  m.jsx("p", { className: "tip1", children: "开始游戏前需绑定微信号" }),
                  m.jsxs("p", {
                    className: "tip2",
                    children: ["请使用", m.jsx("span", { children: "微信扫一扫" }), "完成绑定"],
                  }),
                ],
              })
            : null,
          m.jsx(
            Qc,
            {
              className: F(f && Vt.isScannedClass),
              src: t.uri,
              onWillNavigate: (y, w) => b(w),
              onWeChatStateChange: { onScanned: (y) => u(y), onCancel: (y) => d(y), onExpired: (y) => h(y) },
              isExpired: g,
              style: { width: 238, height: 220 },
              refresh: v,
            },
            t.uri,
          ),
          f
            ? m.jsxs("div", {
                className: F(Vt.wechatTips, Vt.scanned),
                children: [
                  m.jsx("span", { className: Vt.iconTipSuccess }),
                  m.jsx("p", { children: "扫码成功，请在微信中点击【允许】即可绑定" }),
                ],
              })
            : null,
          c
            ? m.jsxs("div", {
                className: Vt.wechatTips,
                children: [
                  m.jsx("p", { children: "你已取消此次登录" }),
                  m.jsx(lr, { type: "primary", onClick: v, children: "重新绑定" }),
                ],
              })
            : null,
        ],
      });
  },
  Jg = 512,
  Zg = (e) => {
    const { isFromSubAccount: t, onClose: r } = e,
      { loginInfo: n } = Kc(),
      { currentMaple: o } = Bn(),
      { getMapleList: a, getCurrentMaple: s, initMapleRefreshListener: l, listenerOpenMaple: c } = ma(),
      { getAccountList: d, getCurrentAccount: f, bindAccount: u, onBindAccountInvalid: g } = us(),
      { WeChat: h, Steam: p } = Xr(),
      [b, v] = i.useState(!1),
      [y, w] = i.useState(!1),
      [E, $] = i.useState(!!t),
      [N, M] = i.useState(null),
      R = i.useRef(null),
      O = i.useRef(!1),
      S = i.useRef(!1),
      C = i.useRef(!1),
      x = i.useRef(!1),
      [k, T] = i.useState(!1),
      I = () => {
        ($(!1),
          r?.(),
          setTimeout(() => {
            C.current = !1;
          }, 100));
      },
      D = () => {
        (v(!1), (O.current = !1), (S.current = !1));
      },
      j = async (U) => {
        const { isOpenedFromSubscribe: ee, isBoundOnCycle: de } = U;
        x.current ||
          (console.log("isNeedStartGame", "isOpenedFromSubscribe", ee, "isBoundOnCycle", de),
          ee && de && ((x.current = !0), await Ba(1), (x.current = !1)));
      },
      P = o ? Dr(o) : void 0,
      _ = async () => {
        (w(!0), await a(), await s(), w(!1));
      },
      B = async () => {
        const U = { isOpenedFromSubscribe: O.current, isBoundOnCycle: S.current };
        D();
        const ee = h || p;
        if ((R.current?.QRCodeState === Tt.Resolved || ee) && !t) {
          await j(U);
          return;
        }
        (await G(), t || (await j(U)));
      },
      G = async () => {
        await ht.confirm({
          title: "提示",
          content: m.jsxs(m.Fragment, {
            children: [
              m.jsxs("p", {
                className: "text-[#FFF8E8] text-[18px]",
                children: [
                  "请先完成 ",
                  m.jsx("span", { className: "text-[#ED383F] text-[18px]", children: "微信绑定" }),
                  " 后再开始游戏",
                ],
              }),
              m.jsx("p", { className: "text-[#fff8e8]/70 text-[18px]", children: "绑定后即可快速启动游戏" }),
            ],
          }),
        });
      },
      L = async (U) => {
        if (U.isCancel) {
          (D(), await ht.confirm({ title: "提示", content: "您拒绝了微信授权，请重试或选择其他登录方式" }));
          return;
        }
        R.current = U;
      },
      W = () => {
        (d(), f());
      },
      A = async (U) => {
        const ee = await u(U);
        return ((S.current = ee.code === 0), ee.code === 0 && W(), ee);
      },
      J = async () => {
        M(await Xc({ enableFastLogin: !1 }));
      };
    (i.useEffect(() => {
      if (n?.channel !== mt.Wechat) {
        T(!1);
        return;
      }
      let U = !1;
      return (
        (async () => {
          const ee = await Ps(),
            de = await Ds(),
            Z = ee.getGameConfig(de.identify).wechatAppId,
            H = ee.getLauncherConfig()?.wechatAppId;
          U || T(Z !== H);
        })(),
        () => {
          U = !0;
        }
      );
    }, [n]),
      i.useEffect(() => {
        J();
      }, [b]),
      i.useEffect(() => {
        const U = window.modules.game.onGameSelect((ee) => {
          cs(ee);
        });
        return () => {
          U();
        };
      }, []),
      i.useEffect(() => {
        t || _();
        const U = l();
        if (t)
          return () => {
            U();
          };
        const ee = c((de) => {
          const { open: me, openBindWeChat: Z, needStartGame: H } = de;
          me ? ($(!0), (C.current = H), Z && ((O.current = H), v(!0))) : (D(), I());
        });
        return () => {
          (U(), ee());
        };
      }, []),
      i.useEffect(() => {
        if (!k) return;
        W();
        const ee = g(() => {
          ht.confirm({
            title: "微信账号已过期",
            content: "是否重新绑定？",
            onOk: () => {
              v(!0);
            },
            okText: "去绑定",
          });
        });
        return () => {
          ee();
        };
      }, [k]));
    const ue = async () => {
        const U = { isBoundOnCycle: S.current, isOpenedFromSubscribe: O.current };
        (M(null), D(), U.isOpenedFromSubscribe && (I(), await j(U)));
      },
      se = async () => {
        (e.onConfirm?.(), C.current && (await Ba(1)));
      },
      le = () =>
        t
          ? null
          : m.jsx("div", {
              className: Gt.btnSltServerWrapper,
              onClick: () => {
                y || ($(!0), oc(1));
              },
              children: y
                ? m.jsx(m.Fragment, { children: m.jsx("i", { className: Gt.iconLoading }) })
                : o
                  ? m.jsxs(m.Fragment, {
                      children: [
                        o?.pingDelay && o?.pingDelay !== Jg
                          ? m.jsxs("span", {
                              className: F(Gt.mappleTime, {
                                [Gt.isSmooth]: P === "smooth",
                                [Gt.isBusy]: P === "busy",
                                [Gt.isFull]: P === "full",
                                [Gt.isMaintained]: P === "maintained",
                              }),
                              children: [o.pingDelay, "ms"],
                            })
                          : null,
                        m.jsx("span", { className: Gt.buttonMapleText, children: o.name }),
                      ],
                    })
                  : m.jsx(m.Fragment, {
                      children: m.jsx("span", { className: Gt.buttonMapleText, children: "区服选择" }),
                    }),
            });
    return m.jsxs(m.Fragment, {
      children: [
        le(),
        E && m.jsx(Hg, { isShowAccountBind: k, onConfirm: se, onClose: () => I(), setBindOpen: v, refreshWeChat: J }),
        k &&
          m.jsx(Vo, {
            width: 720,
            height: 438,
            open: b,
            footer: !1,
            onModalCancel: B,
            title: "绑定微信账号",
            children: m.jsx("div", {
              className: "w-full overflow-hidden items-center justify-center gap-4",
              children:
                N &&
                m.jsx(Yg, { closeBindModal: ue, wechatData: N, onBind: A, refreshQRCode: J, onWeChatStateChange: L }),
            }),
          }),
      ],
    });
  },
  eh = {
    gameList: [],
    gameCollection: new Map(),
    currentGame: void 0,
    gameModals: {
      error: null,
      path: null,
      upgrade: null,
      fix: !1,
      common: null,
      downloadErrGameRunning: null,
      autoUpgrade: !1,
      autoPreDownload: !1,
      locateGame: null,
      gameStartErrorCustom: null,
      secondVerify: null,
      fixModeSelect: !1,
      agreement: null,
    },
    isCollection: !1,
    openMapleInfoAfterSelectGame: void 0,
    defaultGame: void 0,
  },
  th = zr(() => eh),
  Di = (e) => Symbol.iterator in e,
  Bi = (e) => "entries" in e,
  _i = (e, t) => {
    const r = e instanceof Map ? e : new Map(e.entries()),
      n = t instanceof Map ? t : new Map(t.entries());
    if (r.size !== n.size) return !1;
    for (const [o, a] of r) if (!n.has(o) || !Object.is(a, n.get(o))) return !1;
    return !0;
  },
  nh = (e, t) => {
    const r = e[Symbol.iterator](),
      n = t[Symbol.iterator]();
    let o = r.next(),
      a = n.next();
    for (; !o.done && !a.done;) {
      if (!Object.is(o.value, a.value)) return !1;
      ((o = r.next()), (a = n.next()));
    }
    return !!o.done && !!a.done;
  };
function rh(e, t) {
  return Object.is(e, t)
    ? !0
    : typeof e != "object" ||
        e === null ||
        typeof t != "object" ||
        t === null ||
        Object.getPrototypeOf(e) !== Object.getPrototypeOf(t)
      ? !1
      : Di(e) && Di(t)
        ? Bi(e) && Bi(t)
          ? _i(e, t)
          : nh(e, t)
        : _i({ entries: () => Object.entries(e) }, { entries: () => Object.entries(t) });
}
function oh(e) {
  const t = oe.useRef(void 0);
  return (r) => {
    const n = e(r);
    return rh(t.current, n) ? t.current : (t.current = n);
  };
}
const ah = "helperContent__qNhzH",
  ih = "helperModalTab__c8LKm",
  lh = "pureMode__vbk4z",
  sh = "pureModeActive__-eRw7",
  ch = "disableIcon__0Atxj",
  hn = { helperContent: ah, helperModalTab: ih, pureMode: lh, pureModeActive: sh, disableIcon: ch },
  $r = ["Ctrl", "Shift", "Alt", "Meta"],
  dn = ({
    value: e,
    onChange: t,
    onSubmit: r,
    onClear: n,
    minLimit: o = 1,
    maxLimit: a,
    requiredModifiers: s = [],
    forbiddenModifiers: l = [],
    clearKeys: c = ["Backspace"],
    cancelKeys: d = ["Escape"],
    updateMode: f = "keyup",
    delimiter: u = "+",
    clearOnFocus: g = !1,
    errorAutoClean: h = !0,
    shiftTransform: p = !1,
    numpadAsRaw: b = !1,
    keyUpDelay: v = 150,
    submitTimeoutMs: y = 8e3,
    disabled: w = !1,
    showErrorText: E = !0,
    showTooltip: $ = !0,
    placeholder: N = "请输入快捷键",
    externalError: M,
    messages: R,
    className: O,
    inputClassName: S,
    errorTextClassName: C,
  }) => {
    const [x, k] = i.useState(!1),
      [T, I] = i.useState({ displayValue: e, tempKeys: [], localError: "" }),
      { displayValue: D, tempKeys: j, localError: P } = T,
      _ = i.useRef(new Set()),
      B = i.useRef(null),
      G = i.useRef(T);
    G.current = T;
    const L = o !== void 0 && a !== void 0 && o < a,
      W = i.useRef({ required: hr(s), forbidden: hr(l) }),
      A = fh(s, o, a);
    (i.useEffect(() => {
      W.current = { required: hr(s), forbidden: hr(l) };
    }, [s, l]),
      i.useEffect(() => {
        A && I((te) => ({ ...te, localError: A }));
      }, [A]),
      i.useEffect(() => {
        w && I((te) => ({ ...te, localError: "" }));
      }, [w]),
      i.useEffect(() => {
        (I((te) => ({ displayValue: e, tempKeys: [], localError: M ? te.localError : "" })),
          _.current.clear(),
          B.current && (clearTimeout(B.current), (B.current = null)));
      }, [e]));
    const J = async (te) => {
        if ((te.preventDefault(), te.stopPropagation(), x || A || w)) return;
        const re = Nr(te.key);
        if (d.map((fe) => Nr(fe)).includes(re)) {
          Z();
          return;
        }
        if (c.map((fe) => Nr(fe)).includes(re)) {
          const { required: fe } = W.current;
          fe.length > 0 ? ue() : (me(), n ? n() : await ee([]));
          return;
        }
        (P !== "" && P !== "" && h && (["按键数量低于最小限制"].includes(P) || ue()),
          vh(te, p, b).forEach((fe) => _.current.add(fe)));
        const He = Array.from(_.current),
          { required: We, forbidden: Ae } = W.current,
          we = uh(He, We),
          ce = ph(we, We, Ae, o, a),
          Y = !ce && t ? t(we) : null,
          be = ce || Y || "";
        if ((I((fe) => ({ ...fe, displayValue: we.join(u), localError: be })), be && be !== "")) return;
        const ze = po(we, o, a),
          De = !go(we.join(u), e);
        ze && De
          ? f === "keyup"
            ? L
              ? I((fe) => ({ ...fe, tempKeys: we }))
              : await ee(we)
            : I((fe) => ({ ...fe, tempKeys: we }))
          : L && De && I((fe) => ({ ...fe, tempKeys: we }));
      },
      ue = () => {
        g ? me() : de();
      },
      se = () => {
        !L ||
          f !== "keyup" ||
          x ||
          w ||
          (B.current && clearTimeout(B.current),
          (B.current = setTimeout(
            () => {
              const { tempKeys: te, localError: re } = G.current;
              te.length > 0 && re === "" && po(te, o, a) && !go(te.join(u), e) && ee(te);
            },
            Math.min(1e3, Math.max(0, Number(v) || 150)),
          )));
      };
    i.useEffect(
      () => () => {
        B.current && clearTimeout(B.current);
      },
      [],
    );
    const le = () => {
        if (g) me();
        else {
          const { required: te } = W.current;
          (_.current.clear(),
            I((re) => ({ ...re, displayValue: te.length > 0 ? te.join(u) : re.displayValue, tempKeys: [] })));
        }
      },
      U = async () => {
        B.current && (clearTimeout(B.current), (B.current = null));
        const te = f === "blur" && j.length > 0 && P === "",
          re = L && f === "keyup" && j.length > 0 && P === "" && po(j, o, a) && !go(j.join(u), e);
        te || re ? await ee(j) : g && Z();
      },
      ee = async (te) => {
        k(!0);
        try {
          const re = te.map((he) => he.toUpperCase()),
            ve = await Promise.race([
              r(re.join(u), re),
              y > 0 ? new Promise((he, Ie) => setTimeout(() => Ie(new Error("timeout")), y)) : new Promise(() => {}),
            ]);
          if (ve && typeof ve == "string") {
            I((he) => ({ ...he, localError: ve }));
            return;
          }
          (_.current.clear(), I((he) => ({ ...he, tempKeys: [] })));
        } catch (re) {
          const ve = re instanceof Error ? re.message : "快捷键注册失败";
          (I((he) => ({ ...he, localError: ve === "timeout" ? (R?.failed ?? "提交超时") : ve })),
            console.error("快捷键注册失败:", re));
        } finally {
          k(!1);
        }
      },
      de = () => {
        const { required: te } = W.current;
        (_.current.clear(),
          te.length > 0
            ? (te.forEach((re) => _.current.add(re)), I({ displayValue: te.join(u), tempKeys: [], localError: "" }))
            : I((re) => ({ ...re, tempKeys: [], localError: "" })));
      },
      me = () => {
        (_.current.clear(), I({ displayValue: "", tempKeys: [], localError: "" }));
      },
      Z = () => {
        (_.current.clear(), I({ displayValue: e, tempKeys: [], localError: "" }));
      },
      H = M || P,
      V = (H && H !== "") || A,
      Q = E && V,
      ne = (() => {
        if (M) return M;
        if (A) return R?.configInvalid ?? "配置错误：按键数量限制配置错误";
        if (P !== "" && P !== "")
          switch (P) {
            case "不支持该修饰键":
              return R?.forbiddenKey ?? "不支持该修饰键";
            case "缺少必需的修饰键":
              return R?.missingRequired ?? "缺少必需的修饰键";
            case "按键数量超出最大限制":
              return R?.exceedMaxLimit ?? "按键数量超出最大限制";
            case "按键数量低于最小限制":
              return R?.belowMinLimit ?? "按键数量低于最小限制";
            default:
              return P;
          }
        return "";
      })(),
      { required: ge, forbidden: Ke } = W.current,
      X = (() => {
        const te = yh(o, a),
          re = ge.length > 0 ? `快捷键格式：${ge.join(u)}+字母/数字等${te}` : "",
          ve = Ke.length > 0 ? `（不支持${Ke.join("、")}）` : "";
        return !re && !ve ? `快捷键设置${te ? `：${te}` : ""}` : `${re}${ve}`;
      })();
    return m.jsxs(Xe, {
      direction: "horizontal",
      className: F(O),
      children: [
        m.jsx(Sn, {
          placement: "top",
          title: $ && X,
          children: m.jsx("span", {
            children: m.jsx(na, {
              spinning: x,
              indicator: m.jsx(al, { spin: !0 }),
              size: "small",
              children: m.jsx(or, {
                size: "small",
                className: F(S, "w-full", V && "border! border-[#f53f3f]!"),
                disabled: x || w,
                value: D.toUpperCase(),
                placeholder: N,
                onKeyDown: J,
                onKeyUp: se,
                onFocus: le,
                onBlur: U,
              }),
            }),
          }),
        }),
        Q && m.jsx("span", { className: F("text-[#F53F3F] text-[12px] font-bold", C), children: ne }),
      ],
    });
  },
  on = {
    " ": "Space",
    ArrowUp: "↑",
    ArrowDown: "↓",
    ArrowLeft: "←",
    ArrowRight: "→",
    Enter: "Enter",
    Tab: "Tab",
    Delete: "Del",
    Insert: "Ins",
    Home: "Home",
    End: "End",
    PageUp: "PgUp",
    PageDown: "PgDn",
    Escape: "Esc",
    Minus: "-",
    Equal: "=",
    Backquote: "`",
    Backslash: "\\",
    BracketLeft: "[",
    BracketRight: "]",
    Semicolon: ";",
    Quote: "'",
    Comma: ",",
    Period: ".",
    Slash: "/",
    NumpadAdd: "Num+",
    NumpadSubtract: "Num-",
    NumpadMultiply: "Num*",
    NumpadDivide: "Num/",
    NumpadDecimal: "Num.",
    NumpadEnter: "Enter",
  },
  Li = {
    Minus: "_",
    Equal: "+",
    Backquote: "~",
    Backslash: "|",
    BracketLeft: "{",
    BracketRight: "}",
    Semicolon: ":",
    Quote: '"',
    Comma: "<",
    Period: ">",
    Slash: "?",
  },
  dh = { 1: "!", 2: "@", 3: "#", 4: "$", 5: "%", 6: "^", 7: "&", 8: "*", 9: "(", 0: ")" },
  Nr = (e) => (/^F\d{1,2}$/.test(e) ? e.toUpperCase() : on[e] ? on[e] : e.length === 1 ? e.toUpperCase() : e),
  hr = (e) => e.map((t) => t.charAt(0).toUpperCase() + t.slice(1).toLowerCase()),
  uh = (e, t) => {
    const r = [],
      n = [],
      o = [];
    return (
      e.forEach((a) => {
        const s = a.toUpperCase(),
          l = t.some((d) => d.toUpperCase() === s),
          c = $r.some((d) => d.toUpperCase() === s);
        l ? r.push(a) : c ? n.push(a) : o.push(a);
      }),
      r.sort((a, s) => {
        const l = t.findIndex((d) => d.toUpperCase() === a.toUpperCase()),
          c = t.findIndex((d) => d.toUpperCase() === s.toUpperCase());
        return l - c;
      }),
      n.sort((a, s) => {
        const l = $r.findIndex((d) => d.toUpperCase() === a.toUpperCase()),
          c = $r.findIndex((d) => d.toUpperCase() === s.toUpperCase());
        return l - c;
      }),
      [...r, ...n, ...o]
    );
  },
  fh = (e, t, r) =>
    t === void 0 && r === void 0
      ? null
      : (r !== void 0 && t !== void 0 && (r < t || t < e.length)) ||
          (t !== void 0 && t < e.length) ||
          (r !== void 0 && r < e.length)
        ? "配置错误：按键数量限制配置错误"
        : null,
  mh = [...$r].map((e) => e.toUpperCase()),
  vr = (e) => mh.includes(e.toUpperCase()),
  ph = (e, t, r, n, o) =>
    r.some((l) => e.some((c) => c.toUpperCase() === l.toUpperCase()))
      ? "不支持该修饰键"
      : o !== void 0 && e.length > o
        ? "按键数量超出最大限制"
        : n !== void 0 && e.length < n
          ? "按键数量低于最小限制"
          : (n === void 0 || e.length >= n) && !t.every((c) => e.some((d) => d.toUpperCase() === c.toUpperCase()))
            ? "缺少必需的修饰键"
            : null,
  br = (e, t) => {
    t && !e.includes(t) && e.push(t);
  },
  gh = (e) => {
    if (e.startsWith("Digit")) {
      const t = e.replace("Digit", "");
      return dh[t] || t;
    }
    return e.startsWith("Key")
      ? e.replace("Key", "").toUpperCase()
      : /^Numpad\d$/.test(e)
        ? e.replace("Numpad", "Num")
        : e.startsWith("Numpad") && on[e]
          ? on[e]
          : Li[e]
            ? Li[e]
            : on[e]
              ? on[e]
              : e.replace("Digit", "").replace("Key", "").toUpperCase();
  },
  hh = new Set([
    "Control",
    "Shift",
    "Alt",
    "AltGraph",
    "Meta",
    "OS",
    "Hyper",
    "Super",
    "NumLock",
    "ScrollLock",
    "Fn",
    "FnLock",
    "Dead",
    "Unidentified",
  ]),
  vh = (e, t = !0, r = !1) => {
    const n = [];
    if (
      (e.ctrlKey && n.push("Ctrl"),
      e.shiftKey && n.push("Shift"),
      e.altKey && n.push("Alt"),
      e.metaKey && n.push("Meta"),
      e.key !== "Process" && hh.has(e.key))
    )
      return n;
    const o = e.code;
    return (
      o.startsWith("Numpad")
        ? br(n, r ? bh(o) : _o(o))
        : e.shiftKey && t
          ? br(n, gh(o))
          : e.key === "Process" || (!t && e.shiftKey)
            ? br(n, _o(o))
            : br(n, Nr(e.key)),
      n
    );
  },
  Ki = {
    NumpadAdd: "+",
    NumpadSubtract: "-",
    NumpadMultiply: "*",
    NumpadDivide: "/",
    NumpadDecimal: ".",
    NumpadEnter: "Enter",
  },
  bh = (e) => (/^Numpad\d$/.test(e) ? e.replace("Numpad", "") : Ki[e] ? Ki[e] : _o(e)),
  _o = (e) =>
    /^F\d{1,2}$/.test(e)
      ? e.toUpperCase()
      : e.startsWith("Digit")
        ? e.replace("Digit", "")
        : e.startsWith("Key")
          ? e.replace("Key", "").toUpperCase()
          : /^Numpad\d$/.test(e)
            ? e.replace("Numpad", "Num")
            : on[e]
              ? on[e]
              : e,
  po = (e, t, r) =>
    t === void 0 && r === void 0 ? !0 : !((t !== void 0 && e.length < t) || (r !== void 0 && e.length > r)),
  go = (e, t) => (e ?? "").toUpperCase() === (t ?? "").toUpperCase(),
  yh = (e, t) =>
    e === void 0 && t === void 0
      ? ""
      : e !== void 0 && t !== void 0
        ? e === t
          ? `（需要${e}个按键）`
          : `（${e}-${t}个按键）`
        : e !== void 0
          ? `（至少${e}个按键）`
          : t !== void 0
            ? `（最多${t}个按键）`
            : "",
  xh = "gameAccount__sWTBn",
  Sh = "startGameDisable__w42kH",
  Ch = "iconDisabled__WU-x9",
  wh = "iconChannel__4M-iy",
  $h = "iconQQ__IctpR",
  Nh = "iconWechat__I6FDc",
  In = { gameAccount: xh, startGameDisable: Sh, iconDisabled: Ch, iconChannel: wh, iconQQ: $h, iconWechat: Nh },
  Eh = "" + new URL("icon-default-user-avatar-BsxKX3e3.png", import.meta.url).href,
  Ih = i.memo((e) => {
    const { account: t, inGame: r, onRemove: n, removable: o = !1, loading: a, disabled: s = !1 } = e,
      l = () => {
        a || e.onEnter();
      },
      c = (f) => {
        switch (f) {
          case mt.QQ:
            return In.iconQQ;
          case mt.Wechat:
            return In.iconWechat;
          default:
            return "";
        }
      },
      d = t.avatar || Eh;
    return m.jsx("div", {
      className: In.gameAccount,
      children: m.jsxs("div", {
        className: F("account", s ? "disabled" : ""),
        children: [
          m.jsx("div", {
            className: "account-box",
            children: r
              ? m.jsxs(m.Fragment, {
                  children: [
                    m.jsx("img", { className: "account-img", src: d, alt: t?.userName }),
                    m.jsx("p", { className: "text", children: "游戏中" }),
                  ],
                })
              : m.jsxs(m.Fragment, {
                  children: [
                    m.jsx("img", { className: "account-img", src: d, alt: t?.userName }),
                    m.jsx("span", { className: F(In.iconChannel, c(t.channel)) }),
                    s
                      ? m.jsxs("div", {
                          className: In.startGameDisable,
                          children: [
                            o && m.jsx("i", { className: "account-remove-icon", onClick: n }),
                            m.jsx("span", { className: In.iconDisabled }),
                          ],
                        })
                      : m.jsxs("div", {
                          className: "account-mask",
                          children: [
                            o && m.jsx("i", { className: "account-remove-icon", onClick: n }),
                            m.jsx("p", {
                              className: "mask-text",
                              onClick: () => {
                                s || l();
                              },
                              children: "进入游戏",
                            }),
                          ],
                        }),
                  ],
                }),
          }),
          m.jsx("div", { className: "account-id", title: Ta(t), children: Ta(t) }),
        ],
      }),
    });
  }),
  kh = "accountGrid__thak8",
  Rh = "accountGridItem__qHDIG",
  jh = "addBtn__Apt97",
  Oh = "subText__5RCev",
  Jn = { accountGrid: kh, accountGridItem: Rh, addBtn: jh, subText: Oh },
  Th = {
    gameStatus: null,
    gameProgress: null,
    waitingDownload: !1,
    gameModals: {
      error: null,
      path: null,
      upgrade: null,
      fix: !1,
      common: null,
      downloadErrGameRunning: null,
      autoUpgrade: !1,
      autoPreDownload: !1,
      locateGame: null,
      gameStartErrorCustom: null,
      secondVerify: null,
      fixModeSelect: !1,
    },
    preDownloadStatus: null,
    preDownloadProgress: null,
    waitingPreDownload: !1,
    preVersionInfo: null,
    isGameRunning: !1,
    hasGameRunning: !1,
    waitingGameRunning: !1,
    isGameStarting: !1,
    autoInstallAfterMigrate: !1,
    migrateProgress: null,
    isLocatingGame: !1,
  },
  Mh = zr(() => Th),
  Ph = (e) => {
    const { gameCollectionSize: t, collectionGameStatus: r } = th(
        oh((C) => {
          const x = ic(C.currentGame),
            k = C.gameCollection.get(x)?.gameStatus;
          return { gameCollectionSize: C.gameCollection.size, collectionGameStatus: k };
        }),
      ),
      n = Mh((C) => C.gameStatus),
      [o, a] = i.useState([]),
      [s, l] = i.useState([]),
      [c, d] = i.useState([]),
      [f, u] = i.useState(!1),
      g = i.useRef(!1),
      [h, p] = i.useState(void 0),
      { showGameStatus: b = !1 } = e || {},
      v = i.useMemo(() => (typeof h != "boolean" ? null : h || t > 0 ? (r ?? null) : (n ?? null)), [r, n, h, t]),
      y = i.useRef(v);
    i.useEffect(() => {
      y.current = v;
    }, [v]);
    const w = async (C) => {
        const x = await window.modules.game.getCurrentGame(),
          k = await window.modules.gameLogin.unBindAccount(x.identify, C.openid);
        (console.log("[useSubAccount] un bind account", "account is ", JSON.stringify(C), "ret", JSON.stringify(k)),
          k.code !== 0 ? await ht.info({ title: "提示", content: k.msg || "游戏账号删除失败，请重试" }) : await N());
      },
      E = async (C, x) => {
        if (v !== il.Ready) {
          console.log("[useSubAccount] game is not ready.");
          return;
        }
        if (g.current) {
          window.infras.window.invokeWindowMethod(Ir.Main, kn.GameInstanceStillStarting, [
            {
              loginResult: { loginInfo: { openid: C.openid, channel: C.channel, userName: C.userName } },
              isSubAccount: C.isSubAccount,
            },
          ]);
          return;
        }
        ((g.current = !0),
          u(!0),
          console.log("[useSubAccount] start game with account.", JSON.stringify(C), x),
          console.log("[useSubAccount] ", x),
          await window.infras.window.invokeWindowMethod(Ir.Main, kn.WaitStartGame, [
            {
              loginResult: { loginInfo: { openid: C.openid, channel: C.channel, userName: C.userName, qqUin: C.uin } },
              mapleId: x,
              isSubAccount: C.isSubAccount,
            },
          ]),
          u(!1),
          (g.current = !1));
      },
      $ = async () => {
        const C = await window.modules.game.getCurrentGame();
        let x = await window.modules.gameLogin.getAccountList(C.identify);
        (Pa() || (x = x.filter((k) => !k.isTemporaryAccount)),
          console.log("[useSubAccount] getAccountList", JSON.stringify(x)),
          a(x));
      },
      N = async () => {
        const C = await window.modules.game.getCurrentGame();
        let x = await window.modules.gameLogin.getSubAccountList(C.identify);
        Pa() || (x = x.filter((I) => !I.isTemporaryAccount));
        const k = Xi?.login?.maxSubAccountCount,
          T = x.slice(0, k);
        (console.log("[useSubAccount] getSubAccountList", JSON.stringify(T)), l(T));
      },
      M = async () => {
        let C = [];
        if (b) {
          const x = await window.modules.game.getCurrentGame();
          C = await window.modules.game.getRunningInstances(x.identify);
        }
        (console.log("[useSubAccount] getRunningInstances", JSON.stringify(C)), d(C));
      },
      R = (C) => {
        const { onGameStarted: x, onGameExited: k } = window.modules.game;
        return b ? [x(C), k(C)] : [];
      },
      O = () => {
        (M(), $(), N());
      },
      S = () => {
        (console.log("[useSubAccount] start init listener"), O());
        const C = window.modules.game.onGameSelect(() => {
            O();
          }),
          x = window.infras.eventBus.subscribe(sr.SubAccount, async (I) => {
            I.event === kn.WaitVerify &&
              (console.log("[useSubAccount] SubAccountMessageType.WaitVerify received, refresh sub account list"), O());
          }),
          k = async () => {
            O();
          };
        Ma.on(kn.GameStartFailed, k);
        const T = R(M);
        return () => {
          (console.log("[useSubAccount] unregister listener"),
            [C].forEach((I) => {
              I();
            }),
            x(),
            Ma.off(kn.GameStartFailed, k),
            T.forEach((I) => I()));
        };
      };
    return (
      i.useEffect(() => {
        ac().then(p);
      }, []),
      {
        runningAccountList: c,
        accountList: o,
        subAccountList: s,
        startGameLoading: f,
        currentGameStatus: v,
        initSubAccount: S,
        unBindAccount: w,
        refreshSubAccount: O,
        startGameWithSubAccount: E,
      }
    );
  },
  Dh = () => {
    const [e, t] = i.useState(!0),
      r = i.useRef(),
      n = async () => {
        (await window.infras.window.getWindows(Ir.SubAccount)).length
          ? t(!1)
          : (r.current = window.infras.eventBus.subscribe(sr.SubAccount, (a) => {
              a.event === "sub-account-init-done" && t(!1);
            }));
      };
    return (
      i.useEffect(
        () => (
          n(),
          () => {
            r.current?.();
          }
        ),
        [],
      ),
      { isSubAccountInitLoading: e, startInitSubAccount: Gs }
    );
  },
  Bh = "modalServerTitle__lWQ9k",
  _h = "modalServerListItem__TRpzb",
  Lh = "tipType__3Mj1q",
  Kh = "mapleListWrapper__Ie-Up",
  zh = "zoneItem__l8nYv",
  Ah = "zoneItemText__vh7BJ",
  en = {
    modalServerTitle: Bh,
    modalServerListItem: _h,
    tipType: Lh,
    mapleListWrapper: Kh,
    zoneItem: zh,
    zoneItemText: Ah,
  };
function Fh(e) {
  const { mapleList: t } = Bn(),
    { getMapleList: r, getHistoryMapleList: n, getCurrentGame: o } = ma(),
    [a, s] = i.useState(),
    [l, c] = i.useState([]),
    [d, f] = i.useState(""),
    u = async () => {
      try {
        const $ = ss(t);
        c($);
        const N = await window.utils.electronStore.storeGet(e.storeKey);
        if ((console.log(`[initHistory]-hisMaple：${JSON.stringify(N)}`), N)) {
          const M = $.find((O) => Number(O.key) === Number(N.zoneId)),
            R = t.find((O) => O.id === N.id);
          (M && f(M.key),
            console.log(`[initHistory]-zone:${JSON.stringify(M)}, maple:${JSON.stringify(R)}`),
            R && s(R));
        } else {
          const M = $[0]?.key;
          f(M);
          const R = t.find((O) => O.zoneId === +M);
          R && s(R);
        }
      } catch ($) {
        console.error("initHistory error:", $);
      }
    };
  (i.useEffect(() => {
    g();
  }, []),
    i.useEffect(() => {
      u();
    }, [e.storeKey, t]));
  const g = async () => {
      const N = (await o()).identify;
      (r(N), n(N));
    },
    h = ($) => t.find((N) => N.id === $),
    p = () => {
      (e.onClose(), f(""), s(void 0));
    },
    b = async () => {
      a && (e.onConfirm(a), f(""), s(void 0));
    },
    v = i.useMemo(() => (d ? t.filter(($) => $.zoneId === +d) : t), [t, d]),
    y = ($) => {
      const N = $.target.value;
      f(N);
      const M = t.find((R) => R.zoneId === +N);
      M && s(M);
    },
    w = ($) => {
      const N = h($.target.value);
      N && s(N);
    },
    E = ($, N, M, R, O) =>
      m.jsxs(Pt, {
        className: F(en.modalServerListItem, O),
        value: $?.id,
        disabled: O,
        children: [
          R,
          m.jsx(Lt, { type: N, text: $?.name, hasShadow: !0 }),
          m.jsx("span", { className: en.tipType, children: M }),
        ],
      });
  return m.jsx(m.Fragment, {
    children: m.jsx(Vo, {
      title: "区服选择",
      width: 880,
      height: 660,
      onModalCancel: p,
      onCancel: p,
      onConfirm: b,
      open: !0,
      children: m.jsxs("div", {
        style: { display: "flex", flexDirection: "column", gap: 32, width: "100%", marginTop: 8 },
        children: [
          m.jsxs("div", {
            className: "flex justify-center gap-8",
            children: [
              m.jsx(Lt, { type: "smooth", text: "流畅", hasShadow: !0 }),
              m.jsx(Lt, { type: "busy", text: "繁忙", hasShadow: !0 }),
              m.jsx(Lt, { type: "full", text: "爆满", hasShadow: !0 }),
              m.jsx(Lt, { type: "maintained", text: "维护", hasShadow: !0 }),
            ],
          }),
          m.jsx("div", {
            className: en.mapleListWrapper,
            children: m.jsxs("div", {
              style: { display: "flex", flexDirection: "column", gap: 16, width: "100%" },
              children: [
                m.jsx("p", {
                  className: en.modalServerTitle,
                  children: m.jsx("span", { className: "title-text", children: "选择大区" }),
                }),
                l.length
                  ? m.jsx(Pt.Group, {
                      style: { width: "100%" },
                      value: d,
                      onChange: y,
                      children: m.jsx(Qe, {
                        gutter: [8, 8],
                        wrap: !0,
                        children: l.map(($) =>
                          m.jsx(
                            Ee,
                            {
                              span: 6,
                              children: m.jsx(Pt, {
                                className: F(en.modalServerListItem, en.zoneItem),
                                value: $.key,
                                children: m.jsx("span", { className: en.zoneItemText, children: $.label }),
                              }),
                            },
                            $.key,
                          ),
                        ),
                      }),
                    })
                  : null,
              ],
            }),
          }),
          m.jsxs("div", {
            style: { display: "flex", flexDirection: "column", gap: 16, width: "100%" },
            children: [
              m.jsx("p", {
                className: en.modalServerTitle,
                children: m.jsx("span", { className: "title-text", children: "选择服务器" }),
              }),
              m.jsx(Pt.Group, {
                style: { width: "100%" },
                value: a?.id,
                onChange: w,
                children: m.jsx(Qe, {
                  gutter: [8, 8],
                  wrap: !0,
                  children: v.map(($) => m.jsx(Ee, { span: 6, children: E($, Dr($)) }, $?.id)),
                }),
              }),
            ],
          }),
        ],
      }),
    }),
  });
}
const Hh = "question__yIbFz",
  Wh = "tooltip__UMTHM",
  zi = { question: Hh, tooltip: Wh },
  st = (e) => {
    const { content: t, tooltipClassName: r, title: n, placement: o = "bottom", showArrow: a = !1, ...s } = e;
    return m.jsx(Sn, {
      classNames: { root: F("c-antd-tooltip is-default", zi.tooltip, r) },
      title: n ?? "",
      placement: o,
      showArrow: a,
      ...s,
      children: t ?? m.jsx(zc, { className: zi.question }),
    });
  },
  Gh = ({ loginState: e, settings: t, onValuesChange: r, onRegisterShortcut: n, activeTabKey: o }) => {
    const a = e?.loginInfo,
      { syncEnabled: s, syncHotkey: l, pureModeEnabled: c } = t,
      [d, f] = i.useState(!1),
      [u, g] = i.useState(!1),
      [h, p] = i.useState(null),
      b = i.useContext(Uo),
      { isSubAccountInitLoading: v, startInitSubAccount: y } = Dh(),
      {
        accountList: w,
        subAccountList: E,
        runningAccountList: $,
        currentGameStatus: N,
        initSubAccount: M,
        startGameWithSubAccount: R,
        unBindAccount: O,
        refreshSubAccount: S,
      } = Ph({ showGameStatus: !0 }),
      { currentMaple: C } = Bn(),
      x = Xi?.login?.maxSubAccountCount,
      k = N === il.Ready,
      T = (L) => {
        r({ syncEnabled: L });
      },
      I = (L) => (L === mt.QQ ? "QQ" : "微信"),
      D = async (L) => {
        if (
          await ht.confirm({
            title: "解除绑定",
            content: m.jsxs(Xe, {
              direction: "vertical",
              size: 8,
              children: [
                m.jsx("p", { children: "确认解除绑定吗？" }),
                m.jsxs("span", { className: Jn.subText, children: ["账号：", L.userName, "（", I(L.channel), "）"] }),
              ],
            }),
            cancelText: "取消",
            getContainer: b,
          })
        ) {
          const A = await window.modules.game.getCurrentGame(),
            J = (await window.modules.gameLogin.getGameOpenId(A.identify, L.openid)) || "";
          (Wc({ Para1: J || L.uin || L.openid }), await O(L), await S());
        }
      };
    i.useEffect(() => {
      y();
      const L = M();
      return (
        window.infras.window.registerWindowMethod(kn.SubMaple, async (W) => {
          (console.log(`registerWindowMethod:[SubAccountMessageType.SubMaple], arg: ${JSON.stringify(W)}`),
            f(!0),
            p({
              openid: W[0].openid,
              userName: W[0].userName || "",
              channel: W[0].channel,
              useLauncherLoginState: !1,
              isBoundAccount: !1,
              isSubAccount: W[0].isSubAccount ?? !0,
            }));
        }),
        () => {
          L();
        }
      );
    }, []);
    const j = i.useMemo(() => Array.from({ length: c ? 1 : x - E.length }, (L, W) => W), [x, E, c]),
      P = (L, W) => {
        const A = $.map((J) => J.openId);
        return L.map((J) =>
          m.jsx(
            "div",
            {
              className: Jn.accountGridItem,
              children: m.jsx(Ih, {
                loading: v,
                account: J,
                inGame: A.includes(J.openid),
                removable: W === "sub",
                disabled: !k,
                onEnter: async () => {
                  if (k)
                    if ((p(J), W === "sub")) f(!0);
                    else {
                      if (!C) {
                        g(!0);
                        return;
                      }
                      await R(J, C.id);
                    }
                },
                onRemove: async () => await D(J),
              }),
            },
            J.openid,
          ),
        );
      },
      _ = () => {
        if (!d || !h) return;
        const L = `${Bs.SubHistoryMaple}_${_s().GAME}_${a?.openid}_${h.openid}`;
        return m.jsx(Fh, {
          onClose: () => {
            (f(!1), p(null));
          },
          storeKey: L,
          onConfirm: async (W) => {
            h && (f(!1), await R(h, W.id), window.utils.electronStore.storeSet(L, W), p(null));
          },
        });
      },
      B = () => {
        if (u)
          return m.jsx(Zg, {
            onClose: () => {
              (g(!1), p(null));
            },
            onConfirm: async () => {
              h && (await R(h, C?.id), g(!1), p(null));
            },
            isFromSubAccount: !0,
          });
      },
      G = () =>
        m.jsx(bn, {
          content:
            !c && v
              ? m.jsxs(Xe, {
                  size: 16,
                  align: "center",
                  children: [
                    m.jsx("img", { className: "w-[30px] h-[30px] pt-[3px]!", src: Vc, alt: "loading..." }),
                    m.jsx("h6", { className: "font-normal pt-[6px]!", children: "点击账号进入游戏" }),
                  ],
                })
              : m.jsxs("div", {
                  className: "flex flex-col gap-4 w-full",
                  children: [
                    m.jsx("h4", { children: "点击账号进入游戏" }),
                    m.jsxs("div", {
                      className: Jn.accountGrid,
                      children: [
                        P(c ? [] : w, "main"),
                        P(c ? [] : E, "sub"),
                        j.length > 0
                          ? j.map((L) =>
                              m.jsx(
                                "div",
                                {
                                  className: Jn.accountGridItem,
                                  children: m.jsx("div", { className: Jn.addBtn, onClick: Vs }),
                                },
                                L,
                              ),
                            )
                          : null,
                      ],
                    }),
                  ],
                }),
        });
    return m.jsxs(m.Fragment, {
      children: [
        m.jsx(_n, {
          contentMain: m.jsxs("div", {
            className: "flex flex-col gap-4 w-full h-full",
            children: [
              m.jsxs(Qe, {
                align: "middle",
                className: "border-b border-[#FFFFFF0D] pb-3!",
                children: [
                  m.jsx(Ee, {
                    flex: 1,
                    children: m.jsxs("div", {
                      className: "text-[18px] flex items-center gap-1.5",
                      children: [
                        m.jsx("span", { children: "双开同步" }),
                        st({
                          title: m.jsxs(Xe, {
                            direction: "vertical",
                            size: 6,
                            className: "w-full",
                            children: [
                              m.jsx("p", { children: "1、通过多账号绑定后，可任意运行绑定的两个账号进行游戏" }),
                              m.jsx("p", { children: "2、切换至任意游戏窗口，按下热键即可进行同步" }),
                            ],
                          }),
                          placement: "right",
                        }),
                      ],
                    }),
                  }),
                  m.jsx(Ee, {
                    children: m.jsx(sn, { checkedChildren: "ON", unCheckedChildren: "OFF", checked: s, onChange: T }),
                  }),
                ],
              }),
              m.jsxs(Qe, {
                align: "middle",
                children: [
                  m.jsx(Ee, {
                    flex: 1,
                    children: m.jsx("span", { className: "text-[18px]", children: "开启/关闭热键（支持组合键）" }),
                  }),
                  m.jsx(Ee, {
                    children: m.jsx(
                      dn,
                      {
                        className: "flex flex-col gap-0! relative",
                        errorTextClassName: "absolute left-0",
                        minLimit: 1,
                        maxLimit: 4,
                        errorAutoClean: !1,
                        value: l,
                        placeholder: "未使用",
                        showTooltip: !1,
                        onSubmit: (L) => n(L, "syncHotkey"),
                        onChange: Yt,
                      },
                      `syncHotkey-${o}-${t.pureModeEnabled}`,
                    ),
                  }),
                ],
              }),
              G(),
            ],
          }),
        }),
        _(),
        B(),
      ],
    });
  },
  Vh = "shortcutTable__BCEaN",
  Uh = "trigger__xjnj9",
  qh = "committedTooltip__vAhZQ",
  Xh = "overflowTag__xBQV0",
  Qh = "professionPopover__uFAOs",
  Yh = "professionGrid__QCPxV",
  Jh = "professionItem__P82O2",
  Zh = "remove__43Ib0",
  ev = "addButton__jYXfj",
  tv = "action__tLJ4Z",
  nv = "disabled__v-VRD",
  Ot = {
    shortcutTable: Vh,
    trigger: Uh,
    committedTooltip: qh,
    overflowTag: Xh,
    professionPopover: Qh,
    professionGrid: Yh,
    professionItem: Jh,
    remove: Zh,
    addButton: ev,
    action: tv,
    disabled: nv,
  },
  rv = (e) => m.jsx("td", { ...e, className: "table-cell" }),
  ov = { body: { cell: rv } },
  ho = "热键冲突，请重新设置",
  av = ({ data: e, onChange: t }) => {
    const r = oe.useContext(Uo),
      [n, o] = oe.useState({}),
      [a, s] = oe.useState({}),
      [l, c] = oe.useState(!1),
      [d, f] = oe.useState(0),
      [u, g] = oe.useState({}),
      h = oe.useRef(!1);
    oe.useEffect(() => {
      if (e.length > 0 && !h.current) {
        h.current = !0;
        const x = E(e);
        Object.keys(x).length > 0 && s(x);
      }
    }, [e]);
    const p = () => ht.confirm({ title: "提示", content: "快捷键已存在，请重新设定！", getContainer: r }),
      b = (x) => {
        if (l) return;
        const k = e.filter((T) => T.key !== x);
        (s(E(k)), t(k));
      },
      v = () => {
        const x = e.reduce((T, I) => Math.max(T, Number(I.key) || 0), 0),
          k = String(x + 1);
        t([...e, { key: k, keyBind: "", interval: 10, profession: [Je[0]] }]);
      },
      y = async () => {
        if (l || e.length === 0) return;
        (await ht.confirm({
          title: "提示",
          height: 438,
          width: 720,
          content: "你确定要清空所有按键连发设置吗?",
          cancelText: "取消",
          onCancel: () => {},
          getContainer: r,
        })) && (t([]), s({}));
      },
      w = (x, k) => {
        if (x.includes(Je[0]) || k.includes(Je[0])) return !0;
        const T = new Set(x);
        return k.some((I) => T.has(I));
      },
      E = (x) => {
        const k = {};
        for (let T = 0; T < x.length; T++) {
          const I = x[T];
          if (I.keyBind)
            for (let D = T + 1; D < x.length; D++) {
              const j = x[D];
              j.keyBind &&
                I.keyBind.toUpperCase() === j.keyBind.toUpperCase() &&
                w(I.profession, j.profession) &&
                ((k[I.key] = ho), (k[j.key] = ho));
            }
        }
        return k;
      },
      $ = async (x, k, T, I, D) => {
        const j = Yt(D ? [D] : []);
        if (j)
          return (await ht.confirm({ title: "提示", content: j, getContainer: r }), s(E(T)), t(T), f((_) => _ + 1), j);
        const P = E(k);
        if (P[x]) {
          (s(P), c(!0));
          try {
            return (await p(), s(E(T)), t(T), f((_) => _ + 1), ho);
          } finally {
            c(!1);
          }
        }
        return (I && (P[x] = void 0), s(P), t(k), null);
      },
      N = async (x, k) => {
        const T = e.map((I) => (I.key === x ? { ...I, keyBind: k } : I));
        return $(x, T, e, !!k, k);
      },
      M = (x, k) => {
        const T = e.find((_) => _.key === x);
        if (!T) return;
        const I = k.target.value?.trim(),
          D = I !== "" && /^\d+(\.\d+)?$|^\.\d+$/.test(I);
        let j;
        if (D) {
          const _ = Math.round(Number(I));
          j = Math.min(999, Math.max(_, 1));
        } else j = T.interval;
        if (j === T.interval) {
          I !== String(j) && g((_) => ({ ..._, [x]: !_[x] }));
          return;
        }
        const P = e.map((_) => (_.key === x ? { ..._, interval: j } : _));
        t(P);
      },
      [R, O] = oe.useState({}),
      S = async (x) => {
        const k = R[x];
        if (
          (O((j) => {
            if (!(x in j)) return j;
            const P = { ...j };
            return (delete P[x], P);
          }),
          !k)
        )
          return;
        const T = e.find((j) => j.key === x);
        if (!T) return;
        const I = k.length === 0 ? [Je[0]] : k;
        if (lv(T.profession, k)) return;
        const D = e.map((j) => (j.key === x ? { ...j, profession: I } : j));
        await $(x, D, e, !!T.keyBind, "");
      },
      C = [
        {
          title: "连发按键列表",
          dataIndex: "keyBind",
          key: "keyBind",
          width: 188,
          render: (x, k) =>
            m.jsx(
              dn,
              {
                inputClassName: F("shortcutKeyCell"),
                minLimit: 1,
                maxLimit: 1,
                showErrorText: !1,
                errorAutoClean: !0,
                externalError: a[k.key],
                value: x,
                placeholder: "未使用",
                showTooltip: !1,
                onSubmit: async (T) => N(k.key, T),
              },
              `shortcut-${k.key}-${k.keyBind}-${d}`,
            ),
        },
        {
          title: "连发间隔（毫秒）",
          dataIndex: "interval",
          key: "interval",
          width: 188,
          render: (x, k) =>
            m.jsx(
              Il,
              {
                min: 1,
                max: 999,
                value: x,
                className: "editableInput",
                controls: !1,
                keyboard: !1,
                changeOnBlur: !1,
                onBlur: (T) => M(k.key, T),
                onPressEnter: (T) => {
                  T.target.blur();
                },
              },
              String(u[k.key] ?? !1),
            ),
        },
        {
          title: "适用职业",
          dataIndex: "profession",
          key: "profession",
          width: 188,
          render: (x, k) => {
            const T = n[k.key] || !1,
              I = x ?? [],
              j = R[k.key] ?? I,
              P = j.includes(Je[0]) ? [...Je] : j,
              _ = new Set(P),
              B = iv(I),
              G = !T && I.length > 1 && !I.includes(Je[0]);
            return m.jsx(hl, {
              trigger: "click",
              placement: "bottomRight",
              content: m.jsx("div", {
                className: Ot.professionGrid,
                children: Je.map((L, W) => {
                  const A = L === Je[0],
                    J = _.has(L);
                  return m.jsx(
                    "div",
                    {
                      className: Ot.professionItem,
                      children: m.jsx(yn, {
                        type: "primary",
                        size: "middle",
                        disableLabelClick: !1,
                        checked: J,
                        onChange: (ue) => {
                          ue.stopPropagation();
                          const se = ue.target.checked;
                          let le;
                          (A
                            ? (le = se ? [...Je] : [])
                            : se
                              ? ((le = [...P, L]),
                                le.filter((ee) => ee !== Je[0]).length >= Je.length - 1 && (le = [...Je]))
                              : (le = P.filter((U) => U !== L && U !== Je[0])),
                            O((U) => ({ ...U, [k.key]: le })));
                        },
                        children: m.jsx("span", { children: L }),
                      }),
                    },
                    W,
                  );
                }),
              }),
              open: T,
              onOpenChange: (L) => {
                L ? o({ [k.key]: !0 }) : (o((W) => ({ ...W, [k.key]: !1 })), S(k.key));
              },
              classNames: { root: Ot.professionPopover },
              children: m.jsx(Sn, {
                placement: "top",
                open: G ? void 0 : !1,
                getPopupContainer: r,
                classNames: { root: F("c-antd-tooltip", Ot.committedTooltip) },
                children: m.jsxs("div", {
                  className: Ot.trigger,
                  children: [
                    m.jsx("p", { className: "text", children: B }),
                    Ai(I) && m.jsx("span", { className: Ot.overflowTag, children: Ai(I) }),
                    m.jsx("span", { className: F("arrow", T && "arrow-open") }),
                  ],
                }),
              }),
            });
          },
        },
        {
          title: m.jsx("span", {
            className: F(Ot.action, (l || e.length === 0) && Ot.disabled),
            onClick: y,
            children: "清空",
          }),
          key: "action",
          width: 80,
          render: (x, k) =>
            m.jsx(Pn, {
              type: "text",
              disabled: l,
              icon: m.jsx("div", { className: Ot.remove }),
              onClick: () => b(k.key),
            }),
        },
      ];
    return m.jsxs("div", {
      className: "flex flex-col gap-4",
      children: [
        m.jsx(Ft, {
          dataSource: e,
          columns: C,
          pagination: !1,
          bordered: !1,
          rowKey: "key",
          locale: { emptyText: null },
          className: Ot.shortcutTable,
          components: ov,
        }),
        m.jsx("div", { onClick: v, className: Ot.addButton, children: "+ 添加连发键位" }),
      ],
    });
  };
function iv(e) {
  return e.length ? (e.includes(Je[0]) || e.length >= Je.length - 1 ? Je[0] : e.join("\\")) : "";
}
function Ai(e) {
  return !e.length || e.includes(Je[0]) || e.length <= 2 ? null : `+${e.length}`;
}
function lv(e, t) {
  if (e.length !== t.length) return !1;
  const r = new Set(e);
  return t.every((n) => r.has(n));
}
const sv = ({ settings: e, onValuesChange: t, onRegisterShortcut: r, activeTabKey: n }) => {
    const { rapidFireEnabled: o, rapidFireHotkey: a, rapidFireRows: s } = e,
      l = (d) => {
        t({ rapidFireEnabled: d });
      },
      c = (d) => {
        t({ rapidFireRows: d });
      };
    return m.jsx(_n, {
      contentMain: m.jsxs(Xe, {
        direction: "vertical",
        size: 16,
        className: "w-full",
        children: [
          m.jsxs(Qe, {
            align: "middle",
            className: "border-b border-[#FFFFFF0D] pb-3!",
            children: [
              m.jsx(Ee, {
                flex: 1,
                children: m.jsxs("div", {
                  className: "text-[18px] flex items-center gap-1.5",
                  children: [
                    m.jsx("span", { children: "按键连发" }),
                    st({
                      title: m.jsx("p", {
                        children: "按键连发功能可以让您将常常使用的连点按钮，设置为按住不放即可发挥连点作用。",
                      }),
                      placement: "right",
                      tooltipClassName: "w-[300px]!",
                    }),
                  ],
                }),
              }),
              !o &&
                m.jsx(Ee, {
                  className: "mr-4!",
                  children: m.jsx("span", {
                    className: "text-[16px]! text-[#ed383f]",
                    children: "按键连发功能已关闭，游戏内无法连发",
                  }),
                }),
              m.jsx(Ee, {
                children: m.jsx(sn, { checkedChildren: "ON", unCheckedChildren: "OFF", checked: o, onChange: l }),
              }),
            ],
          }),
          m.jsxs(Qe, {
            align: "middle",
            children: [
              m.jsx(Ee, {
                flex: 1,
                children: m.jsx("span", { className: "text-[18px]", children: "开启/关闭热键（支持组合键）" }),
              }),
              m.jsx(Ee, {
                children: m.jsx(
                  dn,
                  {
                    className: "flex flex-col gap-0! relative",
                    errorTextClassName: "absolute left-0",
                    minLimit: 1,
                    maxLimit: 4,
                    errorAutoClean: !1,
                    value: a,
                    placeholder: "未使用",
                    showTooltip: !1,
                    onSubmit: (d) => r(d, "rapidFireHotkey"),
                    onChange: Yt,
                  },
                  `rapidFireHotkey-${n}-${e.pureModeEnabled}`,
                ),
              }),
            ],
          }),
          m.jsx(av, { data: s, onChange: c }),
        ],
      }),
    });
  },
  cv = "" + new URL("mouse-setting-01-DHX_Tpnm.png", import.meta.url).href,
  dv = "mouseAuxiliary__5PTzA",
  uv = { mouseAuxiliary: dv },
  fv = ({ settings: e, onValuesChange: t, onRegisterShortcut: r, activeTabKey: n }) => {
    const {
        mouseClickEnabled: o,
        mouseLeftClick: a,
        mouseRightClick: s,
        mouseClickMode: l,
        fireLeftEnabled: c,
        fireLeftHotkey: d,
        fireLeftSkillKey: f,
        fireLeftDuration: u,
      } = e,
      g = () => m.jsxs(m.Fragment, { children: [m.jsx("span", { className: "mouse-left" }), " 按住"] }),
      h = () => m.jsxs(m.Fragment, { children: [m.jsx("span", { className: "mouse-right" }), " 按住"] });
    return m.jsx(m.Fragment, {
      children: m.jsx(_n, {
        contentMain: m.jsxs(Xe, {
          direction: "vertical",
          size: 28,
          className: F("w-full", uv.mouseAuxiliary),
          children: [
            m.jsxs(Xe, {
              direction: "vertical",
              size: 16,
              className: "w-full",
              children: [
                m.jsxs(Qe, {
                  align: "middle",
                  className: "border-b border-[#FFFFFF0D] pb-3!",
                  children: [
                    m.jsx(Ee, {
                      flex: 1,
                      children: m.jsxs("div", {
                        className: "text-[18px] flex items-center gap-1.5",
                        children: [
                          m.jsx("span", { children: "开启鼠标连点" }),
                          st({
                            title: m.jsx("p", {
                              children: "鼠标连点可以使缔造者的技能大大提高攻击力。仅缔造者在地下城有效。",
                            }),
                            placement: "right",
                            tooltipClassName: "w-[300px]!",
                          }),
                        ],
                      }),
                    }),
                    m.jsx(Ee, {
                      children: m.jsx(sn, {
                        checkedChildren: "ON",
                        unCheckedChildren: "OFF",
                        checked: o,
                        onChange: (p) => t({ mouseClickEnabled: p }),
                      }),
                    }),
                  ],
                }),
                m.jsx(bn, {
                  content: m.jsxs(Xe, {
                    direction: "vertical",
                    size: 6,
                    split: m.jsx(Fd, { size: "small", style: { borderColor: "#7C6B684D" } }),
                    className: "w-full",
                    children: [
                      m.jsxs(Xe, {
                        direction: "vertical",
                        size: 8,
                        className: "w-full",
                        children: [
                          m.jsx("span", { className: "text-[18px]", children: "开启设置：" }),
                          m.jsxs(Xe, {
                            size: 60,
                            className: "w-full",
                            children: [
                              m.jsx(yn, {
                                type: "primary",
                                size: "middle",
                                checked: a,
                                disableLabelClick: !0,
                                onChange: (p) => t({ mouseLeftClick: p.target.checked }),
                                children: m.jsx("span", { className: "text-[18px]", children: "鼠标左键连点" }),
                              }),
                              m.jsx(yn, {
                                type: "primary",
                                size: "middle",
                                checked: s,
                                disableLabelClick: !0,
                                onChange: (p) => t({ mouseRightClick: p.target.checked }),
                                children: m.jsx("span", { className: "text-[18px]", children: "鼠标右键连点" }),
                              }),
                            ],
                          }),
                        ],
                      }),
                      m.jsxs(Xe, {
                        direction: "vertical",
                        size: 16,
                        className: "w-full",
                        children: [
                          m.jsx("span", { className: "text-[18px]", children: "操作设置：" }),
                          m.jsxs(fl, {
                            gap: 16,
                            value: l,
                            onChange: (p) => t({ mouseClickMode: p.target.value }),
                            children: [
                              m.jsxs("div", {
                                className: "flex flex-col gap-4 bg-[#FFFFFF0D] p-3.5!",
                                children: [
                                  m.jsx(On, {
                                    type: "default",
                                    value: "1",
                                    disableLabelClick: !0,
                                    children: m.jsx("span", { className: "text-[18px]", children: "单击按住开始" }),
                                  }),
                                  m.jsxs("div", {
                                    children: [
                                      m.jsx("p", { className: "mouse-box", children: g() }),
                                      m.jsx("p", { className: "mouse-box", children: h() }),
                                    ],
                                  }),
                                ],
                              }),
                              m.jsxs("div", {
                                className: "flex flex-col gap-4 bg-[#FFFFFF0D] p-3.5!",
                                children: [
                                  m.jsx(On, {
                                    type: "default",
                                    value: "2",
                                    disableLabelClick: !0,
                                    children: m.jsx("span", { className: "text-[18px]", children: "双击按住开始" }),
                                  }),
                                  m.jsxs("div", {
                                    children: [
                                      m.jsxs("p", {
                                        className: "mouse-box",
                                        children: [m.jsx("span", { className: "mouse-left" }), g()],
                                      }),
                                      m.jsxs("p", {
                                        className: "mouse-box",
                                        children: [m.jsx("span", { className: "mouse-right" }), h()],
                                      }),
                                    ],
                                  }),
                                ],
                              }),
                              m.jsxs("div", {
                                className: "flex flex-col gap-4 bg-[#FFFFFF0D] p-3.5!",
                                children: [
                                  m.jsx(On, {
                                    type: "default",
                                    value: "3",
                                    disableLabelClick: !0,
                                    children: m.jsx("span", {
                                      className: "text-[18px]",
                                      children: "左单击/右双击按住开始",
                                    }),
                                  }),
                                  m.jsxs("div", {
                                    children: [
                                      m.jsx("p", { className: "mouse-box", children: g() }),
                                      m.jsxs("p", {
                                        className: "mouse-box",
                                        children: [m.jsx("span", { className: "mouse-right" }), h()],
                                      }),
                                    ],
                                  }),
                                ],
                              }),
                            ],
                          }),
                        ],
                      }),
                    ],
                  }),
                }),
              ],
            }),
            m.jsxs(Xe, {
              direction: "vertical",
              size: 16,
              className: "w-full",
              children: [
                m.jsxs(Qe, {
                  align: "middle",
                  className: "border-b border-[#FFFFFF0D] pb-3!",
                  children: [
                    m.jsx(Ee, {
                      flex: 1,
                      children: m.jsxs("div", {
                        className: "text-[18px] flex items-center gap-1.5",
                        children: [
                          m.jsx("span", { children: "开启秒出“火左”" }),
                          st({
                            title: m.jsxs("div", {
                              className: "w-[482px]",
                              children: [
                                m.jsx("p", {
                                  children:
                                    "按下快捷键时，在鼠标处秒出火左技能，并刚好将一个能量槽的能量耗 尽，大大提升“火左”技能的攻击力。",
                                }),
                                m.jsx("img", { alt: "", src: cv, width: 482, height: 280 }),
                              ],
                            }),
                          }),
                        ],
                      }),
                    }),
                    m.jsx(Ee, {
                      children: m.jsx(sn, {
                        checkedChildren: "ON",
                        unCheckedChildren: "OFF",
                        checked: c,
                        onChange: (p) => t({ fireLeftEnabled: p }),
                      }),
                    }),
                  ],
                }),
                m.jsxs(Qe, {
                  align: "middle",
                  children: [
                    m.jsx(Ee, {
                      flex: 1,
                      children: m.jsx("div", {
                        className: "text-[18px] flex items-center gap-1.5",
                        children: m.jsx("span", { children: "快捷键 (不支持组合键）" }),
                      }),
                    }),
                    m.jsx(Ee, {
                      children: m.jsx(
                        dn,
                        {
                          className: "flex flex-col gap-0! relative",
                          errorTextClassName: "absolute left-0",
                          minLimit: 1,
                          maxLimit: 1,
                          errorAutoClean: !1,
                          value: d,
                          placeholder: "未使用",
                          showTooltip: !1,
                          onSubmit: (p) => r(p, "fireLeftHotkey"),
                          onChange: Yt,
                        },
                        `fireLeftHotkey-${n}-${e.pureModeEnabled}`,
                      ),
                    }),
                  ],
                }),
                m.jsxs(Qe, {
                  align: "middle",
                  children: [
                    m.jsx(Ee, {
                      flex: 1,
                      children: m.jsxs("div", {
                        className: "text-[18px] flex items-center gap-1.5",
                        children: [
                          m.jsx("span", { children: "游戏中的火左技能键" }),
                          st({
                            title: "请说明火左技能在游戏中的技能快捷键位，此设置是秒出“火左”技能释放的重要依据。",
                            placement: "top",
                            tooltipClassName: "w-[300px]!",
                          }),
                        ],
                      }),
                    }),
                    m.jsx(Ee, {
                      children: m.jsx(
                        dn,
                        {
                          className: "flex flex-col gap-0! relative",
                          errorTextClassName: "absolute left-0",
                          minLimit: 1,
                          maxLimit: 1,
                          errorAutoClean: !1,
                          value: f,
                          placeholder: "未使用",
                          showTooltip: !1,
                          onSubmit: (p) => r(p, "fireLeftSkillKey"),
                          onChange: Yt,
                        },
                        `fireLeftSkillKey-${n}-${e.pureModeEnabled}`,
                      ),
                    }),
                  ],
                }),
                m.jsxs(Qe, {
                  align: "middle",
                  children: [
                    m.jsx(Ee, {
                      flex: 1,
                      children: m.jsxs("div", {
                        className: "text-[18px] flex items-center gap-1.5",
                        children: [
                          m.jsx("span", { children: "火左释放时间（毫秒）" }),
                          st({
                            title: "设置范围300毫秒-1000毫秒。能量未放完，可以设置秒出时间长一点。",
                            placement: "top",
                            tooltipClassName: "w-[300px]!",
                          }),
                        ],
                      }),
                    }),
                    m.jsx(Ee, {
                      children: m.jsx(or, {
                        placeholder: "未使用",
                        size: "small",
                        value: u,
                        onChange: (p) => {
                          const b = Number(p);
                          if (p !== "" && (isNaN(b) || b > 1e3)) {
                            !isNaN(b) && b > 1e3 && t({ fireLeftDuration: "1000" });
                            return;
                          }
                          t({ fireLeftDuration: p });
                        },
                        onBlur: () => {
                          const p = Number(u);
                          (!u || isNaN(p) || p < 300) && t({ fireLeftDuration: "300" });
                        },
                      }),
                    }),
                  ],
                }),
              ],
            }),
          ],
        }),
      }),
    });
  },
  mv = "" + new URL("else-setting-01-YxSb4sDM.png", import.meta.url).href,
  pv = "" + new URL("else-setting-02-CjB6nguv.png", import.meta.url).href,
  gv = ({ settings: e, onValuesChange: t, onRegisterShortcut: r, activeTabKey: n }) => {
    const { autoPickEnabled: o, autoPickAttackKey: a, dpsEnabled: s, dpsColorMode: l } = e;
    return m.jsx(_n, {
      contentMain: m.jsxs(Xe, {
        direction: "vertical",
        size: 16,
        className: "w-full",
        children: [
          m.jsxs(Qe, {
            align: "middle",
            className: "border-b border-[#FFFFFF0D] pb-3!",
            children: [
              m.jsx(Ee, {
                flex: 1,
                children: m.jsxs("div", {
                  className: "text-[18px] flex items-center gap-1.5",
                  children: [
                    m.jsx("span", { children: "开启自动捡物" }),
                    st({
                      title: m.jsxs("div", {
                        className: "w-[482px]",
                        children: [
                          m.jsx("p", {
                            children:
                              "开启自动捡物后，经过物品时，将自动按下普攻键，捡起身边物品(当角色在快速跑动时，将不会捡起经过物品)",
                          }),
                          m.jsx("img", { alt: "", src: mv, width: 482, height: 280 }),
                        ],
                      }),
                    }),
                  ],
                }),
              }),
              m.jsx(Ee, {
                children: m.jsx(sn, {
                  checkedChildren: "ON",
                  unCheckedChildren: "OFF",
                  checked: o,
                  onChange: (c) => t({ autoPickEnabled: c }),
                }),
              }),
            ],
          }),
          m.jsxs(Qe, {
            align: "middle",
            children: [
              m.jsx(Ee, {
                flex: 1,
                children: m.jsx("div", {
                  className: "text-[18px] flex items-center gap-1.5",
                  children: m.jsx("span", { children: "游戏普通攻击按键" }),
                }),
              }),
              m.jsx(Ee, {
                children: m.jsx(
                  dn,
                  {
                    className: "flex flex-col gap-0! relative",
                    errorTextClassName: "absolute left-0",
                    minLimit: 1,
                    maxLimit: 1,
                    errorAutoClean: !1,
                    value: a,
                    placeholder: "未使用",
                    showTooltip: !1,
                    onSubmit: (c) => r(c, "autoPickAttackKey"),
                    onChange: Yt,
                  },
                  `autoPickAttackKey-${n}-${e.pureModeEnabled}`,
                ),
              }),
            ],
          }),
          m.jsxs(Qe, {
            align: "middle",
            className: "border-b border-[#FFFFFF0D] pb-3!",
            children: [
              m.jsx(Ee, {
                flex: 1,
                children: m.jsxs("div", {
                  className: "text-[18px] flex items-center gap-1.5",
                  children: [
                    m.jsx("span", { children: "开启DPS统计" }),
                    st({
                      title: m.jsxs("div", {
                        className: "w-[482px]",
                        children: [
                          m.jsx("p", { children: "DPS统计的数值表现为平均伤害输出，百分比表示在总伤害量总占比。" }),
                          m.jsx("img", { alt: "", src: pv, width: 482, height: 280 }),
                        ],
                      }),
                    }),
                  ],
                }),
              }),
              m.jsx(Ee, {
                children: m.jsx(sn, {
                  checkedChildren: "ON",
                  unCheckedChildren: "OFF",
                  checked: s,
                  onChange: (c) => t({ dpsEnabled: c }),
                }),
              }),
            ],
          }),
          m.jsxs(fl, {
            gap: 60,
            value: l,
            onChange: (c) => t({ dpsColorMode: c.target.value }),
            children: [
              m.jsx(On, {
                type: "default",
                value: "byProfession",
                disableLabelClick: !0,
                children: m.jsx("span", { className: "text-[16px]", children: "按职业分配颜色" }),
              }),
              m.jsx(On, {
                type: "default",
                value: "byPlayerId",
                disableLabelClick: !0,
                children: m.jsx("span", { className: "text-[18px]", children: "按玩家分配颜色" }),
              }),
              m.jsx(On, {
                type: "default",
                value: "uniform",
                disableLabelClick: !0,
                children: m.jsx("span", { className: "text-[18px]", children: "相同颜色" }),
              }),
            ],
          }),
        ],
      }),
    });
  },
  hv = "skillPoolCard__Q-8f-",
  vv = "skillIcon__pQiD1",
  bv = "disabled__ErgPW",
  yv = "skillSlot__2-FQf",
  xv = "addIcon__z6H-r",
  Sv = "deleteIcon__8Ze9r",
  Cv = "timeInput__AK5fw",
  wv = "clearText__ZVWWS",
  $v = "killTips__XYb76",
  Nv = "configIcon__nHk2v",
  Ev = "isError__sVsOD",
  Iv = "fadeOut__GTf4C",
  Ct = {
    skillPoolCard: hv,
    skillIcon: vv,
    disabled: bv,
    skillSlot: yv,
    addIcon: xv,
    deleteIcon: Sv,
    timeInput: Cv,
    clearText: wv,
    killTips: $v,
    configIcon: Nv,
    isError: Ev,
    fadeOut: Iv,
  },
  kv = "shortcutTable__RXzCg",
  Rv = "remove__XsxXy",
  jv = "action__xSWE3",
  Ov = "disabled__P3i19",
  yr = { shortcutTable: kv, remove: Rv, action: jv, disabled: Ov },
  Tv = (e) => m.jsx("td", { ...e, className: "table-cell" }),
  Mv = { body: { cell: Tv } },
  Pv = ({ data: e, onChange: t, onRegisterShortcut: r }) => {
    const n = oe.useContext(Uo),
      [o, a] = oe.useState({}),
      [s, l] = oe.useState({}),
      [c, d] = oe.useState(!1),
      [f, u] = oe.useState(0),
      g = oe.useRef(!1);
    (oe.useEffect(() => {
      if (e.length > 0 && !g.current) {
        g.current = !0;
        const R = y(e);
        Object.keys(R).length > 0 && a(R);
      }
    }, [e]),
      i.useEffect(() => {
        const R = {};
        (e.forEach((O) => {
          R[O.id] = O.name;
        }),
          l(R));
      }, [e]));
    const h = () => ht.confirm({ title: "提示", content: "快捷键已存在，请重新设定！", getContainer: n }),
      p = (R) => {
        if (c) return;
        const O = e.filter((S) => S.id !== R);
        (a(y(O)), t(O));
      },
      b = async () => {
        if (c || e.length === 0) return;
        (await ht.confirm({
          title: "提示",
          content: "你确定要清空所有技能连招方案吗?",
          cancelText: "取消",
          onCancel: () => {},
          getContainer: n,
        })) && (t([]), a({}));
      },
      v = (R, O) => {
        const S = R.characterName || "",
          C = O.characterName || "";
        return S === C;
      },
      y = (R) => {
        const O = {};
        for (let S = 0; S < R.length; S++) {
          const C = R[S];
          if (C.shortcutKey)
            for (let x = S + 1; x < R.length; x++) {
              const k = R[x];
              k.shortcutKey &&
                C.shortcutKey.toUpperCase() === k.shortcutKey.toUpperCase() &&
                v(C, k) &&
                ((O[C.id] = an), (O[k.id] = an));
            }
        }
        return O;
      },
      w = async (R, O, S, C, x, k) => {
        const T = Yt(k);
        if (T)
          return (await ht.confirm({ title: "提示", content: T, getContainer: n }), a(y(S)), t(S), u((j) => j + 1), T);
        const I = y(O),
          D = I[R] ? null : await r(x, "skillCombo");
        return I[R] || D
          ? (a(I), d(!0), await h(), a(y(S)), t(S), u((j) => j + 1), d(!1), D ?? an)
          : (C && (I[R] = void 0), a(I), t(O), null);
      },
      E = async (R, O, S) => {
        const C = e.map((x) => (x.id === R ? { ...x, shortcutKey: O } : x));
        return w(R, C, e, !!O, O, S);
      },
      $ = (R, O) => {
        const S = e.map((C) => (C.id === R ? { ...C, name: O } : C));
        t(S);
      },
      N = (R) =>
        !R.steps || R.steps.length === 0
          ? ""
          : R.steps
              .map((O, S) =>
                S === R.steps.length - 1
                  ? `连招${S + 1}阶段:${O.skillName}`
                  : `连招${S + 1}阶段:${O.skillName}，${O.intervalMs}ms`,
              )
              .join("<br />"),
      M = [
        {
          title: "连招方案名",
          dataIndex: "name",
          key: "name",
          width: 188,
          render: (R, O) =>
            st({
              content: m.jsx("div", {
                children: m.jsx(or, {
                  size: "small",
                  className: F("w-full!", "colCell"),
                  value: s[O.id] ?? R,
                  onChange: (S) => l((C) => ({ ...C, [O.id]: S })),
                  onBlur: () => {
                    const S = s[O.id];
                    S !== void 0 && S !== R && $(O.id, S);
                  },
                }),
              }),
              title: N(O) && m.jsx("div", { className: "text-[14px]", dangerouslySetInnerHTML: { __html: N(O) } }),
              placement: "top",
              tooltipClassName: "w-[242px]!",
              align: { offset: [0, -4] },
            }),
        },
        {
          title: "快捷键（支持组合键）",
          dataIndex: "shortcutKey",
          key: "shortcutKey",
          width: 200,
          render: (R, O) =>
            m.jsx(
              dn,
              {
                inputClassName: F("colCell"),
                minLimit: 1,
                maxLimit: 4,
                showErrorText: !1,
                errorAutoClean: !0,
                externalError: o[O.id],
                value: R || "",
                placeholder: "未使用",
                showTooltip: !1,
                submitTimeoutMs: 1500,
                onSubmit: async (S, C) => E(O.id, S, C),
              },
              `shortcut-${O.id}-${O.shortcutKey}-${f}`,
            ),
        },
        {
          title: "角色名",
          dataIndex: "characterName",
          key: "characterName",
          width: 188,
          render: (R) => m.jsx(or, { size: "small", className: F("w-full!", "colCell"), readOnly: !0, value: R }),
        },
        {
          title: m.jsx("span", {
            className: F(yr.action, (c || e.length === 0) && yr.disabled),
            onClick: b,
            children: "清空",
          }),
          key: "action",
          render: (R, O) =>
            m.jsx(Pn, {
              type: "text",
              disabled: c,
              icon: m.jsx("div", { className: yr.remove }),
              onClick: () => p(O.id),
            }),
        },
      ];
    return m.jsx("div", {
      className: "flex flex-col gap-4",
      children: m.jsx(Ft, {
        dataSource: e,
        columns: M,
        pagination: !1,
        bordered: !1,
        rowKey: "id",
        locale: { emptyText: null },
        className: yr.shortcutTable,
        components: Mv,
      }),
    });
  },
  Ut = 6,
  Fi = 10,
  xr = 2e3,
  Dv = ({ settings: e, onValuesChange: t, onRegisterShortcut: r }) => {
    const { skillComboEnabled: n, skillCombos: o, pureModeEnabled: a } = e,
      [s, l] = i.useState(null),
      [c, d] = i.useState([]),
      [f, u] = i.useState(new Array(Ut).fill(void 0)),
      [g, h] = i.useState(new Array(Ut - 1).fill(xr)),
      [p, b] = i.useState(!1),
      [v, y] = i.useState(!1),
      [w, E] = i.useState(!1),
      $ = i.useRef(!1),
      N = (j) => {
        t({ skillComboEnabled: j });
      },
      M = () => f.filter((j) => j !== void 0).length > 0,
      R = (j = 3e3) => {
        $.current ||
          (($.current = !0),
          y(!1),
          E(!1),
          y(!0),
          setTimeout(() => {
            (E(!0),
              setTimeout(() => {
                (y(!1), E(!1), ($.current = !1));
              }, 300));
          }, j));
      },
      O = () =>
        v &&
        m.jsxs("div", {
          className: F(Ct.killTips, { [Ct.fadeOut]: w }),
          children: [
            m.jsx("i", { className: F(Ct.configIcon, Ct.isError) }),
            m.jsx("span", { children: "登录游戏并选择角色开始游戏，方可获取角色技能。" }),
          ],
        }),
      S = async () => {
        try {
          b(!0);
          const j = await window.modules.game.requestQuickSlotSkills();
          l({ characterUid: j.characterUid, characterName: j.characterName, career: j.career });
          const P = j.skills.map((_) => ({ index: _.index, id: _.skillId, name: _.skillName, icon: _.skillIcon }));
          (d(P), u([]), P.length || R());
        } catch (j) {
          (console.error("获取技能列表失败:", j), d([]), R());
        } finally {
          b(!1);
        }
      },
      C = () => {
        (u(new Array(Ut).fill(void 0)), h(new Array(Ut - 1).fill(xr)));
      },
      x = (j, P) => {
        h((_) => {
          const B = [..._];
          return ((B[j] = P), B);
        });
      },
      k = async () => {
        if (M())
          try {
            const j = s?.characterName;
            if (o.filter((L) => L.characterName === j).length >= Fi) {
              ht.info({
                title: "提示",
                content: m.jsxs(m.Fragment, {
                  children: [
                    m.jsx("div", { className: "text-[18px]", children: "新方案无法保存！" }),
                    " ",
                    m.jsxs("div", {
                      className: "text-[16px] text-[#FFFFFF99]",
                      children: ["每个角色最多设置", Fi, "个连招方案"],
                    }),
                  ],
                }),
              });
              return;
            }
            const _ = o.reduce((L, W) => {
                const A = W.name.match(/连招方案(\d+)/);
                if (A) {
                  const J = parseInt(A[1], 10);
                  return J > L ? J : L;
                }
                return L;
              }, 0),
              B = {
                id: Date.now(),
                name: `连招方案${_ + 1}`,
                shortcutKey: "",
                characterUid: s?.characterUid,
                characterName: s?.characterName,
                steps: f
                  .filter((L) => L !== void 0)
                  .map((L, W) => {
                    const A = c.find((J) => J.id === L);
                    return {
                      skillId: L,
                      intervalMs: W < g.length ? g[W] : xr,
                      skillName: A?.name ?? "",
                      skillIcon: A?.icon ?? "",
                    };
                  }),
              },
              G = [...o, B];
            (t({ skillCombos: G }), console.log("保存的连招方案:", B), u([]), h(new Array(Ut - 1).fill(xr)));
          } catch (j) {
            console.error("保存连招方案失败:", j);
          }
      },
      T = (j) => {
        if (f.includes(j)) return;
        if (f.filter((G) => G !== void 0).length >= Ut) {
          ht.info({
            title: "提示",
            content: m.jsxs(m.Fragment, {
              children: [
                m.jsx("div", { className: "text-[18px]", children: "无法添加更多技能！" }),
                m.jsxs("div", {
                  className: "text-[16px] text-[#FFFFFF99]",
                  children: ["连招方案最多支持", Ut, "个技能"],
                }),
              ],
            }),
          });
          return;
        }
        let _ = -1;
        for (let G = 0; G < Ut; G++)
          if (f[G] === void 0) {
            _ = G;
            break;
          }
        _ === -1 && (_ = f.length);
        const B = [...f];
        ((B[_] = j), u(B));
      },
      I = (j) => {
        if (j >= f.length) return;
        const P = [...f];
        ((P[j] = void 0), u(P));
      },
      D = () => {
        const j = Ut,
          P = 6,
          _ = (B) => {
            const G = f[B],
              L = G ? c.find((J) => J.id === G) : null,
              W = G === void 0,
              A = f[B + 1] !== void 0 && g[B] !== 0 ? g[B].toString() : "";
            return m.jsxs(
              "div",
              {
                className: "flex items-center",
                children: [
                  m.jsx("div", {
                    className: `relative ${Ct.skillSlot}`,
                    children: W
                      ? m.jsx("div", { className: Ct.addIcon })
                      : st({
                          title: L?.name,
                          placement: "top",
                          content: m.jsx("div", {
                            className: Ct.deleteIcon,
                            onClick: () => I(B),
                            children: m.jsx("img", { src: L?.icon, alt: L?.name }),
                          }),
                          align: { offset: [0, -2] },
                        }),
                  }),
                  B < j - 1 &&
                    (B + 1) % P !== 0 &&
                    m.jsxs("div", {
                      className: "relative mx-2",
                      children: [
                        m.jsx("div", {
                          className: "h-8 w-12 flex items-center justify-center",
                          children: m.jsx("span", { className: "text-[#FFFFFF80] text-lg", children: "→" }),
                        }),
                        m.jsx("div", {
                          className: "absolute -top-5 left-1/2 transform -translate-x-1/2 flex items-center z-10",
                          children: m.jsx(or, {
                            inputType: "number",
                            size: "small",
                            value: A,
                            onBlur: () => {
                              if (!A) {
                                x(B, 1);
                                return;
                              }
                            },
                            onChange: (J) => {
                              if (J === "") {
                                x(B, 0);
                                return;
                              }
                              if (!/^\d+$/.test(J)) return;
                              const ue = Number(J),
                                se = Math.max(1, Math.min(9999, ue));
                              x(B, se);
                            },
                            className: Ct.timeInput,
                            disabled: f[B + 1] === void 0,
                          }),
                        }),
                      ],
                    }),
                ],
              },
              B,
            );
          };
        return m.jsx("div", {
          className: "flex flex-col items-start gap-[30px]",
          children: Array.from({ length: Math.ceil(j / P) }, (B, G) =>
            m.jsx(
              "div",
              {
                className: "flex items-center justify-start",
                children: Array.from({ length: Math.min(P, j - G * P) }, (L, W) => _(G * P + W)),
              },
              G,
            ),
          ),
        });
      };
    return m.jsx(_n, {
      contentMain: m.jsxs("div", {
        className: "flex flex-col items-center justify-center",
        children: [
          m.jsxs(Xe, {
            direction: "vertical",
            size: 16,
            className: "w-full",
            children: [
              m.jsxs(Qe, {
                align: "middle",
                className: "border-b border-[#FFFFFF0D] pb-3!",
                children: [
                  m.jsx(Ee, {
                    flex: 1,
                    children: m.jsxs("div", {
                      className: "text-[18px] flex items-center gap-1.5",
                      children: [
                        m.jsx("span", { children: "技能连招" }),
                        st({
                          title: m.jsxs("div", {
                            children: [
                              m.jsx("p", { children: "1、按下快捷键即可依次释放出连招内容" }),
                              m.jsx("p", { children: "2、尚未完全使出连招时，再次按下无效" }),
                              m.jsx("p", { children: "3、连招方案时间间隔可调整(范围1-9999ms)" }),
                            ],
                          }),
                          placement: "right",
                          tooltipClassName: "w-[318px]!",
                        }),
                      ],
                    }),
                  }),
                  !n &&
                    m.jsx(Ee, {
                      className: "mr-4!",
                      children: m.jsx("span", {
                        className: "text-[16px]! text-[#ed383f]",
                        children: "技能连招功能已关闭，游戏内无法连招",
                      }),
                    }),
                  m.jsx(Ee, {
                    children: m.jsx(sn, { checkedChildren: "ON", unCheckedChildren: "OFF", checked: n, onChange: N }),
                  }),
                ],
              }),
              m.jsx(bn, {
                contentClassName: Ct.skillPoolCard,
                content: m.jsxs(Xe, {
                  direction: "vertical",
                  size: 16,
                  className: "w-full",
                  children: [
                    m.jsxs(Xe, {
                      direction: "horizontal",
                      align: "center",
                      className: "w-full justify-between",
                      children: [
                        m.jsx("span", {
                          className: "text-[18px]",
                          children: "1 点击“获取技能”，添加当前角色的技能到下方技能池：",
                        }),
                        m.jsx(lr, {
                          className: "w-24! h-8!",
                          type: "third",
                          onClick: S,
                          disabled: p,
                          children: "获取技能",
                        }),
                      ],
                    }),
                    !a &&
                      c.length > 0 &&
                      m.jsx(m.Fragment, {
                        children: m.jsx("div", {
                          className: "flex flex-wrap gap-1.5",
                          children: c.map((j) => {
                            const P = f.includes(j.id);
                            return m.jsx(
                              oe.Fragment,
                              {
                                children: st({
                                  title: j?.name,
                                  placement: "top",
                                  content: m.jsx("div", {
                                    className: `${Ct.skillIcon} ${P ? Ct.disabled : ""}`,
                                    onClick: () => !P && T(j.id),
                                    children: m.jsx("img", { src: j?.icon, alt: j?.name }),
                                  }),
                                  align: { offset: [0, -2] },
                                }),
                              },
                              j.id,
                            );
                          }),
                        }),
                      }),
                  ],
                }),
              }),
              !a &&
                c.length > 0 &&
                m.jsx(bn, {
                  content: m.jsxs(Xe, {
                    direction: "vertical",
                    size: 30,
                    className: "w-full",
                    children: [
                      m.jsx(Xe, {
                        direction: "horizontal",
                        align: "center",
                        className: "w-full justify-between",
                        children: m.jsx("span", {
                          className: "text-[18px]",
                          children: "2 点击上方“技能图标”，添加到连招方案中：",
                        }),
                      }),
                      m.jsxs("div", {
                        className: "w-full min-h-15! flex items-start gap-4",
                        children: [
                          m.jsx("div", { className: "flex-1", children: D() }),
                          m.jsxs("div", {
                            className: "flex gap-3 items-center",
                            children: [
                              m.jsx("div", {
                                className: `${Ct.clearText} ${M() ? "" : Ct.disabled}`,
                                onClick: () => {
                                  M() && C();
                                },
                                children: "清空",
                              }),
                              m.jsx(lr, {
                                className: "min-w-[74px]! w-[74px]! h-8!",
                                type: "third",
                                onClick: k,
                                disabled: p || !M(),
                                children: "保存",
                              }),
                            ],
                          }),
                        ],
                      }),
                    ],
                  }),
                }),
              o.length > 0 &&
                m.jsx(Pv, {
                  data: o,
                  onChange: (j) => {
                    t({ skillCombos: j });
                  },
                  onRegisterShortcut: r,
                }),
            ],
          }),
          O(),
        ],
      }),
    });
  },
  Bv = "iconMove__x9olb",
  _v = "iconEndit__X6mb8",
  Lv = "sideList__y0EnM",
  Kv = "pathText__0hpVs",
  Sr = { iconMove: Bv, iconEndit: _v, sideList: Lv, pathText: Kv },
  zv = ({ settings: e, onValuesChange: t, onRegisterShortcut: r, activeTabKey: n }) => {
    const { autoScreenshotEnabled: o, autoScreenshotTriggers: a, manualScreenshotHotkey: s, screenshotSavePath: l } = e,
      c = (u) => {
        t({ autoScreenshotEnabled: u });
      },
      d = (u, g) => {
        t({ autoScreenshotTriggers: { ...a, [u]: g } });
      },
      f = async () => {
        try {
          const u = await sc();
          u && t({ screenshotSavePath: u });
        } catch (u) {
          console.error("选择路径失败:", u);
        }
      };
    return m.jsx(_n, {
      contentMain: m.jsxs(Xe, {
        direction: "vertical",
        size: 16,
        className: "w-full",
        children: [
          m.jsxs(Qe, {
            align: "middle",
            className: "border-b border-[#FFFFFF0D] pb-3!",
            children: [
              m.jsx(Ee, { flex: 1, children: m.jsx("span", { className: "text-[18px]", children: "自动截图" }) }),
              !o &&
                m.jsx(Ee, {
                  className: "mr-4!",
                  children: m.jsx("span", {
                    className: "text-[16px]! text-[#ed383f]",
                    children: "自动截图功能已关闭，游戏内无法自动截图",
                  }),
                }),
              m.jsx(Ee, {
                children: m.jsx(sn, { checkedChildren: "ON", unCheckedChildren: "OFF", checked: o, onChange: c }),
              }),
            ],
          }),
          m.jsx(bn, {
            content: m.jsxs(Xe, {
              direction: "vertical",
              size: 16,
              className: "w-full",
              children: [
                m.jsx("span", { className: "text-[18px]", children: "自动截取时机：" }),
                m.jsxs("div", {
                  className: "grid grid-cols-3 gap-3 w-full",
                  children: [
                    m.jsx(yn, {
                      type: "primary",
                      size: "middle",
                      checked: a.primordialDrop,
                      disableLabelClick: !0,
                      onChange: (u) => d("primordialDrop", u.target.checked),
                      children: m.jsx("span", { className: "text-[18px]", children: "地下城掉落太初" }),
                    }),
                    m.jsx(yn, {
                      type: "primary",
                      size: "middle",
                      checked: a.enhance12,
                      disableLabelClick: !0,
                      onChange: (u) => d("enhance12", u.target.checked),
                      children: m.jsx("span", { className: "text-[18px]", children: "强化+13" }),
                    }),
                    m.jsx(yn, {
                      type: "primary",
                      size: "middle",
                      checked: a.amplify10,
                      disableLabelClick: !0,
                      onChange: (u) => d("amplify10", u.target.checked),
                      children: m.jsx("span", { className: "text-[18px]", children: "增幅+12" }),
                    }),
                  ],
                }),
              ],
            }),
          }),
          m.jsx(Qe, {
            align: "middle",
            children: m.jsx(Ee, {
              flex: 1,
              children: m.jsx("span", { className: "text-[18px]", children: "手动截图" }),
            }),
          }),
          m.jsx(bn, {
            content: m.jsxs(Qe, {
              align: "middle",
              children: [
                m.jsx(Ee, {
                  flex: 1,
                  children: m.jsxs("div", {
                    className: "text-[18px] flex items-center gap-1.5",
                    children: [
                      m.jsx("span", { className: "leading-[normal]", children: "手动截图热键" }),
                      st({
                        title: m.jsx("p", { children: "自定义组合键触发手动截图" }),
                        placement: "top",
                        tooltipClassName: "w-[196px]!",
                        align: { offset: [0, -5] },
                      }),
                    ],
                  }),
                }),
                m.jsx(Ee, {
                  children: m.jsx(
                    dn,
                    {
                      className: "flex flex-col gap-0! relative",
                      inputClassName: "w-[200px]!",
                      errorTextClassName: "absolute left-0 w-[210px]!",
                      minLimit: 1,
                      maxLimit: 4,
                      errorAutoClean: !1,
                      value: s,
                      placeholder: "未使用",
                      showTooltip: !1,
                      onSubmit: (u) => r(u, "manualScreenshotHotkey"),
                      onChange: (u) => Yt(u, !0),
                    },
                    `manualScreenshotHotkey-${n}-${e.pureModeEnabled}`,
                  ),
                }),
              ],
            }),
          }),
          m.jsx(Qe, {
            align: "middle",
            children: m.jsx(Ee, {
              flex: 1,
              children: m.jsxs("div", {
                className: "text-[18px] flex items-center gap-1.5",
                children: [
                  m.jsx("span", { children: "截图保存路径" }),
                  st({
                    title: m.jsx("p", { children: "若路径限制写入，截图将自动保存在启动器目录下：Appdata\\助手截图" }),
                    placement: "top",
                    tooltipClassName: "w-[300px]!",
                    align: { offset: [0, -22] },
                  }),
                ],
              }),
            }),
          }),
          m.jsx(bn, {
            content: m.jsxs(Qe, {
              align: "middle",
              children: [
                m.jsx(Ee, {
                  flex: 1,
                  children: st({
                    content: m.jsx("div", { className: F("text-[18px]", Sr.pathText), children: l }),
                    title: l,
                    placement: "top",
                    align: { offset: [0, 0] },
                    tooltipClassName: "max-w-[500px]!",
                  }),
                }),
                m.jsx(Ee, {
                  children: m.jsxs("ul", {
                    className: Sr.sideList,
                    children: [
                      m.jsx("li", {
                        children: st({
                          content: m.jsx("i", {
                            className: F(Sr.iconMove),
                            onClick: () => {
                              lc(l);
                            },
                          }),
                          placement: "top",
                          align: { offset: [0, 0] },
                        }),
                      }),
                      m.jsx("li", {
                        children: st({
                          content: m.jsx("i", { className: F(Sr.iconEndit), onClick: f }),
                          placement: "top",
                          align: { offset: [0, 0] },
                        }),
                      }),
                    ],
                  }),
                }),
              ],
            }),
          }),
        ],
      }),
    });
  },
  Qr = {
    A: 65,
    B: 66,
    C: 67,
    D: 68,
    E: 69,
    F: 70,
    G: 71,
    H: 72,
    I: 73,
    J: 74,
    K: 75,
    L: 76,
    M: 77,
    N: 78,
    O: 79,
    P: 80,
    Q: 81,
    R: 82,
    S: 83,
    T: 84,
    U: 85,
    V: 86,
    W: 87,
    X: 88,
    Y: 89,
    Z: 90,
    0: 48,
    1: 49,
    2: 50,
    3: 51,
    4: 52,
    5: 53,
    6: 54,
    7: 55,
    8: 56,
    9: 57,
    F1: 112,
    F2: 113,
    F3: 114,
    F4: 115,
    F5: 116,
    F6: 117,
    F7: 118,
    F8: 119,
    F9: 120,
    F10: 121,
    F11: 122,
    F12: 123,
    Space: 32,
    Enter: 13,
    Tab: 9,
    Esc: 27,
    Backspace: 8,
    Del: 46,
    Ins: 45,
    Home: 36,
    End: 35,
    PgUp: 33,
    PgDn: 34,
    CapsLock: 20,
    "↑": 38,
    "↓": 40,
    "←": 37,
    "→": 39,
    Num0: 96,
    Num1: 97,
    Num2: 98,
    Num3: 99,
    Num4: 100,
    Num5: 101,
    Num6: 102,
    Num7: 103,
    Num8: 104,
    Num9: 105,
    "Num*": 106,
    "Num+": 107,
    "Num-": 109,
    "Num.": 110,
    "Num/": 111,
    "-": 189,
    "=": 187,
    "`": 192,
    "\\": 220,
    "[": 219,
    "]": 221,
    ";": 186,
    "'": 222,
    ",": 188,
    ".": 190,
    "/": 191,
    "+": 187,
  },
  pa = {},
  fs = new Set([
    "Num0",
    "Num1",
    "Num2",
    "Num3",
    "Num4",
    "Num5",
    "Num6",
    "Num7",
    "Num8",
    "Num9",
    "Num*",
    "Num+",
    "Num-",
    "Num.",
    "Num/",
  ]);
for (const [e, t] of Object.entries(Qr)) fs.has(e) || (pa[t] = e);
for (const [e, t] of Object.entries(Qr)) fs.has(e) && (pa[t] = e);
const ms = {};
for (const [e, t] of Object.entries(Qr)) ms[e.toUpperCase()] = t;
function Rn(e) {
  return e ? (Qr[e] ?? ms[e.toUpperCase()] ?? 0) : 0;
}
function jn(e) {
  return e ? (pa[e] ?? "") : "";
}
const Lo = (e) => e.toUpperCase() === "CTRL",
  Ko = (e) => e.toUpperCase() === "SHIFT",
  zo = (e) => e.toUpperCase() === "ALT",
  Hi = (e) => Lo(e) || Ko(e) || zo(e);
function Zn(e) {
  const t = { ctrl: !1, shift: !1, alt: !1, keyVk: 0 };
  if (!e) return t;
  let r = e;
  for (;;) {
    const o = r.indexOf("+");
    if (o <= 0) break;
    const a = r.slice(0, o).trim();
    if (!Hi(a)) break;
    (Lo(a) ? (t.ctrl = !0) : Ko(a) ? (t.shift = !0) : zo(a) && (t.alt = !0), (r = r.slice(o + 1)));
  }
  const n = r.trim();
  return (
    n && (Hi(n) ? (Lo(n) ? (t.ctrl = !0) : Ko(n) ? (t.shift = !0) : zo(n) && (t.alt = !0)) : (t.keyVk = Rn(n))),
    t
  );
}
function er(e) {
  if (!e) return "";
  const t = [];
  (e.ctrl && t.push("CTRL"), e.shift && t.push("SHIFT"), e.alt && t.push("ALT"));
  const r = jn(e.keyVk);
  return (r && t.push(r.toUpperCase()), t.join("+"));
}
const Av = { 1: "singleHold", 2: "doubleHold", 3: "leftSingleRightDoubleHold" },
  Fv = { singleHold: "1", doubleHold: "2", leftSingleRightDoubleHold: "3" };
function ps(e) {
  return Av[e] ?? "doubleHold";
}
function gs(e) {
  return Fv[e] ?? "2";
}
const Cb = Object.defineProperty(
    {
      __proto__: null,
      assistantClickModeToUi: gs,
      assistantHotkeyToString: er,
      hotkeyStringToAssistant: Zn,
      keyNameToVk: Rn,
      uiClickModeToAssistant: ps,
      vkToKeyName: jn,
    },
    Symbol.toStringTag,
    { value: "Module" },
  ),
  vo = {
    syncEnabled: !1,
    syncHotkey: "",
    rapidFireEnabled: !1,
    rapidFireHotkey: "",
    rapidFireRows: [],
    mouseClickEnabled: !1,
    mouseLeftClick: !1,
    mouseRightClick: !1,
    mouseClickMode: "",
    fireLeftEnabled: !1,
    fireLeftHotkey: "",
    fireLeftSkillKey: "",
    fireLeftDuration: "",
    autoScreenshotEnabled: !1,
    autoScreenshotTriggers: { epicDrop: !1, primordialDrop: !1, enhance12: !1, amplify10: !1 },
    manualScreenshotHotkey: "",
    screenshotSavePath: "",
    skillComboEnabled: !1,
    skillCombos: [],
    autoPickEnabled: !1,
    autoPickAttackKey: "",
    dpsEnabled: !1,
    dpsColorMode: "",
    pureModeEnabled: !1,
  },
  Yr = {
    0: "鬼剑士",
    1: "女格斗",
    2: "男枪手",
    3: "魔法师",
    4: "圣职者",
    5: "女枪手",
    6: "暗夜使者",
    7: "男格斗",
    8: "男法师",
    9: "黑暗武士",
    10: "缔造者",
    11: "女鬼剑",
    12: "守护者",
    13: "魔枪士",
    14: "女圣职",
    15: "枪剑士",
    16: "弓箭手",
    17: "帝国骑士",
  },
  Je = ["全部", ...Object.values(Yr)],
  Hv = new Map(Object.entries(Yr).map(([e, t]) => [t, Number(e)]));
function Wv(e) {
  if (!e.length || e.includes(-1)) return [Je[0]];
  const t = e.map((n) => Yr[n]).filter((n) => !!n),
    r = Array.from(new Set(t));
  return r.length ? r : [Je[0]];
}
function Gv(e) {
  if (!e.length || e.includes(Je[0])) return [-1];
  const t = e.map((r) => Hv.get(r)).filter((r) => r !== void 0);
  return t.length ? t : [-1];
}
function Vv(e) {
  const {
      dualWindow: t,
      combo: r,
      mouseAssist: n,
      autoPickup: o,
      dps: a,
      screenshot: s,
      skillCombo: l,
      pureMode: c,
    } = e,
    d = r.keys.map((f, u) => ({
      key: String(u + 1),
      keyBind: jn(f.keyVk),
      interval: f.intervalMs,
      profession: Wv(f.roleIds),
    }));
  return {
    syncEnabled: t.enabled,
    syncHotkey: er(t.hotkey),
    rapidFireEnabled: r.enabled,
    rapidFireHotkey: er(r.hotkey),
    rapidFireRows: d,
    mouseClickEnabled: n.click.enabled,
    mouseLeftClick: n.click.leftEnable,
    mouseRightClick: n.click.rightEnable,
    mouseClickMode: gs(n.click.clickMode),
    fireLeftEnabled: n.fireLeft.enabled,
    fireLeftHotkey: jn(n.fireLeft.hotkeyVk),
    fireLeftSkillKey: jn(n.fireLeft.skillKeyVk),
    fireLeftDuration: n.fireLeft.durationMs ? String(n.fireLeft.durationMs) : "",
    autoScreenshotEnabled: s.enabled,
    autoScreenshotTriggers: s.triggers,
    manualScreenshotHotkey: er(s.hotkey),
    screenshotSavePath: s.savePath,
    skillComboEnabled: l.enabled,
    skillCombos: l.schemes.map((f, u) => ({
      id: Date.now() + u,
      name: f.name,
      shortcutKey: er(f.hotkey),
      characterUid: f.characterUid,
      characterName: f.characterName,
      steps: f.steps,
    })),
    autoPickEnabled: o.enabled,
    autoPickAttackKey: jn(o.keyVk),
    dpsEnabled: a.enabled,
    dpsColorMode: a.colorMode,
    pureModeEnabled: c.enabled,
  };
}
const an = "热键冲突，请重新设置";
function Uv(e) {
  const { onClose: t } = e || {},
    r = !!t,
    [n, o] = i.useState(),
    [a, s] = i.useState(vo),
    l = i.useRef(a);
  i.useEffect(() => {
    l.current = a;
  }, [a]);
  const c = i.useRef(null),
    [d, f] = i.useState("synchronization"),
    u = (C) => (C === mt.QQ ? "synchronization" : "rapidFire");
  (i.useEffect(() => {
    n && f(u(n?.loginInfo?.channel));
  }, [n]),
    i.useEffect(() => {
      g();
      const C = window.modules.launcherLogin.onUserLogout(() => {
        $();
      });
      return () => {
        C();
      };
    }, []));
  const g = async () => {
      try {
        const x = await window.modules.launcherLogin.getUserLoginState();
        o(x);
        const k = await window.modules.game.getDnfAssistantSettings(),
          T = Vv(k);
        (s((I) => ({ ...I, ...T })),
          T.pureModeEnabled &&
            setTimeout(() => {
              O(!0);
            }, 10),
          console.log("辅助设置初始化完成", T, JSON.stringify(T)));
      } catch (C) {
        console.error("初始化辅助设置失败:", C);
      }
    },
    h = async (C) => {
      try {
        console.log("helperHandleValuesChange:", C, JSON.stringify(C));
        const x = { ...l.current, ...C };
        if (
          (s(x),
          (C.syncEnabled !== void 0 || C.syncHotkey !== void 0) &&
            (await window.modules.game.setDnfAssistantDualWindow({ enabled: x.syncEnabled, hotkey: Zn(x.syncHotkey) })),
          C.rapidFireEnabled !== void 0 || C.rapidFireHotkey !== void 0 || C.rapidFireRows !== void 0)
        ) {
          const k = x.rapidFireRows,
            T = l.current.rapidFireRows;
          if (
            (await window.modules.game.setDnfAssistantCombo({
              enabled: x.rapidFireEnabled,
              hotkey: Zn(x.rapidFireHotkey),
              keys: x.rapidFireRows.map((I) => ({
                keyVk: Rn(I.keyBind),
                intervalMs: I.interval,
                roleIds: Gv(I.profession),
              })),
            }),
            C.rapidFireEnabled !== void 0 || C.rapidFireRows !== void 0)
          ) {
            let I = "";
            const D = T.filter((P) => P.keyBind).map((P) => P.keyBind),
              j = k.filter((P) => P.keyBind).map((P) => P.keyBind);
            (j.length > D.length ? (I = 1) : j.length < D.length && (I = 2),
              C.rapidFireEnabled !== void 0 && (I = 3),
              I !== "" && Gc({ Para1: I, Para2: j.length, Para3: j.join(";"), Para4: x.rapidFireEnabled ? 0 : 1 }));
          }
        }
        ((C.mouseClickEnabled !== void 0 ||
          C.mouseLeftClick !== void 0 ||
          C.mouseRightClick !== void 0 ||
          C.mouseClickMode !== void 0 ||
          C.fireLeftEnabled !== void 0 ||
          C.fireLeftHotkey !== void 0 ||
          C.fireLeftSkillKey !== void 0 ||
          C.fireLeftDuration !== void 0) &&
          (await window.modules.game.setDnfAssistantMouseAssist({
            roleIds: [...Fc],
            click: {
              enabled: x.mouseClickEnabled,
              leftEnable: x.mouseLeftClick,
              rightEnable: x.mouseRightClick,
              clickMode: ps(x.mouseClickMode),
              intervalMs: Ac,
            },
            fireLeft: {
              enabled: x.fireLeftEnabled,
              hotkeyVk: Rn(x.fireLeftHotkey),
              skillKeyVk: Rn(x.fireLeftSkillKey),
              durationMs: Number(x.fireLeftDuration),
            },
          })),
          (C.autoScreenshotEnabled !== void 0 ||
            C.autoScreenshotTriggers !== void 0 ||
            C.manualScreenshotHotkey !== void 0 ||
            C.screenshotSavePath !== void 0) &&
            (await window.modules.game.setDnfAssistantScreenshot({
              enabled: x.autoScreenshotEnabled,
              triggers: x.autoScreenshotTriggers,
              hotkey: Zn(x.manualScreenshotHotkey),
              savePath: x.screenshotSavePath,
            })),
          (C.skillComboEnabled !== void 0 || C.skillCombos !== void 0) &&
            (await window.modules.game.setDnfAssistantSkillCombo({
              enabled: x.skillComboEnabled,
              schemes: x.skillCombos.map((k) => ({
                name: k.name,
                hotkey: Zn(k.shortcutKey),
                characterUid: k.characterUid || 0,
                characterName: k.characterName || "",
                steps: k.steps,
              })),
            })),
          (C.autoPickEnabled !== void 0 || C.autoPickAttackKey !== void 0) &&
            (await window.modules.game.setDnfAssistantAutoPickup({
              enabled: x.autoPickEnabled,
              keyVk: Rn(x.autoPickAttackKey),
            })),
          (C.dpsEnabled !== void 0 || C.dpsColorMode !== void 0) &&
            (await window.modules.game.setDnfAssistantDps({ enabled: x.dpsEnabled, colorMode: x.dpsColorMode })),
          C.pureModeEnabled !== void 0 &&
            (await window.modules.game.setDnfAssistantPureMode({ enabled: x.pureModeEnabled })));
      } catch (x) {
        console.error("辅助设置保存失败:", x, JSON.stringify(x));
      }
    },
    p = [
      "syncHotkey",
      "rapidFireHotkey",
      "fireLeftHotkey",
      "fireLeftSkillKey",
      "manualScreenshotHotkey",
      "autoPickAttackKey",
    ],
    b = (C) => ["skillCombo"].includes(C),
    v = (C) => C === "fireLeftHotkey" || C === "fireLeftSkillKey",
    y = (C, x, k) => {
      if (!C) return !1;
      const T = C.trim().toLowerCase();
      return v(x)
        ? (k.skillCombos?.some((D) => D.shortcutKey?.trim().toLowerCase() === T) ?? !1)
        : b(x)
          ? k.fireLeftHotkey?.trim().toLowerCase() === T || k.fireLeftSkillKey?.trim().toLowerCase() === T
          : !1;
    },
    w = (C, x, k) => {
      if (!C) return null;
      const T = C.trim().toLowerCase();
      if (!b(x)) {
        if (
          (k[x] ?? "").trim().toLowerCase() !== T &&
          p.some((j) => j !== x && !b(j) && k[j]?.trim().toLowerCase() === T)
        )
          return (console.log(`冲突检测: ${x}=${C} 与其他字段冲突`), an);
        if (k.skillCombos?.some((D) => D.shortcutKey?.trim().toLowerCase() === T) && !v(x))
          return (console.log(`冲突检测: ${x}=${C} 与技能连招冲突`), an);
      }
      return b(x) && p.some((D) => !b(D) && k[D]?.trim().toLowerCase() === T && !v(D))
        ? (console.log(`冲突检测: ${x}=${C} 与其他快捷键字段冲突`), an)
        : null;
    },
    E = i.useCallback(async (C, x) => {
      try {
        const k = l.current,
          T = w(C, x, k);
        if (T) return T;
        if (C)
          try {
            if (await window.utils.globalShortcut.isRegistered(C))
              return (console.warn(`快捷键已被系统占用 [${x}]:`, C), an);
          } catch (I) {
            console.error("globalShortcut.isRegistered 调用失败:", I, JSON.stringify(I));
          }
        if (
          (y(C, x, k) &&
            ht.info({ title: "提示", content: "如果角色职业是缔造者，可能跟火左按键冲突哦。", okText: "我知道了" }),
          !b(x))
        ) {
          const I = { ...k, [x]: C };
          (s(I), await h({ [x]: C }), console.log(`快捷键注册成功 [${x}]:`, C));
        }
        return null;
      } catch (k) {
        return (console.error(`快捷键注册失败 [${x}]:`, k), "快捷键注册失败");
      }
    }, []),
    $ = () => {
      r ? t() : Us();
    },
    N = (C) => {
      (console.log(C), f(C));
    },
    M = (C) =>
      m.jsxs("div", {
        className: "relative",
        children: [C, m.jsx("div", { className: F({ [hn.disableIcon]: a.pureModeEnabled }) })],
      }),
    R = i.useMemo(
      () =>
        [
          n?.loginInfo?.channel === mt.QQ && {
            key: "synchronization",
            label: M("双开同步"),
            children: m.jsx(Gh, {
              loginState: n,
              settings: a,
              onValuesChange: h,
              onRegisterShortcut: E,
              activeTabKey: d,
            }),
          },
          {
            key: "rapidFire",
            label: M("按键连发"),
            children: m.jsx(sv, { settings: a, onValuesChange: h, onRegisterShortcut: E, activeTabKey: d }),
          },
          {
            key: "screenshotSetting",
            label: M("截图设置"),
            children: m.jsx(zv, { settings: a, onValuesChange: h, onRegisterShortcut: E, activeTabKey: d }),
          },
          {
            key: "skillCombo",
            label: M("技能连招"),
            children: m.jsx(Dv, { settings: a, onValuesChange: h, onRegisterShortcut: E, activeTabKey: d }),
          },
          {
            key: "mouseAuxiliary",
            label: M("鼠标辅助"),
            children: m.jsx(fv, { settings: a, onValuesChange: h, onRegisterShortcut: E, activeTabKey: d }),
          },
          {
            key: "elseSetting",
            label: M("其他设置"),
            children: m.jsx(gv, { settings: a, onValuesChange: h, onRegisterShortcut: E, activeTabKey: d }),
          },
        ].filter(Boolean),
      [n, a, d],
    ),
    O = async (C) => {
      if (C) {
        c.current = { ...l.current };
        const x = { ...vo, pureModeEnabled: C };
        s(x);
      } else {
        const x = { ...(c.current || vo), pureModeEnabled: C };
        (s(x), (c.current = null));
      }
      await window.modules.game.setDnfAssistantPureMode({ enabled: C });
    },
    S = () =>
      m.jsxs("div", {
        className: hn.pureMode,
        children: [
          m.jsx(yn, {
            type: "primary",
            size: "middle",
            checked: a.pureModeEnabled,
            disableLabelClick: !0,
            onChange: async (C) => {
              const x = C.target.checked;
              await O(x);
            },
            children: m.jsx("span", { className: "text-[16px]", children: "纯净模式" }),
          }),
          st({
            title: m.jsx("span", { children: "勾选纯净模式后，将关闭所有助手功能，设置记录保留" }),
            placement: "top",
            tooltipClassName: "w-[208px]!",
          }),
        ],
      });
  return m.jsxs("div", {
    className: "w-full relative",
    children: [
      r
        ? m.jsx(Ea, {
            className: F(hn.helperModalTab, a.pureModeEnabled && hn.pureModeActive),
            items: R,
            activeKey: d,
            onChange: N,
            holderOverflowHidden: !0,
          })
        : m.jsx(Hs, {
            closeIcon: !0,
            contentClassName: hn.helperContent,
            onModalCancel: $,
            footer: !1,
            title: "辅助设置",
            children: m.jsx(Ea, {
              className: F(hn.helperModalTab, a.pureModeEnabled && hn.pureModeActive),
              items: R,
              activeKey: d,
              onChange: N,
              holderOverflowHidden: !0,
            }),
          }),
      S(),
    ],
  });
}
const Yt = (e, t = !1) => {
    const r = e.filter(vr),
      n = e.filter((o) => !vr(o));
    return t && (r.length === 0 || n.length === 0 || n.length > 1 || (e.length === 1 && vr(e[0])) || r.length > 1)
      ? "仅支持组合键（Ctrl/Shift/Alt+任意键）"
      : n.length > 1
        ? "最多只能输入一个普通键"
        : e.length === 1 && vr(e[0])
          ? "暂不支持单个修饰键"
          : r.length > 1
            ? "最多只能输入一个修饰键"
            : null;
  },
  wb = Object.defineProperty(
    {
      __proto__: null,
      CONFLICT_TEXT: an,
      PROFESSION_LIST: Je,
      PROFESSION_MAP: Yr,
      default: Uv,
      validateGameHotkey: Yt,
    },
    Symbol.toStringTag,
    { value: "Module" },
  );
export { ta as D, Uv as H, Zg as M, wp as R, Ag as a, oh as b, Mh as c, Rd as d, wb as i, Sb as o, th as u, Cb as v };
