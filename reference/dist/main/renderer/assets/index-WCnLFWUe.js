import {
  R as G,
  bQ as Oe,
  b as se,
  d as ae,
  a as Se,
  a_ as he,
  e as F,
  a$ as Z,
  j as oe,
  _ as T,
  o as W,
  u as fe,
  bR as Ve,
  bS as ee,
  bT as pe,
  bU as ze,
  bV as je,
  bW as Ne,
  bX as Ee,
  bY as _e,
  bZ as Ae,
  m as c,
  aZ as re,
  b8 as Ge,
  b_ as Re,
  f as X,
  n as Me,
} from "./tailwind-DQtP6n5j.js";
function B(t) {
  var s = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {},
    r = [];
  return (
    G.Children.forEach(t, function (n) {
      (n == null && !s.keepEmpty) ||
        (Array.isArray(n)
          ? (r = r.concat(B(n)))
          : Oe(n) && n.props
            ? (r = r.concat(B(n.props.children, s)))
            : r.push(n));
    }),
    r
  );
}
var xe = se(function t() {
    ae(this, t);
  }),
  be = "CALC_UNIT",
  Ue = new RegExp(be, "g");
function te(t) {
  return typeof t == "number" ? "".concat(t).concat(be) : t;
}
var Le = (function (t) {
    Se(r, t);
    var s = he(r);
    function r(n, e) {
      var a;
      (ae(this, r),
        (a = s.call(this)),
        F(Z(a), "result", ""),
        F(Z(a), "unitlessCssVar", void 0),
        F(Z(a), "lowPriority", void 0));
      var o = oe(n);
      return (
        (a.unitlessCssVar = e),
        n instanceof r
          ? (a.result = "(".concat(n.result, ")"))
          : o === "number"
            ? (a.result = te(n))
            : o === "string" && (a.result = n),
        a
      );
    }
    return (
      se(r, [
        {
          key: "add",
          value: function (e) {
            return (
              e instanceof r
                ? (this.result = "".concat(this.result, " + ").concat(e.getResult()))
                : (typeof e == "number" || typeof e == "string") &&
                  (this.result = "".concat(this.result, " + ").concat(te(e))),
              (this.lowPriority = !0),
              this
            );
          },
        },
        {
          key: "sub",
          value: function (e) {
            return (
              e instanceof r
                ? (this.result = "".concat(this.result, " - ").concat(e.getResult()))
                : (typeof e == "number" || typeof e == "string") &&
                  (this.result = "".concat(this.result, " - ").concat(te(e))),
              (this.lowPriority = !0),
              this
            );
          },
        },
        {
          key: "mul",
          value: function (e) {
            return (
              this.lowPriority && (this.result = "(".concat(this.result, ")")),
              e instanceof r
                ? (this.result = "".concat(this.result, " * ").concat(e.getResult(!0)))
                : (typeof e == "number" || typeof e == "string") &&
                  (this.result = "".concat(this.result, " * ").concat(e)),
              (this.lowPriority = !1),
              this
            );
          },
        },
        {
          key: "div",
          value: function (e) {
            return (
              this.lowPriority && (this.result = "(".concat(this.result, ")")),
              e instanceof r
                ? (this.result = "".concat(this.result, " / ").concat(e.getResult(!0)))
                : (typeof e == "number" || typeof e == "string") &&
                  (this.result = "".concat(this.result, " / ").concat(e)),
              (this.lowPriority = !1),
              this
            );
          },
        },
        {
          key: "getResult",
          value: function (e) {
            return this.lowPriority || e ? "(".concat(this.result, ")") : this.result;
          },
        },
        {
          key: "equal",
          value: function (e) {
            var a = this,
              o = e || {},
              i = o.unit,
              p = !0;
            return (
              typeof i == "boolean"
                ? (p = i)
                : Array.from(this.unitlessCssVar).some(function (z) {
                    return a.result.includes(z);
                  }) && (p = !1),
              (this.result = this.result.replace(Ue, p ? "px" : "")),
              typeof this.lowPriority < "u" ? "calc(".concat(this.result, ")") : this.result
            );
          },
        },
      ]),
      r
    );
  })(xe),
  Fe = (function (t) {
    Se(r, t);
    var s = he(r);
    function r(n) {
      var e;
      return (
        ae(this, r),
        (e = s.call(this)),
        F(Z(e), "result", 0),
        n instanceof r ? (e.result = n.result) : typeof n == "number" && (e.result = n),
        e
      );
    }
    return (
      se(r, [
        {
          key: "add",
          value: function (e) {
            return (e instanceof r ? (this.result += e.result) : typeof e == "number" && (this.result += e), this);
          },
        },
        {
          key: "sub",
          value: function (e) {
            return (e instanceof r ? (this.result -= e.result) : typeof e == "number" && (this.result -= e), this);
          },
        },
        {
          key: "mul",
          value: function (e) {
            return (e instanceof r ? (this.result *= e.result) : typeof e == "number" && (this.result *= e), this);
          },
        },
        {
          key: "div",
          value: function (e) {
            return (e instanceof r ? (this.result /= e.result) : typeof e == "number" && (this.result /= e), this);
          },
        },
        {
          key: "equal",
          value: function () {
            return this.result;
          },
        },
      ]),
      r
    );
  })(xe),
  He = function (s, r) {
    var n = s === "css" ? Le : Fe;
    return function (e) {
      return new n(e, r);
    };
  },
  de = function (s, r) {
    return "".concat(
      [r, s.replace(/([A-Z]+)([A-Z][a-z]+)/g, "$1-$2").replace(/([a-z])([A-Z])/g, "$1-$2")].filter(Boolean).join("-"),
    );
  };
