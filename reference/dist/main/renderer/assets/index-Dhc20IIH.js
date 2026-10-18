import {
  m as s,
  aZ as Ne,
  f as K,
  y as ft,
  s as St,
  t as xe,
  c as Se,
  D as vt,
  x as kt,
  k as bt,
  o as Re,
  j as Ut,
  q as $t,
  _ as Ie,
  e as se,
  R as he,
  n as Bt,
  w as oa,
  a as Ht,
  a_ as Vt,
  d as qt,
  a$ as pe,
  b as Wt,
  u as be,
  b0 as Gt,
  b1 as Xt,
  b2 as It,
  r as sa,
  b3 as Qt,
  b4 as ia,
  b5 as la,
  p as Et,
  z as h,
  C as ca,
  I as ua,
  a6 as Rt,
  O as da,
} from "./tailwind-DQtP6n5j.js";
import { d as Ue, c as Qe, B as gt, i as pa, e as ma, W as fa, M as ga } from "./index-BbZvsS9U.js";
import {
  p as Kt,
  I as _e,
  o as Yt,
  u as wt,
  a as ha,
  _ as je,
  b as me,
  c as jt,
  i as va,
  R as Nt,
  d as ba,
  B as Ot,
} from "./index-CzrgshKH.js";
import { l as nt } from "./lodash-CCyj-dLb.js";
import { C as Ft, a as Lt, A as wa } from "./aiseesrv-Dupj8Cka.js";
import { S as zt } from "./index-BL_34-LM.js";
import {
  u as ya,
  i as Zt,
  a as Jt,
  I as Ke,
  b as xa,
  c as Ca,
  B as Sa,
  r as Pt,
  t as $a,
  d as Ia,
  g as Ea,
} from "./Input-B9KWeLR4.js";
import { g as ea, R as Ra, a as ja, T as Na, S as Oa } from "./index-CpGumliM.js";
import { g as yt, m as xt, u as Ct, a as ta, S as $e } from "./index-WCnLFWUe.js";
import { R as aa } from "./EyeOutlined-Dj2wgfFj.js";
import { R as Fa } from "./index-7zMq70QV.js";
import { u as La } from "./useVariants-BQ3E5JMd.js";
import { g as za, u as Pa, C as rt } from "./index-CvhCrDcB.js";
import { I as ot } from "./index-ia6WZ_dL.js";
import { ag as _a, ah as Da, ai as Ta } from "./mitt-Jadc1If9.js";
import { M as qe } from "./index-DXo20xKw.js";
import { P as Ma } from "./progress-0EHr7VZK.js";
import { f as _t } from "./window-BSEMtA91.js";
import { o as Aa } from "./tips-kMAwcMAe.js";
/* empty css              */ import "./configs-4OMm7zpv.js";
import "./basesrv-74goQQzz.js";
import "./service-cQURVrXX.js";
import "./context-Ban6dx9f.js";
const ka = (e) => {
    const { getPrefixCls: a, direction: n } = s.useContext(Ne),
      { prefixCls: t, className: r } = e,
      o = a("input-group", t),
      c = a("input"),
      [l, f, p] = ya(c),
      d = K(
        o,
        p,
        {
          [`${o}-lg`]: e.size === "large",
          [`${o}-sm`]: e.size === "small",
          [`${o}-compact`]: e.compact,
          [`${o}-rtl`]: n === "rtl",
        },
        f,
        r,
      ),
      g = s.useContext(Ue),
      w = s.useMemo(() => Object.assign(Object.assign({}, g), { isFormItemInput: !1 }), [g]);
    return l(
      s.createElement(
        "span",
        {
          className: d,
          style: e.style,
          onMouseEnter: e.onMouseEnter,
          onMouseLeave: e.onMouseLeave,
          onFocus: e.onFocus,
          onBlur: e.onBlur,
        },
        s.createElement(Ue.Provider, { value: w }, e.children),
      ),
    );
  },
  Ua = (e) => {
    const { componentCls: a, paddingXS: n } = e;
    return {
      [a]: {
        display: "inline-flex",
        alignItems: "center",
        flexWrap: "nowrap",
        columnGap: n,
        [`${a}-input-wrapper`]: {
          position: "relative",
          [`${a}-mask-icon`]: {
            position: "absolute",
            zIndex: "1",
            top: "50%",
            right: "50%",
            transform: "translate(50%, -50%)",
            pointerEvents: "none",
          },
          [`${a}-mask-input`]: { color: "transparent", caretColor: e.colorText },
          [`${a}-mask-input[type=number]::-webkit-inner-spin-button`]: { "-webkit-appearance": "none", margin: 0 },
          [`${a}-mask-input[type=number]`]: { "-moz-appearance": "textfield" },
        },
        "&-rtl": { direction: "rtl" },
        [`${a}-input`]: { textAlign: "center", paddingInline: e.paddingXXS },
        [`&${a}-sm ${a}-input`]: { paddingInline: e.calc(e.paddingXXS).div(2).equal() },
        [`&${a}-lg ${a}-input`]: { paddingInline: e.paddingXS },
      },
    };
  },
  Ba = yt(
    ["Input", "OTP"],
    (e) => {
      const a = xt(e, Zt(e));
      return Ua(a);
    },
    Jt,
  );
var Ha = function (e, a) {
  var n = {};
  for (var t in e) Object.prototype.hasOwnProperty.call(e, t) && a.indexOf(t) < 0 && (n[t] = e[t]);
  if (e != null && typeof Object.getOwnPropertySymbols == "function")
    for (var r = 0, t = Object.getOwnPropertySymbols(e); r < t.length; r++)
      a.indexOf(t[r]) < 0 && Object.prototype.propertyIsEnumerable.call(e, t[r]) && (n[t[r]] = e[t[r]]);
  return n;
};
const Va = s.forwardRef((e, a) => {
  const { className: n, value: t, onChange: r, onActiveChange: o, index: c, mask: l } = e,
    f = Ha(e, ["className", "value", "onChange", "onActiveChange", "index", "mask"]),
    { getPrefixCls: p } = s.useContext(Ne),
    d = p("otp"),
    g = typeof l == "string" ? l : t,
    w = s.useRef(null);
  s.useImperativeHandle(a, () => w.current);
  const v = (y) => {
      r(c, y.target.value);
    },
    x = () => {
      ft(() => {
        var y;
        const E = (y = w.current) === null || y === void 0 ? void 0 : y.input;
        document.activeElement === E && E && E.select();
      });
    },
    I = (y) => {
      const { key: E, ctrlKey: R, metaKey: C } = y;
      (E === "ArrowLeft"
        ? o(c - 1)
        : E === "ArrowRight"
          ? o(c + 1)
          : E === "z" && (R || C)
            ? y.preventDefault()
            : E === "Backspace" && !t && o(c - 1),
        x());
    };
  return s.createElement(
    "span",
    { className: `${d}-input-wrapper`, role: "presentation" },
    l && t !== "" && t !== void 0 && s.createElement("span", { className: `${d}-mask-icon`, "aria-hidden": "true" }, g),
    s.createElement(
      Ke,
      Object.assign({ "aria-label": `OTP Input ${c + 1}`, type: l === !0 ? "password" : "text" }, f, {
        ref: w,
        value: t,
        onInput: v,
        onFocus: x,
        onKeyDown: I,
        onMouseDown: x,
        onMouseUp: x,
        className: K(n, { [`${d}-mask-input`]: l }),
      }),
    ),
  );
});
var qa = function (e, a) {
  var n = {};
  for (var t in e) Object.prototype.hasOwnProperty.call(e, t) && a.indexOf(t) < 0 && (n[t] = e[t]);
  if (e != null && typeof Object.getOwnPropertySymbols == "function")
    for (var r = 0, t = Object.getOwnPropertySymbols(e); r < t.length; r++)
      a.indexOf(t[r]) < 0 && Object.prototype.propertyIsEnumerable.call(e, t[r]) && (n[t[r]] = e[t[r]]);
  return n;
};
function We(e) {
  return (e || "").split("");
}
const Wa = (e) => {
    const { index: a, prefixCls: n, separator: t } = e,
      r = typeof t == "function" ? t(a) : t;
    return r ? s.createElement("span", { className: `${n}-separator` }, r) : null;
  },
  Ga = s.forwardRef((e, a) => {
    const {
        prefixCls: n,
        length: t = 6,
        size: r,
        defaultValue: o,
        value: c,
        onChange: l,
        formatter: f,
        separator: p,
        variant: d,
        disabled: g,
        status: w,
        autoFocus: v,
        mask: x,
        type: I,
        onInput: y,
        inputMode: E,
      } = e,
      R = qa(e, [
        "prefixCls",
        "length",
        "size",
        "defaultValue",
        "value",
        "onChange",
        "formatter",
        "separator",
        "variant",
        "disabled",
        "status",
        "autoFocus",
        "mask",
        "type",
        "onInput",
        "inputMode",
      ]),
      { getPrefixCls: C, direction: j } = s.useContext(Ne),
      m = C("otp", n),
      T = Kt(R, { aria: !0, data: !0, attr: !0 }),
      [$, P, W] = Ba(m),
      N = Ct((u) => r ?? u),
      k = s.useContext(Ue),
      V = ea(k.status, w),
      Z = s.useMemo(
        () => Object.assign(Object.assign({}, k), { status: V, hasFeedback: !1, feedbackIcon: null }),
        [k, V],
      ),
      ae = s.useRef(null),
      U = s.useRef({});
    s.useImperativeHandle(a, () => ({
      focus: () => {
        var u;
        (u = U.current[0]) === null || u === void 0 || u.focus();
      },
      blur: () => {
        var u;
        for (let b = 0; b < t; b += 1) (u = U.current[b]) === null || u === void 0 || u.blur();
      },
      nativeElement: ae.current,
    }));
    const ne = (u) => (f ? f(u) : u),
      [M, _] = s.useState(() => We(ne(o || "")));
    s.useEffect(() => {
      c !== void 0 && _(We(c));
    }, [c]);
    const B = St((u) => {
        (_(u), y && y(u), l && u.length === t && u.every((b) => b) && u.some((b, S) => M[S] !== b) && l(u.join("")));
      }),
      ue = St((u, b) => {
        let S = xe(M);
        for (let O = 0; O < u; O += 1) S[O] || (S[O] = "");
        (b.length <= 1 ? (S[u] = b) : (S = S.slice(0, u).concat(We(b))), (S = S.slice(0, t)));
        for (let O = S.length - 1; O >= 0 && !S[O]; O -= 1) S.pop();
        const H = ne(S.map((O) => O || " ").join(""));
        return ((S = We(H).map((O, J) => (O === " " && !S[J] ? S[J] : O))), S);
      }),
      ce = (u, b) => {
        var S;
        const H = ue(u, b),
          O = Math.min(u + b.length, t - 1);
        (O !== u && H[u] !== void 0 && ((S = U.current[O]) === null || S === void 0 || S.focus()), B(H));
      },
      G = (u) => {
        var b;
        (b = U.current[u]) === null || b === void 0 || b.focus();
      },
      i = { variant: d, disabled: g, status: V, mask: x, type: I, inputMode: E };
    return $(
      s.createElement(
        "div",
        Object.assign({}, T, {
          ref: ae,
          className: K(m, { [`${m}-sm`]: N === "small", [`${m}-lg`]: N === "large", [`${m}-rtl`]: j === "rtl" }, W, P),
          role: "group",
        }),
        s.createElement(
          Ue.Provider,
          { value: Z },
          Array.from({ length: t }).map((u, b) => {
            const S = `otp-${b}`,
              H = M[b] || "";
            return s.createElement(
              s.Fragment,
              { key: S },
              s.createElement(
                Va,
                Object.assign(
                  {
                    ref: (O) => {
                      U.current[b] = O;
                    },
                    index: b,
                    size: N,
                    htmlSize: 1,
                    className: `${m}-input`,
                    onChange: ce,
                    value: H,
                    onActiveChange: G,
                    autoFocus: b === 0 && v,
                  },
                  i,
                ),
              ),
              b < t - 1 && s.createElement(Wa, { separator: p, index: b, prefixCls: m }),
            );
          }),
        ),
      ),
    );
  });
var Xa = {
    icon: {
      tag: "svg",
      attrs: { viewBox: "64 64 896 896", focusable: "false" },
      children: [
        {
          tag: "path",
          attrs: {
            d: "M942.2 486.2Q889.47 375.11 816.7 305l-50.88 50.88C807.31 395.53 843.45 447.4 874.7 512 791.5 684.2 673.4 766 512 766q-72.67 0-133.87-22.38L323 798.75Q408 838 512 838q288.3 0 430.2-300.3a60.29 60.29 0 000-51.5zm-63.57-320.64L836 122.88a8 8 0 00-11.32 0L715.31 232.2Q624.86 186 512 186q-288.3 0-430.2 300.3a60.3 60.3 0 000 51.5q56.69 119.4 136.5 191.41L112.48 835a8 8 0 000 11.31L155.17 889a8 8 0 0011.31 0l712.15-712.12a8 8 0 000-11.32zM149.3 512C232.6 339.8 350.7 258 512 258c54.54 0 104.13 9.36 149.12 28.39l-70.3 70.3a176 176 0 00-238.13 238.13l-83.42 83.42C223.1 637.49 183.3 582.28 149.3 512zm246.7 0a112.11 112.11 0 01146.2-106.69L401.31 546.2A112 112 0 01396 512z",
          },
        },
        {
          tag: "path",
          attrs: {
            d: "M508 624c-3.46 0-6.87-.16-10.25-.47l-52.82 52.82a176.09 176.09 0 00227.42-227.42l-52.82 52.82c.31 3.38.47 6.79.47 10.25a111.94 111.94 0 01-112 112z",
          },
        },
      ],
    },
    name: "eye-invisible",
    theme: "outlined",
  },
  Qa = function (a, n) {
    return s.createElement(_e, Se({}, a, { ref: n, icon: Xa }));
  },
  Ka = s.forwardRef(Qa),
  Ya = function (e, a) {
    var n = {};
    for (var t in e) Object.prototype.hasOwnProperty.call(e, t) && a.indexOf(t) < 0 && (n[t] = e[t]);
    if (e != null && typeof Object.getOwnPropertySymbols == "function")
      for (var r = 0, t = Object.getOwnPropertySymbols(e); r < t.length; r++)
        a.indexOf(t[r]) < 0 && Object.prototype.propertyIsEnumerable.call(e, t[r]) && (n[t[r]] = e[t[r]]);
    return n;
  };
const Za = (e) => (e ? s.createElement(aa, null) : s.createElement(Ka, null)),
  Ja = { click: "onClick", hover: "onMouseOver" },
  en = s.forwardRef((e, a) => {
    const { disabled: n, action: t = "click", visibilityToggle: r = !0, iconRender: o = Za, suffix: c } = e,
      l = s.useContext(vt),
      f = n ?? l,
      p = typeof r == "object" && r.visible !== void 0,
      [d, g] = s.useState(() => (p ? r.visible : !1)),
      w = s.useRef(null);
    s.useEffect(() => {
      p && g(r.visible);
    }, [p, r]);
    const v = xa(w),
      x = () => {
        var k;
        if (f) return;
        d && v();
        const V = !d;
        (g(V), typeof r == "object" && ((k = r.onVisibleChange) === null || k === void 0 || k.call(r, V)));
      },
      I = (k) => {
        const V = Ja[t] || "",
          Z = o(d),
          ae = {
            [V]: x,
            className: `${k}-icon`,
            key: "passwordIcon",
            onMouseDown: (U) => {
              U.preventDefault();
            },
            onMouseUp: (U) => {
              U.preventDefault();
            },
          };
        return s.cloneElement(s.isValidElement(Z) ? Z : s.createElement("span", null, Z), ae);
      },
      { className: y, prefixCls: E, inputPrefixCls: R, size: C } = e,
      j = Ya(e, ["className", "prefixCls", "inputPrefixCls", "size"]),
      { getPrefixCls: m } = s.useContext(Ne),
      T = m("input", R),
      $ = m("input-password", E),
      P = r && I($),
      W = K($, y, { [`${$}-${C}`]: !!C }),
      N = Object.assign(Object.assign({}, Yt(j, ["suffix", "iconRender", "visibilityToggle"])), {
        type: d ? "text" : "password",
        className: W,
        prefixCls: T,
        suffix: s.createElement(s.Fragment, null, P, c),
      });
    return (C && (N.size = C), s.createElement(Ke, Object.assign({ ref: kt(a, w) }, N)));
  });
