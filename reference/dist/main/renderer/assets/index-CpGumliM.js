import {
  m as r,
  f as ye,
  R as bt,
  j as Rt,
  o as ce,
  _ as V,
  k as gt,
  bp as wo,
  x as Co,
  e as se,
  c as Ke,
  w as yo,
  bq as Io,
  t as Xe,
  be as $o,
  q as Dt,
  y as ut,
  b as Oo,
  d as Ro,
  s as bn,
  p as Sn,
  bk as xo,
  bb as Eo,
  b8 as Kt,
  F as Vt,
  n as rn,
  aZ as an,
  r as Ut,
  b1 as kt,
  u as Ce,
  ba as jn,
  D as Mo,
  b7 as Po,
} from "./tailwind-DQtP6n5j.js";
import {
  c as wt,
  s as Do,
  K as U,
  p as Ft,
  u as Wt,
  o as Vn,
  I as ln,
  f as To,
  d as No,
  R as _o,
  a as Lo,
  k as Fn,
  l as Wn,
  r as zo,
  z as Bo,
} from "./index-CzrgshKH.js";
import { F as Ho, T as Xn, e as Ao, R as Kn, a as wn, s as jo, b as Vo, c as Fo, d as Wo } from "./index-7zMq70QV.js";
import { t as Xo, g as sn, m as St, a as Ko, u as Uo } from "./index-WCnLFWUe.js";
import {
  P as Xt,
  A as Cn,
  e as cn,
  n as Yo,
  C as Un,
  d as qo,
  m as Go,
  l as Zo,
  w as Qo,
  c as Jo,
} from "./index-BbZvsS9U.js";
import { u as ko } from "./useVariants-BQ3E5JMd.js";
function er(e, t) {
  return Xt.reduce((n, o) => {
    const a = e[`${o}1`],
      i = e[`${o}3`],
      l = e[`${o}6`],
      s = e[`${o}7`];
    return Object.assign(
      Object.assign({}, n),
      t(o, { lightColor: a, lightBorderColor: i, darkColor: l, textColor: s }),
    );
  }, {});
}
const tr = new wt("antMoveDownIn", {
    "0%": { transform: "translate3d(0, 100%, 0)", transformOrigin: "0 0", opacity: 0 },
    "100%": { transform: "translate3d(0, 0, 0)", transformOrigin: "0 0", opacity: 1 },
  }),
  nr = new wt("antMoveDownOut", {
    "0%": { transform: "translate3d(0, 0, 0)", transformOrigin: "0 0", opacity: 1 },
    "100%": { transform: "translate3d(0, 100%, 0)", transformOrigin: "0 0", opacity: 0 },
  }),
  or = new wt("antMoveLeftIn", {
    "0%": { transform: "translate3d(-100%, 0, 0)", transformOrigin: "0 0", opacity: 0 },
    "100%": { transform: "translate3d(0, 0, 0)", transformOrigin: "0 0", opacity: 1 },
  }),
  rr = new wt("antMoveLeftOut", {
    "0%": { transform: "translate3d(0, 0, 0)", transformOrigin: "0 0", opacity: 1 },
    "100%": { transform: "translate3d(-100%, 0, 0)", transformOrigin: "0 0", opacity: 0 },
  }),
  ar = new wt("antMoveRightIn", {
    "0%": { transform: "translate3d(100%, 0, 0)", transformOrigin: "0 0", opacity: 0 },
    "100%": { transform: "translate3d(0, 0, 0)", transformOrigin: "0 0", opacity: 1 },
  }),
  ir = new wt("antMoveRightOut", {
    "0%": { transform: "translate3d(0, 0, 0)", transformOrigin: "0 0", opacity: 1 },
    "100%": { transform: "translate3d(100%, 0, 0)", transformOrigin: "0 0", opacity: 0 },
  }),
  lr = new wt("antMoveUpIn", {
    "0%": { transform: "translate3d(0, -100%, 0)", transformOrigin: "0 0", opacity: 0 },
    "100%": { transform: "translate3d(0, 0, 0)", transformOrigin: "0 0", opacity: 1 },
  }),
  sr = new wt("antMoveUpOut", {
    "0%": { transform: "translate3d(0, 0, 0)", transformOrigin: "0 0", opacity: 1 },
    "100%": { transform: "translate3d(0, -100%, 0)", transformOrigin: "0 0", opacity: 0 },
  }),
  cr = {
    "move-up": { inKeyframes: lr, outKeyframes: sr },
    "move-down": { inKeyframes: tr, outKeyframes: nr },
    "move-left": { inKeyframes: or, outKeyframes: rr },
    "move-right": { inKeyframes: ar, outKeyframes: ir },
  },
  yn = (e, t) => {
    const { antCls: n } = e,
      o = `${n}-${t}`,
      { inKeyframes: a, outKeyframes: i } = cr[t];
    return [
      Do(o, a, i, e.motionDurationMid),
      {
        [`
        ${o}-enter,
        ${o}-appear
      `]: { opacity: 0, animationTimingFunction: e.motionEaseOutCirc },
        [`${o}-leave`]: { animationTimingFunction: e.motionEaseInOutCirc },
      },
    ];
  },
  ur = (e) => (e instanceof Cn ? e : new Cn(e));
var Yt = function (t) {
    var n = t.className,
      o = t.customizeIcon,
      a = t.customizeIconProps,
      i = t.children,
      l = t.onMouseDown,
      s = t.onClick,
      c = typeof o == "function" ? o(a) : o;
    return r.createElement(
      "span",
      {
        className: n,
        onMouseDown: function (d) {
          (d.preventDefault(), l?.(d));
        },
        style: { userSelect: "none", WebkitUserSelect: "none" },
        unselectable: "on",
        onClick: s,
        "aria-hidden": !0,
      },
      c !== void 0
        ? c
        : r.createElement(
            "span",
            {
              className: ye(
                n.split(/\s+/).map(function (f) {
                  return "".concat(f, "-icon");
                }),
              ),
            },
            i,
          ),
    );
  },
  dr = function (t, n, o, a, i) {
    var l = arguments.length > 5 && arguments[5] !== void 0 ? arguments[5] : !1,
      s = arguments.length > 6 ? arguments[6] : void 0,
      c = arguments.length > 7 ? arguments[7] : void 0,
      f = bt.useMemo(
        function () {
          if (Rt(a) === "object") return a.clearIcon;
          if (i) return i;
        },
        [a, i],
      ),
      d = bt.useMemo(
        function () {
          return !!(!l && a && (o.length || s) && !(c === "combobox" && s === ""));
        },
        [a, l, o.length, s, c],
      );
    return {
      allowClear: d,
      clearIcon: bt.createElement(Yt, { className: "".concat(t, "-clear"), onMouseDown: n, customizeIcon: f }, "×"),
    };
  },
  Yn = r.createContext(null);
function fr() {
  return r.useContext(Yn);
}
function vr() {
  var e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : 10,
    t = r.useState(!1),
    n = ce(t, 2),
    o = n[0],
    a = n[1],
    i = r.useRef(null),
    l = function () {
      window.clearTimeout(i.current);
    };
  r.useEffect(function () {
    return l;
  }, []);
  var s = function (f, d) {
    (l(),
      (i.current = window.setTimeout(function () {
        (a(f), d && d());
      }, e)));
  };
  return [o, s, l];
}
function qn() {
  var e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : 250,
    t = r.useRef(null),
    n = r.useRef(null);
  r.useEffect(function () {
    return function () {
      window.clearTimeout(n.current);
    };
  }, []);
  function o(a) {
    ((a || t.current === null) && (t.current = a),
      window.clearTimeout(n.current),
      (n.current = window.setTimeout(function () {
        t.current = null;
      }, e)));
  }
  return [
    function () {
      return t.current;
    },
    o,
  ];
}
function mr(e, t, n, o) {
  var a = r.useRef(null);
  ((a.current = { open: t, triggerOpen: n, customizedTrigger: o }),
    r.useEffect(function () {
      function i(l) {
        var s;
        if (!((s = a.current) !== null && s !== void 0 && s.customizedTrigger)) {
          var c = l.target;
          (c.shadowRoot && l.composed && (c = l.composedPath()[0] || c),
            a.current.open &&
              e()
                .filter(function (f) {
                  return f;
                })
                .every(function (f) {
                  return !f.contains(c) && f !== c;
                }) &&
              a.current.triggerOpen(!1));
        }
      }
      return (
        window.addEventListener("mousedown", i),
        function () {
          return window.removeEventListener("mousedown", i);
        }
      );
    }, []));
}
function gr(e) {
  return (
    e &&
    ![
      U.ESC,
      U.SHIFT,
      U.BACKSPACE,
      U.TAB,
      U.WIN_KEY,
      U.ALT,
      U.META,
      U.WIN_KEY_RIGHT,
      U.CTRL,
      U.SEMICOLON,
      U.EQUALS,
      U.CAPS_LOCK,
      U.CONTEXT_MENU,
      U.F1,
      U.F2,
      U.F3,
      U.F4,
      U.F5,
      U.F6,
      U.F7,
      U.F8,
      U.F9,
      U.F10,
      U.F11,
      U.F12,
    ].includes(e)
  );
}
function pr(e, t, n) {
  var o = V(V({}, e), t);
  return (
    Object.keys(t).forEach(function (a) {
      var i = t[a];
      typeof i == "function" &&
        (o[a] = function () {
          for (var l, s = arguments.length, c = new Array(s), f = 0; f < s; f++) c[f] = arguments[f];
          return (i.apply(void 0, c), (l = e[a]) === null || l === void 0 ? void 0 : l.call.apply(l, [e].concat(c)));
        });
    }),
    o
  );
}
var hr = [
    "prefixCls",
    "id",
    "inputElement",
    "autoFocus",
    "autoComplete",
    "editable",
    "activeDescendantId",
    "value",
    "open",
    "attrs",
  ],
  br = function (t, n) {
    var o = t.prefixCls,
      a = t.id,
      i = t.inputElement,
      l = t.autoFocus,
      s = t.autoComplete,
      c = t.editable,
      f = t.activeDescendantId,
      d = t.value,
      v = t.open,
      p = t.attrs,
      u = gt(t, hr),
      g = i || r.createElement("input", null),
      m = g,
      h = m.ref,
      b = m.props;
    return (
      wo(!("maxLength" in g.props)),
      (g = r.cloneElement(
        g,
        V(
          V(
            V({ type: "search" }, pr(u, b)),
            {},
            {
              id: a,
              ref: Co(n, h),
              autoComplete: s || "off",
              autoFocus: l,
              className: ye("".concat(o, "-selection-search-input"), b?.className),
              role: "combobox",
              "aria-expanded": v || !1,
              "aria-haspopup": "listbox",
              "aria-owns": "".concat(a, "_list"),
              "aria-autocomplete": "list",
              "aria-controls": "".concat(a, "_list"),
              "aria-activedescendant": v ? f : void 0,
            },
            p,
          ),
          {},
          {
            value: c ? d : "",
            readOnly: !c,
            unselectable: c ? null : "on",
            style: V(V({}, b.style), {}, { opacity: c ? null : 0 }),
          },
        ),
      )),
      g
    );
  },
  Gn = r.forwardRef(br);
function Zn(e) {
  return Array.isArray(e) ? e : e !== void 0 ? [e] : [];
}
var Sr = typeof window < "u" && window.document && window.document.documentElement,
  wr = Sr;
function Cr(e) {
  return e != null;
}
function yr(e) {
  return !e && e !== 0;
}
function In(e) {
  return ["string", "number"].includes(Rt(e));
}
function Qn(e) {
  var t = void 0;
  return (e && (In(e.title) ? (t = e.title.toString()) : In(e.label) && (t = e.label.toString())), t);
}
function Ir(e, t) {
  wr ? r.useLayoutEffect(e, t) : r.useEffect(e, t);
}
function $r(e) {
  var t;
  return (t = e.key) !== null && t !== void 0 ? t : e.value;
}
var $n = function (t) {
    (t.preventDefault(), t.stopPropagation());
  },
  Or = function (t) {
    var n = t.id,
      o = t.prefixCls,
      a = t.values,
      i = t.open,
      l = t.searchValue,
      s = t.autoClearSearchValue,
      c = t.inputRef,
      f = t.placeholder,
      d = t.disabled,
      v = t.mode,
      p = t.showSearch,
      u = t.autoFocus,
      g = t.autoComplete,
      m = t.activeDescendantId,
      h = t.tabIndex,
      b = t.removeIcon,
      S = t.maxTagCount,
      y = t.maxTagTextLength,
      C = t.maxTagPlaceholder,
      A =
        C === void 0
          ? function (j) {
              return "+ ".concat(j.length, " ...");
            }
          : C,
      F = t.tagRender,
      P = t.onToggleOpen,
      X = t.onRemove,
      z = t.onInputChange,
      te = t.onInputPaste,
      W = t.onInputKeyDown,
      N = t.onInputMouseDown,
      Y = t.onInputCompositionStart,
      ie = t.onInputCompositionEnd,
      ne = t.onInputBlur,
      B = r.useRef(null),
      Z = r.useState(0),
      ee = ce(Z, 2),
      oe = ee[0],
      _ = ee[1],
      $ = r.useState(!1),
      Q = ce($, 2),
      J = Q[0],
      me = Q[1],
      q = "".concat(o, "-selection"),
      Oe = i || (v === "multiple" && s === !1) || v === "tags" ? l : "",
      ge = v === "tags" || (v === "multiple" && s === !1) || (p && (i || J));
    Ir(
      function () {
        _(B.current.scrollWidth);
      },
      [Oe],
    );
    var Pe = function (I, H, re, K, k) {
        return r.createElement(
          "span",
          { title: Qn(I), className: ye("".concat(q, "-item"), se({}, "".concat(q, "-item-disabled"), re)) },
          r.createElement("span", { className: "".concat(q, "-item-content") }, H),
          K &&
            r.createElement(
              Yt,
              { className: "".concat(q, "-item-remove"), onMouseDown: $n, onClick: k, customizeIcon: b },
              "×",
            ),
        );
      },
      he = function (I, H, re, K, k, fe) {
        var _e = function (Ne) {
          ($n(Ne), P(!i));
        };
        return r.createElement(
          "span",
          { onMouseDown: _e },
          F({ label: H, value: I, disabled: re, closable: K, onClose: k, isMaxTag: !!fe }),
        );
      },
      Ie = function (I) {
        var H = I.disabled,
          re = I.label,
          K = I.value,
          k = !d && !H,
          fe = re;
        if (typeof y == "number" && (typeof re == "string" || typeof re == "number")) {
          var _e = String(fe);
          _e.length > y && (fe = "".concat(_e.slice(0, y), "..."));
        }
        var Re = function (ve) {
          (ve && ve.stopPropagation(), X(I));
        };
        return typeof F == "function" ? he(K, fe, H, k, Re) : Pe(I, fe, H, k, Re);
      },
      E = function (I) {
        if (!a.length) return null;
        var H = typeof A == "function" ? A(I) : A;
        return typeof F == "function" ? he(void 0, H, !1, !1, void 0, !0) : Pe({ title: H }, H, !1);
      },
      w = r.createElement(
        "div",
        {
          className: "".concat(q, "-search"),
          style: { width: oe },
          onFocus: function () {
            me(!0);
          },
          onBlur: function () {
            me(!1);
          },
        },
        r.createElement(Gn, {
          ref: c,
          open: i,
          prefixCls: o,
          id: n,
          inputElement: null,
          disabled: d,
          autoFocus: u,
          autoComplete: g,
          editable: ge,
          activeDescendantId: m,
          value: Oe,
          onKeyDown: W,
          onMouseDown: N,
          onChange: z,
          onPaste: te,
          onCompositionStart: Y,
          onCompositionEnd: ie,
          onBlur: ne,
          tabIndex: h,
          attrs: Ft(t, !0),
        }),
        r.createElement("span", { ref: B, className: "".concat(q, "-search-mirror"), "aria-hidden": !0 }, Oe, " "),
      ),
      O = r.createElement(Ho, {
        prefixCls: "".concat(q, "-overflow"),
        data: a,
        renderItem: Ie,
        renderRest: E,
        suffix: w,
        itemKey: $r,
        maxCount: S,
      });
    return r.createElement(
      "span",
      { className: "".concat(q, "-wrap") },
      O,
      !a.length && !Oe && r.createElement("span", { className: "".concat(q, "-placeholder") }, f),
    );
  },
  Rr = function (t) {
    var n = t.inputElement,
      o = t.prefixCls,
      a = t.id,
      i = t.inputRef,
      l = t.disabled,
      s = t.autoFocus,
      c = t.autoComplete,
      f = t.activeDescendantId,
      d = t.mode,
      v = t.open,
      p = t.values,
      u = t.placeholder,
      g = t.tabIndex,
      m = t.showSearch,
      h = t.searchValue,
      b = t.activeValue,
      S = t.maxLength,
      y = t.onInputKeyDown,
      C = t.onInputMouseDown,
      A = t.onInputChange,
      F = t.onInputPaste,
      P = t.onInputCompositionStart,
      X = t.onInputCompositionEnd,
      z = t.onInputBlur,
      te = t.title,
      W = r.useState(!1),
      N = ce(W, 2),
      Y = N[0],
      ie = N[1],
      ne = d === "combobox",
      B = ne || m,
      Z = p[0],
      ee = h || "";
    (ne && b && !Y && (ee = b),
      r.useEffect(
        function () {
          ne && ie(!1);
        },
        [ne, b],
      ));
    var oe = d !== "combobox" && !v && !m ? !1 : !!ee,
      _ = te === void 0 ? Qn(Z) : te,
      $ = r.useMemo(
        function () {
          return Z
            ? null
            : r.createElement(
                "span",
                { className: "".concat(o, "-selection-placeholder"), style: oe ? { visibility: "hidden" } : void 0 },
                u,
              );
        },
        [Z, oe, u, o],
      );
    return r.createElement(
      "span",
      { className: "".concat(o, "-selection-wrap") },
      r.createElement(
        "span",
        { className: "".concat(o, "-selection-search") },
        r.createElement(Gn, {
          ref: i,
          prefixCls: o,
          id: a,
          open: v,
          inputElement: n,
          disabled: l,
          autoFocus: s,
          autoComplete: c,
          editable: B,
          activeDescendantId: f,
          value: ee,
          onKeyDown: y,
          onMouseDown: C,
          onChange: function (J) {
            (ie(!0), A(J));
          },
          onPaste: F,
          onCompositionStart: P,
          onCompositionEnd: X,
          onBlur: z,
          tabIndex: g,
          attrs: Ft(t, !0),
          maxLength: ne ? S : void 0,
        }),
      ),
      !ne && Z
        ? r.createElement(
            "span",
            { className: "".concat(o, "-selection-item"), title: _, style: oe ? { visibility: "hidden" } : void 0 },
            Z.label,
          )
        : null,
      $,
    );
  },
  xr = function (t, n) {
    var o = r.useRef(null),
      a = r.useRef(!1),
      i = t.prefixCls,
      l = t.open,
      s = t.mode,
      c = t.showSearch,
      f = t.tokenWithEnter,
      d = t.disabled,
      v = t.prefix,
      p = t.autoClearSearchValue,
      u = t.onSearch,
      g = t.onSearchSubmit,
      m = t.onToggleOpen,
      h = t.onInputKeyDown,
      b = t.onInputBlur,
      S = t.domRef;
    r.useImperativeHandle(n, function () {
      return {
        focus: function (_) {
          o.current.focus(_);
        },
        blur: function () {
          o.current.blur();
        },
      };
    });
    var y = qn(0),
      C = ce(y, 2),
      A = C[0],
      F = C[1],
      P = function (_) {
        var $ = _.which,
          Q = o.current instanceof HTMLTextAreaElement;
        (!Q && l && ($ === U.UP || $ === U.DOWN) && _.preventDefault(),
          h && h(_),
          $ === U.ENTER && s === "tags" && !a.current && !l && g?.(_.target.value),
          !(Q && !l && ~[U.UP, U.DOWN, U.LEFT, U.RIGHT].indexOf($)) && gr($) && m(!0));
      },
      X = function () {
        F(!0);
      },
      z = r.useRef(null),
      te = function (_) {
        u(_, !0, a.current) !== !1 && m(!0);
      },
      W = function () {
        a.current = !0;
      },
      N = function (_) {
        ((a.current = !1), s !== "combobox" && te(_.target.value));
      },
      Y = function (_) {
        var $ = _.target.value;
        if (f && z.current && /[\r\n]/.test(z.current)) {
          var Q = z.current
            .replace(/[\r\n]+$/, "")
            .replace(/\r\n/g, " ")
            .replace(/[\r\n]/g, " ");
          $ = $.replace(Q, z.current);
        }
        ((z.current = null), te($));
      },
      ie = function (_) {
        var $ = _.clipboardData,
          Q = $?.getData("text");
        z.current = Q || "";
      },
      ne = function (_) {
        var $ = _.target;
        if ($ !== o.current) {
          var Q = document.body.style.msTouchAction !== void 0;
          Q
            ? setTimeout(function () {
                o.current.focus();
              })
            : o.current.focus();
        }
      },
      B = function (_) {
        var $ = A();
        (_.target !== o.current && !$ && !(s === "combobox" && d) && _.preventDefault(),
          ((s !== "combobox" && (!c || !$)) || !l) && (l && p !== !1 && u("", !0, !1), m()));
      },
      Z = {
        inputRef: o,
        onInputKeyDown: P,
        onInputMouseDown: X,
        onInputChange: Y,
        onInputPaste: ie,
        onInputCompositionStart: W,
        onInputCompositionEnd: N,
        onInputBlur: b,
      },
      ee = s === "multiple" || s === "tags" ? r.createElement(Or, Ke({}, t, Z)) : r.createElement(Rr, Ke({}, t, Z));
    return r.createElement(
      "div",
      { ref: S, className: "".concat(i, "-selector"), onClick: ne, onMouseDown: B },
      v && r.createElement("div", { className: "".concat(i, "-prefix") }, v),
      ee,
    );
  },
  Er = r.forwardRef(xr),
  Mr = [
    "prefixCls",
    "disabled",
    "visible",
    "children",
    "popupElement",
    "animation",
    "transitionName",
    "dropdownStyle",
    "dropdownClassName",
    "direction",
    "placement",
    "builtinPlacements",
    "dropdownMatchSelectWidth",
    "dropdownRender",
    "dropdownAlign",
    "getPopupContainer",
    "empty",
    "getTriggerDOMNode",
    "onPopupVisibleChange",
    "onPopupMouseEnter",
  ],
  Pr = function (t) {
    var n = t === !0 ? 0 : 1;
    return {
      bottomLeft: { points: ["tl", "bl"], offset: [0, 4], overflow: { adjustX: n, adjustY: 1 }, htmlRegion: "scroll" },
      bottomRight: { points: ["tr", "br"], offset: [0, 4], overflow: { adjustX: n, adjustY: 1 }, htmlRegion: "scroll" },
      topLeft: { points: ["bl", "tl"], offset: [0, -4], overflow: { adjustX: n, adjustY: 1 }, htmlRegion: "scroll" },
      topRight: { points: ["br", "tr"], offset: [0, -4], overflow: { adjustX: n, adjustY: 1 }, htmlRegion: "scroll" },
    };
  },
  Dr = function (t, n) {
    var o = t.prefixCls;
    t.disabled;
    var a = t.visible,
      i = t.children,
      l = t.popupElement,
      s = t.animation,
      c = t.transitionName,
      f = t.dropdownStyle,
      d = t.dropdownClassName,
      v = t.direction,
      p = v === void 0 ? "ltr" : v,
      u = t.placement,
      g = t.builtinPlacements,
      m = t.dropdownMatchSelectWidth,
      h = t.dropdownRender,
      b = t.dropdownAlign,
      S = t.getPopupContainer,
      y = t.empty,
      C = t.getTriggerDOMNode,
      A = t.onPopupVisibleChange,
      F = t.onPopupMouseEnter,
      P = gt(t, Mr),
      X = "".concat(o, "-dropdown"),
      z = l;
    h && (z = h(l));
    var te = r.useMemo(
        function () {
          return g || Pr(m);
        },
        [g, m],
      ),
      W = s ? "".concat(X, "-").concat(s) : c,
      N = typeof m == "number",
      Y = r.useMemo(
        function () {
          return N ? null : m === !1 ? "minWidth" : "width";
        },
        [m, N],
      ),
      ie = f;
    N && (ie = V(V({}, ie), {}, { width: m }));
    var ne = r.useRef(null);
    return (
      r.useImperativeHandle(n, function () {
        return {
          getPopupElement: function () {
            var Z;
            return (Z = ne.current) === null || Z === void 0 ? void 0 : Z.popupElement;
          },
        };
      }),
      r.createElement(
        Xn,
        Ke({}, P, {
          showAction: A ? ["click"] : [],
          hideAction: A ? ["click"] : [],
          popupPlacement: u || (p === "rtl" ? "bottomRight" : "bottomLeft"),
          builtinPlacements: te,
          prefixCls: X,
          popupTransitionName: W,
          popup: r.createElement("div", { onMouseEnter: F }, z),
          ref: ne,
          stretch: Y,
          popupAlign: b,
          popupVisible: a,
          getPopupContainer: S,
          popupClassName: ye(d, se({}, "".concat(X, "-empty"), y)),
          popupStyle: ie,
          getTriggerDOMNode: C,
          onPopupVisibleChange: A,
        }),
        i,
      )
    );
  },
  Tr = r.forwardRef(Dr);
