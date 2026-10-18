import {
  R as pe,
  o as gn,
  f as ie,
  e as Qe,
  k as mn,
  c as qe,
  _ as Ln,
  b3 as On,
  w as Un,
  j as Rn,
  t as zn,
  m as s,
  aZ as Rt,
  u as Ae,
  r as fn,
  b6 as En,
  ba as Fn,
  n as Bn,
  F as Kn,
  O as zt,
  J as xt,
  M as Te,
  E as Hn,
  an as Wn,
  a1 as Ht,
  a2 as Vn,
  a3 as Jn,
  z as t,
  U as hn,
} from "./tailwind-DQtP6n5j.js";
import { b as Qn, g as qn } from "./window-BSEMtA91.js";
import { c as Wt, f as Xn, r as Zn, p as Vt, g as Yn, M as pn, s as es, W as ts } from "./index-BbZvsS9U.js";
import { R as ns, M as St, a as Jt } from "./index-B4hdJJoS.js";
import { L as ss } from "./index-CBFRn2X5.js";
import { u as as, S as ht, R as be, C as Y, a as wn, b as Pt, c as Qt } from "./index-C7Z26VPw.js";
import { I as Se } from "./index-D3KfuIHC.js";
import { S as pt } from "./index-BL_34-LM.js";
import { t as xn, g as Cn, m as Sn, u as is, b as yn, S as J } from "./index-WCnLFWUe.js";
import { K as qt, u as os, p as rs, i as ls, o as Ot, I as vn, B as gt } from "./index-CzrgshKH.js";
import { I as Ut } from "./index-ia6WZ_dL.js";
import { g as cs, C as Xt } from "./index-CvhCrDcB.js";
import { l as bn } from "./lodash-CCyj-dLb.js";
import { b as ds, i as us, c as gs, T as _e } from "./index-CpGumliM.js";
import { l as V, a2 as ms, am as fs, E as Ue, u as Dt, d as hs, V as ps } from "./mitt-Jadc1If9.js";
import { U as dt, G as h, a as Ce, D as nt } from "./configs-4OMm7zpv.js";
import { E as jn } from "./index-DVlLj_z7.js";
import { l as ws } from "./icon-light-loading-CcTsF_3N.js";
import { b as Pe, i as Nn } from "./index-DNT89nIR.js";
import { P as xs } from "./pet-nZa_Q1Is.js";
import { M as st } from "./index-DXo20xKw.js";
import { U as Ve } from "./upgrader-CAAdElCq.js";
import { s as Cs, f as Ss } from "./upgrader-CICuTijd.js";
import { d as Ge, T as tt } from "./thin-client-dnf-KKRpFLK5.js";
import { T as Pn, t as ys, m as In, l as vs, d as bs, g as js } from "./thin-client-service-DuF0pnVc.js";
import { D as Ns, y as Ps, i as Dn, q as Is, h as Ds, g as Ms, B as ks, C as As } from "./service-cQURVrXX.js";
import { v as Zt, w as Ts } from "./event-DdbNMbUw.js";
var Mn = pe.forwardRef(function (e, n) {
  var a = e.prefixCls,
    i = e.forceRender,
    o = e.className,
    g = e.style,
    d = e.children,
    S = e.isActive,
    x = e.role,
    j = e.classNames,
    k = e.styles,
    P = pe.useState(S || i),
    M = gn(P, 2),
    b = M[0],
    A = M[1];
  return (
    pe.useEffect(
      function () {
        (i || S) && A(!0);
      },
      [i, S],
    ),
    b
      ? pe.createElement(
          "div",
          {
            ref: n,
            className: ie(
              "".concat(a, "-content"),
              Qe(Qe({}, "".concat(a, "-content-active"), S), "".concat(a, "-content-inactive"), !S),
              o,
            ),
            style: g,
            role: x,
          },
          pe.createElement("div", { className: ie("".concat(a, "-content-box"), j?.body), style: k?.body }, d),
        )
      : null
  );
});
Mn.displayName = "PanelContent";
var Gs = [
    "showArrow",
    "headerClass",
    "isActive",
    "onItemClick",
    "forceRender",
    "className",
    "classNames",
    "styles",
    "prefixCls",
    "collapsible",
    "accordion",
    "panelKey",
    "extra",
    "header",
    "expandIcon",
    "openMotion",
    "destroyInactivePanel",
    "children",
  ],
  kn = pe.forwardRef(function (e, n) {
    var a = e.showArrow,
      i = a === void 0 ? !0 : a,
      o = e.headerClass,
      g = e.isActive,
      d = e.onItemClick,
      S = e.forceRender,
      x = e.className,
      j = e.classNames,
      k = j === void 0 ? {} : j,
      P = e.styles,
      M = P === void 0 ? {} : P,
      b = e.prefixCls,
      A = e.collapsible,
      p = e.accordion,
      $ = e.panelKey,
      C = e.extra,
      G = e.header,
      _ = e.expandIcon,
      D = e.openMotion,
      O = e.destroyInactivePanel,
      W = e.children,
      f = mn(e, Gs),
      N = A === "disabled",
      Q = C != null && typeof C != "boolean",
      ee = Qe(
        Qe(
          Qe(
            {
              onClick: function () {
                d?.($);
              },
              onKeyDown: function (X) {
                (X.key === "Enter" || X.keyCode === qt.ENTER || X.which === qt.ENTER) && d?.($);
              },
              role: p ? "tab" : "button",
            },
            "aria-expanded",
            g,
          ),
          "aria-disabled",
          N,
        ),
        "tabIndex",
        N ? -1 : 0,
      ),
      I = typeof _ == "function" ? _(e) : pe.createElement("i", { className: "arrow" }),
      L =
        I &&
        pe.createElement(
          "div",
          qe({ className: "".concat(b, "-expand-icon") }, ["header", "icon"].includes(A) ? ee : {}),
          I,
        ),
      B = ie("".concat(b, "-item"), Qe(Qe({}, "".concat(b, "-item-active"), g), "".concat(b, "-item-disabled"), N), x),
      de = ie(o, "".concat(b, "-header"), Qe({}, "".concat(b, "-collapsible-").concat(A), !!A), k.header),
      ne = Ln({ className: de, style: M.header }, ["header", "icon"].includes(A) ? {} : ee);
    return pe.createElement(
      "div",
      qe({}, f, { ref: n, className: B }),
      pe.createElement(
        "div",
        ne,
        i && L,
        pe.createElement("span", qe({ className: "".concat(b, "-header-text") }, A === "header" ? ee : {}), G),
        Q && pe.createElement("div", { className: "".concat(b, "-extra") }, C),
      ),
      pe.createElement(
        On,
        qe({ visible: g, leavedClassName: "".concat(b, "-content-hidden") }, D, { forceRender: S, removeOnLeave: O }),
        function (se, X) {
          var ue = se.className,
            je = se.style;
          return pe.createElement(
            Mn,
            {
              ref: X,
              prefixCls: b,
              className: ue,
              classNames: k,
              style: je,
              styles: M,
              isActive: g,
              forceRender: S,
              role: p ? "tabpanel" : void 0,
            },
            W,
          );
        },
      ),
    );
  }),
  _s = ["children", "label", "key", "collapsible", "onItemClick", "destroyInactivePanel"],
  $s = function (n, a) {
    var i = a.prefixCls,
      o = a.accordion,
      g = a.collapsible,
      d = a.destroyInactivePanel,
      S = a.onItemClick,
      x = a.activeKey,
      j = a.openMotion,
      k = a.expandIcon;
    return n.map(function (P, M) {
      var b = P.children,
        A = P.label,
        p = P.key,
        $ = P.collapsible,
        C = P.onItemClick,
        G = P.destroyInactivePanel,
        _ = mn(P, _s),
        D = String(p ?? M),
        O = $ ?? g,
        W = G ?? d,
        f = function (ee) {
          O !== "disabled" && (S(ee), C?.(ee));
        },
        N = !1;
      return (
        o ? (N = x[0] === D) : (N = x.indexOf(D) > -1),
        pe.createElement(
          kn,
          qe({}, _, {
            prefixCls: i,
            key: D,
            panelKey: D,
            isActive: N,
            accordion: o,
            openMotion: j,
            expandIcon: k,
            header: A,
            collapsible: O,
            onItemClick: f,
            destroyInactivePanel: W,
          }),
          b,
        )
      );
    });
  },
  Ls = function (n, a, i) {
    if (!n) return null;
    var o = i.prefixCls,
      g = i.accordion,
      d = i.collapsible,
      S = i.destroyInactivePanel,
      x = i.onItemClick,
      j = i.activeKey,
      k = i.openMotion,
      P = i.expandIcon,
      M = n.key || String(a),
      b = n.props,
      A = b.header,
      p = b.headerClass,
      $ = b.destroyInactivePanel,
      C = b.collapsible,
      G = b.onItemClick,
      _ = !1;
    g ? (_ = j[0] === M) : (_ = j.indexOf(M) > -1);
    var D = C ?? d,
      O = function (N) {
        D !== "disabled" && (x(N), G?.(N));
      },
      W = {
        key: M,
        panelKey: M,
        header: A,
        headerClass: p,
        isActive: _,
        prefixCls: o,
        destroyInactivePanel: $ ?? S,
        openMotion: k,
        accordion: g,
        children: n.props.children,
        onItemClick: O,
        expandIcon: P,
        collapsible: D,
      };
    return typeof n.type == "string"
      ? n
      : (Object.keys(W).forEach(function (f) {
          typeof W[f] > "u" && delete W[f];
        }),
        pe.cloneElement(n, W));
  };
function Os(e, n, a) {
  return Array.isArray(e)
    ? $s(e, a)
    : xn(n).map(function (i, o) {
        return Ls(i, o, a);
      });
}
function Us(e) {
  var n = e;
  if (!Array.isArray(n)) {
    var a = Rn(n);
    n = a === "number" || a === "string" ? [n] : [];
  }
  return n.map(function (i) {
    return String(i);
  });
}
var Rs = pe.forwardRef(function (e, n) {
  var a = e.prefixCls,
    i = a === void 0 ? "rc-collapse" : a,
    o = e.destroyInactivePanel,
    g = o === void 0 ? !1 : o,
    d = e.style,
    S = e.accordion,
    x = e.className,
    j = e.children,
    k = e.collapsible,
    P = e.openMotion,
    M = e.expandIcon,
    b = e.activeKey,
    A = e.defaultActiveKey,
    p = e.onChange,
    $ = e.items,
    C = ie(i, x),
    G = os([], {
      value: b,
      onChange: function (Q) {
        return p?.(Q);
      },
      defaultValue: A,
      postState: Us,
    }),
    _ = gn(G, 2),
    D = _[0],
    O = _[1],
    W = function (Q) {
      return O(function () {
        if (S) return D[0] === Q ? [] : [Q];
        var ee = D.indexOf(Q),
          I = ee > -1;
        return I
          ? D.filter(function (L) {
              return L !== Q;
            })
          : [].concat(zn(D), [Q]);
      });
    };
  Un(!j, "[rc-collapse] `children` will be removed in next major version. Please use `items` instead.");
  var f = Os($, j, {
    prefixCls: i,
    accordion: S,
    openMotion: P,
    expandIcon: M,
    collapsible: k,
    destroyInactivePanel: g,
    onItemClick: W,
    activeKey: D,
  });
  return pe.createElement(
    "div",
    qe({ ref: n, className: C, style: d, role: S ? "tablist" : void 0 }, rs(e, { aria: !0, data: !0 })),
    f,
  );
});
const Et = Object.assign(Rs, { Panel: kn });
Et.Panel;
const zs = s.forwardRef((e, n) => {
    const { getPrefixCls: a } = s.useContext(Rt),
      { prefixCls: i, className: o, showArrow: g = !0 } = e,
      d = a("collapse", i),
      S = ie({ [`${d}-no-arrow`]: !g }, o);
    return s.createElement(Et.Panel, Object.assign({ ref: n }, e, { prefixCls: d, className: S }));
  }),
  Es = (e) => {
    const {
        componentCls: n,
        contentBg: a,
        padding: i,
        headerBg: o,
        headerPadding: g,
        collapseHeaderPaddingSM: d,
        collapseHeaderPaddingLG: S,
        collapsePanelBorderRadius: x,
        lineWidth: j,
        lineType: k,
        colorBorder: P,
        colorText: M,
        colorTextHeading: b,
        colorTextDisabled: A,
        fontSizeLG: p,
        lineHeight: $,
        lineHeightLG: C,
        marginSM: G,
        paddingSM: _,
        paddingLG: D,
        paddingXS: O,
        motionDurationSlow: W,
        fontSizeIcon: f,
        contentPadding: N,
        fontHeight: Q,
        fontHeightLG: ee,
      } = e,
      I = `${Ae(j)} ${k} ${P}`;
    return {
      [n]: Object.assign(Object.assign({}, fn(e)), {
        backgroundColor: o,
        border: I,
        borderRadius: x,
        "&-rtl": { direction: "rtl" },
        [`& > ${n}-item`]: {
          borderBottom: I,
          "&:first-child": {
            [`
            &,
            & > ${n}-header`]: { borderRadius: `${Ae(x)} ${Ae(x)} 0 0` },
          },
          "&:last-child": {
            [`
            &,
            & > ${n}-header`]: { borderRadius: `0 0 ${Ae(x)} ${Ae(x)}` },
          },
          [`> ${n}-header`]: Object.assign(
            Object.assign(
              {
                position: "relative",
                display: "flex",
                flexWrap: "nowrap",
                alignItems: "flex-start",
                padding: g,
                color: b,
                lineHeight: $,
                cursor: "pointer",
                transition: `all ${W}, visibility 0s`,
              },
              En(e),
            ),
            {
              [`> ${n}-header-text`]: { flex: "auto" },
              [`${n}-expand-icon`]: { height: Q, display: "flex", alignItems: "center", paddingInlineEnd: G },
              [`${n}-arrow`]: Object.assign(Object.assign({}, Fn()), {
                fontSize: f,
                transition: `transform ${W}`,
                svg: { transition: `transform ${W}` },
              }),
              [`${n}-header-text`]: { marginInlineEnd: "auto" },
            },
          ),
          [`${n}-collapsible-header`]: {
            cursor: "default",
            [`${n}-header-text`]: { flex: "none", cursor: "pointer" },
            [`${n}-expand-icon`]: { cursor: "pointer" },
          },
          [`${n}-collapsible-icon`]: { cursor: "unset", [`${n}-expand-icon`]: { cursor: "pointer" } },
        },
        [`${n}-content`]: {
          color: M,
          backgroundColor: a,
          borderTop: I,
          [`& > ${n}-content-box`]: { padding: N },
          "&-hidden": { display: "none" },
        },
        "&-small": {
          [`> ${n}-item`]: {
            [`> ${n}-header`]: {
              padding: d,
              paddingInlineStart: O,
              [`> ${n}-expand-icon`]: { marginInlineStart: e.calc(_).sub(O).equal() },
            },
            [`> ${n}-content > ${n}-content-box`]: { padding: _ },
          },
        },
        "&-large": {
          [`> ${n}-item`]: {
            fontSize: p,
            lineHeight: C,
            [`> ${n}-header`]: {
              padding: S,
              paddingInlineStart: i,
              [`> ${n}-expand-icon`]: { height: ee, marginInlineStart: e.calc(D).sub(i).equal() },
            },
            [`> ${n}-content > ${n}-content-box`]: { padding: D },
          },
        },
        [`${n}-item:last-child`]: { borderBottom: 0, [`> ${n}-content`]: { borderRadius: `0 0 ${Ae(x)} ${Ae(x)}` } },
        [`& ${n}-item-disabled > ${n}-header`]: {
          "\n          &,\n          & > .arrow\n        ": { color: A, cursor: "not-allowed" },
        },
        [`&${n}-icon-position-end`]: {
          [`& > ${n}-item`]: {
            [`> ${n}-header`]: { [`${n}-expand-icon`]: { order: 1, paddingInlineEnd: 0, paddingInlineStart: G } },
          },
        },
      }),
    };
  },
  Fs = (e) => {
    const { componentCls: n } = e,
      a = `> ${n}-item > ${n}-header ${n}-arrow`;
    return { [`${n}-rtl`]: { [a]: { transform: "rotate(180deg)" } } };
  },
  Bs = (e) => {
    const { componentCls: n, headerBg: a, borderlessContentPadding: i, borderlessContentBg: o, colorBorder: g } = e;
    return {
      [`${n}-borderless`]: {
        backgroundColor: a,
        border: 0,
        [`> ${n}-item`]: { borderBottom: `1px solid ${g}` },
        [`
        > ${n}-item:last-child,
        > ${n}-item:last-child ${n}-header
      `]: { borderRadius: 0 },
        [`> ${n}-item:last-child`]: { borderBottom: 0 },
        [`> ${n}-item > ${n}-content`]: { backgroundColor: o, borderTop: 0 },
        [`> ${n}-item > ${n}-content > ${n}-content-box`]: { padding: i },
      },
    };
  },
  Ks = (e) => {
    const { componentCls: n, paddingSM: a } = e;
    return {
      [`${n}-ghost`]: {
        backgroundColor: "transparent",
        border: 0,
        [`> ${n}-item`]: {
          borderBottom: 0,
          [`> ${n}-content`]: {
            backgroundColor: "transparent",
            border: 0,
            [`> ${n}-content-box`]: { paddingBlock: a },
          },
        },
      },
    };
  },
  Hs = (e) => ({
    headerPadding: `${e.paddingSM}px ${e.padding}px`,
    headerBg: e.colorFillAlter,
    contentPadding: `${e.padding}px 16px`,
    contentBg: e.colorBgContainer,
    borderlessContentPadding: `${e.paddingXXS}px 16px ${e.padding}px`,
    borderlessContentBg: "transparent",
  }),
  Ws = Cn(
    "Collapse",
    (e) => {
      const n = Sn(e, {
        collapseHeaderPaddingSM: `${Ae(e.paddingXS)} ${Ae(e.paddingSM)}`,
        collapseHeaderPaddingLG: `${Ae(e.padding)} ${Ae(e.paddingLG)}`,
        collapsePanelBorderRadius: e.borderRadiusLG,
      });
      return [Es(n), Bs(n), Ks(n), Fs(n), cs(n)];
    },
    Hs,
  ),
  Vs = s.forwardRef((e, n) => {
    const { getPrefixCls: a, direction: i, expandIcon: o, className: g, style: d } = Bn("collapse"),
      {
        prefixCls: S,
        className: x,
        rootClassName: j,
        style: k,
        bordered: P = !0,
        ghost: M,
        size: b,
        expandIconPosition: A = "start",
        children: p,
        destroyInactivePanel: $,
        destroyOnHidden: C,
        expandIcon: G,
      } = e,
      _ = is((ne) => {
        var se;
        return (se = b ?? ne) !== null && se !== void 0 ? se : "middle";
      }),
      D = a("collapse", S),
      O = a(),
      [W, f, N] = Ws(D),
      Q = s.useMemo(() => (A === "left" ? "start" : A === "right" ? "end" : A), [A]),
      ee = G ?? o,
      I = s.useCallback(
        (ne = {}) => {
          const se =
            typeof ee == "function"
              ? ee(ne)
              : s.createElement(ns, {
                  rotate: ne.isActive ? (i === "rtl" ? -90 : 90) : void 0,
                  "aria-label": ne.isActive ? "expanded" : "collapsed",
                });
          return Wt(se, () => {
            var X;
            return { className: ie((X = se.props) === null || X === void 0 ? void 0 : X.className, `${D}-arrow`) };
          });
        },
        [ee, D, i],
      ),
      L = ie(
        `${D}-icon-position-${Q}`,
        { [`${D}-borderless`]: !P, [`${D}-rtl`]: i === "rtl", [`${D}-ghost`]: !!M, [`${D}-${_}`]: _ !== "middle" },
        g,
        x,
        j,
        f,
        N,
      ),
      B = s.useMemo(
        () => Object.assign(Object.assign({}, ls(O)), { motionAppear: !1, leavedClassName: `${D}-content-hidden` }),
        [O, D],
      ),
      de = s.useMemo(
        () =>
          p
            ? xn(p).map((ne, se) => {
                var X, ue;
                const je = ne.props;
                if (je?.disabled) {
                  const ce = (X = ne.key) !== null && X !== void 0 ? X : String(se),
                    ze = Object.assign(Object.assign({}, Ot(ne.props, ["disabled"])), {
                      key: ce,
                      collapsible: (ue = je.collapsible) !== null && ue !== void 0 ? ue : "disabled",
                    });
                  return Wt(ne, ze);
                }
                return ne;
              })
            : null,
        [p],
      );
    return W(
      s.createElement(
        Et,
        Object.assign({ ref: n, openMotion: B }, Ot(e, ["rootClassName"]), {
          expandIcon: I,
          prefixCls: D,
          className: L,
          style: Object.assign(Object.assign({}, d), k),
          destroyInactivePanel: C ?? $,
        }),
        de,
      ),
    );
  }),
  Js = Object.assign(Vs, { Panel: zs }),
  Qs = (e) => {
    const { paddingXXS: n, lineWidth: a, tagPaddingHorizontal: i, componentCls: o, calc: g } = e,
      d = g(i).sub(a).equal(),
      S = g(n).sub(a).equal();
    return {
      [o]: Object.assign(Object.assign({}, fn(e)), {
        display: "inline-block",
        height: "auto",
        marginInlineEnd: e.marginXS,
        paddingInline: d,
        fontSize: e.tagFontSize,
        lineHeight: e.tagLineHeight,
        whiteSpace: "nowrap",
        background: e.defaultBg,
        border: `${Ae(e.lineWidth)} ${e.lineType} ${e.colorBorder}`,
        borderRadius: e.borderRadiusSM,
        opacity: 1,
        transition: `all ${e.motionDurationMid}`,
        textAlign: "start",
        position: "relative",
        [`&${o}-rtl`]: { direction: "rtl" },
        "&, a, a:hover": { color: e.defaultColor },
        [`${o}-close-icon`]: {
          marginInlineStart: S,
          fontSize: e.tagIconSize,
          color: e.colorIcon,
          cursor: "pointer",
          transition: `all ${e.motionDurationMid}`,
          "&:hover": { color: e.colorTextHeading },
        },
        [`&${o}-has-color`]: {
          borderColor: "transparent",
          [`&, a, a:hover, ${e.iconCls}-close, ${e.iconCls}-close:hover`]: { color: e.colorTextLightSolid },
        },
        "&-checkable": {
          backgroundColor: "transparent",
          borderColor: "transparent",
          cursor: "pointer",
          [`&:not(${o}-checkable-checked):hover`]: { color: e.colorPrimary, backgroundColor: e.colorFillSecondary },
          "&:active, &-checked": { color: e.colorTextLightSolid },
          "&-checked": { backgroundColor: e.colorPrimary, "&:hover": { backgroundColor: e.colorPrimaryHover } },
          "&:active": { backgroundColor: e.colorPrimaryActive },
        },
        "&-hidden": { display: "none" },
        [`> ${e.iconCls} + span, > span + ${e.iconCls}`]: { marginInlineStart: d },
      }),
      [`${o}-borderless`]: { borderColor: "transparent", background: e.tagBorderlessBg },
    };
  },
  Ft = (e) => {
    const { lineWidth: n, fontSizeIcon: a, calc: i } = e,
      o = e.fontSizeSM;
    return Sn(e, {
      tagFontSize: o,
      tagLineHeight: Ae(i(e.lineHeightSM).mul(o).equal()),
      tagIconSize: i(a).sub(i(n).mul(2)).equal(),
      tagPaddingHorizontal: 8,
      tagBorderlessBg: e.defaultBg,
    });
  },
  Bt = (e) => ({
    defaultBg: new Kn(e.colorFillQuaternary).onBackground(e.colorBgContainer).toHexString(),
    defaultColor: e.colorText,
  }),
  An = Cn(
    "Tag",
    (e) => {
      const n = Ft(e);
      return Qs(n);
    },
    Bt,
  );