function me(t, s, r, n) {
  var e = T({}, s[t]);
  if (n != null && n.deprecatedTokens) {
    var a = n.deprecatedTokens;
    a.forEach(function (i) {
      var p = W(i, 2),
        z = p[0],
        w = p[1];
      if ((e != null && e[z]) || (e != null && e[w])) {
        var j;
        ((j = e[w]) !== null && j !== void 0) || (e[w] = e?.[z]);
      }
    });
  }
  var o = T(T({}, r), e);
  return (
    Object.keys(o).forEach(function (i) {
      o[i] === s[i] && delete o[i];
    }),
    o
  );
}
var Pe = typeof CSSINJS_STATISTIC < "u",
  ne = !0;
function ie() {
  for (var t = arguments.length, s = new Array(t), r = 0; r < t; r++) s[r] = arguments[r];
  if (!Pe) return Object.assign.apply(Object, [{}].concat(s));
  ne = !1;
  var n = {};
  return (
    s.forEach(function (e) {
      if (oe(e) === "object") {
        var a = Object.keys(e);
        a.forEach(function (o) {
          Object.defineProperty(n, o, {
            configurable: !0,
            enumerable: !0,
            get: function () {
              return e[o];
            },
          });
        });
      }
    }),
    (ne = !0),
    n
  );
}
var ve = {};
function qe() {}
var De = function (s) {
  var r,
    n = s,
    e = qe;
  return (
    Pe &&
      typeof Proxy < "u" &&
      ((r = new Set()),
      (n = new Proxy(s, {
        get: function (o, i) {
          if (ne) {
            var p;
            (p = r) === null || p === void 0 || p.add(i);
          }
          return o[i];
        },
      })),
      (e = function (o, i) {
        var p;
        ve[o] = {
          global: Array.from(r),
          component: T(T({}, (p = ve[o]) === null || p === void 0 ? void 0 : p.component), i),
        };
      })),
    { token: n, keys: r, flush: e }
  );
};
function ye(t, s, r) {
  if (typeof r == "function") {
    var n;
    return r(ie(s, (n = s[t]) !== null && n !== void 0 ? n : {}));
  }
  return r ?? {};
}
function Ze(t) {
  return t === "js"
    ? { max: Math.max, min: Math.min }
    : {
        max: function () {
          for (var r = arguments.length, n = new Array(r), e = 0; e < r; e++) n[e] = arguments[e];
          return "max(".concat(
            n
              .map(function (a) {
                return fe(a);
              })
              .join(","),
            ")",
          );
        },
        min: function () {
          for (var r = arguments.length, n = new Array(r), e = 0; e < r; e++) n[e] = arguments[e];
          return "min(".concat(
            n
              .map(function (a) {
                return fe(a);
              })
              .join(","),
            ")",
          );
        },
      };
}
var We = function () {
  return {};
};
function Xe(t) {
  var s = t.useCSP,
    r = s === void 0 ? We : s,
    n = t.useToken,
    e = t.usePrefix,
    a = t.getResetStyles,
    o = t.getCommonStyle,
    i = t.getCompUnitless;
  function p(l, O, y, f) {
    var u = Array.isArray(l) ? l[0] : l;
    function b(m) {
      return "".concat(String(u)).concat(m.slice(0, 1).toUpperCase()).concat(m.slice(1));
    }
    var P = f?.unitless || {},
      C = typeof i == "function" ? i(l) : {},
      S = T(T({}, C), {}, F({}, b("zIndexPopup"), !0));
    Object.keys(P).forEach(function (m) {
      S[b(m)] = P[m];
    });
    var d = T(T({}, f), {}, { unitless: S, prefixToken: b }),
      _ = w(l, O, y, d),
      h = z(u, y, d);
    return function (m) {
      var x = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : m,
        I = _(m, x),
        A = W(I, 2),
        g = A[1],
        N = h(x),
        k = W(N, 2),
        v = k[0],
        R = k[1];
      return [v, g, R];
    };
  }
  function z(l, O, y) {
    var f = y.unitless,
      u = y.injectStyle,
      b = u === void 0 ? !0 : u,
      P = y.prefixToken,
      C = y.ignore,
      S = function (h) {
        var m = h.rootCls,
          x = h.cssVar,
          I = x === void 0 ? {} : x,
          A = n(),
          g = A.realToken;
        return (
          ze({ path: [l], prefix: I.prefix, key: I.key, unitless: f, ignore: C, token: g, scope: m }, function () {
            var N = ye(l, g, O),
              k = me(l, g, N, { deprecatedTokens: y?.deprecatedTokens });
            return (
              Object.keys(N).forEach(function (v) {
                ((k[P(v)] = k[v]), delete k[v]);
              }),
              k
            );
          }),
          null
        );
      },
      d = function (h) {
        var m = n(),
          x = m.cssVar;
        return [
          function (I) {
            return b && x
              ? G.createElement(G.Fragment, null, G.createElement(S, { rootCls: h, cssVar: x, component: l }), I)
              : I;
          },
          x?.key,
        ];
      };
    return d;
  }
  function w(l, O, y) {
    var f = arguments.length > 3 && arguments[3] !== void 0 ? arguments[3] : {},
      u = Array.isArray(l) ? l : [l, l],
      b = W(u, 1),
      P = b[0],
      C = u.join("-"),
      S = t.layer || { name: "antd" };
    return function (d) {
      var _ = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : d,
        h = n(),
        m = h.theme,
        x = h.realToken,
        I = h.hashId,
        A = h.token,
        g = h.cssVar,
        N = e(),
        k = N.rootPrefixCls,
        v = N.iconPrefixCls,
        R = r(),
        M = g ? "css" : "js",
        K = Ve(
          function () {
            var $ = new Set();
            return (
              g &&
                Object.keys(f.unitless || {}).forEach(function (V) {
                  ($.add(ee(V, g.prefix)), $.add(ee(V, de(P, g.prefix))));
                }),
              He(M, $)
            );
          },
          [M, P, g?.prefix],
        ),
        H = Ze(M),
        q = H.max,
        U = H.min,
        D = {
          theme: m,
          token: A,
          hashId: I,
          nonce: function () {
            return R.nonce;
          },
          clientOnly: f.clientOnly,
          layer: S,
          order: f.order || -999,
        };
      typeof a == "function" &&
        pe(T(T({}, D), {}, { clientOnly: !1, path: ["Shared", k] }), function () {
          return a(A, { prefix: { rootPrefixCls: k, iconPrefixCls: v }, csp: R });
        });
      var Q = pe(T(T({}, D), {}, { path: [C, d, v] }), function () {
        if (f.injectStyle === !1) return [];
        var $ = De(A),
          V = $.token,
          L = $.flush,
          E = ye(P, x, y),
          Y = ".".concat(d),
          le = me(P, x, E, { deprecatedTokens: f.deprecatedTokens });
        g &&
          E &&
          oe(E) === "object" &&
          Object.keys(E).forEach(function (ue) {
            E[ue] = "var(".concat(ee(ue, de(P, g.prefix)), ")");
          });
        var ce = ie(
            V,
            { componentCls: Y, prefixCls: d, iconCls: ".".concat(v), antCls: ".".concat(k), calc: K, max: q, min: U },
            g ? E : le,
          ),
          Te = O(ce, { hashId: I, prefixCls: d, rootPrefixCls: k, iconPrefixCls: v });
        L(P, le);
        var $e = typeof o == "function" ? o(ce, d, _, f.resetFont) : null;
        return [f.resetStyle === !1 ? null : $e, Te];
      });
      return [Q, I];
    };
  }
  function j(l, O, y) {
    var f = arguments.length > 3 && arguments[3] !== void 0 ? arguments[3] : {},
      u = w(l, O, y, T({ resetStyle: !1, order: -998 }, f)),
      b = function (C) {
        var S = C.prefixCls,
          d = C.rootCls,
          _ = d === void 0 ? S : d;
        return (u(S, _), null);
      };
    return b;
  }
  return { genStyleHooks: p, genSubStyleComponent: j, genComponentStyleHook: w };
}
const {
    genStyleHooks: Be,
    genComponentStyleHook: lt,
    genSubStyleComponent: ct,
  } = Xe({
    usePrefix: () => {
      const { getPrefixCls: t, iconPrefixCls: s } = c.useContext(re);
      return { rootPrefixCls: t(), iconPrefixCls: s };
    },
    useToken: () => {
      const [t, s, r, n, e] = Ge();
      return { theme: t, realToken: s, hashId: r, token: n, cssVar: e };
    },
    useCSP: () => {
      const { csp: t } = c.useContext(re);
      return t ?? {};
    },
    getResetStyles: (t, s) => {
      var r;
      const n = Ee(t);
      return [n, { "&": n }, _e((r = s?.prefix.iconPrefixCls) !== null && r !== void 0 ? r : Ae)];
    },
    getCommonStyle: je,
    getCompUnitless: () => Ne,
  }),
  Je = (t) => {
    const s = G.useContext(Re);
    return G.useMemo(() => (t ? (typeof t == "string" ? (t ?? s) : typeof t == "function" ? t(s) : s) : s), [t, s]);
  },
  Ke = (t) => {
    const { componentCls: s } = t;
    return { [s]: { "&-block": { display: "flex", width: "100%" }, "&-vertical": { flexDirection: "column" } } };
  },
  Qe = (t) => {
    const { componentCls: s, antCls: r } = t;
    return {
      [s]: {
        display: "inline-flex",
        "&-rtl": { direction: "rtl" },
        "&-vertical": { flexDirection: "column" },
        "&-align": {
          flexDirection: "column",
          "&-center": { alignItems: "center" },
          "&-start": { alignItems: "flex-start" },
          "&-end": { alignItems: "flex-end" },
          "&-baseline": { alignItems: "baseline" },
        },
        [`${s}-item:empty`]: { display: "none" },
        [`${s}-item > ${r}-badge-not-a-wrapper:only-child`]: { display: "block" },
      },
    };
  },
  Ye = (t) => {
    const { componentCls: s } = t;
    return {
      [s]: {
        "&-gap-row-small": { rowGap: t.spaceGapSmallSize },
        "&-gap-row-middle": { rowGap: t.spaceGapMiddleSize },
        "&-gap-row-large": { rowGap: t.spaceGapLargeSize },
        "&-gap-col-small": { columnGap: t.spaceGapSmallSize },
        "&-gap-col-middle": { columnGap: t.spaceGapMiddleSize },
        "&-gap-col-large": { columnGap: t.spaceGapLargeSize },
      },
    };
  },
  ke = Be(
    "Space",
    (t) => {
      const s = ie(t, {
        spaceGapSmallSize: t.paddingXS,
        spaceGapMiddleSize: t.padding,
        spaceGapLargeSize: t.paddingLG,
      });
      return [Qe(s), Ye(s), Ke(s)];
    },
    () => ({}),
    { resetStyle: !1 },
  );