function On(e, t) {
  var n = e.key,
    o;
  return ("value" in e && (o = e.value), n ?? (o !== void 0 ? o : "rc-index-key-".concat(t)));
}
function en(e) {
  return typeof e < "u" && !Number.isNaN(e);
}
function Jn(e, t) {
  var n = e || {},
    o = n.label,
    a = n.value,
    i = n.options,
    l = n.groupLabel,
    s = o || (t ? "children" : "label");
  return { label: s, value: a || "value", options: i || "options", groupLabel: l || s };
}
function Nr(e) {
  var t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {},
    n = t.fieldNames,
    o = t.childrenAsData,
    a = [],
    i = Jn(n, !1),
    l = i.label,
    s = i.value,
    c = i.options,
    f = i.groupLabel;
  function d(v, p) {
    Array.isArray(v) &&
      v.forEach(function (u) {
        if (p || !(c in u)) {
          var g = u[s];
          a.push({ key: On(u, a.length), groupOption: p, data: u, label: u[l], value: g });
        } else {
          var m = u[f];
          (m === void 0 && o && (m = u.label),
            a.push({ key: On(u, a.length), group: !0, data: u, label: m }),
            d(u[c], !0));
        }
      });
  }
  return (d(e, !1), a);
}
function tn(e) {
  var t = V({}, e);
  return (
    "props" in t ||
      Object.defineProperty(t, "props", {
        get: function () {
          return (
            yo(
              !1,
              "Return type is option instead of Option instance. Please read value directly instead of reading from `props`.",
            ),
            t
          );
        },
      }),
    t
  );
}
var _r = function (t, n, o) {
    if (!n || !n.length) return null;
    var a = !1,
      i = function s(c, f) {
        var d = Io(f),
          v = d[0],
          p = d.slice(1);
        if (!v) return [c];
        var u = c.split(v);
        return (
          (a = a || u.length > 1),
          u
            .reduce(function (g, m) {
              return [].concat(Xe(g), Xe(s(m, p)));
            }, [])
            .filter(Boolean)
        );
      },
      l = i(t, n);
    return a ? (typeof o < "u" ? l.slice(0, o) : l) : null;
  },
  un = r.createContext(null);
function Lr(e) {
  var t = e.visible,
    n = e.values;
  if (!t) return null;
  var o = 50;
  return r.createElement(
    "span",
    { "aria-live": "polite", style: { width: 0, height: 0, position: "absolute", overflow: "hidden", opacity: 0 } },
    "".concat(
      n
        .slice(0, o)
        .map(function (a) {
          var i = a.label,
            l = a.value;
          return ["number", "string"].includes(Rt(i)) ? i : l;
        })
        .join(", "),
    ),
    n.length > o ? ", ..." : null,
  );
}
var zr = [
    "id",
    "prefixCls",
    "className",
    "showSearch",
    "tagRender",
    "direction",
    "omitDomProps",
    "displayValues",
    "onDisplayValuesChange",
    "emptyOptions",
    "notFoundContent",
    "onClear",
    "mode",
    "disabled",
    "loading",
    "getInputElement",
    "getRawInputElement",
    "open",
    "defaultOpen",
    "onDropdownVisibleChange",
    "activeValue",
    "onActiveValueChange",
    "activeDescendantId",
    "searchValue",
    "autoClearSearchValue",
    "onSearch",
    "onSearchSplit",
    "tokenSeparators",
    "allowClear",
    "prefix",
    "suffixIcon",
    "clearIcon",
    "OptionList",
    "animation",
    "transitionName",
    "dropdownStyle",
    "dropdownClassName",
    "dropdownMatchSelectWidth",
    "dropdownRender",
    "dropdownAlign",
    "placement",
    "builtinPlacements",
    "getPopupContainer",
    "showAction",
    "onFocus",
    "onBlur",
    "onKeyUp",
    "onKeyDown",
    "onMouseDown",
  ],
  Br = [
    "value",
    "onChange",
    "removeIcon",
    "placeholder",
    "autoFocus",
    "maxTagCount",
    "maxTagTextLength",
    "maxTagPlaceholder",
    "choiceTransitionName",
    "onInputKeyDown",
    "onPopupScroll",
    "tabIndex",
  ],
  nn = function (t) {
    return t === "tags" || t === "multiple";
  },
  Hr = r.forwardRef(function (e, t) {
    var n,
      o = e.id,
      a = e.prefixCls,
      i = e.className,
      l = e.showSearch,
      s = e.tagRender,
      c = e.direction,
      f = e.omitDomProps,
      d = e.displayValues,
      v = e.onDisplayValuesChange,
      p = e.emptyOptions,
      u = e.notFoundContent,
      g = u === void 0 ? "Not Found" : u,
      m = e.onClear,
      h = e.mode,
      b = e.disabled,
      S = e.loading,
      y = e.getInputElement,
      C = e.getRawInputElement,
      A = e.open,
      F = e.defaultOpen,
      P = e.onDropdownVisibleChange,
      X = e.activeValue,
      z = e.onActiveValueChange,
      te = e.activeDescendantId,
      W = e.searchValue,
      N = e.autoClearSearchValue,
      Y = e.onSearch,
      ie = e.onSearchSplit,
      ne = e.tokenSeparators,
      B = e.allowClear,
      Z = e.prefix,
      ee = e.suffixIcon,
      oe = e.clearIcon,
      _ = e.OptionList,
      $ = e.animation,
      Q = e.transitionName,
      J = e.dropdownStyle,
      me = e.dropdownClassName,
      q = e.dropdownMatchSelectWidth,
      Oe = e.dropdownRender,
      ge = e.dropdownAlign,
      Pe = e.placement,
      he = e.builtinPlacements,
      Ie = e.getPopupContainer,
      E = e.showAction,
      w = E === void 0 ? [] : E,
      O = e.onFocus,
      j = e.onBlur,
      I = e.onKeyUp,
      H = e.onKeyDown,
      re = e.onMouseDown,
      K = gt(e, zr),
      k = nn(h),
      fe = (l !== void 0 ? l : k) || h === "combobox",
      _e = V({}, K);
    (Br.forEach(function (de) {
      delete _e[de];
    }),
      f?.forEach(function (de) {
        delete _e[de];
      }));
    var Re = r.useState(!1),
      Ne = ce(Re, 2),
      ve = Ne[0],
      Ae = Ne[1];
    r.useEffect(function () {
      Ae(Ao());
    }, []);
    var Fe = r.useRef(null),
      be = r.useRef(null),
      xe = r.useRef(null),
      Se = r.useRef(null),
      $e = r.useRef(null),
      ue = r.useRef(!1),
      Te = vr(),
      Ee = ce(Te, 3),
      We = Ee[0],
      De = Ee[1],
      Ct = Ee[2];
    r.useImperativeHandle(t, function () {
      var de, G;
      return {
        focus: (de = Se.current) === null || de === void 0 ? void 0 : de.focus,
        blur: (G = Se.current) === null || G === void 0 ? void 0 : G.blur,
        scrollTo: function (Ge) {
          var Be;
          return (Be = $e.current) === null || Be === void 0 ? void 0 : Be.scrollTo(Ge);
        },
        nativeElement: Fe.current || be.current,
      };
    });
    var je = r.useMemo(
        function () {
          var de;
          if (h !== "combobox") return W;
          var G = (de = d[0]) === null || de === void 0 ? void 0 : de.value;
          return typeof G == "string" || typeof G == "number" ? String(G) : "";
        },
        [W, h, d],
      ),
      dt = (h === "combobox" && typeof y == "function" && y()) || null,
      He = typeof C == "function" && C(),
      yt = $o(be, He == null || (n = He.props) === null || n === void 0 ? void 0 : n.ref),
      et = r.useState(!1),
      at = ce(et, 2),
      ft = at[0],
      pt = at[1];
    Dt(function () {
      pt(!0);
    }, []);
    var tt = Wt(!1, { defaultValue: F, value: A }),
      Ue = ce(tt, 2),
      it = Ue[0],
      lt = Ue[1],
      Me = ft ? it : !1,
      st = !g && p;
    (b || (st && Me && h === "combobox")) && (Me = !1);
    var Ze = st ? !1 : Me,
      R = r.useCallback(
        function (de) {
          var G = de !== void 0 ? de : !Me;
          b || (lt(G), Me !== G && P?.(G));
        },
        [b, Me, lt, P],
      ),
      L = r.useMemo(
        function () {
          return (ne || []).some(function (de) {
            return [
              `
`,
              `\r
`,
            ].includes(de);
          });
        },
        [ne],
      ),
      T = r.useContext(un) || {},
      M = T.maxCount,
      le = T.rawValues,
      we = function (G, qe, Ge) {
        if (!(k && en(M) && le?.size >= M)) {
          var Be = !0,
            Ve = G;
          z?.(null);
          var mt = _r(G, ne, en(M) ? M - le.size : void 0),
            ct = Ge ? null : mt;
          return (
            h !== "combobox" && ct && ((Ve = ""), ie?.(ct), R(!1), (Be = !1)),
            Y && je !== Ve && Y(Ve, { source: qe ? "typing" : "effect" }),
            Be
          );
        }
      },
      Qe = function (G) {
        !G || !G.trim() || Y(G, { source: "submit" });
      };
    (r.useEffect(
      function () {
        !Me && !k && h !== "combobox" && we("", !1, !1);
      },
      [Me],
    ),
      r.useEffect(
        function () {
          (it && b && lt(!1), b && !ue.current && De(!1));
        },
        [b],
      ));
    var Ye = qn(),
      nt = ce(Ye, 2),
      Le = nt[0],
      ot = nt[1],
      ht = r.useRef(!1),
      Tt = function (G) {
        var qe = Le(),
          Ge = G.key,
          Be = Ge === "Enter";
        if (
          (Be && (h !== "combobox" && G.preventDefault(), Me || R(!0)),
          ot(!!je),
          Ge === "Backspace" && !qe && k && !je && d.length)
        ) {
          for (var Ve = Xe(d), mt = null, ct = Ve.length - 1; ct >= 0; ct -= 1) {
            var It = Ve[ct];
            if (!It.disabled) {
              (Ve.splice(ct, 1), (mt = It));
              break;
            }
          }
          mt && v(Ve, { type: "remove", values: [mt] });
        }
        for (var Et = arguments.length, $t = new Array(Et > 1 ? Et - 1 : 0), Ht = 1; Ht < Et; Ht++)
          $t[Ht - 1] = arguments[Ht];
        if (Me && (!Be || !ht.current)) {
          var At;
          (Be && (ht.current = !0),
            (At = $e.current) === null || At === void 0 || At.onKeyDown.apply(At, [G].concat($t)));
        }
        H?.apply(void 0, [G].concat($t));
      },
      Bt = function (G) {
        for (var qe = arguments.length, Ge = new Array(qe > 1 ? qe - 1 : 0), Be = 1; Be < qe; Be++)
          Ge[Be - 1] = arguments[Be];
        if (Me) {
          var Ve;
          (Ve = $e.current) === null || Ve === void 0 || Ve.onKeyUp.apply(Ve, [G].concat(Ge));
        }
        (G.key === "Enter" && (ht.current = !1), I?.apply(void 0, [G].concat(Ge)));
      },
      rt = function (G) {
        var qe = d.filter(function (Ge) {
          return Ge !== G;
        });
        v(qe, { type: "remove", values: [G] });
      },
      Je = function () {
        ht.current = !1;
      },
      D = r.useRef(!1),
      x = function () {
        (De(!0), b || (O && !D.current && O.apply(void 0, arguments), w.includes("focus") && R(!0)), (D.current = !0));
      },
      ae = function () {
        ((ue.current = !0),
          De(!1, function () {
            ((D.current = !1), (ue.current = !1), R(!1));
          }),
          !b &&
            (je && (h === "tags" ? Y(je, { source: "submit" }) : h === "multiple" && Y("", { source: "blur" })),
            j && j.apply(void 0, arguments)));
      },
      pe = [];
    r.useEffect(function () {
      return function () {
        (pe.forEach(function (de) {
          return clearTimeout(de);
        }),
          pe.splice(0, pe.length));
      };
    }, []);
    var ze = function (G) {
        var qe,
          Ge = G.target,
          Be = (qe = xe.current) === null || qe === void 0 ? void 0 : qe.getPopupElement();
        if (Be && Be.contains(Ge)) {
          var Ve = setTimeout(function () {
            var Et = pe.indexOf(Ve);
            if ((Et !== -1 && pe.splice(Et, 1), Ct(), !ve && !Be.contains(document.activeElement))) {
              var $t;
              ($t = Se.current) === null || $t === void 0 || $t.focus();
            }
          });
          pe.push(Ve);
        }
        for (var mt = arguments.length, ct = new Array(mt > 1 ? mt - 1 : 0), It = 1; It < mt; It++)
          ct[It - 1] = arguments[It];
        re?.apply(void 0, [G].concat(ct));
      },
      xt = r.useState({}),
      vt = ce(xt, 2),
      Nt = vt[1];
    function qt() {
      Nt({});
    }
    var _t;
    (He &&
      (_t = function (G) {
        R(G);
      }),
      mr(
        function () {
          var de;
          return [Fe.current, (de = xe.current) === null || de === void 0 ? void 0 : de.getPopupElement()];
        },
        Ze,
        R,
        !!He,
      ));
    var Lt = r.useMemo(
        function () {
          return V(
            V({}, e),
            {},
            { notFoundContent: g, open: Me, triggerOpen: Ze, id: o, showSearch: fe, multiple: k, toggleOpen: R },
          );
        },
        [e, g, Ze, Me, o, fe, k, R],
      ),
      mn = !!ee || S,
      gn;
    mn &&
      (gn = r.createElement(Yt, {
        className: ye("".concat(a, "-arrow"), se({}, "".concat(a, "-arrow-loading"), S)),
        customizeIcon: ee,
        customizeIconProps: { loading: S, searchValue: je, open: Me, focused: We, showSearch: fe },
      }));
    var go = function () {
        var G;
        (m?.(),
          (G = Se.current) === null || G === void 0 || G.focus(),
          v([], { type: "clear", values: d }),
          we("", !1, !1));
      },
      pn = dr(a, go, d, B, oe, b, je, h),
      po = pn.allowClear,
      ho = pn.clearIcon,
      bo = r.createElement(_, { ref: $e }),
      So = ye(
        a,
        i,
        se(
          se(
            se(
              se(
                se(
                  se(
                    se(
                      se(
                        se(se({}, "".concat(a, "-focused"), We), "".concat(a, "-multiple"), k),
                        "".concat(a, "-single"),
                        !k,
                      ),
                      "".concat(a, "-allow-clear"),
                      B,
                    ),
                    "".concat(a, "-show-arrow"),
                    mn,
                  ),
                  "".concat(a, "-disabled"),
                  b,
                ),
                "".concat(a, "-loading"),
                S,
              ),
              "".concat(a, "-open"),
              Me,
            ),
            "".concat(a, "-customize-input"),
            dt,
          ),
          "".concat(a, "-show-search"),
          fe,
        ),
      ),
      hn = r.createElement(
        Tr,
        {
          ref: xe,
          disabled: b,
          prefixCls: a,
          visible: Ze,
          popupElement: bo,
          animation: $,
          transitionName: Q,
          dropdownStyle: J,
          dropdownClassName: me,
          direction: c,
          dropdownMatchSelectWidth: q,
          dropdownRender: Oe,
          dropdownAlign: ge,
          placement: Pe,
          builtinPlacements: he,
          getPopupContainer: Ie,
          empty: p,
          getTriggerDOMNode: function (G) {
            return be.current || G;
          },
          onPopupVisibleChange: _t,
          onPopupMouseEnter: qt,
        },
        He
          ? r.cloneElement(He, { ref: yt })
          : r.createElement(
              Er,
              Ke({}, e, {
                domRef: be,
                prefixCls: a,
                inputElement: dt,
                ref: Se,
                id: o,
                prefix: Z,
                showSearch: fe,
                autoClearSearchValue: N,
                mode: h,
                activeDescendantId: te,
                tagRender: s,
                values: d,
                open: Me,
                onToggleOpen: R,
                activeValue: X,
                searchValue: je,
                onSearch: we,
                onSearchSubmit: Qe,
                onRemove: rt,
                tokenWithEnter: L,
                onInputBlur: Je,
              }),
            ),
      ),
      Gt;
    return (
      He
        ? (Gt = hn)
        : (Gt = r.createElement(
            "div",
            Ke({ className: So }, _e, { ref: Fe, onMouseDown: ze, onKeyDown: Tt, onKeyUp: Bt, onFocus: x, onBlur: ae }),
            r.createElement(Lr, { visible: We && !Me, values: d }),
            hn,
            gn,
            po && ho,
          )),
      r.createElement(Yn.Provider, { value: Lt }, Gt)
    );
  }),
  dn = function () {
    return null;
  };