var qs = function (e, n) {
  var a = {};
  for (var i in e) Object.prototype.hasOwnProperty.call(e, i) && n.indexOf(i) < 0 && (a[i] = e[i]);
  if (e != null && typeof Object.getOwnPropertySymbols == "function")
    for (var o = 0, i = Object.getOwnPropertySymbols(e); o < i.length; o++)
      n.indexOf(i[o]) < 0 && Object.prototype.propertyIsEnumerable.call(e, i[o]) && (a[i[o]] = e[i[o]]);
  return a;
};
const Xs = s.forwardRef((e, n) => {
    const { prefixCls: a, style: i, className: o, checked: g, children: d, icon: S, onChange: x, onClick: j } = e,
      k = qs(e, ["prefixCls", "style", "className", "checked", "children", "icon", "onChange", "onClick"]),
      { getPrefixCls: P, tag: M } = s.useContext(Rt),
      b = (_) => {
        (x?.(!g), j?.(_));
      },
      A = P("tag", a),
      [p, $, C] = An(A),
      G = ie(A, `${A}-checkable`, { [`${A}-checkable-checked`]: g }, M?.className, o, $, C);
    return p(
      s.createElement(
        "span",
        Object.assign({}, k, {
          ref: n,
          style: Object.assign(Object.assign({}, i), M?.style),
          className: G,
          onClick: b,
        }),
        S,
        s.createElement("span", null, d),
      ),
    );
  }),
  Zs = (e) =>
    ds(e, (n, { textColor: a, lightBorderColor: i, lightColor: o, darkColor: g }) => ({
      [`${e.componentCls}${e.componentCls}-${n}`]: {
        color: a,
        background: o,
        borderColor: i,
        "&-inverse": { color: e.colorTextLightSolid, background: g, borderColor: g },
        [`&${e.componentCls}-borderless`]: { borderColor: "transparent" },
      },
    })),
  Ys = yn(
    ["Tag", "preset"],
    (e) => {
      const n = Ft(e);
      return Zs(n);
    },
    Bt,
  );
function ea(e) {
  return typeof e != "string" ? e : e.charAt(0).toUpperCase() + e.slice(1);
}
const jt = (e, n, a) => {
    const i = ea(a);
    return {
      [`${e.componentCls}${e.componentCls}-${n}`]: {
        color: e[`color${a}`],
        background: e[`color${i}Bg`],
        borderColor: e[`color${i}Border`],
        [`&${e.componentCls}-borderless`]: { borderColor: "transparent" },
      },
    };
  },
  ta = yn(
    ["Tag", "status"],
    (e) => {
      const n = Ft(e);
      return [
        jt(n, "success", "Success"),
        jt(n, "processing", "Info"),
        jt(n, "error", "Error"),
        jt(n, "warning", "Warning"),
      ];
    },
    Bt,
  );
var na = function (e, n) {
  var a = {};
  for (var i in e) Object.prototype.hasOwnProperty.call(e, i) && n.indexOf(i) < 0 && (a[i] = e[i]);
  if (e != null && typeof Object.getOwnPropertySymbols == "function")
    for (var o = 0, i = Object.getOwnPropertySymbols(e); o < i.length; o++)
      n.indexOf(i[o]) < 0 && Object.prototype.propertyIsEnumerable.call(e, i[o]) && (a[i[o]] = e[i[o]]);
  return a;
};
const sa = s.forwardRef((e, n) => {
    const {
        prefixCls: a,
        className: i,
        rootClassName: o,
        style: g,
        children: d,
        icon: S,
        color: x,
        onClose: j,
        bordered: k = !0,
        visible: P,
      } = e,
      M = na(e, [
        "prefixCls",
        "className",
        "rootClassName",
        "style",
        "children",
        "icon",
        "color",
        "onClose",
        "bordered",
        "visible",
      ]),
      { getPrefixCls: b, direction: A, tag: p } = s.useContext(Rt),
      [$, C] = s.useState(!0),
      G = Ot(M, ["closeIcon", "closable"]);
    s.useEffect(() => {
      P !== void 0 && C(P);
    }, [P]);
    const _ = us(x),
      D = gs(x),
      O = _ || D,
      W = Object.assign(Object.assign({ backgroundColor: x && !O ? x : void 0 }, p?.style), g),
      f = b("tag", a),
      [N, Q, ee] = An(f),
      I = ie(
        f,
        p?.className,
        {
          [`${f}-${x}`]: O,
          [`${f}-has-color`]: x && !O,
          [`${f}-hidden`]: !$,
          [`${f}-rtl`]: A === "rtl",
          [`${f}-borderless`]: !k,
        },
        i,
        o,
        Q,
        ee,
      ),
      L = (ue) => {
        (ue.stopPropagation(), j?.(ue), !ue.defaultPrevented && C(!1));
      },
      [, B] = Xn(Vt(e), Vt(p), {
        closable: !1,
        closeIconRender: (ue) => {
          const je = s.createElement("span", { className: `${f}-close-icon`, onClick: L }, ue);
          return Zn(ue, je, (ce) => ({
            onClick: (ze) => {
              var Fe;
              ((Fe = ce?.onClick) === null || Fe === void 0 || Fe.call(ce, ze), L(ze));
            },
            className: ie(ce?.className, `${f}-close-icon`),
          }));
        },
      }),
      de = typeof M.onClick == "function" || (d && d.type === "a"),
      ne = S || null,
      se = ne ? s.createElement(s.Fragment, null, ne, d && s.createElement("span", null, d)) : d,
      X = s.createElement(
        "span",
        Object.assign({}, G, { ref: n, className: I, style: W }),
        se,
        B,
        _ && s.createElement(Ys, { key: "preset", prefixCls: f }),
        D && s.createElement(ta, { key: "status", prefixCls: f }),
      );
    return N(de ? s.createElement(Yn, { component: "Tag" }, X) : X);
  }),
  Tn = sa;
Tn.CheckableTag = Xs;
var aa = {
    icon: {
      tag: "svg",
      attrs: { viewBox: "0 0 1024 1024", focusable: "false" },
      children: [
        {
          tag: "path",
          attrs: {
            d: "M715.8 493.5L335 165.1c-14.2-12.2-35-1.2-35 18.5v656.8c0 19.7 20.8 30.7 35 18.5l380.8-328.4c10.9-9.4 10.9-27.6 0-37z",
          },
        },
      ],
    },
    name: "caret-right",
    theme: "outlined",
  },
  ia = function (n, a) {
    return s.createElement(vn, qe({}, n, { ref: a, icon: aa }));
  },
  oa = s.forwardRef(ia),
  ra = {
    icon: {
      tag: "svg",
      attrs: { viewBox: "64 64 896 896", focusable: "false" },
      children: [
        {
          tag: "path",
          attrs: {
            d: "M512 64C264.6 64 64 264.6 64 512s200.6 448 448 448 448-200.6 448-448S759.4 64 512 64zm0 820c-205.4 0-372-166.6-372-372s166.6-372 372-372 372 166.6 372 372-166.6 372-372 372z",
          },
        },
        {
          tag: "path",
          attrs: {
            d: "M464 336a48 48 0 1096 0 48 48 0 10-96 0zm72 112h-48c-4.4 0-8 3.6-8 8v272c0 4.4 3.6 8 8 8h48c4.4 0 8-3.6 8-8V456c0-4.4-3.6-8-8-8z",
          },
        },
      ],
    },
    name: "info-circle",
    theme: "outlined",
  },
  la = function (n, a) {
    return s.createElement(vn, qe({}, n, { ref: a, icon: ra }));
  },
  ca = s.forwardRef(la);
function da(e) {
  const [n, a] = s.useState([]),
    [i, o] = s.useState(),
    [g, d] = s.useState(),
    [S, x] = s.useState(""),
    [j, k] = s.useState(!1),
    P = g?.optionalGameStartArgs ?? [],
    M = s.useMemo(() => n.map((C) => ({ value: V(C.identify), label: C.name })), [n]),
    b = s.useMemo(() => P.map((C) => ({ label: C.name, value: C.args })), [P]),
    A = s.useCallback((C) => {
      o(C);
    }, []);
  (s.useEffect(() => {
    (async () => {
      try {
        const G = await window.modules.game.getGameList();
        a(G);
      } catch (G) {
        console.error("加载游戏列表失败", G);
      }
    })();
  }, []),
    s.useEffect(() => {
      (async () => {
        const G = e ?? (await window.modules.game.getCurrentGame()).identify;
        if (G && n.length > 0) {
          const _ = V(G);
          n.some((O) => V(O.identify) === _) && o(_);
        }
      })();
    }, [e, n]));
  const p = s.useCallback(async () => {
    try {
      const C = Yt(n, i);
      if (!i || !n.length || !C) {
        (d(void 0), x(""), k(!1));
        return;
      }
      const G = await zt(),
        _ = G.getGameConfig(C.identify);
      d(_);
      const D = await window.utils.electronStore.storeGet(xt.GameOptionalStartArgs, {
          withGameIdentify: !0,
          gameIdentify: C.identify,
        }),
        O = _?.optionalGameStartArgs ?? [],
        W = (D ? O.find((N) => N.name === D)?.args : O[0]?.args) ?? "";
      if ((x(W), await ms())) {
        const N = n.some((Q) => (G.getGameConfig(Q.identify)?.optionalGameStartArgs?.length ?? 0) > 0);
        k(N);
      } else k(O.length > 0);
    } catch (C) {
      console.error("获取游戏启动选项失败:", C, JSON.stringify(C));
    }
  }, [i, n]);
  s.useEffect(() => {
    p();
  }, [p]);
  const $ = s.useCallback(
    async (C) => {
      try {
        x(C);
        const G = Yt(n, i);
        if (!G) return;
        const _ = g?.optionalGameStartArgs?.find((D) => D.args === C);
        _ &&
          (await window.utils.electronStore.storeSet(xt.GameOptionalStartArgs, _.name, {
            withGameIdentify: !0,
            gameIdentify: G.identify,
          }));
      } catch (G) {
        console.error("保存启动选项失败:", G, JSON.stringify(G));
      }
    },
    [i, n, g],
  );
  return {
    gameSelectOptions: M,
    selectedGameKey: i,
    handleGameSelectChange: A,
    gameConfig: g,
    optionalGameStartArgs: P,
    startArgOptions: b,
    selectedArg: S,
    hasLaunchOptions: j,
    handleArgChange: $,
    refresh: p,
  };
}
const Yt = (e, n) => (n ? e.find((a) => V(a.identify) === n) : void 0);
function ua(e) {
  return new Promise((n, a) => {
    try {
      const i = document.createElement("script");
      ((i.type = "text/javascript"),
        (i.textContent = e),
        (i.onload = () => {
          (console.log("Script executed successfully"), n());
        }),
        (i.onerror = (o) => {
          (console.error("Failed to execute script:", o), a(o));
        }),
        document.head.appendChild(i),
        setTimeout(() => {
          (console.log("Script executed successfully (timeout fallback)"), n());
        }, 100));
    } catch (i) {
      (console.error("Failed to create script element:", i), a(i));
    }
  });
}
const ga = async (e, n) => {
  try {
    const a = await window.modules.microApp.getAppRendererScriptContent(e, n);
    a ? await ua(a) : console.warn("Script content is empty");
  } catch (a) {
    console.error("Script loading failed:", a);
  }
};
var ma = ((e) => ((e.PLANE = "2D"), (e.STEREOSCOPIC = "3D"), e))(ma || {});
const xe = "[usePet]",
  en = { inInstallWhitelist: !1, inStartWhitelist: !1 },
  fa = (e) => {
    switch (e) {
      case Pe.Ready:
        return "ready";
      case Pe.Exception:
      case Pe.UpdateFailed:
        return "disable";
      case Pe.Updating:
        return "updating";
      case Pe.Initializing:
        return "initializing";
      case Pe.None:
        return "none";
      case Pe.Uninstalling:
      case Pe.Uninstalled:
        return "uninstall";
      default:
        return "prepare";
    }
  },
  zo = (e = {}) => {
    const { useWhitelist: n = !1, showPetAgreementModal: a } = e,
      i = as((f) => f.loginInfo),
      [o, g] = s.useState(en),
      [d, S] = s.useState(Pe.None),
      x = s.useMemo(() => fa(d), [d]),
      [j, k] = s.useState(!1),
      P = s.useMemo(() => _n(i?.openid), [i]),
      M = s.useMemo(() => !!i?.openid, [i]),
      b = s.useMemo(() => Nn(Te.PET) && o.inInstallWhitelist, [d, o.inInstallWhitelist]),
      A = async () => {
        if (!n) return { inInstallWhitelist: !0, inStartWhitelist: !0 };
        const f = await window.modules.microApp.getPetWhitelist();
        return (
          console.log(`${xe} get whitelist from main:', ${JSON.stringify(f)}`),
          f.enabled ? f.whitelist : { inInstallWhitelist: !0, inStartWhitelist: !0 }
        );
      },
      p = () => {
        ga(Te.PET);
      },
      $ = () =>
        Gn((N) => {
          (console.log(`${xe} status changed:`, N), S(N), N === Pe.Ready && p());
        }),
      C = async (f) => {
        k(!0);
        try {
          if (await O()) {
            console.log(`${xe} pet was uninstall do not open`);
            return;
          }
          const N = [`-game-mode=${f}`];
          (console.log(`${xe} open , args:`, N),
            await window.modules.microApp.invokeAppMethod(Te.PET, xs.SPAWN_DESKTOP_PET, N),
            await window.utils.electronStore.storeSet(P, !0));
        } catch (N) {
          console.error(`${xe} open failed:`, N);
        } finally {
          k(!1);
        }
      },
      G = async (f) => {
        if ((await tn()) === Pe.Uninstalling) {
          console.log(`${xe} pet is uninstalling do not init and start`);
          return;
        }
        (console.log(`${xe} re init and spawn`), await window.modules.microApp.reInitialize(Te.PET), await C(f));
      },
      _ = async (f) => {
        if ((console.log(`${xe}check protocal and spawn showPetAgreementModal is ${!a}`), !!a))
          try {
            (await a()) && (await G(f));
          } catch (N) {
            console.error(`${xe} checkProtocalAndStart error:`, N);
          }
      },
      D = s.useCallback(
        bn.debounce(async (f) => {
          if (!b) return;
          if (!o.inStartWhitelist) {
            (console.log(`${xe} not in start whitelist, block open`),
              st.error({ title: "提示", content: "抱歉，您暂未获得当前功能的体验资格" }));
            return;
          }
          const N = await window.modules.microApp.getIsNeedConfirm(Te.PET),
            Q = await window.modules.microApp.checkPetAgreement();
          if ((console.log(`${xe} is need confirm, ${N}, status is  ${x} check result:`, Q), !Q && N)) {
            await _(f);
            return;
          }
          if (x === "none" || x === "disable" || x === "uninstall") {
            await G(f);
            return;
          }
          if (x === "ready") {
            await C(f);
            return;
          }
          console.log(`${xe} ignore open request, status=${x}`);
        }, 300),
        [b, o, x],
      ),
      O = async () => {
        const f = await tn();
        return [Pe.Uninstalling, Pe.Uninstalled].includes(f);
      },
      W = async () => {
        if (!M || !b || (await O())) return;
        const f = await window.modules.microApp.checkPetAgreement();
        if ((console.log(`${xe} agreed ${f}`), !f)) return;
        const N = await window.utils.electronStore.storeGet(P);
        (console.log(`${xe} flag ${N}`),
          N && (console.log(`${xe} auto init pet`), await window.modules.microApp.reInitialize(Te.PET)));
      };
    return (
      s.useEffect(() => {
        W();
      }, [M, b]),
      s.useEffect(() => {
        if (!i) {
          g(en);
          return;
        }
        let f = !1;
        return (
          A()
            .then((N) => {
              f || (console.log(`${xe} fetch whitelist:`, N), g(N));
            })
            .catch((N) => {
              console.error(`${xe} fetch whitelist failed`, N);
            }),
          () => {
            f = !0;
          }
        );
      }, [i]),
      s.useEffect(() => {
        if (!n) return;
        const f = pa((N) => {
          (console.log(`${xe} pet whitelist changed:`, N),
            g(N.enabled ? N.whitelist : { inInstallWhitelist: !0, inStartWhitelist: !0 }));
        });
        return () => {
          f();
        };
      }, [n]),
      s.useEffect(() => {
        if (!b) return;
        const f = $();
        return () => {
          f();
        };
      }, [b]),
      { isPetEnabled: b, status: j && !wa(x) ? "starting" : x, onOpenPet: D }
    );
  },
  Gn = (e) => window.modules.microApp.onAppStatusChanged(Te.PET, e),
  ha = (e) => window.modules.microApp.onAppInfoChanged(Te.PET, e),
  pa = (e) => window.modules.microApp.onPetWhitelistChanged(e),
  tn = async () => await window.modules.microApp.getAppStatus(Te.PET),
  _n = (e) => `${Hn().GAME}_${e}_${xt.desktopPetLaunchedBefore}`,
  wa = (e) => e === "uninstall";