var we = function (t, s) {
  var r = {};
  for (var n in t) Object.prototype.hasOwnProperty.call(t, n) && s.indexOf(n) < 0 && (r[n] = t[n]);
  if (t != null && typeof Object.getOwnPropertySymbols == "function")
    for (var e = 0, n = Object.getOwnPropertySymbols(t); e < n.length; e++)
      s.indexOf(n[e]) < 0 && Object.prototype.propertyIsEnumerable.call(t, n[e]) && (r[n[e]] = t[n[e]]);
  return r;
};
const J = c.createContext(null),
  ut = (t, s) => {
    const r = c.useContext(J),
      n = c.useMemo(() => {
        if (!r) return "";
        const { compactDirection: e, isFirstItem: a, isLastItem: o } = r,
          i = e === "vertical" ? "-vertical-" : "-";
        return X(`${t}-compact${i}item`, {
          [`${t}-compact${i}first-item`]: a,
          [`${t}-compact${i}last-item`]: o,
          [`${t}-compact${i}item-rtl`]: s === "rtl",
        });
      }, [t, s, r]);
    return { compactSize: r?.compactSize, compactDirection: r?.compactDirection, compactItemClassnames: n };
  },
  ft = (t) => {
    const { children: s } = t;
    return c.createElement(J.Provider, { value: null }, s);
  },
  et = (t) => {
    const { children: s } = t,
      r = we(t, ["children"]);
    return c.createElement(J.Provider, { value: c.useMemo(() => r, [r]) }, s);
  },
  tt = (t) => {
    const { getPrefixCls: s, direction: r } = c.useContext(re),
      { size: n, direction: e, block: a, prefixCls: o, className: i, rootClassName: p, children: z } = t,
      w = we(t, ["size", "direction", "block", "prefixCls", "className", "rootClassName", "children"]),
      j = Je((C) => n ?? C),
      l = s("space-compact", o),
      [O, y] = ke(l),
      f = X(l, y, { [`${l}-rtl`]: r === "rtl", [`${l}-block`]: a, [`${l}-vertical`]: e === "vertical" }, i, p),
      u = c.useContext(J),
      b = B(z),
      P = c.useMemo(
        () =>
          b.map((C, S) => {
            const d = C?.key || `${l}-item-${S}`;
            return c.createElement(
              et,
              {
                key: d,
                compactSize: j,
                compactDirection: e,
                isFirstItem: S === 0 && (!u || u?.isFirstItem),
                isLastItem: S === b.length - 1 && (!u || u?.isLastItem),
              },
              C,
            );
          }),
        [n, b, u],
      );
    return b.length === 0 ? null : O(c.createElement("div", Object.assign({ className: f }, w), P));
  };