dn.isSelectOptGroup = !0;
var fn = function () {
  return null;
};
fn.isSelectOption = !0;
var kn = r.forwardRef(function (e, t) {
  var n = e.height,
    o = e.offsetY,
    a = e.offsetX,
    i = e.children,
    l = e.prefixCls,
    s = e.onInnerResize,
    c = e.innerProps,
    f = e.rtl,
    d = e.extra,
    v = {},
    p = { display: "flex", flexDirection: "column" };
  return (
    o !== void 0 &&
      ((v = { height: n, position: "relative", overflow: "hidden" }),
      (p = V(
        V({}, p),
        {},
        se(
          se(
            se(
              se(
                se({ transform: "translateY(".concat(o, "px)") }, f ? "marginRight" : "marginLeft", -a),
                "position",
                "absolute",
              ),
              "left",
              0,
            ),
            "right",
            0,
          ),
          "top",
          0,
        ),
      ))),
    r.createElement(
      "div",
      { style: v },
      r.createElement(
        Kn,
        {
          onResize: function (g) {
            var m = g.offsetHeight;
            m && s && s();
          },
        },
        r.createElement(
          "div",
          Ke({ style: p, className: ye(se({}, "".concat(l, "-holder-inner"), l)), ref: t }, c),
          i,
          d,
        ),
      ),
    )
  );
});
kn.displayName = "Filler";
function Ar(e) {
  var t = e.children,
    n = e.setRef,
    o = r.useCallback(function (a) {
      n(a);
    }, []);
  return r.cloneElement(t, { ref: o });
}
function jr(e, t, n, o, a, i, l, s) {
  var c = s.getKey;
  return e.slice(t, n + 1).map(function (f, d) {
    var v = t + d,
      p = l(f, v, { style: { width: o }, offsetX: a }),
      u = c(f);
    return r.createElement(
      Ar,
      {
        key: u,
        setRef: function (m) {
          return i(f, m);
        },
      },
      p,
    );
  });
}
function Vr(e, t, n) {
  var o = e.length,
    a = t.length,
    i,
    l;
  if (o === 0 && a === 0) return null;
  o < a ? ((i = e), (l = t)) : ((i = t), (l = e));
  var s = { __EMPTY_ITEM__: !0 };
  function c(g) {
    return g !== void 0 ? n(g) : s;
  }
  for (var f = null, d = Math.abs(o - a) !== 1, v = 0; v < l.length; v += 1) {
    var p = c(i[v]),
      u = c(l[v]);
    if (p !== u) {
      ((f = v), (d = d || p !== c(l[v + 1])));
      break;
    }
  }
  return f === null ? null : { index: f, multiple: d };
}
function Fr(e, t, n) {
  var o = r.useState(e),
    a = ce(o, 2),
    i = a[0],
    l = a[1],
    s = r.useState(null),
    c = ce(s, 2),
    f = c[0],
    d = c[1];
  return (
    r.useEffect(
      function () {
        var v = Vr(i || [], e || [], t);
        (v?.index !== void 0 && d(e[v.index]), l(e));
      },
      [e],
    ),
    [f]
  );
}
var Rn = (typeof navigator > "u" ? "undefined" : Rt(navigator)) === "object" && /Firefox/i.test(navigator.userAgent);
const eo = function (e, t, n, o) {
  var a = r.useRef(!1),
    i = r.useRef(null);
  function l() {
    (clearTimeout(i.current),
      (a.current = !0),
      (i.current = setTimeout(function () {
        a.current = !1;
      }, 50)));
  }
  var s = r.useRef({ top: e, bottom: t, left: n, right: o });
  return (
    (s.current.top = e),
    (s.current.bottom = t),
    (s.current.left = n),
    (s.current.right = o),
    function (c, f) {
      var d = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : !1,
        v = c
          ? (f < 0 && s.current.left) || (f > 0 && s.current.right)
          : (f < 0 && s.current.top) || (f > 0 && s.current.bottom);
      return (d && v ? (clearTimeout(i.current), (a.current = !1)) : (!v || a.current) && l(), !a.current && v);
    }
  );
};
function Wr(e, t, n, o, a, i, l) {
  var s = r.useRef(0),
    c = r.useRef(null),
    f = r.useRef(null),
    d = r.useRef(!1),
    v = eo(t, n, o, a);
  function p(S, y) {
    if ((ut.cancel(c.current), !v(!1, y))) {
      var C = S;
      if (!C._virtualHandled) C._virtualHandled = !0;
      else return;
      ((s.current += y),
        (f.current = y),
        Rn || C.preventDefault(),
        (c.current = ut(function () {
          var A = d.current ? 10 : 1;
          (l(s.current * A, !1), (s.current = 0));
        })));
    }
  }
  function u(S, y) {
    (l(y, !0), Rn || S.preventDefault());
  }
  var g = r.useRef(null),
    m = r.useRef(null);
  function h(S) {
    if (e) {
      (ut.cancel(m.current),
        (m.current = ut(function () {
          g.current = null;
        }, 2)));
      var y = S.deltaX,
        C = S.deltaY,
        A = S.shiftKey,
        F = y,
        P = C;
      (g.current === "sx" || (!g.current && A && C && !y)) && ((F = C), (P = 0), (g.current = "sx"));
      var X = Math.abs(F),
        z = Math.abs(P);
      (g.current === null && (g.current = i && X > z ? "x" : "y"), g.current === "y" ? p(S, P) : u(S, F));
    }
  }
  function b(S) {
    e && (d.current = S.detail === f.current);
  }
  return [h, b];
}
function Xr(e, t, n, o) {
  var a = r.useMemo(
      function () {
        return [new Map(), []];
      },
      [e, n.id, o],
    ),
    i = ce(a, 2),
    l = i[0],
    s = i[1],
    c = function (d) {
      var v = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : d,
        p = l.get(d),
        u = l.get(v);
      if (p === void 0 || u === void 0)
        for (var g = e.length, m = s.length; m < g; m += 1) {
          var h,
            b = e[m],
            S = t(b);
          l.set(S, m);
          var y = (h = n.get(S)) !== null && h !== void 0 ? h : o;
          if (((s[m] = (s[m - 1] || 0) + y), S === d && (p = m), S === v && (u = m), p !== void 0 && u !== void 0))
            break;
        }
      return { top: s[p - 1] || 0, bottom: s[u] };
    };
  return c;
}
var Kr = (function () {
  function e() {
    (Ro(this, e),
      se(this, "maps", void 0),
      se(this, "id", 0),
      se(this, "diffRecords", new Map()),
      (this.maps = Object.create(null)));
  }
  return (
    Oo(e, [
      {
        key: "set",
        value: function (n, o) {
          (this.diffRecords.set(n, this.maps[n]), (this.maps[n] = o), (this.id += 1));
        },
      },
      {
        key: "get",
        value: function (n) {
          return this.maps[n];
        },
      },
      {
        key: "resetRecord",
        value: function () {
          this.diffRecords.clear();
        },
      },
      {
        key: "getRecord",
        value: function () {
          return this.diffRecords;
        },
      },
    ]),
    e
  );
})();
function xn(e) {
  var t = parseFloat(e);
  return isNaN(t) ? 0 : t;
}
function Ur(e, t, n) {
  var o = r.useState(0),
    a = ce(o, 2),
    i = a[0],
    l = a[1],
    s = r.useRef(new Map()),
    c = r.useRef(new Kr()),
    f = r.useRef(0);
  function d() {
    f.current += 1;
  }
  function v() {
    var u = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : !1;
    d();
    var g = function () {
      var b = !1;
      (s.current.forEach(function (S, y) {
        if (S && S.offsetParent) {
          var C = S.offsetHeight,
            A = getComputedStyle(S),
            F = A.marginTop,
            P = A.marginBottom,
            X = xn(F),
            z = xn(P),
            te = C + X + z;
          c.current.get(y) !== te && (c.current.set(y, te), (b = !0));
        }
      }),
        b &&
          l(function (S) {
            return S + 1;
          }));
    };
    if (u) g();
    else {
      f.current += 1;
      var m = f.current;
      Promise.resolve().then(function () {
        m === f.current && g();
      });
    }
  }
  function p(u, g) {
    var m = e(u);
    (s.current.get(m), g ? (s.current.set(m, g), v()) : s.current.delete(m));
  }
  return (
    r.useEffect(function () {
      return d;
    }, []),
    [p, v, c.current, i]
  );
}
var En = 14 / 15;
function Yr(e, t, n) {
  var o = r.useRef(!1),
    a = r.useRef(0),
    i = r.useRef(0),
    l = r.useRef(null),
    s = r.useRef(null),
    c,
    f = function (u) {
      if (o.current) {
        var g = Math.ceil(u.touches[0].pageX),
          m = Math.ceil(u.touches[0].pageY),
          h = a.current - g,
          b = i.current - m,
          S = Math.abs(h) > Math.abs(b);
        S ? (a.current = g) : (i.current = m);
        var y = n(S, S ? h : b, !1, u);
        (y && u.preventDefault(),
          clearInterval(s.current),
          y &&
            (s.current = setInterval(function () {
              S ? (h *= En) : (b *= En);
              var C = Math.floor(S ? h : b);
              (!n(S, C, !0) || Math.abs(C) <= 0.1) && clearInterval(s.current);
            }, 16)));
      }
    },
    d = function () {
      ((o.current = !1), c());
    },
    v = function (u) {
      (c(),
        u.touches.length === 1 &&
          !o.current &&
          ((o.current = !0),
          (a.current = Math.ceil(u.touches[0].pageX)),
          (i.current = Math.ceil(u.touches[0].pageY)),
          (l.current = u.target),
          l.current.addEventListener("touchmove", f, { passive: !1 }),
          l.current.addEventListener("touchend", d, { passive: !0 })));
    };
  ((c = function () {
    l.current && (l.current.removeEventListener("touchmove", f), l.current.removeEventListener("touchend", d));
  }),
    Dt(
      function () {
        return (
          e && t.current.addEventListener("touchstart", v, { passive: !0 }),
          function () {
            var p;
            ((p = t.current) === null || p === void 0 || p.removeEventListener("touchstart", v),
              c(),
              clearInterval(s.current));
          }
        );
      },
      [e],
    ));
}
function Mn(e) {
  return Math.floor(Math.pow(e, 0.5));
}
function on(e, t) {
  var n = "touches" in e ? e.touches[0] : e;
  return n[t ? "pageX" : "pageY"] - window[t ? "scrollX" : "scrollY"];
}
function qr(e, t, n) {
  r.useEffect(
    function () {
      var o = t.current;
      if (e && o) {
        var a = !1,
          i,
          l,
          s = function () {
            ut.cancel(i);
          },
          c = function p() {
            (s(),
              (i = ut(function () {
                (n(l), p());
              })));
          },
          f = function () {
            ((a = !1), s());
          },
          d = function (u) {
            if (!(u.target.draggable || u.button !== 0)) {
              var g = u;
              g._virtualHandled || ((g._virtualHandled = !0), (a = !0));
            }
          },
          v = function (u) {
            if (a) {
              var g = on(u, !1),
                m = o.getBoundingClientRect(),
                h = m.top,
                b = m.bottom;
              if (g <= h) {
                var S = h - g;
                ((l = -Mn(S)), c());
              } else if (g >= b) {
                var y = g - b;
                ((l = Mn(y)), c());
              } else s();
            }
          };
        return (
          o.addEventListener("mousedown", d),
          o.ownerDocument.addEventListener("mouseup", f),
          o.ownerDocument.addEventListener("mousemove", v),
          o.ownerDocument.addEventListener("dragend", f),
          function () {
            (o.removeEventListener("mousedown", d),
              o.ownerDocument.removeEventListener("mouseup", f),
              o.ownerDocument.removeEventListener("mousemove", v),
              o.ownerDocument.removeEventListener("dragend", f),
              s());
          }
        );
      }
    },
    [e],
  );
}
var Gr = 10;
function Zr(e, t, n, o, a, i, l, s) {
  var c = r.useRef(),
    f = r.useState(null),
    d = ce(f, 2),
    v = d[0],
    p = d[1];
  return (
    Dt(
      function () {
        if (v && v.times < Gr) {
          if (!e.current) {
            p(function (oe) {
              return V({}, oe);
            });
            return;
          }
          i();
          var u = v.targetAlign,
            g = v.originAlign,
            m = v.index,
            h = v.offset,
            b = e.current.clientHeight,
            S = !1,
            y = u,
            C = null;
          if (b) {
            for (var A = u || g, F = 0, P = 0, X = 0, z = Math.min(t.length - 1, m), te = 0; te <= z; te += 1) {
              var W = a(t[te]);
              P = F;
              var N = n.get(W);
              ((X = P + (N === void 0 ? o : N)), (F = X));
            }
            for (var Y = A === "top" ? h : b - h, ie = z; ie >= 0; ie -= 1) {
              var ne = a(t[ie]),
                B = n.get(ne);
              if (B === void 0) {
                S = !0;
                break;
              }
              if (((Y -= B), Y <= 0)) break;
            }
            switch (A) {
              case "top":
                C = P - h;
                break;
              case "bottom":
                C = X - b + h;
                break;
              default: {
                var Z = e.current.scrollTop,
                  ee = Z + b;
                P < Z ? (y = "top") : X > ee && (y = "bottom");
              }
            }
            (C !== null && l(C), C !== v.lastTop && (S = !0));
          }
          S && p(V(V({}, v), {}, { times: v.times + 1, targetAlign: y, lastTop: C }));
        }
      },
      [v, e.current],
    ),
    function (u) {
      if (u == null) {
        s();
        return;
      }
      if ((ut.cancel(c.current), typeof u == "number")) l(u);
      else if (u && Rt(u) === "object") {
        var g,
          m = u.align;
        "index" in u
          ? (g = u.index)
          : (g = t.findIndex(function (S) {
              return a(S) === u.key;
            }));
        var h = u.offset,
          b = h === void 0 ? 0 : h;
        p({ times: 0, index: g, offset: b, originAlign: m });
      }
    }
  );
}
var Pn = r.forwardRef(function (e, t) {
    var n = e.prefixCls,
      o = e.rtl,
      a = e.scrollOffset,
      i = e.scrollRange,
      l = e.onStartMove,
      s = e.onStopMove,
      c = e.onScroll,
      f = e.horizontal,
      d = e.spinSize,
      v = e.containerSize,
      p = e.style,
      u = e.thumbStyle,
      g = e.showScrollBar,
      m = r.useState(!1),
      h = ce(m, 2),
      b = h[0],
      S = h[1],
      y = r.useState(null),
      C = ce(y, 2),
      A = C[0],
      F = C[1],
      P = r.useState(null),
      X = ce(P, 2),
      z = X[0],
      te = X[1],
      W = !o,
      N = r.useRef(),
      Y = r.useRef(),
      ie = r.useState(g),
      ne = ce(ie, 2),
      B = ne[0],
      Z = ne[1],
      ee = r.useRef(),
      oe = function () {
        g === !0 ||
          g === !1 ||
          (clearTimeout(ee.current),
          Z(!0),
          (ee.current = setTimeout(function () {
            Z(!1);
          }, 3e3)));
      },
      _ = i - v || 0,
      $ = v - d || 0,
      Q = r.useMemo(
        function () {
          if (a === 0 || _ === 0) return 0;
          var E = a / _;
          return E * $;
        },
        [a, _, $],
      ),
      J = function (w) {
        (w.stopPropagation(), w.preventDefault());
      },
      me = r.useRef({ top: Q, dragging: b, pageY: A, startTop: z });
    me.current = { top: Q, dragging: b, pageY: A, startTop: z };
    var q = function (w) {
      (S(!0), F(on(w, f)), te(me.current.top), l(), w.stopPropagation(), w.preventDefault());
    };
    r.useEffect(function () {
      var E = function (I) {
          I.preventDefault();
        },
        w = N.current,
        O = Y.current;
      return (
        w.addEventListener("touchstart", E, { passive: !1 }),
        O.addEventListener("touchstart", q, { passive: !1 }),
        function () {
          (w.removeEventListener("touchstart", E), O.removeEventListener("touchstart", q));
        }
      );
    }, []);
    var Oe = r.useRef();
    Oe.current = _;
    var ge = r.useRef();
    ((ge.current = $),
      r.useEffect(
        function () {
          if (b) {
            var E,
              w = function (I) {
                var H = me.current,
                  re = H.dragging,
                  K = H.pageY,
                  k = H.startTop;
                ut.cancel(E);
                var fe = N.current.getBoundingClientRect(),
                  _e = v / (f ? fe.width : fe.height);
                if (re) {
                  var Re = (on(I, f) - K) * _e,
                    Ne = k;
                  !W && f ? (Ne -= Re) : (Ne += Re);
                  var ve = Oe.current,
                    Ae = ge.current,
                    Fe = Ae ? Ne / Ae : 0,
                    be = Math.ceil(Fe * ve);
                  ((be = Math.max(be, 0)),
                    (be = Math.min(be, ve)),
                    (E = ut(function () {
                      c(be, f);
                    })));
                }
              },
              O = function () {
                (S(!1), s());
              };
            return (
              window.addEventListener("mousemove", w, { passive: !0 }),
              window.addEventListener("touchmove", w, { passive: !0 }),
              window.addEventListener("mouseup", O, { passive: !0 }),
              window.addEventListener("touchend", O, { passive: !0 }),
              function () {
                (window.removeEventListener("mousemove", w),
                  window.removeEventListener("touchmove", w),
                  window.removeEventListener("mouseup", O),
                  window.removeEventListener("touchend", O),
                  ut.cancel(E));
              }
            );
          }
        },
        [b],
      ),
      r.useEffect(
        function () {
          return (
            oe(),
            function () {
              clearTimeout(ee.current);
            }
          );
        },
        [a],
      ),
      r.useImperativeHandle(t, function () {
        return { delayHidden: oe };
      }));
    var Pe = "".concat(n, "-scrollbar"),
      he = { position: "absolute", visibility: B ? null : "hidden" },
      Ie = {
        position: "absolute",
        borderRadius: 99,
        background: "var(--rc-virtual-list-scrollbar-bg, rgba(0, 0, 0, 0.5))",
        cursor: "pointer",
        userSelect: "none",
      };
    return (
      f
        ? (Object.assign(he, { height: 8, left: 0, right: 0, bottom: 0 }),
          Object.assign(Ie, se({ height: "100%", width: d }, W ? "left" : "right", Q)))
        : (Object.assign(he, se({ width: 8, top: 0, bottom: 0 }, W ? "right" : "left", 0)),
          Object.assign(Ie, { width: "100%", height: d, top: Q })),
      r.createElement(
        "div",
        {
          ref: N,
          className: ye(
            Pe,
            se(
              se(se({}, "".concat(Pe, "-horizontal"), f), "".concat(Pe, "-vertical"), !f),
              "".concat(Pe, "-visible"),
              B,
            ),
          ),
          style: V(V({}, he), p),
          onMouseDown: J,
          onMouseMove: oe,
        },
        r.createElement("div", {
          ref: Y,
          className: ye("".concat(Pe, "-thumb"), se({}, "".concat(Pe, "-thumb-moving"), b)),
          style: V(V({}, Ie), u),
          onMouseDown: q,
        }),
      )
    );
  }),
  Qr = 20;
function Dn() {
  var e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : 0,
    t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 0,
    n = (e / t) * e;
  return (isNaN(n) && (n = 0), (n = Math.max(n, Qr)), Math.floor(n));
}
var Jr = [
    "prefixCls",
    "className",
    "height",
    "itemHeight",
    "fullHeight",
    "style",
    "data",
    "children",
    "itemKey",
    "virtual",
    "direction",
    "scrollWidth",
    "component",
    "onScroll",
    "onVirtualScroll",
    "onVisibleChange",
    "innerProps",
    "extraRender",
    "styles",
    "showScrollBar",
  ],
  kr = [],
  ea = { overflowY: "auto", overflowAnchor: "none" };