class Re {
  upgrader;
  login;
  game;
  listener;
  static instance = null;
  constructor() {
    const { upgrader: n, launcherLogin: a, game: i } = window.modules;
    ((this.upgrader = n), (this.login = a), (this.game = i));
  }
  static async getInstance() {
    return (Re.instance || ((Re.instance = new Re()), await Re.instance.initialize()), Re.instance);
  }
  async initialize() {
    (await this.upgrader.initialize(),
      this.upgrader.onUpgradeResult(async (n) => {
        if (n.code === Ve.Success) {
          if (!(await this.game.isAnyGameInstanceRunning())) {
            this.listener?.onUpgradeFinish(n.result?.newVersion ?? "", n.result?.upgradeType ?? dt.OptionalUpgrade);
            return;
          }
          this.game.onGameExited(async () => {
            (await this.game.isAnyGameInstanceRunning()) ||
              this.listener?.onUpgradeFinish(n.result?.newVersion ?? "", n.result?.upgradeType ?? dt.OptionalUpgrade);
          });
        }
      }),
      fs() &&
        (this.upgrader.onNewVersion(async (n) => {
          this.processNewVersion(n);
        }),
        this.upgrader.checkUpgrade(),
        this.login.onUserLogin(() => {
          this.upgrader.checkUpgrade().then((n) => {
            n.code === Ve.Success &&
              n.result?.needUpgrade &&
              n.result?.upgradeType === dt.ForceUpgrade &&
              this.listener?.onNewVersionPopup(n.result.newVersion, n.result.upgradeDescription ?? "", dt.ForceUpgrade);
          });
        })));
  }
  setListener(n) {
    this.listener = n;
  }
  async processNewVersion(n) {
    console.log("[UpgraderService] processNewVersion", JSON.stringify(n));
    const a = (await this.getUserConfig()).autoUpdate;
    (a
      ? (console.log("start auto upgrade"), await this.upgrader.startUpgrade(!1))
      : console.log("not start auto upgrade, enableAutoUpdate: ", a),
      this.listener?.onNewVersion(n.newVersion, n.upgradeDescription, n.upgradeType));
  }
  async getCurrentVersion() {
    return this.upgrader.getCurrentLauncherVersion();
  }
  async setUserConfig(n) {
    (await window.utils.electronStore.storeSet(xt.UpgraderUserConfig, n), n.autoUpdate && this.checkUpgrade());
  }
  async getUserConfig() {
    const n = await window.utils.electronStore.storeGet(xt.UpgraderUserConfig);
    return n || { autoUpdate: !1 };
  }
  async checkUpgrade() {
    return this.upgrader.checkUpgrade();
  }
  async isVersionDownloaded(n) {
    return this.upgrader.isVersionDownloaded(n);
  }
  async startUpgrade() {
    const n = await this.upgrader.startUpgrade(!0);
    return (
      n.code === Ve.Success && window.app.confirmQuit(),
      console.warn("[UpgraderService] start upgrade result: ", JSON.stringify(n)),
      n
    );
  }
  async startFixLauncher() {
    const n = await this.upgrader.startFixLauncher(),
      a = await Wn();
    return (
      await Ht.getInstance().report({ table: Jn.UIFlow, eventId: Vn.LauncherFixStartUI, gameIdentify: a.identify }),
      await Ht.getInstance().forceFlush(),
      n.code === Ve.Success && window.app.confirmQuit(),
      console.warn("[UpgraderService] start fix launcher result: ", JSON.stringify(n)),
      n
    );
  }
  async startNewVersion() {
    const n = await this.upgrader.restartNewVersionLauncher();
    return n.code !== Ve.Success
      ? (console.error("[UpgraderService] start new version result: ", JSON.stringify(n)), n)
      : (window.app.confirmQuit(), { code: Ve.Success, codeDesc: "重启新版本成功" });
  }
}
const xa = "systemSettingsContent__CYZU5",
  nn = { systemSettingsContent: xa },
  Ca = (e) =>
    t.jsx(St, {
      contentMain: t.jsxs(J, {
        direction: "vertical",
        size: 32,
        className: "w-full",
        children: [
          t.jsxs(J, {
            direction: "vertical",
            size: 16,
            className: "w-full",
            children: [
              t.jsx(Se, { title: "基础设置" }),
              t.jsx(ss, {
                data: [
                  {
                    title: t.jsxs("div", {
                      className: "flex items-center gap-4 w-full",
                      children: [
                        t.jsx("div", {
                          className: "flex-1 overflow-hidden",
                          children: t.jsx("p", {
                            className:
                              "block overflow-hidden text-ellipsis whitespace-nowrap text-[18px] text-[#ffffff]",
                            children: "开机自启动",
                          }),
                        }),
                        t.jsx(ht, {
                          checkedChildren: "ON",
                          unCheckedChildren: "OFF",
                          checked: e.settings.autoStartOnBoot,
                          onChange: e.handleAutoStartOnBootChange,
                        }),
                      ],
                    }),
                  },
                  {
                    title: t.jsxs("div", {
                      className: "flex items-center gap-4 w-full",
                      children: [
                        t.jsx("div", {
                          className: "flex-1 overflow-hidden",
                          children: t.jsx("p", {
                            className:
                              "block overflow-hidden text-ellipsis whitespace-nowrap text-[18px] text-[#ffffff]",
                            children: "退出游戏时弹出",
                          }),
                        }),
                        t.jsx(ht, {
                          checkedChildren: "ON",
                          unCheckedChildren: "OFF",
                          checked: e.settings.showMainWindowOnGameExit,
                          onChange: e.handleShowOnExitChange,
                        }),
                      ],
                    }),
                  },
                ],
              }),
            ],
          }),
          e.hasLaunchOptions &&
            t.jsx(Se, {
              title: "游戏启动选项",
              content: t.jsx(J, {
                direction: "vertical",
                size: 16,
                className: "w-full",
                children: t.jsxs(be, {
                  gutter: [8, 8],
                  align: "middle",
                  justify: "space-between",
                  children: [
                    t.jsx(Y, { flex: 1, children: t.jsx("h4", { children: "设置后，下次启动游戏将使用此选项" }) }),
                    t.jsx(Y, {
                      children: t.jsx(pt, {
                        title: "",
                        width: 150,
                        options: e.startArgOptions,
                        value: e.selectedArg,
                        onChange: e.handleOptionalGameArgChange,
                      }),
                    }),
                  ],
                }),
              }),
            }),
          t.jsx(Se, {
            title: "关闭设置",
            content: t.jsxs(J, {
              direction: "vertical",
              size: 16,
              children: [
                t.jsx("h3", { children: "关闭窗口" }),
                t.jsxs(wn, {
                  gap: 48,
                  value: e.settings.mainWindowCloseAction,
                  onChange: e.handleCloseChange,
                  children: [
                    t.jsx(Pt, { type: "default", value: "minimize", children: "最小化到系统托盘" }),
                    t.jsx(Pt, { type: "default", value: "quit", children: "退出启动器" }),
                  ],
                }),
              ],
            }),
          }),
        ],
      }),
    }),
  Sa = "collapse__xE2p2",
  ya = { collapse: Sa },
  va = s.memo(function (n) {
    const { items: a, defaultActiveKey: i, activeKey: o, onChange: g, className: d, expandAll: S = !1, ...x } = n,
      j = s.useMemo(
        () =>
          S && a && a.length > 0
            ? a
                .map((k) => {
                  const P = k.key;
                  return P == null ? null : typeof P == "string" || typeof P == "number" ? String(P) : null;
                })
                .filter((k) => k !== null)
            : i,
        [i, S, a],
      );
    return t.jsx(Js, {
      ghost: !0,
      items: a,
      defaultActiveKey: j,
      activeKey: o,
      onChange: g,
      expandIcon: ({ isActive: k }) => t.jsx(oa, { rotate: k ? 90 : 0 }),
      className: `${ya.collapse} ${d || ""}`,
      ...x,
    });
  }),
  ba = (e) => {
    const [n, a] = s.useState("full"),
      [i, o] = s.useState(e.settings.downloadSpeedLimit);
    s.useEffect(() => {
      e.settings.downloadSpeedLimit === "0" ? (a("full"), o("")) : (a("limit"), o(e.settings.downloadSpeedLimit));
    }, [e.settings.downloadSpeedLimit]);
    const g = (p) => {
        (a(p.target.value),
          p.target.value === "full"
            ? e.handleDownloadSpeedLimitChange("0")
            : e.handleDownloadSpeedLimitChange(i || "0"));
      },
      d = (p) => {
        const $ = p.replace(/[^0-9]/g, "");
        o($);
      },
      S = () => {
        const p = parseInt(i, 10);
        if (isNaN(p) || p < 1 || p > 9999) {
          o("");
          return;
        }
        e.handleDownloadSpeedLimitChange(String(p));
      },
      x = s.useMemo(() => Array.from(e.isGameRunningMap.values()).some((p) => p), [e.isGameRunningMap]),
      j = s.useMemo(
        () => Object.entries(e.settings.gameCollectionSettings).map(([p, $]) => ({ value: p, label: $.gameName })),
        [e.settings.gameCollectionSettings],
      ),
      [k, P] = s.useState(void 0);
    s.useEffect(() => {
      const p = j.map(($) => $.value);
      if (!k || !p.includes(k)) {
        const $ = e.currentGameKey && p.includes(e.currentGameKey) ? e.currentGameKey : p[0];
        P($);
      }
    }, [j, e.currentGameKey, k]);
    const M = s.useMemo(() => {
        if (k) return e.settings.gameCollectionSettings[k]?.gameIdentify;
      }, [k, e.settings.gameCollectionSettings]),
      b = s.useMemo(() => e.getOperateBtnStatus(k, Ct.FIX), [e.getOperateBtnStatus, k]),
      A = () => {
        const p = e.settings.gameCollectionSettings;
        return Object.entries(p).map(([$, C]) => {
          const G = e.isThinClientMap.get($) ?? !1;
          return {
            key: $,
            label: C.gameName,
            children: t.jsxs(J, {
              direction: "vertical",
              size: 16,
              className: "w-full",
              children: [
                t.jsxs(be, {
                  children: [
                    t.jsx(Y, { flex: 1, children: t.jsx("h4", { children: "自动更新" }) }),
                    t.jsx(Y, {
                      children: t.jsx(ht, {
                        checkedChildren: "ON",
                        unCheckedChildren: "OFF",
                        checked: C.gameAutoUpdate,
                        onChange: (_) => e.handleGameAutoUpdateChange(C.gameIdentify, _),
                      }),
                    }),
                  ],
                }),
                t.jsxs(be, {
                  children: [
                    t.jsx(Y, { flex: 1, children: t.jsx("h4", { children: "自动预下载" }) }),
                    t.jsx(Y, {
                      children: t.jsx(_e, {
                        title: G ? "微端游戏无需预下载" : "",
                        classNames: { root: "c-antd-tooltip" },
                        children: t.jsx("div", {
                          children: t.jsx(ht, {
                            disabled: G,
                            checked: C.autoPreDownload,
                            onChange: (_) => e.handleGameAutoPreDownloadChange(C.gameIdentify, _),
                          }),
                        }),
                      }),
                    }),
                  ],
                }),
              ],
            }),
          };
        });
      };
    return t.jsx(St, {
      contentMain: t.jsxs(J, {
        direction: "vertical",
        size: 32,
        className: "w-full pb-[168px]",
        children: [
          t.jsx(Se, {
            title: "启动器更新",
            content: t.jsxs(be, {
              children: [
                t.jsx(Y, { flex: 1, children: t.jsx("h4", { children: "启动器自动预下载" }) }),
                t.jsx(Y, {
                  children: t.jsx(ht, {
                    checkedChildren: "ON",
                    unCheckedChildren: "OFF",
                    checked: e.settings.autoUpdate,
                    onChange: e.handleAutoPreDownloadChange,
                  }),
                }),
              ],
            }),
          }),
          t.jsx(Se, {
            title: "游戏更新",
            content: t.jsx(va, { items: A(), expandAll: !0 }, Object.keys(e.settings.gameCollectionSettings).join("-")),
          }),
          t.jsx(Se, {
            title: "下载速度",
            content: t.jsxs(J, {
              direction: "vertical",
              size: 8,
              className: "w-full",
              children: [
                t.jsx("h3", { children: "下载模式" }),
                t.jsx(wn, {
                  value: n,
                  onChange: g,
                  children: t.jsxs(J, {
                    align: "center",
                    size: 60,
                    children: [
                      t.jsx(Pt, { type: "default", value: "full", children: "全速下载" }),
                      t.jsxs(J, {
                        align: "center",
                        size: 8,
                        children: [
                          t.jsx(Pt, { type: "default", value: "limit", children: "下载速度上限" }),
                          t.jsx(Ut, {
                            size: "small",
                            className: "w-[108px]!",
                            disabled: n !== "limit",
                            value: i,
                            onBlur: S,
                            onChange: d,
                          }),
                          t.jsx("h4", { children: "MB/s" }),
                        ],
                      }),
                    ],
                  }),
                }),
              ],
            }),
          }),
          t.jsx(Se, {
            title: "游戏修复",
            content: t.jsxs(J, {
              direction: "vertical",
              size: 16,
              className: "w-full",
              children: [
                t.jsx(pt, { block: !0, value: k, options: j, onChange: (p) => P(p) }),
                t.jsxs(be, {
                  children: [
                    t.jsx(Y, {
                      flex: 1,
                      className: "flex items-center",
                      children: t.jsx("h4", {
                        className: "h-full flex items-center",
                        children: t.jsx("span", {
                          className: "mb-[-1px]!",
                          children: "如游戏无法正常启动，请尝试进行文件校验与修复",
                        }),
                      }),
                    }),
                    t.jsx(Y, {
                      children: t.jsx(_e, {
                        title: b.info ? `${b.info}，无法进行修复` : "",
                        classNames: { root: "c-antd-tooltip" },
                        children: t.jsx("div", {
                          children: t.jsx(gt, {
                            type: "third",
                            width: 108,
                            onClick: () => e.onFixGameClick(M),
                            disabled: b.disabled,
                            children: "立即修复",
                          }),
                        }),
                      }),
                    }),
                  ],
                }),
              ],
            }),
          }),
          t.jsx(Se, {
            title: "启动器修复",
            content: t.jsxs(be, {
              children: [
                t.jsx(Y, {
                  flex: 1,
                  children: t.jsx("h4", {
                    className: "h-full flex items-center",
                    children: t.jsx("span", {
                      className: "mb-[-1px]!",
                      children: "如启动器功能异常，请尝试进行启动器文件校验",
                    }),
                  }),
                }),
                t.jsx(Y, {
                  children: t.jsx(_e, {
                    title: x ? "游戏中，无法进行修复" : "",
                    classNames: { root: "c-antd-tooltip" },
                    children: t.jsx("div", {
                      children: t.jsx(gt, {
                        type: "third",
                        width: 108,
                        onClick: e.onFixUpgraderClick,
                        disabled: x,
                        children: "立即修复",
                      }),
                    }),
                  }),
                }),
              ],
            }),
          }),
        ],
      }),
    });
  },
  ja = "loadingSpin__foYjL",
  Na = "iconDisk__Bnaa-",
  Pa = "isSSD__vHweD",
  Ia = "isHDD__DbBIf",
  Da = "isOther__IRQiz",
  Ma = "iconGame__5JLad",
  ka = "iconMove__HvUMp",
  Aa = "sideList__e4y61",
  Ta = "innerItem__RI44B",
  Ga = "iconDelete__t6aE6",
  _a = "storageTabFooter__VHwYb",
  $a = "disabled__dQKyA",
  La = "tabItem__9VnJS",
  Oa = "tabActive__erm04",
  Ua = "tabItemGroup__48HIe",
  ve = {
    loadingSpin: ja,
    iconDisk: Na,
    isSSD: Pa,
    isHDD: Ia,
    isOther: Da,
    iconGame: Ma,
    iconMove: ka,
    sideList: Aa,
    innerItem: Ta,
    iconDelete: Ga,
    storageTabFooter: _a,
    disabled: $a,
    tabItem: La,
    tabActive: Oa,
    tabItemGroup: Ua,
  },
  Ra = "tagCustom__v9L95",
  za = { tagCustom: Ra };
