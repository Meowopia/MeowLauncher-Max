import {
  b8 as $e,
  R as Se,
  m as d,
  q as ye,
  u as P,
  r as q,
  bg as te,
  aZ as D,
  x as xe,
  D as ne,
  f as z,
  c as re,
  k as we,
  o as ke,
  e as Q,
  b6 as Ie,
  F as Oe,
  z as W,
} from "./tailwind-DQtP6n5j.js";
import { d as oe, g as ie, T as Ee, t as Me, v as Re, q as Pe } from "./index-BbZvsS9U.js";
import { u as je, c as ze, d as Ne } from "./index-CvhCrDcB.js";
import { a as ae, r as Be, u as X, p as De, I as He, K as Z, R as Le } from "./index-CzrgshKH.js";
import { g as se, m as le, u as ce } from "./index-WCnLFWUe.js";
const Te = (e, t) => {
    typeof e?.addEventListener < "u"
      ? e.addEventListener("change", t)
      : typeof e?.addListener < "u" && e.addListener(t);
  },
  _e = (e, t) => {
    typeof e?.removeEventListener < "u"
      ? e.removeEventListener("change", t)
      : typeof e?.removeListener < "u" && e.removeListener(t);
  },
  T = ["xxl", "xl", "lg", "md", "sm", "xs"],
  Ae = (e) => ({
    xs: `(max-width: ${e.screenXSMax}px)`,
    sm: `(min-width: ${e.screenSM}px)`,
    md: `(min-width: ${e.screenMD}px)`,
    lg: `(min-width: ${e.screenLG}px)`,
    xl: `(min-width: ${e.screenXL}px)`,
    xxl: `(min-width: ${e.screenXXL}px)`,
  }),
  Ge = (e) => {
    const t = e,
      o = [].concat(T).reverse();
    return (
      o.forEach((n, r) => {
        const i = n.toUpperCase(),
          l = `screen${i}Min`,
          a = `screen${i}`;
        if (!(t[l] <= t[a])) throw new Error(`${l}<=${a} fails : !(${t[l]}<=${t[a]})`);
        if (r < o.length - 1) {
          const s = `screen${i}Max`;
          if (!(t[a] <= t[s])) throw new Error(`${a}<=${s} fails : !(${t[a]}<=${t[s]})`);
          const p = `screen${o[r + 1].toUpperCase()}Min`;
          if (!(t[s] <= t[p])) throw new Error(`${s}<=${p} fails : !(${t[s]}<=${t[p]})`);
        }
      }),
      e
    );
  },
  qe = () => {
    const [, e] = $e(),
      t = Ae(Ge(e));
    return Se.useMemo(() => {
      const o = new Map();
      let n = -1,
        r = {};
      return {
        responsiveMap: t,
        matchHandlers: {},
        dispatch(i) {
          return ((r = i), o.forEach((l) => l(r)), o.size >= 1);
        },
        subscribe(i) {
          return (o.size || this.register(), (n += 1), o.set(n, i), i(r), n);
        },
        unsubscribe(i) {
          (o.delete(i), o.size || this.unregister());
        },
        register() {
          Object.entries(t).forEach(([i, l]) => {
            const a = ({ matches: c }) => {
                this.dispatch(Object.assign(Object.assign({}, r), { [i]: c }));
              },
              s = window.matchMedia(l);
            (Te(s, a), (this.matchHandlers[l] = { mql: s, listener: a }), a(s));
          });
        },
        unregister() {
          (Object.values(t).forEach((i) => {
            const l = this.matchHandlers[i];
            _e(l?.mql, l?.listener);
          }),
            o.clear());
        },
      };
    }, [e]);
  };