function ta(e, t) {
  var n = e.prefixCls,
    o = n === void 0 ? "rc-virtual-list" : n,
    a = e.className,
    i = e.height,
    l = e.itemHeight,
    s = e.fullHeight,
    c = s === void 0 ? !0 : s,
    f = e.style,
    d = e.data,
    v = e.children,
    p = e.itemKey,
    u = e.virtual,
    g = e.direction,
    m = e.scrollWidth,
    h = e.component,
    b = h === void 0 ? "div" : h,
    S = e.onScroll,
    y = e.onVirtualScroll,
    C = e.onVisibleChange,
    A = e.innerProps,
    F = e.extraRender,
    P = e.styles,
    X = e.showScrollBar,
    z = X === void 0 ? "optional" : X,
    te = gt(e, Jr),
    W = r.useCallback(
      function (D) {
        return typeof p == "function" ? p(D) : D?.[p];
      },
      [p],
    ),
    N = Ur(W),
    Y = ce(N, 4),
    ie = Y[0],
    ne = Y[1],
    B = Y[2],
    Z = Y[3],
    ee = !!(u !== !1 && i && l),
    oe = r.useMemo(
      function () {
        return Object.values(B.maps).reduce(function (D, x) {
          return D + x;
        }, 0);
      },
      [B.id, B.maps],
    ),
    _ = ee && d && (Math.max(l * d.length, oe) > i || !!m),
    $ = g === "rtl",
    Q = ye(o, se({}, "".concat(o, "-rtl"), $), a),
    J = d || kr,
    me = r.useRef(),
    q = r.useRef(),
    Oe = r.useRef(),
    ge = r.useState(0),
    Pe = ce(ge, 2),
    he = Pe[0],
    Ie = Pe[1],
    E = r.useState(0),
    w = ce(E, 2),
    O = w[0],
    j = w[1],
    I = r.useState(!1),
    H = ce(I, 2),
    re = H[0],
    K = H[1],
    k = function () {
      K(!0);
    },
    fe = function () {
      K(!1);
    },
    _e = { getKey: W };
  function Re(D) {
    Ie(function (x) {
      var ae;
      typeof D == "function" ? (ae = D(x)) : (ae = D);
      var pe = pt(ae);
      return ((me.current.scrollTop = pe), pe);
    });
  }
  var Ne = r.useRef({ start: 0, end: J.length }),
    ve = r.useRef(),
    Ae = Fr(J, W),
    Fe = ce(Ae, 1),
    be = Fe[0];
  ve.current = be;
  var xe = r.useMemo(
      function () {
        if (!ee) return { scrollHeight: void 0, start: 0, end: J.length - 1, offset: void 0 };
        if (!_) {
          var D;
          return {
            scrollHeight: ((D = q.current) === null || D === void 0 ? void 0 : D.offsetHeight) || 0,
            start: 0,
            end: J.length - 1,
            offset: void 0,
          };
        }
        for (var x = 0, ae, pe, ze, xt = J.length, vt = 0; vt < xt; vt += 1) {
          var Nt = J[vt],
            qt = W(Nt),
            _t = B.get(qt),
            Lt = x + (_t === void 0 ? l : _t);
          (Lt >= he && ae === void 0 && ((ae = vt), (pe = x)), Lt > he + i && ze === void 0 && (ze = vt), (x = Lt));
        }
        return (
          ae === void 0 && ((ae = 0), (pe = 0), (ze = Math.ceil(i / l))),
          ze === void 0 && (ze = J.length - 1),
          (ze = Math.min(ze + 1, J.length - 1)),
          { scrollHeight: x, start: ae, end: ze, offset: pe }
        );
      },
      [_, ee, he, J, Z, i],
    ),
    Se = xe.scrollHeight,
    $e = xe.start,
    ue = xe.end,
    Te = xe.offset;
  ((Ne.current.start = $e),
    (Ne.current.end = ue),
    r.useLayoutEffect(
      function () {
        var D = B.getRecord();
        if (D.size === 1) {
          var x = Array.from(D.keys())[0],
            ae = D.get(x),
            pe = J[$e];
          if (pe && ae === void 0) {
            var ze = W(pe);
            if (ze === x) {
              var xt = B.get(x),
                vt = xt - l;
              Re(function (Nt) {
                return Nt + vt;
              });
            }
          }
        }
        B.resetRecord();
      },
      [Se],
    ));
  var Ee = r.useState({ width: 0, height: i }),
    We = ce(Ee, 2),
    De = We[0],
    Ct = We[1],
    je = function (x) {
      Ct({ width: x.offsetWidth, height: x.offsetHeight });
    },
    dt = r.useRef(),
    He = r.useRef(),
    yt = r.useMemo(
      function () {
        return Dn(De.width, m);
      },
      [De.width, m],
    ),
    et = r.useMemo(
      function () {
        return Dn(De.height, Se);
      },
      [De.height, Se],
    ),
    at = Se - i,
    ft = r.useRef(at);
  ft.current = at;
  function pt(D) {
    var x = D;
    return (Number.isNaN(ft.current) || (x = Math.min(x, ft.current)), (x = Math.max(x, 0)), x);
  }
  var tt = he <= 0,
    Ue = he >= at,
    it = O <= 0,
    lt = O >= m,
    Me = eo(tt, Ue, it, lt),
    st = function () {
      return { x: $ ? -O : O, y: he };
    },
    Ze = r.useRef(st()),
    R = bn(function (D) {
      if (y) {
        var x = V(V({}, st()), D);
        (Ze.current.x !== x.x || Ze.current.y !== x.y) && (y(x), (Ze.current = x));
      }
    });
  function L(D, x) {
    var ae = D;
    x
      ? (Sn.flushSync(function () {
          j(ae);
        }),
        R())
      : Re(ae);
  }
  function T(D) {
    var x = D.currentTarget.scrollTop;
    (x !== he && Re(x), S?.(D), R());
  }
  var M = function (x) {
      var ae = x,
        pe = m ? m - De.width : 0;
      return ((ae = Math.max(ae, 0)), (ae = Math.min(ae, pe)), ae);
    },
    le = bn(function (D, x) {
      x
        ? (Sn.flushSync(function () {
            j(function (ae) {
              var pe = ae + ($ ? -D : D);
              return M(pe);
            });
          }),
          R())
        : Re(function (ae) {
            var pe = ae + D;
            return pe;
          });
    }),
    we = Wr(ee, tt, Ue, it, lt, !!m, le),
    Qe = ce(we, 2),
    Ye = Qe[0],
    nt = Qe[1];
  (Yr(ee, me, function (D, x, ae, pe) {
    var ze = pe;
    return Me(D, x, ae)
      ? !1
      : !ze || !ze._virtualHandled
        ? (ze && (ze._virtualHandled = !0),
          Ye({ preventDefault: function () {}, deltaX: D ? x : 0, deltaY: D ? 0 : x }),
          !0)
        : !1;
  }),
    qr(_, me, function (D) {
      Re(function (x) {
        return x + D;
      });
    }),
    Dt(
      function () {
        function D(ae) {
          var pe = tt && ae.detail < 0,
            ze = Ue && ae.detail > 0;
          ee && !pe && !ze && ae.preventDefault();
        }
        var x = me.current;
        return (
          x.addEventListener("wheel", Ye, { passive: !1 }),
          x.addEventListener("DOMMouseScroll", nt, { passive: !0 }),
          x.addEventListener("MozMousePixelScroll", D, { passive: !1 }),
          function () {
            (x.removeEventListener("wheel", Ye),
              x.removeEventListener("DOMMouseScroll", nt),
              x.removeEventListener("MozMousePixelScroll", D));
          }
        );
      },
      [ee, tt, Ue],
    ),
    Dt(
      function () {
        if (m) {
          var D = M(O);
          (j(D), R({ x: D }));
        }
      },
      [De.width, m],
    ));
  var Le = function () {
      var x, ae;
      ((x = dt.current) === null || x === void 0 || x.delayHidden(),
        (ae = He.current) === null || ae === void 0 || ae.delayHidden());
    },
    ot = Zr(
      me,
      J,
      B,
      l,
      W,
      function () {
        return ne(!0);
      },
      Re,
      Le,
    );
  (r.useImperativeHandle(t, function () {
    return {
      nativeElement: Oe.current,
      getScrollInfo: st,
      scrollTo: function (x) {
        function ae(pe) {
          return pe && Rt(pe) === "object" && ("left" in pe || "top" in pe);
        }
        ae(x) ? (x.left !== void 0 && j(M(x.left)), ot(x.top)) : ot(x);
      },
    };
  }),
    Dt(
      function () {
        if (C) {
          var D = J.slice($e, ue + 1);
          C(D, J);
        }
      },
      [$e, ue, J],
    ));
  var ht = Xr(J, W, B, l),
    Tt = F?.({ start: $e, end: ue, virtual: _, offsetX: O, offsetY: Te, rtl: $, getSize: ht }),
    Bt = jr(J, $e, ue, m, O, ie, v, _e),
    rt = null;
  i &&
    ((rt = V(se({}, c ? "height" : "maxHeight", i), ea)),
    ee && ((rt.overflowY = "hidden"), m && (rt.overflowX = "hidden"), re && (rt.pointerEvents = "none")));
  var Je = {};
  return (
    $ && (Je.dir = "rtl"),
    r.createElement(
      "div",
      Ke({ ref: Oe, style: V(V({}, f), {}, { position: "relative" }), className: Q }, Je, te),
      r.createElement(
        Kn,
        { onResize: je },
        r.createElement(
          b,
          { className: "".concat(o, "-holder"), style: rt, ref: me, onScroll: T, onMouseEnter: Le },
          r.createElement(
            kn,
            {
              prefixCls: o,
              height: Se,
              offsetX: O,
              offsetY: Te,
              scrollWidth: m,
              onInnerResize: ne,
              ref: q,
              innerProps: A,
              rtl: $,
              extra: Tt,
            },
            Bt,
          ),
        ),
      ),
      _ &&
        Se > i &&
        r.createElement(Pn, {
          ref: dt,
          prefixCls: o,
          scrollOffset: he,
          scrollRange: Se,
          rtl: $,
          onScroll: L,
          onStartMove: k,
          onStopMove: fe,
          spinSize: et,
          containerSize: De.height,
          style: P?.verticalScrollBar,
          thumbStyle: P?.verticalScrollBarThumb,
          showScrollBar: z,
        }),
      _ &&
        m > De.width &&
        r.createElement(Pn, {
          ref: He,
          prefixCls: o,
          scrollOffset: O,
          scrollRange: m,
          rtl: $,
          onScroll: L,
          onStartMove: k,
          onStopMove: fe,
          spinSize: yt,
          containerSize: De.width,
          horizontal: !0,
          style: P?.horizontalScrollBar,
          thumbStyle: P?.horizontalScrollBarThumb,
          showScrollBar: z,
        }),
    )
  );
}
var to = r.forwardRef(ta);
to.displayName = "List";
function na() {
  return /(mac\sos|macintosh)/i.test(navigator.appVersion);
}
var oa = ["disabled", "title", "children", "style", "className"];
function Tn(e) {
  return typeof e == "string" || typeof e == "number";
}
var ra = function (t, n) {
    var o = fr(),
      a = o.prefixCls,
      i = o.id,
      l = o.open,
      s = o.multiple,
      c = o.mode,
      f = o.searchValue,
      d = o.toggleOpen,
      v = o.notFoundContent,
      p = o.onPopupScroll,
      u = r.useContext(un),
      g = u.maxCount,
      m = u.flattenOptions,
      h = u.onActiveValue,
      b = u.defaultActiveFirstOption,
      S = u.onSelect,
      y = u.menuItemSelectedIcon,
      C = u.rawValues,
      A = u.fieldNames,
      F = u.virtual,
      P = u.direction,
      X = u.listHeight,
      z = u.listItemHeight,
      te = u.optionRender,
      W = "".concat(a, "-item"),
      N = xo(
        function () {
          return m;
        },
        [l, m],
        function (E, w) {
          return w[0] && E[1] !== w[1];
        },
      ),
      Y = r.useRef(null),
      ie = r.useMemo(
        function () {
          return s && en(g) && C?.size >= g;
        },
        [s, g, C?.size],
      ),
      ne = function (w) {
        w.preventDefault();
      },
      B = function (w) {
        var O;
        (O = Y.current) === null || O === void 0 || O.scrollTo(typeof w == "number" ? { index: w } : w);
      },
      Z = r.useCallback(
        function (E) {
          return c === "combobox" ? !1 : C.has(E);
        },
        [c, Xe(C).toString(), C.size],
      ),
      ee = function (w) {
        for (
          var O = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 1, j = N.length, I = 0;
          I < j;
          I += 1
        ) {
          var H = (w + I * O + j) % j,
            re = N[H] || {},
            K = re.group,
            k = re.data;
          if (!K && !(k != null && k.disabled) && (Z(k.value) || !ie)) return H;
        }
        return -1;
      },
      oe = r.useState(function () {
        return ee(0);
      }),
      _ = ce(oe, 2),
      $ = _[0],
      Q = _[1],
      J = function (w) {
        var O = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : !1;
        Q(w);
        var j = { source: O ? "keyboard" : "mouse" },
          I = N[w];
        if (!I) {
          h(null, -1, j);
          return;
        }
        h(I.value, w, j);
      };
    r.useEffect(
      function () {
        J(b !== !1 ? ee(0) : -1);
      },
      [N.length, f],
    );
    var me = r.useCallback(
      function (E) {
        return c === "combobox" ? String(E).toLowerCase() === f.toLowerCase() : C.has(E);
      },
      [c, f, Xe(C).toString(), C.size],
    );
    r.useEffect(
      function () {
        var E = setTimeout(function () {
          if (!s && l && C.size === 1) {
            var O = Array.from(C)[0],
              j = N.findIndex(function (I) {
                var H = I.data;
                return f ? String(H.value).startsWith(f) : H.value === O;
              });
            j !== -1 && (J(j), B(j));
          }
        });
        if (l) {
          var w;
          (w = Y.current) === null || w === void 0 || w.scrollTo(void 0);
        }
        return function () {
          return clearTimeout(E);
        };
      },
      [l, f],
    );
    var q = function (w) {
      (w !== void 0 && S(w, { selected: !C.has(w) }), s || d(!1));
    };
    if (
      (r.useImperativeHandle(n, function () {
        return {
          onKeyDown: function (w) {
            var O = w.which,
              j = w.ctrlKey;
            switch (O) {
              case U.N:
              case U.P:
              case U.UP:
              case U.DOWN: {
                var I = 0;
                if (
                  (O === U.UP
                    ? (I = -1)
                    : O === U.DOWN
                      ? (I = 1)
                      : na() && j && (O === U.N ? (I = 1) : O === U.P && (I = -1)),
                  I !== 0)
                ) {
                  var H = ee($ + I, I);
                  (B(H), J(H, !0));
                }
                break;
              }
              case U.TAB:
              case U.ENTER: {
                var re,
                  K = N[$];
                (K && !(K != null && (re = K.data) !== null && re !== void 0 && re.disabled) && !ie
                  ? q(K.value)
                  : q(void 0),
                  l && w.preventDefault());
                break;
              }
              case U.ESC:
                (d(!1), l && w.stopPropagation());
            }
          },
          onKeyUp: function () {},
          scrollTo: function (w) {
            B(w);
          },
        };
      }),
      N.length === 0)
    )
      return r.createElement(
        "div",
        { role: "listbox", id: "".concat(i, "_list"), className: "".concat(W, "-empty"), onMouseDown: ne },
        v,
      );
    var Oe = Object.keys(A).map(function (E) {
        return A[E];
      }),
      ge = function (w) {
        return w.label;
      };
    function Pe(E, w) {
      var O = E.group;
      return { role: O ? "presentation" : "option", id: "".concat(i, "_list_").concat(w) };
    }
    var he = function (w) {
        var O = N[w];
        if (!O) return null;
        var j = O.data || {},
          I = j.value,
          H = O.group,
          re = Ft(j, !0),
          K = ge(O);
        return O
          ? r.createElement(
              "div",
              Ke({ "aria-label": typeof K == "string" && !H ? K : null }, re, { key: w }, Pe(O, w), {
                "aria-selected": me(I),
              }),
              I,
            )
          : null;
      },
      Ie = { role: "listbox", id: "".concat(i, "_list") };
    return r.createElement(
      r.Fragment,
      null,
      F &&
        r.createElement(
          "div",
          Ke({}, Ie, { style: { height: 0, width: 0, overflow: "hidden" } }),
          he($ - 1),
          he($),
          he($ + 1),
        ),
      r.createElement(
        to,
        {
          itemKey: "key",
          ref: Y,
          data: N,
          height: X,
          itemHeight: z,
          fullHeight: !1,
          onMouseDown: ne,
          onScroll: p,
          virtual: F,
          direction: P,
          innerProps: F ? null : Ie,
        },
        function (E, w) {
          var O = E.group,
            j = E.groupOption,
            I = E.data,
            H = E.label,
            re = E.value,
            K = I.key;
          if (O) {
            var k,
              fe = (k = I.title) !== null && k !== void 0 ? k : Tn(H) ? H.toString() : void 0;
            return r.createElement(
              "div",
              { className: ye(W, "".concat(W, "-group"), I.className), title: fe },
              H !== void 0 ? H : K,
            );
          }
          var _e = I.disabled,
            Re = I.title;
          I.children;
          var Ne = I.style,
            ve = I.className,
            Ae = gt(I, oa),
            Fe = Vn(Ae, Oe),
            be = Z(re),
            xe = _e || (!be && ie),
            Se = "".concat(W, "-option"),
            $e = ye(
              W,
              Se,
              ve,
              se(
                se(
                  se(se({}, "".concat(Se, "-grouped"), j), "".concat(Se, "-active"), $ === w && !xe),
                  "".concat(Se, "-disabled"),
                  xe,
                ),
                "".concat(Se, "-selected"),
                be,
              ),
            ),
            ue = ge(E),
            Te = !y || typeof y == "function" || be,
            Ee = typeof ue == "number" ? ue : ue || re,
            We = Tn(Ee) ? Ee.toString() : void 0;
          return (
            Re !== void 0 && (We = Re),
            r.createElement(
              "div",
              Ke({}, Ft(Fe), F ? {} : Pe(E, w), {
                "aria-selected": me(re),
                className: $e,
                title: We,
                onMouseMove: function () {
                  $ === w || xe || J(w);
                },
                onClick: function () {
                  xe || q(re);
                },
                style: Ne,
              }),
              r.createElement(
                "div",
                { className: "".concat(Se, "-content") },
                typeof te == "function" ? te(E, { index: w }) : Ee,
              ),
              r.isValidElement(y) || be,
              Te &&
                r.createElement(
                  Yt,
                  {
                    className: "".concat(W, "-option-state"),
                    customizeIcon: y,
                    customizeIconProps: { value: re, disabled: xe, isSelected: be },
                  },
                  be ? "✓" : null,
                ),
            )
          );
        },
      ),
    );
  },
  aa = r.forwardRef(ra);
const ia = function (e, t) {
  var n = r.useRef({ values: new Map(), options: new Map() }),
    o = r.useMemo(
      function () {
        var i = n.current,
          l = i.values,
          s = i.options,
          c = e.map(function (v) {
            if (v.label === void 0) {
              var p;
              return V(V({}, v), {}, { label: (p = l.get(v.value)) === null || p === void 0 ? void 0 : p.label });
            }
            return v;
          }),
          f = new Map(),
          d = new Map();
        return (
          c.forEach(function (v) {
            (f.set(v.value, v), d.set(v.value, t.get(v.value) || s.get(v.value)));
          }),
          (n.current.values = f),
          (n.current.options = d),
          c
        );
      },
      [e, t],
    ),
    a = r.useCallback(
      function (i) {
        return t.get(i) || n.current.options.get(i);
      },
      [t],
    );
  return [o, a];
};
function Zt(e, t) {
  return Zn(e).join("").toUpperCase().includes(t);
}
const la = function (e, t, n, o, a) {
  return r.useMemo(
    function () {
      if (!n || o === !1) return e;
      var i = t.options,
        l = t.label,
        s = t.value,
        c = [],
        f = typeof o == "function",
        d = n.toUpperCase(),
        v = f
          ? o
          : function (u, g) {
              return a ? Zt(g[a], d) : g[i] ? Zt(g[l !== "children" ? l : "label"], d) : Zt(g[s], d);
            },
        p = f
          ? function (u) {
              return tn(u);
            }
          : function (u) {
              return u;
            };
      return (
        e.forEach(function (u) {
          if (u[i]) {
            var g = v(n, p(u));
            if (g) c.push(u);
            else {
              var m = u[i].filter(function (h) {
                return v(n, p(h));
              });
              m.length && c.push(V(V({}, u), {}, se({}, i, m)));
            }
            return;
          }
          v(n, p(u)) && c.push(u);
        }),
        c
      );
    },
    [e, o, a, n, t],
  );
};
var Nn = 0,
  sa = Eo();
function ca() {
  var e;
  return (sa ? ((e = Nn), (Nn += 1)) : (e = "TEST_OR_SSR"), e);
}
function ua(e) {
  var t = r.useState(),
    n = ce(t, 2),
    o = n[0],
    a = n[1];
  return (
    r.useEffect(function () {
      a("rc_select_".concat(ca()));
    }, []),
    e || o
  );
}
var da = ["children", "value"],
  fa = ["children"];
function va(e) {
  var t = e,
    n = t.key,
    o = t.props,
    a = o.children,
    i = o.value,
    l = gt(o, da);
  return V({ key: n, value: i !== void 0 ? i : n, children: a }, l);
}
function no(e) {
  var t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : !1;
  return Xo(e)
    .map(function (n, o) {
      if (!r.isValidElement(n) || !n.type) return null;
      var a = n,
        i = a.type.isSelectOptGroup,
        l = a.key,
        s = a.props,
        c = s.children,
        f = gt(s, fa);
      return t || !i
        ? va(n)
        : V(V({ key: "__RC_SELECT_GRP__".concat(l === null ? o : l, "__"), label: l }, f), {}, { options: no(c) });
    })
    .filter(function (n) {
      return n;
    });
}
var ma = function (t, n, o, a, i) {
  return r.useMemo(
    function () {
      var l = t,
        s = !t;
      s && (l = no(n));
      var c = new Map(),
        f = new Map(),
        d = function (u, g, m) {
          m && typeof m == "string" && u.set(g[m], g);
        },
        v = function p(u) {
          for (
            var g = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : !1, m = 0;
            m < u.length;
            m += 1
          ) {
            var h = u[m];
            !h[o.options] || g ? (c.set(h[o.value], h), d(f, h, o.label), d(f, h, a), d(f, h, i)) : p(h[o.options], !0);
          }
        };
      return (v(l), { options: l, valueOptions: c, labelOptions: f });
    },
    [t, n, o, a, i],
  );
};
function _n(e) {
  var t = r.useRef();
  t.current = e;
  var n = r.useCallback(function () {
    return t.current.apply(t, arguments);
  }, []);
  return n;
}
var ga = [
    "id",
    "mode",
    "prefixCls",
    "backfill",
    "fieldNames",
    "inputValue",
    "searchValue",
    "onSearch",
    "autoClearSearchValue",
    "onSelect",
    "onDeselect",
    "dropdownMatchSelectWidth",
    "filterOption",
    "filterSort",
    "optionFilterProp",
    "optionLabelProp",
    "options",
    "optionRender",
    "children",
    "defaultActiveFirstOption",
    "menuItemSelectedIcon",
    "virtual",
    "direction",
    "listHeight",
    "listItemHeight",
    "labelRender",
    "value",
    "defaultValue",
    "labelInValue",
    "onChange",
    "maxCount",
  ],
  pa = ["inputValue"];
