import {
  m as o,
  k as re,
  o as te,
  f as R,
  e as G,
  c as oe,
  _ as F,
  R as X,
  y as q,
  r as L,
  u as H,
  bg as ne,
  aZ as K,
  D as le,
  x as se,
  t as W,
  z as A,
} from "./tailwind-DQtP6n5j.js";
import { u as ie, a as U, o as ce } from "./index-CzrgshKH.js";
import { d as de, T as ue, g as be } from "./index-BbZvsS9U.js";
import { g as fe, m as me } from "./index-WCnLFWUe.js";
const Me = (e) => ({
  [e.componentCls]: {
    [`${e.antCls}-motion-collapse-legacy`]: {
      overflow: "hidden",
      "&-active": {
        transition: `height ${e.motionDurationMid} ${e.motionEaseInOut},
        opacity ${e.motionDurationMid} ${e.motionEaseInOut} !important`,
      },
    },
    [`${e.antCls}-motion-collapse`]: {
      overflow: "hidden",
      transition: `height ${e.motionDurationMid} ${e.motionEaseInOut},
        opacity ${e.motionDurationMid} ${e.motionEaseInOut} !important`,
    },
  },
});
function Ve() {
  const [, e] = o.useReducer((a) => a + 1, 0);
  return e;
}
var pe = ["prefixCls", "className", "style", "checked", "disabled", "defaultChecked", "type", "title", "onChange"],
  he = o.forwardRef(function (e, a) {
    var t = e.prefixCls,
      r = t === void 0 ? "rc-checkbox" : t,
      s = e.className,
      p = e.style,
      b = e.checked,
      f = e.disabled,
      v = e.defaultChecked,
      m = v === void 0 ? !1 : v,
      d = e.type,
      w = d === void 0 ? "checkbox" : d,
      j = e.title,
      c = e.onChange,
      I = re(e, pe),
      y = o.useRef(null),
      u = o.useRef(null),
      l = ie(m, { value: b }),
      P = te(l, 2),
      E = P[0],
      $ = P[1];
    o.useImperativeHandle(a, function () {
      return {
        focus: function (i) {
          var C;
          (C = y.current) === null || C === void 0 || C.focus(i);
        },
        blur: function () {
          var i;
          (i = y.current) === null || i === void 0 || i.blur();
        },
        input: y.current,
        nativeElement: u.current,
      };
    });
    var h = R(r, s, G(G({}, "".concat(r, "-checked"), E), "".concat(r, "-disabled"), f)),
      g = function (i) {
        f ||
          ("checked" in e || $(i.target.checked),
          c?.({
            target: F(F({}, e), {}, { type: w, checked: i.target.checked }),
            stopPropagation: function () {
              i.stopPropagation();
            },
            preventDefault: function () {
              i.preventDefault();
            },
            nativeEvent: i.nativeEvent,
          }));
      };
    return o.createElement(
      "span",
      { className: h, title: j, style: p, ref: u },
      o.createElement(
        "input",
        oe({}, I, { className: "".concat(r, "-input"), ref: y, onChange: g, disabled: f, checked: !!E, type: w }),
      ),
      o.createElement("span", { className: "".concat(r, "-inner") }),
    );
  });