function Mt(e) {
  return t.jsx(t.Fragment, {
    children: t.jsx(Tn, { ...e, color: e.color, className: ie(za.tagCustom, e.className), children: e.children }),
  });
}
const Ea = "" + new URL("icon-loading-CZs_G4sc.png", import.meta.url).href,
  sn = (e) => {
    const { src: n, alt: a = "", className: i } = e,
      [o, g] = s.useState(""),
      [d, S] = s.useState(n || ""),
      [x, j] = s.useState(!1);
    return (
      s.useEffect(() => {
        window.utils.paths
          .getGameIconPath()
          .then(g)
          .catch((k) => {
            console.error("[GameIcon] getGameIconPath failed:", k);
          });
      }, []),
      s.useEffect(() => {
        n ? (S(n), j(!1)) : o && (S(o), j(!1));
      }, [n, o]),
      s.useEffect(() => {
        x && o && d !== o && (S(o), j(!1));
      }, [x, o, d]),
      t.jsx("img", {
        src: d,
        alt: a,
        className: i,
        onError: () => {
          o && d !== o ? S(o) : j(!0);
        },
      })
    );
  },
  Fa = "" + new URL("unpack/icon-pet-1yuq-C6U.png", import.meta.url).href,
  lt = (e) => (e && e !== "-" ? e : ""),
  kt = pe.memo(({ data: e }) =>
    t.jsx("ul", {
      className: ve.sideList,
      children: bn
        .map(e, (n) =>
          n.value == null || n.value === void 0 || n.value === "" || n.value === !1
            ? null
            : t.jsx("li", { children: n.value }, n.key),
        )
        .filter(Boolean),
    }),
  ),
  At = pe.memo(({ type: e, disabled: n, tip: a, onClick: i }) => {
    const o = e === "openDir" ? ve.iconMove : ve.iconDelete,
      g = e === "openDir" ? "前往目录" : "删除";
    return t.jsx(_e, {
      arrow: !1,
      title: n ? void 0 : a || g,
      classNames: { root: "c-antd-tooltip" },
      children: t.jsx("i", {
        className: ie(o, n && ve.disabled),
        onClick: () => {
          n || i?.();
        },
      }),
    });
  }),
  Nt = ({ gameKey: e, loadingMap: n, children: a, unit: i = "GB", className: o }) =>
    n?.get(e) === !0
      ? t.jsxs("span", {
          className: ie("inline-flex items-center gap-[2px]", o),
          children: [t.jsx("img", { className: "h-[1em] w-auto", src: ws, alt: "loading..." }), i],
        })
      : t.jsx(t.Fragment, { children: a }),
  We = (e) => {
    if (!e) return "";
    const n = e.match(/^([a-zA-Z]:)/);
    return n ? n[1].toUpperCase() : "";
  },
  Ba = (e, n) => {
    if (!n) return "";
    switch (e) {
      case "SSD":
        return `Windows（${n}）`;
      case "HDD":
        return `NewDisk（${n}）`;
      default:
        return `新加卷（${n}）`;
    }
  },
  an = (e) => /^[a-zA-Z]:$/.test(e),
  Ka = (e, n) => {
    const a = {
      [h.Installing]: { text: "下载中", textSub: "正在下载中...", NotFinished: !0 },
      [h.Updating]: { text: "更新中", textSub: "正在更新中...", NotFinished: !0 },
      [h.Fixing]: { text: "修复中", textSub: "正在修复中...", NotFinished: !0 },
      [h.Uninstalling]: { text: "卸载中", textSub: "正在卸载中...", NotFinished: !0 },
      [h.Migrating]: { text: "迁移中", textSub: "正在迁移中...", NotFinished: !0 },
    };
    return a[e] ? a[e] : n ? { text: "游戏中", textSub: "正在游戏中...", NotFinished: !1 } : null;
  },
  Ha = (e) =>
    ({
      [Ce.Downloading]: { text: "预下载中", NotFinished: !0 },
      [Ce.Paused]: { text: "预下载暂停", NotFinished: !0 },
      [Ce.Finished]: { text: "预下载完成", NotFinished: !1 },
      [Ce.NoPreVersion]: null,
      [Ce.NotStart]: null,
    })[e] || null,
  on = (e) =>
    ({
      [h.Installing]: { disabled: !0, tip: "正在下载游戏中，无法删除" },
      [h.InstallPaused]: { disabled: !0, tip: "正在下载游戏中，无法删除" },
      [h.Updating]: { disabled: !0, tip: "版本更新中，预下载缓存文件正在用于更新，无法删除" },
      [h.Fixing]: { disabled: !0, tip: "版本更新中，预下载缓存文件正在用于更新，无法删除" },
      [h.Migrating]: { disabled: !0, tip: "正在迁移中，无法删除" },
      [h.Uninstalling]: { disabled: !0, tip: "" },
    })[e] || { disabled: !1, tip: "" },
  Wa = (e) => {
    const [n, a] = s.useState({ gameKey: "", diskType: "", installPath: "", freeSize: 0, totalSize: 0 }),
      i = s.useRef(""),
      [o, g] = s.useState({}),
      [d, S] = s.useState({ open: !1, version: "", size: 0, status: "", loading: !1 }),
      x = Nn(Te.PET),
      [j, k] = s.useState(!1),
      [P, M] = s.useState(!1),
      [b, A] = s.useState(!1),
      [p, $] = s.useState({ installPath: "", sizeMB: 0, version: "" }),
      C = p.sizeMB * 1024 * 1024,
      G = Ue(C, 2, "MB");
    s.useEffect(() => {
      if (!x) return;
      const m = async () => {
        const te = await window.modules.microApp.checkPetAgreement();
        k(te);
      };
      let c = !1,
        w = 0;
      const oe = async () => {
        if (c) return;
        c = !0;
        const te = ++w;
        try {
          const Ie = await window.modules.microApp.calcAppSize(Te.PET);
          if (te !== w) return;
          $((Ke) => ({ ...Ke, sizeMB: Ie ?? 0 }));
          const ge = await window.modules.microApp.getPetBuildVersion();
          if (te !== w) return;
          $((Ke) => ({ ...Ke, version: ge || Ke.version }));
        } catch (Ie) {
          (console.warn("refresh pet info failed:", Ie), te === w && $((ge) => ({ ...ge, sizeMB: 0 })));
        } finally {
          c = !1;
        }
      };
      (async () => {
        try {
          const te = await window.modules.microApp.getAppInfo(Te.PET);
          (te?.rootPath && ($((Ie) => ({ ...Ie, installPath: te.rootPath })), oe()), await m());
        } catch (te) {
          console.warn("get pet info failed:", te);
        }
      })();
      const Z = ha(async (te) => {
          const Ie = te.rootPath || "";
          ($((ge) => ({ installPath: Ie, sizeMB: ge.installPath === Ie ? ge.sizeMB : 0, version: ge.version || "" })),
            await m());
        }),
        we = Gn(async (te) => {
          (te === Pe.Uninstalled
            ? (A(!1), (w += 1), $({ installPath: "", sizeMB: 0, version: "" }))
            : te === Pe.Uninstalling
              ? A(!0)
              : te === Pe.Ready && oe(),
            await m());
        });
      return () => {
        (Z(), we());
      };
    }, [x]);
    const _ = (m, c) => Ka(m, e.isGameRunningMap.get(c) || !1),
      D = s.useMemo(() => {
        const m = new Map();
        return (
          Object.entries(e.settings.gameCollectionSettings).forEach(([c, w]) => {
            if (!lt(w.installPath) || w.gameStatus === h.NotInstalled) return;
            const oe = We(w.installPath);
            oe &&
              (m.has(oe)
                ? m.get(oe).games.push({ gameKey: c, installPath: w.installPath })
                : m.set(oe, {
                    gameKey: c,
                    diskType: w.diskType ?? "",
                    installPath: w.installPath,
                    freeSize: w.freeSize ?? 0,
                    totalSize: w.totalSize ?? 0,
                    games: [{ gameKey: c, installPath: w.installPath }],
                  }));
          }),
          Array.from(m.values())
            .map(({ games: c, ...w }) => ({ ...w, installPath: c.length >= 2 ? We(w.installPath) : w.installPath }))
            .sort((c, w) => We(c.installPath).localeCompare(We(w.installPath)))
        );
      }, [e.settings]),
      O = s.useMemo(() => {
        const m = e.currentGame?.gameKey ?? "";
        if (!m) return D[0];
        const c = e.settings.gameCollectionSettings[m];
        if (!c) return D[0];
        const w = We(c.installPath);
        return D.find((Ne) => (an(Ne.installPath) ? Ne.installPath === w : Ne.installPath === c.installPath)) || D[0];
      }, [D, e.currentGame?.gameKey, e.settings.gameCollectionSettings]);
    (s.useEffect(() => {
      !i.current && O && O.installPath && ((i.current = O.installPath), a(O));
    }, [O]),
      s.useEffect(() => {
        if (!i.current || !D.length) return;
        const m = We(i.current),
          c = D.find((w) => We(w.installPath) === m);
        (!c && O && O.installPath
          ? ((i.current = O.installPath), a(O))
          : c
            ? a(c)
            : ((i.current = D[0]?.installPath), a(D[0])),
          g({}));
      }, [D, O]));
    const W = s.useMemo(
        () =>
          Object.entries(e.settings.gameCollectionSettings).map(([m, c]) => ({
            gameKey: m,
            gameIdentify: c.gameIdentify,
            title: c.gameName || e.launcherConfig?.launcherShortcutName || "",
            iconPath: c?.gameIconPath,
            version: lt(c.gameVersion) && `V${c.gameVersion}`,
            size: c.gameSize,
            isLoading: e.gameInfo2LoadingMap?.get(m) === !0,
            status: c.gameStatus,
            actions: [
              {
                key: "openDir",
                type: "openDir",
                disabled: c.gameStatus === h.Installing || c.gameStatus === h.Migrating,
                onClick: () => {
                  Dt(c.installPath);
                },
              },
            ],
            children:
              c.preDownloads?.length > 0
                ? c.preDownloads
                    .filter(
                      (w) => w.status !== Ce.NoPreVersion && w.status !== Ce.NotStart && w.size > 0 && !!lt(w.version),
                    )
                    .map((w) => ({
                      id: w.version,
                      title: "预下载缓存",
                      version: lt(w.version) && `V${w.version}`,
                      size: w.size,
                      nowSize: w.nowSize,
                      status: w.status,
                      actions: [
                        {
                          key: "delete",
                          type: "delete",
                          tip: on(c.gameStatus).tip,
                          disabled: on(c.gameStatus).disabled,
                          onClick: () => {
                            S({
                              open: !0,
                              gameIdentify: c.gameIdentify,
                              version: w.version,
                              size: w.nowSize || w.size,
                              status: w.status,
                            });
                          },
                        },
                        {
                          key: "openDir",
                          type: "openDir",
                          disabled: w.status === Ce.Downloading,
                          onClick: () => {
                            Dt(w.installPath);
                          },
                        },
                      ],
                    }))
                : void 0,
          })),
        [e.settings, e.launcherConfig],
      ),
      f = s.useMemo(
        () =>
          W.filter((m) => {
            if (!o[m.gameKey]) return !1;
            const c = e.settings.gameCollectionSettings[m.gameKey];
            return !(!c || c.gameStatus === h.NotInstalled || !c.installPath);
          }),
        [W, o, e.settings.gameCollectionSettings],
      ),
      N = (m) => {
        const c = e.settings.gameCollectionSettings[m];
        return c ? !!lt(c.installPath) && c.gameStatus !== h.NotInstalled : !1;
      },
      Q = (m) => (an(n.installPath) ? We(m) === n.installPath : m === n.installPath),
      ee = s.useMemo(
        () => Object.entries(e.settings.gameCollectionSettings).some(([m, c]) => Q(c.installPath ?? "") && N(m)),
        [e.settings, n.installPath],
      ),
      I = (m, c) => {
        g((w) => ({ ...w, [m]: c }));
      },
      L = (m) => Ha(m),
      B = (m, c) => {
        if (f.length === 0 && !P) return { disabled: !0, tip: "" };
        for (const w of f) {
          if (m(w)) return { disabled: !0, tip: "" };
          const { disabled: oe, info: Ne } = e.getOperateBtnStatus(w.gameKey, c);
          if (oe) return { disabled: !0, tip: Ne };
        }
        return { disabled: !1, tip: "" };
      },
      de = () =>
        new Promise((m) => {
          st.confirm({
            title: "提示",
            width: 720,
            height: 438,
            content: "卸载后将需要重新下载，确认卸载小井盖吗？",
            okText: "确认卸载",
            cancelText: "取消",
            onOk: async () => {
              A(!0);
              try {
                (await window.modules.microApp.uninstall(Te.PET), await window.modules.microApp.deletePetAgreement());
                const c = await window.modules.launcherLogin.getUserLoginState(),
                  w = _n(c.loginInfo?.openid);
                await window.utils.electronStore.storeSet(w, !1);
              } catch (c) {
                (console.error("uninstall pet failed:", c), A(!1));
              } finally {
                (k(!1), M(!1));
              }
              m(!0);
            },
            onCancel: () => m(!1),
            onModalCancel: () => m(!1),
          });
        }),
      ne = x && j && C > 0,
      se = () => {
        if (!ne) return null;
        const m = p.version ? `V${p.version}` : "0.0.0.0",
          c = p.installPath || "";
        return t.jsxs(J, {
          direction: "vertical",
          size: 16,
          className: "w-full",
          children: [
            t.jsx(Se, { title: "小井盖" }),
            t.jsx(Se, {
              hoverContent: !0,
              checkedContent: P,
              content: t.jsx(t.Fragment, {
                children: t.jsx(J, {
                  direction: "vertical",
                  size: 16,
                  className: "w-full",
                  children: t.jsxs(be, {
                    align: "middle",
                    gutter: [16, 16],
                    children: [
                      t.jsx(Y, {
                        flex: 1,
                        children: t.jsx(Xt, {
                          type: "primary",
                          size: "middle",
                          className: "w-full",
                          checked: P,
                          onChange: (w) => M(w.target.checked),
                          children: (() => {
                            const w = t.jsxs(J, {
                              direction: "vertical",
                              size: 2,
                              children: [
                                t.jsx("h4", { children: "小井盖" }),
                                t.jsx(J, {
                                  align: "center",
                                  size: 8,
                                  children: b
                                    ? t.jsx(Mt, { children: "卸载中" })
                                    : t.jsx("p", { className: "text-[#CCCCCC] text-[14px]", children: m }),
                                }),
                              ],
                            });
                            return t.jsxs(J, {
                              align: "center",
                              size: 8,
                              className: "pl-[8px]",
                              children: [
                                t.jsx("img", { src: Fa, alt: "小井盖", className: ve.iconGame, draggable: !1 }),
                                c
                                  ? t.jsx(_e, {
                                      title: c,
                                      placement: "topLeft",
                                      arrow: !1,
                                      classNames: { root: "c-antd-tooltip" },
                                      children: w,
                                    })
                                  : w,
                              ],
                            });
                          })(),
                        }),
                      }),
                      t.jsx(Y, {
                        children: t.jsx(kt, {
                          data: [
                            ...(C > 0 && !b
                              ? [
                                  {
                                    key: "pet-size",
                                    value: t.jsx("p", {
                                      className: "text-[#ffffff] text-[16px] flex items-center",
                                      children: G,
                                    }),
                                  },
                                ]
                              : []),
                            {
                              key: "pet-openDir",
                              value: t.jsx(At, {
                                type: "openDir",
                                disabled: !p.installPath || b,
                                onClick: () => {
                                  p.installPath && !b && Dt(p.installPath);
                                },
                              }),
                            },
                          ],
                        }),
                      }),
                    ],
                  }),
                }),
              }),
            }),
          ],
        });
      },
      X = () => {
        const { disabled: m, tip: c } = B((oe) => oe.status === h.Uninstalling, Ct.UNINSTALL),
          w = m || (P && b);
        return t.jsx(_e, {
          title: c ? `${c}，无法进行卸载` : "",
          classNames: { root: "c-antd-tooltip" },
          children: t.jsx("div", {
            children: t.jsx(gt, {
              type: "secondary",
              block: !0,
              disabled: w,
              onClick: async () => {
                w || (P && !(await de())) || (f.length > 0 && e.onUninstallGameClick(f.map((oe) => oe.gameIdentify)));
              },
              children: "卸载",
            }),
          }),
        });
      },
      ue = s.useMemo(
        () =>
          !e.diskInfo || e.diskInfo.length < 2
            ? { disabled: !0, info: "没有可用的磁盘" }
            : f.length >= 2
              ? { disabled: !0, info: "多游戏选中" }
              : P
                ? { disabled: !0, info: "" }
                : { disabled: !1, info: "" },
        [e.diskInfo, f, P],
      ),
      je = () => {
        const { disabled: m, tip: c } = B((we) => we.status === h.Migrating, Ct.MIGRATE),
          { disabled: w, info: oe } = ue,
          Ne = m || w,
          Z = c || oe;
        return t.jsx(_e, {
          title: Z ? `${Z}，无法进行迁移` : "",
          classNames: { root: "c-antd-tooltip" },
          children: t.jsx("div", {
            children: t.jsx(gt, {
              type: "primary",
              block: !0,
              disabled: Ne,
              onClick: () => {
                if (Ne) return;
                const we = f[0];
                e.onMigrateGameClick({ gameIdentify: we.gameIdentify, gameSize: we.size ?? "" });
              },
              children: "迁移",
            }),
          }),
        });
      },
      ce = async () => {
        d.gameIdentify &&
          (S((m) => ({ ...m, loading: !0 })),
          await e.onCleanPreDownloadCacheClick(d.gameIdentify, d.version),
          S((m) => ({ ...m, open: !1, loading: !1 })));
      },
      ze = () =>
        t.jsx(be, {
          gutter: [16, 16],
          children: D.map((m) =>
            t.jsx(
              Y,
              {
                xs: 24,
                sm: 12,
                children: t.jsx("div", {
                  className: ie(ve.tabItem, ve.tabItemGroup, n.installPath === m.installPath && ve.tabActive),
                  onClick: () => {
                    D.length <= 1 || ((i.current = m.installPath), a(m), g({}));
                  },
                  children: t.jsx(Se, {
                    content: t.jsxs("div", {
                      className: "flex items-center gap-2 overflow-hidden h-full",
                      children: [
                        t.jsx("i", {
                          className: ie(
                            ve.iconDisk,
                            m.diskType === "SSD" ? ve.isSSD : m.diskType === "HDD" ? ve.isHDD : ve.isOther,
                          ),
                        }),
                        t.jsxs("div", {
                          className: "flex-1 min-w-0 flex flex-col justify-center gap-1",
                          children: [
                            t.jsx("div", {
                              className: "text-[16px] leading-none overflow-hidden text-ellipsis whitespace-nowrap",
                              children: Ba(m.diskType, We(m.installPath)),
                            }),
                            t.jsxs("div", {
                              className: "flex items-center text-[#A7A1AB] text-[14px] leading-none",
                              children: [
                                "剩余",
                                t.jsxs(Nt, {
                                  gameKey: m.gameKey,
                                  loadingMap: e.gameInfo3LoadingMap,
                                  children: [Ue(m.freeSize), "/", Ue(m.totalSize)],
                                }),
                              ],
                            }),
                          ],
                        }),
                      ],
                    }),
                  }),
                }),
              },
              m.installPath,
            ),
          ),
        }),
      Fe = D.length > 0,
      Be = !Fe && !ee && !ne,
      Xe = s.useMemo(
        () => Object.entries(e.settings.gameCollectionSettings).every(([c]) => e.gameInfo1LoadingMap?.get(c) === !0),
        [e.settings.gameCollectionSettings, e.gameInfo1LoadingMap],
      );
    return t.jsxs(t.Fragment, {
      children: [
        t.jsx(St, {
          contentMain: t.jsx("div", {
            className: "w-full h-full flex flex-col gap-8",
            children: Xe
              ? t.jsxs("div", {
                  className: "flex-1 flex flex-col items-center justify-center gap-4",
                  children: [
                    t.jsx("img", { className: ve.loadingSpin, src: Ea, alt: "loading..." }),
                    t.jsx("span", { className: "text-[#FFFFFF66] text-[14px]", children: "加载中" }),
                  ],
                })
              : Be
                ? t.jsx(jn, { text: "暂无已下载游戏" })
                : t.jsxs(t.Fragment, {
                    children: [
                      Fe &&
                        t.jsxs(J, {
                          direction: "vertical",
                          size: 16,
                          className: "w-full",
                          children: [
                            t.jsx(Se, {
                              title: lt(Object.values(e.settings.gameCollectionSettings)[0]?.installPath)
                                ? "游戏安装路径"
                                : "存储",
                            }),
                            ze(),
                          ],
                        }),
                      ee &&
                        t.jsxs(J, {
                          direction: "vertical",
                          size: 16,
                          className: "w-full",
                          children: [
                            t.jsx(Se, { title: "客户端" }),
                            W.filter((c) => {
                              const w = e.settings.gameCollectionSettings[c.gameKey]?.installPath ?? "";
                              return Q(w) && N(c.gameKey);
                            }).map((c) => {
                              const w = !!o[c.gameKey],
                                oe = e.settings.gameCollectionSettings[c.gameKey]?.installPath ?? "";
                              return t.jsx(
                                Se,
                                {
                                  hoverContent: !0,
                                  checkedContent: w,
                                  content: t.jsx(t.Fragment, {
                                    children: t.jsxs(J, {
                                      direction: "vertical",
                                      size: 16,
                                      className: "w-full",
                                      children: [
                                        t.jsxs(be, {
                                          align: "middle",
                                          gutter: [16, 16],
                                          children: [
                                            t.jsx(Y, {
                                              flex: 1,
                                              children: t.jsx(Xt, {
                                                type: "primary",
                                                size: "middle",
                                                className: "w-full",
                                                checked: w,
                                                onChange: (Z) => I(c.gameKey, Z.target.checked),
                                                children: (() => {
                                                  const Z = t.jsxs(J, {
                                                    direction: "vertical",
                                                    size: 2,
                                                    children: [
                                                      t.jsx("h4", { children: c.title }),
                                                      t.jsxs(J, {
                                                        align: "center",
                                                        size: 8,
                                                        children: [
                                                          _(c.status, c.gameKey)?.NotFinished
                                                            ? ""
                                                            : t.jsx("p", {
                                                                className: "text-[#CCCCCC] text-[14px]",
                                                                children: t.jsx(Nt, {
                                                                  gameKey: c.gameKey,
                                                                  loadingMap: e.gameInfo2LoadingMap,
                                                                  unit: "",
                                                                  children: c.version,
                                                                }),
                                                              }),
                                                          _(c.status, c.gameKey)?.text &&
                                                            t.jsx(Mt, { children: _(c.status, c.gameKey).text }),
                                                        ],
                                                      }),
                                                    ],
                                                  });
                                                  return t.jsxs(J, {
                                                    align: "center",
                                                    size: 8,
                                                    className: "pl-[8px]",
                                                    children: [
                                                      t.jsx(sn, { src: c.iconPath || "", className: ie(ve.iconGame) }),
                                                      oe
                                                        ? t.jsx(_e, {
                                                            title: oe,
                                                            placement: "topLeft",
                                                            arrow: !1,
                                                            classNames: { root: "c-antd-tooltip" },
                                                            children: Z,
                                                          })
                                                        : Z,
                                                    ],
                                                  });
                                                })(),
                                              }),
                                            }),
                                            t.jsx(Y, {
                                              children: t.jsx(kt, {
                                                data: [
                                                  {
                                                    key: `${c.gameKey}-size`,
                                                    value: _(c.status, c.gameKey)?.NotFinished
                                                      ? null
                                                      : t.jsx("p", {
                                                          className: "text-[#ffffff] text-[16px] flex items-center",
                                                          children: t.jsx(Nt, {
                                                            gameKey: c.gameKey,
                                                            loadingMap: e.gameInfo2LoadingMap,
                                                            children: Ue(c.size),
                                                          }),
                                                        }),
                                                  },
                                                  ...c.actions.map((Z) => ({
                                                    key: `${c.gameKey}-action-${Z.key}`,
                                                    value: t.jsx(At, {
                                                      type: Z.type,
                                                      disabled: Z.disabled,
                                                      onClick: Z.onClick,
                                                    }),
                                                  })),
                                                ],
                                              }),
                                            }),
                                          ],
                                        }),
                                        !!c.children?.length &&
                                          t.jsx(J, {
                                            direction: "vertical",
                                            size: 8,
                                            className: "w-full",
                                            children: c.children.map((Z) =>
                                              t.jsxs(
                                                "div",
                                                {
                                                  className: ve.innerItem,
                                                  children: [
                                                    t.jsx("div", {
                                                      className: "flex-1",
                                                      children: t.jsxs(J, {
                                                        align: "center",
                                                        size: 8,
                                                        children: [
                                                          t.jsx(sn, {
                                                            src: c.iconPath || "",
                                                            className: ie(ve.iconGame),
                                                          }),
                                                          t.jsxs(J, {
                                                            direction: "vertical",
                                                            size: 0,
                                                            children: [
                                                              t.jsx("h4", { children: Z.title }),
                                                              t.jsxs(J, {
                                                                align: "center",
                                                                size: 8,
                                                                children: [
                                                                  t.jsx("p", {
                                                                    className: "text-[#CCCCCC] text-[14px]",
                                                                    children: Z.version,
                                                                  }),
                                                                  L(Z.status)?.text &&
                                                                    t.jsx(Mt, { children: L(Z.status).text }),
                                                                ],
                                                              }),
                                                            ],
                                                          }),
                                                        ],
                                                      }),
                                                    }),
                                                    t.jsx(kt, {
                                                      data: [
                                                        {
                                                          key: `${Z.id}-size`,
                                                          value: t.jsx(J, {
                                                            align: "center",
                                                            size: 6,
                                                            className: "text-[#A7A1AB] text-[16px]",
                                                            children: t.jsx(Nt, {
                                                              gameKey: c.gameKey,
                                                              loadingMap: e.gameInfo2LoadingMap,
                                                              children: L(Z.status)?.NotFinished
                                                                ? `${Ue(Z.nowSize)} / ${Ue(Z.size)}`
                                                                : Ue(Z.size),
                                                            }),
                                                          }),
                                                        },
                                                        ...Z.actions.map((we) => ({
                                                          key: `${Z.id}-action-${we.key}`,
                                                          value: t.jsx(At, {
                                                            type: we.type,
                                                            disabled: we.disabled,
                                                            onClick: we.onClick,
                                                          }),
                                                        })),
                                                      ],
                                                    }),
                                                  ],
                                                },
                                                Z.id,
                                              ),
                                            ),
                                          }),
                                      ],
                                    }),
                                  }),
                                },
                                c.gameKey,
                              );
                            }),
                          ],
                        }),
                      se(),
                    ],
                  }),
          }),
          contentFooter:
            !Xe && (ee || ne)
              ? t.jsxs("div", {
                  className: ve.storageTabFooter,
                  children: [
                    t.jsx("p", {
                      className: "text-[#A7A1AB] text-[16px]",
                      children: (() => {
                        const m = f.length,
                          c = f.reduce((Ne, Z) => Ne + (Number(Z.size) || 0), 0),
                          w = P ? "和小井盖" : "",
                          oe = Ue(c + (P ? C : 0));
                        return m === 0 ? (P ? `选择小井盖（${G}）` : `选择${m}个游戏`) : `选择${m}个游戏${w}（${oe}）`;
                      })(),
                    }),
                    t.jsxs(J, { align: "center", size: 16, children: [je(), X()] }),
                  ],
                })
              : null,
        }),
        t.jsx(pn, {
          title: "删除预下载缓存文件",
          open: d.open,
          width: 720,
          height: 438,
          mask: !0,
          onCancel: () => S((m) => ({ ...m, open: !1 })),
          onModalCancel: () => S((m) => ({ ...m, open: !1 })),
          loading: d.loading,
          onConfirm: ce,
          confirmText: d.status === Ce.Downloading ? "暂停并删除" : "确定删除",
          cancelText: "取消",
          contentClassName: "flex items-center justify-center",
          children: t.jsxs("div", {
            className: "items-center justify-center text-[#FCFCFC] text-[20px] text-center leading-[40px]",
            children: [
              "将为您删除已下载的预下载资源（",
              Ue(d.size),
              "）",
              t.jsx("br", {}),
              "预下载进度清零，可能需要重新下载。",
              t.jsx("br", {}),
              "确认删除吗？",
            ],
          }),
        }),
      ],
    });
  },
  Va = "iconLogo__2xJP1",
  Ja = "iconAge__a6kb4",
  Qa = "iconFinished__Hgj8I",
  qa = "moreBtn__MYY4X",
  Xa = "protocolText__odzh6",
  Za = "protocolContent__DhS1s",
  Ya = "linkText__-ApaY",
  ei = "changeLogItem__wjzzK",
  ti = "openDirTip__8RJr8",
  Oe = {
    iconLogo: Va,
    iconAge: Ja,
    "cursor-pointer": "cursor-pointer__oVPfA",
    iconFinished: Qa,
    moreBtn: qa,
    protocolText: Xa,
    protocolContent: Za,
    linkText: Ya,
    changeLogItem: ei,
    openDirTip: ti,
  },
  rn = {
    needUpgrade: !1,
    upgradeType: dt.OptionalUpgrade,
    newVersion: "-",
    upgradeDescription: "",
    currentVersion: "",
    updateLoading: !0,
  };