function ha(e) {
  return !e || Rt(e) !== "object";
}
var ba = r.forwardRef(function (e, t) {
    var n = e.id,
      o = e.mode,
      a = e.prefixCls,
      i = a === void 0 ? "rc-select" : a,
      l = e.backfill,
      s = e.fieldNames,
      c = e.inputValue,
      f = e.searchValue,
      d = e.onSearch,
      v = e.autoClearSearchValue,
      p = v === void 0 ? !0 : v,
      u = e.onSelect,
      g = e.onDeselect,
      m = e.dropdownMatchSelectWidth,
      h = m === void 0 ? !0 : m,
      b = e.filterOption,
      S = e.filterSort,
      y = e.optionFilterProp,
      C = e.optionLabelProp,
      A = e.options,
      F = e.optionRender,
      P = e.children,
      X = e.defaultActiveFirstOption,
      z = e.menuItemSelectedIcon,
      te = e.virtual,
      W = e.direction,
      N = e.listHeight,
      Y = N === void 0 ? 200 : N,
      ie = e.listItemHeight,
      ne = ie === void 0 ? 20 : ie,
      B = e.labelRender,
      Z = e.value,
      ee = e.defaultValue,
      oe = e.labelInValue,
      _ = e.onChange,
      $ = e.maxCount,
      Q = gt(e, ga),
      J = ua(n),
      me = nn(o),
      q = !!(!A && P),
      Oe = r.useMemo(
        function () {
          return b === void 0 && o === "combobox" ? !1 : b;
        },
        [b, o],
      ),
      ge = r.useMemo(
        function () {
          return Jn(s, q);
        },
        [JSON.stringify(s), q],
      ),
      Pe = Wt("", {
        value: f !== void 0 ? f : c,
        postState: function (L) {
          return L || "";
        },
      }),
      he = ce(Pe, 2),
      Ie = he[0],
      E = he[1],
      w = ma(A, P, ge, y, C),
      O = w.valueOptions,
      j = w.labelOptions,
      I = w.options,
      H = r.useCallback(
        function (R) {
          var L = Zn(R);
          return L.map(function (T) {
            var M, le, we, Qe, Ye;
            if (ha(T)) M = T;
            else {
              var nt;
              ((we = T.key), (le = T.label), (M = (nt = T.value) !== null && nt !== void 0 ? nt : we));
            }
            var Le = O.get(M);
            if (Le) {
              var ot;
              (le === void 0 && (le = Le?.[C || ge.label]),
                we === void 0 && (we = (ot = Le?.key) !== null && ot !== void 0 ? ot : M),
                (Qe = Le?.disabled),
                (Ye = Le?.title));
            }
            return { label: le, value: M, key: we, disabled: Qe, title: Ye };
          });
        },
        [ge, C, O],
      ),
      re = Wt(ee, { value: Z }),
      K = ce(re, 2),
      k = K[0],
      fe = K[1],
      _e = r.useMemo(
        function () {
          var R,
            L = me && k === null ? [] : k,
            T = H(L);
          return o === "combobox" && yr((R = T[0]) === null || R === void 0 ? void 0 : R.value) ? [] : T;
        },
        [k, H, o, me],
      ),
      Re = ia(_e, O),
      Ne = ce(Re, 2),
      ve = Ne[0],
      Ae = Ne[1],
      Fe = r.useMemo(
        function () {
          if (!o && ve.length === 1) {
            var R = ve[0];
            if (R.value === null && (R.label === null || R.label === void 0)) return [];
          }
          return ve.map(function (L) {
            var T;
            return V(
              V({}, L),
              {},
              { label: (T = typeof B == "function" ? B(L) : L.label) !== null && T !== void 0 ? T : L.value },
            );
          });
        },
        [o, ve, B],
      ),
      be = r.useMemo(
        function () {
          return new Set(
            ve.map(function (R) {
              return R.value;
            }),
          );
        },
        [ve],
      );
    r.useEffect(
      function () {
        if (o === "combobox") {
          var R,
            L = (R = ve[0]) === null || R === void 0 ? void 0 : R.value;
          E(Cr(L) ? String(L) : "");
        }
      },
      [ve],
    );
    var xe = _n(function (R, L) {
        var T = L ?? R;
        return se(se({}, ge.value, R), ge.label, T);
      }),
      Se = r.useMemo(
        function () {
          if (o !== "tags") return I;
          var R = Xe(I),
            L = function (M) {
              return O.has(M);
            };
          return (
            Xe(ve)
              .sort(function (T, M) {
                return T.value < M.value ? -1 : 1;
              })
              .forEach(function (T) {
                var M = T.value;
                L(M) || R.push(xe(M, T.label));
              }),
            R
          );
        },
        [xe, I, O, ve, o],
      ),
      $e = la(Se, ge, Ie, Oe, y),
      ue = r.useMemo(
        function () {
          return o !== "tags" ||
            !Ie ||
            $e.some(function (R) {
              return R[y || "value"] === Ie;
            }) ||
            $e.some(function (R) {
              return R[ge.value] === Ie;
            })
            ? $e
            : [xe(Ie)].concat(Xe($e));
        },
        [xe, y, o, $e, Ie, ge],
      ),
      Te = function R(L) {
        var T = Xe(L).sort(function (M, le) {
          return S(M, le, { searchValue: Ie });
        });
        return T.map(function (M) {
          return Array.isArray(M.options)
            ? V(V({}, M), {}, { options: M.options.length > 0 ? R(M.options) : M.options })
            : M;
        });
      },
      Ee = r.useMemo(
        function () {
          return S ? Te(ue) : ue;
        },
        [ue, S, Ie],
      ),
      We = r.useMemo(
        function () {
          return Nr(Ee, { fieldNames: ge, childrenAsData: q });
        },
        [Ee, ge, q],
      ),
      De = function (L) {
        var T = H(L);
        if (
          (fe(T),
          _ &&
            (T.length !== ve.length ||
              T.some(function (we, Qe) {
                var Ye;
                return ((Ye = ve[Qe]) === null || Ye === void 0 ? void 0 : Ye.value) !== we?.value;
              })))
        ) {
          var M = oe
              ? T
              : T.map(function (we) {
                  return we.value;
                }),
            le = T.map(function (we) {
              return tn(Ae(we.value));
            });
          _(me ? M : M[0], me ? le : le[0]);
        }
      },
      Ct = r.useState(null),
      je = ce(Ct, 2),
      dt = je[0],
      He = je[1],
      yt = r.useState(0),
      et = ce(yt, 2),
      at = et[0],
      ft = et[1],
      pt = X !== void 0 ? X : o !== "combobox",
      tt = r.useCallback(
        function (R, L) {
          var T = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : {},
            M = T.source,
            le = M === void 0 ? "keyboard" : M;
          (ft(L), l && o === "combobox" && R !== null && le === "keyboard" && He(String(R)));
        },
        [l, o],
      ),
      Ue = function (L, T, M) {
        var le = function () {
          var rt,
            Je = Ae(L);
          return [
            oe ? { label: Je?.[ge.label], value: L, key: (rt = Je?.key) !== null && rt !== void 0 ? rt : L } : L,
            tn(Je),
          ];
        };
        if (T && u) {
          var we = le(),
            Qe = ce(we, 2),
            Ye = Qe[0],
            nt = Qe[1];
          u(Ye, nt);
        } else if (!T && g && M !== "clear") {
          var Le = le(),
            ot = ce(Le, 2),
            ht = ot[0],
            Tt = ot[1];
          g(ht, Tt);
        }
      },
      it = _n(function (R, L) {
        var T,
          M = me ? L.selected : !0;
        (M
          ? (T = me ? [].concat(Xe(ve), [R]) : [R])
          : (T = ve.filter(function (le) {
              return le.value !== R;
            })),
          De(T),
          Ue(R, M),
          o === "combobox" ? He("") : (!nn || p) && (E(""), He("")));
      }),
      lt = function (L, T) {
        De(L);
        var M = T.type,
          le = T.values;
        (M === "remove" || M === "clear") &&
          le.forEach(function (we) {
            Ue(we.value, !1, M);
          });
      },
      Me = function (L, T) {
        if ((E(L), He(null), T.source === "submit")) {
          var M = (L || "").trim();
          if (M) {
            var le = Array.from(new Set([].concat(Xe(be), [M])));
            (De(le), Ue(M, !0), E(""));
          }
          return;
        }
        T.source !== "blur" && (o === "combobox" && De(L), d?.(L));
      },
      st = function (L) {
        var T = L;
        o !== "tags" &&
          (T = L.map(function (le) {
            var we = j.get(le);
            return we?.value;
          }).filter(function (le) {
            return le !== void 0;
          }));
        var M = Array.from(new Set([].concat(Xe(be), Xe(T))));
        (De(M),
          M.forEach(function (le) {
            Ue(le, !0);
          }));
      },
      Ze = r.useMemo(
        function () {
          var R = te !== !1 && h !== !1;
          return V(
            V({}, w),
            {},
            {
              flattenOptions: We,
              onActiveValue: tt,
              defaultActiveFirstOption: pt,
              onSelect: it,
              menuItemSelectedIcon: z,
              rawValues: be,
              fieldNames: ge,
              virtual: R,
              direction: W,
              listHeight: Y,
              listItemHeight: ne,
              childrenAsData: q,
              maxCount: $,
              optionRender: F,
            },
          );
        },
        [$, w, We, tt, pt, it, z, be, ge, te, h, W, Y, ne, q, F],
      );
    return r.createElement(
      un.Provider,
      { value: Ze },
      r.createElement(
        Hr,
        Ke({}, Q, {
          id: J,
          prefixCls: i,
          ref: t,
          omitDomProps: pa,
          mode: o,
          displayValues: Fe,
          onDisplayValuesChange: lt,
          direction: W,
          searchValue: Ie,
          onSearch: Me,
          autoClearSearchValue: p,
          onSearchSplit: st,
          dropdownMatchSelectWidth: h,
          OptionList: aa,
          emptyOptions: !We.length,
          activeValue: dt,
          activeDescendantId: "".concat(J, "_list_").concat(at),
        }),
      ),
    );
  }),
  vn = ba;
vn.Option = fn;
vn.OptGroup = dn;
function Sa(e, t, n) {
  return ye({
    [`${e}-status-success`]: t === "success",
    [`${e}-status-warning`]: t === "warning",
    [`${e}-status-error`]: t === "error",
    [`${e}-status-validating`]: t === "validating",
    [`${e}-has-feedback`]: n,
  });
}
const wa = (e, t) => t || e,
  Ca = () => {
    const [, e] = Kt(),
      [t] = cn("Empty"),
      o = new Vt(e.colorBgBase).toHsl().l < 0.5 ? { opacity: 0.65 } : {};
    return r.createElement(
      "svg",
      { style: o, width: "184", height: "152", viewBox: "0 0 184 152", xmlns: "http://www.w3.org/2000/svg" },
      r.createElement("title", null, t?.description || "Empty"),
      r.createElement(
        "g",
        { fill: "none", fillRule: "evenodd" },
        r.createElement(
          "g",
          { transform: "translate(24 31.67)" },
          r.createElement("ellipse", {
            fillOpacity: ".8",
            fill: "#F5F5F7",
            cx: "67.797",
            cy: "106.89",
            rx: "67.797",
            ry: "12.668",
          }),
          r.createElement("path", {
            d: "M122.034 69.674L98.109 40.229c-1.148-1.386-2.826-2.225-4.593-2.225h-51.44c-1.766 0-3.444.839-4.592 2.225L13.56 69.674v15.383h108.475V69.674z",
            fill: "#AEB8C2",
          }),
          r.createElement("path", {
            d: "M101.537 86.214L80.63 61.102c-1.001-1.207-2.507-1.867-4.048-1.867H31.724c-1.54 0-3.047.66-4.048 1.867L6.769 86.214v13.792h94.768V86.214z",
            fill: "url(#linearGradient-1)",
            transform: "translate(13.56)",
          }),
          r.createElement("path", {
            d: "M33.83 0h67.933a4 4 0 0 1 4 4v93.344a4 4 0 0 1-4 4H33.83a4 4 0 0 1-4-4V4a4 4 0 0 1 4-4z",
            fill: "#F5F5F7",
          }),
          r.createElement("path", {
            d: "M42.678 9.953h50.237a2 2 0 0 1 2 2V36.91a2 2 0 0 1-2 2H42.678a2 2 0 0 1-2-2V11.953a2 2 0 0 1 2-2zM42.94 49.767h49.713a2.262 2.262 0 1 1 0 4.524H42.94a2.262 2.262 0 0 1 0-4.524zM42.94 61.53h49.713a2.262 2.262 0 1 1 0 4.525H42.94a2.262 2.262 0 0 1 0-4.525zM121.813 105.032c-.775 3.071-3.497 5.36-6.735 5.36H20.515c-3.238 0-5.96-2.29-6.734-5.36a7.309 7.309 0 0 1-.222-1.79V69.675h26.318c2.907 0 5.25 2.448 5.25 5.42v.04c0 2.971 2.37 5.37 5.277 5.37h34.785c2.907 0 5.277-2.421 5.277-5.393V75.1c0-2.972 2.343-5.426 5.25-5.426h26.318v33.569c0 .617-.077 1.216-.221 1.789z",
            fill: "#DCE0E6",
          }),
        ),
        r.createElement("path", {
          d: "M149.121 33.292l-6.83 2.65a1 1 0 0 1-1.317-1.23l1.937-6.207c-2.589-2.944-4.109-6.534-4.109-10.408C138.802 8.102 148.92 0 161.402 0 173.881 0 184 8.102 184 18.097c0 9.995-10.118 18.097-22.599 18.097-4.528 0-8.744-1.066-12.28-2.902z",
          fill: "#DCE0E6",
        }),
        r.createElement(
          "g",
          { transform: "translate(149.65 15.383)", fill: "#FFF" },
          r.createElement("ellipse", { cx: "20.654", cy: "3.167", rx: "2.849", ry: "2.815" }),
          r.createElement("path", { d: "M5.698 5.63H0L2.898.704zM9.259.704h4.985V5.63H9.259z" }),
        ),
      ),
    );
  },
  ya = () => {
    const [, e] = Kt(),
      [t] = cn("Empty"),
      { colorFill: n, colorFillTertiary: o, colorFillQuaternary: a, colorBgContainer: i } = e,
      {
        borderColor: l,
        shadowColor: s,
        contentColor: c,
      } = r.useMemo(
        () => ({
          borderColor: new Vt(n).onBackground(i).toHexString(),
          shadowColor: new Vt(o).onBackground(i).toHexString(),
          contentColor: new Vt(a).onBackground(i).toHexString(),
        }),
        [n, o, a, i],
      );
    return r.createElement(
      "svg",
      { width: "64", height: "41", viewBox: "0 0 64 41", xmlns: "http://www.w3.org/2000/svg" },
      r.createElement("title", null, t?.description || "Empty"),
      r.createElement(
        "g",
        { transform: "translate(0 1)", fill: "none", fillRule: "evenodd" },
        r.createElement("ellipse", { fill: s, cx: "32", cy: "33", rx: "32", ry: "7" }),
        r.createElement(
          "g",
          { fillRule: "nonzero", stroke: l },
          r.createElement("path", {
            d: "M55 12.76L44.854 1.258C44.367.474 43.656 0 42.907 0H21.093c-.749 0-1.46.474-1.947 1.257L9 12.761V22h46v-9.24z",
          }),
          r.createElement("path", {
            d: "M41.613 15.931c0-1.605.994-2.93 2.227-2.931H55v18.137C55 33.26 53.68 35 52.05 35h-40.1C10.32 35 9 33.259 9 31.137V13h11.16c1.233 0 2.227 1.323 2.227 2.928v.022c0 1.605 1.005 2.901 2.237 2.901h14.752c1.232 0 2.237-1.308 2.237-2.913v-.007z",
            fill: c,
          }),
        ),
      ),
    );
  },
  Ia = (e) => {
    const { componentCls: t, margin: n, marginXS: o, marginXL: a, fontSize: i, lineHeight: l } = e;
    return {
      [t]: {
        marginInline: o,
        fontSize: i,
        lineHeight: l,
        textAlign: "center",
        [`${t}-image`]: {
          height: e.emptyImgHeight,
          marginBottom: o,
          opacity: e.opacityImage,
          img: { height: "100%" },
          svg: { maxWidth: "100%", height: "100%", margin: "auto" },
        },
        [`${t}-description`]: { color: e.colorTextDescription },
        [`${t}-footer`]: { marginTop: n },
        "&-normal": {
          marginBlock: a,
          color: e.colorTextDescription,
          [`${t}-description`]: { color: e.colorTextDescription },
          [`${t}-image`]: { height: e.emptyImgHeightMD },
        },
        "&-small": { marginBlock: o, color: e.colorTextDescription, [`${t}-image`]: { height: e.emptyImgHeightSM } },
      },
    };
  },
  $a = sn("Empty", (e) => {
    const { componentCls: t, controlHeightLG: n, calc: o } = e,
      a = St(e, {
        emptyImgCls: `${t}-img`,
        emptyImgHeight: o(n).mul(2.5).equal(),
        emptyImgHeightMD: n,
        emptyImgHeightSM: o(n).mul(0.875).equal(),
      });
    return Ia(a);
  });
var Oa = function (e, t) {
  var n = {};
  for (var o in e) Object.prototype.hasOwnProperty.call(e, o) && t.indexOf(o) < 0 && (n[o] = e[o]);
  if (e != null && typeof Object.getOwnPropertySymbols == "function")
    for (var a = 0, o = Object.getOwnPropertySymbols(e); a < o.length; a++)
      t.indexOf(o[a]) < 0 && Object.prototype.propertyIsEnumerable.call(e, o[a]) && (n[o[a]] = e[o[a]]);
  return n;
};
const oo = r.createElement(Ca, null),
  ro = r.createElement(ya, null),
  Ot = (e) => {
    var t;
    const {
        className: n,
        rootClassName: o,
        prefixCls: a,
        image: i,
        description: l,
        children: s,
        imageStyle: c,
        style: f,
        classNames: d,
        styles: v,
      } = e,
      p = Oa(e, [
        "className",
        "rootClassName",
        "prefixCls",
        "image",
        "description",
        "children",
        "imageStyle",
        "style",
        "classNames",
        "styles",
      ]),
      { getPrefixCls: u, direction: g, className: m, style: h, classNames: b, styles: S, image: y } = rn("empty"),
      C = u("empty", a),
      [A, F, P] = $a(C),
      [X] = cn("Empty"),
      z = typeof l < "u" ? l : X?.description,
      te = typeof z == "string" ? z : "empty",
      W = (t = i ?? y) !== null && t !== void 0 ? t : oo;
    let N = null;
    return (
      typeof W == "string" ? (N = r.createElement("img", { draggable: !1, alt: te, src: W })) : (N = W),
      A(
        r.createElement(
          "div",
          Object.assign(
            {
              className: ye(
                F,
                P,
                C,
                m,
                { [`${C}-normal`]: W === ro, [`${C}-rtl`]: g === "rtl" },
                n,
                o,
                b.root,
                d?.root,
              ),
              style: Object.assign(Object.assign(Object.assign(Object.assign({}, S.root), h), v?.root), f),
            },
            p,
          ),
          r.createElement(
            "div",
            {
              className: ye(`${C}-image`, b.image, d?.image),
              style: Object.assign(Object.assign(Object.assign({}, c), S.image), v?.image),
            },
            N,
          ),
          z &&
            r.createElement(
              "div",
              {
                className: ye(`${C}-description`, b.description, d?.description),
                style: Object.assign(Object.assign({}, S.description), v?.description),
              },
              z,
            ),
          s &&
            r.createElement(
              "div",
              {
                className: ye(`${C}-footer`, b.footer, d?.footer),
                style: Object.assign(Object.assign({}, S.footer), v?.footer),
              },
              s,
            ),
        ),
      )
    );
  };
Ot.PRESENTED_IMAGE_DEFAULT = oo;
Ot.PRESENTED_IMAGE_SIMPLE = ro;
const Ra = (e) => {
    const { componentName: t } = e,
      { getPrefixCls: n } = r.useContext(an),
      o = n("empty");
    switch (t) {
      case "Table":
      case "List":
        return bt.createElement(Ot, { image: Ot.PRESENTED_IMAGE_SIMPLE });
      case "Select":
      case "TreeSelect":
      case "Cascader":
      case "Transfer":
      case "Mentions":
        return bt.createElement(Ot, { image: Ot.PRESENTED_IMAGE_SIMPLE, className: `${o}-small` });
      case "Table.filter":
        return null;
      default:
        return bt.createElement(Ot, null);
    }
  },
  xa = (e) => {
    const n = {
      overflow: { adjustX: !0, adjustY: !0, shiftY: !0 },
      htmlRegion: e === "scroll" ? "scroll" : "visible",
      dynamicInset: !0,
    };
    return {
      bottomLeft: Object.assign(Object.assign({}, n), { points: ["tl", "bl"], offset: [0, 4] }),
      bottomRight: Object.assign(Object.assign({}, n), { points: ["tr", "br"], offset: [0, 4] }),
      topLeft: Object.assign(Object.assign({}, n), { points: ["bl", "tl"], offset: [0, -4] }),
      topRight: Object.assign(Object.assign({}, n), { points: ["br", "tr"], offset: [0, -4] }),
    };
  };