function We(e = !0, t = {}) {
  const o = d.useRef(t),
    n = je(),
    r = qe();
  return (
    ye(() => {
      const i = r.subscribe((l) => {
        ((o.current = l), e && n());
      });
      return () => r.unsubscribe(i);
    }, []),
    o.current
  );
}
const de = d.createContext(null),
  Ve = de.Provider,
  ue = d.createContext(null),
  Fe = ue.Provider,
  Xe = (e) => {
    const { componentCls: t, antCls: o } = e,
      n = `${t}-group`;
    return {
      [n]: Object.assign(Object.assign({}, q(e)), {
        display: "inline-block",
        fontSize: 0,
        [`&${n}-rtl`]: { direction: "rtl" },
        [`&${n}-block`]: { display: "flex" },
        [`${o}-badge ${o}-badge-count`]: { zIndex: 1 },
        [`> ${o}-badge:not(:first-child) > ${o}-button-wrapper`]: { borderInlineStart: "none" },
      }),
    };
  },
  Ue = (e) => {
    const {
        componentCls: t,
        wrapperMarginInlineEnd: o,
        colorPrimary: n,
        radioSize: r,
        motionDurationSlow: i,
        motionDurationMid: l,
        motionEaseInOutCirc: a,
        colorBgContainer: s,
        colorBorder: c,
        lineWidth: p,
        colorBgContainerDisabled: v,
        colorTextDisabled: w,
        paddingXS: $,
        dotColorDisabled: I,
        lineType: u,
        radioColor: m,
        radioBgColor: h,
        calc: b,
      } = e,
      C = `${t}-inner`,
      O = b(r).sub(b(4).mul(2)),
      f = b(1).mul(r).equal({ unit: !0 });
    return {
      [`${t}-wrapper`]: Object.assign(Object.assign({}, q(e)), {
        display: "inline-flex",
        alignItems: "baseline",
        marginInlineStart: 0,
        marginInlineEnd: o,
        cursor: "pointer",
        "&:last-child": { marginInlineEnd: 0 },
        [`&${t}-wrapper-rtl`]: { direction: "rtl" },
        "&-disabled": { cursor: "not-allowed", color: e.colorTextDisabled },
        "&::after": { display: "inline-block", width: 0, overflow: "hidden", content: '"\\a0"' },
        "&-block": { flex: 1, justifyContent: "center" },
        [`${t}-checked::after`]: {
          position: "absolute",
          insetBlockStart: 0,
          insetInlineStart: 0,
          width: "100%",
          height: "100%",
          border: `${P(p)} ${u} ${n}`,
          borderRadius: "50%",
          visibility: "hidden",
          opacity: 0,
          content: '""',
        },
        [t]: Object.assign(Object.assign({}, q(e)), {
          position: "relative",
          display: "inline-block",
          outline: "none",
          cursor: "pointer",
          alignSelf: "center",
          borderRadius: "50%",
        }),
        [`${t}-wrapper:hover &,
        &:hover ${C}`]: { borderColor: n },
        [`${t}-input:focus-visible + ${C}`]: te(e),
        [`${t}:hover::after, ${t}-wrapper:hover &::after`]: { visibility: "visible" },
        [`${t}-inner`]: {
          "&::after": {
            boxSizing: "border-box",
            position: "absolute",
            insetBlockStart: "50%",
            insetInlineStart: "50%",
            display: "block",
            width: f,
            height: f,
            marginBlockStart: b(1).mul(r).div(-2).equal({ unit: !0 }),
            marginInlineStart: b(1).mul(r).div(-2).equal({ unit: !0 }),
            backgroundColor: m,
            borderBlockStart: 0,
            borderInlineStart: 0,
            borderRadius: f,
            transform: "scale(0)",
            opacity: 0,
            transition: `all ${i} ${a}`,
            content: '""',
          },
          boxSizing: "border-box",
          position: "relative",
          insetBlockStart: 0,
          insetInlineStart: 0,
          display: "block",
          width: f,
          height: f,
          backgroundColor: s,
          borderColor: c,
          borderStyle: "solid",
          borderWidth: p,
          borderRadius: "50%",
          transition: `all ${l}`,
        },
        [`${t}-input`]: { position: "absolute", inset: 0, zIndex: 1, cursor: "pointer", opacity: 0 },
        [`${t}-checked`]: {
          [C]: {
            borderColor: n,
            backgroundColor: h,
            "&::after": {
              transform: `scale(${e.calc(e.dotSize).div(r).equal()})`,
              opacity: 1,
              transition: `all ${i} ${a}`,
            },
          },
        },
        [`${t}-disabled`]: {
          cursor: "not-allowed",
          [C]: { backgroundColor: v, borderColor: c, cursor: "not-allowed", "&::after": { backgroundColor: I } },
          [`${t}-input`]: { cursor: "not-allowed" },
          [`${t}-disabled + span`]: { color: w, cursor: "not-allowed" },
          [`&${t}-checked`]: { [C]: { "&::after": { transform: `scale(${b(O).div(r).equal()})` } } },
        },
        [`span${t} + *`]: { paddingInlineStart: $, paddingInlineEnd: $ },
      }),
    };
  },
  Ke = (e) => {
    const {
      buttonColor: t,
      controlHeight: o,
      componentCls: n,
      lineWidth: r,
      lineType: i,
      colorBorder: l,
      motionDurationMid: a,
      buttonPaddingInline: s,
      fontSize: c,
      buttonBg: p,
      fontSizeLG: v,
      controlHeightLG: w,
      controlHeightSM: $,
      paddingXS: I,
      borderRadius: u,
      borderRadiusSM: m,
      borderRadiusLG: h,
      buttonCheckedBg: b,
      buttonSolidCheckedColor: C,
      colorTextDisabled: x,
      colorBgContainerDisabled: O,
      buttonCheckedBgDisabled: f,
      buttonCheckedColorDisabled: R,
      colorPrimary: S,
      colorPrimaryHover: y,
      colorPrimaryActive: g,
      buttonSolidCheckedBg: k,
      buttonSolidCheckedHoverBg: N,
      buttonSolidCheckedActiveBg: j,
      calc: E,
    } = e;
    return {
      [`${n}-button-wrapper`]: {
        position: "relative",
        display: "inline-block",
        height: o,
        margin: 0,
        paddingInline: s,
        paddingBlock: 0,
        color: t,
        fontSize: c,
        lineHeight: P(E(o).sub(E(r).mul(2)).equal()),
        background: p,
        border: `${P(r)} ${i} ${l}`,
        borderBlockStartWidth: E(r).add(0.02).equal(),
        borderInlineEndWidth: r,
        cursor: "pointer",
        transition: [`color ${a}`, `background ${a}`, `box-shadow ${a}`].join(","),
        a: { color: t },
        [`> ${n}-button`]: {
          position: "absolute",
          insetBlockStart: 0,
          insetInlineStart: 0,
          zIndex: -1,
          width: "100%",
          height: "100%",
        },
        "&:not(:last-child)": { marginInlineEnd: E(r).mul(-1).equal() },
        "&:first-child": { borderInlineStart: `${P(r)} ${i} ${l}`, borderStartStartRadius: u, borderEndStartRadius: u },
        "&:last-child": { borderStartEndRadius: u, borderEndEndRadius: u },
        "&:first-child:last-child": { borderRadius: u },
        [`${n}-group-large &`]: {
          height: w,
          fontSize: v,
          lineHeight: P(E(w).sub(E(r).mul(2)).equal()),
          "&:first-child": { borderStartStartRadius: h, borderEndStartRadius: h },
          "&:last-child": { borderStartEndRadius: h, borderEndEndRadius: h },
        },
        [`${n}-group-small &`]: {
          height: $,
          paddingInline: E(I).sub(r).equal(),
          paddingBlock: 0,
          lineHeight: P(E($).sub(E(r).mul(2)).equal()),
          "&:first-child": { borderStartStartRadius: m, borderEndStartRadius: m },
          "&:last-child": { borderStartEndRadius: m, borderEndEndRadius: m },
        },
        "&:hover": { position: "relative", color: S },
        "&:has(:focus-visible)": te(e),
        [`${n}-inner, input[type='checkbox'], input[type='radio']`]: {
          width: 0,
          height: 0,
          opacity: 0,
          pointerEvents: "none",
        },
        [`&-checked:not(${n}-button-wrapper-disabled)`]: {
          zIndex: 1,
          color: S,
          background: b,
          borderColor: S,
          "&::before": { backgroundColor: S },
          "&:first-child": { borderColor: S },
          "&:hover": { color: y, borderColor: y, "&::before": { backgroundColor: y } },
          "&:active": { color: g, borderColor: g, "&::before": { backgroundColor: g } },
        },
        [`${n}-group-solid &-checked:not(${n}-button-wrapper-disabled)`]: {
          color: C,
          background: k,
          borderColor: k,
          "&:hover": { color: C, background: N, borderColor: N },
          "&:active": { color: C, background: j, borderColor: j },
        },
        "&-disabled": {
          color: x,
          backgroundColor: O,
          borderColor: l,
          cursor: "not-allowed",
          "&:first-child, &:hover": { color: x, backgroundColor: O, borderColor: l },
        },
        [`&-disabled${n}-button-wrapper-checked`]: { color: R, backgroundColor: f, borderColor: l, boxShadow: "none" },
        "&-block": { flex: 1, textAlign: "center" },
      },
    };
  },
  Je = (e) => {
    const {
        wireframe: t,
        padding: o,
        marginXS: n,
        lineWidth: r,
        fontSizeLG: i,
        colorText: l,
        colorBgContainer: a,
        colorTextDisabled: s,
        controlItemBgActiveDisabled: c,
        colorTextLightSolid: p,
        colorPrimary: v,
        colorPrimaryHover: w,
        colorPrimaryActive: $,
        colorWhite: I,
      } = e,
      u = 4,
      m = i,
      h = t ? m - u * 2 : m - (u + r) * 2;
    return {
      radioSize: m,
      dotSize: h,
      dotColorDisabled: s,
      buttonSolidCheckedColor: p,
      buttonSolidCheckedBg: v,
      buttonSolidCheckedHoverBg: w,
      buttonSolidCheckedActiveBg: $,
      buttonBg: a,
      buttonCheckedBg: a,
      buttonColor: l,
      buttonCheckedBgDisabled: c,
      buttonCheckedColorDisabled: s,
      buttonPaddingInline: o - r,
      wrapperMarginInlineEnd: n,
      radioColor: t ? v : I,
      radioBgColor: t ? a : v,
    };
  },
  he = se(
    "Radio",
    (e) => {
      const { controlOutline: t, controlOutlineWidth: o } = e,
        n = `0 0 0 ${P(o)} ${t}`,
        i = le(e, { radioFocusShadow: n, radioButtonFocusShadow: n });
      return [Xe(i), Ue(i), Ke(i)];
    },
    Je,
    { unitless: { radioSize: !0, dotSize: !0 } },
  );