function Ce(e) {
  const a = X.useRef(null),
    t = () => {
      (q.cancel(a.current), (a.current = null));
    };
  return [
    () => {
      (t(),
        (a.current = q(() => {
          a.current = null;
        })));
    },
    (p) => {
      (a.current && (p.stopPropagation(), t()), e?.(p));
    },
  ];
}
const ve = (e) => {
  const { checkboxCls: a } = e,
    t = `${a}-wrapper`;
  return [
    {
      [`${a}-group`]: Object.assign(Object.assign({}, L(e)), {
        display: "inline-flex",
        flexWrap: "wrap",
        columnGap: e.marginXS,
        [`> ${e.antCls}-row`]: { flex: 1 },
      }),
      [t]: Object.assign(Object.assign({}, L(e)), {
        display: "inline-flex",
        alignItems: "baseline",
        cursor: "pointer",
        "&:after": { display: "inline-block", width: 0, overflow: "hidden", content: "'\\a0'" },
        [`& + ${t}`]: { marginInlineStart: 0 },
        [`&${t}-in-form-item`]: { 'input[type="checkbox"]': { width: 14, height: 14 } },
      }),
      [a]: Object.assign(Object.assign({}, L(e)), {
        position: "relative",
        whiteSpace: "nowrap",
        lineHeight: 1,
        cursor: "pointer",
        borderRadius: e.borderRadiusSM,
        alignSelf: "center",
        [`${a}-input`]: {
          position: "absolute",
          inset: 0,
          zIndex: 1,
          cursor: "pointer",
          opacity: 0,
          margin: 0,
          [`&:focus-visible + ${a}-inner`]: ne(e),
        },
        [`${a}-inner`]: {
          boxSizing: "border-box",
          display: "block",
          width: e.checkboxSize,
          height: e.checkboxSize,
          direction: "ltr",
          backgroundColor: e.colorBgContainer,
          border: `${H(e.lineWidth)} ${e.lineType} ${e.colorBorder}`,
          borderRadius: e.borderRadiusSM,
          borderCollapse: "separate",
          transition: `all ${e.motionDurationSlow}`,
          "&:after": {
            boxSizing: "border-box",
            position: "absolute",
            top: "50%",
            insetInlineStart: "25%",
            display: "table",
            width: e.calc(e.checkboxSize).div(14).mul(5).equal(),
            height: e.calc(e.checkboxSize).div(14).mul(8).equal(),
            border: `${H(e.lineWidthBold)} solid ${e.colorWhite}`,
            borderTop: 0,
            borderInlineStart: 0,
            transform: "rotate(45deg) scale(0) translate(-50%,-50%)",
            opacity: 0,
            content: '""',
            transition: `all ${e.motionDurationFast} ${e.motionEaseInBack}, opacity ${e.motionDurationFast}`,
          },
        },
        "& + span": { paddingInlineStart: e.paddingXS, paddingInlineEnd: e.paddingXS },
      }),
    },
    {
      [`
        ${t}:not(${t}-disabled),
        ${a}:not(${a}-disabled)
      `]: { [`&:hover ${a}-inner`]: { borderColor: e.colorPrimary } },
      [`${t}:not(${t}-disabled)`]: {
        [`&:hover ${a}-checked:not(${a}-disabled) ${a}-inner`]: {
          backgroundColor: e.colorPrimaryHover,
          borderColor: "transparent",
        },
        [`&:hover ${a}-checked:not(${a}-disabled):after`]: { borderColor: e.colorPrimaryHover },
      },
    },
    {
      [`${a}-checked`]: {
        [`${a}-inner`]: {
          backgroundColor: e.colorPrimary,
          borderColor: e.colorPrimary,
          "&:after": {
            opacity: 1,
            transform: "rotate(45deg) scale(1) translate(-50%,-50%)",
            transition: `all ${e.motionDurationMid} ${e.motionEaseOutBack} ${e.motionDurationFast}`,
          },
        },
      },
      [`
        ${t}-checked:not(${t}-disabled),
        ${a}-checked:not(${a}-disabled)
      `]: { [`&:hover ${a}-inner`]: { backgroundColor: e.colorPrimaryHover, borderColor: "transparent" } },
    },
    {
      [a]: {
        "&-indeterminate": {
          "&": {
            [`${a}-inner`]: {
              backgroundColor: `${e.colorBgContainer}`,
              borderColor: `${e.colorBorder}`,
              "&:after": {
                top: "50%",
                insetInlineStart: "50%",
                width: e.calc(e.fontSizeLG).div(2).equal(),
                height: e.calc(e.fontSizeLG).div(2).equal(),
                backgroundColor: e.colorPrimary,
                border: 0,
                transform: "translate(-50%, -50%) scale(1)",
                opacity: 1,
                content: '""',
              },
            },
            [`&:hover ${a}-inner`]: { backgroundColor: `${e.colorBgContainer}`, borderColor: `${e.colorPrimary}` },
          },
        },
      },
    },
    {
      [`${t}-disabled`]: { cursor: "not-allowed" },
      [`${a}-disabled`]: {
        [`&, ${a}-input`]: { cursor: "not-allowed", pointerEvents: "none" },
        [`${a}-inner`]: {
          background: e.colorBgContainerDisabled,
          borderColor: e.colorBorder,
          "&:after": { borderColor: e.colorTextDisabled },
        },
        "&:after": { display: "none" },
        "& + span": { color: e.colorTextDisabled },
        [`&${a}-indeterminate ${a}-inner::after`]: { background: e.colorTextDisabled },
      },
    },
  ];
};
function ge(e, a) {
  const t = me(a, { checkboxCls: `.${e}`, checkboxSize: a.controlInteractiveSize });
  return ve(t);
}
const Z = fe("Checkbox", (e, { prefixCls: a }) => [ge(a, e)]),
  J = X.createContext(null);