function Ea(e, t) {
  return e || xa(t);
}
const Ln = (e) => {
    const { optionHeight: t, optionFontSize: n, optionLineHeight: o, optionPadding: a } = e;
    return {
      position: "relative",
      display: "block",
      minHeight: t,
      padding: a,
      color: e.colorText,
      fontWeight: "normal",
      fontSize: n,
      lineHeight: o,
      boxSizing: "border-box",
    };
  },
  Ma = (e) => {
    const { antCls: t, componentCls: n } = e,
      o = `${n}-item`,
      a = `&${t}-slide-up-enter${t}-slide-up-enter-active`,
      i = `&${t}-slide-up-appear${t}-slide-up-appear-active`,
      l = `&${t}-slide-up-leave${t}-slide-up-leave-active`,
      s = `${n}-dropdown-placement-`,
      c = `${o}-option-selected`;
    return [
      {
        [`${n}-dropdown`]: Object.assign(Object.assign({}, Ut(e)), {
          position: "absolute",
          top: -9999,
          zIndex: e.zIndexPopup,
          boxSizing: "border-box",
          padding: e.paddingXXS,
          overflow: "hidden",
          fontSize: e.fontSize,
          fontVariant: "initial",
          backgroundColor: e.colorBgElevated,
          borderRadius: e.borderRadiusLG,
          outline: "none",
          boxShadow: e.boxShadowSecondary,
          [`
          ${a}${s}bottomLeft,
          ${i}${s}bottomLeft
        `]: { animationName: Wo },
          [`
          ${a}${s}topLeft,
          ${i}${s}topLeft,
          ${a}${s}topRight,
          ${i}${s}topRight
        `]: { animationName: Fo },
          [`${l}${s}bottomLeft`]: { animationName: Vo },
          [`
          ${l}${s}topLeft,
          ${l}${s}topRight
        `]: { animationName: jo },
          "&-hidden": { display: "none" },
          [o]: Object.assign(Object.assign({}, Ln(e)), {
            cursor: "pointer",
            transition: `background ${e.motionDurationSlow} ease`,
            borderRadius: e.borderRadiusSM,
            "&-group": { color: e.colorTextDescription, fontSize: e.fontSizeSM, cursor: "default" },
            "&-option": {
              display: "flex",
              "&-content": Object.assign({ flex: "auto" }, kt),
              "&-state": { flex: "none", display: "flex", alignItems: "center" },
              [`&-active:not(${o}-option-disabled)`]: { backgroundColor: e.optionActiveBg },
              [`&-selected:not(${o}-option-disabled)`]: {
                color: e.optionSelectedColor,
                fontWeight: e.optionSelectedFontWeight,
                backgroundColor: e.optionSelectedBg,
                [`${o}-option-state`]: { color: e.colorPrimary },
              },
              "&-disabled": {
                [`&${o}-option-selected`]: { backgroundColor: e.colorBgContainerDisabled },
                color: e.colorTextDisabled,
                cursor: "not-allowed",
              },
              "&-grouped": { paddingInlineStart: e.calc(e.controlPaddingHorizontal).mul(2).equal() },
            },
            "&-empty": Object.assign(Object.assign({}, Ln(e)), { color: e.colorTextDisabled }),
          }),
          [`${c}:has(+ ${c})`]: {
            borderEndStartRadius: 0,
            borderEndEndRadius: 0,
            [`& + ${c}`]: { borderStartStartRadius: 0, borderStartEndRadius: 0 },
          },
          "&-rtl": { direction: "rtl" },
        }),
      },
      wn(e, "slide-up"),
      wn(e, "slide-down"),
      yn(e, "move-up"),
      yn(e, "move-down"),
    ];
  },
  Pa = (e) => {
    const { multipleSelectItemHeight: t, paddingXXS: n, lineWidth: o, INTERNAL_FIXED_ITEM_MARGIN: a } = e,
      i = e.max(e.calc(n).sub(o).equal(), 0),
      l = e.max(e.calc(i).sub(a).equal(), 0);
    return {
      basePadding: i,
      containerPadding: l,
      itemHeight: Ce(t),
      itemLineHeight: Ce(e.calc(t).sub(e.calc(e.lineWidth).mul(2)).equal()),
    };
  },
  Da = (e) => {
    const { multipleSelectItemHeight: t, selectHeight: n, lineWidth: o } = e;
    return e.calc(n).sub(t).div(2).sub(o).equal();
  },
  Ta = (e) => {
    const {
      componentCls: t,
      iconCls: n,
      borderRadiusSM: o,
      motionDurationSlow: a,
      paddingXS: i,
      multipleItemColorDisabled: l,
      multipleItemBorderColorDisabled: s,
      colorIcon: c,
      colorIconHover: f,
      INTERNAL_FIXED_ITEM_MARGIN: d,
    } = e;
    return {
      [`${t}-selection-overflow`]: {
        position: "relative",
        display: "flex",
        flex: "auto",
        flexWrap: "wrap",
        maxWidth: "100%",
        "&-item": { flex: "none", alignSelf: "center", maxWidth: "calc(100% - 4px)", display: "inline-flex" },
        [`${t}-selection-item`]: {
          display: "flex",
          alignSelf: "center",
          flex: "none",
          boxSizing: "border-box",
          maxWidth: "100%",
          marginBlock: d,
          borderRadius: o,
          cursor: "default",
          transition: `font-size ${a}, line-height ${a}, height ${a}`,
          marginInlineEnd: e.calc(d).mul(2).equal(),
          paddingInlineStart: i,
          paddingInlineEnd: e.calc(i).div(2).equal(),
          [`${t}-disabled&`]: { color: l, borderColor: s, cursor: "not-allowed" },
          "&-content": {
            display: "inline-block",
            marginInlineEnd: e.calc(i).div(2).equal(),
            overflow: "hidden",
            whiteSpace: "pre",
            textOverflow: "ellipsis",
          },
          "&-remove": Object.assign(Object.assign({}, jn()), {
            display: "inline-flex",
            alignItems: "center",
            color: c,
            fontWeight: "bold",
            fontSize: 10,
            lineHeight: "inherit",
            cursor: "pointer",
            [`> ${n}`]: { verticalAlign: "-0.2em" },
            "&:hover": { color: f },
          }),
        },
      },
    };
  },
  Na = (e, t) => {
    const { componentCls: n, INTERNAL_FIXED_ITEM_MARGIN: o } = e,
      a = `${n}-selection-overflow`,
      i = e.multipleSelectItemHeight,
      l = Da(e),
      s = t ? `${n}-${t}` : "",
      c = Pa(e);
    return {
      [`${n}-multiple${s}`]: Object.assign(Object.assign({}, Ta(e)), {
        [`${n}-selector`]: {
          display: "flex",
          alignItems: "center",
          width: "100%",
          height: "100%",
          paddingInline: c.basePadding,
          paddingBlock: c.containerPadding,
          borderRadius: e.borderRadius,
          [`${n}-disabled&`]: { background: e.multipleSelectorBgDisabled, cursor: "not-allowed" },
          "&:after": {
            display: "inline-block",
            width: 0,
            margin: `${Ce(o)} 0`,
            lineHeight: Ce(i),
            visibility: "hidden",
            content: '"\\a0"',
          },
        },
        [`${n}-selection-item`]: { height: c.itemHeight, lineHeight: Ce(c.itemLineHeight) },
        [`${n}-selection-wrap`]: { alignSelf: "flex-start", "&:after": { lineHeight: Ce(i), marginBlock: o } },
        [`${n}-prefix`]: { marginInlineStart: e.calc(e.inputPaddingHorizontalBase).sub(c.basePadding).equal() },
        [`${a}-item + ${a}-item,
        ${n}-prefix + ${n}-selection-wrap
      `]: {
          [`${n}-selection-search`]: { marginInlineStart: 0 },
          [`${n}-selection-placeholder`]: { insetInlineStart: 0 },
        },
        [`${a}-item-suffix`]: { minHeight: c.itemHeight, marginBlock: o },
        [`${n}-selection-search`]: {
          display: "inline-flex",
          position: "relative",
          maxWidth: "100%",
          marginInlineStart: e.calc(e.inputPaddingHorizontalBase).sub(l).equal(),
          "\n          &-input,\n          &-mirror\n        ": {
            height: i,
            fontFamily: e.fontFamily,
            lineHeight: Ce(i),
            transition: `all ${e.motionDurationSlow}`,
          },
          "&-input": { width: "100%", minWidth: 4.1 },
          "&-mirror": {
            position: "absolute",
            top: 0,
            insetInlineStart: 0,
            insetInlineEnd: "auto",
            zIndex: 999,
            whiteSpace: "pre",
            visibility: "hidden",
          },
        },
        [`${n}-selection-placeholder`]: {
          position: "absolute",
          top: "50%",
          insetInlineStart: e.calc(e.inputPaddingHorizontalBase).sub(c.basePadding).equal(),
          insetInlineEnd: e.inputPaddingHorizontalBase,
          transform: "translateY(-50%)",
          transition: `all ${e.motionDurationSlow}`,
        },
      }),
    };
  };
function Qt(e, t) {
  const { componentCls: n } = e,
    o = t ? `${n}-${t}` : "",
    a = {
      [`${n}-multiple${o}`]: {
        fontSize: e.fontSize,
        [`${n}-selector`]: { [`${n}-show-search&`]: { cursor: "text" } },
        [`
        &${n}-show-arrow ${n}-selector,
        &${n}-allow-clear ${n}-selector
      `]: { paddingInlineEnd: e.calc(e.fontSizeIcon).add(e.controlPaddingHorizontal).equal() },
      },
    };
  return [Na(e, t), a];
}
const _a = (e) => {
  const { componentCls: t } = e,
    n = St(e, {
      selectHeight: e.controlHeightSM,
      multipleSelectItemHeight: e.multipleItemHeightSM,
      borderRadius: e.borderRadiusSM,
      borderRadiusSM: e.borderRadiusXS,
    }),
    o = St(e, {
      fontSize: e.fontSizeLG,
      selectHeight: e.controlHeightLG,
      multipleSelectItemHeight: e.multipleItemHeightLG,
      borderRadius: e.borderRadiusLG,
      borderRadiusSM: e.borderRadius,
    });
  return [
    Qt(e),
    Qt(n, "sm"),
    {
      [`${t}-multiple${t}-sm`]: {
        [`${t}-selection-placeholder`]: { insetInline: e.calc(e.controlPaddingHorizontalSM).sub(e.lineWidth).equal() },
        [`${t}-selection-search`]: { marginInlineStart: 2 },
      },
    },
    Qt(o, "lg"),
  ];
};
function Jt(e, t) {
  const { componentCls: n, inputPaddingHorizontalBase: o, borderRadius: a } = e,
    i = e.calc(e.controlHeight).sub(e.calc(e.lineWidth).mul(2)).equal(),
    l = t ? `${n}-${t}` : "";
  return {
    [`${n}-single${l}`]: {
      fontSize: e.fontSize,
      height: e.controlHeight,
      [`${n}-selector`]: Object.assign(Object.assign({}, Ut(e, !0)), {
        display: "flex",
        borderRadius: a,
        flex: "1 1 auto",
        [`${n}-selection-wrap:after`]: { lineHeight: Ce(i) },
        [`${n}-selection-search`]: {
          position: "absolute",
          inset: 0,
          width: "100%",
          "&-input": { width: "100%", WebkitAppearance: "textfield" },
        },
        [`
          ${n}-selection-item,
          ${n}-selection-placeholder
        `]: {
          display: "block",
          padding: 0,
          lineHeight: Ce(i),
          transition: `all ${e.motionDurationSlow}, visibility 0s`,
          alignSelf: "center",
        },
        [`${n}-selection-placeholder`]: { transition: "none", pointerEvents: "none" },
        [["&:after", `${n}-selection-item:empty:after`, `${n}-selection-placeholder:empty:after`].join(",")]: {
          display: "inline-block",
          width: 0,
          visibility: "hidden",
          content: '"\\a0"',
        },
      }),
      [`
        &${n}-show-arrow ${n}-selection-item,
        &${n}-show-arrow ${n}-selection-search,
        &${n}-show-arrow ${n}-selection-placeholder
      `]: { paddingInlineEnd: e.showArrowPaddingInlineEnd },
      [`&${n}-open ${n}-selection-item`]: { color: e.colorTextPlaceholder },
      [`&:not(${n}-customize-input)`]: {
        [`${n}-selector`]: {
          width: "100%",
          height: "100%",
          alignItems: "center",
          padding: `0 ${Ce(o)}`,
          [`${n}-selection-search-input`]: { height: i, fontSize: e.fontSize },
          "&:after": { lineHeight: Ce(i) },
        },
      },
      [`&${n}-customize-input`]: {
        [`${n}-selector`]: {
          "&:after": { display: "none" },
          [`${n}-selection-search`]: { position: "static", width: "100%" },
          [`${n}-selection-placeholder`]: {
            position: "absolute",
            insetInlineStart: 0,
            insetInlineEnd: 0,
            padding: `0 ${Ce(o)}`,
            "&:after": { display: "none" },
          },
        },
      },
    },
  };
}
function La(e) {
  const { componentCls: t } = e,
    n = e.calc(e.controlPaddingHorizontalSM).sub(e.lineWidth).equal();
  return [
    Jt(e),
    Jt(St(e, { controlHeight: e.controlHeightSM, borderRadius: e.borderRadiusSM }), "sm"),
    {
      [`${t}-single${t}-sm`]: {
        [`&:not(${t}-customize-input)`]: {
          [`${t}-selector`]: { padding: `0 ${Ce(n)}` },
          [`&${t}-show-arrow ${t}-selection-search`]: {
            insetInlineEnd: e.calc(n).add(e.calc(e.fontSize).mul(1.5)).equal(),
          },
          [`
            &${t}-show-arrow ${t}-selection-item,
            &${t}-show-arrow ${t}-selection-placeholder
          `]: { paddingInlineEnd: e.calc(e.fontSize).mul(1.5).equal() },
        },
      },
    },
    Jt(St(e, { controlHeight: e.singleItemHeightLG, fontSize: e.fontSizeLG, borderRadius: e.borderRadiusLG }), "lg"),
  ];
}
const za = (e) => {
    const {
        fontSize: t,
        lineHeight: n,
        lineWidth: o,
        controlHeight: a,
        controlHeightSM: i,
        controlHeightLG: l,
        paddingXXS: s,
        controlPaddingHorizontal: c,
        zIndexPopupBase: f,
        colorText: d,
        fontWeightStrong: v,
        controlItemBgActive: p,
        controlItemBgHover: u,
        colorBgContainer: g,
        colorFillSecondary: m,
        colorBgContainerDisabled: h,
        colorTextDisabled: b,
        colorPrimaryHover: S,
        colorPrimary: y,
        controlOutline: C,
      } = e,
      A = s * 2,
      F = o * 2,
      P = Math.min(a - A, a - F),
      X = Math.min(i - A, i - F),
      z = Math.min(l - A, l - F);
    return {
      INTERNAL_FIXED_ITEM_MARGIN: Math.floor(s / 2),
      zIndexPopup: f + 50,
      optionSelectedColor: d,
      optionSelectedFontWeight: v,
      optionSelectedBg: p,
      optionActiveBg: u,
      optionPadding: `${(a - t * n) / 2}px ${c}px`,
      optionFontSize: t,
      optionLineHeight: n,
      optionHeight: a,
      selectorBg: g,
      clearBg: g,
      singleItemHeightLG: l,
      multipleItemBg: m,
      multipleItemBorderColor: "transparent",
      multipleItemHeight: P,
      multipleItemHeightSM: X,
      multipleItemHeightLG: z,
      multipleSelectorBgDisabled: h,
      multipleItemColorDisabled: b,
      multipleItemBorderColorDisabled: "transparent",
      showArrowPaddingInlineEnd: Math.ceil(e.fontSize * 1.25),
      hoverBorderColor: S,
      activeBorderColor: y,
      activeOutlineColor: C,
      selectAffixPadding: s,
    };
  },
  ao = (e, t) => {
    const { componentCls: n, antCls: o, controlOutlineWidth: a } = e;
    return {
      [`&:not(${n}-customize-input) ${n}-selector`]: {
        border: `${Ce(e.lineWidth)} ${e.lineType} ${t.borderColor}`,
        background: e.selectorBg,
      },
      [`&:not(${n}-disabled):not(${n}-customize-input):not(${o}-pagination-size-changer)`]: {
        [`&:hover ${n}-selector`]: { borderColor: t.hoverBorderHover },
        [`${n}-focused& ${n}-selector`]: {
          borderColor: t.activeBorderColor,
          boxShadow: `0 0 0 ${Ce(a)} ${t.activeOutlineColor}`,
          outline: 0,
        },
        [`${n}-prefix`]: { color: t.color },
      },
    };
  },
  zn = (e, t) => ({ [`&${e.componentCls}-status-${t.status}`]: Object.assign({}, ao(e, t)) }),
  Ba = (e) => ({
    "&-outlined": Object.assign(
      Object.assign(
        Object.assign(
          Object.assign(
            {},
            ao(e, {
              borderColor: e.colorBorder,
              hoverBorderHover: e.hoverBorderColor,
              activeBorderColor: e.activeBorderColor,
              activeOutlineColor: e.activeOutlineColor,
              color: e.colorText,
            }),
          ),
          zn(e, {
            status: "error",
            borderColor: e.colorError,
            hoverBorderHover: e.colorErrorHover,
            activeBorderColor: e.colorError,
            activeOutlineColor: e.colorErrorOutline,
            color: e.colorError,
          }),
        ),
        zn(e, {
          status: "warning",
          borderColor: e.colorWarning,
          hoverBorderHover: e.colorWarningHover,
          activeBorderColor: e.colorWarning,
          activeOutlineColor: e.colorWarningOutline,
          color: e.colorWarning,
        }),
      ),
      {
        [`&${e.componentCls}-disabled`]: {
          [`&:not(${e.componentCls}-customize-input) ${e.componentCls}-selector`]: {
            background: e.colorBgContainerDisabled,
            color: e.colorTextDisabled,
          },
        },
        [`&${e.componentCls}-multiple ${e.componentCls}-selection-item`]: {
          background: e.multipleItemBg,
          border: `${Ce(e.lineWidth)} ${e.lineType} ${e.multipleItemBorderColor}`,
        },
      },
    ),
  }),
  io = (e, t) => {
    const { componentCls: n, antCls: o } = e;
    return {
      [`&:not(${n}-customize-input) ${n}-selector`]: {
        background: t.bg,
        border: `${Ce(e.lineWidth)} ${e.lineType} transparent`,
        color: t.color,
      },
      [`&:not(${n}-disabled):not(${n}-customize-input):not(${o}-pagination-size-changer)`]: {
        [`&:hover ${n}-selector`]: { background: t.hoverBg },
        [`${n}-focused& ${n}-selector`]: { background: e.selectorBg, borderColor: t.activeBorderColor, outline: 0 },
      },
    };
  },
  Bn = (e, t) => ({ [`&${e.componentCls}-status-${t.status}`]: Object.assign({}, io(e, t)) }),
  Ha = (e) => ({
    "&-filled": Object.assign(
      Object.assign(
        Object.assign(
          Object.assign(
            {},
            io(e, {
              bg: e.colorFillTertiary,
              hoverBg: e.colorFillSecondary,
              activeBorderColor: e.activeBorderColor,
              color: e.colorText,
            }),
          ),
          Bn(e, {
            status: "error",
            bg: e.colorErrorBg,
            hoverBg: e.colorErrorBgHover,
            activeBorderColor: e.colorError,
            color: e.colorError,
          }),
        ),
        Bn(e, {
          status: "warning",
          bg: e.colorWarningBg,
          hoverBg: e.colorWarningBgHover,
          activeBorderColor: e.colorWarning,
          color: e.colorWarning,
        }),
      ),
      {
        [`&${e.componentCls}-disabled`]: {
          [`&:not(${e.componentCls}-customize-input) ${e.componentCls}-selector`]: {
            borderColor: e.colorBorder,
            background: e.colorBgContainerDisabled,
            color: e.colorTextDisabled,
          },
        },
        [`&${e.componentCls}-multiple ${e.componentCls}-selection-item`]: {
          background: e.colorBgContainer,
          border: `${Ce(e.lineWidth)} ${e.lineType} ${e.colorSplit}`,
        },
      },
    ),
  }),
  Aa = (e) => ({
    "&-borderless": {
      [`${e.componentCls}-selector`]: {
        background: "transparent",
        border: `${Ce(e.lineWidth)} ${e.lineType} transparent`,
      },
      [`&${e.componentCls}-disabled`]: {
        [`&:not(${e.componentCls}-customize-input) ${e.componentCls}-selector`]: { color: e.colorTextDisabled },
      },
      [`&${e.componentCls}-multiple ${e.componentCls}-selection-item`]: {
        background: e.multipleItemBg,
        border: `${Ce(e.lineWidth)} ${e.lineType} ${e.multipleItemBorderColor}`,
      },
      [`&${e.componentCls}-status-error`]: {
        [`${e.componentCls}-prefix, ${e.componentCls}-selection-item`]: { color: e.colorError },
      },
      [`&${e.componentCls}-status-warning`]: {
        [`${e.componentCls}-prefix, ${e.componentCls}-selection-item`]: { color: e.colorWarning },
      },
    },
  }),
  lo = (e, t) => {
    const { componentCls: n, antCls: o } = e;
    return {
      [`&:not(${n}-customize-input) ${n}-selector`]: {
        borderWidth: `0 0 ${Ce(e.lineWidth)} 0`,
        borderStyle: `none none ${e.lineType} none`,
        borderColor: t.borderColor,
        background: e.selectorBg,
        borderRadius: 0,
      },
      [`&:not(${n}-disabled):not(${n}-customize-input):not(${o}-pagination-size-changer)`]: {
        [`&:hover ${n}-selector`]: { borderColor: t.hoverBorderHover },
        [`${n}-focused& ${n}-selector`]: { borderColor: t.activeBorderColor, outline: 0 },
        [`${n}-prefix`]: { color: t.color },
      },
    };
  },
  Hn = (e, t) => ({ [`&${e.componentCls}-status-${t.status}`]: Object.assign({}, lo(e, t)) }),
  ja = (e) => ({
    "&-underlined": Object.assign(
      Object.assign(
        Object.assign(
          Object.assign(
            {},
            lo(e, {
              borderColor: e.colorBorder,
              hoverBorderHover: e.hoverBorderColor,
              activeBorderColor: e.activeBorderColor,
              activeOutlineColor: e.activeOutlineColor,
              color: e.colorText,
            }),
          ),
          Hn(e, {
            status: "error",
            borderColor: e.colorError,
            hoverBorderHover: e.colorErrorHover,
            activeBorderColor: e.colorError,
            activeOutlineColor: e.colorErrorOutline,
            color: e.colorError,
          }),
        ),
        Hn(e, {
          status: "warning",
          borderColor: e.colorWarning,
          hoverBorderHover: e.colorWarningHover,
          activeBorderColor: e.colorWarning,
          activeOutlineColor: e.colorWarningOutline,
          color: e.colorWarning,
        }),
      ),
      {
        [`&${e.componentCls}-disabled`]: {
          [`&:not(${e.componentCls}-customize-input) ${e.componentCls}-selector`]: { color: e.colorTextDisabled },
        },
        [`&${e.componentCls}-multiple ${e.componentCls}-selection-item`]: {
          background: e.multipleItemBg,
          border: `${Ce(e.lineWidth)} ${e.lineType} ${e.multipleItemBorderColor}`,
        },
      },
    ),
  }),
  Va = (e) => ({
    [e.componentCls]: Object.assign(Object.assign(Object.assign(Object.assign({}, Ba(e)), Ha(e)), Aa(e)), ja(e)),
  }),
  Fa = (e) => {
    const { componentCls: t } = e;
    return {
      position: "relative",
      transition: `all ${e.motionDurationMid} ${e.motionEaseInOut}`,
      input: { cursor: "pointer" },
      [`${t}-show-search&`]: { cursor: "text", input: { cursor: "auto", color: "inherit", height: "100%" } },
      [`${t}-disabled&`]: { cursor: "not-allowed", input: { cursor: "not-allowed" } },
    };
  },
  Wa = (e) => {
    const { componentCls: t } = e;
    return {
      [`${t}-selection-search-input`]: {
        margin: 0,
        padding: 0,
        background: "transparent",
        border: "none",
        outline: "none",
        appearance: "none",
        fontFamily: "inherit",
        "&::-webkit-search-cancel-button": { display: "none", appearance: "none" },
      },
    };
  },
  Xa = (e) => {
    const { antCls: t, componentCls: n, inputPaddingHorizontalBase: o, iconCls: a } = e,
      i = { [`${n}-clear`]: { opacity: 1, background: e.colorBgBase, borderRadius: "50%" } };
    return {
      [n]: Object.assign(Object.assign({}, Ut(e)), {
        position: "relative",
        display: "inline-flex",
        cursor: "pointer",
        [`&:not(${n}-customize-input) ${n}-selector`]: Object.assign(Object.assign({}, Fa(e)), Wa(e)),
        [`${n}-selection-item`]: Object.assign(
          Object.assign({ flex: 1, fontWeight: "normal", position: "relative", userSelect: "none" }, kt),
          { [`> ${t}-typography`]: { display: "inline" } },
        ),
        [`${n}-selection-placeholder`]: Object.assign(Object.assign({}, kt), {
          flex: 1,
          color: e.colorTextPlaceholder,
          pointerEvents: "none",
        }),
        [`${n}-arrow`]: Object.assign(Object.assign({}, jn()), {
          position: "absolute",
          top: "50%",
          insetInlineStart: "auto",
          insetInlineEnd: o,
          height: e.fontSizeIcon,
          marginTop: e.calc(e.fontSizeIcon).mul(-1).div(2).equal(),
          color: e.colorTextQuaternary,
          fontSize: e.fontSizeIcon,
          lineHeight: 1,
          textAlign: "center",
          pointerEvents: "none",
          display: "flex",
          alignItems: "center",
          transition: `opacity ${e.motionDurationSlow} ease`,
          [a]: {
            verticalAlign: "top",
            transition: `transform ${e.motionDurationSlow}`,
            "> svg": { verticalAlign: "top" },
            [`&:not(${n}-suffix)`]: { pointerEvents: "auto" },
          },
          [`${n}-disabled &`]: { cursor: "not-allowed" },
          "> *:not(:last-child)": { marginInlineEnd: 8 },
        }),
        [`${n}-selection-wrap`]: {
          display: "flex",
          width: "100%",
          position: "relative",
          minWidth: 0,
          "&:after": { content: '"\\a0"', width: 0, overflow: "hidden" },
        },
        [`${n}-prefix`]: { flex: "none", marginInlineEnd: e.selectAffixPadding },
        [`${n}-clear`]: {
          position: "absolute",
          top: "50%",
          insetInlineStart: "auto",
          insetInlineEnd: o,
          zIndex: 1,
          display: "inline-block",
          width: e.fontSizeIcon,
          height: e.fontSizeIcon,
          marginTop: e.calc(e.fontSizeIcon).mul(-1).div(2).equal(),
          color: e.colorTextQuaternary,
          fontSize: e.fontSizeIcon,
          fontStyle: "normal",
          lineHeight: 1,
          textAlign: "center",
          textTransform: "none",
          cursor: "pointer",
          opacity: 0,
          transition: `color ${e.motionDurationMid} ease, opacity ${e.motionDurationSlow} ease`,
          textRendering: "auto",
          transform: "translateZ(0)",
          "&:before": { display: "block" },
          "&:hover": { color: e.colorIcon },
        },
        "@media(hover:none)": i,
        "&:hover": i,
      }),
      [`${n}-status`]: {
        "&-error, &-warning, &-success, &-validating": {
          [`&${n}-has-feedback`]: {
            [`${n}-clear`]: { insetInlineEnd: e.calc(o).add(e.fontSize).add(e.paddingXS).equal() },
          },
        },
      },
    };
  },
  Ka = (e) => {
    const { componentCls: t } = e;
    return [
      { [t]: { [`&${t}-in-form-item`]: { width: "100%" } } },
      Xa(e),
      La(e),
      _a(e),
      Ma(e),
      { [`${t}-rtl`]: { direction: "rtl" } },
      Yo(e, { borderElCls: `${t}-selector`, focusElCls: `${t}-focused` }),
    ];
  },
  Ua = sn(
    "Select",
    (e, { rootPrefixCls: t }) => {
      const n = St(e, {
        rootPrefixCls: t,
        inputPaddingHorizontalBase: e.calc(e.paddingSM).sub(1).equal(),
        multipleSelectItemHeight: e.multipleItemHeight,
        selectHeight: e.controlHeight,
      });
      return [Ka(n), Va(n)];
    },
    za,
    { unitless: { optionLineHeight: !0, optionSelectedFontWeight: !0 } },
  );