var Qe = function (e, t) {
  var o = {};
  for (var n in e) Object.prototype.hasOwnProperty.call(e, n) && t.indexOf(n) < 0 && (o[n] = e[n]);
  if (e != null && typeof Object.getOwnPropertySymbols == "function")
    for (var r = 0, n = Object.getOwnPropertySymbols(e); r < n.length; r++)
      t.indexOf(n[r]) < 0 && Object.prototype.propertyIsEnumerable.call(e, n[r]) && (o[n[r]] = e[n[r]]);
  return o;
};
const Ze = (e, t) => {
    var o, n;
    const r = d.useContext(de),
      i = d.useContext(ue),
      { getPrefixCls: l, direction: a, radio: s } = d.useContext(D),
      c = d.useRef(null),
      p = xe(t, c),
      { isFormItemInput: v } = d.useContext(oe),
      w = (A) => {
        var H, L;
        ((H = e.onChange) === null || H === void 0 || H.call(e, A),
          (L = r?.onChange) === null || L === void 0 || L.call(r, A));
      },
      { prefixCls: $, className: I, rootClassName: u, children: m, style: h, title: b } = e,
      C = Qe(e, ["prefixCls", "className", "rootClassName", "children", "style", "title"]),
      x = l("radio", $),
      O = (r?.optionType || i) === "button",
      f = O ? `${x}-button` : x,
      R = ae(x),
      [S, y, g] = he(x, R),
      k = Object.assign({}, C),
      N = d.useContext(ne);
    (r &&
      ((k.name = r.name),
      (k.onChange = w),
      (k.checked = e.value === r.value),
      (k.disabled = (o = k.disabled) !== null && o !== void 0 ? o : r.disabled)),
      (k.disabled = (n = k.disabled) !== null && n !== void 0 ? n : N));
    const j = z(
        `${f}-wrapper`,
        {
          [`${f}-wrapper-checked`]: k.checked,
          [`${f}-wrapper-disabled`]: k.disabled,
          [`${f}-wrapper-rtl`]: a === "rtl",
          [`${f}-wrapper-in-form-item`]: v,
          [`${f}-wrapper-block`]: !!r?.block,
        },
        s?.className,
        I,
        u,
        y,
        g,
        R,
      ),
      [E, B] = ze(k.onClick);
    return S(
      d.createElement(
        ie,
        { component: "Radio", disabled: k.disabled },
        d.createElement(
          "label",
          {
            className: j,
            style: Object.assign(Object.assign({}, s?.style), h),
            onMouseEnter: e.onMouseEnter,
            onMouseLeave: e.onMouseLeave,
            title: b,
            onClick: E,
          },
          d.createElement(
            Ne,
            Object.assign({}, k, {
              className: z(k.className, { [Ee]: !O }),
              type: "radio",
              prefixCls: f,
              ref: p,
              onClick: B,
            }),
          ),
          m !== void 0 ? d.createElement("span", { className: `${f}-label` }, m) : null,
        ),
      ),
    );
  },
  V = d.forwardRef(Ze);