var tn = function (e, a) {
  var n = {};
  for (var t in e) Object.prototype.hasOwnProperty.call(e, t) && a.indexOf(t) < 0 && (n[t] = e[t]);
  if (e != null && typeof Object.getOwnPropertySymbols == "function")
    for (var r = 0, t = Object.getOwnPropertySymbols(e); r < t.length; r++)
      a.indexOf(t[r]) < 0 && Object.prototype.propertyIsEnumerable.call(e, t[r]) && (n[t[r]] = e[t[r]]);
  return n;
};
const an = s.forwardRef((e, a) => {
  const {
      prefixCls: n,
      inputPrefixCls: t,
      className: r,
      size: o,
      suffix: c,
      enterButton: l = !1,
      addonAfter: f,
      loading: p,
      disabled: d,
      onSearch: g,
      onChange: w,
      onCompositionStart: v,
      onCompositionEnd: x,
      variant: I,
      onPressEnter: y,
    } = e,
    E = tn(e, [
      "prefixCls",
      "inputPrefixCls",
      "className",
      "size",
      "suffix",
      "enterButton",
      "addonAfter",
      "loading",
      "disabled",
      "onSearch",
      "onChange",
      "onCompositionStart",
      "onCompositionEnd",
      "variant",
      "onPressEnter",
    ]),
    { getPrefixCls: R, direction: C } = s.useContext(Ne),
    j = s.useRef(!1),
    m = R("input-search", n),
    T = R("input", t),
    { compactSize: $ } = ta(m, C),
    P = Ct((i) => {
      var u;
      return (u = o ?? $) !== null && u !== void 0 ? u : i;
    }),
    W = s.useRef(null),
    N = (i) => {
      (i?.target && i.type === "click" && g && g(i.target.value, i, { source: "clear" }), w?.(i));
    },
    k = (i) => {
      var u;
      document.activeElement === ((u = W.current) === null || u === void 0 ? void 0 : u.input) && i.preventDefault();
    },
    V = (i) => {
      var u, b;
      g &&
        g(
          (b = (u = W.current) === null || u === void 0 ? void 0 : u.input) === null || b === void 0 ? void 0 : b.value,
          i,
          { source: "input" },
        );
    },
    Z = (i) => {
      j.current || p || (y?.(i), V(i));
    },
    ae = typeof l == "boolean" ? s.createElement(Ra, null) : null,
    U = `${m}-button`;
  let ne;
  const M = l || {},
    _ = M.type && M.type.__ANT_BUTTON === !0;
  (_ || M.type === "button"
    ? (ne = Qe(
        M,
        Object.assign(
          {
            onMouseDown: k,
            onClick: (i) => {
              var u, b;
              ((b = (u = M?.props) === null || u === void 0 ? void 0 : u.onClick) === null ||
                b === void 0 ||
                b.call(u, i),
                V(i));
            },
            key: "enterButton",
          },
          _ ? { className: U, size: P } : {},
        ),
      ))
    : (ne = s.createElement(
        gt,
        {
          className: U,
          color: l ? "primary" : "default",
          size: P,
          disabled: d,
          key: "enterButton",
          onMouseDown: k,
          onClick: V,
          loading: p,
          icon: ae,
          variant: I === "borderless" || I === "filled" || I === "underlined" ? "text" : l ? "solid" : void 0,
        },
        l,
      )),
    f && (ne = [ne, Qe(f, { key: "addonAfter" })]));
  const B = K(m, { [`${m}-rtl`]: C === "rtl", [`${m}-${P}`]: !!P, [`${m}-with-button`]: !!l }, r),
    ue = (i) => {
      ((j.current = !0), v?.(i));
    },
    ce = (i) => {
      ((j.current = !1), x?.(i));
    },
    G = Object.assign(Object.assign({}, E), {
      className: B,
      prefixCls: T,
      type: "search",
      size: P,
      variant: I,
      onPressEnter: Z,
      onCompositionStart: ue,
      onCompositionEnd: ce,
      addonAfter: ne,
      suffix: c,
      onChange: N,
      disabled: d,
    });
  return s.createElement(Ke, Object.assign({ ref: kt(W, a) }, G));
});
var nn = `
  min-height:0 !important;
  max-height:none !important;
  height:0 !important;
  visibility:hidden !important;
  overflow:hidden !important;
  position:absolute !important;
  z-index:-1000 !important;
  top:0 !important;
  right:0 !important;
  pointer-events: none !important;
`,
  rn = [
    "letter-spacing",
    "line-height",
    "padding-top",
    "padding-bottom",
    "font-family",
    "font-weight",
    "font-size",
    "font-variant",
    "text-rendering",
    "text-transform",
    "width",
    "text-indent",
    "padding-left",
    "padding-right",
    "border-width",
    "box-sizing",
    "word-break",
    "white-space",
  ],
  st = {},
  ve;
function on(e) {
  var a = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : !1,
    n = e.getAttribute("id") || e.getAttribute("data-reactid") || e.getAttribute("name");
  if (a && st[n]) return st[n];
  var t = window.getComputedStyle(e),
    r =
      t.getPropertyValue("box-sizing") ||
      t.getPropertyValue("-moz-box-sizing") ||
      t.getPropertyValue("-webkit-box-sizing"),
    o = parseFloat(t.getPropertyValue("padding-bottom")) + parseFloat(t.getPropertyValue("padding-top")),
    c = parseFloat(t.getPropertyValue("border-bottom-width")) + parseFloat(t.getPropertyValue("border-top-width")),
    l = rn
      .map(function (p) {
        return "".concat(p, ":").concat(t.getPropertyValue(p));
      })
      .join(";"),
    f = { sizingStyle: l, paddingSize: o, borderSize: c, boxSizing: r };
  return (a && n && (st[n] = f), f);
}
function sn(e) {
  var a = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : !1,
    n = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : null,
    t = arguments.length > 3 && arguments[3] !== void 0 ? arguments[3] : null;
  (ve ||
    ((ve = document.createElement("textarea")),
    ve.setAttribute("tab-index", "-1"),
    ve.setAttribute("aria-hidden", "true"),
    ve.setAttribute("name", "hiddenTextarea"),
    document.body.appendChild(ve)),
    e.getAttribute("wrap") ? ve.setAttribute("wrap", e.getAttribute("wrap")) : ve.removeAttribute("wrap"));
  var r = on(e, a),
    o = r.paddingSize,
    c = r.borderSize,
    l = r.boxSizing,
    f = r.sizingStyle;
  (ve.setAttribute("style", "".concat(f, ";").concat(nn)), (ve.value = e.value || e.placeholder || ""));
  var p = void 0,
    d = void 0,
    g,
    w = ve.scrollHeight;
  if ((l === "border-box" ? (w += c) : l === "content-box" && (w -= o), n !== null || t !== null)) {
    ve.value = " ";
    var v = ve.scrollHeight - o;
    (n !== null && ((p = v * n), l === "border-box" && (p = p + o + c), (w = Math.max(p, w))),
      t !== null &&
        ((d = v * t), l === "border-box" && (d = d + o + c), (g = w > d ? "" : "hidden"), (w = Math.min(d, w))));
  }
  var x = { height: w, overflowY: g, resize: "none" };
  return (p && (x.minHeight = p), d && (x.maxHeight = d), x);
}
var ln = [
    "prefixCls",
    "defaultValue",
    "value",
    "autoSize",
    "onResize",
    "className",
    "style",
    "disabled",
    "onChange",
    "onInternalAutoSize",
  ],
  it = 0,
  lt = 1,
  ct = 2,
  cn = s.forwardRef(function (e, a) {
    var n = e,
      t = n.prefixCls,
      r = n.defaultValue,
      o = n.value,
      c = n.autoSize,
      l = n.onResize,
      f = n.className,
      p = n.style,
      d = n.disabled,
      g = n.onChange;
    n.onInternalAutoSize;
    var w = bt(n, ln),
      v = wt(r, {
        value: o,
        postState: function (i) {
          return i ?? "";
        },
      }),
      x = Re(v, 2),
      I = x[0],
      y = x[1],
      E = function (i) {
        (y(i.target.value), g?.(i));
      },
      R = s.useRef();
    s.useImperativeHandle(a, function () {
      return { textArea: R.current };
    });
    var C = s.useMemo(
        function () {
          return c && Ut(c) === "object" ? [c.minRows, c.maxRows] : [];
        },
        [c],
      ),
      j = Re(C, 2),
      m = j[0],
      T = j[1],
      $ = !!c,
      P = s.useState(ct),
      W = Re(P, 2),
      N = W[0],
      k = W[1],
      V = s.useState(),
      Z = Re(V, 2),
      ae = Z[0],
      U = Z[1],
      ne = function () {
        k(it);
      };
    ($t(
      function () {
        $ && ne();
      },
      [o, m, T, $],
    ),
      $t(
        function () {
          if (N === it) k(lt);
          else if (N === lt) {
            var G = sn(R.current, !1, m, T);
            (k(ct), U(G));
          }
        },
        [N],
      ));
    var M = s.useRef(),
      _ = function () {
        ft.cancel(M.current);
      },
      B = function (i) {
        N === ct &&
          (l?.(i),
          c &&
            (_(),
            (M.current = ft(function () {
              ne();
            }))));
      };
    s.useEffect(function () {
      return _;
    }, []);
    var ue = $ ? ae : null,
      ce = Ie(Ie({}, p), ue);
    return (
      (N === it || N === lt) && ((ce.overflowY = "hidden"), (ce.overflowX = "hidden")),
      s.createElement(
        Fa,
        { onResize: B, disabled: !(c || l) },
        s.createElement(
          "textarea",
          Se({}, w, {
            ref: R,
            style: ce,
            className: K(t, f, se({}, "".concat(t, "-disabled"), d)),
            disabled: d,
            value: I,
            onChange: E,
          }),
        ),
      )
    );
  }),
  un = [
    "defaultValue",
    "value",
    "onFocus",
    "onBlur",
    "onChange",
    "allowClear",
    "maxLength",
    "onCompositionStart",
    "onCompositionEnd",
    "suffix",
    "prefixCls",
    "showCount",
    "count",
    "className",
    "style",
    "disabled",
    "hidden",
    "classNames",
    "styles",
    "onResize",
    "onClear",
    "onPressEnter",
    "readOnly",
    "autoSize",
    "onKeyDown",
  ],
  dn = he.forwardRef(function (e, a) {
    var n,
      t = e.defaultValue,
      r = e.value,
      o = e.onFocus,
      c = e.onBlur,
      l = e.onChange,
      f = e.allowClear,
      p = e.maxLength,
      d = e.onCompositionStart,
      g = e.onCompositionEnd,
      w = e.suffix,
      v = e.prefixCls,
      x = v === void 0 ? "rc-textarea" : v,
      I = e.showCount,
      y = e.count,
      E = e.className,
      R = e.style,
      C = e.disabled,
      j = e.hidden,
      m = e.classNames,
      T = e.styles,
      $ = e.onResize,
      P = e.onClear,
      W = e.onPressEnter,
      N = e.readOnly,
      k = e.autoSize,
      V = e.onKeyDown,
      Z = bt(e, un),
      ae = wt(t, { value: r, defaultValue: t }),
      U = Re(ae, 2),
      ne = U[0],
      M = U[1],
      _ = ne == null ? "" : String(ne),
      B = he.useState(!1),
      ue = Re(B, 2),
      ce = ue[0],
      G = ue[1],
      i = he.useRef(!1),
      u = he.useState(null),
      b = Re(u, 2),
      S = b[0],
      H = b[1],
      O = s.useRef(null),
      J = s.useRef(null),
      X = function () {
        var Q;
        return (Q = J.current) === null || Q === void 0 ? void 0 : Q.textArea;
      },
      te = function () {
        X().focus();
      };
    (s.useImperativeHandle(a, function () {
      var ie;
      return {
        resizableTextArea: J.current,
        focus: te,
        blur: function () {
          X().blur();
        },
        nativeElement: ((ie = O.current) === null || ie === void 0 ? void 0 : ie.nativeElement) || X(),
      };
    }),
      s.useEffect(
        function () {
          G(function (ie) {
            return !C && ie;
          });
        },
        [C],
      ));
    var F = he.useState(null),
      ee = Re(F, 2),
      oe = ee[0],
      de = ee[1];
    he.useEffect(
      function () {
        if (oe) {
          var ie;
          (ie = X()).setSelectionRange.apply(ie, xe(oe));
        }
      },
      [oe],
    );
    var L = Ca(y, I),
      D = (n = L.max) !== null && n !== void 0 ? n : p,
      we = Number(D) > 0,
      ge = L.strategy(_),
      Be = !!D && ge > D,
      He = function (Q, Ce) {
        var z = Ce;
        (!i.current &&
          L.exceedFormatter &&
          L.max &&
          L.strategy(Ce) > L.max &&
          ((z = L.exceedFormatter(Ce, { max: L.max })),
          Ce !== z && de([X().selectionStart || 0, X().selectionEnd || 0])),
          M(z),
          Pt(Q.currentTarget, Q, l, z));
      },
      Ye = function (Q) {
        ((i.current = !0), d?.(Q));
      },
      Ve = function (Q) {
        ((i.current = !1), He(Q, Q.currentTarget.value), g?.(Q));
      },
      Ze = function (Q) {
        He(Q, Q.target.value);
      },
      Je = function (Q) {
        (Q.key === "Enter" && W && W(Q), V?.(Q));
      },
      et = function (Q) {
        (G(!0), o?.(Q));
      },
      tt = function (Q) {
        (G(!1), c?.(Q));
      },
      at = function (Q) {
        (M(""), te(), Pt(X(), Q, l));
      },
      Te = w,
      Oe;
    L.show &&
      (L.showFormatter
        ? (Oe = L.showFormatter({ value: _, count: ge, maxLength: D }))
        : (Oe = "".concat(ge).concat(we ? " / ".concat(D) : "")),
      (Te = he.createElement(
        he.Fragment,
        null,
        Te,
        he.createElement("span", { className: K("".concat(x, "-data-count"), m?.count), style: T?.count }, Oe),
      )));
    var Me = function (Q) {
        var Ce;
        ($?.(Q), (Ce = X()) !== null && Ce !== void 0 && Ce.style.height && H(!0));
      },
      Ae = !k && !I && !f;
    return he.createElement(
      Sa,
      {
        ref: O,
        value: _,
        allowClear: f,
        handleReset: at,
        suffix: Te,
        prefixCls: x,
        classNames: Ie(
          Ie({}, m),
          {},
          {
            affixWrapper: K(
              m?.affixWrapper,
              se(se({}, "".concat(x, "-show-count"), I), "".concat(x, "-textarea-allow-clear"), f),
            ),
          },
        ),
        disabled: C,
        focused: ce,
        className: K(E, Be && "".concat(x, "-out-of-range")),
        style: Ie(Ie({}, R), S && !Ae ? { height: "auto" } : {}),
        dataAttrs: { affixWrapper: { "data-count": typeof Oe == "string" ? Oe : void 0 } },
        hidden: j,
        readOnly: N,
        onClear: P,
      },
      he.createElement(
        cn,
        Se({}, Z, {
          autoSize: k,
          maxLength: p,
          onKeyDown: Je,
          onChange: Ze,
          onFocus: et,
          onBlur: tt,
          onCompositionStart: Ye,
          onCompositionEnd: Ve,
          className: K(m?.textarea),
          style: Ie(Ie({}, T?.textarea), {}, { resize: R?.resize }),
          disabled: C,
          prefixCls: x,
          onResize: Me,
          ref: J,
          readOnly: N,
        }),
      ),
    );
  });
const pn = (e) => {
    const { componentCls: a, paddingLG: n } = e,
      t = `${a}-textarea`;
    return {
      [`textarea${a}`]: {
        maxWidth: "100%",
        height: "auto",
        minHeight: e.controlHeight,
        lineHeight: e.lineHeight,
        verticalAlign: "bottom",
        transition: `all ${e.motionDurationSlow}`,
        resize: "vertical",
        [`&${a}-mouse-active`]: { transition: `all ${e.motionDurationSlow}, height 0s, width 0s` },
      },
      [`${a}-textarea-affix-wrapper-resize-dirty`]: { width: "auto" },
      [t]: {
        position: "relative",
        "&-show-count": {
          [`${a}-data-count`]: {
            position: "absolute",
            bottom: e.calc(e.fontSize).mul(e.lineHeight).mul(-1).equal(),
            insetInlineEnd: 0,
            color: e.colorTextDescription,
            whiteSpace: "nowrap",
            pointerEvents: "none",
          },
        },
        [`
        &-allow-clear > ${a},
        &-affix-wrapper${t}-has-feedback ${a}
      `]: { paddingInlineEnd: n },
        [`&-affix-wrapper${a}-affix-wrapper`]: {
          padding: 0,
          [`> textarea${a}`]: {
            fontSize: "inherit",
            border: "none",
            outline: "none",
            background: "transparent",
            minHeight: e.calc(e.controlHeight).sub(e.calc(e.lineWidth).mul(2)).equal(),
            "&:focus": { boxShadow: "none !important" },
          },
          [`${a}-suffix`]: {
            margin: 0,
            "> *:not(:last-child)": { marginInline: 0 },
            [`${a}-clear-icon`]: {
              position: "absolute",
              insetInlineEnd: e.paddingInline,
              insetBlockStart: e.paddingXS,
            },
            [`${t}-suffix`]: {
              position: "absolute",
              top: 0,
              insetInlineEnd: e.paddingInline,
              bottom: 0,
              zIndex: 1,
              display: "inline-flex",
              alignItems: "center",
              margin: "auto",
              pointerEvents: "none",
            },
          },
        },
        [`&-affix-wrapper${a}-affix-wrapper-rtl`]: {
          [`${a}-suffix`]: { [`${a}-data-count`]: { direction: "ltr", insetInlineStart: 0 } },
        },
        [`&-affix-wrapper${a}-affix-wrapper-sm`]: {
          [`${a}-suffix`]: { [`${a}-clear-icon`]: { insetInlineEnd: e.paddingInlineSM } },
        },
      },
    };
  },
  mn = yt(
    ["Input", "TextArea"],
    (e) => {
      const a = xt(e, Zt(e));
      return pn(a);
    },
    Jt,
    { resetFont: !1 },
  );