var Ya = {
    icon: {
      tag: "svg",
      attrs: { viewBox: "64 64 896 896", focusable: "false" },
      children: [
        {
          tag: "path",
          attrs: {
            d: "M912 190h-69.9c-9.8 0-19.1 4.5-25.1 12.2L404.7 724.5 207 474a32 32 0 00-25.1-12.2H112c-6.7 0-10.4 7.7-6.3 12.9l273.9 347c12.8 16.2 37.4 16.2 50.3 0l488.4-618.9c4.1-5.1.4-12.8-6.3-12.8z",
          },
        },
      ],
    },
    name: "check",
    theme: "outlined",
  },
  qa = function (t, n) {
    return r.createElement(ln, Ke({}, t, { ref: n, icon: Ya }));
  },
  Ga = r.forwardRef(qa),
  Za = {
    icon: {
      tag: "svg",
      attrs: { viewBox: "64 64 896 896", focusable: "false" },
      children: [
        {
          tag: "path",
          attrs: {
            d: "M884 256h-75c-5.1 0-9.9 2.5-12.9 6.6L512 654.2 227.9 262.6c-3-4.1-7.8-6.6-12.9-6.6h-75c-6.5 0-10.3 7.4-6.5 12.7l352.6 486.1c12.8 17.6 39 17.6 51.7 0l352.6-486.1c3.9-5.3.1-12.7-6.4-12.7z",
          },
        },
      ],
    },
    name: "down",
    theme: "outlined",
  },
  Qa = function (t, n) {
    return r.createElement(ln, Ke({}, t, { ref: n, icon: Za }));
  },
  Ja = r.forwardRef(Qa),
  ka = {
    icon: {
      tag: "svg",
      attrs: { viewBox: "64 64 896 896", focusable: "false" },
      children: [
        {
          tag: "path",
          attrs: {
            d: "M909.6 854.5L649.9 594.8C690.2 542.7 712 479 712 412c0-80.2-31.3-155.4-87.9-212.1-56.6-56.7-132-87.9-212.1-87.9s-155.5 31.3-212.1 87.9C143.2 256.5 112 331.8 112 412c0 80.1 31.3 155.5 87.9 212.1C256.5 680.8 331.8 712 412 712c67 0 130.6-21.8 182.7-62l259.7 259.6a8.2 8.2 0 0011.6 0l43.6-43.5a8.2 8.2 0 000-11.6zM570.4 570.4C528 612.7 471.8 636 412 636s-116-23.3-158.4-65.6C211.3 528 188 471.8 188 412s23.3-116.1 65.6-158.4C296 211.3 352.2 188 412 188s116.1 23.2 158.4 65.6S636 352.2 636 412s-23.3 116.1-65.6 158.4z",
          },
        },
      ],
    },
    name: "search",
    theme: "outlined",
  },
  ei = function (t, n) {
    return r.createElement(ln, Ke({}, t, { ref: n, icon: ka }));
  },
  ti = r.forwardRef(ei);
function ni({
  suffixIcon: e,
  clearIcon: t,
  menuItemSelectedIcon: n,
  removeIcon: o,
  loading: a,
  multiple: i,
  hasFeedback: l,
  prefixCls: s,
  showSuffixIcon: c,
  feedbackIcon: f,
  showArrow: d,
  componentName: v,
}) {
  const p = t ?? r.createElement(To, null),
    u = (b) => (e === null && !l && !d ? null : r.createElement(r.Fragment, null, c !== !1 && b, l && f));
  let g = null;
  if (e !== void 0) g = u(e);
  else if (a) g = u(r.createElement(_o, { spin: !0 }));
  else {
    const b = `${s}-suffix`;
    g = ({ open: S, showSearch: y }) =>
      u(S && y ? r.createElement(ti, { className: b }) : r.createElement(Ja, { className: b }));
  }
  let m = null;
  n !== void 0 ? (m = n) : i ? (m = r.createElement(Ga, null)) : (m = null);
  let h = null;
  return (
    o !== void 0 ? (h = o) : (h = r.createElement(No, null)),
    { clearIcon: p, suffixIcon: g, itemIcon: m, removeIcon: h }
  );
}
function oi(e) {
  return bt.useMemo(() => {
    if (e) return (...t) => bt.createElement(Un, { space: !0 }, e.apply(void 0, t));
  }, [e]);
}
function ri(e, t) {
  return t !== void 0 ? t : e !== null;
}
var ai = function (e, t) {
  var n = {};
  for (var o in e) Object.prototype.hasOwnProperty.call(e, o) && t.indexOf(o) < 0 && (n[o] = e[o]);
  if (e != null && typeof Object.getOwnPropertySymbols == "function")
    for (var a = 0, o = Object.getOwnPropertySymbols(e); a < o.length; a++)
      t.indexOf(o[a]) < 0 && Object.prototype.propertyIsEnumerable.call(e, o[a]) && (n[o[a]] = e[o[a]]);
  return n;
};
const so = "SECRET_COMBOBOX_MODE_DO_NOT_USE",
  ii = (e, t) => {
    var n, o, a, i, l;
    const {
        prefixCls: s,
        bordered: c,
        className: f,
        rootClassName: d,
        getPopupContainer: v,
        popupClassName: p,
        dropdownClassName: u,
        listHeight: g = 256,
        placement: m,
        listItemHeight: h,
        size: b,
        disabled: S,
        notFoundContent: y,
        status: C,
        builtinPlacements: A,
        dropdownMatchSelectWidth: F,
        popupMatchSelectWidth: P,
        direction: X,
        style: z,
        allowClear: te,
        variant: W,
        dropdownStyle: N,
        transitionName: Y,
        tagRender: ie,
        maxCount: ne,
        prefix: B,
        dropdownRender: Z,
        popupRender: ee,
        onDropdownVisibleChange: oe,
        onOpenChange: _,
        styles: $,
        classNames: Q,
      } = e,
      J = ai(e, [
        "prefixCls",
        "bordered",
        "className",
        "rootClassName",
        "getPopupContainer",
        "popupClassName",
        "dropdownClassName",
        "listHeight",
        "placement",
        "listItemHeight",
        "size",
        "disabled",
        "notFoundContent",
        "status",
        "builtinPlacements",
        "dropdownMatchSelectWidth",
        "popupMatchSelectWidth",
        "direction",
        "style",
        "allowClear",
        "variant",
        "dropdownStyle",
        "transitionName",
        "tagRender",
        "maxCount",
        "prefix",
        "dropdownRender",
        "popupRender",
        "onDropdownVisibleChange",
        "onOpenChange",
        "styles",
        "classNames",
      ]),
      {
        getPopupContainer: me,
        getPrefixCls: q,
        renderEmpty: Oe,
        direction: ge,
        virtual: Pe,
        popupMatchSelectWidth: he,
        popupOverflow: Ie,
      } = r.useContext(an),
      { showSearch: E, style: w, styles: O, className: j, classNames: I } = rn("select"),
      [, H] = Kt(),
      re = h ?? H?.controlHeight,
      K = q("select", s),
      k = q(),
      fe = X ?? ge,
      { compactSize: _e, compactItemClassnames: Re } = Ko(K, fe),
      [Ne, ve] = ko("select", W, c),
      Ae = Lo(K),
      [Fe, be, xe] = Ua(K, Ae),
      Se = r.useMemo(() => {
        const { mode: M } = e;
        if (M !== "combobox") return M === so ? "combobox" : M;
      }, [e.mode]),
      $e = Se === "multiple" || Se === "tags",
      ue = ri(e.suffixIcon, e.showArrow),
      Te = (n = P ?? F) !== null && n !== void 0 ? n : he,
      Ee =
        ((o = $?.popup) === null || o === void 0 ? void 0 : o.root) ||
        ((a = O.popup) === null || a === void 0 ? void 0 : a.root) ||
        N,
      We = oi(ee || Z),
      De = _ || oe,
      { status: Ct, hasFeedback: je, isFormItemInput: dt, feedbackIcon: He } = r.useContext(qo),
      yt = wa(Ct, C);
    let et;
    y !== void 0
      ? (et = y)
      : Se === "combobox"
        ? (et = null)
        : (et = Oe?.("Select") || r.createElement(Ra, { componentName: "Select" }));
    const {
        suffixIcon: at,
        itemIcon: ft,
        removeIcon: pt,
        clearIcon: tt,
      } = ni(
        Object.assign(Object.assign({}, J), {
          multiple: $e,
          hasFeedback: je,
          feedbackIcon: He,
          showSuffixIcon: ue,
          prefixCls: K,
          componentName: "Select",
        }),
      ),
      Ue = te === !0 ? { clearIcon: tt } : te,
      it = Vn(J, ["suffixIcon", "itemIcon"]),
      lt = ye(
        ((i = Q?.popup) === null || i === void 0 ? void 0 : i.root) ||
          ((l = I?.popup) === null || l === void 0 ? void 0 : l.root) ||
          p ||
          u,
        { [`${K}-dropdown-${fe}`]: fe === "rtl" },
        d,
        I.root,
        Q?.root,
        xe,
        Ae,
        be,
      ),
      Me = Uo((M) => {
        var le;
        return (le = b ?? _e) !== null && le !== void 0 ? le : M;
      }),
      st = r.useContext(Mo),
      Ze = S ?? st,
      R = ye(
        {
          [`${K}-lg`]: Me === "large",
          [`${K}-sm`]: Me === "small",
          [`${K}-rtl`]: fe === "rtl",
          [`${K}-${Ne}`]: ve,
          [`${K}-in-form-item`]: dt,
        },
        Sa(K, yt, je),
        Re,
        j,
        f,
        I.root,
        Q?.root,
        d,
        xe,
        Ae,
        be,
      ),
      L = r.useMemo(() => (m !== void 0 ? m : fe === "rtl" ? "bottomRight" : "bottomLeft"), [m, fe]),
      [T] = Fn("SelectLike", Ee?.zIndex);
    return Fe(
      r.createElement(
        vn,
        Object.assign({ ref: t, virtual: Pe, showSearch: E }, it, {
          style: Object.assign(Object.assign(Object.assign(Object.assign({}, O.root), $?.root), w), z),
          dropdownMatchSelectWidth: Te,
          transitionName: Wn(k, "slide-up", Y),
          builtinPlacements: Ea(A, Ie),
          listHeight: g,
          listItemHeight: re,
          mode: Se,
          prefixCls: K,
          placement: L,
          direction: fe,
          prefix: B,
          suffixIcon: at,
          menuItemSelectedIcon: ft,
          removeIcon: pt,
          allowClear: Ue,
          notFoundContent: et,
          className: R,
          getPopupContainer: v || me,
          dropdownClassName: lt,
          disabled: Ze,
          dropdownStyle: Object.assign(Object.assign({}, Ee), { zIndex: T }),
          maxCount: $e ? ne : void 0,
          tagRender: $e ? ie : void 0,
          dropdownRender: We,
          onDropdownVisibleChange: De,
        }),
      ),
    );
  },
  zt = r.forwardRef(ii),
  li = Go(zt, "dropdownAlign");
zt.SECRET_COMBOBOX_MODE_DO_NOT_USE = so;
zt.Option = fn;
zt.OptGroup = dn;
zt._InternalPanelDoNotUseOrYouWillBeFired = li;
function co(e) {
  var t = e.children,
    n = e.prefixCls,
    o = e.id,
    a = e.overlayInnerStyle,
    i = e.bodyClassName,
    l = e.className,
    s = e.style;
  return r.createElement(
    "div",
    { className: ye("".concat(n, "-content"), l), style: s },
    r.createElement(
      "div",
      { className: ye("".concat(n, "-inner"), i), id: o, role: "tooltip", style: a },
      typeof t == "function" ? t() : t,
    ),
  );
}
var Mt = { shiftX: 64, adjustY: 1 },
  Pt = { adjustX: 1, shiftY: !0 },
  ke = [0, 0],
  si = {
    left: { points: ["cr", "cl"], overflow: Pt, offset: [-4, 0], targetOffset: ke },
    right: { points: ["cl", "cr"], overflow: Pt, offset: [4, 0], targetOffset: ke },
    top: { points: ["bc", "tc"], overflow: Mt, offset: [0, -4], targetOffset: ke },
    bottom: { points: ["tc", "bc"], overflow: Mt, offset: [0, 4], targetOffset: ke },
    topLeft: { points: ["bl", "tl"], overflow: Mt, offset: [0, -4], targetOffset: ke },
    leftTop: { points: ["tr", "tl"], overflow: Pt, offset: [-4, 0], targetOffset: ke },
    topRight: { points: ["br", "tr"], overflow: Mt, offset: [0, -4], targetOffset: ke },
    rightTop: { points: ["tl", "tr"], overflow: Pt, offset: [4, 0], targetOffset: ke },
    bottomRight: { points: ["tr", "br"], overflow: Mt, offset: [0, 4], targetOffset: ke },
    rightBottom: { points: ["bl", "br"], overflow: Pt, offset: [4, 0], targetOffset: ke },
    bottomLeft: { points: ["tl", "bl"], overflow: Mt, offset: [0, 4], targetOffset: ke },
    leftBottom: { points: ["br", "bl"], overflow: Pt, offset: [-4, 0], targetOffset: ke },
  },
  ci = [
    "overlayClassName",
    "trigger",
    "mouseEnterDelay",
    "mouseLeaveDelay",
    "overlayStyle",
    "prefixCls",
    "children",
    "onVisibleChange",
    "afterVisibleChange",
    "transitionName",
    "animation",
    "motion",
    "placement",
    "align",
    "destroyTooltipOnHide",
    "defaultVisible",
    "getTooltipContainer",
    "overlayInnerStyle",
    "arrowContent",
    "overlay",
    "id",
    "showArrow",
    "classNames",
    "styles",
  ],
  ui = function (t, n) {
    var o = t.overlayClassName,
      a = t.trigger,
      i = a === void 0 ? ["hover"] : a,
      l = t.mouseEnterDelay,
      s = l === void 0 ? 0 : l,
      c = t.mouseLeaveDelay,
      f = c === void 0 ? 0.1 : c,
      d = t.overlayStyle,
      v = t.prefixCls,
      p = v === void 0 ? "rc-tooltip" : v,
      u = t.children,
      g = t.onVisibleChange,
      m = t.afterVisibleChange,
      h = t.transitionName,
      b = t.animation,
      S = t.motion,
      y = t.placement,
      C = y === void 0 ? "right" : y,
      A = t.align,
      F = A === void 0 ? {} : A,
      P = t.destroyTooltipOnHide,
      X = P === void 0 ? !1 : P,
      z = t.defaultVisible,
      te = t.getTooltipContainer,
      W = t.overlayInnerStyle;
    t.arrowContent;
    var N = t.overlay,
      Y = t.id,
      ie = t.showArrow,
      ne = ie === void 0 ? !0 : ie,
      B = t.classNames,
      Z = t.styles,
      ee = gt(t, ci),
      oe = zo(Y),
      _ = r.useRef(null);
    r.useImperativeHandle(n, function () {
      return _.current;
    });
    var $ = V({}, ee);
    "visible" in t && ($.popupVisible = t.visible);
    var Q = function () {
        return r.createElement(
          co,
          { key: "content", prefixCls: p, id: oe, bodyClassName: B?.body, overlayInnerStyle: V(V({}, W), Z?.body) },
          N,
        );
      },
      J = function () {
        var q = r.Children.only(u),
          Oe = q?.props || {},
          ge = V(V({}, Oe), {}, { "aria-describedby": N ? oe : null });
        return r.cloneElement(u, ge);
      };
    return r.createElement(
      Xn,
      Ke(
        {
          popupClassName: ye(o, B?.root),
          prefixCls: p,
          popup: Q,
          action: i,
          builtinPlacements: si,
          popupPlacement: C,
          ref: _,
          popupAlign: F,
          getPopupContainer: te,
          onPopupVisibleChange: g,
          afterPopupVisibleChange: m,
          popupTransitionName: h,
          popupAnimation: b,
          popupMotion: S,
          defaultPopupVisible: z,
          autoDestroy: X,
          mouseLeaveDelay: f,
          popupStyle: V(V({}, d), Z?.root),
          mouseEnterDelay: s,
          arrow: ne,
        },
        $,
      ),
      J(),
    );
  };