function Ye(e) {
  return e === void 0 || e === !1 ? [] : Array.isArray(e) ? e : [e];
}
function et(e) {
  return Ye(e).join("_");
}
const tt = d.forwardRef((e, t) => {
    const { getPrefixCls: o, direction: n } = d.useContext(D),
      { name: r } = d.useContext(oe),
      i = Be(et(r)),
      {
        prefixCls: l,
        className: a,
        rootClassName: s,
        options: c,
        buttonStyle: p = "outline",
        disabled: v,
        children: w,
        size: $,
        style: I,
        id: u,
        optionType: m,
        name: h = i,
        defaultValue: b,
        value: C,
        block: x = !1,
        onChange: O,
        onMouseEnter: f,
        onMouseLeave: R,
        onFocus: S,
        onBlur: y,
      } = e,
      [g, k] = X(b, { value: C }),
      N = d.useCallback(
        (M) => {
          const ve = g,
            J = M.target.value;
          ("value" in e || k(J), J !== ve && O?.(M));
        },
        [g, k, O],
      ),
      j = o("radio", l),
      E = `${j}-group`,
      B = ae(j),
      [A, H, L] = he(j, B);
    let U = w;
    c &&
      c.length > 0 &&
      (U = c.map((M) =>
        typeof M == "string" || typeof M == "number"
          ? d.createElement(V, { key: M.toString(), prefixCls: j, disabled: v, value: M, checked: g === M }, M)
          : d.createElement(
              V,
              {
                key: `radio-group-value-options-${M.value}`,
                prefixCls: j,
                disabled: M.disabled || v,
                value: M.value,
                checked: g === M.value,
                title: M.title,
                style: M.style,
                className: M.className,
                id: M.id,
                required: M.required,
              },
              M.label,
            ),
      ));
    const K = ce($),
      me = z(E, `${E}-${p}`, { [`${E}-${K}`]: K, [`${E}-rtl`]: n === "rtl", [`${E}-block`]: x }, a, s, H, L, B),
      Ce = d.useMemo(
        () => ({ onChange: N, value: g, disabled: v, name: h, optionType: m, block: x }),
        [N, g, v, h, m, x],
      );
    return A(
      d.createElement(
        "div",
        Object.assign({}, De(e, { aria: !0, data: !0 }), {
          className: me,
          style: I,
          onMouseEnter: f,
          onMouseLeave: R,
          onFocus: S,
          onBlur: y,
          id: u,
          ref: t,
        }),
        d.createElement(Ve, { value: Ce }, U),
      ),
    );
  }),
  nt = d.memo(tt);
var rt = function (e, t) {
  var o = {};
  for (var n in e) Object.prototype.hasOwnProperty.call(e, n) && t.indexOf(n) < 0 && (o[n] = e[n]);
  if (e != null && typeof Object.getOwnPropertySymbols == "function")
    for (var r = 0, n = Object.getOwnPropertySymbols(e); r < n.length; r++)
      t.indexOf(n[r]) < 0 && Object.prototype.propertyIsEnumerable.call(e, n[r]) && (o[n[r]] = e[n[r]]);
  return o;
};
const ot = (e, t) => {
    const { getPrefixCls: o } = d.useContext(D),
      { prefixCls: n } = e,
      r = rt(e, ["prefixCls"]),
      i = o("radio", n);
    return d.createElement(
      Fe,
      { value: "button" },
      d.createElement(V, Object.assign({ prefixCls: i }, r, { type: "radio", ref: t })),
    );
  },
  it = d.forwardRef(ot),
  _ = V;
_.Button = it;
_.Group = nt;
_.__ANT_RADIO = !0;
const ge = d.createContext({});
var at = function (e, t) {
  var o = {};
  for (var n in e) Object.prototype.hasOwnProperty.call(e, n) && t.indexOf(n) < 0 && (o[n] = e[n]);
  if (e != null && typeof Object.getOwnPropertySymbols == "function")
    for (var r = 0, n = Object.getOwnPropertySymbols(e); r < n.length; r++)
      t.indexOf(n[r]) < 0 && Object.prototype.propertyIsEnumerable.call(e, n[r]) && (o[n[r]] = e[n[r]]);
  return o;
};
function Y(e) {
  return typeof e == "number" ? `${e} ${e} auto` : /^\d+(\.\d+)?(px|em|rem|%)$/.test(e) ? `0 0 ${e}` : e;
}
const st = ["xs", "sm", "md", "lg", "xl", "xxl"],
  Dt = d.forwardRef((e, t) => {
    const { getPrefixCls: o, direction: n } = d.useContext(D),
      { gutter: r, wrap: i } = d.useContext(ge),
      {
        prefixCls: l,
        span: a,
        order: s,
        offset: c,
        push: p,
        pull: v,
        className: w,
        children: $,
        flex: I,
        style: u,
      } = e,
      m = at(e, ["prefixCls", "span", "order", "offset", "push", "pull", "className", "children", "flex", "style"]),
      h = o("col", l),
      [b, C, x] = Me(h),
      O = {};
    let f = {};
    st.forEach((y) => {
      let g = {};
      const k = e[y];
      (typeof k == "number" ? (g.span = k) : typeof k == "object" && (g = k || {}),
        delete m[y],
        (f = Object.assign(Object.assign({}, f), {
          [`${h}-${y}-${g.span}`]: g.span !== void 0,
          [`${h}-${y}-order-${g.order}`]: g.order || g.order === 0,
          [`${h}-${y}-offset-${g.offset}`]: g.offset || g.offset === 0,
          [`${h}-${y}-push-${g.push}`]: g.push || g.push === 0,
          [`${h}-${y}-pull-${g.pull}`]: g.pull || g.pull === 0,
          [`${h}-rtl`]: n === "rtl",
        })),
        g.flex && ((f[`${h}-${y}-flex`] = !0), (O[`--${h}-${y}-flex`] = Y(g.flex))));
    });
    const R = z(
        h,
        {
          [`${h}-${a}`]: a !== void 0,
          [`${h}-order-${s}`]: s,
          [`${h}-offset-${c}`]: c,
          [`${h}-push-${p}`]: p,
          [`${h}-pull-${v}`]: v,
        },
        w,
        f,
        C,
        x,
      ),
      S = {};
    if (r && r[0] > 0) {
      const y = r[0] / 2;
      ((S.paddingLeft = y), (S.paddingRight = y));
    }
    return (
      I && ((S.flex = Y(I)), i === !1 && !S.minWidth && (S.minWidth = 0)),
      b(
        d.createElement(
          "div",
          Object.assign({}, m, {
            style: Object.assign(Object.assign(Object.assign({}, S), u), O),
            className: R,
            ref: t,
          }),
          $,
        ),
      )
    );
  });