function ni(e) {
  const [n, a] = s.useState(!1),
    [i, o] = s.useState(!1),
    [g, d] = s.useState(!1),
    [S, x] = s.useState(!1),
    [j, k] = s.useState(rn),
    [P, M] = s.useState(),
    b = e.launcherConfig ?? P,
    A = s.useRef(!1),
    [p, $] = s.useState([]);
  (s.useEffect(() => {
    C();
  }, []),
    s.useEffect(() => {
      !e.launcherConfig &&
        !P &&
        zt()
          .then((I) => {
            const L = I.getLauncherConfig();
            (M(L), console.log("AboutTab fallback launcherConfig:", JSON.stringify(L)));
          })
          .catch((I) => {
            console.error("AboutTab fallback getConfig error:", I);
          });
    }, [e.launcherConfig]));
  const C = async () => {
      try {
        (a(!0),
          hs().then((B) => {
            $(B);
          }));
        const L = await (await Re.getInstance()).getCurrentVersion();
        if ((k((B) => ({ ...B, currentVersion: L })), e.hasUpdate)) {
          const B = await G();
          if (B) {
            const { needUpgrade: de, upgradeType: ne, newVersion: se, upgradeDescription: X } = B;
            k((ue) => ({ ...ue, needUpgrade: de, upgradeType: ne, newVersion: se, upgradeDescription: X }));
          }
        }
      } catch (I) {
        console.error("init error:", I);
      } finally {
        a(!1);
      }
    },
    G = async () => {
      const L = await (await Re.getInstance()).checkUpgrade();
      if ((console.log("upgraderBaseRes===", L, JSON.stringify(L)), L.code === Ve.Success && L.result)) {
        const { needUpgrade: B, upgradeType: de, newVersion: ne, upgradeDescription: se } = L.result;
        return { needUpgrade: B, upgradeType: de, newVersion: ne, upgradeDescription: se };
      } else {
        const B = L.codeDesc || "检查更新失败，请稍后重试";
        return (st.error({ content: B }), null);
      }
    },
    _ = async () => {
      if (!(n || i || g))
        try {
          o(!0);
          const [I] = await Promise.all([G(), new Promise((L) => setTimeout(L, 1500))]);
          if (I) {
            const { needUpgrade: L, upgradeType: B, newVersion: de, upgradeDescription: ne } = I;
            (k((se) => ({
              ...se,
              needUpgrade: L,
              upgradeType: B,
              newVersion: de,
              upgradeDescription: ne,
              updateLoading: !1,
            })),
              L &&
                B === dt.ForceUpgrade &&
                (Cs({ upgradeType: B, newVersion: de, versionDescription: ne }), e.closeSystemSettings()));
          }
        } catch (I) {
          console.error("checkUpgrade error:", I);
        } finally {
          o(!1);
        }
    },
    D = s.useMemo(() => Array.from(e.isGameRunningMap.values()).some((I) => I), [e.isGameRunningMap]),
    O = async () => {
      if (n || i || g || D) return;
      const { runningGames: I } = await Kt("runningGames");
      if (!(I.length > 0))
        try {
          d(!0);
          const B = await (await Re.getInstance()).startUpgrade();
          (console.log("startUpgradeRes", B, JSON.stringify(B)), B.code, Ve.Success, e.closeSystemSettings());
        } catch (L) {
          console.error("startUpgrade error:", L);
        } finally {
          d(!1);
        }
    },
    W = () => {
      let I = null;
      const { needUpgrade: L, updateLoading: B } = j || {};
      return (
        !L && !B && (I = t.jsx("p", { className: "text-[#31AFD8] text-[16px]", children: "当前已是最新版本！" })),
        I
      );
    };
  s.useEffect(() => {
    (async () => {
      if (j.newVersion !== rn.newVersion) {
        const L = await (await Re.getInstance()).isVersionDownloaded(j.newVersion || "");
        (console.log(`[启动器新版本是否下载完成] ${L}`), x(L));
      }
    })();
  }, [j]);
  const f = () => e.settings.autoUpdate && j.needUpgrade && S,
    N = () => {
      b?.ageRestrictionPopupContent &&
        e.setModalInfo({ show: !0, hideFooter: !0, title: "适龄提示", content: b.ageRestrictionPopupContent });
    },
    Q = async () => {
      if (!A.current)
        try {
          A.current = !0;
          const I = await window.infras.logger.getLogDir();
          if (!(await window.utils.file.isPathExists(I))) {
            st.info({ title: "提示", height: 324, width: 600, content: "日志目录尚未生成，请先启动一次游戏客户端" });
            return;
          }
          (await window.utils.file.openDir(I)) ||
            st.info({
              title: "提示",
              height: 324,
              width: 600,
              content: t.jsx(J, {
                align: "center",
                children: t.jsxs("div", {
                  className: Oe.openDirTip,
                  children: ["打开客户端日志目录失败，请检查客户端安装路径。", t.jsx("br", {}), `客户端日志目录：${I}`],
                }),
              }),
            });
        } catch (I) {
          console.error("openLogFolder error:", I);
        } finally {
          A.current = !1;
        }
    },
    ee = () => {
      const I = p.length;
      return p.map((L, B) =>
        t.jsxs(
          "span",
          {
            className: Oe.linkText,
            onClick: () => window.utils.browser.createTab(L.url),
            children: ["《" + L.title + "》", I - 1 > B ? "、" : ""],
          },
          `${L.title}-${L.url}`,
        ),
      );
    };
  return t.jsx(St, {
    contentMain: t.jsxs(J, {
      direction: "vertical",
      size: 16,
      className: "w-full",
      children: [
        t.jsx("i", { className: Oe.iconLogo }),
        t.jsx(Se, {
          content: t.jsxs(be, {
            gutter: [8, 8],
            align: "middle",
            children: [
              t.jsx(Y, { flex: 1, children: t.jsxs("h4", { children: ["当前启动器版本：", j.currentVersion] }) }),
              t.jsx(Y, {
                children: t.jsxs(J, {
                  align: "center",
                  size: 16,
                  children: [
                    W(),
                    t.jsx(gt, {
                      type: "third",
                      onClick: _,
                      disabled: n || i || g,
                      loading: i,
                      children: j.updateLoading ? "检查更新" : "重新检查",
                    }),
                  ],
                }),
              }),
            ],
          }),
        }),
        j.needUpgrade &&
          t.jsx(Se, {
            contentTitle: t.jsxs(be, {
              gutter: [16, 16],
              align: "middle",
              children: [
                t.jsx(Y, { flex: 1, children: t.jsxs("h4", { children: ["新版本：", j.newVersion] }) }),
                t.jsx(Y, {
                  children: t.jsxs(J, {
                    size: 16,
                    children: [
                      f() &&
                        t.jsxs("div", {
                          className: "flex items-center gap-2",
                          children: [
                            t.jsx("span", { className: "flex", children: t.jsx("i", { className: Oe.iconFinished }) }),
                            t.jsx("p", { className: "text-[#FFF] text-[16px]", children: "更新包已下载完成" }),
                          ],
                        }),
                      t.jsx(gt, {
                        type: "third",
                        width: 108,
                        onClick: O,
                        disabled: n || i || g || D,
                        loading: g,
                        children: "立即更新",
                      }),
                    ],
                  }),
                }),
              ],
            }),
            content: t.jsx(J, {
              direction: "vertical",
              size: 16,
              className: "w-full",
              children: t.jsx("p", {
                className:
                  "text-[#A7A1AB] text-[18px] w-full break-words whitespace-pre-wrap overflow-wrap-anywhere leading-[26px] max-h-[calc(26px*5)] overflow-y-auto",
                children: j.upgradeDescription,
              }),
            }),
          }),
        t.jsx(Se, {
          onClick: () => {
            es("changeLog");
          },
          contentClassName: Oe.changeLogItem,
          content: t.jsxs(be, {
            children: [
              t.jsx(Y, { flex: 1, children: t.jsx("h4", { children: "查看更新日志" }) }),
              t.jsx(Y, { children: t.jsx("div", { className: Oe.moreBtn }) }),
            ],
          }),
        }),
        t.jsx(Se, {
          onClick: () => {
            Q();
          },
          contentClassName: Oe.changeLogItem,
          content: t.jsxs(be, {
            children: [
              t.jsx(Y, { flex: 1, children: t.jsx("h4", { children: "查看客户端日志目录" }) }),
              t.jsx(Y, { children: t.jsx("div", { className: Oe.moreBtn }) }),
            ],
          }),
        }),
      ],
    }),
    contentFooter: t.jsxs("div", {
      className: "flex gap-4 pt-[24px]! pl-[6px]! pr-[24px]!",
      children: [
        t.jsx("i", { className: ie(Oe.iconAge, b?.ageRestrictionPopupContent && Oe["cursor-pointer"]), onClick: N }),
        t.jsxs("div", {
          className: "flex-1",
          children: [
            t.jsx("p", { className: "text-[12px] text-[#A7A1AB] leading-[1.4]", children: b?.gameCopyrightTips }),
            t.jsxs("div", {
              className: Oe.protocolText,
              children: ["用户已阅读并同意:", t.jsx("div", { className: Oe.protocolContent, children: ee() })],
            }),
          ],
        }),
      ],
    }),
  });
}
const si = "downloadCenter__tymCs",
  ai = "group__kba7L",
  ii = "noArrowSelect__UP1Pb",
  oi = "speedTooltip__9BZbA",
  ri = "barTitle__GILSG",
  li = "tipDesc__SpjUd",
  ci = "infoIcon__u6KNj",
  di = "gameSelect__-cbTz",
  ui = "gameSelectDropdown__iy1es",
  gi = "tipDescPaused__sDHjZ",
  mi = "tipDescCompleted__NZhX0",
  fi = "tipDescUnavailable__ZqQ-k",
  hi = "section__RFTE4",
  pi = "completedSection__1LUs9",
  wi = "downloadRow__6Idxk",
  xi = "canDrag__N0b0v",
  Ci = "dragHandle__aUq3R",
  Si = "iconDrag__VqLl2",
  yi = "isDragging__HEq2m",
  vi = "isDragOver__uaHky",
  bi = "isCompleted__jUrFW",
  ji = "dragHandleDisabled__hRQba",
  Ni = "dragHandleHidden__dsnrj",
  Pi = "indexBadge__q78YJ",
  Ii = "rowInfo__tgTgZ",
  Di = "itemName__FITCl",
  Mi = "itemInfo__KJV4c",
  ki = "itemSize__5UizL",
  Ai = "progressBlock__BVshn",
  Ti = "progressMeta__09XvA",
  Gi = "progressWrap__Mynow",
  _i = "progressBar__xIO70",
  $i = "progressActive__PU5vU",
  Li = "progressQueued__dwCUo",
  Oi = "progressPaused__vPxvi",
  Ui = "progressCompleted__o-wt8",
  Ri = "actionCol__MJ8b2",
  zi = "statusIcon__GaxNQ",
  Ei = "statusLabel__98ML1",
  Fi = "status_downloading__wUTp5",
  Bi = "status_pending__gYAPo",
  Ki = "status_paused__L5yC8",
  Hi = "status_completed__Uk44p",
  Wi = "status_deleting__XKj99",
  Vi = "empty__ZUuIa",
  Ji = "tabContent__qVGsZ",
  Qi = "tabHeaders__G0GYe",
  qi = "tabHeader__QESTG",
  Xi = "tabHeaderActive__DEOCN",
  Zi = "tabPanel__XqGUQ",
  Yi = "tabPanelActive__Dkvvt",
  z = {
    downloadCenter: si,
    group: ai,
    noArrowSelect: ii,
    speedTooltip: oi,
    barTitle: ri,
    tipDesc: li,
    infoIcon: ci,
    gameSelect: di,
    gameSelectDropdown: ui,
    tipDescPaused: gi,
    tipDescCompleted: mi,
    tipDescUnavailable: fi,
    section: hi,
    completedSection: pi,
    downloadRow: wi,
    canDrag: xi,
    dragHandle: Ci,
    iconDrag: Si,
    isDragging: yi,
    isDragOver: vi,
    isCompleted: bi,
    dragHandleDisabled: ji,
    dragHandleHidden: Ni,
    indexBadge: Pi,
    rowInfo: Ii,
    itemName: Di,
    itemInfo: Mi,
    itemSize: ki,
    progressBlock: Ai,
    progressMeta: Ti,
    progressWrap: Gi,
    progressBar: _i,
    progressActive: $i,
    progressQueued: Li,
    progressPaused: Oi,
    progressCompleted: Ui,
    actionCol: Ri,
    statusIcon: zi,
    statusLabel: Ei,
    status_downloading: Fi,
    status_pending: Bi,
    status_paused: Ki,
    status_completed: Hi,
    status_deleting: Wi,
    empty: Vi,
    tabContent: Ji,
    tabHeaders: Qi,
    tabHeader: qi,
    tabHeaderActive: Xi,
    tabPanel: Zi,
    tabPanelActive: Yi,
  },
  eo = "" + new URL("icon-download-status-downloading-BNUT-NWc.png", import.meta.url).href,
  to = "" + new URL("icon-download-status-downloading-hover-DWx8-VWU.png", import.meta.url).href,
  Tt = "" + new URL("icon-download-status-cancel-Dk4_GZ1m.png", import.meta.url).href,
  Gt = "" + new URL("icon-download-status-cancel-hover-CJ25GIDP.png", import.meta.url).href,
  _t = "" + new URL("icon-download-status-delete-C67ulWWY.png", import.meta.url).href,
  no = {
    [Ge.Downloading]: { text: "下载中", icon: Tt, iconHover: Gt, barClass: "progressActive" },
    [Ge.Pending]: { text: "排队中", icon: Tt, iconHover: Gt, barClass: "progressQueued" },
    [Ge.Paused]: { text: "已暂停", icon: Tt, iconHover: Gt, barClass: "progressPaused" },
    [Ge.Completed]: { text: "已下载", icon: "", iconHover: "", barClass: "progressCompleted" },
    [Ge.Canceled]: { text: "已取消", icon: eo, iconHover: to, barClass: "progressCanceled" },
    [Ge.Deleting]: { text: "删除中", barClass: "progressDeleting" },
  },
  ct = (e) => e === Ge.Pending || e === Ge.Downloading || e === Ge.Paused,
  ln = (e) => e === Ge.Canceled,
  ft = (e) => e === Ge.Completed,
  $t = (e) => e === Ge.Deleting,
  so = (e) => ct(e),
  ao = {
    loading: "加载中…",
    unavailable: "下载中心服务暂不可用，请稍后再试",
    empty: "暂无下载任务",
    allCompleted: "已全部下载完成",
    allPaused: "下载已全部暂停",
    normal: "鼠标按住列表拖拽调整下载优先级，排在上面的优先下载",
  },
  cn = (e) => (!e || e < 0 ? "" : e >= 1024 ** 3 ? Ue(e, 1, "GB") : e >= 1024 ** 2 ? Ue(e, 1, "MB") : Ue(e, 1, "KB")),
  io = (e) =>
    typeof e.progress == "number"
      ? Math.min(100, Math.max(0, e.progress))
      : e.totalSize > 0
        ? Math.min(100, (e.nowSize / e.totalSize) * 100)
        : 0,
  oo = (e, n) => {
    const a = e.findIndex((i) => V(i.identify) === n);
    return a <= 0 ? e : [e[a], ...e.filter((i, o) => o !== a)];
  },
  ro = 3e3,
  Lt = (e) => {
    if (e.trim() === "") return null;
    const n = parseInt(e, 10);
    return !isNaN(n) && n >= 0 ? n : null;
  },
  dn = (e) => e.replace(/[^0-9]/g, ""),
  lo = [
    { value: "full", label: "全速下载" },
    { value: "limit", label: "限速下载" },
  ],
  co = (e) => {
    const { permissionMap: n, isGameRunningMap: a, gameStatusMap: i } = e,
      [o, g] = s.useState([]),
      [d, S] = s.useState(new Set()),
      [x, j] = s.useState(new Set()),
      [k, P] = s.useState([]),
      [M, b] = s.useState(""),
      [A, p] = s.useState("download"),
      [$, C] = s.useState(null),
      [G, _] = s.useState(null),
      [D, O] = s.useState(null),
      W = s.useRef(new Map()),
      f = s.useRef(new Map()),
      N = s.useRef(!1),
      Q = s.useRef(new Map()),
      ee = s.useRef(new Map()),
      I = s.useCallback(async (l, y) => {
        const T = V(y.identify),
          R = (Q.current.get(T) ?? 0) + 1;
        Q.current.set(T, R);
        const K = await l.getResourceLabelList();
        if (Q.current.get(T) !== R) {
          console.log(`[DownloadCenterTab] fetchLabels stale, drop result for ${T}`);
          return;
        }
        if (!K || K.code !== nt.Success || !K.result) {
          (console.warn(
            `[DownloadCenterTab] getLabels failed: code=${K?.code} thirdCode=${K?.thirdCode} desc=${K?.codeDesc}`,
          ),
            S((H) => new Set(H).add(T)),
            j((H) => new Set(H).add(T)));
          return;
        }
        const re = K.result.map((H) => ({
          id: `${T}_${H.name}`,
          gameKey: T,
          label: H.name,
          moveable: H.moveable,
          cancelable: H.cancelable,
          totalSize: H.totalSize,
          nowSize: H.downloadedSize,
          progress: void 0,
          status: H.status,
        }));
        (g((H) => [...H.filter((ye) => ye.gameKey !== T), ...re]),
          j((H) => (H.has(T) ? H : new Set(H).add(T))),
          S((H) => {
            if (!H.has(T)) return H;
            const ye = new Set(H);
            return (ye.delete(T), ye);
          }));
      }, []),
      L = s.useRef(new Map()),
      B = s.useCallback(
        async (l) => {
          const y = V(l.identify);
          try {
            const T = await Pn.getInstance(l.identify);
            (W.current.set(y, T), f.current.set(y, l));
            const R = await T.isDownloadCenterAvailable();
            if (N.current) return;
            if (!(!!R && R.code === nt.Success && !!R.result)) {
              (console.warn(`[DownloadCenterTab] ${y} not available`),
                S((fe) => new Set(fe).add(y)),
                j((fe) => new Set(fe).add(y)));
              return;
            }
            if ((await I(T, l), N.current)) return;
            const re = L.current.get(y);
            re && (re(), L.current.delete(y));
            const H = {
                onDownloadCenterDownloadProgress: async (fe) => {
                  g((he) =>
                    he.map((De) =>
                      De.id !== `${y}_${fe.label}`
                        ? De
                        : {
                            ...De,
                            nowSize: fe.nowSize ?? De.nowSize,
                            totalSize: fe.totalSize ?? De.totalSize,
                            progress: fe.progress ?? De.progress,
                            status: fe.status ?? De.status,
                          },
                    ),
                  );
                },
                onDownloadCenterDownloadResult: async () => {
                  await I(T, l);
                },
                onDownloadCenterDeleteResult: async () => {
                  await I(T, l);
                },
              },
              ye = T.setListener(H);
            if (N.current) {
              ye();
              return;
            }
            L.current.set(y, ye);
          } catch (T) {
            (console.error(`[DownloadCenterTab] setup ${y} error:`, T),
              S((R) => new Set(R).add(y)),
              j((R) => new Set(R).add(y)));
          }
        },
        [I],
      ),
      de = s.useRef(B);
    (s.useEffect(() => {
      de.current = B;
    }, [B]),
      s.useEffect(() => {
        if (n.size !== 0)
          return (
            (N.current = !1),
            (async () => {
              const T = (await window.modules.game.getGameList())
                  .filter((he) => he.group?.key === hn.ThinClient)
                  .filter((he) => n?.get(V(he.identify)) === !0),
                R = await window.modules.game.getCurrentGame().catch(() => {}),
                K = R ? V(R.identify) : "",
                re = oo(T, K);
              if (N.current) return;
              re.forEach((he) => {
                f.current.set(V(he.identify), he);
              });
              const H = re.map((he) => ({ value: V(he.identify), label: he.name }));
              P(H);
              const ye = H.find((he) => he.value === K)?.value ?? H[0]?.value ?? "";
              b(ye);
              const fe = f.current.get(ye);
              fe && de.current(fe);
            })(),
            () => {
              ((N.current = !0),
                L.current.forEach((l) => l()),
                L.current.clear(),
                W.current.clear(),
                f.current.clear(),
                Q.current.clear(),
                ee.current.clear());
            }
          );
      }, [n]));
    const ne = s.useCallback(
        (l) => {
          const y = String(l);
          (b(y), C(null), _(null), O(null));
          const T = d.has(y);
          if (!(!W.current.has(y) || T)) return;
          const K = f.current.get(y);
          if (K) {
            if (!T) {
              const re = Date.now(),
                H = ee.current.get(y) ?? 0;
              if (re - H < ro) return;
              ee.current.set(y, re);
            }
            B(K);
          }
        },
        [d, B],
      ),
      {
        gameRows: se,
        activeRows: X,
        canceledRows: ue,
        completedRows: je,
      } = s.useMemo(() => {
        const l = o.filter((y) => y.gameKey === M);
        return {
          gameRows: l,
          activeRows: l.filter((y) => ct(y.status)),
          canceledRows: l.filter((y) => ln(y.status) || $t(y.status)),
          completedRows: l.filter((y) => ft(y.status)),
        };
      }, [o, M]),
      ce = d.has(M),
      ze = !M || !x.has(M),
      Fe = (l) => l.moveable && so(l.status) && !ce,
      Be = s.useMemo(
        () =>
          ce
            ? "unavailable"
            : ze
              ? "loading"
              : se.length === 0
                ? "empty"
                : X.length === 0
                  ? "allCompleted"
                  : X.every((l) => l.status === Ge.Paused)
                    ? "allPaused"
                    : "normal",
        [ze, ce, se, X],
      ),
      Xe = s.useMemo(
        () => [
          { key: "download", label: "下载队列", rows: X, emptyText: "暂无下载内容" },
          { key: "pending", label: "暂不下载", rows: ue, emptyText: "暂无内容" },
          { key: "completed", label: "已下载", rows: je, emptyText: "暂无内容" },
        ],
        [X, ue, je],
      ),
      m = s.useCallback(() => {
        const l = W.current.get(M),
          y = f.current.get(M);
        return { service: l, game: y };
      }, [M]),
      c = s.useCallback(
        async (l) => {
          const { service: y, game: T } = m();
          if (!(!y || !T))
            try {
              const R = X.filter((K) => K.id !== l.id).map((K) => K.label);
              (await y.setSelectedDownloadLabels(R), await I(y, T));
            } catch (R) {
              console.error("取消下载失败:", R);
            }
        },
        [M, X, I, m],
      ),
      w = s.useCallback(
        async (l) => {
          const { service: y, game: T } = m();
          if (!(!y || !T))
            try {
              const K = [...X.map((re) => re.label), l.label];
              (await y.setSelectedDownloadLabels(K), await I(y, T));
            } catch (R) {
              console.error("加入下载队列失败:", R);
            }
        },
        [M, X, I, m],
      ),
      oe = s.useCallback(
        async (l) => {
          const { service: y, game: T } = m();
          if (!(!y || !T))
            try {
              (await y.deleteResource([l.label]), await I(y, T));
            } catch (R) {
              console.error("删除资源失败:", R);
            }
        },
        [M, I, m],
      ),
      Ne = () => {
        const l = $,
          y = G;
        if ((C(null), _(null), !l || !y || l === y || ce)) return;
        const T = se,
          R = T.filter((le) => ct(le.status)),
          K = R.findIndex((le) => le.id === l),
          re = R.findIndex((le) => le.id === y);
        if (K < 0 || re < 0) return;
        const H = W.current.get(M),
          ye = f.current.get(M);
        if (!H || !ye) return;
        const fe = K < re ? re + 1 : re,
          [he] = R.splice(K, 1);
        R.splice(fe > K ? fe - 1 : fe, 0, he);
        const De = T.map((le) => (ct(le.status) && R.find((ot) => ot.id === le.id)) || le);
        g((le) => [...le.filter((it) => it.gameKey !== M), ...De]);
        const $e = R.map((le) => le.label);
        (async () => {
          if ($e.length > 0) {
            const le = await H.setResourceDownloadPriority($e);
            le.code !== nt.Success && console.warn("[DownloadCenterTab] setPriority failed:", le.code, le.codeDesc);
          }
          await I(H, ye);
        })();
      },
      Z = (l) => {
        const y = l.relatedTarget;
        (!y || !l.currentTarget.contains(y)) && _(null);
      },
      [we, te] = s.useState(""),
      [Ie, ge] = s.useState(""),
      [Ke, yt] = s.useState("full"),
      Ze = s.useRef(!1),
      at = async (l, y, T) => {
        const R = W.current.values().next().value;
        if (!R) return;
        const K = T ? (Lt(l) ?? 0) : 0,
          re = Lt(y) ?? 0;
        try {
          await R.setDownloadSpeedLimit({ micro: K, inGame: re });
        } catch (H) {
          console.warn("[DownloadCenterTab] setDownloadSpeedLimit error:", H);
        }
      };
    s.useEffect(() => {
      if (Ze.current) return;
      const l = W.current.values().next().value;
      l &&
        ((Ze.current = !0),
        l.getDownloadSpeedLimit().then((y) => {
          if (y.code !== nt.Success || !y.result) return;
          const { micro: T, inGame: R } = y.result;
          console.log("[DownloadCenterTab] getDownloadSpeedLimit:", y.result);
          const K = T > 0;
          (yt(K ? "limit" : "full"), te(K ? String(T) : ""), ge(String(R ?? "")));
        }));
    }, [x, d]);
    const He = (l) => {
        const y = l;
        (yt(y), at(we, Ie, y === "limit"));
      },
      vt = (l, y, T) => {
        const R = String(Lt(l) ?? "");
        (y(R), at(T ? R : we, T ? Ie : R, Ke === "limit"));
      },
      It = (l, y) => {
        const T = Fe(l),
          R = $ === l.id;
        l.id;
        const K = no[l.status] ?? { text: "", icon: "", iconHover: "" },
          re = cn(l.totalSize),
          H = cn(l.nowSize),
          ye = H && re && !ft(l.status) ? `${H}/${re}` : H || re,
          fe = io(l),
          he = ft(l.status) ? 100 : Math.min(99.9, Math.floor(fe * 10) / 10),
          De = ct(l.status) && l.cancelable && !ce,
          $e = ln(l.status) && l.moveable && !ce,
          le = i.get(M),
          it = a.get(M) || le === h.Migrating || le === h.Cancelling || le === h.Uninstalling,
          ot = l.moveable && l.nowSize > 0 && !ce && !it;
        return t.jsxs(
          "div",
          {
            className: ie(z.downloadRow, { [z.isDragging]: R, [z.isDragOver]: G === l.id && !R, [z.canDrag]: T }),
            draggable: T,
            onMouseEnter: () => O(l.id),
            onMouseLeave: () => O(null),
            onDragStart: (r) => {
              T && ((r.dataTransfer.effectAllowed = "move"), C(l.id), _(null));
            },
            onDragEnd: () => {
              (C(null), _(null));
            },
            onDragOver: (r) => {
              if (T) {
                if ((r.preventDefault(), (r.dataTransfer.dropEffect = "move"), $ === l.id)) {
                  G !== null && _(null);
                  return;
                }
                G !== l.id && _(l.id);
              }
            },
            onDrop: (r) => {
              T && (r.preventDefault(), Ne());
            },
            children: [
              t.jsxs("div", {
                className: "flex items-center gap-0",
                children: [
                  t.jsx("span", {
                    className: ie(z.dragHandle, !T && z.dragHandleDisabled),
                    title: T ? "拖动排序" : void 0,
                    children: t.jsx("i", { className: z.iconDrag }),
                  }),
                  t.jsxs("div", {
                    className: z.rowInfo,
                    children: [
                      t.jsx("span", {
                        className: z.itemName,
                        children: t.jsx(_e, { title: l.label, placement: "top", children: l.label }),
                      }),
                      t.jsxs("div", {
                        className: z.itemInfo,
                        children: [
                          (ct(l.status) || ft(l.status) || $t(l.status)) &&
                            t.jsx("div", { className: ie(z.statusLabel, z[`status_${l.status}`]), children: K.text }),
                          !$t(l.status) &&
                            t.jsx("span", {
                              className: z.itemSize,
                              children: he > 0 && !ft(l.status) && `${he.toFixed(1)}% `,
                            }),
                          t.jsx("span", { className: z.itemSize, children: `(${ye})` }),
                        ],
                      }),
                    ],
                  }),
                ],
              }),
              !1,
              t.jsxs("div", {
                className: z.actionCol,
                children: [
                  ot &&
                    t.jsx(_e, {
                      title: "",
                      placement: "top",
                      children: t.jsx("img", {
                        src: _t,
                        alt: K.text,
                        className: z.statusIcon,
                        onMouseEnter: (r) => {
                          r.currentTarget.src = _t;
                        },
                        onMouseLeave: (r) => {
                          r.currentTarget.src = _t;
                        },
                        onClick: () => {
                          st.confirm({
                            title: "删除扩展资源包",
                            content: t.jsxs("div", {
                              className: "text-center",
                              children: [
                                "将删除已下载的扩展资源文件，进入游戏后可能需要重新按需下载。确认删除【",
                                l.label,
                                "】吗？",
                              ],
                            }),
                            okText: "删除",
                            cancelText: "取消",
                            onOk: () => oe(l),
                          });
                        },
                      }),
                    }),
                  (De || $e) &&
                    K?.icon &&
                    t.jsx(_e, {
                      title: De ? "暂不下载" : "加入下载",
                      placement: "top",
                      children: t.jsx("img", {
                        src: K.icon,
                        alt: K.text,
                        className: z.statusIcon,
                        onMouseEnter: (r) => {
                          K.iconHover && (r.currentTarget.src = K.iconHover);
                        },
                        onMouseLeave: (r) => {
                          r.currentTarget.src = K.icon ?? "";
                        },
                        onClick: () => {
                          De ? c(l) : $e && w(l);
                        },
                      }),
                    }),
                ],
              }),
            ],
          },
          l.id,
        );
      };
    return t.jsx(St, {
      contentMain: t.jsxs(J, {
        direction: "vertical",
        className: z.downloadCenter,
        onDragLeave: Z,
        children: [
          t.jsxs(J, {
            direction: "vertical",
            size: 16,
            className: "w-full",
            children: [
              t.jsx("h3", { className: z.barTitle, children: "扩展包下载速度" }),
              t.jsxs(J, {
                direction: "vertical",
                size: 16,
                className: z.group,
                children: [
                  t.jsxs(be, {
                    align: "middle",
                    children: [
                      t.jsx(Y, { flex: 1, className: "text-base text-white text-[18px]!", children: "游戏外" }),
                      t.jsx(Y, {
                        children: t.jsx(pt, {
                          className: "w-[166px]!",
                          value: Ke,
                          options: lo,
                          onChange: (l) => He(l),
                          popupMatchSelectWidth: !1,
                        }),
                      }),
                    ],
                  }),
                  Ke === "limit" &&
                    t.jsxs(be, {
                      align: "middle",
                      children: [
                        t.jsx(Y, {
                          flex: 1,
                          className: "text-sm text-white/60 text-[18px]!",
                          children: "下载速度上限",
                        }),
                        t.jsx(Y, {
                          children: t.jsxs("div", {
                            className: "flex items-center gap-2 w-[166px]!",
                            children: [
                              t.jsx(Ut, {
                                size: "small",
                                className: "flex-1! min-w-0!",
                                value: we,
                                onChange: (l) => te(dn(l)),
                                onBlur: () => vt(we, te, !0),
                                placeholder: "",
                              }),
                              t.jsx("span", { className: "text-white/60 text-[18px]! shrink-0", children: "MB/s" }),
                              t.jsx(_e, {
                                title: "不填写视为全速下载",
                                placement: "top",
                                arrow: !1,
                                classNames: { root: ie("c-antd-tooltip", z.speedTooltip) },
                                children: t.jsx(Qt, {
                                  className: ie("shrink-0", z.questionIcon),
                                  style: { color: "#FFFFFF66" },
                                }),
                              }),
                            ],
                          }),
                        }),
                      ],
                    }),
                ],
              }),
              t.jsxs(J, {
                direction: "vertical",
                size: 16,
                className: z.group,
                children: [
                  t.jsxs(be, {
                    align: "middle",
                    children: [
                      t.jsx(Y, { flex: 1, className: "text-base text-white text-[18px]!", children: "游戏中" }),
                      t.jsx(Y, {
                        children: t.jsx(pt, {
                          className: ie("w-[166px]!", z.noArrowSelect),
                          value: "limit",
                          options: [{ value: "limit", label: "限速下载" }],
                          open: !1,
                          suffixIcon: null,
                          popupMatchSelectWidth: !1,
                        }),
                      }),
                    ],
                  }),
                  t.jsxs(be, {
                    align: "middle",
                    children: [
                      t.jsx(Y, { flex: 1, className: "text-sm text-white/60 text-[18px]!", children: "下载速度上限" }),
                      t.jsx(Y, {
                        children: t.jsxs("div", {
                          className: "flex items-center gap-2 w-[166px]!",
                          children: [
                            t.jsx(Ut, {
                              size: "small",
                              className: "flex-1! min-w-0!",
                              value: Ie,
                              onChange: (l) => ge(dn(l)),
                              onBlur: () => vt(Ie, ge, !1),
                              placeholder: "",
                            }),
                            t.jsx("span", { className: "text-white/60 text-[18px]! shrink-0", children: "MB/s" }),
                            t.jsx(_e, {
                              title: "游戏中，扩展包下载速度默认为 5M，可自行调整",
                              placement: "top",
                              arrow: !1,
                              classNames: { root: ie("c-antd-tooltip", z.speedTooltip) },
                              children: t.jsx(Qt, {
                                className: ie("shrink-0", z.questionIcon),
                                style: { color: "#FFFFFF66" },
                              }),
                            }),
                          ],
                        }),
                      }),
                    ],
                  }),
                ],
              }),
            ],
          }),
          t.jsxs(J, {
            direction: "vertical",
            size: 16,
            className: "w-full",
            children: [
              t.jsx("h3", { className: z.barTitle, children: "游戏版本" }),
              k.length > 0 &&
                t.jsx(pt, {
                  className: z.gameSelect,
                  popupClassName: z.gameSelectDropdown,
                  value: M,
                  options: k,
                  onChange: (l) => ne(l),
                  popupMatchSelectWidth: !1,
                  block: !0,
                }),
            ],
          }),
          t.jsxs(J, {
            direction: "vertical",
            size: 16,
            className: "w-full",
            children: [
              t.jsx("h3", { className: z.barTitle, children: "扩展包资源列表" }),
              t.jsxs("div", {
                className: z.customTabs,
                children: [
                  t.jsxs("div", {
                    className: z.tabHeaders,
                    children: [
                      Xe.map((l) =>
                        t.jsx(
                          "button",
                          {
                            className: ie(z.tabHeader, { [z.tabHeaderActive]: A === l.key }),
                            onClick: () => p(l.key),
                            children: l.label,
                          },
                          l.key,
                        ),
                      ),
                      (Be !== "normal" || A === "download") &&
                        t.jsxs("span", {
                          className: ie(z.tipDesc, {
                            [z.tipDescPaused]: Be === "allPaused",
                            [z.tipDescCompleted]: Be === "allCompleted",
                            [z.tipDescUnavailable]: Be === "unavailable",
                          }),
                          children: [t.jsx(ca, { className: z.infoIcon }), ao[Be]],
                        }),
                    ],
                  }),
                  t.jsx("div", {
                    className: z.tabContent,
                    children: Xe.map((l) =>
                      t.jsx(
                        "div",
                        {
                          className: ie(z.tabPanel, { [z.tabPanelActive]: A === l.key }),
                          children:
                            l.rows.length > 0
                              ? t.jsx("div", { className: z.section, children: l.rows.map((y, T) => It(y)) })
                              : t.jsx("div", { className: z.empty, children: t.jsx(jn, { text: l.emptyText }) }),
                        },
                        l.key,
                      ),
                    ),
                  }),
                ],
              }),
            ],
          }),
        ],
      }),
    });
  };