const di = r.forwardRef(ui);
function fi(e) {
  const { sizePopupArrow: t, borderRadiusXS: n, borderRadiusOuter: o } = e,
    a = t / 2,
    i = 0,
    l = a,
    s = (o * 1) / Math.sqrt(2),
    c = a - o * (1 - 1 / Math.sqrt(2)),
    f = a - n * (1 / Math.sqrt(2)),
    d = o * (Math.sqrt(2) - 1) + n * (1 / Math.sqrt(2)),
    v = 2 * a - f,
    p = d,
    u = 2 * a - s,
    g = c,
    m = 2 * a - i,
    h = l,
    b = a * Math.sqrt(2) + o * (Math.sqrt(2) - 2),
    S = o * (Math.sqrt(2) - 1),
    y = `polygon(${S}px 100%, 50% ${S}px, ${2 * a - S}px 100%, ${S}px 100%)`,
    C = `path('M ${i} ${l} A ${o} ${o} 0 0 0 ${s} ${c} L ${f} ${d} A ${n} ${n} 0 0 1 ${v} ${p} L ${u} ${g} A ${o} ${o} 0 0 0 ${m} ${h} Z')`;
  return { arrowShadowWidth: b, arrowPath: C, arrowPolygon: y };
}
const vi = (e, t, n) => {
    const { sizePopupArrow: o, arrowPolygon: a, arrowPath: i, arrowShadowWidth: l, borderRadiusXS: s, calc: c } = e;
    return {
      pointerEvents: "none",
      width: o,
      height: o,
      overflow: "hidden",
      "&::before": {
        position: "absolute",
        bottom: 0,
        insetInlineStart: 0,
        width: o,
        height: c(o).div(2).equal(),
        background: t,
        clipPath: { _multi_value_: !0, value: [a, i] },
        content: '""',
      },
      "&::after": {
        content: '""',
        position: "absolute",
        width: l,
        height: l,
        bottom: 0,
        insetInline: 0,
        margin: "auto",
        borderRadius: { _skip_check_: !0, value: `0 0 ${Ce(s)} 0` },
        transform: "translateY(50%) rotate(-135deg)",
        boxShadow: n,
        zIndex: 0,
        background: "transparent",
      },
    };
  },
  uo = 8;
function fo(e) {
  const { contentRadius: t, limitVerticalRadius: n } = e,
    o = t > 12 ? t + 2 : 12;
  return { arrowOffsetHorizontal: o, arrowOffsetVertical: n ? uo : o };
}
function jt(e, t) {
  return e ? t : {};
}
function mi(e, t, n) {
  const { componentCls: o, boxShadowPopoverArrow: a, arrowOffsetVertical: i, arrowOffsetHorizontal: l } = e,
    { arrowDistance: s = 0, arrowPlacement: c = { left: !0, right: !0, top: !0, bottom: !0 } } = n || {};
  return {
    [o]: Object.assign(
      Object.assign(
        Object.assign(
          Object.assign(
            {
              [`${o}-arrow`]: [
                Object.assign(Object.assign({ position: "absolute", zIndex: 1, display: "block" }, vi(e, t, a)), {
                  "&:before": { background: t },
                }),
              ],
            },
            jt(!!c.top, {
              [[
                `&-placement-top > ${o}-arrow`,
                `&-placement-topLeft > ${o}-arrow`,
                `&-placement-topRight > ${o}-arrow`,
              ].join(",")]: { bottom: s, transform: "translateY(100%) rotate(180deg)" },
              [`&-placement-top > ${o}-arrow`]: {
                left: { _skip_check_: !0, value: "50%" },
                transform: "translateX(-50%) translateY(100%) rotate(180deg)",
              },
              "&-placement-topLeft": {
                "--arrow-offset-horizontal": l,
                [`> ${o}-arrow`]: { left: { _skip_check_: !0, value: l } },
              },
              "&-placement-topRight": {
                "--arrow-offset-horizontal": `calc(100% - ${Ce(l)})`,
                [`> ${o}-arrow`]: { right: { _skip_check_: !0, value: l } },
              },
            }),
          ),
          jt(!!c.bottom, {
            [[
              `&-placement-bottom > ${o}-arrow`,
              `&-placement-bottomLeft > ${o}-arrow`,
              `&-placement-bottomRight > ${o}-arrow`,
            ].join(",")]: { top: s, transform: "translateY(-100%)" },
            [`&-placement-bottom > ${o}-arrow`]: {
              left: { _skip_check_: !0, value: "50%" },
              transform: "translateX(-50%) translateY(-100%)",
            },
            "&-placement-bottomLeft": {
              "--arrow-offset-horizontal": l,
              [`> ${o}-arrow`]: { left: { _skip_check_: !0, value: l } },
            },
            "&-placement-bottomRight": {
              "--arrow-offset-horizontal": `calc(100% - ${Ce(l)})`,
              [`> ${o}-arrow`]: { right: { _skip_check_: !0, value: l } },
            },
          }),
        ),
        jt(!!c.left, {
          [[
            `&-placement-left > ${o}-arrow`,
            `&-placement-leftTop > ${o}-arrow`,
            `&-placement-leftBottom > ${o}-arrow`,
          ].join(",")]: { right: { _skip_check_: !0, value: s }, transform: "translateX(100%) rotate(90deg)" },
          [`&-placement-left > ${o}-arrow`]: {
            top: { _skip_check_: !0, value: "50%" },
            transform: "translateY(-50%) translateX(100%) rotate(90deg)",
          },
          [`&-placement-leftTop > ${o}-arrow`]: { top: i },
          [`&-placement-leftBottom > ${o}-arrow`]: { bottom: i },
        }),
      ),
      jt(!!c.right, {
        [[
          `&-placement-right > ${o}-arrow`,
          `&-placement-rightTop > ${o}-arrow`,
          `&-placement-rightBottom > ${o}-arrow`,
        ].join(",")]: { left: { _skip_check_: !0, value: s }, transform: "translateX(-100%) rotate(-90deg)" },
        [`&-placement-right > ${o}-arrow`]: {
          top: { _skip_check_: !0, value: "50%" },
          transform: "translateY(-50%) translateX(-100%) rotate(-90deg)",
        },
        [`&-placement-rightTop > ${o}-arrow`]: { top: i },
        [`&-placement-rightBottom > ${o}-arrow`]: { bottom: i },
      }),
    ),
  };
}
function gi(e, t, n, o) {
  if (o === !1) return { adjustX: !1, adjustY: !1 };
  const a = o && typeof o == "object" ? o : {},
    i = {};
  switch (e) {
    case "top":
    case "bottom":
      ((i.shiftX = t.arrowOffsetHorizontal * 2 + n), (i.shiftY = !0), (i.adjustY = !0));
      break;
    case "left":
    case "right":
      ((i.shiftY = t.arrowOffsetVertical * 2 + n), (i.shiftX = !0), (i.adjustX = !0));
      break;
  }
  const l = Object.assign(Object.assign({}, i), a);
  return (l.shiftX || (l.adjustX = !0), l.shiftY || (l.adjustY = !0), l);
}
const An = {
    left: { points: ["cr", "cl"] },
    right: { points: ["cl", "cr"] },
    top: { points: ["bc", "tc"] },
    bottom: { points: ["tc", "bc"] },
    topLeft: { points: ["bl", "tl"] },
    leftTop: { points: ["tr", "tl"] },
    topRight: { points: ["br", "tr"] },
    rightTop: { points: ["tl", "tr"] },
    bottomRight: { points: ["tr", "br"] },
    rightBottom: { points: ["bl", "br"] },
    bottomLeft: { points: ["tl", "bl"] },
    leftBottom: { points: ["br", "bl"] },
  },
  pi = {
    topLeft: { points: ["bl", "tc"] },
    leftTop: { points: ["tr", "cl"] },
    topRight: { points: ["br", "tc"] },
    rightTop: { points: ["tl", "cr"] },
    bottomRight: { points: ["tr", "bc"] },
    rightBottom: { points: ["bl", "cr"] },
    bottomLeft: { points: ["tl", "bc"] },
    leftBottom: { points: ["br", "cl"] },
  },
  hi = new Set([
    "topLeft",
    "topRight",
    "bottomLeft",
    "bottomRight",
    "leftTop",
    "leftBottom",
    "rightTop",
    "rightBottom",
  ]);
function bi(e) {
  const {
      arrowWidth: t,
      autoAdjustOverflow: n,
      arrowPointAtCenter: o,
      offset: a,
      borderRadius: i,
      visibleFirst: l,
    } = e,
    s = t / 2,
    c = {},
    f = fo({ contentRadius: i, limitVerticalRadius: !0 });
  return (
    Object.keys(An).forEach((d) => {
      const v = (o && pi[d]) || An[d],
        p = Object.assign(Object.assign({}, v), { offset: [0, 0], dynamicInset: !0 });
      switch (((c[d] = p), hi.has(d) && (p.autoArrow = !1), d)) {
        case "top":
        case "topLeft":
        case "topRight":
          p.offset[1] = -s - a;
          break;
        case "bottom":
        case "bottomLeft":
        case "bottomRight":
          p.offset[1] = s + a;
          break;
        case "left":
        case "leftTop":
        case "leftBottom":
          p.offset[0] = -s - a;
          break;
        case "right":
        case "rightTop":
        case "rightBottom":
          p.offset[0] = s + a;
          break;
      }
      if (o)
        switch (d) {
          case "topLeft":
          case "bottomLeft":
            p.offset[0] = -f.arrowOffsetHorizontal - s;
            break;
          case "topRight":
          case "bottomRight":
            p.offset[0] = f.arrowOffsetHorizontal + s;
            break;
          case "leftTop":
          case "rightTop":
            p.offset[1] = -f.arrowOffsetHorizontal * 2 + s;
            break;
          case "leftBottom":
          case "rightBottom":
            p.offset[1] = f.arrowOffsetHorizontal * 2 - s;
            break;
        }
      ((p.overflow = gi(d, f, t, n)), l && (p.htmlRegion = "visibleFirst"));
    }),
    c
  );
}
const Si = (e) => {
    const {
        calc: t,
        componentCls: n,
        tooltipMaxWidth: o,
        tooltipColor: a,
        tooltipBg: i,
        tooltipBorderRadius: l,
        zIndexPopup: s,
        controlHeight: c,
        boxShadowSecondary: f,
        paddingSM: d,
        paddingXS: v,
        arrowOffsetHorizontal: p,
        sizePopupArrow: u,
      } = e,
      g = t(l).add(u).add(p).equal(),
      m = t(l).mul(2).add(u).equal();
    return [
      {
        [n]: Object.assign(
          Object.assign(
            Object.assign(Object.assign({}, Ut(e)), {
              position: "absolute",
              zIndex: s,
              display: "block",
              width: "max-content",
              maxWidth: o,
              visibility: "visible",
              "--valid-offset-x": "var(--arrow-offset-horizontal, var(--arrow-x))",
              transformOrigin: ["var(--valid-offset-x, 50%)", "var(--arrow-y, 50%)"].join(" "),
              "&-hidden": { display: "none" },
              "--antd-arrow-background-color": i,
              [`${n}-inner`]: {
                minWidth: m,
                minHeight: c,
                padding: `${Ce(e.calc(d).div(2).equal())} ${Ce(v)}`,
                color: `var(--ant-tooltip-color, ${a})`,
                textAlign: "start",
                textDecoration: "none",
                wordWrap: "break-word",
                backgroundColor: i,
                borderRadius: l,
                boxShadow: f,
                boxSizing: "border-box",
              },
              [[
                "&-placement-topLeft",
                "&-placement-topRight",
                "&-placement-bottomLeft",
                "&-placement-bottomRight",
              ].join(",")]: { minWidth: g },
              [[
                "&-placement-left",
                "&-placement-leftTop",
                "&-placement-leftBottom",
                "&-placement-right",
                "&-placement-rightTop",
                "&-placement-rightBottom",
              ].join(",")]: { [`${n}-inner`]: { borderRadius: e.min(l, uo) } },
              [`${n}-content`]: { position: "relative" },
            }),
            er(e, (h, { darkColor: b }) => ({
              [`&${n}-${h}`]: {
                [`${n}-inner`]: { backgroundColor: b },
                [`${n}-arrow`]: { "--antd-arrow-background-color": b },
              },
            })),
          ),
          { "&-rtl": { direction: "rtl" } },
        ),
      },
      mi(e, "var(--antd-arrow-background-color)"),
      { [`${n}-pure`]: { position: "relative", maxWidth: "none", margin: e.sizePopupArrow } },
    ];
  },
  wi = (e) =>
    Object.assign(
      Object.assign(
        { zIndexPopup: e.zIndexPopupBase + 70 },
        fo({ contentRadius: e.borderRadius, limitVerticalRadius: !0 }),
      ),
      fi(St(e, { borderRadiusOuter: Math.min(e.borderRadiusOuter, 4) })),
    ),
  vo = (e, t = !0) =>
    sn(
      "Tooltip",
      (o) => {
        const { borderRadius: a, colorTextLightSolid: i, colorBgSpotlight: l } = o,
          s = St(o, { tooltipMaxWidth: 250, tooltipColor: i, tooltipBorderRadius: a, tooltipBg: l });
        return [Si(s), Zo(o, "zoom-big-fast")];
      },
      wi,
      { resetStyle: !1, injectStyle: t },
    )(e),
  Ci = Xt.map((e) => `${e}-inverse`),
  yi = ["success", "processing", "error", "default", "warning"];
function Ii(e, t = !0) {
  return t ? [].concat(Xe(Ci), Xe(Xt)).includes(e) : Xt.includes(e);
}
function _i(e) {
  return yi.includes(e);
}
function mo(e, t) {
  const n = Ii(t),
    o = ye({ [`${e}-${t}`]: t && n }),
    a = {},
    i = {},
    l = ur(t).toRgb(),
    c = (0.299 * l.r + 0.587 * l.g + 0.114 * l.b) / 255 < 0.5 ? "#FFF" : "#000";
  return (
    t && !n && ((a.background = t), (a["--ant-tooltip-color"] = c), (i["--antd-arrow-background-color"] = t)),
    { className: o, overlayStyle: a, arrowStyle: i }
  );
}
const $i = (e) => {
  const { prefixCls: t, className: n, placement: o = "top", title: a, color: i, overlayInnerStyle: l } = e,
    { getPrefixCls: s } = r.useContext(an),
    c = s("tooltip", t),
    [f, d, v] = vo(c),
    p = mo(c, i),
    u = p.arrowStyle,
    g = Object.assign(Object.assign({}, l), p.overlayStyle),
    m = ye(d, v, c, `${c}-pure`, `${c}-placement-${o}`, n, p.className);
  return f(
    r.createElement(
      "div",
      { className: m, style: u },
      r.createElement("div", { className: `${c}-arrow` }),
      r.createElement(co, Object.assign({}, e, { className: d, prefixCls: c, overlayInnerStyle: g }), a),
    ),
  );
};
var Oi = function (e, t) {
  var n = {};
  for (var o in e) Object.prototype.hasOwnProperty.call(e, o) && t.indexOf(o) < 0 && (n[o] = e[o]);
  if (e != null && typeof Object.getOwnPropertySymbols == "function")
    for (var a = 0, o = Object.getOwnPropertySymbols(e); a < o.length; a++)
      t.indexOf(o[a]) < 0 && Object.prototype.propertyIsEnumerable.call(e, o[a]) && (n[o[a]] = e[o[a]]);
  return n;
};
const Ri = r.forwardRef((e, t) => {
    var n, o;
    const {
        prefixCls: a,
        openClassName: i,
        getTooltipContainer: l,
        color: s,
        overlayInnerStyle: c,
        children: f,
        afterOpenChange: d,
        afterVisibleChange: v,
        destroyTooltipOnHide: p,
        destroyOnHidden: u,
        arrow: g = !0,
        title: m,
        overlay: h,
        builtinPlacements: b,
        arrowPointAtCenter: S = !1,
        autoAdjustOverflow: y = !0,
        motion: C,
        getPopupContainer: A,
        placement: F = "top",
        mouseEnterDelay: P = 0.1,
        mouseLeaveDelay: X = 0.1,
        overlayStyle: z,
        rootClassName: te,
        overlayClassName: W,
        styles: N,
        classNames: Y,
      } = e,
      ie = Oi(e, [
        "prefixCls",
        "openClassName",
        "getTooltipContainer",
        "color",
        "overlayInnerStyle",
        "children",
        "afterOpenChange",
        "afterVisibleChange",
        "destroyTooltipOnHide",
        "destroyOnHidden",
        "arrow",
        "title",
        "overlay",
        "builtinPlacements",
        "arrowPointAtCenter",
        "autoAdjustOverflow",
        "motion",
        "getPopupContainer",
        "placement",
        "mouseEnterDelay",
        "mouseLeaveDelay",
        "overlayStyle",
        "rootClassName",
        "overlayClassName",
        "styles",
        "classNames",
      ]),
      ne = !!g,
      [, B] = Kt(),
      {
        getPopupContainer: Z,
        getPrefixCls: ee,
        direction: oe,
        className: _,
        style: $,
        classNames: Q,
        styles: J,
      } = rn("tooltip"),
      me = Po(),
      q = r.useRef(null),
      Oe = () => {
        var ue;
        (ue = q.current) === null || ue === void 0 || ue.forceAlign();
      };
    r.useImperativeHandle(t, () => {
      var ue, Te;
      return {
        forceAlign: Oe,
        forcePopupAlign: () => {
          (me.deprecated(!1, "forcePopupAlign", "forceAlign"), Oe());
        },
        nativeElement: (ue = q.current) === null || ue === void 0 ? void 0 : ue.nativeElement,
        popupElement: (Te = q.current) === null || Te === void 0 ? void 0 : Te.popupElement,
      };
    });
    const [ge, Pe] = Wt(!1, {
        value: (n = e.open) !== null && n !== void 0 ? n : e.visible,
        defaultValue: (o = e.defaultOpen) !== null && o !== void 0 ? o : e.defaultVisible,
      }),
      he = !m && !h && m !== 0,
      Ie = (ue) => {
        var Te, Ee;
        (Pe(he ? !1 : ue),
          he ||
            ((Te = e.onOpenChange) === null || Te === void 0 || Te.call(e, ue),
            (Ee = e.onVisibleChange) === null || Ee === void 0 || Ee.call(e, ue)));
      },
      E = r.useMemo(() => {
        var ue, Te;
        let Ee = S;
        return (
          typeof g == "object" &&
            (Ee =
              (Te = (ue = g.pointAtCenter) !== null && ue !== void 0 ? ue : g.arrowPointAtCenter) !== null &&
              Te !== void 0
                ? Te
                : S),
          b ||
            bi({
              arrowPointAtCenter: Ee,
              autoAdjustOverflow: y,
              arrowWidth: ne ? B.sizePopupArrow : 0,
              borderRadius: B.borderRadius,
              offset: B.marginXXS,
              visibleFirst: !0,
            })
        );
      }, [S, g, b, B]),
      w = r.useMemo(() => (m === 0 ? m : h || m || ""), [h, m]),
      O = r.createElement(Un, { space: !0 }, typeof w == "function" ? w() : w),
      j = ee("tooltip", a),
      I = ee(),
      H = e["data-popover-inject"];
    let re = ge;
    !("open" in e) && !("visible" in e) && he && (re = !1);
    const K = r.isValidElement(f) && !Qo(f) ? f : r.createElement("span", null, f),
      k = K.props,
      fe = !k.className || typeof k.className == "string" ? ye(k.className, i || `${j}-open`) : k.className,
      [_e, Re, Ne] = vo(j, !H),
      ve = mo(j, s),
      Ae = ve.arrowStyle,
      Fe = ye(W, { [`${j}-rtl`]: oe === "rtl" }, ve.className, te, Re, Ne, _, Q.root, Y?.root),
      be = ye(Q.body, Y?.body),
      [xe, Se] = Fn("Tooltip", ie.zIndex),
      $e = r.createElement(
        di,
        Object.assign({}, ie, {
          zIndex: xe,
          showArrow: ne,
          placement: F,
          mouseEnterDelay: P,
          mouseLeaveDelay: X,
          prefixCls: j,
          classNames: { root: Fe, body: be },
          styles: {
            root: Object.assign(
              Object.assign(Object.assign(Object.assign(Object.assign({}, Ae), J.root), $), z),
              N?.root,
            ),
            body: Object.assign(Object.assign(Object.assign(Object.assign({}, J.body), c), N?.body), ve.overlayStyle),
          },
          getTooltipContainer: A || l || Z,
          ref: q,
          builtinPlacements: E,
          overlay: O,
          visible: re,
          onVisibleChange: Ie,
          afterVisibleChange: d ?? v,
          arrowContent: r.createElement("span", { className: `${j}-arrow-content` }),
          motion: { motionName: Wn(I, "zoom-big-fast", e.transitionName), motionDeadline: 1e3 },
          destroyTooltipOnHide: u ?? !!p,
        }),
        re ? Jo(K, { className: fe }) : K,
      );
    return _e(r.createElement(Bo.Provider, { value: Se }, $e));
  }),
  xi = Ri;
xi._InternalPanelDoNotUseOrYouWillBeFired = $i;
export {
  Ra as D,
  Ot as E,
  to as L,
  co as P,
  ti as R,
  zt as S,
  xi as T,
  Sa as a,
  er as b,
  _i as c,
  Ga as d,
  mi as e,
  fi as f,
  wa as g,
  fo as h,
  Ii as i,
  yn as j,
  bi as k,
  Ja as l,
};