function lt(e, t) {
  const o = [void 0, void 0],
    n = Array.isArray(e) ? e : [e, void 0],
    r = t || { xs: !0, sm: !0, md: !0, lg: !0, xl: !0, xxl: !0 };
  return (
    n.forEach((i, l) => {
      if (typeof i == "object" && i !== null)
        for (let a = 0; a < T.length; a++) {
          const s = T[a];
          if (r[s] && i[s] !== void 0) {
            o[l] = i[s];
            break;
          }
        }
      else o[l] = i;
    }),
    o
  );
}
var ct = function (e, t) {
  var o = {};
  for (var n in e) Object.prototype.hasOwnProperty.call(e, n) && t.indexOf(n) < 0 && (o[n] = e[n]);
  if (e != null && typeof Object.getOwnPropertySymbols == "function")
    for (var r = 0, n = Object.getOwnPropertySymbols(e); r < n.length; r++)
      t.indexOf(n[r]) < 0 && Object.prototype.propertyIsEnumerable.call(e, n[r]) && (o[n[r]] = e[n[r]]);
  return o;
};
function ee(e, t) {
  const [o, n] = d.useState(typeof e == "string" ? e : ""),
    r = () => {
      if ((typeof e == "string" && n(e), typeof e == "object"))
        for (let i = 0; i < T.length; i++) {
          const l = T[i];
          if (!t || !t[l]) continue;
          const a = e[l];
          if (a !== void 0) {
            n(a);
            return;
          }
        }
    };
  return (
    d.useEffect(() => {
      r();
    }, [JSON.stringify(e), t]),
    o
  );
}
const Ht = d.forwardRef((e, t) => {
  const { prefixCls: o, justify: n, align: r, className: i, style: l, children: a, gutter: s = 0, wrap: c } = e,
    p = ct(e, ["prefixCls", "justify", "align", "className", "style", "children", "gutter", "wrap"]),
    { getPrefixCls: v, direction: w } = d.useContext(D),
    $ = We(!0, null),
    I = ee(r, $),
    u = ee(n, $),
    m = v("row", o),
    [h, b, C] = Re(m),
    x = lt(s, $),
    O = z(m, { [`${m}-no-wrap`]: c === !1, [`${m}-${u}`]: u, [`${m}-${I}`]: I, [`${m}-rtl`]: w === "rtl" }, i, b, C),
    f = {},
    R = x[0] != null && x[0] > 0 ? x[0] / -2 : void 0;
  R && ((f.marginLeft = R), (f.marginRight = R));
  const [S, y] = x;
  f.rowGap = y;
  const g = d.useMemo(() => ({ gutter: [S, y], wrap: c }), [S, y, c]);
  return h(
    d.createElement(
      ge.Provider,
      { value: g },
      d.createElement(
        "div",
        Object.assign({}, p, { className: O, style: Object.assign(Object.assign({}, f), l), ref: t }),
        a,
      ),
    ),
  );
});
var dt = {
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
            d: "M623.6 316.7C593.6 290.4 554 276 512 276s-81.6 14.5-111.6 40.7C369.2 344 352 380.7 352 420v7.6c0 4.4 3.6 8 8 8h48c4.4 0 8-3.6 8-8V420c0-44.1 43.1-80 96-80s96 35.9 96 80c0 31.1-22 59.6-56.1 72.7-21.2 8.1-39.2 22.3-52.1 40.9-13.1 19-19.9 41.8-19.9 64.9V620c0 4.4 3.6 8 8 8h48c4.4 0 8-3.6 8-8v-22.7a48.3 48.3 0 0130.9-44.8c59-22.7 97.1-74.7 97.1-132.5.1-39.3-17.1-76-48.3-103.3zM472 732a40 40 0 1080 0 40 40 0 10-80 0z",
          },
        },
      ],
    },
    name: "question-circle",
    theme: "outlined",
  },
  ut = function (t, o) {
    return d.createElement(He, re({}, t, { ref: o, icon: dt }));
  },
  Lt = d.forwardRef(ut),
  ht = [
    "prefixCls",
    "className",
    "checked",
    "defaultChecked",
    "disabled",
    "loadingIcon",
    "checkedChildren",
    "unCheckedChildren",
    "onClick",
    "onChange",
    "onKeyDown",
  ],
  be = d.forwardRef(function (e, t) {
    var o,
      n = e.prefixCls,
      r = n === void 0 ? "rc-switch" : n,
      i = e.className,
      l = e.checked,
      a = e.defaultChecked,
      s = e.disabled,
      c = e.loadingIcon,
      p = e.checkedChildren,
      v = e.unCheckedChildren,
      w = e.onClick,
      $ = e.onChange,
      I = e.onKeyDown,
      u = we(e, ht),
      m = X(!1, { value: l, defaultValue: a }),
      h = ke(m, 2),
      b = h[0],
      C = h[1];
    function x(S, y) {
      var g = b;
      return (s || ((g = S), C(g), $?.(g, y)), g);
    }
    function O(S) {
      (S.which === Z.LEFT ? x(!1, S) : S.which === Z.RIGHT && x(!0, S), I?.(S));
    }
    function f(S) {
      var y = x(!b, S);
      w?.(y, S);
    }
    var R = z(r, i, ((o = {}), Q(o, "".concat(r, "-checked"), b), Q(o, "".concat(r, "-disabled"), s), o));
    return d.createElement(
      "button",
      re({}, u, {
        type: "button",
        role: "switch",
        "aria-checked": b,
        disabled: s,
        className: R,
        ref: t,
        onKeyDown: O,
        onClick: f,
      }),
      c,
      d.createElement(
        "span",
        { className: "".concat(r, "-inner") },
        d.createElement("span", { className: "".concat(r, "-inner-checked") }, p),
        d.createElement("span", { className: "".concat(r, "-inner-unchecked") }, v),
      ),
    );
  });