var Ct = ((e) => (
  (e.FIX = "FIX"),
  (e.UNINSTALL = "UNINSTALL"),
  (e.MIGRATE = "MIGRATE"),
  (e.CLEAN_CACHE = "CLEAN_CACHE"),
  e
))(Ct || {});
const wt = (e) => e?.group?.key === hn.ThinClient,
  uo = {
    getStorageInfo: Ms,
    getGameStatus: Ds,
    getUserConfig: Is,
    setUserConfig: Dn,
    checkInstallPermission: Ps,
    isThin: !1,
  },
  go = {
    getStorageInfo: js,
    getGameStatus: bs,
    getUserConfig: vs,
    setUserConfig: In,
    checkInstallPermission: ys,
    isThin: !0,
  },
  ut = async (e, n) => {
    const a = V(e),
      o = (n ?? (await window.modules.game.getGameList())).find((g) => V(g.identify) === a);
    return wt(o) ? go : uo;
  },
  un = (e) => {
    const { onClose: n } = e || {},
      a = !!n,
      [i, o] = s.useState(!1),
      [g, d] = s.useState(et),
      [S, x] = s.useState(),
      [j, k] = s.useState([]),
      [P, M] = s.useState(),
      [b, A] = s.useState({
        title: "提示",
        content: "错误",
        show: !1,
        hideFooter: !1,
        onCancel: () => A((r) => ({ ...r, show: !1, hideFooter: !1 })),
        onConfirm: () => {},
        onModalCancel: () => A((r) => ({ ...r, show: !1, hideFooter: !1 })),
      }),
      [p, $] = s.useState(new Map()),
      [C, G] = s.useState(new Map()),
      [_, D] = s.useState(!1),
      [O, W] = s.useState("common"),
      f = s.useRef(new Map()),
      N = s.useRef(new Map()),
      Q = s.useRef(new Map()),
      ee = s.useRef([]),
      I = s.useRef([]),
      L = (r) => {
        if (!r) return;
        const u = V(r);
        return I.current.find((v) => V(v.identify) === u);
      },
      {
        gameSelectOptions: B,
        selectedGameKey: de,
        handleGameSelectChange: ne,
        startArgOptions: se,
        selectedArg: X,
        handleArgChange: ue,
        hasLaunchOptions: je,
      } = da(),
      [ce, ze] = s.useState(
        e?.permissionData ?? { permissionMap: new Map(), hasAnyPermittedThinClientGame: !1, permissionResults: [] },
      ),
      [Fe, Be] = s.useState(new Map()),
      [Xe, m] = s.useState(new Map()),
      [c, w] = s.useState(new Map());
    s.useEffect(() => {
      if ((Ne(), a)) e?.initialTab && W(e.initialTab);
      else {
        const u = new URLSearchParams(window.location.search).get("initialTab");
        u && W(u);
      }
      return () => {
        (ee.current.forEach((r) => {
          try {
            r();
          } catch (u) {
            console.warn("[Settings] listener cleanup error:", u);
          }
        }),
          (ee.current = []));
      };
    }, []);
    const oe = () => {
        window.utils.systemInfo.getDiskInfo().then((r) => {
          k(r);
        });
      },
      Ne = async () => {
        o(!0);
        try {
          const r = Date.now(),
            u = await window.modules.game.getCurrentGame();
          (x({ ...u, gameKey: V(u.identify) }),
            oe(),
            window.app
              .getConfig()
              .then((F) => {
                (d((me) => ({
                  ...me,
                  autoStartOnBoot: F.autoStartOnBoot ?? et.autoStartOnBoot,
                  showMainWindowOnGameExit: F.showMainWindowOnGameExit ?? et.showMainWindowOnGameExit,
                  mainWindowCloseAction: F.MainWindowCloseAction ?? et.mainWindowCloseAction,
                })),
                  console.log("appConf", F, JSON.stringify(F)));
              })
              .catch((F) => {
                console.error("getConfig error:", F, JSON.stringify(F));
              }),
            Re.getInstance()
              .then(async (F) => {
                F.getUserConfig()
                  .then((Le) => {
                    d((Je) => ({ ...Je, autoUpdate: Le.autoUpdate ?? et.autoUpdate }));
                  })
                  .catch((Le) => {
                    console.error("getUserConfig error:", Le, JSON.stringify(Le));
                  });
                const me = await F.checkUpgrade();
                if ((console.log("upgraderBaseRes==", me, JSON.stringify(me)), me.code === Ve.Success && me.result)) {
                  const { needUpgrade: Le } = me.result;
                  D(Le);
                }
              })
              .catch((F) => {
                console.error("UpgraderService error:", F, JSON.stringify(F));
              }),
            window.modules.game
              .getGameSettings()
              .then((F) => {
                (d((me) => ({ ...me, gameMode: F.enable_windowed ?? et.gameMode })),
                  console.log("gameSettings", F, JSON.stringify(F)));
              })
              .catch((F) => {
                console.error("getGameSettings error:", F, JSON.stringify(F));
              }),
            zt()
              .then(async (F) => {
                const me = F.getLauncherConfig();
                (M(me), console.log("launcherConfig:", JSON.stringify(me)));
              })
              .catch((F) => {
                console.error("getConfig error:", F);
              }));
          const v = await window.modules.game.getGameList();
          (console.log("设置-gameList", JSON.stringify(v), v), (I.current = v));
          const E = new Map();
          (v.forEach((F) => {
            E.set(V(F.identify), wt(F));
          }),
            G(E));
          const U = v.map((F) =>
              window.modules.game.isGameRunning(F.identify).then((me) => ({ gameKey: V(F.identify), isRunning: me })),
            ),
            q = await Promise.all(U),
            Me = new Map();
          (q.forEach(({ gameKey: F, isRunning: me }) => {
            Me.set(F, me);
          }),
            $(Me),
            await Z(v),
            console.log("dateNowDiff", Date.now() - r));
        } catch (r) {
          console.error("初始化系统设置失败:", r);
        } finally {
          o(!1);
        }
      },
      Z = async (r) => {
        let u = ce;
        (a || ((u = await $n(r)), ze(() => u)),
          console.log("设置-权限列表:", JSON.stringify(u.permissionMap)),
          await Promise.all(
            u.permissionResults
              .filter(({ hasPermission: v }) => v)
              .map(({ gameInfo: v }) => Promise.all([yt(v), Ie(v), ge(v)])),
          ));
      },
      we = async (r) => {
        const u = await window.modules.game.isGameRunning(r);
        return ($((v) => new Map(v).set(V(r), u)), u);
      },
      te = async (r) => {
        d((u) => {
          const v = { ...u.gameCollectionSettings };
          r.filter(Boolean).forEach(({ gameKey: U, config: q }) => {
            v[U] = {
              ...v[U],
              ...q,
              preDownloads: [{ ...(v[U]?.preDownloads?.[0] ?? {}), ...(q.preDownloads?.[0] ?? {}) }],
            };
          });
          const E = { ...u, gameCollectionSettings: v };
          return (console.log("newSettings", E, JSON.stringify(E)), E);
        });
      },
      Ie = async (r) => {
        try {
          o(!0);
          const u = r.identify,
            v = await ut(u, I.current);
          await v.getUserConfig().then((U) => {
            d((q) => ({ ...q, downloadSpeedLimit: String(U.downloadSpeedLimit ?? et.downloadSpeedLimit) }));
          });
          const E = await v.getUserConfig(u);
          te([
            {
              gameKey: V(u),
              config: {
                gameIdentify: u,
                gameName: r.name,
                gameIconPath: r.iconPath,
                gameAutoUpdate: E.autoUpdate ?? Ee.gameAutoUpdate,
                autoPreDownload: E.autoPreDownload ?? Ee.autoPreDownload,
              },
            },
          ]);
        } catch (u) {
          console.error("刷新用户配置失败:", u, JSON.stringify(u));
        } finally {
          o(!1);
        }
      },
      ge = async (r) => {
        try {
          o(!0);
          const u = r.identify,
            v = await ut(u, I.current),
            E = V(u);
          (Be((U) => new Map(U).set(E, !0)),
            m((U) => new Map(U).set(E, !0)),
            w((U) => new Map(U).set(E, !0)),
            await v.getStorageInfo(["installPath", "status"], u).then((U) => {
              (te([
                {
                  gameKey: V(u),
                  config: { installPath: U.installPath ?? Ee.installPath, gameStatus: U.status ?? Ee.gameStatus },
                },
              ]),
                Be((q) => new Map(q).set(E, !1)));
            }),
            await v.getStorageInfo(["gameVersion", "gameSize", "preDownloads"], u).then((U) => {
              (te([
                {
                  gameKey: V(u),
                  config: {
                    gameVersion: U.gameVersion ?? Ee.gameVersion,
                    gameSize: U.gameSize ?? Ee.gameSize,
                    preDownloads: [
                      {
                        version: U.preDownloads?.version ?? Ee.gameVersion,
                        size: U.preDownloads?.size ?? 0,
                        status: U.preDownloads?.status ?? Ce.NoPreVersion,
                        nowSize: 0,
                        installPath: U.installPath ?? Ee.installPath,
                      },
                    ],
                  },
                },
              ]),
                m((q) => new Map(q).set(E, !1)));
            }),
            v.getStorageInfo(["totalSize", "freeSize", "diskType"], u).then((U) => {
              (te([
                {
                  gameKey: V(u),
                  config: {
                    totalSize: U.totalSize ?? Ee.totalSize,
                    freeSize: U.freeSize ?? Ee.freeSize,
                    diskType: U.diskType ?? Ee.diskType,
                  },
                },
              ]),
                w((q) => new Map(q).set(E, !1)));
            }),
            v.isThin &&
              v.getGameStatus(u).then((U) => {
                const q = U;
                te([{ gameKey: V(u), config: { downloadStatus: q.downloadStatus ?? tt.Idle } }]);
              }));
        } catch (u) {
          console.error("刷新StorageInfo配置失败:", u, JSON.stringify(u));
        } finally {
          o(!1);
        }
      },
      Ke = async (r) => {
        const u = r.identify,
          v = await ut(u, I.current),
          E = await v.getGameStatus(u),
          U = v.isThin ? Ce.NoPreVersion : (E.preDownloadStatus ?? Ce.NoPreVersion),
          q = v.isThin ? (E.downloadStatus ?? tt.Idle) : tt.Idle;
        te([{ gameKey: V(u), config: { gameStatus: E.gameStatus, downloadStatus: q, preDownloads: [{ status: U }] } }]);
        const Me = await we(u);
        return { ...E, preDownloadStatus: U, downloadStatus: q, isGameRunning: Me };
      },
      yt = async (r) => {
        const u = r.identify,
          v = wt(r),
          E = async (ae, ke) => {
            f.current.get(u) ||
              (console.log(`[设置-${v ? "微端" : ""}游戏下载进度]`, ae, ke, JSON.stringify({ type: ae, progress: ke })),
              f.current.set(u, !0),
              await ge(r));
          },
          U = async (ae, ke, bt) => {
            (console.log(
              `[设置-${v ? "微端" : ""}游戏结果]:`,
              ke,
              ae,
              bt,
              JSON.stringify({ result: ke, type: ae, needUpgrade: bt }),
            ),
              await ge(r),
              f.current.set(u, !1));
          },
          q = async (ae) => {
            N.current.get(u) ||
              (console.log(`设置-[${v ? "微端" : ""}预下载进度]`, ae, JSON.stringify(ae)),
              N.current.set(u, !0),
              await ge(r));
            const { nowSize: ke = 0, totalSize: bt = 0 } = ae;
            te([{ gameKey: V(u), config: { preDownloads: [{ size: bt, nowSize: ke }] } }]);
          },
          Me = async (ae, ke) => {
            (console.log(
              `设置-[${v ? "微端" : ""}预下载状态]:`,
              ae,
              ke,
              JSON.stringify({ status: ae, preVersion: ke }),
            ),
              te([{ gameKey: V(u), config: { preDownloads: [{ status: ae }] } }]));
          },
          F = async (ae) => {
            (console.log(`设置-[${v ? "微端" : ""}预下载结果]:`, ae, JSON.stringify(ae)),
              await ge(r),
              N.current.set(u, !1));
          },
          me = async (ae) => {
            Q.current.get(u) ||
              (console.log(`设置-[${v ? "微端" : ""}游戏迁移进度]`, ae, JSON.stringify(ae)),
              Q.current.set(u, !0),
              await ge(r));
          },
          Le = async (ae) => {
            (console.log(`设置-[${v ? "微端" : ""}游戏迁移结果]:`, ae, JSON.stringify(ae)),
              Q.current.set(u, !1),
              await ge(r));
          },
          Je = async (ae) => {
            [h.NotInstalled].includes(ae) &&
              (console.log(`设置-[${v ? "微端" : ""}游戏游戏状态变更]:`, ae, JSON.stringify(ae)), await ge(r));
          },
          Ye = async (ae, ke) => {
            (console.log(`设置-[${v ? "微端" : ""}游戏状态变更]`, ae, ke),
              te([{ gameKey: V(u), config: { gameStatus: ae, downloadStatus: ke } }]));
          };
        if (v) {
          const ke = (await Pn.getInstance(u)).setListener({
            onProgress: E,
            onResult: U,
            onMigrateProgress: me,
            onMigrateResult: Le,
            onGameStatusChanged: Ye,
          });
          ee.current.push(ke);
          return;
        }
        const mt = (await Ns.getInstance(u)).setListener({
          onProgress: E,
          onResult: U,
          onMigrateProgress: me,
          onMigrateResult: Le,
          onPreDownloadProgress: q,
          onPreDownloadStatusChanged: Me,
          onPreDownloadResult: F,
          onGameStatusChanged: Je,
        });
        ee.current.push(mt);
      },
      Ze = s.useCallback(
        (r, u) => {
          let v;
          if ((r ? (v = g.gameCollectionSettings[r]) : S && (v = g.gameCollectionSettings[S.gameKey]), !v))
            return { disabled: !0, info: "无权限" };
          const { gameStatus: E, preDownloads: U, installPath: q, gameIdentify: Me, downloadStatus: F } = v,
            me = p.get(V(Me)) || !1,
            Le = C.get(V(Me)) || !1;
          if (i) return { disabled: !0, info: "加载中" };
          if (me) return { disabled: !0, info: "正在游戏中" };
          if (E === h.NotInstalled || !q) return { disabled: !0, info: "游戏没有下载" };
          if (!u) {
            const Je = [
                h.Installing,
                h.InstallPaused,
                h.Updating,
                h.UpdatePaused,
                h.Fixing,
                h.FixPaused,
                h.Migrating,
                h.Uninstalling,
                h.Cancelling,
                h.DownloadQueued,
                h.UpdateQueued,
                h.FixQueued,
              ],
              Ye = U?.some((mt) => [Ce.Downloading, Ce.Paused, Ce.PreDownloadQueued].includes(mt.status)),
              rt = Le && F !== tt.Idle;
            return Je.includes(E) || Ye || rt ? { disabled: !0, info: at(E, Ye, rt) } : { disabled: !1, info: "" };
          }
          switch (u) {
            case "FIX": {
              if (
                [
                  h.DownloadQueued,
                  h.Installing,
                  h.InstallPaused,
                  h.InstallFailed,
                  h.NeedUpdate,
                  h.UpdateQueued,
                  h.Updating,
                  h.UpdatePaused,
                  h.UpdateFailed,
                  h.NeedFix,
                  h.FixQueued,
                  h.Fixing,
                  h.FixPaused,
                  h.FixFailed,
                  h.Migrating,
                  h.Uninstalling,
                  h.Cancelling,
                ].includes(E)
              )
                return { disabled: !0, info: at(E) };
              break;
            }
            case "MIGRATE":
              break;
            case "UNINSTALL":
            case "CLEAN_CACHE": {
              const Je = [
                  h.Installing,
                  h.Updating,
                  h.Fixing,
                  h.Migrating,
                  h.Uninstalling,
                  h.Cancelling,
                  h.DownloadQueued,
                  h.UpdateQueued,
                  h.FixQueued,
                ],
                Ye = U?.some((mt) => [Ce.Downloading, Ce.PreDownloadQueued].includes(mt.status)),
                rt = Le && [tt.Downloading, tt.Queued].includes(F);
              if (Je.includes(E) || Ye || rt) return { disabled: !0, info: at(E, Ye, rt) };
              break;
            }
          }
          return { disabled: !1, info: "" };
        },
        [g, i, S, p, C],
      ),
      at = (r, u, v) => {
        if (u) return "游戏正在预下载中";
        if (v) return "资源下载中";
        switch (r) {
          case h.Installing:
          case h.InstallPaused:
          case h.InstallFailed:
            return "游戏正在下载中";
          case h.Updating:
          case h.UpdatePaused:
          case h.UpdateFailed:
            return "游戏正在更新中";
          case h.Fixing:
          case h.FixPaused:
          case h.FixFailed:
            return "游戏正在修复中";
          case h.Migrating:
            return "游戏正在迁移中";
          case h.Uninstalling:
            return "游戏正在卸载中";
          case h.Cancelling:
            return "文件删除中";
          case h.DownloadQueued:
          case h.UpdateQueued:
          case h.FixQueued:
            return "排队下载中";
          default:
            return "";
        }
      },
      He = async (r, u) => {
        try {
          console.log("changedValues===", r, JSON.stringify(r));
          let v = !1;
          if (
            (r.autoStartOnBoot !== void 0 && (v = await window.app.setConfig({ autoStartOnBoot: r.autoStartOnBoot })),
            r.showMainWindowOnGameExit !== void 0 &&
              (v = await window.app.setConfig({ showMainWindowOnGameExit: r.showMainWindowOnGameExit })),
            r.mainWindowCloseAction !== void 0 &&
              (v = await window.app.setConfig({ MainWindowCloseAction: r.mainWindowCloseAction })),
            r.autoUpdate !== void 0 &&
              (await (await Re.getInstance()).setUserConfig({ autoUpdate: r.autoUpdate }), (v = !0)),
            r.downloadSpeedLimit !== void 0)
          ) {
            const E = Number(r.downloadSpeedLimit);
            (await Dn({ downloadSpeedLimit: E }),
              I.current.filter((q) => wt(q)).length > 0 && (await In({ downloadSpeedLimit: E })),
              (v = !0));
          }
          if (r.gameCollectionSettings !== void 0 && u) {
            const E = await ut(u, I.current),
              U = r.gameCollectionSettings[V(u)];
            if (U.gameAutoUpdate !== void 0) {
              const q = U.gameAutoUpdate;
              (await E.setUserConfig({ autoUpdate: q }, u), te([{ gameKey: V(u), config: { gameAutoUpdate: q } }]));
            }
            if (U.autoPreDownload !== void 0) {
              const q = U.autoPreDownload;
              (await E.setUserConfig({ autoPreDownload: q }, u),
                te([{ gameKey: V(u), config: { autoPreDownload: q } }]));
            }
            return;
          }
          v ? d((E) => ({ ...E, ...r })) : console.error("设置失败: 系统选项设置失败");
        } catch (v) {
          console.error("系统选项设置失败:", v);
        }
      },
      vt = async (r) => {
        const u = r ?? S?.identify,
          v = u ? V(u) : void 0;
        Ze(v, "FIX").disabled ||
          st.confirm({
            title: "游戏修复",
            content: t.jsx("div", {
              className: "pl-[72px]! pr-[72px]!",
              children:
                "如果游戏启动遇到问题，建议先尝试快速修复。若快速修复仍无法正常启动，再尝试完整修复。完整修复流程耗费时间更长",
            }),
            okText: "快速修复(推荐)",
            cancelText: "完整修复",
            onOk: async () => {
              (o(!0), await Zt(u, { isFastFix: !0, skipSelectMode: !0 }), o(!1), $e());
            },
            onCancel: async () => {
              (o(!0), await Zt(u, { isFastFix: !1, skipSelectMode: !0 }), o(!1), $e());
            },
            width: 720,
            height: 438,
          });
      },
      It = async () => {
        const { runningGames: r } = await Kt("runningGames");
        r.length > 0 || (await Ss(), $e());
      },
      l = async (r) => {
        (await Ts(r), $e());
      },
      y = async (r, u) => {
        const v = L(r);
        if (!v) return;
        if ((await Ke(v)).preDownloadStatus === Ce.Downloading) {
          const q = await ks(r);
          if (q.code !== nt.Success) {
            A((Me) => ({
              ...Me,
              show: !0,
              title: "提示",
              content: q.codeDesc ?? "暂停预下载失败",
              onConfirm: () => {
                A((F) => ({ ...F, show: !1 }));
              },
              onModalCancel: () => {
                A((F) => ({ ...F, show: !1 }));
              },
            }));
            return;
          }
        }
        const U = await As(r);
        U.code === nt.Success
          ? ge(v)
          : A((q) => ({
              ...q,
              show: !0,
              title: "提示",
              content: U.codeDesc ?? "删除预下载缓存文件失败",
              onConfirm: () => {
                A((Me) => ({ ...Me, show: !1 }));
              },
              onModalCancel: () => {
                A((Me) => ({ ...Me, show: !1 }));
              },
            }));
      },
      T = async (r) => {
        await Qn({
          gameIdentifyStr: JSON.stringify(r.gameIdentify),
          gameSize: r.gameSize != null ? String(r.gameSize) : void 0,
        });
      },
      R = (r) => {
        He({ autoStartOnBoot: r });
      },
      K = (r) => {
        He({ showMainWindowOnGameExit: r });
      },
      re = (r) => {
        ue(r);
      },
      H = (r) => {
        He({ mainWindowCloseAction: r.target.value });
      },
      ye = (r) => {
        He({ autoUpdate: r });
      },
      fe = (r, u) => {
        He({ gameCollectionSettings: { [V(r)]: { gameAutoUpdate: u } } }, r);
      },
      he = (r, u) => {
        if ((He({ gameCollectionSettings: { [V(r)]: { autoPreDownload: u } } }, r), u)) {
          const v = g.gameCollectionSettings[V(r)]?.gameName || "";
          ps({ Para1: 0, Para2: v }, r);
        }
      },
      De = (r) => {
        He({ downloadSpeedLimit: r });
      },
      $e = () => {
        a ? n() : qn();
      },
      le = (r) => {
        (console.log(r), W(r));
      },
      it = () => {
        A({ ...b, show: !1, title: "", content: "" });
      },
      ot = s.useMemo(
        () =>
          [
            {
              key: "common",
              label: "通用",
              children: t.jsx(Ca, {
                settings: g,
                gameSelectOptions: B,
                selectedGameKey: de,
                onGameSelectChange: ne,
                startArgOptions: se,
                selectedArg: X,
                hasLaunchOptions: je,
                handleAutoStartOnBootChange: R,
                handleShowOnExitChange: K,
                handleOptionalGameArgChange: re,
                handleCloseChange: H,
              }),
            },
            {
              key: "download",
              label: "下载和修复",
              children: t.jsx(ba, {
                settings: g,
                isGameRunningMap: p,
                isThinClientMap: C,
                currentGameKey: S?.gameKey,
                getOperateBtnStatus: Ze,
                handleAutoPreDownloadChange: ye,
                handleGameAutoUpdateChange: fe,
                handleGameAutoPreDownloadChange: he,
                handleDownloadSpeedLimitChange: De,
                onFixGameClick: vt,
                onFixUpgraderClick: It,
              }),
            },
            {
              key: "storage",
              label: "存储空间",
              children: t.jsx(Wa, {
                settings: g,
                launcherConfig: P,
                isGameRunningMap: p,
                currentGame: S,
                getOperateBtnStatus: Ze,
                diskInfo: j,
                gameInfo1LoadingMap: Fe,
                gameInfo2LoadingMap: Xe,
                gameInfo3LoadingMap: c,
                onUninstallGameClick: l,
                onMigrateGameClick: T,
                onCleanPreDownloadCacheClick: y,
              }),
            },
            ce.hasAnyPermittedThinClientGame && {
              key: "downloadCenter",
              label: "扩展包管理",
              children: t.jsx(co, {
                permissionMap: ce.permissionMap,
                isGameRunningMap: p,
                gameStatusMap: new Map(Object.entries(g.gameCollectionSettings).map(([r, u]) => [r, u.gameStatus])),
              }),
            },
            {
              key: "about",
              label: "关于",
              hasUpdate: _,
              children: t.jsx(ni, {
                settings: g,
                launcherConfig: P,
                isGameRunningMap: p,
                hasUpdate: _,
                setModalInfo: A,
                closeSystemSettings: $e,
              }),
            },
          ].filter(Boolean),
        [g, B, de, se, X, je, p, C, Ze, P, j, S, _, ce],
      );
    return t.jsxs(t.Fragment, {
      children: [
        a
          ? t.jsx(Jt, { items: ot, activeKey: O, onChange: le, holderOverflowHidden: !0 })
          : t.jsx(ts, {
              title: "系统设置",
              contentClassName: nn.systemSettingsContent,
              onModalCancel: $e,
              footer: !1,
              className: nn.systemSettings,
              children: t.jsx(Jt, { items: ot, activeKey: O, onChange: le, holderOverflowHidden: !0 }),
            }),
        t.jsx(pn, {
          width: 720,
          height: 438,
          mask: !0,
          title: b.title,
          open: b.show,
          onModalCancel: it,
          onCancel: b.onCancel,
          onConfirm: b.onConfirm,
          contentType: "info",
          footer: b.hideFooter ? !1 : null,
          children: b.content,
        }),
      ],
    });
  },
  et = {
    autoStartOnBoot: !1,
    showMainWindowOnGameExit: !1,
    mainWindowCloseAction: "minimize",
    gameMode: "1",
    autoUpdate: !1,
    downloadSpeedLimit: "0",
    gameCollectionSettings: {},
    optionalGameArg: "",
  },
  Ee = {
    gameName: "",
    gameAutoUpdate: !1,
    autoPreDownload: !1,
    gameStatus: h.NotInstalled,
    downloadStatus: tt.Idle,
    installPath: "-",
    gameVersion: "-",
    totalSize: 0,
    freeSize: 0,
    gameSize: 0,
    diskType: "",
    preDownloads: [],
  },
  Kt = async (e) => {
    const n = await window.modules.game.getGameList(),
      a = !e || e === "all",
      i = [],
      o = [],
      g = [];
    for (const d of n)
      ((a || e === "startingGames") && (await window.modules.game.isGameStarting(d.identify)) && i.push(d),
        (a || e === "runningGames") && (await window.modules.game.isGameRunning(d.identify)) && o.push(d),
        (a || e === "migratingGames") &&
          (await (await ut(d.identify, n)).getStorageInfo(["status"], d.identify)).status === h.Migrating &&
          g.push(d));
    return { startingGames: i, runningGames: o, migratingGames: g };
  };