var xe = function (e, a) {
  var t = {};
  for (var r in e) Object.prototype.hasOwnProperty.call(e, r) && a.indexOf(r) < 0 && (t[r] = e[r]);
  if (e != null && typeof Object.getOwnPropertySymbols == "function")
    for (var s = 0, r = Object.getOwnPropertySymbols(e); s < r.length; s++)
      a.indexOf(r[s]) < 0 && Object.prototype.propertyIsEnumerable.call(e, r[s]) && (t[r[s]] = e[r[s]]);
  return t;
};
const ye = (e, a) => {
    var t;
    const {
        prefixCls: r,
        className: s,
        rootClassName: p,
        children: b,
        indeterminate: f = !1,
        style: v,
        onMouseEnter: m,
        onMouseLeave: d,
        skipGroup: w = !1,
        disabled: j,
      } = e,
      c = xe(e, [
        "prefixCls",
        "className",
        "rootClassName",
        "children",
        "indeterminate",
        "style",
        "onMouseEnter",
        "onMouseLeave",
        "skipGroup",
        "disabled",
      ]),
      { getPrefixCls: I, direction: y, checkbox: u } = o.useContext(K),
      l = o.useContext(J),
      { isFormItemInput: P } = o.useContext(de),
      E = o.useContext(le),
      $ = (t = l?.disabled || j) !== null && t !== void 0 ? t : E,
      h = o.useRef(c.value),
      g = o.useRef(null),
      k = se(a, g);
    (o.useEffect(() => {
      l?.registerValue(c.value);
    }, []),
      o.useEffect(() => {
        if (!w)
          return (
            c.value !== h.current && (l?.cancelValue(h.current), l?.registerValue(c.value), (h.current = c.value)),
            () => l?.cancelValue(c.value)
          );
      }, [c.value]),
      o.useEffect(() => {
        var x;
        !((x = g.current) === null || x === void 0) && x.input && (g.current.input.indeterminate = f);
      }, [f]));
    const i = I("checkbox", r),
      C = U(i),
      [M, D, V] = Z(i, C),
      S = Object.assign({}, c);
    l &&
      !w &&
      ((S.onChange = (...x) => {
        (c.onChange && c.onChange.apply(c, x), l.toggleOption && l.toggleOption({ label: b, value: c.value }));
      }),
      (S.name = l.name),
      (S.checked = l.value.includes(c.value)));
    const z = R(
        `${i}-wrapper`,
        {
          [`${i}-rtl`]: y === "rtl",
          [`${i}-wrapper-checked`]: S.checked,
          [`${i}-wrapper-disabled`]: $,
          [`${i}-wrapper-in-form-item`]: P,
        },
        u?.className,
        s,
        p,
        V,
        C,
        D,
      ),
      n = R({ [`${i}-indeterminate`]: f }, ue, D),
      [O, _] = Ce(S.onClick);
    return M(
      o.createElement(
        be,
        { component: "Checkbox", disabled: $ },
        o.createElement(
          "label",
          {
            className: z,
            style: Object.assign(Object.assign({}, u?.style), v),
            onMouseEnter: m,
            onMouseLeave: d,
            onClick: O,
          },
          o.createElement(he, Object.assign({}, S, { onClick: _, prefixCls: i, className: n, disabled: $, ref: k })),
          b != null && o.createElement("span", { className: `${i}-label` }, b),
        ),
      ),
    );
  },
  Q = o.forwardRef(ye);