be.displayName = "Switch";
const gt = (e) => {
    const {
        componentCls: t,
        trackHeightSM: o,
        trackPadding: n,
        trackMinWidthSM: r,
        innerMinMarginSM: i,
        innerMaxMarginSM: l,
        handleSizeSM: a,
        calc: s,
      } = e,
      c = `${t}-inner`,
      p = P(s(a).add(s(n).mul(2)).equal()),
      v = P(s(l).mul(2).equal());
    return {
      [t]: {
        [`&${t}-small`]: {
          minWidth: r,
          height: o,
          lineHeight: P(o),
          [`${t}-inner`]: {
            paddingInlineStart: l,
            paddingInlineEnd: i,
            [`${c}-checked, ${c}-unchecked`]: { minHeight: o },
            [`${c}-checked`]: {
              marginInlineStart: `calc(-100% + ${p} - ${v})`,
              marginInlineEnd: `calc(100% - ${p} + ${v})`,
            },
            [`${c}-unchecked`]: { marginTop: s(o).mul(-1).equal(), marginInlineStart: 0, marginInlineEnd: 0 },
          },
          [`${t}-handle`]: { width: a, height: a },
          [`${t}-loading-icon`]: {
            top: s(s(a).sub(e.switchLoadingIconSize)).div(2).equal(),
            fontSize: e.switchLoadingIconSize,
          },
          [`&${t}-checked`]: {
            [`${t}-inner`]: {
              paddingInlineStart: i,
              paddingInlineEnd: l,
              [`${c}-checked`]: { marginInlineStart: 0, marginInlineEnd: 0 },
              [`${c}-unchecked`]: {
                marginInlineStart: `calc(100% - ${p} + ${v})`,
                marginInlineEnd: `calc(-100% + ${p} - ${v})`,
              },
            },
            [`${t}-handle`]: { insetInlineStart: `calc(100% - ${P(s(a).add(n).equal())})` },
          },
          [`&:not(${t}-disabled):active`]: {
            [`&:not(${t}-checked) ${c}`]: {
              [`${c}-unchecked`]: {
                marginInlineStart: s(e.marginXXS).div(2).equal(),
                marginInlineEnd: s(e.marginXXS).mul(-1).div(2).equal(),
              },
            },
            [`&${t}-checked ${c}`]: {
              [`${c}-checked`]: {
                marginInlineStart: s(e.marginXXS).mul(-1).div(2).equal(),
                marginInlineEnd: s(e.marginXXS).div(2).equal(),
              },
            },
          },
        },
      },
    };
  },
  bt = (e) => {
    const { componentCls: t, handleSize: o, calc: n } = e;
    return {
      [t]: {
        [`${t}-loading-icon${e.iconCls}`]: {
          position: "relative",
          top: n(n(o).sub(e.fontSize)).div(2).equal(),
          color: e.switchLoadingIconColor,
          verticalAlign: "top",
        },
        [`&${t}-checked ${t}-loading-icon`]: { color: e.switchColor },
      },
    };
  },
  ft = (e) => {
    const { componentCls: t, trackPadding: o, handleBg: n, handleShadow: r, handleSize: i, calc: l } = e,
      a = `${t}-handle`;
    return {
      [t]: {
        [a]: {
          position: "absolute",
          top: o,
          insetInlineStart: o,
          width: i,
          height: i,
          transition: `all ${e.switchDuration} ease-in-out`,
          "&::before": {
            position: "absolute",
            top: 0,
            insetInlineEnd: 0,
            bottom: 0,
            insetInlineStart: 0,
            backgroundColor: n,
            borderRadius: l(i).div(2).equal(),
            boxShadow: r,
            transition: `all ${e.switchDuration} ease-in-out`,
            content: '""',
          },
        },
        [`&${t}-checked ${a}`]: { insetInlineStart: `calc(100% - ${P(l(i).add(o).equal())})` },
        [`&:not(${t}-disabled):active`]: {
          [`${a}::before`]: { insetInlineEnd: e.switchHandleActiveInset, insetInlineStart: 0 },
          [`&${t}-checked ${a}::before`]: { insetInlineEnd: 0, insetInlineStart: e.switchHandleActiveInset },
        },
      },
    };
  },
  pt = (e) => {
    const {
        componentCls: t,
        trackHeight: o,
        trackPadding: n,
        innerMinMargin: r,
        innerMaxMargin: i,
        handleSize: l,
        calc: a,
      } = e,
      s = `${t}-inner`,
      c = P(a(l).add(a(n).mul(2)).equal()),
      p = P(a(i).mul(2).equal());
    return {
      [t]: {
        [s]: {
          display: "block",
          overflow: "hidden",
          borderRadius: 100,
          height: "100%",
          paddingInlineStart: i,
          paddingInlineEnd: r,
          transition: `padding-inline-start ${e.switchDuration} ease-in-out, padding-inline-end ${e.switchDuration} ease-in-out`,
          [`${s}-checked, ${s}-unchecked`]: {
            display: "block",
            color: e.colorTextLightSolid,
            fontSize: e.fontSizeSM,
            transition: `margin-inline-start ${e.switchDuration} ease-in-out, margin-inline-end ${e.switchDuration} ease-in-out`,
            pointerEvents: "none",
            minHeight: o,
          },
          [`${s}-checked`]: {
            marginInlineStart: `calc(-100% + ${c} - ${p})`,
            marginInlineEnd: `calc(100% - ${c} + ${p})`,
          },
          [`${s}-unchecked`]: { marginTop: a(o).mul(-1).equal(), marginInlineStart: 0, marginInlineEnd: 0 },
        },
        [`&${t}-checked ${s}`]: {
          paddingInlineStart: r,
          paddingInlineEnd: i,
          [`${s}-checked`]: { marginInlineStart: 0, marginInlineEnd: 0 },
          [`${s}-unchecked`]: {
            marginInlineStart: `calc(100% - ${c} + ${p})`,
            marginInlineEnd: `calc(-100% + ${c} - ${p})`,
          },
        },
        [`&:not(${t}-disabled):active`]: {
          [`&:not(${t}-checked) ${s}`]: {
            [`${s}-unchecked`]: {
              marginInlineStart: a(n).mul(2).equal(),
              marginInlineEnd: a(n).mul(-1).mul(2).equal(),
            },
          },
          [`&${t}-checked ${s}`]: {
            [`${s}-checked`]: { marginInlineStart: a(n).mul(-1).mul(2).equal(), marginInlineEnd: a(n).mul(2).equal() },
          },
        },
      },
    };
  },
  mt = (e) => {
    const { componentCls: t, trackHeight: o, trackMinWidth: n } = e;
    return {
      [t]: Object.assign(
        Object.assign(
          Object.assign(Object.assign({}, q(e)), {
            position: "relative",
            display: "inline-block",
            boxSizing: "border-box",
            minWidth: n,
            height: o,
            lineHeight: P(o),
            verticalAlign: "middle",
            background: e.colorTextQuaternary,
            border: "0",
            borderRadius: 100,
            cursor: "pointer",
            transition: `all ${e.motionDurationMid}`,
            userSelect: "none",
            [`&:hover:not(${t}-disabled)`]: { background: e.colorTextTertiary },
          }),
          Ie(e),
        ),
        {
          [`&${t}-checked`]: {
            background: e.switchColor,
            [`&:hover:not(${t}-disabled)`]: { background: e.colorPrimaryHover },
          },
          [`&${t}-loading, &${t}-disabled`]: {
            cursor: "not-allowed",
            opacity: e.switchDisabledOpacity,
            "*": { boxShadow: "none", cursor: "not-allowed" },
          },
          [`&${t}-rtl`]: { direction: "rtl" },
        },
      ),
    };
  },
  Ct = (e) => {
    const { fontSize: t, lineHeight: o, controlHeight: n, colorWhite: r } = e,
      i = t * o,
      l = n / 2,
      a = 2,
      s = i - a * 2,
      c = l - a * 2;
    return {
      trackHeight: i,
      trackHeightSM: l,
      trackMinWidth: s * 2 + a * 4,
      trackMinWidthSM: c * 2 + a * 2,
      trackPadding: a,
      handleBg: r,
      handleSize: s,
      handleSizeSM: c,
      handleShadow: `0 2px 4px 0 ${new Oe("#00230b").setA(0.2).toRgbString()}`,
      innerMinMargin: s / 2,
      innerMaxMargin: s + a + a * 2,
      innerMinMarginSM: c / 2,
      innerMaxMarginSM: c + a + a * 2,
    };
  },
  vt = se(
    "Switch",
    (e) => {
      const t = le(e, {
        switchDuration: e.motionDurationMid,
        switchColor: e.colorPrimary,
        switchDisabledOpacity: e.opacityLoading,
        switchLoadingIconSize: e.calc(e.fontSizeIcon).mul(0.75).equal(),
        switchLoadingIconColor: `rgba(0, 0, 0, ${e.opacityLoading})`,
        switchHandleActiveInset: "-30%",
      });
      return [mt(t), pt(t), ft(t), bt(t), gt(t)];
    },
    Ct,
  );