var fn = function (e, a) {
  var n = {};
  for (var t in e) Object.prototype.hasOwnProperty.call(e, t) && a.indexOf(t) < 0 && (n[t] = e[t]);
  if (e != null && typeof Object.getOwnPropertySymbols == "function")
    for (var r = 0, t = Object.getOwnPropertySymbols(e); r < t.length; r++)
      a.indexOf(t[r]) < 0 && Object.prototype.propertyIsEnumerable.call(e, t[r]) && (n[t[r]] = e[t[r]]);
  return n;
};
const gn = s.forwardRef((e, a) => {
    var n;
    const {
        prefixCls: t,
        bordered: r = !0,
        size: o,
        disabled: c,
        status: l,
        allowClear: f,
        classNames: p,
        rootClassName: d,
        className: g,
        style: w,
        styles: v,
        variant: x,
        showCount: I,
        onMouseDown: y,
        onResize: E,
      } = e,
      R = fn(e, [
        "prefixCls",
        "bordered",
        "size",
        "disabled",
        "status",
        "allowClear",
        "classNames",
        "rootClassName",
        "className",
        "style",
        "styles",
        "variant",
        "showCount",
        "onMouseDown",
        "onResize",
      ]),
      {
        getPrefixCls: C,
        direction: j,
        allowClear: m,
        autoComplete: T,
        className: $,
        style: P,
        classNames: W,
        styles: N,
      } = Bt("textArea"),
      k = s.useContext(vt),
      V = c ?? k,
      { status: Z, hasFeedback: ae, feedbackIcon: U } = s.useContext(Ue),
      ne = ea(Z, l),
      M = s.useRef(null);
    s.useImperativeHandle(a, () => {
      var L;
      return {
        resizableTextArea: (L = M.current) === null || L === void 0 ? void 0 : L.resizableTextArea,
        focus: (D) => {
          var we, ge;
          $a(
            (ge = (we = M.current) === null || we === void 0 ? void 0 : we.resizableTextArea) === null || ge === void 0
              ? void 0
              : ge.textArea,
            D,
          );
        },
        blur: () => {
          var D;
          return (D = M.current) === null || D === void 0 ? void 0 : D.blur();
        },
      };
    });
    const _ = C("input", t),
      B = ha(_),
      [ue, ce, G] = Ia(_, d),
      [i] = mn(_, B),
      { compactSize: u, compactItemClassnames: b } = ta(_, j),
      S = Ct((L) => {
        var D;
        return (D = o ?? u) !== null && D !== void 0 ? D : L;
      }),
      [H, O] = La("textArea", x, r),
      J = Ea(f ?? m),
      [X, te] = s.useState(!1),
      [F, ee] = s.useState(!1),
      oe = (L) => {
        (te(!0), y?.(L));
        const D = () => {
          (te(!1), document.removeEventListener("mouseup", D));
        };
        document.addEventListener("mouseup", D);
      },
      de = (L) => {
        var D, we;
        if ((E?.(L), X && typeof getComputedStyle == "function")) {
          const ge =
            (we = (D = M.current) === null || D === void 0 ? void 0 : D.nativeElement) === null || we === void 0
              ? void 0
              : we.querySelector("textarea");
          ge && getComputedStyle(ge).resize === "both" && ee(!0);
        }
      };
    return ue(
      i(
        s.createElement(
          dn,
          Object.assign({ autoComplete: T }, R, {
            style: Object.assign(Object.assign({}, P), w),
            styles: Object.assign(Object.assign({}, N), v),
            disabled: V,
            allowClear: J,
            className: K(G, B, g, d, b, $, F && `${_}-textarea-affix-wrapper-resize-dirty`),
            classNames: Object.assign(Object.assign(Object.assign({}, p), W), {
              textarea: K(
                { [`${_}-sm`]: S === "small", [`${_}-lg`]: S === "large" },
                ce,
                p?.textarea,
                W.textarea,
                X && `${_}-mouse-active`,
              ),
              variant: K({ [`${_}-${H}`]: O }, ja(_, ne)),
              affixWrapper: K(
                `${_}-textarea-affix-wrapper`,
                {
                  [`${_}-affix-wrapper-rtl`]: j === "rtl",
                  [`${_}-affix-wrapper-sm`]: S === "small",
                  [`${_}-affix-wrapper-lg`]: S === "large",
                  [`${_}-textarea-show-count`]: I || ((n = e.count) === null || n === void 0 ? void 0 : n.show),
                },
                ce,
              ),
            }),
            prefixCls: _,
            suffix: ae && s.createElement("span", { className: `${_}-textarea-suffix` }, U),
            showCount: I,
            ref: M,
            onResize: de,
            onMouseDown: oe,
          }),
        ),
      ),
    );
  }),
  De = Ke;
De.Group = ka;
De.Search = an;
De.TextArea = gn;
De.Password = en;
De.OTP = Ga;
var hn = {
    icon: {
      tag: "svg",
      attrs: { viewBox: "64 64 896 896", focusable: "false" },
      children: [
        {
          tag: "path",
          attrs: {
            d: "M360 184h-8c4.4 0 8-3.6 8-8v8h304v-8c0 4.4 3.6 8 8 8h-8v72h72v-80c0-35.3-28.7-64-64-64H352c-35.3 0-64 28.7-64 64v80h72v-72zm504 72H160c-17.7 0-32 14.3-32 32v32c0 4.4 3.6 8 8 8h60.4l24.7 523c1.6 34.1 29.8 61 63.9 61h454c34.2 0 62.3-26.8 63.9-61l24.7-523H888c4.4 0 8-3.6 8-8v-32c0-17.7-14.3-32-32-32zM731.3 840H292.7l-24.2-512h487l-24.2 512z",
          },
        },
      ],
    },
    name: "delete",
    theme: "outlined",
  },
  vn = function (a, n) {
    return s.createElement(_e, Se({}, a, { ref: n, icon: hn }));
  },
  bn = s.forwardRef(vn);