async function $n(e) {
  console.log("设置-needWhiteListCheck", !0);
  const a = new Map();
  let i = !1;
  const o = e ?? (await window.modules.game.getGameList()),
    g = await Promise.all(
      o.map(async (d) => {
        const S = wt(d),
          x = V(d.identify);
        let j = !0;
        return (
          d.isDefault || (j = (await (await ut(d.identify, o)).checkInstallPermission(d.identify)).code === nt.Success),
          console.log("设置-权限:", d.name, x, d.isDefault, j),
          { gameInfo: d, gameKey: x, isThin: S, hasPermission: j }
        );
      }),
    );
  return (
    g.forEach(({ gameKey: d, isThin: S, hasPermission: x }) => {
      (a.set(d, x), S && x && (i = !0));
    }),
    console.log("设置-权限列表:", JSON.stringify(a)),
    { permissionMap: a, hasAnyPermittedThinClientGame: i, permissionResults: g }
  );
}
const Eo = Object.defineProperty(
  { __proto__: null, ButtonType: Ct, SystemSettings: un, default: un, getActiveGames: Kt, getGamePermissions: $n },
  Symbol.toStringTag,
  { value: "Module" },
);
export { sn as G, oa as R, ma as S, Re as U, zo as a, un as b, $n as g, Eo as i, da as u };