var $t = function (e, t) {
  var o = {};
  for (var n in e) Object.prototype.hasOwnProperty.call(e, n) && t.indexOf(n) < 0 && (o[n] = e[n]);
  if (e != null && typeof Object.getOwnPropertySymbols == "function")
    for (var r = 0, n = Object.getOwnPropertySymbols(e); r < n.length; r++)
      t.indexOf(n[r]) < 0 && Object.prototype.propertyIsEnumerable.call(e, n[r]) && (o[n[r]] = e[n[r]]);
  return o;
};
const St = d.forwardRef((e, t) => {
    const {
        prefixCls: o,
        size: n,
        disabled: r,
        loading: i,
        className: l,
        rootClassName: a,
        style: s,
        checked: c,
        value: p,
        defaultChecked: v,
        defaultValue: w,
        onChange: $,
      } = e,
      I = $t(e, [
        "prefixCls",
        "size",
        "disabled",
        "loading",
        "className",
        "rootClassName",
        "style",
        "checked",
        "value",
        "defaultChecked",
        "defaultValue",
        "onChange",
      ]),
      [u, m] = X(!1, { value: c ?? p, defaultValue: v ?? w }),
      { getPrefixCls: h, direction: b, switch: C } = d.useContext(D),
      x = d.useContext(ne),
      O = (r ?? x) || i,
      f = h("switch", o),
      R = d.createElement(
        "div",
        { className: `${f}-handle` },
        i && d.createElement(Le, { className: `${f}-loading-icon` }),
      ),
      [S, y, g] = vt(f),
      k = ce(n),
      N = z(
        C?.className,
        { [`${f}-small`]: k === "small", [`${f}-loading`]: i, [`${f}-rtl`]: b === "rtl" },
        l,
        a,
        y,
        g,
      ),
      j = Object.assign(Object.assign({}, C?.style), s),
      E = (...B) => {
        (m(B[0]), $?.apply(void 0, B));
      };
    return S(
      d.createElement(
        ie,
        { component: "Switch", disabled: O },
        d.createElement(
          be,
          Object.assign({}, I, {
            checked: u,
            onChange: E,
            prefixCls: f,
            className: N,
            style: j,
            disabled: O,
            ref: t,
            loadingIcon: R,
          }),
        ),
      ),
    );
  }),
  fe = St;