const ut = function (e, a) {
  if (e && a) {
    var n = Array.isArray(a) ? a : a.split(","),
      t = e.name || "",
      r = e.type || "",
      o = r.replace(/\/.*$/, "");
    return n.some(function (c) {
      var l = c.trim();
      if (/^\*(\/\*)?$/.test(c)) return !0;
      if (l.charAt(0) === ".") {
        var f = t.toLowerCase(),
          p = l.toLowerCase(),
          d = [p];
        return (
          (p === ".jpg" || p === ".jpeg") && (d = [".jpg", ".jpeg"]),
          d.some(function (g) {
            return f.endsWith(g);
          })
        );
      }
      return /\/\*$/.test(l)
        ? o === l.replace(/\/.*$/, "")
        : r === l
          ? !0
          : /^\w+$/.test(l)
            ? (oa(!1, "Upload takes an invalidate 'accept' type '".concat(l, "'.Skip for check.")), !0)
            : !1;
    });
  }
  return !0;
};
function wn(e, a) {
  var n = "cannot ".concat(e.method, " ").concat(e.action, " ").concat(a.status, "'"),
    t = new Error(n);
  return ((t.status = a.status), (t.method = e.method), (t.url = e.action), t);
}
function Dt(e) {
  var a = e.responseText || e.response;
  if (!a) return a;
  try {
    return JSON.parse(a);
  } catch {
    return a;
  }
}
function yn(e) {
  var a = new XMLHttpRequest();
  e.onProgress &&
    a.upload &&
    (a.upload.onprogress = function (o) {
      (o.total > 0 && (o.percent = (o.loaded / o.total) * 100), e.onProgress(o));
    });
  var n = new FormData();
  (e.data &&
    Object.keys(e.data).forEach(function (r) {
      var o = e.data[r];
      if (Array.isArray(o)) {
        o.forEach(function (c) {
          n.append("".concat(r, "[]"), c);
        });
        return;
      }
      n.append(r, o);
    }),
    e.file instanceof Blob ? n.append(e.filename, e.file, e.file.name) : n.append(e.filename, e.file),
    (a.onerror = function (o) {
      e.onError(o);
    }),
    (a.onload = function () {
      return a.status < 200 || a.status >= 300 ? e.onError(wn(e, a), Dt(a)) : e.onSuccess(Dt(a), a);
    }),
    a.open(e.method, e.action, !0),
    e.withCredentials && "withCredentials" in a && (a.withCredentials = !0));
  var t = e.headers || {};
  return (
    t["X-Requested-With"] !== null && a.setRequestHeader("X-Requested-With", "XMLHttpRequest"),
    Object.keys(t).forEach(function (r) {
      t[r] !== null && a.setRequestHeader(r, t[r]);
    }),
    a.send(n),
    {
      abort: function () {
        a.abort();
      },
    }
  );
}
var xn = (function () {
    var e = je(
      me().mark(function a(n, t) {
        var r, o, c, l, f, p, d, g;
        return me().wrap(function (v) {
          for (;;)
            switch ((v.prev = v.next)) {
              case 0:
                ((p = function () {
                  return (
                    (p = je(
                      me().mark(function I(y) {
                        return me().wrap(function (R) {
                          for (;;)
                            switch ((R.prev = R.next)) {
                              case 0:
                                return R.abrupt(
                                  "return",
                                  new Promise(function (C) {
                                    y.file(function (j) {
                                      t(j)
                                        ? (y.fullPath &&
                                            !j.webkitRelativePath &&
                                            (Object.defineProperties(j, { webkitRelativePath: { writable: !0 } }),
                                            (j.webkitRelativePath = y.fullPath.replace(/^\//, "")),
                                            Object.defineProperties(j, { webkitRelativePath: { writable: !1 } })),
                                          C(j))
                                        : C(null);
                                    });
                                  }),
                                );
                              case 1:
                              case "end":
                                return R.stop();
                            }
                        }, I);
                      }),
                    )),
                    p.apply(this, arguments)
                  );
                }),
                  (f = function (I) {
                    return p.apply(this, arguments);
                  }),
                  (l = function () {
                    return (
                      (l = je(
                        me().mark(function I(y) {
                          var E, R, C, j, m;
                          return me().wrap(function ($) {
                            for (;;)
                              switch (($.prev = $.next)) {
                                case 0:
                                  ((E = y.createReader()), (R = []));
                                case 2:
                                  return (
                                    ($.next = 5),
                                    new Promise(function (P) {
                                      E.readEntries(P, function () {
                                        return P([]);
                                      });
                                    })
                                  );
                                case 5:
                                  if (((C = $.sent), (j = C.length), j)) {
                                    $.next = 9;
                                    break;
                                  }
                                  return $.abrupt("break", 12);
                                case 9:
                                  for (m = 0; m < j; m++) R.push(C[m]);
                                  $.next = 2;
                                  break;
                                case 12:
                                  return $.abrupt("return", R);
                                case 13:
                                case "end":
                                  return $.stop();
                              }
                          }, I);
                        }),
                      )),
                      l.apply(this, arguments)
                    );
                  }),
                  (c = function (I) {
                    return l.apply(this, arguments);
                  }),
                  (r = []),
                  (o = []),
                  n.forEach(function (x) {
                    return o.push(x.webkitGetAsEntry());
                  }),
                  (d = (function () {
                    var x = je(
                      me().mark(function I(y, E) {
                        var R, C;
                        return me().wrap(function (m) {
                          for (;;)
                            switch ((m.prev = m.next)) {
                              case 0:
                                if (y) {
                                  m.next = 2;
                                  break;
                                }
                                return m.abrupt("return");
                              case 2:
                                if (((y.path = E || ""), !y.isFile)) {
                                  m.next = 10;
                                  break;
                                }
                                return ((m.next = 6), f(y));
                              case 6:
                                ((R = m.sent), R && r.push(R), (m.next = 15));
                                break;
                              case 10:
                                if (!y.isDirectory) {
                                  m.next = 15;
                                  break;
                                }
                                return ((m.next = 13), c(y));
                              case 13:
                                ((C = m.sent), o.push.apply(o, xe(C)));
                              case 15:
                              case "end":
                                return m.stop();
                            }
                        }, I);
                      }),
                    );
                    return function (y, E) {
                      return x.apply(this, arguments);
                    };
                  })()),
                  (g = 0));
              case 9:
                if (!(g < o.length)) {
                  v.next = 15;
                  break;
                }
                return ((v.next = 12), d(o[g]));
              case 12:
                (g++, (v.next = 9));
                break;
              case 15:
                return v.abrupt("return", r);
              case 16:
              case "end":
                return v.stop();
            }
        }, a);
      }),
    );
    return function (n, t) {
      return e.apply(this, arguments);
    };
  })(),
  Cn = +new Date(),
  Sn = 0;
function dt() {
  return "rc-upload-".concat(Cn, "-").concat(++Sn);
}
var $n = [
    "component",
    "prefixCls",
    "className",
    "classNames",
    "disabled",
    "id",
    "name",
    "style",
    "styles",
    "multiple",
    "accept",
    "capture",
    "children",
    "directory",
    "openFileDialogOnClick",
    "onMouseEnter",
    "onMouseLeave",
    "hasControlInside",
  ],
  In = (function (e) {
    Ht(n, e);
    var a = Vt(n);
    function n() {
      var t;
      qt(this, n);
      for (var r = arguments.length, o = new Array(r), c = 0; c < r; c++) o[c] = arguments[c];
      return (
        (t = a.call.apply(a, [this].concat(o))),
        se(pe(t), "state", { uid: dt() }),
        se(pe(t), "reqs", {}),
        se(pe(t), "fileInput", void 0),
        se(pe(t), "_isMounted", void 0),
        se(pe(t), "onChange", function (l) {
          var f = t.props,
            p = f.accept,
            d = f.directory,
            g = l.target.files,
            w = xe(g).filter(function (v) {
              return !d || ut(v, p);
            });
          (t.uploadFiles(w), t.reset());
        }),
        se(pe(t), "onClick", function (l) {
          var f = t.fileInput;
          if (f) {
            var p = l.target,
              d = t.props.onClick;
            if (p && p.tagName === "BUTTON") {
              var g = f.parentNode;
              (g.focus(), p.blur());
            }
            (f.click(), d && d(l));
          }
        }),
        se(pe(t), "onKeyDown", function (l) {
          l.key === "Enter" && t.onClick(l);
        }),
        se(
          pe(t),
          "onDataTransferFiles",
          (function () {
            var l = je(
              me().mark(function f(p, d) {
                var g, w, v, x, I, y, E;
                return me().wrap(function (C) {
                  for (;;)
                    switch ((C.prev = C.next)) {
                      case 0:
                        if (
                          ((g = t.props),
                          (w = g.multiple),
                          (v = g.accept),
                          (x = g.directory),
                          (I = xe(p.items || [])),
                          (y = xe(p.files || [])),
                          (y.length > 0 ||
                            I.some(function (j) {
                              return j.kind === "file";
                            })) &&
                            d?.(),
                          !x)
                        ) {
                          C.next = 11;
                          break;
                        }
                        return (
                          (C.next = 7),
                          xn(Array.prototype.slice.call(I), function (j) {
                            return ut(j, t.props.accept);
                          })
                        );
                      case 7:
                        ((y = C.sent), t.uploadFiles(y), (C.next = 14));
                        break;
                      case 11:
                        ((E = xe(y).filter(function (j) {
                          return ut(j, v);
                        })),
                          w === !1 && (E = y.slice(0, 1)),
                          t.uploadFiles(E));
                      case 14:
                      case "end":
                        return C.stop();
                    }
                }, f);
              }),
            );
            return function (f, p) {
              return l.apply(this, arguments);
            };
          })(),
        ),
        se(
          pe(t),
          "onFilePaste",
          (function () {
            var l = je(
              me().mark(function f(p) {
                var d, g;
                return me().wrap(function (v) {
                  for (;;)
                    switch ((v.prev = v.next)) {
                      case 0:
                        if (((d = t.props.pastable), d)) {
                          v.next = 3;
                          break;
                        }
                        return v.abrupt("return");
                      case 3:
                        if (p.type !== "paste") {
                          v.next = 6;
                          break;
                        }
                        return (
                          (g = p.clipboardData),
                          v.abrupt(
                            "return",
                            t.onDataTransferFiles(g, function () {
                              p.preventDefault();
                            }),
                          )
                        );
                      case 6:
                      case "end":
                        return v.stop();
                    }
                }, f);
              }),
            );
            return function (f) {
              return l.apply(this, arguments);
            };
          })(),
        ),
        se(pe(t), "onFileDragOver", function (l) {
          l.preventDefault();
        }),
        se(
          pe(t),
          "onFileDrop",
          (function () {
            var l = je(
              me().mark(function f(p) {
                var d;
                return me().wrap(function (w) {
                  for (;;)
                    switch ((w.prev = w.next)) {
                      case 0:
                        if ((p.preventDefault(), p.type !== "drop")) {
                          w.next = 4;
                          break;
                        }
                        return ((d = p.dataTransfer), w.abrupt("return", t.onDataTransferFiles(d)));
                      case 4:
                      case "end":
                        return w.stop();
                    }
                }, f);
              }),
            );
            return function (f) {
              return l.apply(this, arguments);
            };
          })(),
        ),
        se(pe(t), "uploadFiles", function (l) {
          var f = xe(l),
            p = f.map(function (d) {
              return ((d.uid = dt()), t.processFile(d, f));
            });
          Promise.all(p).then(function (d) {
            var g = t.props.onBatchStart;
            (g?.(
              d.map(function (w) {
                var v = w.origin,
                  x = w.parsedFile;
                return { file: v, parsedFile: x };
              }),
            ),
              d
                .filter(function (w) {
                  return w.parsedFile !== null;
                })
                .forEach(function (w) {
                  t.post(w);
                }));
          });
        }),
        se(
          pe(t),
          "processFile",
          (function () {
            var l = je(
              me().mark(function f(p, d) {
                var g, w, v, x, I, y, E, R, C;
                return me().wrap(
                  function (m) {
                    for (;;)
                      switch ((m.prev = m.next)) {
                        case 0:
                          if (((g = t.props.beforeUpload), (w = p), !g)) {
                            m.next = 14;
                            break;
                          }
                          return ((m.prev = 3), (m.next = 6), g(p, d));
                        case 6:
                          ((w = m.sent), (m.next = 12));
                          break;
                        case 9:
                          ((m.prev = 9), (m.t0 = m.catch(3)), (w = !1));
                        case 12:
                          if (w !== !1) {
                            m.next = 14;
                            break;
                          }
                          return m.abrupt("return", { origin: p, parsedFile: null, action: null, data: null });
                        case 14:
                          if (((v = t.props.action), typeof v != "function")) {
                            m.next = 21;
                            break;
                          }
                          return ((m.next = 18), v(p));
                        case 18:
                          ((x = m.sent), (m.next = 22));
                          break;
                        case 21:
                          x = v;
                        case 22:
                          if (((I = t.props.data), typeof I != "function")) {
                            m.next = 29;
                            break;
                          }
                          return ((m.next = 26), I(p));
                        case 26:
                          ((y = m.sent), (m.next = 30));
                          break;
                        case 29:
                          y = I;
                        case 30:
                          return (
                            (E = (Ut(w) === "object" || typeof w == "string") && w ? w : p),
                            E instanceof File ? (R = E) : (R = new File([E], p.name, { type: p.type })),
                            (C = R),
                            (C.uid = p.uid),
                            m.abrupt("return", { origin: p, data: y, parsedFile: C, action: x })
                          );
                        case 35:
                        case "end":
                          return m.stop();
                      }
                  },
                  f,
                  null,
                  [[3, 9]],
                );
              }),
            );
            return function (f, p) {
              return l.apply(this, arguments);
            };
          })(),
        ),
        se(pe(t), "saveFileInput", function (l) {
          t.fileInput = l;
        }),
        t
      );
    }
    return (
      Wt(n, [
        {
          key: "componentDidMount",
          value: function () {
            this._isMounted = !0;
            var r = this.props.pastable;
            r && document.addEventListener("paste", this.onFilePaste);
          },
        },
        {
          key: "componentWillUnmount",
          value: function () {
            ((this._isMounted = !1), this.abort(), document.removeEventListener("paste", this.onFilePaste));
          },
        },
        {
          key: "componentDidUpdate",
          value: function (r) {
            var o = this.props.pastable;
            o && !r.pastable
              ? document.addEventListener("paste", this.onFilePaste)
              : !o && r.pastable && document.removeEventListener("paste", this.onFilePaste);
          },
        },
        {
          key: "post",
          value: function (r) {
            var o = this,
              c = r.data,
              l = r.origin,
              f = r.action,
              p = r.parsedFile;
            if (this._isMounted) {
              var d = this.props,
                g = d.onStart,
                w = d.customRequest,
                v = d.name,
                x = d.headers,
                I = d.withCredentials,
                y = d.method,
                E = l.uid,
                R = w || yn,
                C = {
                  action: f,
                  filename: v,
                  data: c,
                  file: p,
                  headers: x,
                  withCredentials: I,
                  method: y || "post",
                  onProgress: function (m) {
                    var T = o.props.onProgress;
                    T?.(m, p);
                  },
                  onSuccess: function (m, T) {
                    var $ = o.props.onSuccess;
                    ($?.(m, p, T), delete o.reqs[E]);
                  },
                  onError: function (m, T) {
                    var $ = o.props.onError;
                    ($?.(m, T, p), delete o.reqs[E]);
                  },
                };
              (g(l), (this.reqs[E] = R(C)));
            }
          },
        },
        {
          key: "reset",
          value: function () {
            this.setState({ uid: dt() });
          },
        },
        {
          key: "abort",
          value: function (r) {
            var o = this.reqs;
            if (r) {
              var c = r.uid ? r.uid : r;
              (o[c] && o[c].abort && o[c].abort(), delete o[c]);
            } else
              Object.keys(o).forEach(function (l) {
                (o[l] && o[l].abort && o[l].abort(), delete o[l]);
              });
          },
        },
        {
          key: "render",
          value: function () {
            var r = this.props,
              o = r.component,
              c = r.prefixCls,
              l = r.className,
              f = r.classNames,
              p = f === void 0 ? {} : f,
              d = r.disabled,
              g = r.id,
              w = r.name,
              v = r.style,
              x = r.styles,
              I = x === void 0 ? {} : x,
              y = r.multiple,
              E = r.accept,
              R = r.capture,
              C = r.children,
              j = r.directory,
              m = r.openFileDialogOnClick,
              T = r.onMouseEnter,
              $ = r.onMouseLeave,
              P = r.hasControlInside,
              W = bt(r, $n),
              N = K(se(se(se({}, c, !0), "".concat(c, "-disabled"), d), l, l)),
              k = j ? { directory: "directory", webkitdirectory: "webkitdirectory" } : {},
              V = d
                ? {}
                : {
                    onClick: m ? this.onClick : function () {},
                    onKeyDown: m ? this.onKeyDown : function () {},
                    onMouseEnter: T,
                    onMouseLeave: $,
                    onDrop: this.onFileDrop,
                    onDragOver: this.onFileDragOver,
                    tabIndex: P ? void 0 : "0",
                  };
            return he.createElement(
              o,
              Se({}, V, { className: N, role: P ? void 0 : "button", style: v }),
              he.createElement(
                "input",
                Se(
                  {},
                  Kt(W, { aria: !0, data: !0 }),
                  {
                    id: g,
                    name: w,
                    disabled: d,
                    type: "file",
                    ref: this.saveFileInput,
                    onClick: function (ae) {
                      return ae.stopPropagation();
                    },
                    key: this.state.uid,
                    style: Ie({ display: "none" }, I.input),
                    className: p.input,
                    accept: E,
                  },
                  k,
                  { multiple: y, onChange: this.onChange },
                  R != null ? { capture: R } : {},
                ),
              ),
              C,
            );
          },
        },
      ]),
      n
    );
  })(s.Component);
function pt() {}
var ht = (function (e) {
  Ht(n, e);
  var a = Vt(n);
  function n() {
    var t;
    qt(this, n);
    for (var r = arguments.length, o = new Array(r), c = 0; c < r; c++) o[c] = arguments[c];
    return (
      (t = a.call.apply(a, [this].concat(o))),
      se(pe(t), "uploader", void 0),
      se(pe(t), "saveUploader", function (l) {
        t.uploader = l;
      }),
      t
    );
  }
  return (
    Wt(n, [
      {
        key: "abort",
        value: function (r) {
          this.uploader.abort(r);
        },
      },
      {
        key: "render",
        value: function () {
          return he.createElement(In, Se({}, this.props, { ref: this.saveUploader }));
        },
      },
    ]),
    n
  );
})(s.Component);
se(ht, "defaultProps", {
  component: "span",
  prefixCls: "rc-upload",
  data: {},
  headers: {},
  name: "file",
  multipart: !1,
  onStart: pt,
  onError: pt,
  onSuccess: pt,
  multiple: !1,
  beforeUpload: null,
  customRequest: null,
  withCredentials: !1,
  openFileDialogOnClick: !0,
  hasControlInside: !1,
});
const En = (e) => {
    const { componentCls: a, iconCls: n } = e;
    return {
      [`${a}-wrapper`]: {
        [`${a}-drag`]: {
          position: "relative",
          width: "100%",
          height: "100%",
          textAlign: "center",
          background: e.colorFillAlter,
          border: `${be(e.lineWidth)} dashed ${e.colorBorder}`,
          borderRadius: e.borderRadiusLG,
          cursor: "pointer",
          transition: `border-color ${e.motionDurationSlow}`,
          [a]: { padding: e.padding },
          [`${a}-btn`]: {
            display: "table",
            width: "100%",
            height: "100%",
            outline: "none",
            borderRadius: e.borderRadiusLG,
            "&:focus-visible": { outline: `${be(e.lineWidthFocus)} solid ${e.colorPrimaryBorder}` },
          },
          [`${a}-drag-container`]: { display: "table-cell", verticalAlign: "middle" },
          [`
          &:not(${a}-disabled):hover,
          &-hover:not(${a}-disabled)
        `]: { borderColor: e.colorPrimaryHover },
          [`p${a}-drag-icon`]: {
            marginBottom: e.margin,
            [n]: { color: e.colorPrimary, fontSize: e.uploadThumbnailSize },
          },
          [`p${a}-text`]: { margin: `0 0 ${be(e.marginXXS)}`, color: e.colorTextHeading, fontSize: e.fontSizeLG },
          [`p${a}-hint`]: { color: e.colorTextDescription, fontSize: e.fontSize },
          [`&${a}-disabled`]: {
            [`p${a}-drag-icon ${n},
            p${a}-text,
            p${a}-hint
          `]: { color: e.colorTextDisabled },
          },
        },
      },
    };
  },
  Rn = (e) => {
    const { componentCls: a, iconCls: n, fontSize: t, lineHeight: r, calc: o } = e,
      c = `${a}-list-item`,
      l = `${c}-actions`,
      f = `${c}-action`;
    return {
      [`${a}-wrapper`]: {
        [`${a}-list`]: Object.assign(Object.assign({}, Gt()), {
          lineHeight: e.lineHeight,
          [c]: {
            position: "relative",
            height: o(e.lineHeight).mul(t).equal(),
            marginTop: e.marginXS,
            fontSize: t,
            display: "flex",
            alignItems: "center",
            transition: `background-color ${e.motionDurationSlow}`,
            borderRadius: e.borderRadiusSM,
            "&:hover": { backgroundColor: e.controlItemBgHover },
            [`${c}-name`]: Object.assign(Object.assign({}, Xt), {
              padding: `0 ${be(e.paddingXS)}`,
              lineHeight: r,
              flex: "auto",
              transition: `all ${e.motionDurationSlow}`,
            }),
            [l]: {
              whiteSpace: "nowrap",
              [f]: { opacity: 0 },
              [n]: { color: e.actionsColor, transition: `all ${e.motionDurationSlow}` },
              [`
              ${f}:focus-visible,
              &.picture ${f}
            `]: { opacity: 1 },
            },
            [`${a}-icon ${n}`]: { color: e.colorIcon, fontSize: t },
            [`${c}-progress`]: {
              position: "absolute",
              bottom: e.calc(e.uploadProgressOffset).mul(-1).equal(),
              width: "100%",
              paddingInlineStart: o(t).add(e.paddingXS).equal(),
              fontSize: t,
              lineHeight: 0,
              pointerEvents: "none",
              "> div": { margin: 0 },
            },
          },
          [`${c}:hover ${f}`]: { opacity: 1 },
          [`${c}-error`]: {
            color: e.colorError,
            [`${c}-name, ${a}-icon ${n}`]: { color: e.colorError },
            [l]: { [`${n}, ${n}:hover`]: { color: e.colorError }, [f]: { opacity: 1 } },
          },
          [`${a}-list-item-container`]: {
            transition: `opacity ${e.motionDurationSlow}, height ${e.motionDurationSlow}`,
            "&::before": { display: "table", width: 0, height: 0, content: '""' },
          },
        }),
      },
    };
  },
  jn = (e) => {
    const { componentCls: a } = e,
      n = new jt("uploadAnimateInlineIn", {
        from: { width: 0, height: 0, padding: 0, opacity: 0, margin: e.calc(e.marginXS).div(-2).equal() },
      }),
      t = new jt("uploadAnimateInlineOut", {
        to: { width: 0, height: 0, padding: 0, opacity: 0, margin: e.calc(e.marginXS).div(-2).equal() },
      }),
      r = `${a}-animate-inline`;
    return [
      {
        [`${a}-wrapper`]: {
          [`${r}-appear, ${r}-enter, ${r}-leave`]: {
            animationDuration: e.motionDurationSlow,
            animationTimingFunction: e.motionEaseInOutCirc,
            animationFillMode: "forwards",
          },
          [`${r}-appear, ${r}-enter`]: { animationName: n },
          [`${r}-leave`]: { animationName: t },
        },
      },
      { [`${a}-wrapper`]: pa(e) },
      n,
      t,
    ];
  },
  Nn = (e) => {
    const { componentCls: a, iconCls: n, uploadThumbnailSize: t, uploadProgressOffset: r, calc: o } = e,
      c = `${a}-list`,
      l = `${c}-item`;
    return {
      [`${a}-wrapper`]: {
        [`
        ${c}${c}-picture,
        ${c}${c}-picture-card,
        ${c}${c}-picture-circle
      `]: {
          [l]: {
            position: "relative",
            height: o(t).add(o(e.lineWidth).mul(2)).add(o(e.paddingXS).mul(2)).equal(),
            padding: e.paddingXS,
            border: `${be(e.lineWidth)} ${e.lineType} ${e.colorBorder}`,
            borderRadius: e.borderRadiusLG,
            "&:hover": { background: "transparent" },
            [`${l}-thumbnail`]: Object.assign(Object.assign({}, Xt), {
              width: t,
              height: t,
              lineHeight: be(o(t).add(e.paddingSM).equal()),
              textAlign: "center",
              flex: "none",
              [n]: { fontSize: e.fontSizeHeading2, color: e.colorPrimary },
              img: { display: "block", width: "100%", height: "100%", overflow: "hidden" },
            }),
            [`${l}-progress`]: {
              bottom: r,
              width: `calc(100% - ${be(o(e.paddingSM).mul(2).equal())})`,
              marginTop: 0,
              paddingInlineStart: o(t).add(e.paddingXS).equal(),
            },
          },
          [`${l}-error`]: {
            borderColor: e.colorError,
            [`${l}-thumbnail ${n}`]: {
              [`svg path[fill='${It[0]}']`]: { fill: e.colorErrorBg },
              [`svg path[fill='${It.primary}']`]: { fill: e.colorError },
            },
          },
          [`${l}-uploading`]: { borderStyle: "dashed", [`${l}-name`]: { marginBottom: r } },
        },
        [`${c}${c}-picture-circle ${l}`]: { [`&, &::before, ${l}-thumbnail`]: { borderRadius: "50%" } },
      },
    };
  },
  On = (e) => {
    const { componentCls: a, iconCls: n, fontSizeLG: t, colorTextLightSolid: r, calc: o } = e,
      c = `${a}-list`,
      l = `${c}-item`,
      f = e.uploadPicCardSize;
    return {
      [`
      ${a}-wrapper${a}-picture-card-wrapper,
      ${a}-wrapper${a}-picture-circle-wrapper
    `]: Object.assign(Object.assign({}, Gt()), {
        display: "block",
        [`${a}${a}-select`]: {
          width: f,
          height: f,
          textAlign: "center",
          verticalAlign: "top",
          backgroundColor: e.colorFillAlter,
          border: `${be(e.lineWidth)} dashed ${e.colorBorder}`,
          borderRadius: e.borderRadiusLG,
          cursor: "pointer",
          transition: `border-color ${e.motionDurationSlow}`,
          [`> ${a}`]: {
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            height: "100%",
            textAlign: "center",
          },
          [`&:not(${a}-disabled):hover`]: { borderColor: e.colorPrimary },
        },
        [`${c}${c}-picture-card, ${c}${c}-picture-circle`]: {
          display: "flex",
          flexWrap: "wrap",
          "@supports not (gap: 1px)": { "& > *": { marginBlockEnd: e.marginXS, marginInlineEnd: e.marginXS } },
          "@supports (gap: 1px)": { gap: e.marginXS },
          [`${c}-item-container`]: { display: "inline-block", width: f, height: f, verticalAlign: "top" },
          "&::after": { display: "none" },
          "&::before": { display: "none" },
          [l]: {
            height: "100%",
            margin: 0,
            "&::before": {
              position: "absolute",
              zIndex: 1,
              width: `calc(100% - ${be(o(e.paddingXS).mul(2).equal())})`,
              height: `calc(100% - ${be(o(e.paddingXS).mul(2).equal())})`,
              backgroundColor: e.colorBgMask,
              opacity: 0,
              transition: `all ${e.motionDurationSlow}`,
              content: '" "',
            },
          },
          [`${l}:hover`]: { [`&::before, ${l}-actions`]: { opacity: 1 } },
          [`${l}-actions`]: {
            position: "absolute",
            insetInlineStart: 0,
            zIndex: 10,
            width: "100%",
            whiteSpace: "nowrap",
            textAlign: "center",
            opacity: 0,
            transition: `all ${e.motionDurationSlow}`,
            [`
            ${n}-eye,
            ${n}-download,
            ${n}-delete
          `]: {
              zIndex: 10,
              width: t,
              margin: `0 ${be(e.marginXXS)}`,
              fontSize: t,
              cursor: "pointer",
              transition: `all ${e.motionDurationSlow}`,
              color: r,
              "&:hover": { color: r },
              svg: { verticalAlign: "baseline" },
            },
          },
          [`${l}-thumbnail, ${l}-thumbnail img`]: {
            position: "static",
            display: "block",
            width: "100%",
            height: "100%",
            objectFit: "contain",
          },
          [`${l}-name`]: { display: "none", textAlign: "center" },
          [`${l}-file + ${l}-name`]: {
            position: "absolute",
            bottom: e.margin,
            display: "block",
            width: `calc(100% - ${be(o(e.paddingXS).mul(2).equal())})`,
          },
          [`${l}-uploading`]: {
            [`&${l}`]: { backgroundColor: e.colorFillAlter },
            [`&::before, ${n}-eye, ${n}-download, ${n}-delete`]: { display: "none" },
          },
          [`${l}-progress`]: {
            bottom: e.marginXL,
            width: `calc(100% - ${be(o(e.paddingXS).mul(2).equal())})`,
            paddingInlineStart: 0,
          },
        },
      }),
      [`${a}-wrapper${a}-picture-circle-wrapper`]: { [`${a}${a}-select`]: { borderRadius: "50%" } },
    };
  },
  Fn = (e) => {
    const { componentCls: a } = e;
    return { [`${a}-rtl`]: { direction: "rtl" } };
  },
  Ln = (e) => {
    const { componentCls: a, colorTextDisabled: n } = e;
    return {
      [`${a}-wrapper`]: Object.assign(Object.assign({}, sa(e)), {
        [a]: { outline: 0, "input[type='file']": { cursor: "pointer" } },
        [`${a}-select`]: { display: "inline-block" },
        [`${a}-hidden`]: { display: "none" },
        [`${a}-disabled`]: { color: n, cursor: "not-allowed" },
      }),
    };
  },
  zn = (e) => ({ actionsColor: e.colorIcon }),
  Pn = yt(
    "Upload",
    (e) => {
      const { fontSizeHeading3: a, fontHeight: n, lineWidth: t, controlHeightLG: r, calc: o } = e,
        c = xt(e, {
          uploadThumbnailSize: o(a).mul(2).equal(),
          uploadProgressOffset: o(o(n).div(2)).add(t).equal(),
          uploadPicCardSize: o(r).mul(2.55).equal(),
        });
      return [Ln(c), En(c), Nn(c), On(c), Rn(c), jn(c), Fn(c), za(c)];
    },
    zn,
  );
var _n = {
    icon: function (a, n) {
      return {
        tag: "svg",
        attrs: { viewBox: "64 64 896 896", focusable: "false" },
        children: [
          { tag: "path", attrs: { d: "M534 352V136H232v752h560V394H576a42 42 0 01-42-42z", fill: n } },
          {
            tag: "path",
            attrs: {
              d: "M854.6 288.6L639.4 73.4c-6-6-14.1-9.4-22.6-9.4H192c-17.7 0-32 14.3-32 32v832c0 17.7 14.3 32 32 32h640c17.7 0 32-14.3 32-32V311.3c0-8.5-3.4-16.7-9.4-22.7zM602 137.8L790.2 326H602V137.8zM792 888H232V136h302v216a42 42 0 0042 42h216v494z",
              fill: a,
            },
          },
        ],
      };
    },
    name: "file",
    theme: "twotone",
  },
  Dn = function (a, n) {
    return s.createElement(_e, Se({}, a, { ref: n, icon: _n }));
  },
  Tn = s.forwardRef(Dn),
  Mn = {
    icon: {
      tag: "svg",
      attrs: { viewBox: "64 64 896 896", focusable: "false" },
      children: [
        {
          tag: "path",
          attrs: {
            d: "M779.3 196.6c-94.2-94.2-247.6-94.2-341.7 0l-261 260.8c-1.7 1.7-2.6 4-2.6 6.4s.9 4.7 2.6 6.4l36.9 36.9a9 9 0 0012.7 0l261-260.8c32.4-32.4 75.5-50.2 121.3-50.2s88.9 17.8 121.2 50.2c32.4 32.4 50.2 75.5 50.2 121.2 0 45.8-17.8 88.8-50.2 121.2l-266 265.9-43.1 43.1c-40.3 40.3-105.8 40.3-146.1 0-19.5-19.5-30.2-45.4-30.2-73s10.7-53.5 30.2-73l263.9-263.8c6.7-6.6 15.5-10.3 24.9-10.3h.1c9.4 0 18.1 3.7 24.7 10.3 6.7 6.7 10.3 15.5 10.3 24.9 0 9.3-3.7 18.1-10.3 24.7L372.4 653c-1.7 1.7-2.6 4-2.6 6.4s.9 4.7 2.6 6.4l36.9 36.9a9 9 0 0012.7 0l215.6-215.6c19.9-19.9 30.8-46.3 30.8-74.4s-11-54.6-30.8-74.4c-41.1-41.1-107.9-41-149 0L463 364 224.8 602.1A172.22 172.22 0 00174 724.8c0 46.3 18.1 89.8 50.8 122.5 33.9 33.8 78.3 50.7 122.7 50.7 44.4 0 88.8-16.9 122.6-50.7l309.2-309C824.8 492.7 850 432 850 367.5c.1-64.6-25.1-125.3-70.7-170.9z",
          },
        },
      ],
    },
    name: "paper-clip",
    theme: "outlined",
  },
  An = function (a, n) {
    return s.createElement(_e, Se({}, a, { ref: n, icon: Mn }));
  },
  kn = s.forwardRef(An),
  Un = {
    icon: function (a, n) {
      return {
        tag: "svg",
        attrs: { viewBox: "64 64 896 896", focusable: "false" },
        children: [
          {
            tag: "path",
            attrs: {
              d: "M928 160H96c-17.7 0-32 14.3-32 32v640c0 17.7 14.3 32 32 32h832c17.7 0 32-14.3 32-32V192c0-17.7-14.3-32-32-32zm-40 632H136v-39.9l138.5-164.3 150.1 178L658.1 489 888 761.6V792zm0-129.8L664.2 396.8c-3.2-3.8-9-3.8-12.2 0L424.6 666.4l-144-170.7c-3.2-3.8-9-3.8-12.2 0L136 652.7V232h752v430.2z",
              fill: a,
            },
          },
          { tag: "path", attrs: { d: "M424.6 765.8l-150.1-178L136 752.1V792h752v-30.4L658.1 489z", fill: n } },
          {
            tag: "path",
            attrs: {
              d: "M136 652.7l132.4-157c3.2-3.8 9-3.8 12.2 0l144 170.7L652 396.8c3.2-3.8 9-3.8 12.2 0L888 662.2V232H136v420.7zM304 280a88 88 0 110 176 88 88 0 010-176z",
              fill: n,
            },
          },
          { tag: "path", attrs: { d: "M276 368a28 28 0 1056 0 28 28 0 10-56 0z", fill: n } },
          {
            tag: "path",
            attrs: {
              d: "M304 456a88 88 0 100-176 88 88 0 000 176zm0-116c15.5 0 28 12.5 28 28s-12.5 28-28 28-28-12.5-28-28 12.5-28 28-28z",
              fill: a,
            },
          },
        ],
      };
    },
    name: "picture",
    theme: "twotone",
  },
  Bn = function (a, n) {
    return s.createElement(_e, Se({}, a, { ref: n, icon: Un }));
  },
  Hn = s.forwardRef(Bn);
function Ge(e) {
  return Object.assign(Object.assign({}, e), {
    lastModified: e.lastModified,
    lastModifiedDate: e.lastModifiedDate,
    name: e.name,
    size: e.size,
    type: e.type,
    uid: e.uid,
    percent: 0,
    originFileObj: e,
  });
}
function Xe(e, a) {
  const n = xe(a),
    t = n.findIndex(({ uid: r }) => r === e.uid);
  return (t === -1 ? n.push(e) : (n[t] = e), n);
}
function mt(e, a) {
  const n = e.uid !== void 0 ? "uid" : "name";
  return a.filter((t) => t[n] === e[n])[0];
}
function Vn(e, a) {
  const n = e.uid !== void 0 ? "uid" : "name",
    t = a.filter((r) => r[n] !== e[n]);
  return t.length === a.length ? null : t;
}
const qn = (e = "") => {
    const a = e.split("/"),
      t = a[a.length - 1].split(/#|\?/)[0];
    return (/\.[^./\\]*$/.exec(t) || [""])[0];
  },
  na = (e) => e.indexOf("image/") === 0,
  Wn = (e) => {
    if (e.type && !e.thumbUrl) return na(e.type);
    const a = e.thumbUrl || e.url || "",
      n = qn(a);
    return /^data:image\//.test(a) || /(webp|svg|png|gif|jpg|jpeg|jfif|bmp|dpg|ico|heic|heif)$/i.test(n)
      ? !0
      : !(/^data:/.test(a) || n);
  },
  Ee = 200;
function Gn(e) {
  return new Promise((a) => {
    if (!e.type || !na(e.type)) {
      a("");
      return;
    }
    const n = document.createElement("canvas");
    ((n.width = Ee),
      (n.height = Ee),
      (n.style.cssText = `position: fixed; left: 0; top: 0; width: ${Ee}px; height: ${Ee}px; z-index: 9999; display: none;`),
      document.body.appendChild(n));
    const t = n.getContext("2d"),
      r = new Image();
    if (
      ((r.onload = () => {
        const { width: o, height: c } = r;
        let l = Ee,
          f = Ee,
          p = 0,
          d = 0;
        (o > c ? ((f = c * (Ee / o)), (d = -(f - l) / 2)) : ((l = o * (Ee / c)), (p = -(l - f) / 2)),
          t.drawImage(r, p, d, l, f));
        const g = n.toDataURL();
        (document.body.removeChild(n), window.URL.revokeObjectURL(r.src), a(g));
      }),
      (r.crossOrigin = "anonymous"),
      e.type.startsWith("image/svg+xml"))
    ) {
      const o = new FileReader();
      ((o.onload = () => {
        o.result && typeof o.result == "string" && (r.src = o.result);
      }),
        o.readAsDataURL(e));
    } else if (e.type.startsWith("image/gif")) {
      const o = new FileReader();
      ((o.onload = () => {
        o.result && a(o.result);
      }),
        o.readAsDataURL(e));
    } else r.src = window.URL.createObjectURL(e);
  });
}
var Xn = {
    icon: {
      tag: "svg",
      attrs: { viewBox: "64 64 896 896", focusable: "false" },
      children: [
        {
          tag: "path",
          attrs: {
            d: "M505.7 661a8 8 0 0012.6 0l112-141.7c4.1-5.2.4-12.9-6.3-12.9h-74.1V168c0-4.4-3.6-8-8-8h-60c-4.4 0-8 3.6-8 8v338.3H400c-6.7 0-10.4 7.7-6.3 12.9l112 141.8zM878 626h-60c-4.4 0-8 3.6-8 8v154H214V634c0-4.4-3.6-8-8-8h-60c-4.4 0-8 3.6-8 8v198c0 17.7 14.3 32 32 32h684c17.7 0 32-14.3 32-32V634c0-4.4-3.6-8-8-8z",
          },
        },
      ],
    },
    name: "download",
    theme: "outlined",
  },
  Qn = function (a, n) {
    return s.createElement(_e, Se({}, a, { ref: n, icon: Xn }));
  },
  Kn = s.forwardRef(Qn);
const Yn = s.forwardRef(
    (
      {
        prefixCls: e,
        className: a,
        style: n,
        locale: t,
        listType: r,
        file: o,
        items: c,
        progress: l,
        iconRender: f,
        actionIconRender: p,
        itemRender: d,
        isImgUrl: g,
        showPreviewIcon: w,
        showRemoveIcon: v,
        showDownloadIcon: x,
        previewIcon: I,
        removeIcon: y,
        downloadIcon: E,
        extra: R,
        onPreview: C,
        onDownload: j,
        onClose: m,
      },
      T,
    ) => {
      var $, P;
      const { status: W } = o,
        [N, k] = s.useState(W);
      s.useEffect(() => {
        W !== "removed" && k(W);
      }, [W]);
      const [V, Z] = s.useState(!1);
      s.useEffect(() => {
        const F = setTimeout(() => {
          Z(!0);
        }, 300);
        return () => {
          clearTimeout(F);
        };
      }, []);
      const ae = f(o);
      let U = s.createElement("div", { className: `${e}-icon` }, ae);
      if (r === "picture" || r === "picture-card" || r === "picture-circle")
        if (N === "uploading" || (!o.thumbUrl && !o.url)) {
          const F = K(`${e}-list-item-thumbnail`, { [`${e}-list-item-file`]: N !== "uploading" });
          U = s.createElement("div", { className: F }, ae);
        } else {
          const F = g?.(o)
              ? s.createElement("img", {
                  src: o.thumbUrl || o.url,
                  alt: o.name,
                  className: `${e}-list-item-image`,
                  crossOrigin: o.crossOrigin,
                })
              : ae,
            ee = K(`${e}-list-item-thumbnail`, { [`${e}-list-item-file`]: g && !g(o) });
          U = s.createElement(
            "a",
            {
              className: ee,
              onClick: (oe) => C(o, oe),
              href: o.url || o.thumbUrl,
              target: "_blank",
              rel: "noopener noreferrer",
            },
            F,
          );
        }
      const ne = K(`${e}-list-item`, `${e}-list-item-${N}`),
        M = typeof o.linkProps == "string" ? JSON.parse(o.linkProps) : o.linkProps,
        _ = (typeof v == "function" ? v(o) : v)
          ? p((typeof y == "function" ? y(o) : y) || s.createElement(bn, null), () => m(o), e, t.removeFile, !0)
          : null,
        B =
          (typeof x == "function" ? x(o) : x) && N === "done"
            ? p((typeof E == "function" ? E(o) : E) || s.createElement(Kn, null), () => j(o), e, t.downloadFile)
            : null,
        ue =
          r !== "picture-card" &&
          r !== "picture-circle" &&
          s.createElement(
            "span",
            { key: "download-delete", className: K(`${e}-list-item-actions`, { picture: r === "picture" }) },
            B,
            _,
          ),
        ce = typeof R == "function" ? R(o) : R,
        G = ce && s.createElement("span", { className: `${e}-list-item-extra` }, ce),
        i = K(`${e}-list-item-name`),
        u = o.url
          ? s.createElement(
              "a",
              Object.assign(
                { key: "view", target: "_blank", rel: "noopener noreferrer", className: i, title: o.name },
                M,
                { href: o.url, onClick: (F) => C(o, F) },
              ),
              o.name,
              G,
            )
          : s.createElement("span", { key: "view", className: i, onClick: (F) => C(o, F), title: o.name }, o.name, G),
        b =
          (typeof w == "function" ? w(o) : w) && (o.url || o.thumbUrl)
            ? s.createElement(
                "a",
                {
                  href: o.url || o.thumbUrl,
                  target: "_blank",
                  rel: "noopener noreferrer",
                  onClick: (F) => C(o, F),
                  title: t.previewFile,
                },
                typeof I == "function" ? I(o) : I || s.createElement(aa, null),
              )
            : null,
        S =
          (r === "picture-card" || r === "picture-circle") &&
          N !== "uploading" &&
          s.createElement("span", { className: `${e}-list-item-actions` }, b, N === "done" && B, _),
        { getPrefixCls: H } = s.useContext(Ne),
        O = H(),
        J = s.createElement(
          "div",
          { className: ne },
          U,
          u,
          ue,
          S,
          V &&
            s.createElement(
              Qt,
              { motionName: `${O}-fade`, visible: N === "uploading", motionDeadline: 2e3 },
              ({ className: F }) => {
                const ee =
                  "percent" in o
                    ? s.createElement(
                        Ma,
                        Object.assign(
                          {
                            type: "line",
                            percent: o.percent,
                            "aria-label": o["aria-label"],
                            "aria-labelledby": o["aria-labelledby"],
                          },
                          l,
                        ),
                      )
                    : null;
                return s.createElement("div", { className: K(`${e}-list-item-progress`, F) }, ee);
              },
            ),
        ),
        X =
          o.response && typeof o.response == "string"
            ? o.response
            : (($ = o.error) === null || $ === void 0 ? void 0 : $.statusText) ||
              ((P = o.error) === null || P === void 0 ? void 0 : P.message) ||
              t.uploadError,
        te = N === "error" ? s.createElement(Na, { title: X, getPopupContainer: (F) => F.parentNode }, J) : J;
      return s.createElement(
        "div",
        { className: K(`${e}-list-item-container`, a), style: n, ref: T },
        d ? d(te, o, c, { download: j.bind(null, o), preview: C.bind(null, o), remove: m.bind(null, o) }) : te,
      );
    },
  ),
  Zn = (e, a) => {
    const {
        listType: n = "text",
        previewFile: t = Gn,
        onPreview: r,
        onDownload: o,
        onRemove: c,
        locale: l,
        iconRender: f,
        isImageUrl: p = Wn,
        prefixCls: d,
        items: g = [],
        showPreviewIcon: w = !0,
        showRemoveIcon: v = !0,
        showDownloadIcon: x = !1,
        removeIcon: I,
        previewIcon: y,
        downloadIcon: E,
        extra: R,
        progress: C = { size: [-1, 2], showInfo: !1 },
        appendAction: j,
        appendActionVisible: m = !0,
        itemRender: T,
        disabled: $,
      } = e,
      P = Pa(),
      [W, N] = s.useState(!1),
      k = ["picture-card", "picture-circle"].includes(n);
    (s.useEffect(() => {
      n.startsWith("picture") &&
        (g || []).forEach((i) => {
          !(i.originFileObj instanceof File || i.originFileObj instanceof Blob) ||
            i.thumbUrl !== void 0 ||
            ((i.thumbUrl = ""),
            t?.(i.originFileObj).then((u) => {
              ((i.thumbUrl = u || ""), P());
            }));
        });
    }, [n, g, t]),
      s.useEffect(() => {
        N(!0);
      }, []));
    const V = (i, u) => {
        if (r) return (u?.preventDefault(), r(i));
      },
      Z = (i) => {
        typeof o == "function" ? o(i) : i.url && window.open(i.url);
      },
      ae = (i) => {
        c?.(i);
      },
      U = (i) => {
        if (f) return f(i, n);
        const u = i.status === "uploading";
        if (n.startsWith("picture")) {
          const b = n === "picture" ? s.createElement(Nt, null) : l.uploading,
            S = p?.(i) ? s.createElement(Hn, null) : s.createElement(Tn, null);
          return u ? b : S;
        }
        return u ? s.createElement(Nt, null) : s.createElement(kn, null);
      },
      ne = (i, u, b, S, H) => {
        const O = {
          type: "text",
          size: "small",
          title: S,
          onClick: (J) => {
            var X, te;
            (u(), s.isValidElement(i) && ((te = (X = i.props).onClick) === null || te === void 0 || te.call(X, J)));
          },
          className: `${b}-list-item-action`,
          disabled: H ? $ : !1,
        };
        return s.isValidElement(i)
          ? s.createElement(
              gt,
              Object.assign({}, O, { icon: Qe(i, Object.assign(Object.assign({}, i.props), { onClick: () => {} })) }),
            )
          : s.createElement(gt, Object.assign({}, O), s.createElement("span", null, i));
      };
    s.useImperativeHandle(a, () => ({ handlePreview: V, handleDownload: Z }));
    const { getPrefixCls: M } = s.useContext(Ne),
      _ = M("upload", d),
      B = M(),
      ue = K(`${_}-list`, `${_}-list-${n}`),
      ce = s.useMemo(() => Yt(va(B), ["onAppearEnd", "onEnterEnd", "onLeaveEnd"]), [B]),
      G = Object.assign(Object.assign({}, k ? {} : ce), {
        motionDeadline: 2e3,
        motionName: `${_}-${k ? "animate-inline" : "animate"}`,
        keys: xe(g.map((i) => ({ key: i.uid, file: i }))),
        motionAppear: W,
      });
    return s.createElement(
      "div",
      { className: ue },
      s.createElement(ia, Object.assign({}, G, { component: !1 }), ({ key: i, file: u, className: b, style: S }) =>
        s.createElement(Yn, {
          key: i,
          locale: l,
          prefixCls: _,
          className: b,
          style: S,
          file: u,
          items: g,
          progress: C,
          listType: n,
          isImgUrl: p,
          showPreviewIcon: w,
          showRemoveIcon: v,
          showDownloadIcon: x,
          removeIcon: I,
          previewIcon: y,
          downloadIcon: E,
          extra: R,
          iconRender: U,
          actionIconRender: ne,
          itemRender: T,
          onPreview: V,
          onDownload: Z,
          onClose: ae,
        }),
      ),
      j &&
        s.createElement(Qt, Object.assign({}, G, { visible: m, forceRender: !0 }), ({ className: i, style: u }) =>
          Qe(j, (b) => ({
            className: K(b.className, i),
            style: Object.assign(Object.assign(Object.assign({}, u), { pointerEvents: i ? "none" : void 0 }), b.style),
          })),
        ),
    );
  },
  Jn = s.forwardRef(Zn);
var er = function (e, a, n, t) {
  function r(o) {
    return o instanceof n
      ? o
      : new n(function (c) {
          c(o);
        });
  }
  return new (n || (n = Promise))(function (o, c) {
    function l(d) {
      try {
        p(t.next(d));
      } catch (g) {
        c(g);
      }
    }
    function f(d) {
      try {
        p(t.throw(d));
      } catch (g) {
        c(g);
      }
    }
    function p(d) {
      d.done ? o(d.value) : r(d.value).then(l, f);
    }
    p((t = t.apply(e, [])).next());
  });
};
const ke = `__LIST_IGNORE_${Date.now()}__`,
  tr = (e, a) => {
    const n = Bt("upload"),
      {
        fileList: t,
        defaultFileList: r,
        onRemove: o,
        showUploadList: c = !0,
        listType: l = "text",
        onPreview: f,
        onDownload: p,
        onChange: d,
        onDrop: g,
        previewFile: w,
        disabled: v,
        locale: x,
        iconRender: I,
        isImageUrl: y,
        progress: E,
        prefixCls: R,
        className: C,
        type: j = "select",
        children: m,
        style: T,
        itemRender: $,
        maxCount: P,
        data: W = {},
        multiple: N = !1,
        hasControlInside: k = !0,
        action: V = "",
        accept: Z = "",
        supportServerRender: ae = !0,
        rootClassName: U,
      } = e,
      ne = s.useContext(vt),
      M = v ?? ne,
      _ = e.customRequest || n.customRequest,
      [B, ue] = wt(r || [], { value: t, postState: (z) => z ?? [] }),
      [ce, G] = s.useState("drop"),
      i = s.useRef(null),
      u = s.useRef(null);
    s.useMemo(() => {
      const z = Date.now();
      (t || []).forEach((Y, le) => {
        !Y.uid && !Object.isFrozen(Y) && (Y.uid = `__AUTO__${z}_${le}__`);
      });
    }, [t]);
    const b = (z, Y, le) => {
        let A = xe(Y),
          re = !1;
        (P === 1 ? (A = A.slice(-1)) : P && ((re = A.length > P), (A = A.slice(0, P))),
          Et.flushSync(() => {
            ue(A);
          }));
        const fe = { file: z, fileList: A };
        (le && (fe.event = le),
          (!re || z.status === "removed" || A.some((Fe) => Fe.uid === z.uid)) &&
            Et.flushSync(() => {
              d?.(fe);
            }));
      },
      S = (z, Y) =>
        er(void 0, void 0, void 0, function* () {
          const { beforeUpload: le, transformFile: A } = e;
          let re = z;
          if (le) {
            const fe = yield le(z, Y);
            if (fe === !1) return !1;
            if ((delete z[ke], fe === ke)) return (Object.defineProperty(z, ke, { value: !0, configurable: !0 }), !1);
            typeof fe == "object" && fe && (re = fe);
          }
          return (A && (re = yield A(re)), re);
        }),
      H = (z) => {
        const Y = z.filter((re) => !re.file[ke]);
        if (!Y.length) return;
        const le = Y.map((re) => Ge(re.file));
        let A = xe(B);
        (le.forEach((re) => {
          A = Xe(re, A);
        }),
          le.forEach((re, fe) => {
            let Fe = re;
            if (Y[fe].parsedFile) re.status = "uploading";
            else {
              const { originFileObj: ze } = re;
              let Le;
              try {
                Le = new File([ze], ze.name, { type: ze.type });
              } catch {
                ((Le = new Blob([ze], { type: ze.type })),
                  (Le.name = ze.name),
                  (Le.lastModifiedDate = new Date()),
                  (Le.lastModified = new Date().getTime()));
              }
              ((Le.uid = re.uid), (Fe = Le));
            }
            b(Fe, A);
          }));
      },
      O = (z, Y, le) => {
        try {
          typeof z == "string" && (z = JSON.parse(z));
        } catch {}
        if (!mt(Y, B)) return;
        const A = Ge(Y);
        ((A.status = "done"), (A.percent = 100), (A.response = z), (A.xhr = le));
        const re = Xe(A, B);
        b(A, re);
      },
      J = (z, Y) => {
        if (!mt(Y, B)) return;
        const le = Ge(Y);
        ((le.status = "uploading"), (le.percent = z.percent));
        const A = Xe(le, B);
        b(le, A, z);
      },
      X = (z, Y, le) => {
        if (!mt(le, B)) return;
        const A = Ge(le);
        ((A.error = z), (A.response = Y), (A.status = "error"));
        const re = Xe(A, B);
        b(A, re);
      },
      te = (z) => {
        let Y;
        Promise.resolve(typeof o == "function" ? o(z) : o).then((le) => {
          var A;
          if (le === !1) return;
          const re = Vn(z, B);
          re &&
            ((Y = Object.assign(Object.assign({}, z), { status: "removed" })),
            B?.forEach((fe) => {
              const Fe = Y.uid !== void 0 ? "uid" : "name";
              fe[Fe] === Y[Fe] && !Object.isFrozen(fe) && (fe.status = "removed");
            }),
            (A = i.current) === null || A === void 0 || A.abort(Y),
            b(Y, re));
        });
      },
      F = (z) => {
        (G(z.type), z.type === "drop" && g?.(z));
      };
    s.useImperativeHandle(a, () => ({
      onBatchStart: H,
      onSuccess: O,
      onProgress: J,
      onError: X,
      fileList: B,
      upload: i.current,
      nativeElement: u.current,
    }));
    const { getPrefixCls: ee, direction: oe, upload: de } = s.useContext(Ne),
      L = ee("upload", R),
      D = Object.assign(Object.assign({ onBatchStart: H, onError: X, onProgress: J, onSuccess: O }, e), {
        customRequest: _,
        data: W,
        multiple: N,
        action: V,
        accept: Z,
        supportServerRender: ae,
        prefixCls: L,
        disabled: M,
        beforeUpload: S,
        onChange: void 0,
        hasControlInside: k,
      });
    (delete D.className, delete D.style, (!m || M) && delete D.id);
    const we = `${L}-wrapper`,
      [ge, Be, He] = Pn(L, we),
      [Ye] = ma("Upload", la.Upload),
      {
        showRemoveIcon: Ve,
        showPreviewIcon: Ze,
        showDownloadIcon: Je,
        removeIcon: et,
        previewIcon: tt,
        downloadIcon: at,
        extra: Te,
      } = typeof c == "boolean" ? {} : c,
      Oe = typeof Ve > "u" ? !M : Ve,
      Me = (z, Y) =>
        c
          ? s.createElement(Jn, {
              prefixCls: L,
              listType: l,
              items: B,
              previewFile: w,
              onPreview: f,
              onDownload: p,
              onRemove: te,
              showRemoveIcon: Oe,
              showPreviewIcon: Ze,
              showDownloadIcon: Je,
              removeIcon: et,
              previewIcon: tt,
              downloadIcon: at,
              iconRender: I,
              extra: Te,
              locale: Object.assign(Object.assign({}, Ye), x),
              isImageUrl: y,
              progress: E,
              appendAction: z,
              appendActionVisible: Y,
              itemRender: $,
              disabled: M,
            })
          : z,
      Ae = K(we, C, U, Be, He, de?.className, {
        [`${L}-rtl`]: oe === "rtl",
        [`${L}-picture-card-wrapper`]: l === "picture-card",
        [`${L}-picture-circle-wrapper`]: l === "picture-circle",
      }),
      ie = Object.assign(Object.assign({}, de?.style), T);
    if (j === "drag") {
      const z = K(Be, L, `${L}-drag`, {
        [`${L}-drag-uploading`]: B.some((Y) => Y.status === "uploading"),
        [`${L}-drag-hover`]: ce === "dragover",
        [`${L}-disabled`]: M,
        [`${L}-rtl`]: oe === "rtl",
      });
      return ge(
        s.createElement(
          "span",
          { className: Ae, ref: u },
          s.createElement(
            "div",
            { className: z, style: ie, onDrop: F, onDragOver: F, onDragLeave: F },
            s.createElement(
              ht,
              Object.assign({}, D, { ref: i, className: `${L}-btn` }),
              s.createElement("div", { className: `${L}-drag-container` }, m),
            ),
          ),
          Me(),
        ),
      );
    }
    const Q = K(L, `${L}-select`, { [`${L}-disabled`]: M, [`${L}-hidden`]: !m }),
      Ce = s.createElement("div", { className: Q, style: ie }, s.createElement(ht, Object.assign({}, D, { ref: i })));
    return ge(
      l === "picture-card" || l === "picture-circle"
        ? s.createElement("span", { className: Ae, ref: u }, Me(Ce, !!m))
        : s.createElement("span", { className: Ae, ref: u }, Ce, Me()),
    );
  },
  ra = s.forwardRef(tr);
var ar = function (e, a) {
  var n = {};
  for (var t in e) Object.prototype.hasOwnProperty.call(e, t) && a.indexOf(t) < 0 && (n[t] = e[t]);
  if (e != null && typeof Object.getOwnPropertySymbols == "function")
    for (var r = 0, t = Object.getOwnPropertySymbols(e); r < t.length; r++)
      a.indexOf(t[r]) < 0 && Object.prototype.propertyIsEnumerable.call(e, t[r]) && (n[t[r]] = e[t[r]]);
  return n;
};
const nr = s.forwardRef((e, a) => {
    var { style: n, height: t, hasControlInside: r = !1 } = e,
      o = ar(e, ["style", "height", "hasControlInside"]);
    return s.createElement(
      ra,
      Object.assign({ ref: a, hasControlInside: r }, o, {
        type: "drag",
        style: Object.assign(Object.assign({}, n), { height: t }),
      }),
    );
  }),
  Pe = ra;
Pe.Dragger = nr;
Pe.LIST_IGNORE = ke;
const rr = async () => {
    try {
      const e = await window.utils.file.getClipboardImage();
      if (e) {
        const { imageBuffer: a, ext: n } = e,
          t = new Blob([a], { type: `image/${n}` });
        return new File([t], `剪切板图片.${n}`, { type: `image/${n}`, lastModified: new Date().getTime() });
      }
      return null;
    } catch (e) {
      return (console.error(`getClipboardImage error: ${e}`), null);
    }
  },
  or = async () => {
    try {
      const e = await window.infras.window.captureWindow();
      if (!e) return null;
      const a = new Blob([e], { type: "image/png" });
      return new File([a], "一键反馈截图.png", { type: "image/png", lastModified: new Date().getTime() });
    } catch (e) {
      return (console.error(`open feed back error: ${e}`), null);
    }
  },
  sr = "issueFeedback__VvPqx",
  ir = "uploadImgForm__SDeOa",
  lr = "title__jQZN6",
  cr = "infoText__Ngucj",
  ur = "infoTextMain__vlbxY",
  dr = "titleExtra__kX-m2",
  pr = "infoTextError__we7tu",
  mr = "infoRow__zyAWx",
  fr = "infoCol__-HeZg",
  gr = "gameLogList__urgZJ",
  hr = "gameLogListHeader__tkTSl",
  vr = "gameLogColName__DtEs7",
  br = "gameLogColSize__E-zcZ",
  wr = "gameLogColTime__hfeii",
  yr = "gameLogListBody__FJZCp",
  xr = "gameLogItem__zN1l5",
  Cr = "gameLogItemUnchecked__H5G3B",
  Sr = "gameLogFileName__j721n",
  $r = "gameLogFileSize__Y8Aar",
  Ir = "gameLogFileTime__q1Uvh",
  q = {
    issueFeedback: sr,
    uploadImgForm: ir,
    title: lr,
    infoText: cr,
    infoTextMain: ur,
    titleExtra: dr,
    infoTextError: pr,
    infoRow: mr,
    infoCol: fr,
    gameLogList: gr,
    gameLogListHeader: hr,
    gameLogColName: vr,
    gameLogColSize: br,
    gameLogColTime: wr,
    gameLogListBody: yr,
    gameLogItem: xr,
    gameLogItemUnchecked: Cr,
    gameLogFileName: Sr,
    gameLogFileSize: $r,
    gameLogFileTime: Ir,
  },
  Er = "imageUpload__F0zyx",
  Rr = "displayNone__szr2q",
  Tt = { imageUpload: Er, displayNone: Rr },
  jr = s.memo((e) => {
    const a = s.useRef(null),
      { file: n, fileList: t, onChange: r, onReUpload: o } = e,
      c = n?.thumbUrl || n?.url,
      l = n?.url && n?.thumbUrl && n?.status === "done",
      f = () => {
        r(t.filter(({ uid: g }) => g !== n?.uid));
      },
      p = () => {
        a.current?.click();
      },
      d = (g) => {
        a.current?.files?.[0] && (o(a.current.files[0], n?.uid ?? ""), (a.current.value = ""));
      };
    return h.jsx("div", {
      className: Tt.imageUpload,
      children: l
        ? h.jsxs(h.Fragment, {
            children: [
              h.jsxs("div", {
                className: "image-upload-action",
                children: [
                  h.jsx("i", { className: "image-upload-remove-icon", onClick: f }),
                  h.jsx("i", { className: "image-reupload-icon", onClick: p }),
                  h.jsx("input", {
                    ref: a,
                    type: "file",
                    accept: ".jpg,.jpeg,.png",
                    "aria-label": "选择图片文件以重新上传",
                    className: Tt.displayNone,
                    onChange: d,
                  }),
                ],
              }),
              h.jsx("img", { className: "upload-image", src: c, alt: n?.name }),
            ],
          })
        : h.jsxs(h.Fragment, {
            children: [
              h.jsx("div", {
                className: "image-upload-action",
                children: h.jsx("i", { className: "image-upload-remove-icon", onClick: f }),
              }),
              h.jsx("i", { className: "image-loading-icon" }),
              h.jsx("span", { className: "loading-text", children: "正在上传" }),
            ],
          }),
    });
  }),
  Nr = "textareaCustom__ZxfqH",
  Or = { textareaCustom: Nr },
  { TextArea: Fr } = De;
function Lr(e) {
  return h.jsx(Fr, {
    ...e,
    status: e.error ? "error" : void 0,
    style: { width: e.block ? "100%" : e.width, ...e.style },
    className: Or.textareaCustom,
  });
}
const zr = [
    {
      label: "跨1",
      options: [
        "广东1区",
        "广东2区",
        "广东3区",
        "广东4区",
        "广东5区",
        "广东6区",
        "广东7区",
        "广东8区",
        "广东9区",
        "广东10区",
        "广东11区",
        "广东12区",
        "广东13区",
        "广州1/2区",
        "广西1区",
        "广西2/4区",
        "广西3区",
        "广西5区",
      ],
    },
    {
      label: "跨2",
      options: [
        "湖北1区",
        "湖北2区",
        "湖北3区",
        "湖北4区",
        "湖北5区",
        "湖北6区",
        "湖北7区",
        "湖北8区",
        "湖南1区",
        "湖南2区",
        "湖南3区",
        "湖南4区",
        "湖南5区",
        "湖南6区",
        "湖南7区",
      ],
    },
    {
      label: "跨3A",
      options: ["四川1区", "四川2区", "四川3区", "四川4区", "四川5区", "四川6区", "西北1区", "西北2/3区", "新疆1区"],
    },
    {
      label: "跨3B",
      options: [
        "西南1区",
        "西南2区",
        "西南3区",
        "陕西1区",
        "陕西2/3区",
        "重庆1区",
        "重庆2区",
        "云南1区",
        "贵州1区",
        "云贵1区",
      ],
    },
    {
      label: "跨4",
      options: [
        "江苏5/7区",
        "江苏6区",
        "江苏8区",
        "浙江4/5区",
        "浙江6区",
        "浙江7区",
        "上海4/5区",
        "江西3区",
        "安徽3区",
        "福建3/4区",
      ],
    },
    {
      label: "跨5",
      options: [
        "上海1区",
        "上海2区",
        "上海3区",
        "浙江1区",
        "浙江2区",
        "浙江3区",
        "江西1区",
        "江西2区",
        "江苏1区",
        "江苏2区",
        "江苏3区",
        "江苏4区",
        "福建1区",
        "福建2区",
        "安徽1区",
        "安徽2区",
      ],
    },
    {
      label: "跨6",
      options: [
        "北京1区",
        "北京2/4区",
        "东北1区",
        "东北2区",
        "东北3/7区",
        "河北1区",
        "河南1区",
        "河南2区",
        "黑龙江1区",
        "华北1区",
        "华北2区",
        "华北3区",
        "吉林1/2区",
        "辽宁1区",
        "山东1区",
        "山东2/7区",
        "山西1区",
      ],
    },
    {
      label: "跨7",
      options: [
        "辽宁2区",
        "辽宁3区",
        "河南3区",
        "河南4区",
        "河南5区",
        "河南6区",
        "河南7区",
        "河北2/3区",
        "河北4区",
        "河北5区",
        "东北4/5/6区",
        "黑龙江2/3区",
        "华北4区",
        "山东3区",
        "山东4区",
        "山东5区",
        "山东6区",
        "山西2区",
        "北京3区",
        "天津1区",
        "内蒙古1区",
      ],
    },
  ].map((e) => ({ label: e.label, options: e.options.map((a) => ({ label: a, value: a })) })),
  Pr = "selectCustom__ZzWaX",
  _r = "selectCustomDropdown__SxEpB",
  Dr = "searchDropdown__Q-f3n",
  Tr = "searchInputWrapper__B1s0r",
  Mr = "searchInput__bPB3y",
  Ar = "searchIconWrapper__EcxDd",
  kr = "searchIcon__tJZEh",
  Ur = "clearButton__uhVRj",
  Br = "searchResults__y-P2w",
  Hr = "noResults__GNtd6",
  Vr = "highlight__y9IxI",
  qr = "highlightText__J-aJE",
  ye = {
    selectCustom: Pr,
    selectCustomDropdown: _r,
    searchDropdown: Dr,
    searchInputWrapper: Tr,
    searchInput: Mr,
    searchIconWrapper: Ar,
    searchIcon: kr,
    clearButton: Ur,
    searchResults: Br,
    noResults: Hr,
    highlight: Vr,
    highlightText: qr,
  },
  Wr = (e, a) => {
    if (!a) return e;
    const n = e.toLowerCase(),
      t = a.toLowerCase(),
      r = n.indexOf(t);
    if (r === -1) return e;
    const o = e.substring(0, r),
      c = e.substring(r, r + a.length),
      l = e.substring(r + a.length);
    return h.jsxs("span", {
      className: ye.highlight,
      children: [o, h.jsx("span", { className: ye.highlightText, children: c }), l],
    });
  },
  Gr = (e, a) => {
    if (!a.trim()) return e;
    const n = a.toLowerCase();
    return e
      .map((t) => {
        if (t.options && Array.isArray(t.options)) {
          const r = t.options.filter((o) =>
            String(o.label || "")
              .toLowerCase()
              .includes(n),
          );
          return r.length > 0 ? { ...t, options: r } : null;
        }
        return String(t.label || "")
          .toLowerCase()
          .includes(n)
          ? t
          : null;
      })
      .filter(Boolean);
  },
  Xr = (e) => {
    const {
        popupMatchSelectWidth: a,
        placement: n,
        open: t,
        className: r,
        popupClassName: o,
        showSearch: c = !1,
        searchPlaceholder: l = "搜索",
        options: f = [],
        ...p
      } = e,
      [d, g] = s.useState(""),
      [w, v] = s.useState(!1),
      x = s.useRef(null),
      I = s.useMemo(() => f.some(($) => $.options && Array.isArray($.options)), [f]),
      y = s.useMemo(
        () =>
          d.trim()
            ? I
              ? Gr(f, d)
              : f.filter(($) =>
                  String($.label || "")
                    .toLowerCase()
                    .includes(d.toLowerCase()),
                )
            : f,
        [f, d, I],
      ),
      E = () => {
        (g(""), x.current?.focus());
      },
      R = ($) => {
        (v($), $ ? setTimeout(() => x.current?.focus(), 100) : g(""));
      },
      C = ($) => {
        ($.stopPropagation(), $.key === "Escape" && ($.preventDefault(), v(!1)));
      },
      j = ($) => {
        const P = y.length > 0;
        return !!d && !P ? h.jsx("div", { className: ye.noResults, children: "暂无搜索结果" }) : P ? $ : null;
      },
      m = ($) =>
        h.jsxs("div", {
          className: ye.searchDropdown,
          children: [
            h.jsxs("div", {
              className: ye.searchInputWrapper,
              children: [
                h.jsx("input", {
                  ref: x,
                  type: "text",
                  className: ye.searchInput,
                  placeholder: l,
                  value: d,
                  onChange: (P) => g(P.target.value),
                  onKeyDown: C,
                }),
                h.jsx("div", {
                  className: ye.searchIconWrapper,
                  children: d
                    ? h.jsx("button", {
                        type: "button",
                        className: ye.clearButton,
                        onClick: E,
                        onMouseDown: (P) => P.preventDefault(),
                        children: h.jsx(ba, {}),
                      })
                    : h.jsx("span", { className: ye.searchIcon }),
                }),
              ],
            }),
            h.jsx("div", { className: ye.searchResults, children: j($) }),
          ],
        }),
      T = ($) => (!c || !d ? $.label : Wr(String($.label || ""), d));
    return h.jsx(Oa, {
      ...p,
      open: w || t,
      status: e.error ? "error" : void 0,
      style: { width: e.block ? "100%" : e.width, ...e.style },
      className: K(ye.selectCustom, r),
      popupClassName: K(ye.selectCustomDropdown, o),
      popupMatchSelectWidth: a,
      placement: n,
      showSearch: !1,
      filterOption: !1,
      dropdownRender: c ? m : void 0,
      optionRender: c ? T : void 0,
      onDropdownVisibleChange: R,
      options: c ? y : f,
    });
  },
  { getUuid: Mt } = window.utils.systemInfo,
  Qr = s.forwardRef((e, a) => {
    const n = Object.entries(Object.keys(ca.aisee.moduleIds)).map(([i, u]) => ({ label: u, value: u })),
      [t, r] = s.useState({
        module: n[0].value,
        description: "",
        images: [],
        includeLog: !0,
        includeGameLog: !0,
        gameLogFiles: [],
        contactInfo_qq: "",
        contactInfo_wx: "",
        mobile_phone: "",
        gameInfo_gameName: "",
        gameInfo_server: "",
      }),
      [o, c] = s.useState(!1),
      [l, f] = s.useState(new Date().getTime().toString()),
      [p, d] = s.useState(!1),
      [g, w] = s.useState(""),
      [v, x] = s.useState(""),
      [I, y] = s.useState(""),
      [E, R] = s.useState(""),
      C = t.images.length >= 5,
      j = "从剪切板粘贴失败，请您手动上传截图",
      [m, T] = s.useState([]);
    (s.useEffect(() => {
      W().then((i) => {
        N("gameLogFiles", i);
      });
    }, []),
      s.useEffect(() => {
        if (e.issueFeedbackContent)
          try {
            const i = {
              module: e.issueFeedbackContent.module || ua.Other,
              description: e.issueFeedbackContent.description || "",
            };
            r((b) => ({ ...b, ...i }));
            const u = e.issueFeedbackContent.image;
            u && ((u.uid = nt.uniqueId()), U(u)());
          } catch (i) {
            console.error(`initIssueFeedback error ${i}`);
          }
      }, [e.issueFeedbackContent]),
      s.useEffect(() => {
        (async () => {
          const i = await $(e.loginState?.loginInfo, "");
          f(i);
        })();
      }, [e.loginState?.loginInfo]));
    const $ = async (i, u = ".zip") => {
        const b = Rt().format("YYYYMMDDHHmmss"),
          H = (await da()).getGameConfig((await window.modules.game.getCurrentGame()).identify),
          O = await window.utils.systemInfo.getMachineCode();
        return `${H.gameId}_${H.channelId}_${O}_${i?.openid || ""}_${b}${u}`;
      },
      P = s.useCallback((i) => {
        const b = new Date().getTime() - 3 * 24 * 60 * 60 * 1e3;
        return i
          .map((S) => ({ ...S, checked: new Date(S.fileTime).getTime() >= b }))
          .sort((S, H) => new Date(H.fileTime).getTime() - new Date(S.fileTime).getTime());
      }, []),
      W = s.useCallback(async () => {
        const i = await window.infras.logger.getGameLogFiles();
        return (console.log("gameLogList", i), P(i));
      }, [P]),
      N = s.useCallback((i, u) => {
        r((b) => ({ ...b, [i]: u }));
      }, []),
      k = s.useCallback(() => {
        const u = `${t.mobile_phone ? `电话：${t.mobile_phone}；` : ""}游戏名：${t.gameInfo_gameName}；区服：${t.gameInfo_server}；`;
        return { ...t, gameLogFiles: t.gameLogFiles.filter((b) => b.checked), mapleInfo: u };
      }, [t]),
      V = s.useCallback(() => {
        let i = !0;
        t.description.trim() || (w("请输入问题描述"), (i = !1));
        const u = t.contactInfo_qq?.trim() ?? "";
        if (!u) (x("请输入QQ号"), (i = !1));
        else if (!/^[1-9]\d{4,10}$/.test(u)) {
          x("QQ号格式不正确");
          const b = () => {
            (N("contactInfo_qq", ""), x(""));
          };
          (qe.info({
            title: "提示",
            content: "【QQ】号格式不正确，请填写 5-11 位数字 QQ 账号（首位不能为 0）。",
            onModalCancel: b,
            onOk: b,
          }),
            (i = !1));
        }
        return (
          t.gameInfo_gameName.trim() || (y("请输入游戏名"), (i = !1)),
          t.gameInfo_server || (R("请选择大区"), (i = !1)),
          i
        );
      }, [t]);
    s.useImperativeHandle(a, () => ({ setOnceSubmit: () => c(!0), getFormValues: k, validateForm: V }), [k, V]);
    const Z = () => nt.uniqueId(),
      ae = (i) => {
        const u = ["image/jpeg", "image/png"],
          b = [".jpg", ".jpeg", ".png"],
          S = `.${i.name.split(".").pop()?.toLowerCase()}`;
        return u.includes(i.type) || b.includes(S);
      },
      U = (i) => async (u, b) => {
        if (!ae(i)) return (qe.error({ title: "提示", content: "图片格式错误" }), Pe.LIST_IGNORE);
        if (i.size / (1024 * 1024) > 10 && !e.issueFeedbackContent)
          return (e.setModalInfo({ show: !0, title: "图片上传失败", content: "附件大小不能超过10M" }), Pe.LIST_IGNORE);
        const H = i.name.split(".").pop(),
          O = `${l}_image${Z()}.${H}`,
          J = e.loginState?.isLogin || !1,
          X = { uid: i.uid, name: O, status: "uploading", url: "", percent: 99, originFileObj: i },
          te = [...t.images],
          F = b ? te : [...te, X];
        b ||
          N(
            "images",
            F.filter((ee) => !!ee),
          );
        try {
          const ee = await (await Ft.getInstance()).uploadFileToCos(i, O, J, Lt.CosTypeLauncherLog);
          if (ee?.url) {
            const oe = new FileReader(),
              de = await new Promise((D) => {
                (oe.readAsDataURL(i), (oe.onloadend = () => D(oe.result)), (oe.onerror = () => D(`https://${ee.url}`)));
              });
            ((X.url = `https://${ee.url}`), (X.thumbUrl = de), (X.status = "done"));
            const L = [...te.filter(({ uid: D }) => D !== X.uid), Object.assign({}, X)].filter((D) => !!D);
            (N("images", L), G({ Para1: !0, Para2: 0 }));
            return;
          } else {
            const oe = u || "未正确返回图片url";
            G({ Para1: !1, Para2: ee?.ret || ee?.code || -1 }, oe);
          }
        } catch (ee) {
          const oe = u || ee.msg || "未正确返回图片url";
          G({ Para1: !1, Para2: ee?.ret || ee?.code || -2 }, oe);
        }
        return Pe.LIST_IGNORE;
      },
      ne = s.useMemo(
        () => o && t.images.some(({ status: i, thumbUrl: u, url: b }) => i !== "done" || !u || !b),
        [o, t.images],
      );
    s.useEffect(
      () => (document.addEventListener("paste", M), () => document.removeEventListener("paste", M)),
      [t.images],
    );
    const M = async (i) => {
        if (!i.clipboardData?.files || i.clipboardData.files.length === 0) return;
        d(!1);
        const u = [...t.images],
          b = i.clipboardData.files,
          S = [],
          H = [];
        if (!C) {
          for (let O = 0; O < b.length; O++) {
            const J = b[O];
            if (J.type?.includes("image/")) {
              if (!["image/jpeg", "image/png"].includes(J.type)) {
                qe.error({ title: "提示", content: "图片格式错误" });
                return;
              }
              const te = `rc-upload-${(await Mt()).replaceAll("-", "").substring(0, 22)}-${Z()}`,
                F = J;
              if (((F.uid = te), u.length + S.length < 5)) {
                if (F.size / 1048576 > 10) {
                  e.setModalInfo({ show: !0, title: "图片上传失败", content: "附件大小不能超过10M" });
                  return;
                }
                const oe = F.name.split(".").pop(),
                  de = `${l}_image${Z()}.${oe}`,
                  L = { uid: F.uid, name: de, status: "uploading", url: "", percent: 99, originFileObj: F };
                (H.push(L), S.push(F));
              }
            }
          }
          if (S.length === 0) {
            d(!0);
            return;
          }
          try {
            (await navigator.clipboard.writeText(""),
              N(
                "images",
                [...u, ...H].filter((O) => !!O),
              ));
            for (const O of S) await U(O)(j, !0);
          } catch (O) {
            (console.log("图片上传失败", O, JSON.stringify(O)),
              d(!0),
              e.setModalInfo({ show: !0, title: "图片上传失败", content: j }));
          }
        }
      },
      _ = async () => {
        try {
          const i = `rc-upload-${(await Mt()).replaceAll("-", "").substring(0, 22)}-${Z()}`;
          d(!1);
          const u = await rr();
          if (u && u.size > 0) {
            ((u.uid = i), await U(u)(j));
            return;
          }
          const S = (await navigator.clipboard.read()).find((O) => O.types.some((J) => J.startsWith("image/"))),
            H = S?.types.find((O) => O.startsWith("image/")) ?? void 0;
          if (S && H) {
            const O = await S.getType(H),
              J = H.split("/")[1] || "png",
              X = new File([O], `clipboard_image_${Date.now()}.${J}`, { type: O.type, lastModified: Date.now() });
            ((X.uid = i), await navigator.clipboard.writeText(""), await U(X)(j));
          } else d(!0);
        } catch (i) {
          (d(!0),
            console.log("图片上传失败", i, JSON.stringify(i)),
            e.setModalInfo({ show: !0, title: "图片上传失败", content: j }));
        }
      },
      B = (i) => {
        N(
          "images",
          i.filter((u) => !!u),
        );
      },
      ue = async (i, u) => {
        if (!ae(i)) {
          qe.error({ title: "提示", content: "图片格式错误" });
          return;
        }
        if (i.size / (1024 * 1024) > 10) {
          e.setModalInfo({ show: !0, title: "图片上传失败", content: "附件大小不能超过10M" });
          return;
        }
        const S = t.images.map((F) => (F.uid === u ? { ...F, status: "uploading" } : F));
        N("images", S);
        const H = i.name.split(".").pop(),
          O = `${l}_image${Z()}.${H}`,
          J = e.loginState?.isLogin || !1,
          te = { uid: nt.uniqueId(), name: O, status: "uploading", url: "", percent: 99 };
        try {
          const F = await (await Ft.getInstance()).uploadFileToCos(i, O, J, Lt.CosTypeLauncherLog);
          if (F?.url) {
            const ee = new FileReader(),
              oe = await new Promise((D) => {
                (ee.readAsDataURL(i), (ee.onloadend = () => D(ee.result)), (ee.onerror = () => D(`https://${F.url}`)));
              });
            ((te.url = `https://${F.url}`), (te.thumbUrl = oe), (te.originFileObj = i), (te.status = "done"));
            const de = [...t.images],
              L = de.findIndex((D) => D.uid === u);
            return (
              de.splice(L, 1, te),
              N(
                "images",
                de.filter((D) => !!D),
              ),
              G({ Para1: !0, Para2: 0 }),
              decodeURI(F.url)
            );
          } else G({ Para1: !1, Para2: F?.ret || F?.code || -1 }, "未正确返回图片url");
        } catch (F) {
          G({ Para1: !1, Para2: F?.ret || F?.code || -2 }, F.msg || "未正确返回图片url");
        }
      },
      ce = () =>
        h.jsx("div", {
          className: "upload-image-list",
          children: t.images.map((i) => h.jsx(jr, { file: i, fileList: t.images, onChange: B, onReUpload: ue }, i.uid)),
        }),
      G = (i, u) => {
        (u && !e.issueFeedbackContent && e.setModalInfo({ show: !0, title: "图片上传失败", content: u }), Yr(i));
      };
    return (
      s.useEffect(() => {
        let i = !1;
        return (
          (async () => {
            try {
              const [u, b] = await Promise.all([
                window.modules.game.getGameList(),
                window.modules.game.getCurrentGame(),
              ]);
              if (i) return;
              (T((u ?? []).map((S) => ({ label: S.name, value: S.name }))), b?.name && N("gameInfo_gameName", b.name));
            } catch (u) {
              console.error("[IssueFeedback] load game list failed", u);
            }
          })(),
          () => {
            i = !0;
          }
        );
      }, []),
      h.jsxs($e, {
        direction: "vertical",
        size: 24,
        style: { width: "100%" },
        className: q.issueFeedback,
        children: [
          h.jsxs($e, {
            direction: "vertical",
            size: 14,
            style: { width: "100%" },
            children: [
              h.jsx("p", { className: q.title, children: "问题模块" }),
              h.jsx(zt, { block: !0, options: n, value: t.module, onChange: (i) => N("module", i) }),
            ],
          }),
          h.jsxs($e, {
            direction: "vertical",
            size: 8,
            style: { width: "100%" },
            children: [
              h.jsx("p", { className: q.title, children: "游戏信息" }),
              h.jsxs("div", {
                className: q.infoRow,
                children: [
                  h.jsx("div", {
                    className: q.infoCol,
                    children: h.jsx(ot, {
                      size: "small",
                      placeholder: "QQ号（必填）",
                      value: t.contactInfo_qq,
                      error: !!v,
                      onChange: (i) => {
                        (x(""), N("contactInfo_qq", i));
                      },
                    }),
                  }),
                  h.jsx("div", {
                    className: q.infoCol,
                    children: h.jsx(zt, {
                      block: !0,
                      placeholder: "请选择游戏（必填）",
                      options: m,
                      value: t.gameInfo_gameName || void 0,
                      error: I || void 0,
                      onChange: (i) => {
                        (y(""), N("gameInfo_gameName", i));
                      },
                    }),
                  }),
                ],
              }),
              h.jsx(Xr, {
                block: !0,
                placeholder: "请选择大区（必填）",
                options: zr,
                value: t.gameInfo_server || void 0,
                showSearch: !0,
                error: E || void 0,
                onChange: (i) => {
                  (R(""), N("gameInfo_server", i));
                },
              }),
              (v || I || E) &&
                h.jsx("p", {
                  className: q.infoText,
                  children: h.jsx("span", { className: q.infoTextError, children: v || I || E }),
                }),
            ],
          }),
          h.jsxs($e, {
            direction: "vertical",
            size: 8,
            style: { width: "100%" },
            children: [
              h.jsx("p", { className: q.title, children: "问题描述" }),
              h.jsx(Lr, {
                value: t.description,
                onChange: (i) => {
                  (w(""), N("description", i.target.value));
                },
                style: { resize: "none" },
                maxLength: 200,
                showCount: !0,
                rows: 4,
                status: g ? "error" : void 0,
                placeholder: "为了更好地帮助您，请尽量详细描述您遇到的问题，并上传问题现场的截图",
              }),
              g &&
                h.jsx("p", {
                  className: q.infoText,
                  children: h.jsx("span", { className: q.infoTextError, children: g }),
                }),
            ],
          }),
          h.jsxs("div", {
            className: "flex flex-col gap-2",
            children: [
              h.jsxs("div", {
                className: q.uploadImgForm,
                style: { width: "100%" },
                children: [
                  !C &&
                    h.jsxs("div", {
                      className: "upload-add-label-container",
                      children: [
                        h.jsx(Pe, {
                          listType: "picture-card",
                          accept: ".jpg,.jpeg,.png",
                          beforeUpload: (i) => U(i)(),
                          itemRender: () => null,
                          children: h.jsxs("div", {
                            className: "upload-add-label",
                            children: [
                              h.jsx("i", { className: "upload-add-icon" }),
                              h.jsx("span", { className: "leading-none", children: "点击上传截图" }),
                            ],
                          }),
                        }),
                        h.jsx("span", { className: "upload-clipboard", onClick: _, children: "从剪切板粘贴" }),
                      ],
                    }),
                  ce(),
                ],
              }),
              h.jsxs("p", {
                className: q.infoText,
                children: [
                  p && !C && h.jsx("span", { className: q.infoTextError, children: "剪切板为空" }),
                  h.jsx("span", { children: "仅支持 jpg、png 格式图片，文件小于 10M，最多5张" }),
                  ne && h.jsx("span", { className: q.infoTextError, children: "图片上传中！" }),
                ],
              }),
            ],
          }),
          h.jsxs($e, {
            size: 12,
            style: { width: "100%" },
            direction: "vertical",
            children: [
              h.jsx($e, {
                size: 12,
                style: { width: "100%" },
                direction: "horizontal",
                children: h.jsx(rt, {
                  type: "primary",
                  checked: t.includeLog,
                  onChange: (i) => N("includeLog", i.target.checked),
                  children: "上传DNF日志",
                }),
              }),
              h.jsx($e, {
                size: 12,
                style: { width: "100%" },
                direction: "horizontal",
                align: "center",
                children: h.jsx(rt, {
                  type: "primary",
                  checked: t.includeGameLog,
                  onChange: async (i) => {
                    const u = i.target.checked;
                    if ((N("includeGameLog", u), u)) {
                      const b = await W();
                      N("gameLogFiles", b);
                    } else N("gameLogFiles", []);
                  },
                  children: h.jsxs("div", {
                    children: [
                      "上传DNF游戏日志",
                      h.jsx("span", { className: q.infoTextMain, children: "有助于问题快速处理" }),
                    ],
                  }),
                }),
              }),
              t.includeGameLog &&
                t.gameLogFiles.length > 0 &&
                h.jsxs("div", {
                  className: q.gameLogList,
                  children: [
                    h.jsxs("div", {
                      className: q.gameLogListHeader,
                      children: [
                        h.jsx("span", { className: q.gameLogColName, children: "文件名" }),
                        h.jsx("span", { className: q.gameLogColSize, children: "文件大小" }),
                        h.jsx("span", { className: q.gameLogColTime, children: "修改时间" }),
                      ],
                    }),
                    h.jsx("div", {
                      className: q.gameLogListBody,
                      children: t.gameLogFiles.map((i, u) =>
                        h.jsxs(
                          "div",
                          {
                            className: K(q.gameLogItem, !i.checked && q.gameLogItemUnchecked),
                            children: [
                              h.jsx(rt, {
                                type: "primary",
                                size: "small",
                                checked: i.checked,
                                onChange: (b) => {
                                  const S = [...t.gameLogFiles];
                                  ((S[u] = { ...S[u], checked: b.target.checked }), N("gameLogFiles", S));
                                },
                                children: h.jsx("span", { className: q.gameLogFileName, children: i.fileName }),
                              }),
                              h.jsx("span", { className: q.gameLogFileSize, children: Kr(i.fileSize) }),
                              h.jsx("span", {
                                className: q.gameLogFileTime,
                                children: Rt(i.fileTime).format("YYYY-MM-DD HH:mm"),
                              }),
                            ],
                          },
                          i.filePath,
                        ),
                      ),
                    }),
                    !1,
                  ],
                }),
            ],
          }),
          h.jsxs($e, {
            size: 12,
            style: { width: "100%" },
            direction: "vertical",
            children: [
              h.jsxs($e, {
                align: "end",
                children: [
                  h.jsx("p", { className: q.title, children: "联系方式" }),
                  h.jsx("p", { className: q.titleExtra, children: "帮助我们了解更多信息，更快速、精准地解决问题" }),
                ],
              }),
              h.jsxs("div", {
                className: q.infoRow,
                children: [
                  h.jsx("div", {
                    className: q.infoCol,
                    children: h.jsx(ot, {
                      size: "small",
                      placeholder: "电话（选填）",
                      value: t.mobile_phone,
                      onChange: (i) => N("mobile_phone", i),
                    }),
                  }),
                  h.jsx("div", {
                    className: q.infoCol,
                    children: h.jsx(ot, {
                      size: "small",
                      placeholder: "微信（选填）",
                      value: t.contactInfo_wx,
                      onChange: (i) => N("contactInfo_wx", i),
                    }),
                  }),
                ],
              }),
            ],
          }),
        ],
      })
    );
  }),
  Kr = (e) => {
    if (e === 0) return "0 B";
    const a = ["B", "KB", "MB", "GB"],
      n = 1024,
      t = Math.floor(Math.log(e) / Math.log(n));
    return `${(e / Math.pow(n, t)).toFixed(t > 0 ? 1 : 0)} ${a[t]}`;
  },
  Yr = (e) => {
    (console.log("tdmReportFun==", e), _a({ Para1: e.Para1, Para2: e.Para2 }));
  },
  Zr = "feedback__DWh-k",
  At = { feedback: Zr },
  Eo = () => {
    const e = s.useRef(null),
      [a, n] = s.useState(),
      [t, r] = s.useState(!1),
      [o, c] = s.useState({ title: "提示", content: "错误", show: !1 }),
      [l, f] = s.useState();
    s.useEffect(() => {
      (Da(), p());
    }, []);
    const p = async () => {
        const x = await window.modules.launcherLogin.getUserLoginState();
        n(x);
        const I = new URLSearchParams(window.location.search),
          y = I.get("module") || "";
        if (y) {
          const E = await or(),
            R = { module: y, description: I.get("description") || "", image: E };
          (f(R), console.log("IssueFeedbackContent==", R, JSON.stringify(R)));
        }
      },
      d = async () => {
        try {
          if ((r(!0), event?.preventDefault(), e.current?.setOnceSubmit?.(), !e.current?.validateForm())) return;
          const v = e.current?.getFormValues();
          if (
            (console.log("handleSubmit values:", v, JSON.stringify(v)),
            v?.images?.some(({ status: j, thumbUrl: m, url: T }) => j !== "done" || !m || !T))
          ) {
            console.log("图片正在上传");
            return;
          }
          if (!v) {
            g({ Para1: !1, Para2: -2, Para3: !1, Para5: !1 });
            return;
          }
          const I = await wa.getInstance(),
            y = await I.uploadIssueFeedbackFile(a, v);
          if (!y?.url)
            throw (
              g(
                { Para1: !1, Para2: y?.ret || y?.ret || -3, Para3: !!v?.images?.length, Para5: !!v?.includeLog },
                "反馈信息上传失败，请重试",
              ),
              new Error("反馈信息上传失败")
            );
          const E = await Promise.all(
              v.images?.filter((j) => !!j.url).map((j) => I.replaceHostToCDN(j.url || "")) || [],
            ),
            R =
              !y.url.startsWith("https") && !y.url.startsWith("http")
                ? await I.replaceHostToCDN(`https://${y.url}`)
                : await I.replaceHostToCDN(y.url),
            C = await I.aiSeeFeedbacks(
              { message: v.description, moduleName: v.module, img: E, attach: [R] },
              a?.loginInfo?.openid,
              a?.loginInfo?.userName,
              v,
            );
          if (!C || C?.errcode !== 0 || !C?.data)
            throw (
              g(
                { Para1: !1, Para2: C?.errcode || -3, Para3: !!v?.images?.length, Para5: !!v?.includeLog },
                "反馈信息上传失败，请重试",
              ),
              new Error("反馈信息上传失败")
            );
          (Aa({ message: "反馈已提交" }),
            await g({ Para1: !0, Para2: 0, Para3: !!v?.images?.length, Para5: !!v?.includeLog }),
            _t());
        } catch (v) {
          console.error("问题反馈提交异常:", v, JSON.stringify(v));
        } finally {
          r(!1);
        }
      },
      g = async (v, x) => {
        (x && c({ show: !0, title: "问题反馈失败", content: x }), await Jr(v));
      },
      w = () => {
        c({ ...o, show: !1 });
      };
    return h.jsxs(fa, {
      className: At.feedback,
      onModalCancel: _t,
      loading: t,
      closeIcon: !0,
      footer: h.jsx(Ot, {
        loading: t,
        type: "primary",
        onClick: () => {
          t || d();
        },
        children: "提交",
      }),
      title: "问题反馈",
      children: [
        h.jsx(Qr, { ref: e, loginState: a, issueFeedbackContent: l, setModalInfo: c }),
        h.jsx(ga, {
          className: At.modalCustom,
          width: 720,
          height: 438,
          mask: !0,
          title: o.title,
          open: o.show,
          onModalCancel: w,
          onCancel: w,
          contentType: "info",
          footer: h.jsx(Ot, { type: "primary", onClick: w, children: "确定" }),
          children: o.content,
        }),
      ],
    });
  },
  Jr = async (e) => {
    (console.log("tdmReportFun==", e),
      await Ta({ Para1: e?.Para1, Para2: e?.Para2, Para3: e?.Para3, Para5: e?.Para5 }));
  };
export { Eo as FeedbackWindow, Eo as default };