var $e = function (e, a) {
  var t = {};
  for (var r in e) Object.prototype.hasOwnProperty.call(e, r) && a.indexOf(r) < 0 && (t[r] = e[r]);
  if (e != null && typeof Object.getOwnPropertySymbols == "function")
    for (var s = 0, r = Object.getOwnPropertySymbols(e); s < r.length; s++)
      a.indexOf(r[s]) < 0 && Object.prototype.propertyIsEnumerable.call(e, r[s]) && (t[r[s]] = e[r[s]]);
  return t;
};
const Se = o.forwardRef((e, a) => {
    const {
        defaultValue: t,
        children: r,
        options: s = [],
        prefixCls: p,
        className: b,
        rootClassName: f,
        style: v,
        onChange: m,
      } = e,
      d = $e(e, [
        "defaultValue",
        "children",
        "options",
        "prefixCls",
        "className",
        "rootClassName",
        "style",
        "onChange",
      ]),
      { getPrefixCls: w, direction: j } = o.useContext(K),
      [c, I] = o.useState(d.value || t || []),
      [y, u] = o.useState([]);
    o.useEffect(() => {
      "value" in d && I(d.value || []);
    }, [d.value]);
    const l = o.useMemo(
        () => s.map((n) => (typeof n == "string" || typeof n == "number" ? { label: n, value: n } : n)),
        [s],
      ),
      P = (n) => {
        u((O) => O.filter((_) => _ !== n));
      },
      E = (n) => {
        u((O) => [].concat(W(O), [n]));
      },
      $ = (n) => {
        const O = c.indexOf(n.value),
          _ = W(c);
        (O === -1 ? _.push(n.value) : _.splice(O, 1),
          "value" in d || I(_),
          m?.(
            _.filter((x) => y.includes(x)).sort((x, Y) => {
              const ee = l.findIndex((B) => B.value === x),
                ae = l.findIndex((B) => B.value === Y);
              return ee - ae;
            }),
          ));
      },
      h = w("checkbox", p),
      g = `${h}-group`,
      k = U(h),
      [i, C, M] = Z(h, k),
      D = ce(d, ["value", "disabled"]),
      V = s.length
        ? l.map((n) =>
            o.createElement(
              Q,
              {
                prefixCls: h,
                key: n.value.toString(),
                disabled: "disabled" in n ? n.disabled : d.disabled,
                value: n.value,
                checked: c.includes(n.value),
                onChange: n.onChange,
                className: R(`${g}-item`, n.className),
                style: n.style,
                title: n.title,
                id: n.id,
                required: n.required,
              },
              n.label,
            ),
          )
        : r,
      S = o.useMemo(
        () => ({ toggleOption: $, value: c, disabled: d.disabled, name: d.name, registerValue: E, cancelValue: P }),
        [$, c, d.disabled, d.name, E, P],
      ),
      z = R(g, { [`${g}-rtl`]: j === "rtl" }, b, f, M, k, C);
    return i(
      o.createElement(
        "div",
        Object.assign({ className: z, style: v }, D, { ref: a }),
        o.createElement(J.Provider, { value: S }, V),
      ),
    );
  }),
  T = Q;
T.Group = Se;
T.__ANT_CHECKBOX = !0;
const Oe = "checkboxCustom__wBg9-",
  _e = "isPrimary__cnbfO",
  we = "isSecondary__MhGKq",
  Pe = "isSmall__-VetI",
  Ee = "isMiddle__e9jTj",
  ke = "labelDisabled__F02dv",
  N = { checkboxCustom: Oe, isPrimary: _e, isSecondary: we, isSmall: Pe, isMiddle: Ee, labelDisabled: ke },
  Ie = o.forwardRef((e, a) => {
    const { className: t, type: r, size: s, disableLabelClick: p = !1, ...b } = e,
      f = (m) => {
        m.target.closest(".ant-checkbox") || (m.preventDefault(), m.stopPropagation());
      },
      v = A.jsx(T, {
        ref: a,
        className: R(
          N.checkboxCustom,
          r === "primary" && N.isPrimary,
          r === "secondary" && N.isSecondary,
          s === "small" && N.isSmall,
          s === "middle" && N.isMiddle,
          t,
        ),
        ...b,
        children: b.children,
      });
    return p ? A.jsx("span", { className: N.labelDisabled, onClickCapture: f, children: v }) : v;
  });
Ie.displayName = "CheckboxCustom";
export { Ie as C, T as a, ge as b, Ce as c, he as d, Me as g, Ve as u };