fe.__ANT_SWITCH = !0;
function pe(e, t) {
  let o;
  try {
    o = e();
  } catch {
    return;
  }
  return {
    getItem: (r) => {
      var i;
      const l = (s) => (s === null ? null : JSON.parse(s, void 0)),
        a = (i = o.getItem(r)) != null ? i : null;
      return a instanceof Promise ? a.then(l) : l(a);
    },
    setItem: (r, i) => o.setItem(r, JSON.stringify(i, void 0)),
    removeItem: (r) => o.removeItem(r),
  };
}
const F = (e) => (t) => {
    try {
      const o = e(t);
      return o instanceof Promise
        ? o
        : {
            then(n) {
              return F(n)(o);
            },
            catch(n) {
              return this;
            },
          };
    } catch (o) {
      return {
        then(n) {
          return this;
        },
        catch(n) {
          return F(n)(o);
        },
      };
    }
  },
  yt = (e, t) => (o, n, r) => {
    let i = {
        storage: pe(() => localStorage),
        partialize: (u) => u,
        version: 0,
        merge: (u, m) => ({ ...m, ...u }),
        ...t,
      },
      l = !1;
    const a = new Set(),
      s = new Set();
    let c = i.storage;
    if (!c)
      return e(
        (...u) => {
          (console.warn(
            `[zustand persist middleware] Unable to update item '${i.name}', the given storage is currently unavailable.`,
          ),
            o(...u));
        },
        n,
        r,
      );
    const p = () => {
        const u = i.partialize({ ...n() });
        return c.setItem(i.name, { state: u, version: i.version });
      },
      v = r.setState;
    r.setState = (u, m) => (v(u, m), p());
    const w = e((...u) => (o(...u), p()), n, r);
    r.getInitialState = () => w;
    let $;
    const I = () => {
      var u, m;
      if (!c) return;
      ((l = !1),
        a.forEach((b) => {
          var C;
          return b((C = n()) != null ? C : w);
        }));
      const h = ((m = i.onRehydrateStorage) == null ? void 0 : m.call(i, (u = n()) != null ? u : w)) || void 0;
      return F(c.getItem.bind(c))(i.name)
        .then((b) => {
          if (b)
            if (typeof b.version == "number" && b.version !== i.version) {
              if (i.migrate) {
                const C = i.migrate(b.state, b.version);
                return C instanceof Promise ? C.then((x) => [!0, x]) : [!0, C];
              }
              console.error("State loaded from storage couldn't be migrated since no migrate function was provided");
            } else return [!1, b.state];
          return [!1, void 0];
        })
        .then((b) => {
          var C;
          const [x, O] = b;
          if ((($ = i.merge(O, (C = n()) != null ? C : w)), o($, !0), x)) return p();
        })
        .then(() => {
          (h?.($, void 0), ($ = n()), (l = !0), s.forEach((b) => b($)));
        })
        .catch((b) => {
          h?.(void 0, b);
        });
    };
    return (
      (r.persist = {
        setOptions: (u) => {
          ((i = { ...i, ...u }), u.storage && (c = u.storage));
        },
        clearStorage: () => {
          c?.removeItem(i.name);
        },
        getOptions: () => i,
        rehydrate: () => I(),
        hasHydrated: () => l,
        onHydrate: (u) => (
          a.add(u),
          () => {
            a.delete(u);
          }
        ),
        onFinishHydration: (u) => (
          s.add(u),
          () => {
            s.delete(u);
          }
        ),
      }),
      i.skipHydration || I(),
      $ || w
    );
  },
  xt = yt,
  wt = { loginInfo: null },
  Tt = Pe(
    xt(() => wt, {
      name: "login-store",
      storage: pe(() => sessionStorage),
      partialize: (e) => ({ loginInfo: e.loginInfo }),
    }),
  ),
  kt = "switchCustom__y1V6C",
  It = { switchCustom: kt };
function _t(e) {
  const { className: t, ...o } = e,
    n = e.checkedChildren ? e.checkedChildren : "ON",
    r = e.unCheckedChildren ? e.unCheckedChildren : "OFF";
  return W.jsx(fe, { className: z(It.switchCustom, t), checkedChildren: n, unCheckedChildren: r, ...o });
}
const Ot = "radioTick__SQkm8",
  Et = "radioCustom__Gc1BW",
  Mt = "radioGroupCustom__p8kfj",
  Rt = "labelDisabled__V5ExD",
  G = { radioTick: Ot, radioCustom: Et, radioGroupCustom: Mt, labelDisabled: Rt };
function At(e) {
  const { className: t, type: o, disableLabelClick: n = !1, ...r } = e,
    i = (a) => {
      a.target.closest(".ant-radio") || (a.preventDefault(), a.stopPropagation());
    },
    l = W.jsx(_, { className: z(o === "default" && G.radioCustom, o === "tick" && G.radioTick, t), ...r });
  return n ? W.jsx("span", { className: G.labelDisabled, onClickCapture: i, children: l }) : l;
}
function Gt(e) {
  const { className: t, gap: o, ...n } = e,
    r = o !== void 0;
  return W.jsx(_.Group, {
    className: z(G.radioGroupCustom, r && "gap-(--radio-gap)", t),
    style: { ...(r && { "--radio-gap": `${o}px` }), ...n.style },
    ...n,
  });
}
export { Dt as C, Ht as R, _t as S, Gt as a, At as b, Lt as c, We as d, _ as e, Tt as u };