function ge(t) {
  return ["small", "middle", "large"].includes(t);
}
function Ce(t) {
  return t ? typeof t == "number" && !Number.isNaN(t) : !1;
}
const Ie = G.createContext({ latestIndex: 0 }),
  rt = Ie.Provider,
  nt = ({ className: t, index: s, children: r, split: n, style: e }) => {
    const { latestIndex: a } = c.useContext(Ie);
    return r == null
      ? null
      : c.createElement(
          c.Fragment,
          null,
          c.createElement("div", { className: t, style: e }, r),
          s < a && n && c.createElement("span", { className: `${t}-split` }, n),
        );
  };
var st = function (t, s) {
  var r = {};
  for (var n in t) Object.prototype.hasOwnProperty.call(t, n) && s.indexOf(n) < 0 && (r[n] = t[n]);
  if (t != null && typeof Object.getOwnPropertySymbols == "function")
    for (var e = 0, n = Object.getOwnPropertySymbols(t); e < n.length; e++)
      s.indexOf(n[e]) < 0 && Object.prototype.propertyIsEnumerable.call(t, n[e]) && (r[n[e]] = t[n[e]]);
  return r;
};
const at = c.forwardRef((t, s) => {
    var r;
    const { getPrefixCls: n, direction: e, size: a, className: o, style: i, classNames: p, styles: z } = Me("space"),
      {
        size: w = a ?? "small",
        align: j,
        className: l,
        rootClassName: O,
        children: y,
        direction: f = "horizontal",
        prefixCls: u,
        split: b,
        style: P,
        wrap: C = !1,
        classNames: S,
        styles: d,
      } = t,
      _ = st(t, [
        "size",
        "align",
        "className",
        "rootClassName",
        "children",
        "direction",
        "prefixCls",
        "split",
        "style",
        "wrap",
        "classNames",
        "styles",
      ]),
      [h, m] = Array.isArray(w) ? w : [w, w],
      x = ge(m),
      I = ge(h),
      A = Ce(m),
      g = Ce(h),
      N = B(y, { keepEmpty: !0 }),
      k = j === void 0 && f === "horizontal" ? "center" : j,
      v = n("space", u),
      [R, M, K] = ke(v),
      H = X(
        v,
        o,
        M,
        `${v}-${f}`,
        { [`${v}-rtl`]: e === "rtl", [`${v}-align-${k}`]: k, [`${v}-gap-row-${m}`]: x, [`${v}-gap-col-${h}`]: I },
        l,
        O,
        K,
      ),
      q = X(`${v}-item`, (r = S?.item) !== null && r !== void 0 ? r : p.item);
    let U = 0;
    const D = N.map((V, L) => {
        var E;
        V != null && (U = L);
        const Y = V?.key || `${q}-${L}`;
        return c.createElement(
          nt,
          { className: q, key: Y, index: L, split: b, style: (E = d?.item) !== null && E !== void 0 ? E : z.item },
          V,
        );
      }),
      Q = c.useMemo(() => ({ latestIndex: U }), [U]);
    if (N.length === 0) return null;
    const $ = {};
    return (
      C && ($.flexWrap = "wrap"),
      !I && g && ($.columnGap = h),
      !x && A && ($.rowGap = m),
      R(
        c.createElement(
          "div",
          Object.assign({ ref: s, className: H, style: Object.assign(Object.assign(Object.assign({}, $), i), P) }, _),
          c.createElement(rt, { value: Q }, D),
        ),
      )
    );
  }),
  ot = at;
ot.Compact = tt;
export { ft as N, ot as S, ut as a, ct as b, lt as c, Be as g, ge as i, ie as m, B as t, Je as u };
