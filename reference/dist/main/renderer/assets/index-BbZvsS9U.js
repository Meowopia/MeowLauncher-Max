import {
  m as d,
  by as no,
  b5 as rt,
  R as E,
  t as B,
  bz as ro,
  y as ot,
  b3 as st,
  f as V,
  x as Xt,
  aZ as ne,
  b8 as Jt,
  s as or,
  bj as oo,
  bf as ao,
  a as Yt,
  a_ as Qt,
  d as je,
  b as Re,
  k as Ze,
  _ as j,
  F as ar,
  j as J,
  bA as $t,
  u as q,
  bB as io,
  b6 as ir,
  ba as so,
  n as sr,
  D as lo,
  be as lr,
  q as co,
  bC as uo,
  c as pe,
  o as we,
  bD as yn,
  w as Se,
  i as fo,
  bE as cr,
  h as mo,
  e as x,
  a$ as A,
  bF as qe,
  bl as Oe,
  bG as $e,
  v as Cn,
  bb as go,
  bH as vo,
  bI as ur,
  r as ho,
  b0 as po,
  ac as en,
  b9 as bo,
  z as U,
} from "./tailwind-DQtP6n5j.js";
/* empty css              */ import {
  j as dr,
  m as yo,
  R as Co,
  s as fr,
  c as te,
  o as lt,
  p as tn,
  r as xo,
  K as xn,
  P as $o,
  _ as Ke,
  b as be,
  d as nn,
  a as mr,
  k as So,
  z as wo,
  l as at,
  C as Fo,
  e as Eo,
  f as Oo,
  h as Po,
  g as Io,
  u as jo,
  B as $n,
} from "./index-CzrgshKH.js";
import { as as Ro, e as To } from "./mitt-Jadc1If9.js";
import "./configs-4OMm7zpv.js";
import { c as No, m as Te, g as Xe, b as gr, a as Bo, u as Mo, t as Vo, N as Ho, S as Lo } from "./index-WCnLFWUe.js";
const ct = (e, t) => {
    const n = d.useContext(no),
      o = d.useMemo(() => {
        var a;
        const i = t || rt[e],
          s = (a = n?.[e]) !== null && a !== void 0 ? a : {};
        return Object.assign(Object.assign({}, typeof i == "function" ? i() : i), s || {});
      }, [e, t, n]),
      r = d.useMemo(() => {
        const a = n?.locale;
        return n?.exist && !a ? rt.locale : a;
      }, [n]);
    return [o, r];
  },
  rn = [
    "blue",
    "purple",
    "cyan",
    "green",
    "magenta",
    "pink",
    "red",
    "orange",
    "yellow",
    "volcano",
    "geekblue",
    "lime",
    "gold",
  ];
function Ao(e) {
  return e && E.isValidElement(e) && e.type === E.Fragment;
}
const zo = (e, t, n) => (E.isValidElement(e) ? E.cloneElement(e, typeof n == "function" ? n(e.props || {}) : n) : t);
function vr(e, t) {
  return zo(e, e, t);
}
function Do() {
  const [e, t] = d.useState([]),
    n = d.useCallback(
      (o) => (
        t((r) => [].concat(B(r), [o])),
        () => {
          t((r) => r.filter((a) => a !== o));
        }
      ),
      [],
    );
  return [e, n];
}
const _o = (e) => {
    const { componentCls: t, colorPrimary: n } = e;
    return {
      [t]: {
        position: "absolute",
        background: "transparent",
        pointerEvents: "none",
        boxSizing: "border-box",
        color: `var(--wave-color, ${n})`,
        boxShadow: "0 0 0 0 currentcolor",
        opacity: 0.2,
        "&.wave-motion-appear": {
          transition: [`box-shadow 0.4s ${e.motionEaseOutCirc}`, `opacity 2s ${e.motionEaseOutCirc}`].join(","),
          "&-active": { boxShadow: "0 0 0 6px currentcolor", opacity: 0 },
          "&.wave-quick": {
            transition: [
              `box-shadow ${e.motionDurationSlow} ${e.motionEaseInOut}`,
              `opacity ${e.motionDurationSlow} ${e.motionEaseInOut}`,
            ].join(","),
          },
        },
      },
    };
  },
  Wo = No("Wave", _o),
  hr = `${ro}-wave-target`;
function qo(e) {
  return (
    e &&
    e !== "#fff" &&
    e !== "#ffffff" &&
    e !== "rgb(255, 255, 255)" &&
    e !== "rgba(255, 255, 255, 1)" &&
    !/rgba\((?:\d*, ){3}0\)/.test(e) &&
    e !== "transparent" &&
    e !== "canvastext"
  );
}
function Go(e) {
  var t;
  const { borderTopColor: n, borderColor: o, backgroundColor: r } = getComputedStyle(e);
  return (t = [n, o, r].find(qo)) !== null && t !== void 0 ? t : null;
}
function St(e) {
  return Number.isNaN(e) ? 0 : e;
}
const Uo = (e) => {
    const { className: t, target: n, component: o, registerUnmount: r } = e,
      a = d.useRef(null),
      i = d.useRef(null);
    d.useEffect(() => {
      i.current = r();
    }, []);
    const [s, l] = d.useState(null),
      [u, c] = d.useState([]),
      [f, g] = d.useState(0),
      [b, h] = d.useState(0),
      [p, m] = d.useState(0),
      [y, v] = d.useState(0),
      [C, w] = d.useState(!1),
      $ = { left: f, top: b, width: p, height: y, borderRadius: u.map((I) => `${I}px`).join(" ") };
    s && ($["--wave-color"] = s);
    function S() {
      const I = getComputedStyle(n);
      l(Go(n));
      const F = I.position === "static",
        { borderLeftWidth: P, borderTopWidth: T } = I;
      (g(F ? n.offsetLeft : St(-parseFloat(P))),
        h(F ? n.offsetTop : St(-parseFloat(T))),
        m(n.offsetWidth),
        v(n.offsetHeight));
      const {
        borderTopLeftRadius: R,
        borderTopRightRadius: N,
        borderBottomLeftRadius: M,
        borderBottomRightRadius: z,
      } = I;
      c([R, N, z, M].map((H) => St(parseFloat(H))));
    }
    if (
      (d.useEffect(() => {
        if (n) {
          const I = ot(() => {
            (S(), w(!0));
          });
          let F;
          return (
            typeof ResizeObserver < "u" && ((F = new ResizeObserver(S)), F.observe(n)),
            () => {
              (ot.cancel(I), F?.disconnect());
            }
          );
        }
      }, []),
      !C)
    )
      return null;
    const O = (o === "Checkbox" || o === "Radio") && n?.classList.contains(hr);
    return d.createElement(
      st,
      {
        visible: !0,
        motionAppear: !0,
        motionName: "wave-motion",
        motionDeadline: 5e3,
        onAppearEnd: (I, F) => {
          var P, T;
          if (F.deadline || F.propertyName === "opacity") {
            const R = (P = a.current) === null || P === void 0 ? void 0 : P.parentElement;
            (T = i.current) === null ||
              T === void 0 ||
              T.call(i).then(() => {
                R?.remove();
              });
          }
          return !1;
        },
      },
      ({ className: I }, F) =>
        d.createElement("div", { ref: Xt(a, F), className: V(t, I, { "wave-quick": O }), style: $ }),
    );
  },
  ko = (e, t) => {
    var n;
    const { component: o } = t;
    if (o === "Checkbox" && !(!((n = e.querySelector("input")) === null || n === void 0) && n.checked)) return;
    const r = document.createElement("div");
    ((r.style.position = "absolute"), (r.style.left = "0px"), (r.style.top = "0px"), e?.insertBefore(r, e?.firstChild));
    const a = dr();
    let i = null;
    function s() {
      return i;
    }
    i = a(d.createElement(Uo, Object.assign({}, t, { target: e, registerUnmount: s })), r);
  },
  Zo = (e, t, n) => {
    const { wave: o } = d.useContext(ne),
      [, r, a] = Jt(),
      i = or((u) => {
        const c = e.current;
        if (o?.disabled || !c) return;
        const f = c.querySelector(`.${hr}`) || c,
          { showEffect: g } = o || {};
        (g || ko)(f, { className: t, token: r, component: n, event: u, hashId: a });
      }),
      s = d.useRef(null);
    return (u) => {
      (ot.cancel(s.current),
        (s.current = ot(() => {
          i(u);
        })));
    };
  },
  Ko = (e) => {
    const { children: t, disabled: n, component: o } = e,
      { getPrefixCls: r } = d.useContext(ne),
      a = d.useRef(null),
      i = r("wave"),
      [, s] = Wo(i),
      l = Zo(a, V(i, s), o);
    if (
      (E.useEffect(() => {
        const c = a.current;
        if (!c || c.nodeType !== window.Node.ELEMENT_NODE || n) return;
        const f = (g) => {
          !yo(g.target) ||
            !c.getAttribute ||
            c.getAttribute("disabled") ||
            c.disabled ||
            (c.className.includes("disabled") && !c.className.includes("disabled:")) ||
            c.getAttribute("aria-disabled") === "true" ||
            c.className.includes("-leave") ||
            l(g);
        };
        return (
          c.addEventListener("click", f, !0),
          () => {
            c.removeEventListener("click", f, !0);
          }
        );
      }, [n]),
      !E.isValidElement(t))
    )
      return t ?? null;
    const u = oo(t) ? Xt(ao(t), a) : a;
    return vr(t, { ref: u });
  };
var Xo = function (e, t) {
  var n = {};
  for (var o in e) Object.prototype.hasOwnProperty.call(e, o) && t.indexOf(o) < 0 && (n[o] = e[o]);
  if (e != null && typeof Object.getOwnPropertySymbols == "function")
    for (var r = 0, o = Object.getOwnPropertySymbols(e); r < o.length; r++)
      t.indexOf(o[r]) < 0 && Object.prototype.propertyIsEnumerable.call(e, o[r]) && (n[o[r]] = e[o[r]]);
  return n;
};
const pr = d.createContext(void 0),
  Jo = (e) => {
    const { getPrefixCls: t, direction: n } = d.useContext(ne),
      { prefixCls: o, size: r, className: a } = e,
      i = Xo(e, ["prefixCls", "size", "className"]),
      s = t("btn-group", o),
      [, , l] = Jt(),
      u = d.useMemo(() => {
        switch (r) {
          case "large":
            return "lg";
          case "small":
            return "sm";
          default:
            return "";
        }
      }, [r]),
      c = V(s, { [`${s}-${u}`]: u, [`${s}-rtl`]: n === "rtl" }, a, l);
    return d.createElement(pr.Provider, { value: r }, d.createElement("div", Object.assign({}, i, { className: c })));
  },
  Sn = /^[\u4E00-\u9FA5]{2}$/,
  Vt = Sn.test.bind(Sn);
function br(e) {
  return e === "danger" ? { danger: !0 } : { type: e };
}
function wn(e) {
  return typeof e == "string";
}
function wt(e) {
  return e === "text" || e === "link";
}
function Yo(e, t) {
  if (e == null) return;
  const n = t ? " " : "";
  return typeof e != "string" && typeof e != "number" && wn(e.type) && Vt(e.props.children)
    ? vr(e, { children: e.props.children.split("").join(n) })
    : wn(e)
      ? Vt(e)
        ? E.createElement("span", null, e.split("").join(n))
        : E.createElement("span", null, e)
      : Ao(e)
        ? E.createElement("span", null, e)
        : e;
}
function Qo(e, t) {
  let n = !1;
  const o = [];
  return (
    E.Children.forEach(e, (r) => {
      const a = typeof r,
        i = a === "string" || a === "number";
      if (n && i) {
        const s = o.length - 1,
          l = o[s];
        o[s] = `${l}${r}`;
      } else o.push(r);
      n = i;
    }),
    E.Children.map(o, (r) => Yo(r, t))
  );
}
["default", "primary", "danger"].concat(B(rn));
const Ht = d.forwardRef((e, t) => {
    const { className: n, style: o, children: r, prefixCls: a } = e,
      i = V(`${a}-icon`, n);
    return E.createElement("span", { ref: t, className: i, style: o }, r);
  }),
  Fn = d.forwardRef((e, t) => {
    const { prefixCls: n, className: o, style: r, iconClassName: a } = e,
      i = V(`${n}-loading-icon`, o);
    return E.createElement(Ht, { prefixCls: n, className: i, style: r, ref: t }, E.createElement(Co, { className: a }));
  }),
  Ft = () => ({ width: 0, opacity: 0, transform: "scale(0)" }),
  Et = (e) => ({ width: e.scrollWidth, opacity: 1, transform: "scale(1)" }),
  ea = (e) => {
    const { prefixCls: t, loading: n, existIcon: o, className: r, style: a, mount: i } = e,
      s = !!n;
    return o
      ? E.createElement(Fn, { prefixCls: t, className: r, style: a })
      : E.createElement(
          st,
          {
            visible: s,
            motionName: `${t}-loading-icon-motion`,
            motionAppear: !i,
            motionEnter: !i,
            motionLeave: !i,
            removeOnLeave: !0,
            onAppearStart: Ft,
            onAppearActive: Et,
            onEnterStart: Ft,
            onEnterActive: Et,
            onLeaveStart: Et,
            onLeaveActive: Ft,
          },
          ({ className: l, style: u }, c) => {
            const f = Object.assign(Object.assign({}, a), u);
            return E.createElement(Fn, { prefixCls: t, className: V(r, l), style: f, ref: c });
          },
        );
  },
  En = (e, t) => ({
    [`> span, > ${e}`]: {
      "&:not(:last-child)": { [`&, & > ${e}`]: { "&:not(:disabled)": { borderInlineEndColor: t } } },
      "&:not(:first-child)": { [`&, & > ${e}`]: { "&:not(:disabled)": { borderInlineStartColor: t } } },
    },
  }),
  ta = (e) => {
    const { componentCls: t, fontSize: n, lineWidth: o, groupBorderColor: r, colorErrorHover: a } = e;
    return {
      [`${t}-group`]: [
        {
          position: "relative",
          display: "inline-flex",
          [`> span, > ${t}`]: {
            "&:not(:last-child)": { [`&, & > ${t}`]: { borderStartEndRadius: 0, borderEndEndRadius: 0 } },
            "&:not(:first-child)": {
              marginInlineStart: e.calc(o).mul(-1).equal(),
              [`&, & > ${t}`]: { borderStartStartRadius: 0, borderEndStartRadius: 0 },
            },
          },
          [t]: {
            position: "relative",
            zIndex: 1,
            "&:hover, &:focus, &:active": { zIndex: 2 },
            "&[disabled]": { zIndex: 0 },
          },
          [`${t}-icon-only`]: { fontSize: n },
        },
        En(`${t}-primary`, r),
        En(`${t}-danger`, a),
      ],
    };
  };
var na = ["b"],
  ra = ["v"],
  Ot = function (t) {
    return Math.round(Number(t || 0));
  },
  oa = function (t) {
    if (t instanceof ar) return t;
    if (t && J(t) === "object" && "h" in t && "b" in t) {
      var n = t,
        o = n.b,
        r = Ze(n, na);
      return j(j({}, r), {}, { v: o });
    }
    return typeof t == "string" && /hsb/.test(t) ? t.replace(/hsb/, "hsv") : t;
  },
  ke = (function (e) {
    Yt(n, e);
    var t = Qt(n);
    function n(o) {
      return (je(this, n), t.call(this, oa(o)));
    }
    return (
      Re(n, [
        {
          key: "toHsbString",
          value: function () {
            var r = this.toHsb(),
              a = Ot(r.s * 100),
              i = Ot(r.b * 100),
              s = Ot(r.h),
              l = r.a,
              u = "hsb(".concat(s, ", ").concat(a, "%, ").concat(i, "%)"),
              c = "hsba("
                .concat(s, ", ")
                .concat(a, "%, ")
                .concat(i, "%, ")
                .concat(l.toFixed(l === 0 ? 0 : 2), ")");
            return l === 1 ? u : c;
          },
        },
        {
          key: "toHsb",
          value: function () {
            var r = this.toHsv(),
              a = r.v,
              i = Ze(r, ra);
            return j(j({}, i), {}, { b: a, a: this.a });
          },
        },
      ]),
      n
    );
  })(ar),
  aa = function (t) {
    return t instanceof ke ? t : new ke(t);
  };
aa("#1677ff");
const ia = (e, t) => e?.replace(/[^\w/]/g, "").slice(0, t ? 8 : 6) || "",
  sa = (e, t) => (e ? ia(e, t) : "");
let la = (function () {
  function e(t) {
    je(this, e);
    var n;
    if (((this.cleared = !1), t instanceof e)) {
      ((this.metaColor = t.metaColor.clone()),
        (this.colors =
          (n = t.colors) === null || n === void 0
            ? void 0
            : n.map((r) => ({ color: new e(r.color), percent: r.percent }))),
        (this.cleared = t.cleared));
      return;
    }
    const o = Array.isArray(t);
    (o && t.length
      ? ((this.colors = t.map(({ color: r, percent: a }) => ({ color: new e(r), percent: a }))),
        (this.metaColor = new ke(this.colors[0].color.metaColor)))
      : (this.metaColor = new ke(o ? "" : t)),
      (!t || (o && !this.colors)) && ((this.metaColor = this.metaColor.setA(0)), (this.cleared = !0)));
  }
  return Re(e, [
    {
      key: "toHsb",
      value: function () {
        return this.metaColor.toHsb();
      },
    },
    {
      key: "toHsbString",
      value: function () {
        return this.metaColor.toHsbString();
      },
    },
    {
      key: "toHex",
      value: function () {
        return sa(this.toHexString(), this.metaColor.a < 1);
      },
    },
    {
      key: "toHexString",
      value: function () {
        return this.metaColor.toHexString();
      },
    },
    {
      key: "toRgb",
      value: function () {
        return this.metaColor.toRgb();
      },
    },
    {
      key: "toRgbString",
      value: function () {
        return this.metaColor.toRgbString();
      },
    },
    {
      key: "isGradient",
      value: function () {
        return !!this.colors && !this.cleared;
      },
    },
    {
      key: "getColors",
      value: function () {
        return this.colors || [{ color: this, percent: 0 }];
      },
    },
    {
      key: "toCssString",
      value: function () {
        const { colors: n } = this;
        return n
          ? `linear-gradient(90deg, ${n.map((r) => `${r.color.toRgbString()} ${r.percent}%`).join(", ")})`
          : this.metaColor.toRgbString();
      },
    },
    {
      key: "equals",
      value: function (n) {
        return !n || this.isGradient() !== n.isGradient()
          ? !1
          : this.isGradient()
            ? this.colors.length === n.colors.length &&
              this.colors.every((o, r) => {
                const a = n.colors[r];
                return o.percent === a.percent && o.color.equals(a.color);
              })
            : this.toHexString() === n.toHexString();
      },
    },
  ]);
})();
const ca = new te("antFadeIn", { "0%": { opacity: 0 }, "100%": { opacity: 1 } }),
  ua = new te("antFadeOut", { "0%": { opacity: 1 }, "100%": { opacity: 0 } }),
  da = (e, t = !1) => {
    const { antCls: n } = e,
      o = `${n}-fade`,
      r = t ? "&" : "";
    return [
      fr(o, ca, ua, e.motionDurationMid, t),
      {
        [`
        ${r}${o}-enter,
        ${r}${o}-appear
      `]: { opacity: 0, animationTimingFunction: "linear" },
        [`${r}${o}-leave`]: { animationTimingFunction: "linear" },
      },
    ];
  },
  fa = new te("antZoomIn", {
    "0%": { transform: "scale(0.2)", opacity: 0 },
    "100%": { transform: "scale(1)", opacity: 1 },
  }),
  ma = new te("antZoomOut", { "0%": { transform: "scale(1)" }, "100%": { transform: "scale(0.2)", opacity: 0 } }),
  On = new te("antZoomBigIn", {
    "0%": { transform: "scale(0.8)", opacity: 0 },
    "100%": { transform: "scale(1)", opacity: 1 },
  }),
  Pn = new te("antZoomBigOut", { "0%": { transform: "scale(1)" }, "100%": { transform: "scale(0.8)", opacity: 0 } }),
  ga = new te("antZoomUpIn", {
    "0%": { transform: "scale(0.8)", transformOrigin: "50% 0%", opacity: 0 },
    "100%": { transform: "scale(1)", transformOrigin: "50% 0%" },
  }),
  va = new te("antZoomUpOut", {
    "0%": { transform: "scale(1)", transformOrigin: "50% 0%" },
    "100%": { transform: "scale(0.8)", transformOrigin: "50% 0%", opacity: 0 },
  }),
  ha = new te("antZoomLeftIn", {
    "0%": { transform: "scale(0.8)", transformOrigin: "0% 50%", opacity: 0 },
    "100%": { transform: "scale(1)", transformOrigin: "0% 50%" },
  }),
  pa = new te("antZoomLeftOut", {
    "0%": { transform: "scale(1)", transformOrigin: "0% 50%" },
    "100%": { transform: "scale(0.8)", transformOrigin: "0% 50%", opacity: 0 },
  }),
  ba = new te("antZoomRightIn", {
    "0%": { transform: "scale(0.8)", transformOrigin: "100% 50%", opacity: 0 },
    "100%": { transform: "scale(1)", transformOrigin: "100% 50%" },
  }),
  ya = new te("antZoomRightOut", {
    "0%": { transform: "scale(1)", transformOrigin: "100% 50%" },
    "100%": { transform: "scale(0.8)", transformOrigin: "100% 50%", opacity: 0 },
  }),
  Ca = new te("antZoomDownIn", {
    "0%": { transform: "scale(0.8)", transformOrigin: "50% 100%", opacity: 0 },
    "100%": { transform: "scale(1)", transformOrigin: "50% 100%" },
  }),
  xa = new te("antZoomDownOut", {
    "0%": { transform: "scale(1)", transformOrigin: "50% 100%" },
    "100%": { transform: "scale(0.8)", transformOrigin: "50% 100%", opacity: 0 },
  }),
  $a = {
    zoom: { inKeyframes: fa, outKeyframes: ma },
    "zoom-big": { inKeyframes: On, outKeyframes: Pn },
    "zoom-big-fast": { inKeyframes: On, outKeyframes: Pn },
    "zoom-left": { inKeyframes: ha, outKeyframes: pa },
    "zoom-right": { inKeyframes: ba, outKeyframes: ya },
    "zoom-up": { inKeyframes: ga, outKeyframes: va },
    "zoom-down": { inKeyframes: Ca, outKeyframes: xa },
  },
  Sa = (e, t) => {
    const { antCls: n } = e,
      o = `${n}-${t}`,
      { inKeyframes: r, outKeyframes: a } = $a[t];
    return [
      fr(o, r, a, t === "zoom-big-fast" ? e.motionDurationFast : e.motionDurationMid),
      {
        [`
        ${o}-enter,
        ${o}-appear
      `]: {
          transform: "scale(0)",
          opacity: 0,
          animationTimingFunction: e.motionEaseOutCirc,
          "&-prepare": { transform: "none" },
        },
        [`${o}-leave`]: { animationTimingFunction: e.motionEaseInOutCirc },
      },
    ];
  },
  wa = (e, t) => {
    const { r: n, g: o, b: r, a } = e.toRgb(),
      i = new ke(e.toRgbString()).onBackground(t).toHsv();
    return a <= 0.5 ? i.v > 0.5 : n * 0.299 + o * 0.587 + r * 0.114 > 192;
  },
  yr = (e) => {
    const { paddingInline: t, onlyIconSize: n } = e;
    return Te(e, { buttonPaddingHorizontal: t, buttonPaddingVertical: 0, buttonIconOnlyFontSize: n });
  },
  Cr = (e) => {
    var t, n, o, r, a, i;
    const s = (t = e.contentFontSize) !== null && t !== void 0 ? t : e.fontSize,
      l = (n = e.contentFontSizeSM) !== null && n !== void 0 ? n : e.fontSize,
      u = (o = e.contentFontSizeLG) !== null && o !== void 0 ? o : e.fontSizeLG,
      c = (r = e.contentLineHeight) !== null && r !== void 0 ? r : $t(s),
      f = (a = e.contentLineHeightSM) !== null && a !== void 0 ? a : $t(l),
      g = (i = e.contentLineHeightLG) !== null && i !== void 0 ? i : $t(u),
      b = wa(new la(e.colorBgSolid), "#fff") ? "#000" : "#fff",
      h = rn.reduce(
        (p, m) =>
          Object.assign(Object.assign({}, p), {
            [`${m}ShadowColor`]: `0 ${q(e.controlOutlineWidth)} 0 ${io(e[`${m}1`], e.colorBgContainer)}`,
          }),
        {},
      );
    return Object.assign(Object.assign({}, h), {
      fontWeight: 400,
      iconGap: e.marginXS,
      defaultShadow: `0 ${e.controlOutlineWidth}px 0 ${e.controlTmpOutline}`,
      primaryShadow: `0 ${e.controlOutlineWidth}px 0 ${e.controlOutline}`,
      dangerShadow: `0 ${e.controlOutlineWidth}px 0 ${e.colorErrorOutline}`,
      primaryColor: e.colorTextLightSolid,
      dangerColor: e.colorTextLightSolid,
      borderColorDisabled: e.colorBorder,
      defaultGhostColor: e.colorBgContainer,
      ghostBg: "transparent",
      defaultGhostBorderColor: e.colorBgContainer,
      paddingInline: e.paddingContentHorizontal - e.lineWidth,
      paddingInlineLG: e.paddingContentHorizontal - e.lineWidth,
      paddingInlineSM: 8 - e.lineWidth,
      onlyIconSize: "inherit",
      onlyIconSizeSM: "inherit",
      onlyIconSizeLG: "inherit",
      groupBorderColor: e.colorPrimaryHover,
      linkHoverBg: "transparent",
      textTextColor: e.colorText,
      textTextHoverColor: e.colorText,
      textTextActiveColor: e.colorText,
      textHoverBg: e.colorFillTertiary,
      defaultColor: e.colorText,
      defaultBg: e.colorBgContainer,
      defaultBorderColor: e.colorBorder,
      defaultBorderColorDisabled: e.colorBorder,
      defaultHoverBg: e.colorBgContainer,
      defaultHoverColor: e.colorPrimaryHover,
      defaultHoverBorderColor: e.colorPrimaryHover,
      defaultActiveBg: e.colorBgContainer,
      defaultActiveColor: e.colorPrimaryActive,
      defaultActiveBorderColor: e.colorPrimaryActive,
      solidTextColor: b,
      contentFontSize: s,
      contentFontSizeSM: l,
      contentFontSizeLG: u,
      contentLineHeight: c,
      contentLineHeightSM: f,
      contentLineHeightLG: g,
      paddingBlock: Math.max((e.controlHeight - s * c) / 2 - e.lineWidth, 0),
      paddingBlockSM: Math.max((e.controlHeightSM - l * f) / 2 - e.lineWidth, 0),
      paddingBlockLG: Math.max((e.controlHeightLG - u * g) / 2 - e.lineWidth, 0),
    });
  },
  Fa = (e) => {
    const {
      componentCls: t,
      iconCls: n,
      fontWeight: o,
      opacityLoading: r,
      motionDurationSlow: a,
      motionEaseInOut: i,
      iconGap: s,
      calc: l,
    } = e;
    return {
      [t]: {
        outline: "none",
        position: "relative",
        display: "inline-flex",
        gap: s,
        alignItems: "center",
        justifyContent: "center",
        fontWeight: o,
        whiteSpace: "nowrap",
        textAlign: "center",
        backgroundImage: "none",
        background: "transparent",
        border: `${q(e.lineWidth)} ${e.lineType} transparent`,
        cursor: "pointer",
        transition: `all ${e.motionDurationMid} ${e.motionEaseInOut}`,
        userSelect: "none",
        touchAction: "manipulation",
        color: e.colorText,
        "&:disabled > *": { pointerEvents: "none" },
        [`${t}-icon > svg`]: so(),
        "> a": { color: "currentColor" },
        "&:not(:disabled)": ir(e),
        [`&${t}-two-chinese-chars::first-letter`]: { letterSpacing: "0.34em" },
        [`&${t}-two-chinese-chars > *:not(${n})`]: { marginInlineEnd: "-0.34em", letterSpacing: "0.34em" },
        [`&${t}-icon-only`]: { paddingInline: 0, [`&${t}-compact-item`]: { flex: "none" } },
        [`&${t}-loading`]: { opacity: r, cursor: "default" },
        [`${t}-loading-icon`]: { transition: ["width", "opacity", "margin"].map((u) => `${u} ${a} ${i}`).join(",") },
        [`&:not(${t}-icon-end)`]: {
          [`${t}-loading-icon-motion`]: {
            "&-appear-start, &-enter-start": { marginInlineEnd: l(s).mul(-1).equal() },
            "&-appear-active, &-enter-active": { marginInlineEnd: 0 },
            "&-leave-start": { marginInlineEnd: 0 },
            "&-leave-active": { marginInlineEnd: l(s).mul(-1).equal() },
          },
        },
        "&-icon-end": {
          flexDirection: "row-reverse",
          [`${t}-loading-icon-motion`]: {
            "&-appear-start, &-enter-start": { marginInlineStart: l(s).mul(-1).equal() },
            "&-appear-active, &-enter-active": { marginInlineStart: 0 },
            "&-leave-start": { marginInlineStart: 0 },
            "&-leave-active": { marginInlineStart: l(s).mul(-1).equal() },
          },
        },
      },
    };
  },
  xr = (e, t, n) => ({ [`&:not(:disabled):not(${e}-disabled)`]: { "&:hover": t, "&:active": n } }),
  Ea = (e) => ({ minWidth: e.controlHeight, paddingInline: 0, borderRadius: "50%" }),
  Oa = (e) => ({
    cursor: "not-allowed",
    borderColor: e.borderColorDisabled,
    color: e.colorTextDisabled,
    background: e.colorBgContainerDisabled,
    boxShadow: "none",
  }),
  ut = (e, t, n, o, r, a, i, s) => ({
    [`&${e}-background-ghost`]: Object.assign(
      Object.assign(
        { color: n || void 0, background: t, borderColor: o || void 0, boxShadow: "none" },
        xr(e, Object.assign({ background: t }, i), Object.assign({ background: t }, s)),
      ),
      { "&:disabled": { cursor: "not-allowed", color: r || void 0, borderColor: a || void 0 } },
    ),
  }),
  Pa = (e) => ({ [`&:disabled, &${e.componentCls}-disabled`]: Object.assign({}, Oa(e)) }),
  Ia = (e) => ({ [`&:disabled, &${e.componentCls}-disabled`]: { cursor: "not-allowed", color: e.colorTextDisabled } }),
  dt = (e, t, n, o) => {
    const a = o && ["link", "text"].includes(o) ? Ia : Pa;
    return Object.assign(Object.assign({}, a(e)), xr(e.componentCls, t, n));
  },
  ft = (e, t, n, o, r) => ({
    [`&${e.componentCls}-variant-solid`]: Object.assign({ color: t, background: n }, dt(e, o, r)),
  }),
  mt = (e, t, n, o, r) => ({
    [`&${e.componentCls}-variant-outlined, &${e.componentCls}-variant-dashed`]: Object.assign(
      { borderColor: t, background: n },
      dt(e, o, r),
    ),
  }),
  gt = (e) => ({ [`&${e.componentCls}-variant-dashed`]: { borderStyle: "dashed" } }),
  vt = (e, t, n, o) => ({
    [`&${e.componentCls}-variant-filled`]: Object.assign({ boxShadow: "none", background: t }, dt(e, n, o)),
  }),
  ye = (e, t, n, o, r) => ({
    [`&${e.componentCls}-variant-${n}`]: Object.assign({ color: t, boxShadow: "none" }, dt(e, o, r, n)),
  }),
  ja = (e) => {
    const { componentCls: t } = e;
    return rn.reduce((n, o) => {
      const r = e[`${o}6`],
        a = e[`${o}1`],
        i = e[`${o}5`],
        s = e[`${o}2`],
        l = e[`${o}3`],
        u = e[`${o}7`];
      return Object.assign(Object.assign({}, n), {
        [`&${t}-color-${o}`]: Object.assign(
          Object.assign(
            Object.assign(
              Object.assign(
                Object.assign(
                  Object.assign(
                    { color: r, boxShadow: e[`${o}ShadowColor`] },
                    ft(e, e.colorTextLightSolid, r, { background: i }, { background: u }),
                  ),
                  mt(
                    e,
                    r,
                    e.colorBgContainer,
                    { color: i, borderColor: i, background: e.colorBgContainer },
                    { color: u, borderColor: u, background: e.colorBgContainer },
                  ),
                ),
                gt(e),
              ),
              vt(e, a, { color: r, background: s }, { color: r, background: l }),
            ),
            ye(e, r, "link", { color: i }, { color: u }),
          ),
          ye(e, r, "text", { color: i, background: a }, { color: u, background: l }),
        ),
      });
    }, {});
  },
  Ra = (e) =>
    Object.assign(
      Object.assign(
        Object.assign(
          Object.assign(
            Object.assign(
              { color: e.defaultColor, boxShadow: e.defaultShadow },
              ft(
                e,
                e.solidTextColor,
                e.colorBgSolid,
                { color: e.solidTextColor, background: e.colorBgSolidHover },
                { color: e.solidTextColor, background: e.colorBgSolidActive },
              ),
            ),
            gt(e),
          ),
          vt(
            e,
            e.colorFillTertiary,
            { color: e.defaultColor, background: e.colorFillSecondary },
            { color: e.defaultColor, background: e.colorFill },
          ),
        ),
        ut(
          e.componentCls,
          e.ghostBg,
          e.defaultGhostColor,
          e.defaultGhostBorderColor,
          e.colorTextDisabled,
          e.colorBorder,
        ),
      ),
      ye(
        e,
        e.textTextColor,
        "link",
        { color: e.colorLinkHover, background: e.linkHoverBg },
        { color: e.colorLinkActive },
      ),
    ),
  Ta = (e) =>
    Object.assign(
      Object.assign(
        Object.assign(
          Object.assign(
            Object.assign(
              Object.assign(
                { color: e.colorPrimary, boxShadow: e.primaryShadow },
                mt(
                  e,
                  e.colorPrimary,
                  e.colorBgContainer,
                  { color: e.colorPrimaryTextHover, borderColor: e.colorPrimaryHover, background: e.colorBgContainer },
                  {
                    color: e.colorPrimaryTextActive,
                    borderColor: e.colorPrimaryActive,
                    background: e.colorBgContainer,
                  },
                ),
              ),
              gt(e),
            ),
            vt(
              e,
              e.colorPrimaryBg,
              { color: e.colorPrimary, background: e.colorPrimaryBgHover },
              { color: e.colorPrimary, background: e.colorPrimaryBorder },
            ),
          ),
          ye(
            e,
            e.colorPrimaryText,
            "text",
            { color: e.colorPrimaryTextHover, background: e.colorPrimaryBg },
            { color: e.colorPrimaryTextActive, background: e.colorPrimaryBorder },
          ),
        ),
        ye(
          e,
          e.colorPrimaryText,
          "link",
          { color: e.colorPrimaryTextHover, background: e.linkHoverBg },
          { color: e.colorPrimaryTextActive },
        ),
      ),
      ut(
        e.componentCls,
        e.ghostBg,
        e.colorPrimary,
        e.colorPrimary,
        e.colorTextDisabled,
        e.colorBorder,
        { color: e.colorPrimaryHover, borderColor: e.colorPrimaryHover },
        { color: e.colorPrimaryActive, borderColor: e.colorPrimaryActive },
      ),
    ),
  Na = (e) =>
    Object.assign(
      Object.assign(
        Object.assign(
          Object.assign(
            Object.assign(
              Object.assign(
                Object.assign(
                  { color: e.colorError, boxShadow: e.dangerShadow },
                  ft(
                    e,
                    e.dangerColor,
                    e.colorError,
                    { background: e.colorErrorHover },
                    { background: e.colorErrorActive },
                  ),
                ),
                mt(
                  e,
                  e.colorError,
                  e.colorBgContainer,
                  { color: e.colorErrorHover, borderColor: e.colorErrorBorderHover },
                  { color: e.colorErrorActive, borderColor: e.colorErrorActive },
                ),
              ),
              gt(e),
            ),
            vt(
              e,
              e.colorErrorBg,
              { color: e.colorError, background: e.colorErrorBgFilledHover },
              { color: e.colorError, background: e.colorErrorBgActive },
            ),
          ),
          ye(
            e,
            e.colorError,
            "text",
            { color: e.colorErrorHover, background: e.colorErrorBg },
            { color: e.colorErrorHover, background: e.colorErrorBgActive },
          ),
        ),
        ye(e, e.colorError, "link", { color: e.colorErrorHover }, { color: e.colorErrorActive }),
      ),
      ut(
        e.componentCls,
        e.ghostBg,
        e.colorError,
        e.colorError,
        e.colorTextDisabled,
        e.colorBorder,
        { color: e.colorErrorHover, borderColor: e.colorErrorHover },
        { color: e.colorErrorActive, borderColor: e.colorErrorActive },
      ),
    ),
  Ba = (e) =>
    Object.assign(
      Object.assign({}, ye(e, e.colorLink, "link", { color: e.colorLinkHover }, { color: e.colorLinkActive })),
      ut(
        e.componentCls,
        e.ghostBg,
        e.colorInfo,
        e.colorInfo,
        e.colorTextDisabled,
        e.colorBorder,
        { color: e.colorInfoHover, borderColor: e.colorInfoHover },
        { color: e.colorInfoActive, borderColor: e.colorInfoActive },
      ),
    ),
  Ma = (e) => {
    const { componentCls: t } = e;
    return Object.assign(
      {
        [`${t}-color-default`]: Ra(e),
        [`${t}-color-primary`]: Ta(e),
        [`${t}-color-dangerous`]: Na(e),
        [`${t}-color-link`]: Ba(e),
      },
      ja(e),
    );
  },
  Va = (e) =>
    Object.assign(
      Object.assign(
        Object.assign(
          Object.assign(
            {},
            mt(
              e,
              e.defaultBorderColor,
              e.defaultBg,
              { color: e.defaultHoverColor, borderColor: e.defaultHoverBorderColor, background: e.defaultHoverBg },
              { color: e.defaultActiveColor, borderColor: e.defaultActiveBorderColor, background: e.defaultActiveBg },
            ),
          ),
          ye(
            e,
            e.textTextColor,
            "text",
            { color: e.textTextHoverColor, background: e.textHoverBg },
            { color: e.textTextActiveColor, background: e.colorBgTextActive },
          ),
        ),
        ft(
          e,
          e.primaryColor,
          e.colorPrimary,
          { background: e.colorPrimaryHover, color: e.primaryColor },
          { background: e.colorPrimaryActive, color: e.primaryColor },
        ),
      ),
      ye(e, e.colorLink, "link", { color: e.colorLinkHover, background: e.linkHoverBg }, { color: e.colorLinkActive }),
    ),
  on = (e, t = "") => {
    const {
      componentCls: n,
      controlHeight: o,
      fontSize: r,
      borderRadius: a,
      buttonPaddingHorizontal: i,
      iconCls: s,
      buttonPaddingVertical: l,
      buttonIconOnlyFontSize: u,
    } = e;
    return [
      {
        [t]: {
          fontSize: r,
          height: o,
          padding: `${q(l)} ${q(i)}`,
          borderRadius: a,
          [`&${n}-icon-only`]: { width: o, [s]: { fontSize: u } },
        },
      },
      { [`${n}${n}-circle${t}`]: Ea(e) },
      {
        [`${n}${n}-round${t}`]: {
          borderRadius: e.controlHeight,
          [`&:not(${n}-icon-only)`]: { paddingInline: e.buttonPaddingHorizontal },
        },
      },
    ];
  },
  Ha = (e) => {
    const t = Te(e, { fontSize: e.contentFontSize });
    return on(t, e.componentCls);
  },
  La = (e) => {
    const t = Te(e, {
      controlHeight: e.controlHeightSM,
      fontSize: e.contentFontSizeSM,
      padding: e.paddingXS,
      buttonPaddingHorizontal: e.paddingInlineSM,
      buttonPaddingVertical: 0,
      borderRadius: e.borderRadiusSM,
      buttonIconOnlyFontSize: e.onlyIconSizeSM,
    });
    return on(t, `${e.componentCls}-sm`);
  },
  Aa = (e) => {
    const t = Te(e, {
      controlHeight: e.controlHeightLG,
      fontSize: e.contentFontSizeLG,
      buttonPaddingHorizontal: e.paddingInlineLG,
      buttonPaddingVertical: 0,
      borderRadius: e.borderRadiusLG,
      buttonIconOnlyFontSize: e.onlyIconSizeLG,
    });
    return on(t, `${e.componentCls}-lg`);
  },
  za = (e) => {
    const { componentCls: t } = e;
    return { [t]: { [`&${t}-block`]: { width: "100%" } } };
  },
  Da = Xe(
    "Button",
    (e) => {
      const t = yr(e);
      return [Fa(t), Ha(t), La(t), Aa(t), za(t), Ma(t), Va(t), ta(t)];
    },
    Cr,
    { unitless: { fontWeight: !0, contentLineHeight: !0, contentLineHeightSM: !0, contentLineHeightLG: !0 } },
  );
function _a(e, t, n, o) {
  const { focusElCls: r, focus: a, borderElCls: i } = n,
    s = i ? "> *" : "",
    l = ["hover", a ? "focus" : null, "active"]
      .filter(Boolean)
      .map((u) => `&:${u} ${s}`)
      .join(",");
  return {
    [`&-item:not(${t}-last-item)`]: { marginInlineEnd: e.calc(e.lineWidth).mul(-1).equal() },
    [`&-item:not(${o}-status-success)`]: { zIndex: 2 },
    "&-item": Object.assign(Object.assign({ [l]: { zIndex: 3 } }, r ? { [`&${r}`]: { zIndex: 3 } } : {}), {
      [`&[disabled] ${s}`]: { zIndex: 0 },
    }),
  };
}
function Wa(e, t, n) {
  const { borderElCls: o } = n,
    r = o ? `> ${o}` : "";
  return {
    [`&-item:not(${t}-first-item):not(${t}-last-item) ${r}`]: { borderRadius: 0 },
    [`&-item:not(${t}-last-item)${t}-first-item`]: {
      [`& ${r}, &${e}-sm ${r}, &${e}-lg ${r}`]: { borderStartEndRadius: 0, borderEndEndRadius: 0 },
    },
    [`&-item:not(${t}-first-item)${t}-last-item`]: {
      [`& ${r}, &${e}-sm ${r}, &${e}-lg ${r}`]: { borderStartStartRadius: 0, borderEndStartRadius: 0 },
    },
  };
}
function qa(e, t = { focus: !0 }) {
  const { componentCls: n } = e,
    o = `${n}-compact`;
  return { [o]: Object.assign(Object.assign({}, _a(e, o, t, n)), Wa(n, o, t)) };
}
function Ga(e, t, n) {
  return {
    [`&-item:not(${t}-last-item)`]: { marginBottom: e.calc(e.lineWidth).mul(-1).equal() },
    [`&-item:not(${n}-status-success)`]: { zIndex: 2 },
    "&-item": { "&:hover,&:focus,&:active": { zIndex: 3 }, "&[disabled]": { zIndex: 0 } },
  };
}
function Ua(e, t) {
  return {
    [`&-item:not(${t}-first-item):not(${t}-last-item)`]: { borderRadius: 0 },
    [`&-item${t}-first-item:not(${t}-last-item)`]: {
      [`&, &${e}-sm, &${e}-lg`]: { borderEndEndRadius: 0, borderEndStartRadius: 0 },
    },
    [`&-item${t}-last-item:not(${t}-first-item)`]: {
      [`&, &${e}-sm, &${e}-lg`]: { borderStartStartRadius: 0, borderStartEndRadius: 0 },
    },
  };
}
function ka(e) {
  const t = `${e.componentCls}-compact-vertical`;
  return { [t]: Object.assign(Object.assign({}, Ga(e, t, e.componentCls)), Ua(e.componentCls, t)) };
}
const Za = (e) => {
    const { componentCls: t, colorPrimaryHover: n, lineWidth: o, calc: r } = e,
      a = r(o).mul(-1).equal(),
      i = (s) => {
        const l = `${t}-compact${s ? "-vertical" : ""}-item${t}-primary:not([disabled])`;
        return {
          [`${l} + ${l}::before`]: {
            position: "absolute",
            top: s ? a : 0,
            insetInlineStart: s ? 0 : a,
            backgroundColor: n,
            content: '""',
            width: s ? "100%" : o,
            height: s ? o : "100%",
          },
        };
      };
    return Object.assign(Object.assign({}, i()), i(!0));
  },
  Ka = gr(
    ["Button", "compact"],
    (e) => {
      const t = yr(e);
      return [qa(t), ka(t), Za(t)];
    },
    Cr,
  );
var Xa = function (e, t) {
  var n = {};
  for (var o in e) Object.prototype.hasOwnProperty.call(e, o) && t.indexOf(o) < 0 && (n[o] = e[o]);
  if (e != null && typeof Object.getOwnPropertySymbols == "function")
    for (var r = 0, o = Object.getOwnPropertySymbols(e); r < o.length; r++)
      t.indexOf(o[r]) < 0 && Object.prototype.propertyIsEnumerable.call(e, o[r]) && (n[o[r]] = e[o[r]]);
  return n;
};
function Ja(e) {
  if (typeof e == "object" && e) {
    let t = e?.delay;
    return ((t = !Number.isNaN(t) && typeof t == "number" ? t : 0), { loading: t <= 0, delay: t });
  }
  return { loading: !!e, delay: 0 };
}
const Ya = {
    default: ["default", "outlined"],
    primary: ["primary", "solid"],
    dashed: ["default", "dashed"],
    link: ["link", "link"],
    text: ["default", "text"],
  },
  Qa = E.forwardRef((e, t) => {
    var n, o;
    const {
        loading: r = !1,
        prefixCls: a,
        color: i,
        variant: s,
        type: l,
        danger: u = !1,
        shape: c,
        size: f,
        styles: g,
        disabled: b,
        className: h,
        rootClassName: p,
        children: m,
        icon: y,
        iconPosition: v = "start",
        ghost: C = !1,
        block: w = !1,
        htmlType: $ = "button",
        classNames: S,
        style: O = {},
        autoInsertSpace: I,
        autoFocus: F,
      } = e,
      P = Xa(e, [
        "loading",
        "prefixCls",
        "color",
        "variant",
        "type",
        "danger",
        "shape",
        "size",
        "styles",
        "disabled",
        "className",
        "rootClassName",
        "children",
        "icon",
        "iconPosition",
        "ghost",
        "block",
        "htmlType",
        "classNames",
        "style",
        "autoInsertSpace",
        "autoFocus",
      ]),
      T = l || "default",
      { button: R } = E.useContext(ne),
      N = c || R?.shape || "default",
      [M, z] = d.useMemo(() => {
        if (i && s) return [i, s];
        if (l || u) {
          const ee = Ya[T] || [];
          return u ? ["danger", ee[1]] : ee;
        }
        return R?.color && R?.variant ? [R.color, R.variant] : ["default", "outlined"];
      }, [l, i, s, u, R?.variant, R?.color]),
      G = M === "danger" ? "dangerous" : M,
      {
        getPrefixCls: re,
        direction: ve,
        autoInsertSpace: oe,
        className: de,
        style: Y,
        classNames: fe,
        styles: k,
      } = sr("button"),
      Q = (n = I ?? oe) !== null && n !== void 0 ? n : !0,
      _ = re("btn", a),
      [ae, xe, Fe] = Da(_),
      _e = d.useContext(lo),
      me = b ?? _e,
      Ne = d.useContext(pr),
      ie = d.useMemo(() => Ja(r), [r]),
      [ce, D] = d.useState(ie.loading),
      [he, Ee] = d.useState(!1),
      We = d.useRef(null),
      sn = lr(t, We),
      ln = d.Children.count(m) === 1 && !y && !wt(z),
      bt = d.useRef(!0);
    (E.useEffect(
      () => (
        (bt.current = !1),
        () => {
          bt.current = !0;
        }
      ),
      [],
    ),
      co(() => {
        let ee = null;
        ie.delay > 0
          ? (ee = setTimeout(() => {
              ((ee = null), D(!0));
            }, ie.delay))
          : D(ie.loading);
        function Ce() {
          ee && (clearTimeout(ee), (ee = null));
        }
        return Ce;
      }, [ie.delay, ie.loading]),
      d.useEffect(() => {
        if (!We.current || !Q) return;
        const ee = We.current.textContent || "";
        ln && Vt(ee) ? he || Ee(!0) : he && Ee(!1);
      }),
      d.useEffect(() => {
        F && We.current && We.current.focus();
      }, []));
    const cn = E.useCallback(
        (ee) => {
          var Ce;
          if (ce || me) {
            ee.preventDefault();
            return;
          }
          (Ce = e.onClick) === null || Ce === void 0 || Ce.call(e, ("href" in e, ee));
        },
        [e.onClick, ce, me],
      ),
      { compactSize: Qr, compactItemClassnames: un } = Bo(_, ve),
      eo = { large: "lg", small: "sm", middle: void 0 },
      dn = Mo((ee) => {
        var Ce, xt;
        return (xt = (Ce = f ?? Qr) !== null && Ce !== void 0 ? Ce : Ne) !== null && xt !== void 0 ? xt : ee;
      }),
      fn = dn && (o = eo[dn]) !== null && o !== void 0 ? o : "",
      to = ce ? "loading" : y,
      yt = lt(P, ["navigate"]),
      mn = V(
        _,
        xe,
        Fe,
        {
          [`${_}-${N}`]: N !== "default" && N,
          [`${_}-${T}`]: T,
          [`${_}-dangerous`]: u,
          [`${_}-color-${G}`]: G,
          [`${_}-variant-${z}`]: z,
          [`${_}-${fn}`]: fn,
          [`${_}-icon-only`]: !m && m !== 0 && !!to,
          [`${_}-background-ghost`]: C && !wt(z),
          [`${_}-loading`]: ce,
          [`${_}-two-chinese-chars`]: he && Q && !ce,
          [`${_}-block`]: w,
          [`${_}-rtl`]: ve === "rtl",
          [`${_}-icon-end`]: v === "end",
        },
        un,
        h,
        p,
        de,
      ),
      gn = Object.assign(Object.assign({}, Y), O),
      vn = V(S?.icon, fe.icon),
      hn = Object.assign(Object.assign({}, g?.icon || {}), k.icon || {}),
      pn =
        y && !ce
          ? E.createElement(Ht, { prefixCls: _, className: vn, style: hn }, y)
          : r && typeof r == "object" && r.icon
            ? E.createElement(Ht, { prefixCls: _, className: vn, style: hn }, r.icon)
            : E.createElement(ea, { existIcon: !!y, prefixCls: _, loading: ce, mount: bt.current }),
      bn = m || m === 0 ? Qo(m, ln && Q) : null;
    if (yt.href !== void 0)
      return ae(
        E.createElement(
          "a",
          Object.assign({}, yt, {
            className: V(mn, { [`${_}-disabled`]: me }),
            href: me ? void 0 : yt.href,
            style: gn,
            onClick: cn,
            ref: sn,
            tabIndex: me ? -1 : 0,
            "aria-disabled": me,
          }),
          pn,
          bn,
        ),
      );
    let Ct = E.createElement(
      "button",
      Object.assign({}, P, { type: $, className: mn, style: gn, onClick: cn, disabled: me, ref: sn }),
      pn,
      bn,
      un && E.createElement(Ka, { prefixCls: _ }),
    );
    return (wt(z) || (Ct = E.createElement(Ko, { component: "Button", disabled: ce }, Ct)), ae(Ct));
  }),
  Je = Qa;
Je.Group = Jo;
Je.__ANT_BUTTON = !0;
const Pt = (e) => typeof e?.then == "function",
  $r = (e) => {
    const {
        type: t,
        children: n,
        prefixCls: o,
        buttonProps: r,
        close: a,
        autoFocus: i,
        emitEvent: s,
        isSilent: l,
        quitOnNullishReturnValue: u,
        actionFn: c,
      } = e,
      f = d.useRef(!1),
      g = d.useRef(null),
      [b, h] = uo(!1),
      p = (...v) => {
        a?.apply(void 0, v);
      };
    d.useEffect(() => {
      let v = null;
      return (
        i &&
          (v = setTimeout(() => {
            var C;
            (C = g.current) === null || C === void 0 || C.focus({ preventScroll: !0 });
          })),
        () => {
          v && clearTimeout(v);
        }
      );
    }, []);
    const m = (v) => {
        Pt(v) &&
          (h(!0),
          v.then(
            (...C) => {
              (h(!1, !0), p.apply(void 0, C), (f.current = !1));
            },
            (C) => {
              if ((h(!1, !0), (f.current = !1), !l?.())) return Promise.reject(C);
            },
          ));
      },
      y = (v) => {
        if (f.current) return;
        if (((f.current = !0), !c)) {
          p();
          return;
        }
        let C;
        if (s) {
          if (((C = c(v)), u && !Pt(C))) {
            ((f.current = !1), p(v));
            return;
          }
        } else if (c.length) ((C = c(a)), (f.current = !1));
        else if (((C = c()), !Pt(C))) {
          p();
          return;
        }
        m(C);
      };
    return d.createElement(Je, Object.assign({}, br(t), { onClick: y, loading: b, prefixCls: o }, r, { ref: g }), n);
  },
  Ye = E.createContext({}),
  { Provider: Sr } = Ye,
  In = () => {
    const {
      autoFocusButton: e,
      cancelButtonProps: t,
      cancelTextLocale: n,
      isSilent: o,
      mergedOkCancel: r,
      rootPrefixCls: a,
      close: i,
      onCancel: s,
      onConfirm: l,
    } = d.useContext(Ye);
    return r
      ? E.createElement(
          $r,
          {
            isSilent: o,
            actionFn: s,
            close: (...u) => {
              (i?.apply(void 0, u), l?.(!1));
            },
            autoFocus: e === "cancel",
            buttonProps: t,
            prefixCls: `${a}-btn`,
          },
          n,
        )
      : null;
  },
  jn = () => {
    const {
      autoFocusButton: e,
      close: t,
      isSilent: n,
      okButtonProps: o,
      rootPrefixCls: r,
      okTextLocale: a,
      okType: i,
      onConfirm: s,
      onOk: l,
    } = d.useContext(Ye);
    return E.createElement(
      $r,
      {
        isSilent: n,
        type: i || "primary",
        actionFn: l,
        close: (...u) => {
          (t?.apply(void 0, u), s?.(!0));
        },
        autoFocus: e === "ok",
        buttonProps: o,
        prefixCls: `${r}-btn`,
      },
      a,
    );
  };
var wr = d.createContext({});
function Rn(e, t, n) {
  var o = t;
  return (!o && n && (o = "".concat(e, "-").concat(n)), o);
}
function Tn(e, t) {
  var n = e["page".concat(t ? "Y" : "X", "Offset")],
    o = "scroll".concat(t ? "Top" : "Left");
  if (typeof n != "number") {
    var r = e.document;
    ((n = r.documentElement[o]), typeof n != "number" && (n = r.body[o]));
  }
  return n;
}
function ei(e) {
  var t = e.getBoundingClientRect(),
    n = { left: t.left, top: t.top },
    o = e.ownerDocument,
    r = o.defaultView || o.parentWindow;
  return ((n.left += Tn(r)), (n.top += Tn(r, !0)), n);
}
const ti = d.memo(
  function (e) {
    var t = e.children;
    return t;
  },
  function (e, t) {
    var n = t.shouldUpdate;
    return !n;
  },
);
var ni = { width: 0, height: 0, overflow: "hidden", outline: "none" },
  ri = { outline: "none" },
  Fr = E.forwardRef(function (e, t) {
    var n = e.prefixCls,
      o = e.className,
      r = e.style,
      a = e.title,
      i = e.ariaId,
      s = e.footer,
      l = e.closable,
      u = e.closeIcon,
      c = e.onClose,
      f = e.children,
      g = e.bodyStyle,
      b = e.bodyProps,
      h = e.modalRender,
      p = e.onMouseDown,
      m = e.onMouseUp,
      y = e.holderRef,
      v = e.visible,
      C = e.forceRender,
      w = e.width,
      $ = e.height,
      S = e.classNames,
      O = e.styles,
      I = E.useContext(wr),
      F = I.panel,
      P = lr(y, F),
      T = d.useRef(),
      R = d.useRef();
    E.useImperativeHandle(t, function () {
      return {
        focus: function () {
          var Y;
          (Y = T.current) === null || Y === void 0 || Y.focus({ preventScroll: !0 });
        },
        changeActive: function (Y) {
          var fe = document,
            k = fe.activeElement;
          Y && k === R.current
            ? T.current.focus({ preventScroll: !0 })
            : !Y && k === T.current && R.current.focus({ preventScroll: !0 });
        },
      };
    });
    var N = {};
    (w !== void 0 && (N.width = w), $ !== void 0 && (N.height = $));
    var M = s
        ? E.createElement("div", { className: V("".concat(n, "-footer"), S?.footer), style: j({}, O?.footer) }, s)
        : null,
      z = a
        ? E.createElement(
            "div",
            { className: V("".concat(n, "-header"), S?.header), style: j({}, O?.header) },
            E.createElement("div", { className: "".concat(n, "-title"), id: i }, a),
          )
        : null,
      H = d.useMemo(
        function () {
          return J(l) === "object" && l !== null
            ? l
            : l
              ? { closeIcon: u ?? E.createElement("span", { className: "".concat(n, "-close-x") }) }
              : {};
        },
        [l, u, n],
      ),
      G = tn(H, !0),
      re = J(l) === "object" && l.disabled,
      ve = l
        ? E.createElement(
            "button",
            pe({ type: "button", onClick: c, "aria-label": "Close" }, G, {
              className: "".concat(n, "-close"),
              disabled: re,
            }),
            H.closeIcon,
          )
        : null,
      oe = E.createElement(
        "div",
        { className: V("".concat(n, "-content"), S?.content), style: O?.content },
        ve,
        z,
        E.createElement("div", pe({ className: V("".concat(n, "-body"), S?.body), style: j(j({}, g), O?.body) }, b), f),
        M,
      );
    return E.createElement(
      "div",
      {
        key: "dialog-element",
        role: "dialog",
        "aria-labelledby": a ? i : null,
        "aria-modal": "true",
        ref: P,
        style: j(j({}, r), N),
        className: V(n, o),
        onMouseDown: p,
        onMouseUp: m,
      },
      E.createElement(
        "div",
        { ref: T, tabIndex: 0, style: ri },
        E.createElement(ti, { shouldUpdate: v || C }, h ? h(oe) : oe),
      ),
      E.createElement("div", { tabIndex: 0, ref: R, style: ni }),
    );
  }),
  Er = d.forwardRef(function (e, t) {
    var n = e.prefixCls,
      o = e.title,
      r = e.style,
      a = e.className,
      i = e.visible,
      s = e.forceRender,
      l = e.destroyOnClose,
      u = e.motionName,
      c = e.ariaId,
      f = e.onVisibleChanged,
      g = e.mousePosition,
      b = d.useRef(),
      h = d.useState(),
      p = we(h, 2),
      m = p[0],
      y = p[1],
      v = {};
    m && (v.transformOrigin = m);
    function C() {
      var w = ei(b.current);
      y(g && (g.x || g.y) ? "".concat(g.x - w.left, "px ").concat(g.y - w.top, "px") : "");
    }
    return d.createElement(
      st,
      {
        visible: i,
        onVisibleChanged: f,
        onAppearPrepare: C,
        onEnterPrepare: C,
        forceRender: s,
        motionName: u,
        removeOnLeave: l,
        ref: b,
      },
      function (w, $) {
        var S = w.className,
          O = w.style;
        return d.createElement(
          Fr,
          pe({}, e, {
            ref: t,
            title: o,
            ariaId: c,
            prefixCls: n,
            holderRef: $,
            style: j(j(j({}, O), r), v),
            className: V(a, S),
          }),
        );
      },
    );
  });
Er.displayName = "Content";
var oi = function (t) {
    var n = t.prefixCls,
      o = t.style,
      r = t.visible,
      a = t.maskProps,
      i = t.motionName,
      s = t.className;
    return d.createElement(
      st,
      { key: "mask", visible: r, motionName: i, leavedClassName: "".concat(n, "-mask-hidden") },
      function (l, u) {
        var c = l.className,
          f = l.style;
        return d.createElement(
          "div",
          pe({ ref: u, style: j(j({}, f), o), className: V("".concat(n, "-mask"), c, s) }, a),
        );
      },
    );
  },
  ai = function (t) {
    var n = t.prefixCls,
      o = n === void 0 ? "rc-dialog" : n,
      r = t.zIndex,
      a = t.visible,
      i = a === void 0 ? !1 : a,
      s = t.keyboard,
      l = s === void 0 ? !0 : s,
      u = t.focusTriggerAfterClose,
      c = u === void 0 ? !0 : u,
      f = t.wrapStyle,
      g = t.wrapClassName,
      b = t.wrapProps,
      h = t.onClose,
      p = t.afterOpenChange,
      m = t.afterClose,
      y = t.transitionName,
      v = t.animation,
      C = t.closable,
      w = C === void 0 ? !0 : C,
      $ = t.mask,
      S = $ === void 0 ? !0 : $,
      O = t.maskTransitionName,
      I = t.maskAnimation,
      F = t.maskClosable,
      P = F === void 0 ? !0 : F,
      T = t.maskStyle,
      R = t.maskProps,
      N = t.rootClassName,
      M = t.classNames,
      z = t.styles,
      H = d.useRef(),
      G = d.useRef(),
      re = d.useRef(),
      ve = d.useState(i),
      oe = we(ve, 2),
      de = oe[0],
      Y = oe[1],
      fe = xo();
    function k() {
      yn(G.current, document.activeElement) || (H.current = document.activeElement);
    }
    function Q() {
      if (!yn(G.current, document.activeElement)) {
        var D;
        (D = re.current) === null || D === void 0 || D.focus();
      }
    }
    function _(D) {
      if (D) Q();
      else {
        if ((Y(!1), S && H.current && c)) {
          try {
            H.current.focus({ preventScroll: !0 });
          } catch {}
          H.current = null;
        }
        de && m?.();
      }
      p?.(D);
    }
    function ae(D) {
      h?.(D);
    }
    var xe = d.useRef(!1),
      Fe = d.useRef(),
      _e = function () {
        (clearTimeout(Fe.current), (xe.current = !0));
      },
      me = function () {
        Fe.current = setTimeout(function () {
          xe.current = !1;
        });
      },
      Ne = null;
    P &&
      (Ne = function (he) {
        xe.current ? (xe.current = !1) : G.current === he.target && ae(he);
      });
    function ie(D) {
      if (l && D.keyCode === xn.ESC) {
        (D.stopPropagation(), ae(D));
        return;
      }
      i && D.keyCode === xn.TAB && re.current.changeActive(!D.shiftKey);
    }
    (d.useEffect(
      function () {
        i && (Y(!0), k());
      },
      [i],
    ),
      d.useEffect(function () {
        return function () {
          clearTimeout(Fe.current);
        };
      }, []));
    var ce = j(j(j({ zIndex: r }, f), z?.wrapper), {}, { display: de ? null : "none" });
    return d.createElement(
      "div",
      pe({ className: V("".concat(o, "-root"), N) }, tn(t, { data: !0 })),
      d.createElement(oi, {
        prefixCls: o,
        visible: S && i,
        motionName: Rn(o, O, I),
        style: j(j({ zIndex: r }, T), z?.mask),
        maskProps: R,
        className: M?.mask,
      }),
      d.createElement(
        "div",
        pe(
          {
            tabIndex: -1,
            onKeyDown: ie,
            className: V("".concat(o, "-wrap"), g, M?.wrapper),
            ref: G,
            onClick: Ne,
            style: ce,
          },
          b,
        ),
        d.createElement(
          Er,
          pe({}, t, {
            onMouseDown: _e,
            onMouseUp: me,
            ref: re,
            closable: w,
            ariaId: fe,
            prefixCls: o,
            visible: i && de,
            onClose: ae,
            onVisibleChanged: _,
            motionName: Rn(o, y, v),
          }),
        ),
      ),
    );
  },
  Or = function (t) {
    var n = t.visible,
      o = t.getContainer,
      r = t.forceRender,
      a = t.destroyOnClose,
      i = a === void 0 ? !1 : a,
      s = t.afterClose,
      l = t.panelRef,
      u = d.useState(n),
      c = we(u, 2),
      f = c[0],
      g = c[1],
      b = d.useMemo(
        function () {
          return { panel: l };
        },
        [l],
      );
    return (
      d.useEffect(
        function () {
          n && g(!0);
        },
        [n],
      ),
      !r && i && !f
        ? null
        : d.createElement(
            wr.Provider,
            { value: b },
            d.createElement(
              $o,
              { open: n || r || f, autoDestroy: !1, getContainer: o, autoLock: n || f },
              d.createElement(
                ai,
                pe({}, t, {
                  destroyOnClose: i,
                  afterClose: function () {
                    (s?.(), g(!1));
                  },
                }),
              ),
            ),
          )
    );
  };
Or.displayName = "Dialog";
var Pe = "RC_FORM_INTERNAL_HOOKS",
  W = function () {
    Se(!1, "Can not find FormContext. Please make sure you wrap Field under Form.");
  },
  Ae = d.createContext({
    getFieldValue: W,
    getFieldsValue: W,
    getFieldError: W,
    getFieldWarning: W,
    getFieldsError: W,
    isFieldsTouched: W,
    isFieldTouched: W,
    isFieldValidating: W,
    isFieldsValidating: W,
    resetFields: W,
    setFields: W,
    setFieldValue: W,
    setFieldsValue: W,
    validateFields: W,
    submit: W,
    getInternalHooks: function () {
      return (
        W(),
        {
          dispatch: W,
          initEntityValue: W,
          registerField: W,
          useSubscribe: W,
          setInitialValues: W,
          destroyForm: W,
          setCallbacks: W,
          registerWatch: W,
          getFields: W,
          setValidateMessages: W,
          setPreserve: W,
          getInitialValue: W,
        }
      );
    },
  }),
  it = d.createContext(null);
function Lt(e) {
  return e == null ? [] : Array.isArray(e) ? e : [e];
}
function ii(e) {
  return e && !!e._init;
}
function At() {
  return {
    default: "Validation error on field %s",
    required: "%s is required",
    enum: "%s must be one of %s",
    whitespace: "%s cannot be empty",
    date: {
      format: "%s date %s is invalid for format %s",
      parse: "%s date could not be parsed, %s is invalid ",
      invalid: "%s date %s is invalid",
    },
    types: {
      string: "%s is not a %s",
      method: "%s is not a %s (function)",
      array: "%s is not an %s",
      object: "%s is not an %s",
      number: "%s is not a %s",
      date: "%s is not a %s",
      boolean: "%s is not a %s",
      integer: "%s is not an %s",
      float: "%s is not a %s",
      regexp: "%s is not a valid %s",
      email: "%s is not a valid %s",
      url: "%s is not a valid %s",
      hex: "%s is not a valid %s",
    },
    string: {
      len: "%s must be exactly %s characters",
      min: "%s must be at least %s characters",
      max: "%s cannot be longer than %s characters",
      range: "%s must be between %s and %s characters",
    },
    number: {
      len: "%s must equal %s",
      min: "%s cannot be less than %s",
      max: "%s cannot be greater than %s",
      range: "%s must be between %s and %s",
    },
    array: {
      len: "%s must be exactly %s in length",
      min: "%s cannot be less than %s in length",
      max: "%s cannot be greater than %s in length",
      range: "%s must be between %s and %s in length",
    },
    pattern: { mismatch: "%s value %s does not match pattern %s" },
    clone: function () {
      var t = JSON.parse(JSON.stringify(this));
      return ((t.clone = this.clone), t);
    },
  };
}
var zt = At();
function si(e) {
  try {
    return Function.toString.call(e).indexOf("[native code]") !== -1;
  } catch {
    return typeof e == "function";
  }
}
function li(e, t, n) {
  if (fo()) return Reflect.construct.apply(null, arguments);
  var o = [null];
  o.push.apply(o, t);
  var r = new (e.bind.apply(e, o))();
  return (n && cr(r, n.prototype), r);
}
function Dt(e) {
  var t = typeof Map == "function" ? new Map() : void 0;
  return (
    (Dt = function (o) {
      if (o === null || !si(o)) return o;
      if (typeof o != "function") throw new TypeError("Super expression must either be null or a function");
      if (t !== void 0) {
        if (t.has(o)) return t.get(o);
        t.set(o, r);
      }
      function r() {
        return li(o, arguments, mo(this).constructor);
      }
      return (
        (r.prototype = Object.create(o.prototype, {
          constructor: { value: r, enumerable: !1, writable: !0, configurable: !0 },
        })),
        cr(r, o)
      );
    }),
    Dt(e)
  );
}
var ci = /%[sdj%]/g,
  ui = function () {};
function _t(e) {
  if (!e || !e.length) return null;
  var t = {};
  return (
    e.forEach(function (n) {
      var o = n.field;
      ((t[o] = t[o] || []), t[o].push(n));
    }),
    t
  );
}
function le(e) {
  for (var t = arguments.length, n = new Array(t > 1 ? t - 1 : 0), o = 1; o < t; o++) n[o - 1] = arguments[o];
  var r = 0,
    a = n.length;
  if (typeof e == "function") return e.apply(null, n);
  if (typeof e == "string") {
    var i = e.replace(ci, function (s) {
      if (s === "%%") return "%";
      if (r >= a) return s;
      switch (s) {
        case "%s":
          return String(n[r++]);
        case "%d":
          return Number(n[r++]);
        case "%j":
          try {
            return JSON.stringify(n[r++]);
          } catch {
            return "[Circular]";
          }
          break;
        default:
          return s;
      }
    });
    return i;
  }
  return e;
}
function di(e) {
  return e === "string" || e === "url" || e === "hex" || e === "email" || e === "date" || e === "pattern";
}
function K(e, t) {
  return !!(e == null || (t === "array" && Array.isArray(e) && !e.length) || (di(t) && typeof e == "string" && !e));
}
function fi(e, t, n) {
  var o = [],
    r = 0,
    a = e.length;
  function i(s) {
    (o.push.apply(o, B(s || [])), r++, r === a && n(o));
  }
  e.forEach(function (s) {
    t(s, i);
  });
}
function Nn(e, t, n) {
  var o = 0,
    r = e.length;
  function a(i) {
    if (i && i.length) {
      n(i);
      return;
    }
    var s = o;
    ((o = o + 1), s < r ? t(e[s], a) : n([]));
  }
  a([]);
}
function mi(e) {
  var t = [];
  return (
    Object.keys(e).forEach(function (n) {
      t.push.apply(t, B(e[n] || []));
    }),
    t
  );
}
var Bn = (function (e) {
  Yt(n, e);
  var t = Qt(n);
  function n(o, r) {
    var a;
    return (
      je(this, n),
      (a = t.call(this, "Async Validation Error")),
      x(A(a), "errors", void 0),
      x(A(a), "fields", void 0),
      (a.errors = o),
      (a.fields = r),
      a
    );
  }
  return Re(n);
})(Dt(Error));
function gi(e, t, n, o, r) {
  if (t.first) {
    var a = new Promise(function (g, b) {
      var h = function (y) {
          return (o(y), y.length ? b(new Bn(y, _t(y))) : g(r));
        },
        p = mi(e);
      Nn(p, n, h);
    });
    return (
      a.catch(function (g) {
        return g;
      }),
      a
    );
  }
  var i = t.firstFields === !0 ? Object.keys(e) : t.firstFields || [],
    s = Object.keys(e),
    l = s.length,
    u = 0,
    c = [],
    f = new Promise(function (g, b) {
      var h = function (m) {
        if ((c.push.apply(c, m), u++, u === l)) return (o(c), c.length ? b(new Bn(c, _t(c))) : g(r));
      };
      (s.length || (o(c), g(r)),
        s.forEach(function (p) {
          var m = e[p];
          i.indexOf(p) !== -1 ? Nn(m, n, h) : fi(m, n, h);
        }));
    });
  return (
    f.catch(function (g) {
      return g;
    }),
    f
  );
}
function vi(e) {
  return !!(e && e.message !== void 0);
}
function hi(e, t) {
  for (var n = e, o = 0; o < t.length; o++) {
    if (n == null) return n;
    n = n[t[o]];
  }
  return n;
}
function Mn(e, t) {
  return function (n) {
    var o;
    return (
      e.fullFields ? (o = hi(t, e.fullFields)) : (o = t[n.field || e.fullField]),
      vi(n)
        ? ((n.field = n.field || e.fullField), (n.fieldValue = o), n)
        : { message: typeof n == "function" ? n() : n, fieldValue: o, field: n.field || e.fullField }
    );
  };
}
function Vn(e, t) {
  if (t) {
    for (var n in t)
      if (t.hasOwnProperty(n)) {
        var o = t[n];
        J(o) === "object" && J(e[n]) === "object" ? (e[n] = j(j({}, e[n]), o)) : (e[n] = o);
      }
  }
  return e;
}
var Be = "enum",
  pi = function (t, n, o, r, a) {
    ((t[Be] = Array.isArray(t[Be]) ? t[Be] : []),
      t[Be].indexOf(n) === -1 && r.push(le(a.messages[Be], t.fullField, t[Be].join(", "))));
  },
  bi = function (t, n, o, r, a) {
    if (t.pattern) {
      if (t.pattern instanceof RegExp)
        ((t.pattern.lastIndex = 0),
          t.pattern.test(n) || r.push(le(a.messages.pattern.mismatch, t.fullField, n, t.pattern)));
      else if (typeof t.pattern == "string") {
        var i = new RegExp(t.pattern);
        i.test(n) || r.push(le(a.messages.pattern.mismatch, t.fullField, n, t.pattern));
      }
    }
  },
  yi = function (t, n, o, r, a) {
    var i = typeof t.len == "number",
      s = typeof t.min == "number",
      l = typeof t.max == "number",
      u = /[\uD800-\uDBFF][\uDC00-\uDFFF]/g,
      c = n,
      f = null,
      g = typeof n == "number",
      b = typeof n == "string",
      h = Array.isArray(n);
    if ((g ? (f = "number") : b ? (f = "string") : h && (f = "array"), !f)) return !1;
    (h && (c = n.length),
      b && (c = n.replace(u, "_").length),
      i
        ? c !== t.len && r.push(le(a.messages[f].len, t.fullField, t.len))
        : s && !l && c < t.min
          ? r.push(le(a.messages[f].min, t.fullField, t.min))
          : l && !s && c > t.max
            ? r.push(le(a.messages[f].max, t.fullField, t.max))
            : s && l && (c < t.min || c > t.max) && r.push(le(a.messages[f].range, t.fullField, t.min, t.max)));
  },
  Pr = function (t, n, o, r, a, i) {
    t.required && (!o.hasOwnProperty(t.field) || K(n, i || t.type)) && r.push(le(a.messages.required, t.fullField));
  },
  nt;
const Ci = function () {
  if (nt) return nt;
  var e = "[a-fA-F\\d:]",
    t = function (S) {
      return S && S.includeBoundaries ? "(?:(?<=\\s|^)(?=".concat(e, ")|(?<=").concat(e, ")(?=\\s|$))") : "";
    },
    n = "(?:25[0-5]|2[0-4]\\d|1\\d\\d|[1-9]\\d|\\d)(?:\\.(?:25[0-5]|2[0-4]\\d|1\\d\\d|[1-9]\\d|\\d)){3}",
    o = "[a-fA-F\\d]{1,4}",
    r = [
      "(?:".concat(o, ":){7}(?:").concat(o, "|:)"),
      "(?:".concat(o, ":){6}(?:").concat(n, "|:").concat(o, "|:)"),
      "(?:".concat(o, ":){5}(?::").concat(n, "|(?::").concat(o, "){1,2}|:)"),
      "(?:".concat(o, ":){4}(?:(?::").concat(o, "){0,1}:").concat(n, "|(?::").concat(o, "){1,3}|:)"),
      "(?:".concat(o, ":){3}(?:(?::").concat(o, "){0,2}:").concat(n, "|(?::").concat(o, "){1,4}|:)"),
      "(?:".concat(o, ":){2}(?:(?::").concat(o, "){0,3}:").concat(n, "|(?::").concat(o, "){1,5}|:)"),
      "(?:".concat(o, ":){1}(?:(?::").concat(o, "){0,4}:").concat(n, "|(?::").concat(o, "){1,6}|:)"),
      "(?::(?:(?::".concat(o, "){0,5}:").concat(n, "|(?::").concat(o, "){1,7}|:))"),
    ],
    a = "(?:%[0-9a-zA-Z]{1,})?",
    i = "(?:".concat(r.join("|"), ")").concat(a),
    s = new RegExp("(?:^".concat(n, "$)|(?:^").concat(i, "$)")),
    l = new RegExp("^".concat(n, "$")),
    u = new RegExp("^".concat(i, "$")),
    c = function (S) {
      return S && S.exact
        ? s
        : new RegExp("(?:".concat(t(S)).concat(n).concat(t(S), ")|(?:").concat(t(S)).concat(i).concat(t(S), ")"), "g");
    };
  ((c.v4 = function ($) {
    return $ && $.exact ? l : new RegExp("".concat(t($)).concat(n).concat(t($)), "g");
  }),
    (c.v6 = function ($) {
      return $ && $.exact ? u : new RegExp("".concat(t($)).concat(i).concat(t($)), "g");
    }));
  var f = "(?:(?:[a-z]+:)?//)",
    g = "(?:\\S+(?::\\S*)?@)?",
    b = c.v4().source,
    h = c.v6().source,
    p = "(?:(?:[a-z\\u00a1-\\uffff0-9][-_]*)*[a-z\\u00a1-\\uffff0-9]+)",
    m = "(?:\\.(?:[a-z\\u00a1-\\uffff0-9]-*)*[a-z\\u00a1-\\uffff0-9]+)*",
    y = "(?:\\.(?:[a-z\\u00a1-\\uffff]{2,}))",
    v = "(?::\\d{2,5})?",
    C = '(?:[/?#][^\\s"]*)?',
    w = "(?:"
      .concat(f, "|www\\.)")
      .concat(g, "(?:localhost|")
      .concat(b, "|")
      .concat(h, "|")
      .concat(p)
      .concat(m)
      .concat(y, ")")
      .concat(v)
      .concat(C);
  return ((nt = new RegExp("(?:^".concat(w, "$)"), "i")), nt);
};
var Hn = {
    email:
      /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF]+\.)+[a-zA-Z\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF]{2,}))$/,
    hex: /^#?([a-f0-9]{6}|[a-f0-9]{3})$/i,
  },
  Ge = {
    integer: function (t) {
      return Ge.number(t) && parseInt(t, 10) === t;
    },
    float: function (t) {
      return Ge.number(t) && !Ge.integer(t);
    },
    array: function (t) {
      return Array.isArray(t);
    },
    regexp: function (t) {
      if (t instanceof RegExp) return !0;
      try {
        return !!new RegExp(t);
      } catch {
        return !1;
      }
    },
    date: function (t) {
      return (
        typeof t.getTime == "function" &&
        typeof t.getMonth == "function" &&
        typeof t.getYear == "function" &&
        !isNaN(t.getTime())
      );
    },
    number: function (t) {
      return isNaN(t) ? !1 : typeof t == "number";
    },
    object: function (t) {
      return J(t) === "object" && !Ge.array(t);
    },
    method: function (t) {
      return typeof t == "function";
    },
    email: function (t) {
      return typeof t == "string" && t.length <= 320 && !!t.match(Hn.email);
    },
    url: function (t) {
      return typeof t == "string" && t.length <= 2048 && !!t.match(Ci());
    },
    hex: function (t) {
      return typeof t == "string" && !!t.match(Hn.hex);
    },
  },
  xi = function (t, n, o, r, a) {
    if (t.required && n === void 0) {
      Pr(t, n, o, r, a);
      return;
    }
    var i = ["integer", "float", "array", "regexp", "object", "method", "email", "number", "date", "url", "hex"],
      s = t.type;
    i.indexOf(s) > -1
      ? Ge[s](n) || r.push(le(a.messages.types[s], t.fullField, t.type))
      : s && J(n) !== t.type && r.push(le(a.messages.types[s], t.fullField, t.type));
  },
  $i = function (t, n, o, r, a) {
    (/^\s+$/.test(n) || n === "") && r.push(le(a.messages.whitespace, t.fullField));
  };
const L = { required: Pr, whitespace: $i, type: xi, range: yi, enum: pi, pattern: bi };
var Si = function (t, n, o, r, a) {
    var i = [],
      s = t.required || (!t.required && r.hasOwnProperty(t.field));
    if (s) {
      if (K(n) && !t.required) return o();
      L.required(t, n, r, i, a);
    }
    o(i);
  },
  wi = function (t, n, o, r, a) {
    var i = [],
      s = t.required || (!t.required && r.hasOwnProperty(t.field));
    if (s) {
      if (n == null && !t.required) return o();
      (L.required(t, n, r, i, a, "array"), n != null && (L.type(t, n, r, i, a), L.range(t, n, r, i, a)));
    }
    o(i);
  },
  Fi = function (t, n, o, r, a) {
    var i = [],
      s = t.required || (!t.required && r.hasOwnProperty(t.field));
    if (s) {
      if (K(n) && !t.required) return o();
      (L.required(t, n, r, i, a), n !== void 0 && L.type(t, n, r, i, a));
    }
    o(i);
  },
  Ei = function (t, n, o, r, a) {
    var i = [],
      s = t.required || (!t.required && r.hasOwnProperty(t.field));
    if (s) {
      if (K(n, "date") && !t.required) return o();
      if ((L.required(t, n, r, i, a), !K(n, "date"))) {
        var l;
        (n instanceof Date ? (l = n) : (l = new Date(n)), L.type(t, l, r, i, a), l && L.range(t, l.getTime(), r, i, a));
      }
    }
    o(i);
  },
  Oi = "enum",
  Pi = function (t, n, o, r, a) {
    var i = [],
      s = t.required || (!t.required && r.hasOwnProperty(t.field));
    if (s) {
      if (K(n) && !t.required) return o();
      (L.required(t, n, r, i, a), n !== void 0 && L[Oi](t, n, r, i, a));
    }
    o(i);
  },
  Ii = function (t, n, o, r, a) {
    var i = [],
      s = t.required || (!t.required && r.hasOwnProperty(t.field));
    if (s) {
      if (K(n) && !t.required) return o();
      (L.required(t, n, r, i, a), n !== void 0 && (L.type(t, n, r, i, a), L.range(t, n, r, i, a)));
    }
    o(i);
  },
  ji = function (t, n, o, r, a) {
    var i = [],
      s = t.required || (!t.required && r.hasOwnProperty(t.field));
    if (s) {
      if (K(n) && !t.required) return o();
      (L.required(t, n, r, i, a), n !== void 0 && (L.type(t, n, r, i, a), L.range(t, n, r, i, a)));
    }
    o(i);
  },
  Ri = function (t, n, o, r, a) {
    var i = [],
      s = t.required || (!t.required && r.hasOwnProperty(t.field));
    if (s) {
      if (K(n) && !t.required) return o();
      (L.required(t, n, r, i, a), n !== void 0 && L.type(t, n, r, i, a));
    }
    o(i);
  },
  Ti = function (t, n, o, r, a) {
    var i = [],
      s = t.required || (!t.required && r.hasOwnProperty(t.field));
    if (s) {
      if ((n === "" && (n = void 0), K(n) && !t.required)) return o();
      (L.required(t, n, r, i, a), n !== void 0 && (L.type(t, n, r, i, a), L.range(t, n, r, i, a)));
    }
    o(i);
  },
  Ni = function (t, n, o, r, a) {
    var i = [],
      s = t.required || (!t.required && r.hasOwnProperty(t.field));
    if (s) {
      if (K(n) && !t.required) return o();
      (L.required(t, n, r, i, a), n !== void 0 && L.type(t, n, r, i, a));
    }
    o(i);
  },
  Bi = function (t, n, o, r, a) {
    var i = [],
      s = t.required || (!t.required && r.hasOwnProperty(t.field));
    if (s) {
      if (K(n, "string") && !t.required) return o();
      (L.required(t, n, r, i, a), K(n, "string") || L.pattern(t, n, r, i, a));
    }
    o(i);
  },
  Mi = function (t, n, o, r, a) {
    var i = [],
      s = t.required || (!t.required && r.hasOwnProperty(t.field));
    if (s) {
      if (K(n) && !t.required) return o();
      (L.required(t, n, r, i, a), K(n) || L.type(t, n, r, i, a));
    }
    o(i);
  },
  Vi = function (t, n, o, r, a) {
    var i = [],
      s = Array.isArray(n) ? "array" : J(n);
    (L.required(t, n, r, i, a, s), o(i));
  },
  Hi = function (t, n, o, r, a) {
    var i = [],
      s = t.required || (!t.required && r.hasOwnProperty(t.field));
    if (s) {
      if (K(n, "string") && !t.required) return o();
      (L.required(t, n, r, i, a, "string"),
        K(n, "string") ||
          (L.type(t, n, r, i, a),
          L.range(t, n, r, i, a),
          L.pattern(t, n, r, i, a),
          t.whitespace === !0 && L.whitespace(t, n, r, i, a)));
    }
    o(i);
  },
  It = function (t, n, o, r, a) {
    var i = t.type,
      s = [],
      l = t.required || (!t.required && r.hasOwnProperty(t.field));
    if (l) {
      if (K(n, i) && !t.required) return o();
      (L.required(t, n, r, s, a, i), K(n, i) || L.type(t, n, r, s, a));
    }
    o(s);
  };
const Ue = {
  string: Hi,
  method: Ri,
  number: Ti,
  boolean: Fi,
  regexp: Mi,
  integer: ji,
  float: Ii,
  array: wi,
  object: Ni,
  enum: Pi,
  pattern: Bi,
  date: Ei,
  url: It,
  hex: It,
  email: It,
  required: Vi,
  any: Si,
};
var Qe = (function () {
  function e(t) {
    (je(this, e), x(this, "rules", null), x(this, "_messages", zt), this.define(t));
  }
  return (
    Re(e, [
      {
        key: "define",
        value: function (n) {
          var o = this;
          if (!n) throw new Error("Cannot configure a schema with no rules");
          if (J(n) !== "object" || Array.isArray(n)) throw new Error("Rules must be an object");
          ((this.rules = {}),
            Object.keys(n).forEach(function (r) {
              var a = n[r];
              o.rules[r] = Array.isArray(a) ? a : [a];
            }));
        },
      },
      {
        key: "messages",
        value: function (n) {
          return (n && (this._messages = Vn(At(), n)), this._messages);
        },
      },
      {
        key: "validate",
        value: function (n) {
          var o = this,
            r = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {},
            a = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : function () {},
            i = n,
            s = r,
            l = a;
          if ((typeof s == "function" && ((l = s), (s = {})), !this.rules || Object.keys(this.rules).length === 0))
            return (l && l(null, i), Promise.resolve(i));
          function u(h) {
            var p = [],
              m = {};
            function y(C) {
              if (Array.isArray(C)) {
                var w;
                p = (w = p).concat.apply(w, B(C));
              } else p.push(C);
            }
            for (var v = 0; v < h.length; v++) y(h[v]);
            p.length ? ((m = _t(p)), l(p, m)) : l(null, i);
          }
          if (s.messages) {
            var c = this.messages();
            (c === zt && (c = At()), Vn(c, s.messages), (s.messages = c));
          } else s.messages = this.messages();
          var f = {},
            g = s.keys || Object.keys(this.rules);
          g.forEach(function (h) {
            var p = o.rules[h],
              m = i[h];
            p.forEach(function (y) {
              var v = y;
              (typeof v.transform == "function" &&
                (i === n && (i = j({}, i)),
                (m = i[h] = v.transform(m)),
                m != null && (v.type = v.type || (Array.isArray(m) ? "array" : J(m)))),
                typeof v == "function" ? (v = { validator: v }) : (v = j({}, v)),
                (v.validator = o.getValidationMethod(v)),
                v.validator &&
                  ((v.field = h),
                  (v.fullField = v.fullField || h),
                  (v.type = o.getType(v)),
                  (f[h] = f[h] || []),
                  f[h].push({ rule: v, value: m, source: i, field: h })));
            });
          });
          var b = {};
          return gi(
            f,
            s,
            function (h, p) {
              var m = h.rule,
                y =
                  (m.type === "object" || m.type === "array") &&
                  (J(m.fields) === "object" || J(m.defaultField) === "object");
              ((y = y && (m.required || (!m.required && h.value))), (m.field = h.field));
              function v(O, I) {
                return j(
                  j({}, I),
                  {},
                  {
                    fullField: "".concat(m.fullField, ".").concat(O),
                    fullFields: m.fullFields ? [].concat(B(m.fullFields), [O]) : [O],
                  },
                );
              }
              function C() {
                var O = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : [],
                  I = Array.isArray(O) ? O : [O];
                (!s.suppressWarning && I.length && e.warning("async-validator:", I),
                  I.length && m.message !== void 0 && (I = [].concat(m.message)));
                var F = I.map(Mn(m, i));
                if (s.first && F.length) return ((b[m.field] = 1), p(F));
                if (!y) p(F);
                else {
                  if (m.required && !h.value)
                    return (
                      m.message !== void 0
                        ? (F = [].concat(m.message).map(Mn(m, i)))
                        : s.error && (F = [s.error(m, le(s.messages.required, m.field))]),
                      p(F)
                    );
                  var P = {};
                  (m.defaultField &&
                    Object.keys(h.value).map(function (N) {
                      P[N] = m.defaultField;
                    }),
                    (P = j(j({}, P), h.rule.fields)));
                  var T = {};
                  Object.keys(P).forEach(function (N) {
                    var M = P[N],
                      z = Array.isArray(M) ? M : [M];
                    T[N] = z.map(v.bind(null, N));
                  });
                  var R = new e(T);
                  (R.messages(s.messages),
                    h.rule.options && ((h.rule.options.messages = s.messages), (h.rule.options.error = s.error)),
                    R.validate(h.value, h.rule.options || s, function (N) {
                      var M = [];
                      (F && F.length && M.push.apply(M, B(F)),
                        N && N.length && M.push.apply(M, B(N)),
                        p(M.length ? M : null));
                    }));
                }
              }
              var w;
              if (m.asyncValidator) w = m.asyncValidator(m, h.value, C, h.source, s);
              else if (m.validator) {
                try {
                  w = m.validator(m, h.value, C, h.source, s);
                } catch (O) {
                  var $, S;
                  (($ = (S = console).error) === null || $ === void 0 || $.call(S, O),
                    s.suppressValidatorError ||
                      setTimeout(function () {
                        throw O;
                      }, 0),
                    C(O.message));
                }
                w === !0
                  ? C()
                  : w === !1
                    ? C(
                        typeof m.message == "function"
                          ? m.message(m.fullField || m.field)
                          : m.message || "".concat(m.fullField || m.field, " fails"),
                      )
                    : w instanceof Array
                      ? C(w)
                      : w instanceof Error && C(w.message);
              }
              w &&
                w.then &&
                w.then(
                  function () {
                    return C();
                  },
                  function (O) {
                    return C(O);
                  },
                );
            },
            function (h) {
              u(h);
            },
            i,
          );
        },
      },
      {
        key: "getType",
        value: function (n) {
          if (
            (n.type === void 0 && n.pattern instanceof RegExp && (n.type = "pattern"),
            typeof n.validator != "function" && n.type && !Ue.hasOwnProperty(n.type))
          )
            throw new Error(le("Unknown rule type %s", n.type));
          return n.type || "string";
        },
      },
      {
        key: "getValidationMethod",
        value: function (n) {
          if (typeof n.validator == "function") return n.validator;
          var o = Object.keys(n),
            r = o.indexOf("message");
          return (
            r !== -1 && o.splice(r, 1),
            o.length === 1 && o[0] === "required" ? Ue.required : Ue[this.getType(n)] || void 0
          );
        },
      },
    ]),
    e
  );
})();
x(Qe, "register", function (t, n) {
  if (typeof n != "function") throw new Error("Cannot register a validator by type, validator is not a function");
  Ue[t] = n;
});
x(Qe, "warning", ui);
x(Qe, "messages", zt);
x(Qe, "validators", Ue);
var se = "'${name}' is not a valid ${type}",
  Ir = {
    default: "Validation error on field '${name}'",
    required: "'${name}' is required",
    enum: "'${name}' must be one of [${enum}]",
    whitespace: "'${name}' cannot be empty",
    date: {
      format: "'${name}' is invalid for format date",
      parse: "'${name}' could not be parsed as date",
      invalid: "'${name}' is invalid date",
    },
    types: {
      string: se,
      method: se,
      array: se,
      object: se,
      number: se,
      date: se,
      boolean: se,
      integer: se,
      float: se,
      regexp: se,
      email: se,
      url: se,
      hex: se,
    },
    string: {
      len: "'${name}' must be exactly ${len} characters",
      min: "'${name}' must be at least ${min} characters",
      max: "'${name}' cannot be longer than ${max} characters",
      range: "'${name}' must be between ${min} and ${max} characters",
    },
    number: {
      len: "'${name}' must equal ${len}",
      min: "'${name}' cannot be less than ${min}",
      max: "'${name}' cannot be greater than ${max}",
      range: "'${name}' must be between ${min} and ${max}",
    },
    array: {
      len: "'${name}' must be exactly ${len} in length",
      min: "'${name}' cannot be less than ${min} in length",
      max: "'${name}' cannot be greater than ${max} in length",
      range: "'${name}' must be between ${min} and ${max} in length",
    },
    pattern: { mismatch: "'${name}' does not match pattern ${pattern}" },
  },
  Ln = Qe;
function Li(e, t) {
  return e.replace(/\\?\$\{\w+\}/g, function (n) {
    if (n.startsWith("\\")) return n.slice(1);
    var o = n.slice(2, -1);
    return t[o];
  });
}
var An = "CODE_LOGIC_ERROR";
function Wt(e, t, n, o, r) {
  return qt.apply(this, arguments);
}
function qt() {
  return (
    (qt = Ke(
      be().mark(function e(t, n, o, r, a) {
        var i, s, l, u, c, f, g, b, h;
        return be().wrap(
          function (m) {
            for (;;)
              switch ((m.prev = m.next)) {
                case 0:
                  return (
                    (i = j({}, o)),
                    delete i.ruleIndex,
                    (Ln.warning = function () {}),
                    i.validator &&
                      ((s = i.validator),
                      (i.validator = function () {
                        try {
                          return s.apply(void 0, arguments);
                        } catch (y) {
                          return (console.error(y), Promise.reject(An));
                        }
                      })),
                    (l = null),
                    i && i.type === "array" && i.defaultField && ((l = i.defaultField), delete i.defaultField),
                    (u = new Ln(x({}, t, [i]))),
                    (c = qe(Ir, r.validateMessages)),
                    u.messages(c),
                    (f = []),
                    (m.prev = 10),
                    (m.next = 13),
                    Promise.resolve(u.validate(x({}, t, n), j({}, r)))
                  );
                case 13:
                  m.next = 18;
                  break;
                case 15:
                  ((m.prev = 15),
                    (m.t0 = m.catch(10)),
                    m.t0.errors &&
                      (f = m.t0.errors.map(function (y, v) {
                        var C = y.message,
                          w = C === An ? c.default : C;
                        return d.isValidElement(w) ? d.cloneElement(w, { key: "error_".concat(v) }) : w;
                      })));
                case 18:
                  if (!(!f.length && l)) {
                    m.next = 23;
                    break;
                  }
                  return (
                    (m.next = 21),
                    Promise.all(
                      n.map(function (y, v) {
                        return Wt("".concat(t, ".").concat(v), y, l, r, a);
                      }),
                    )
                  );
                case 21:
                  return (
                    (g = m.sent),
                    m.abrupt(
                      "return",
                      g.reduce(function (y, v) {
                        return [].concat(B(y), B(v));
                      }, []),
                    )
                  );
                case 23:
                  return (
                    (b = j(j({}, o), {}, { name: t, enum: (o.enum || []).join(", ") }, a)),
                    (h = f.map(function (y) {
                      return typeof y == "string" ? Li(y, b) : y;
                    })),
                    m.abrupt("return", h)
                  );
                case 26:
                case "end":
                  return m.stop();
              }
          },
          e,
          null,
          [[10, 15]],
        );
      }),
    )),
    qt.apply(this, arguments)
  );
}
function Ai(e, t, n, o, r, a) {
  var i = e.join("."),
    s = n
      .map(function (c, f) {
        var g = c.validator,
          b = j(j({}, c), {}, { ruleIndex: f });
        return (
          g &&
            (b.validator = function (h, p, m) {
              var y = !1,
                v = function () {
                  for (var $ = arguments.length, S = new Array($), O = 0; O < $; O++) S[O] = arguments[O];
                  Promise.resolve().then(function () {
                    (Se(!y, "Your validator function has already return a promise. `callback` will be ignored."),
                      y || m.apply(void 0, S));
                  });
                },
                C = g(h, p, v);
              ((y = C && typeof C.then == "function" && typeof C.catch == "function"),
                Se(y, "`callback` is deprecated. Please return a promise instead."),
                y &&
                  C.then(function () {
                    m();
                  }).catch(function (w) {
                    m(w || " ");
                  }));
            }),
          b
        );
      })
      .sort(function (c, f) {
        var g = c.warningOnly,
          b = c.ruleIndex,
          h = f.warningOnly,
          p = f.ruleIndex;
        return !!g == !!h ? b - p : g ? 1 : -1;
      }),
    l;
  if (r === !0)
    l = new Promise(
      (function () {
        var c = Ke(
          be().mark(function f(g, b) {
            var h, p, m;
            return be().wrap(function (v) {
              for (;;)
                switch ((v.prev = v.next)) {
                  case 0:
                    h = 0;
                  case 1:
                    if (!(h < s.length)) {
                      v.next = 12;
                      break;
                    }
                    return ((p = s[h]), (v.next = 5), Wt(i, t, p, o, a));
                  case 5:
                    if (((m = v.sent), !m.length)) {
                      v.next = 9;
                      break;
                    }
                    return (b([{ errors: m, rule: p }]), v.abrupt("return"));
                  case 9:
                    ((h += 1), (v.next = 1));
                    break;
                  case 12:
                    g([]);
                  case 13:
                  case "end":
                    return v.stop();
                }
            }, f);
          }),
        );
        return function (f, g) {
          return c.apply(this, arguments);
        };
      })(),
    );
  else {
    var u = s.map(function (c) {
      return Wt(i, t, c, o, a).then(function (f) {
        return { errors: f, rule: c };
      });
    });
    l = (r ? Di(u) : zi(u)).then(function (c) {
      return Promise.reject(c);
    });
  }
  return (
    l.catch(function (c) {
      return c;
    }),
    l
  );
}
function zi(e) {
  return Gt.apply(this, arguments);
}
function Gt() {
  return (
    (Gt = Ke(
      be().mark(function e(t) {
        return be().wrap(function (o) {
          for (;;)
            switch ((o.prev = o.next)) {
              case 0:
                return o.abrupt(
                  "return",
                  Promise.all(t).then(function (r) {
                    var a,
                      i = (a = []).concat.apply(a, B(r));
                    return i;
                  }),
                );
              case 1:
              case "end":
                return o.stop();
            }
        }, e);
      }),
    )),
    Gt.apply(this, arguments)
  );
}
function Di(e) {
  return Ut.apply(this, arguments);
}
function Ut() {
  return (
    (Ut = Ke(
      be().mark(function e(t) {
        var n;
        return be().wrap(function (r) {
          for (;;)
            switch ((r.prev = r.next)) {
              case 0:
                return (
                  (n = 0),
                  r.abrupt(
                    "return",
                    new Promise(function (a) {
                      t.forEach(function (i) {
                        i.then(function (s) {
                          (s.errors.length && a([s]), (n += 1), n === t.length && a([]));
                        });
                      });
                    }),
                  )
                );
              case 2:
              case "end":
                return r.stop();
            }
        }, e);
      }),
    )),
    Ut.apply(this, arguments)
  );
}
function Z(e) {
  return Lt(e);
}
function zn(e, t) {
  var n = {};
  return (
    t.forEach(function (o) {
      var r = Oe(e, o);
      n = $e(n, o, r);
    }),
    n
  );
}
function He(e, t) {
  var n = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : !1;
  return (
    e &&
    e.some(function (o) {
      return jr(t, o, n);
    })
  );
}
function jr(e, t) {
  var n = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : !1;
  return !e || !t || (!n && e.length !== t.length)
    ? !1
    : t.every(function (o, r) {
        return e[r] === o;
      });
}
function _i(e, t) {
  if (e === t) return !0;
  if ((!e && t) || (e && !t) || !e || !t || J(e) !== "object" || J(t) !== "object") return !1;
  var n = Object.keys(e),
    o = Object.keys(t),
    r = new Set([].concat(n, o));
  return B(r).every(function (a) {
    var i = e[a],
      s = t[a];
    return typeof i == "function" && typeof s == "function" ? !0 : i === s;
  });
}
function Wi(e) {
  var t = arguments.length <= 1 ? void 0 : arguments[1];
  return t && t.target && J(t.target) === "object" && e in t.target ? t.target[e] : t;
}
function Dn(e, t, n) {
  var o = e.length;
  if (t < 0 || t >= o || n < 0 || n >= o) return e;
  var r = e[t],
    a = t - n;
  return a > 0
    ? [].concat(B(e.slice(0, n)), [r], B(e.slice(n, t)), B(e.slice(t + 1, o)))
    : a < 0
      ? [].concat(B(e.slice(0, t)), B(e.slice(t + 1, n + 1)), [r], B(e.slice(n + 1, o)))
      : e;
}
var qi = ["name"],
  ue = [];
function jt(e, t, n, o, r, a) {
  return typeof e == "function" ? e(t, n, "source" in a ? { source: a.source } : {}) : o !== r;
}
var an = (function (e) {
  Yt(n, e);
  var t = Qt(n);
  function n(o) {
    var r;
    if (
      (je(this, n),
      (r = t.call(this, o)),
      x(A(r), "state", { resetCount: 0 }),
      x(A(r), "cancelRegisterFunc", null),
      x(A(r), "mounted", !1),
      x(A(r), "touched", !1),
      x(A(r), "dirty", !1),
      x(A(r), "validatePromise", void 0),
      x(A(r), "prevValidating", void 0),
      x(A(r), "errors", ue),
      x(A(r), "warnings", ue),
      x(A(r), "cancelRegister", function () {
        var l = r.props,
          u = l.preserve,
          c = l.isListField,
          f = l.name;
        (r.cancelRegisterFunc && r.cancelRegisterFunc(c, u, Z(f)), (r.cancelRegisterFunc = null));
      }),
      x(A(r), "getNamePath", function () {
        var l = r.props,
          u = l.name,
          c = l.fieldContext,
          f = c.prefixName,
          g = f === void 0 ? [] : f;
        return u !== void 0 ? [].concat(B(g), B(u)) : [];
      }),
      x(A(r), "getRules", function () {
        var l = r.props,
          u = l.rules,
          c = u === void 0 ? [] : u,
          f = l.fieldContext;
        return c.map(function (g) {
          return typeof g == "function" ? g(f) : g;
        });
      }),
      x(A(r), "refresh", function () {
        r.mounted &&
          r.setState(function (l) {
            var u = l.resetCount;
            return { resetCount: u + 1 };
          });
      }),
      x(A(r), "metaCache", null),
      x(A(r), "triggerMetaEvent", function (l) {
        var u = r.props.onMetaChange;
        if (u) {
          var c = j(j({}, r.getMeta()), {}, { destroy: l });
          (Cn(r.metaCache, c) || u(c), (r.metaCache = c));
        } else r.metaCache = null;
      }),
      x(A(r), "onStoreChange", function (l, u, c) {
        var f = r.props,
          g = f.shouldUpdate,
          b = f.dependencies,
          h = b === void 0 ? [] : b,
          p = f.onReset,
          m = c.store,
          y = r.getNamePath(),
          v = r.getValue(l),
          C = r.getValue(m),
          w = u && He(u, y);
        switch (
          (c.type === "valueUpdate" &&
            c.source === "external" &&
            !Cn(v, C) &&
            ((r.touched = !0),
            (r.dirty = !0),
            (r.validatePromise = null),
            (r.errors = ue),
            (r.warnings = ue),
            r.triggerMetaEvent()),
          c.type)
        ) {
          case "reset":
            if (!u || w) {
              ((r.touched = !1),
                (r.dirty = !1),
                (r.validatePromise = void 0),
                (r.errors = ue),
                (r.warnings = ue),
                r.triggerMetaEvent(),
                p?.(),
                r.refresh());
              return;
            }
            break;
          case "remove": {
            if (g && jt(g, l, m, v, C, c)) {
              r.reRender();
              return;
            }
            break;
          }
          case "setField": {
            var $ = c.data;
            if (w) {
              ("touched" in $ && (r.touched = $.touched),
                "validating" in $ &&
                  !("originRCField" in $) &&
                  (r.validatePromise = $.validating ? Promise.resolve([]) : null),
                "errors" in $ && (r.errors = $.errors || ue),
                "warnings" in $ && (r.warnings = $.warnings || ue),
                (r.dirty = !0),
                r.triggerMetaEvent(),
                r.reRender());
              return;
            } else if ("value" in $ && He(u, y, !0)) {
              r.reRender();
              return;
            }
            if (g && !y.length && jt(g, l, m, v, C, c)) {
              r.reRender();
              return;
            }
            break;
          }
          case "dependenciesUpdate": {
            var S = h.map(Z);
            if (
              S.some(function (O) {
                return He(c.relatedFields, O);
              })
            ) {
              r.reRender();
              return;
            }
            break;
          }
          default:
            if (w || ((!h.length || y.length || g) && jt(g, l, m, v, C, c))) {
              r.reRender();
              return;
            }
            break;
        }
        g === !0 && r.reRender();
      }),
      x(A(r), "validateRules", function (l) {
        var u = r.getNamePath(),
          c = r.getValue(),
          f = l || {},
          g = f.triggerName,
          b = f.validateOnly,
          h = b === void 0 ? !1 : b,
          p = Promise.resolve().then(
            Ke(
              be().mark(function m() {
                var y, v, C, w, $, S, O;
                return be().wrap(function (F) {
                  for (;;)
                    switch ((F.prev = F.next)) {
                      case 0:
                        if (r.mounted) {
                          F.next = 2;
                          break;
                        }
                        return F.abrupt("return", []);
                      case 2:
                        if (
                          ((y = r.props),
                          (v = y.validateFirst),
                          (C = v === void 0 ? !1 : v),
                          (w = y.messageVariables),
                          ($ = y.validateDebounce),
                          (S = r.getRules()),
                          g &&
                            (S = S.filter(function (P) {
                              return P;
                            }).filter(function (P) {
                              var T = P.validateTrigger;
                              if (!T) return !0;
                              var R = Lt(T);
                              return R.includes(g);
                            })),
                          !($ && g))
                        ) {
                          F.next = 10;
                          break;
                        }
                        return (
                          (F.next = 8),
                          new Promise(function (P) {
                            setTimeout(P, $);
                          })
                        );
                      case 8:
                        if (r.validatePromise === p) {
                          F.next = 10;
                          break;
                        }
                        return F.abrupt("return", []);
                      case 10:
                        return (
                          (O = Ai(u, c, S, l, C, w)),
                          O.catch(function (P) {
                            return P;
                          }).then(function () {
                            var P = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : ue;
                            if (r.validatePromise === p) {
                              var T;
                              r.validatePromise = null;
                              var R = [],
                                N = [];
                              ((T = P.forEach) === null ||
                                T === void 0 ||
                                T.call(P, function (M) {
                                  var z = M.rule.warningOnly,
                                    H = M.errors,
                                    G = H === void 0 ? ue : H;
                                  z ? N.push.apply(N, B(G)) : R.push.apply(R, B(G));
                                }),
                                (r.errors = R),
                                (r.warnings = N),
                                r.triggerMetaEvent(),
                                r.reRender());
                            }
                          }),
                          F.abrupt("return", O)
                        );
                      case 13:
                      case "end":
                        return F.stop();
                    }
                }, m);
              }),
            ),
          );
        return (
          h ||
            ((r.validatePromise = p),
            (r.dirty = !0),
            (r.errors = ue),
            (r.warnings = ue),
            r.triggerMetaEvent(),
            r.reRender()),
          p
        );
      }),
      x(A(r), "isFieldValidating", function () {
        return !!r.validatePromise;
      }),
      x(A(r), "isFieldTouched", function () {
        return r.touched;
      }),
      x(A(r), "isFieldDirty", function () {
        if (r.dirty || r.props.initialValue !== void 0) return !0;
        var l = r.props.fieldContext,
          u = l.getInternalHooks(Pe),
          c = u.getInitialValue;
        return c(r.getNamePath()) !== void 0;
      }),
      x(A(r), "getErrors", function () {
        return r.errors;
      }),
      x(A(r), "getWarnings", function () {
        return r.warnings;
      }),
      x(A(r), "isListField", function () {
        return r.props.isListField;
      }),
      x(A(r), "isList", function () {
        return r.props.isList;
      }),
      x(A(r), "isPreserve", function () {
        return r.props.preserve;
      }),
      x(A(r), "getMeta", function () {
        r.prevValidating = r.isFieldValidating();
        var l = {
          touched: r.isFieldTouched(),
          validating: r.prevValidating,
          errors: r.errors,
          warnings: r.warnings,
          name: r.getNamePath(),
          validated: r.validatePromise === null,
        };
        return l;
      }),
      x(A(r), "getOnlyChild", function (l) {
        if (typeof l == "function") {
          var u = r.getMeta();
          return j(j({}, r.getOnlyChild(l(r.getControlled(), u, r.props.fieldContext))), {}, { isFunction: !0 });
        }
        var c = Vo(l);
        return c.length !== 1 || !d.isValidElement(c[0])
          ? { child: c, isFunction: !1 }
          : { child: c[0], isFunction: !1 };
      }),
      x(A(r), "getValue", function (l) {
        var u = r.props.fieldContext.getFieldsValue,
          c = r.getNamePath();
        return Oe(l || u(!0), c);
      }),
      x(A(r), "getControlled", function () {
        var l = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {},
          u = r.props,
          c = u.name,
          f = u.trigger,
          g = u.validateTrigger,
          b = u.getValueFromEvent,
          h = u.normalize,
          p = u.valuePropName,
          m = u.getValueProps,
          y = u.fieldContext,
          v = g !== void 0 ? g : y.validateTrigger,
          C = r.getNamePath(),
          w = y.getInternalHooks,
          $ = y.getFieldsValue,
          S = w(Pe),
          O = S.dispatch,
          I = r.getValue(),
          F =
            m ||
            function (M) {
              return x({}, p, M);
            },
          P = l[f],
          T = c !== void 0 ? F(I) : {},
          R = j(j({}, l), T);
        R[f] = function () {
          ((r.touched = !0), (r.dirty = !0), r.triggerMetaEvent());
          for (var M, z = arguments.length, H = new Array(z), G = 0; G < z; G++) H[G] = arguments[G];
          (b ? (M = b.apply(void 0, H)) : (M = Wi.apply(void 0, [p].concat(H))),
            h && (M = h(M, I, $(!0))),
            M !== I && O({ type: "updateValue", namePath: C, value: M }),
            P && P.apply(void 0, H));
        };
        var N = Lt(v || []);
        return (
          N.forEach(function (M) {
            var z = R[M];
            R[M] = function () {
              z && z.apply(void 0, arguments);
              var H = r.props.rules;
              H && H.length && O({ type: "validateField", namePath: C, triggerName: M });
            };
          }),
          R
        );
      }),
      o.fieldContext)
    ) {
      var a = o.fieldContext.getInternalHooks,
        i = a(Pe),
        s = i.initEntityValue;
      s(A(r));
    }
    return r;
  }
  return (
    Re(n, [
      {
        key: "componentDidMount",
        value: function () {
          var r = this.props,
            a = r.shouldUpdate,
            i = r.fieldContext;
          if (((this.mounted = !0), i)) {
            var s = i.getInternalHooks,
              l = s(Pe),
              u = l.registerField;
            this.cancelRegisterFunc = u(this);
          }
          a === !0 && this.reRender();
        },
      },
      {
        key: "componentWillUnmount",
        value: function () {
          (this.cancelRegister(), this.triggerMetaEvent(!0), (this.mounted = !1));
        },
      },
      {
        key: "reRender",
        value: function () {
          this.mounted && this.forceUpdate();
        },
      },
      {
        key: "render",
        value: function () {
          var r = this.state.resetCount,
            a = this.props.children,
            i = this.getOnlyChild(a),
            s = i.child,
            l = i.isFunction,
            u;
          return (
            l
              ? (u = s)
              : d.isValidElement(s)
                ? (u = d.cloneElement(s, this.getControlled(s.props)))
                : (Se(!s, "`children` of Field is not validate ReactElement."), (u = s)),
            d.createElement(d.Fragment, { key: r }, u)
          );
        },
      },
    ]),
    n
  );
})(d.Component);
x(an, "contextType", Ae);
x(an, "defaultProps", { trigger: "onChange", valuePropName: "value" });
function Rr(e) {
  var t,
    n = e.name,
    o = Ze(e, qi),
    r = d.useContext(Ae),
    a = d.useContext(it),
    i = n !== void 0 ? Z(n) : void 0,
    s = (t = o.isListField) !== null && t !== void 0 ? t : !!a,
    l = "keep";
  return (
    s || (l = "_".concat((i || []).join("_"))),
    d.createElement(an, pe({ key: l, name: i, isListField: s }, o, { fieldContext: r }))
  );
}
function Gi(e) {
  var t = e.name,
    n = e.initialValue,
    o = e.children,
    r = e.rules,
    a = e.validateTrigger,
    i = e.isListField,
    s = d.useContext(Ae),
    l = d.useContext(it),
    u = d.useRef({ keys: [], id: 0 }),
    c = u.current,
    f = d.useMemo(
      function () {
        var p = Z(s.prefixName) || [];
        return [].concat(B(p), B(Z(t)));
      },
      [s.prefixName, t],
    ),
    g = d.useMemo(
      function () {
        return j(j({}, s), {}, { prefixName: f });
      },
      [s, f],
    ),
    b = d.useMemo(
      function () {
        return {
          getKey: function (m) {
            var y = f.length,
              v = m[y];
            return [c.keys[v], m.slice(y + 1)];
          },
        };
      },
      [f],
    );
  if (typeof o != "function") return (Se(!1, "Form.List only accepts function as children."), null);
  var h = function (m, y, v) {
    var C = v.source;
    return C === "internal" ? !1 : m !== y;
  };
  return d.createElement(
    it.Provider,
    { value: b },
    d.createElement(
      Ae.Provider,
      { value: g },
      d.createElement(
        Rr,
        { name: [], shouldUpdate: h, rules: r, validateTrigger: a, initialValue: n, isList: !0, isListField: i ?? !!l },
        function (p, m) {
          var y = p.value,
            v = y === void 0 ? [] : y,
            C = p.onChange,
            w = s.getFieldValue,
            $ = function () {
              var F = w(f || []);
              return F || [];
            },
            S = {
              add: function (F, P) {
                var T = $();
                (P >= 0 && P <= T.length
                  ? ((c.keys = [].concat(B(c.keys.slice(0, P)), [c.id], B(c.keys.slice(P)))),
                    C([].concat(B(T.slice(0, P)), [F], B(T.slice(P)))))
                  : ((c.keys = [].concat(B(c.keys), [c.id])), C([].concat(B(T), [F]))),
                  (c.id += 1));
              },
              remove: function (F) {
                var P = $(),
                  T = new Set(Array.isArray(F) ? F : [F]);
                T.size <= 0 ||
                  ((c.keys = c.keys.filter(function (R, N) {
                    return !T.has(N);
                  })),
                  C(
                    P.filter(function (R, N) {
                      return !T.has(N);
                    }),
                  ));
              },
              move: function (F, P) {
                if (F !== P) {
                  var T = $();
                  F < 0 || F >= T.length || P < 0 || P >= T.length || ((c.keys = Dn(c.keys, F, P)), C(Dn(T, F, P)));
                }
              },
            },
            O = v || [];
          return (
            Array.isArray(O) || (O = []),
            o(
              O.map(function (I, F) {
                var P = c.keys[F];
                return (
                  P === void 0 && ((c.keys[F] = c.id), (P = c.keys[F]), (c.id += 1)),
                  { name: F, key: P, isListField: !0 }
                );
              }),
              S,
              m,
            )
          );
        },
      ),
    ),
  );
}
function Ui(e) {
  var t = !1,
    n = e.length,
    o = [];
  return e.length
    ? new Promise(function (r, a) {
        e.forEach(function (i, s) {
          i.catch(function (l) {
            return ((t = !0), l);
          }).then(function (l) {
            ((n -= 1), (o[s] = l), !(n > 0) && (t && a(o), r(o)));
          });
        });
      })
    : Promise.resolve([]);
}
var Tr = "__@field_split__";
function Rt(e) {
  return e
    .map(function (t) {
      return "".concat(J(t), ":").concat(t);
    })
    .join(Tr);
}
var Me = (function () {
    function e() {
      (je(this, e), x(this, "kvs", new Map()));
    }
    return (
      Re(e, [
        {
          key: "set",
          value: function (n, o) {
            this.kvs.set(Rt(n), o);
          },
        },
        {
          key: "get",
          value: function (n) {
            return this.kvs.get(Rt(n));
          },
        },
        {
          key: "update",
          value: function (n, o) {
            var r = this.get(n),
              a = o(r);
            a ? this.set(n, a) : this.delete(n);
          },
        },
        {
          key: "delete",
          value: function (n) {
            this.kvs.delete(Rt(n));
          },
        },
        {
          key: "map",
          value: function (n) {
            return B(this.kvs.entries()).map(function (o) {
              var r = we(o, 2),
                a = r[0],
                i = r[1],
                s = a.split(Tr);
              return n({
                key: s.map(function (l) {
                  var u = l.match(/^([^:]*):(.*)$/),
                    c = we(u, 3),
                    f = c[1],
                    g = c[2];
                  return f === "number" ? Number(g) : g;
                }),
                value: i,
              });
            });
          },
        },
        {
          key: "toJSON",
          value: function () {
            var n = {};
            return (
              this.map(function (o) {
                var r = o.key,
                  a = o.value;
                return ((n[r.join(".")] = a), null);
              }),
              n
            );
          },
        },
      ]),
      e
    );
  })(),
  ki = ["name"],
  Zi = Re(function e(t) {
    var n = this;
    (je(this, e),
      x(this, "formHooked", !1),
      x(this, "forceRootUpdate", void 0),
      x(this, "subscribable", !0),
      x(this, "store", {}),
      x(this, "fieldEntities", []),
      x(this, "initialValues", {}),
      x(this, "callbacks", {}),
      x(this, "validateMessages", null),
      x(this, "preserve", null),
      x(this, "lastValidatePromise", null),
      x(this, "getForm", function () {
        return {
          getFieldValue: n.getFieldValue,
          getFieldsValue: n.getFieldsValue,
          getFieldError: n.getFieldError,
          getFieldWarning: n.getFieldWarning,
          getFieldsError: n.getFieldsError,
          isFieldsTouched: n.isFieldsTouched,
          isFieldTouched: n.isFieldTouched,
          isFieldValidating: n.isFieldValidating,
          isFieldsValidating: n.isFieldsValidating,
          resetFields: n.resetFields,
          setFields: n.setFields,
          setFieldValue: n.setFieldValue,
          setFieldsValue: n.setFieldsValue,
          validateFields: n.validateFields,
          submit: n.submit,
          _init: !0,
          getInternalHooks: n.getInternalHooks,
        };
      }),
      x(this, "getInternalHooks", function (o) {
        return o === Pe
          ? ((n.formHooked = !0),
            {
              dispatch: n.dispatch,
              initEntityValue: n.initEntityValue,
              registerField: n.registerField,
              useSubscribe: n.useSubscribe,
              setInitialValues: n.setInitialValues,
              destroyForm: n.destroyForm,
              setCallbacks: n.setCallbacks,
              setValidateMessages: n.setValidateMessages,
              getFields: n.getFields,
              setPreserve: n.setPreserve,
              getInitialValue: n.getInitialValue,
              registerWatch: n.registerWatch,
            })
          : (Se(!1, "`getInternalHooks` is internal usage. Should not call directly."), null);
      }),
      x(this, "useSubscribe", function (o) {
        n.subscribable = o;
      }),
      x(this, "prevWithoutPreserves", null),
      x(this, "setInitialValues", function (o, r) {
        if (((n.initialValues = o || {}), r)) {
          var a,
            i = qe(o, n.store);
          ((a = n.prevWithoutPreserves) === null ||
            a === void 0 ||
            a.map(function (s) {
              var l = s.key;
              i = $e(i, l, Oe(o, l));
            }),
            (n.prevWithoutPreserves = null),
            n.updateStore(i));
        }
      }),
      x(this, "destroyForm", function (o) {
        if (o) n.updateStore({});
        else {
          var r = new Me();
          (n.getFieldEntities(!0).forEach(function (a) {
            n.isMergedPreserve(a.isPreserve()) || r.set(a.getNamePath(), !0);
          }),
            (n.prevWithoutPreserves = r));
        }
      }),
      x(this, "getInitialValue", function (o) {
        var r = Oe(n.initialValues, o);
        return o.length ? qe(r) : r;
      }),
      x(this, "setCallbacks", function (o) {
        n.callbacks = o;
      }),
      x(this, "setValidateMessages", function (o) {
        n.validateMessages = o;
      }),
      x(this, "setPreserve", function (o) {
        n.preserve = o;
      }),
      x(this, "watchList", []),
      x(this, "registerWatch", function (o) {
        return (
          n.watchList.push(o),
          function () {
            n.watchList = n.watchList.filter(function (r) {
              return r !== o;
            });
          }
        );
      }),
      x(this, "notifyWatch", function () {
        var o = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : [];
        if (n.watchList.length) {
          var r = n.getFieldsValue(),
            a = n.getFieldsValue(!0);
          n.watchList.forEach(function (i) {
            i(r, a, o);
          });
        }
      }),
      x(this, "timeoutId", null),
      x(this, "warningUnhooked", function () {}),
      x(this, "updateStore", function (o) {
        n.store = o;
      }),
      x(this, "getFieldEntities", function () {
        var o = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : !1;
        return o
          ? n.fieldEntities.filter(function (r) {
              return r.getNamePath().length;
            })
          : n.fieldEntities;
      }),
      x(this, "getFieldsMap", function () {
        var o = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : !1,
          r = new Me();
        return (
          n.getFieldEntities(o).forEach(function (a) {
            var i = a.getNamePath();
            r.set(i, a);
          }),
          r
        );
      }),
      x(this, "getFieldEntitiesForNamePathList", function (o) {
        if (!o) return n.getFieldEntities(!0);
        var r = n.getFieldsMap(!0);
        return o.map(function (a) {
          var i = Z(a);
          return r.get(i) || { INVALIDATE_NAME_PATH: Z(a) };
        });
      }),
      x(this, "getFieldsValue", function (o, r) {
        n.warningUnhooked();
        var a, i, s;
        if (
          (o === !0 || Array.isArray(o)
            ? ((a = o), (i = r))
            : o && J(o) === "object" && ((s = o.strict), (i = o.filter)),
          a === !0 && !i)
        )
          return n.store;
        var l = n.getFieldEntitiesForNamePathList(Array.isArray(a) ? a : null),
          u = [];
        return (
          l.forEach(function (c) {
            var f,
              g,
              b = "INVALIDATE_NAME_PATH" in c ? c.INVALIDATE_NAME_PATH : c.getNamePath();
            if (s) {
              var h, p;
              if ((h = (p = c).isList) !== null && h !== void 0 && h.call(p)) return;
            } else if (!a && (f = (g = c).isListField) !== null && f !== void 0 && f.call(g)) return;
            if (!i) u.push(b);
            else {
              var m = "getMeta" in c ? c.getMeta() : null;
              i(m) && u.push(b);
            }
          }),
          zn(n.store, u.map(Z))
        );
      }),
      x(this, "getFieldValue", function (o) {
        n.warningUnhooked();
        var r = Z(o);
        return Oe(n.store, r);
      }),
      x(this, "getFieldsError", function (o) {
        n.warningUnhooked();
        var r = n.getFieldEntitiesForNamePathList(o);
        return r.map(function (a, i) {
          return a && !("INVALIDATE_NAME_PATH" in a)
            ? { name: a.getNamePath(), errors: a.getErrors(), warnings: a.getWarnings() }
            : { name: Z(o[i]), errors: [], warnings: [] };
        });
      }),
      x(this, "getFieldError", function (o) {
        n.warningUnhooked();
        var r = Z(o),
          a = n.getFieldsError([r])[0];
        return a.errors;
      }),
      x(this, "getFieldWarning", function (o) {
        n.warningUnhooked();
        var r = Z(o),
          a = n.getFieldsError([r])[0];
        return a.warnings;
      }),
      x(this, "isFieldsTouched", function () {
        n.warningUnhooked();
        for (var o = arguments.length, r = new Array(o), a = 0; a < o; a++) r[a] = arguments[a];
        var i = r[0],
          s = r[1],
          l,
          u = !1;
        r.length === 0
          ? (l = null)
          : r.length === 1
            ? Array.isArray(i)
              ? ((l = i.map(Z)), (u = !1))
              : ((l = null), (u = i))
            : ((l = i.map(Z)), (u = s));
        var c = n.getFieldEntities(!0),
          f = function (m) {
            return m.isFieldTouched();
          };
        if (!l)
          return u
            ? c.every(function (p) {
                return f(p) || p.isList();
              })
            : c.some(f);
        var g = new Me();
        (l.forEach(function (p) {
          g.set(p, []);
        }),
          c.forEach(function (p) {
            var m = p.getNamePath();
            l.forEach(function (y) {
              y.every(function (v, C) {
                return m[C] === v;
              }) &&
                g.update(y, function (v) {
                  return [].concat(B(v), [p]);
                });
            });
          }));
        var b = function (m) {
            return m.some(f);
          },
          h = g.map(function (p) {
            var m = p.value;
            return m;
          });
        return u ? h.every(b) : h.some(b);
      }),
      x(this, "isFieldTouched", function (o) {
        return (n.warningUnhooked(), n.isFieldsTouched([o]));
      }),
      x(this, "isFieldsValidating", function (o) {
        n.warningUnhooked();
        var r = n.getFieldEntities();
        if (!o)
          return r.some(function (i) {
            return i.isFieldValidating();
          });
        var a = o.map(Z);
        return r.some(function (i) {
          var s = i.getNamePath();
          return He(a, s) && i.isFieldValidating();
        });
      }),
      x(this, "isFieldValidating", function (o) {
        return (n.warningUnhooked(), n.isFieldsValidating([o]));
      }),
      x(this, "resetWithFieldInitialValue", function () {
        var o = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {},
          r = new Me(),
          a = n.getFieldEntities(!0);
        a.forEach(function (l) {
          var u = l.props.initialValue,
            c = l.getNamePath();
          if (u !== void 0) {
            var f = r.get(c) || new Set();
            (f.add({ entity: l, value: u }), r.set(c, f));
          }
        });
        var i = function (u) {
            u.forEach(function (c) {
              var f = c.props.initialValue;
              if (f !== void 0) {
                var g = c.getNamePath(),
                  b = n.getInitialValue(g);
                if (b !== void 0)
                  Se(
                    !1,
                    "Form already set 'initialValues' with path '".concat(
                      g.join("."),
                      "'. Field can not overwrite it.",
                    ),
                  );
                else {
                  var h = r.get(g);
                  if (h && h.size > 1)
                    Se(
                      !1,
                      "Multiple Field with path '".concat(
                        g.join("."),
                        "' set 'initialValue'. Can not decide which one to pick.",
                      ),
                    );
                  else if (h) {
                    var p = n.getFieldValue(g),
                      m = c.isListField();
                    !m && (!o.skipExist || p === void 0) && n.updateStore($e(n.store, g, B(h)[0].value));
                  }
                }
              }
            });
          },
          s;
        (o.entities
          ? (s = o.entities)
          : o.namePathList
            ? ((s = []),
              o.namePathList.forEach(function (l) {
                var u = r.get(l);
                if (u) {
                  var c;
                  (c = s).push.apply(
                    c,
                    B(
                      B(u).map(function (f) {
                        return f.entity;
                      }),
                    ),
                  );
                }
              }))
            : (s = a),
          i(s));
      }),
      x(this, "resetFields", function (o) {
        n.warningUnhooked();
        var r = n.store;
        if (!o) {
          (n.updateStore(qe(n.initialValues)),
            n.resetWithFieldInitialValue(),
            n.notifyObservers(r, null, { type: "reset" }),
            n.notifyWatch());
          return;
        }
        var a = o.map(Z);
        (a.forEach(function (i) {
          var s = n.getInitialValue(i);
          n.updateStore($e(n.store, i, s));
        }),
          n.resetWithFieldInitialValue({ namePathList: a }),
          n.notifyObservers(r, a, { type: "reset" }),
          n.notifyWatch(a));
      }),
      x(this, "setFields", function (o) {
        n.warningUnhooked();
        var r = n.store,
          a = [];
        (o.forEach(function (i) {
          var s = i.name,
            l = Ze(i, ki),
            u = Z(s);
          (a.push(u),
            "value" in l && n.updateStore($e(n.store, u, l.value)),
            n.notifyObservers(r, [u], { type: "setField", data: i }));
        }),
          n.notifyWatch(a));
      }),
      x(this, "getFields", function () {
        var o = n.getFieldEntities(!0),
          r = o.map(function (a) {
            var i = a.getNamePath(),
              s = a.getMeta(),
              l = j(j({}, s), {}, { name: i, value: n.getFieldValue(i) });
            return (Object.defineProperty(l, "originRCField", { value: !0 }), l);
          });
        return r;
      }),
      x(this, "initEntityValue", function (o) {
        var r = o.props.initialValue;
        if (r !== void 0) {
          var a = o.getNamePath(),
            i = Oe(n.store, a);
          i === void 0 && n.updateStore($e(n.store, a, r));
        }
      }),
      x(this, "isMergedPreserve", function (o) {
        var r = o !== void 0 ? o : n.preserve;
        return r ?? !0;
      }),
      x(this, "registerField", function (o) {
        n.fieldEntities.push(o);
        var r = o.getNamePath();
        if ((n.notifyWatch([r]), o.props.initialValue !== void 0)) {
          var a = n.store;
          (n.resetWithFieldInitialValue({ entities: [o], skipExist: !0 }),
            n.notifyObservers(a, [o.getNamePath()], { type: "valueUpdate", source: "internal" }));
        }
        return function (i, s) {
          var l = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : [];
          if (
            ((n.fieldEntities = n.fieldEntities.filter(function (f) {
              return f !== o;
            })),
            !n.isMergedPreserve(s) && (!i || l.length > 1))
          ) {
            var u = i ? void 0 : n.getInitialValue(r);
            if (
              r.length &&
              n.getFieldValue(r) !== u &&
              n.fieldEntities.every(function (f) {
                return !jr(f.getNamePath(), r);
              })
            ) {
              var c = n.store;
              (n.updateStore($e(c, r, u, !0)),
                n.notifyObservers(c, [r], { type: "remove" }),
                n.triggerDependenciesUpdate(c, r));
            }
          }
          n.notifyWatch([r]);
        };
      }),
      x(this, "dispatch", function (o) {
        switch (o.type) {
          case "updateValue": {
            var r = o.namePath,
              a = o.value;
            n.updateValue(r, a);
            break;
          }
          case "validateField": {
            var i = o.namePath,
              s = o.triggerName;
            n.validateFields([i], { triggerName: s });
            break;
          }
        }
      }),
      x(this, "notifyObservers", function (o, r, a) {
        if (n.subscribable) {
          var i = j(j({}, a), {}, { store: n.getFieldsValue(!0) });
          n.getFieldEntities().forEach(function (s) {
            var l = s.onStoreChange;
            l(o, r, i);
          });
        } else n.forceRootUpdate();
      }),
      x(this, "triggerDependenciesUpdate", function (o, r) {
        var a = n.getDependencyChildrenFields(r);
        return (
          a.length && n.validateFields(a),
          n.notifyObservers(o, a, { type: "dependenciesUpdate", relatedFields: [r].concat(B(a)) }),
          a
        );
      }),
      x(this, "updateValue", function (o, r) {
        var a = Z(o),
          i = n.store;
        (n.updateStore($e(n.store, a, r)),
          n.notifyObservers(i, [a], { type: "valueUpdate", source: "internal" }),
          n.notifyWatch([a]));
        var s = n.triggerDependenciesUpdate(i, a),
          l = n.callbacks.onValuesChange;
        if (l) {
          var u = zn(n.store, [a]);
          l(u, n.getFieldsValue());
        }
        n.triggerOnFieldsChange([a].concat(B(s)));
      }),
      x(this, "setFieldsValue", function (o) {
        n.warningUnhooked();
        var r = n.store;
        if (o) {
          var a = qe(n.store, o);
          n.updateStore(a);
        }
        (n.notifyObservers(r, null, { type: "valueUpdate", source: "external" }), n.notifyWatch());
      }),
      x(this, "setFieldValue", function (o, r) {
        n.setFields([{ name: o, value: r, errors: [], warnings: [] }]);
      }),
      x(this, "getDependencyChildrenFields", function (o) {
        var r = new Set(),
          a = [],
          i = new Me();
        n.getFieldEntities().forEach(function (l) {
          var u = l.props.dependencies;
          (u || []).forEach(function (c) {
            var f = Z(c);
            i.update(f, function () {
              var g = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : new Set();
              return (g.add(l), g);
            });
          });
        });
        var s = function l(u) {
          var c = i.get(u) || new Set();
          c.forEach(function (f) {
            if (!r.has(f)) {
              r.add(f);
              var g = f.getNamePath();
              f.isFieldDirty() && g.length && (a.push(g), l(g));
            }
          });
        };
        return (s(o), a);
      }),
      x(this, "triggerOnFieldsChange", function (o, r) {
        var a = n.callbacks.onFieldsChange;
        if (a) {
          var i = n.getFields();
          if (r) {
            var s = new Me();
            (r.forEach(function (u) {
              var c = u.name,
                f = u.errors;
              s.set(c, f);
            }),
              i.forEach(function (u) {
                u.errors = s.get(u.name) || u.errors;
              }));
          }
          var l = i.filter(function (u) {
            var c = u.name;
            return He(o, c);
          });
          l.length && a(l, i);
        }
      }),
      x(this, "validateFields", function (o, r) {
        n.warningUnhooked();
        var a, i;
        Array.isArray(o) || typeof o == "string" || typeof r == "string" ? ((a = o), (i = r)) : (i = o);
        var s = !!a,
          l = s ? a.map(Z) : [],
          u = [],
          c = String(Date.now()),
          f = new Set(),
          g = i || {},
          b = g.recursive,
          h = g.dirty;
        n.getFieldEntities(!0).forEach(function (v) {
          if ((s || l.push(v.getNamePath()), !(!v.props.rules || !v.props.rules.length) && !(h && !v.isFieldDirty()))) {
            var C = v.getNamePath();
            if ((f.add(C.join(c)), !s || He(l, C, b))) {
              var w = v.validateRules(j({ validateMessages: j(j({}, Ir), n.validateMessages) }, i));
              u.push(
                w
                  .then(function () {
                    return { name: C, errors: [], warnings: [] };
                  })
                  .catch(function ($) {
                    var S,
                      O = [],
                      I = [];
                    return (
                      (S = $.forEach) === null ||
                        S === void 0 ||
                        S.call($, function (F) {
                          var P = F.rule.warningOnly,
                            T = F.errors;
                          P ? I.push.apply(I, B(T)) : O.push.apply(O, B(T));
                        }),
                      O.length
                        ? Promise.reject({ name: C, errors: O, warnings: I })
                        : { name: C, errors: O, warnings: I }
                    );
                  }),
              );
            }
          }
        });
        var p = Ui(u);
        ((n.lastValidatePromise = p),
          p
            .catch(function (v) {
              return v;
            })
            .then(function (v) {
              var C = v.map(function (w) {
                var $ = w.name;
                return $;
              });
              (n.notifyObservers(n.store, C, { type: "validateFinish" }), n.triggerOnFieldsChange(C, v));
            }));
        var m = p
          .then(function () {
            return n.lastValidatePromise === p ? Promise.resolve(n.getFieldsValue(l)) : Promise.reject([]);
          })
          .catch(function (v) {
            var C = v.filter(function (w) {
              return w && w.errors.length;
            });
            return Promise.reject({
              values: n.getFieldsValue(l),
              errorFields: C,
              outOfDate: n.lastValidatePromise !== p,
            });
          });
        m.catch(function (v) {
          return v;
        });
        var y = l.filter(function (v) {
          return f.has(v.join(c));
        });
        return (n.triggerOnFieldsChange(y), m);
      }),
      x(this, "submit", function () {
        (n.warningUnhooked(),
          n
            .validateFields()
            .then(function (o) {
              var r = n.callbacks.onFinish;
              if (r)
                try {
                  r(o);
                } catch (a) {
                  console.error(a);
                }
            })
            .catch(function (o) {
              var r = n.callbacks.onFinishFailed;
              r && r(o);
            }));
      }),
      (this.forceRootUpdate = t));
  });
function Nr(e) {
  var t = d.useRef(),
    n = d.useState({}),
    o = we(n, 2),
    r = o[1];
  if (!t.current)
    if (e) t.current = e;
    else {
      var a = function () {
          r({});
        },
        i = new Zi(a);
      t.current = i.getForm();
    }
  return [t.current];
}
var kt = d.createContext({
    triggerFormChange: function () {},
    triggerFormFinish: function () {},
    registerForm: function () {},
    unregisterForm: function () {},
  }),
  Ki = function (t) {
    var n = t.validateMessages,
      o = t.onFormChange,
      r = t.onFormFinish,
      a = t.children,
      i = d.useContext(kt),
      s = d.useRef({});
    return d.createElement(
      kt.Provider,
      {
        value: j(
          j({}, i),
          {},
          {
            validateMessages: j(j({}, i.validateMessages), n),
            triggerFormChange: function (u, c) {
              (o && o(u, { changedFields: c, forms: s.current }), i.triggerFormChange(u, c));
            },
            triggerFormFinish: function (u, c) {
              (r && r(u, { values: c, forms: s.current }), i.triggerFormFinish(u, c));
            },
            registerForm: function (u, c) {
              (u && (s.current = j(j({}, s.current), {}, x({}, u, c))), i.registerForm(u, c));
            },
            unregisterForm: function (u) {
              var c = j({}, s.current);
              (delete c[u], (s.current = c), i.unregisterForm(u));
            },
          },
        ),
      },
      a,
    );
  },
  Xi = [
    "name",
    "initialValues",
    "fields",
    "form",
    "preserve",
    "children",
    "component",
    "validateMessages",
    "validateTrigger",
    "onValuesChange",
    "onFieldsChange",
    "onFinish",
    "onFinishFailed",
    "clearOnDestroy",
  ],
  Ji = function (t, n) {
    var o = t.name,
      r = t.initialValues,
      a = t.fields,
      i = t.form,
      s = t.preserve,
      l = t.children,
      u = t.component,
      c = u === void 0 ? "form" : u,
      f = t.validateMessages,
      g = t.validateTrigger,
      b = g === void 0 ? "onChange" : g,
      h = t.onValuesChange,
      p = t.onFieldsChange,
      m = t.onFinish,
      y = t.onFinishFailed,
      v = t.clearOnDestroy,
      C = Ze(t, Xi),
      w = d.useRef(null),
      $ = d.useContext(kt),
      S = Nr(i),
      O = we(S, 1),
      I = O[0],
      F = I.getInternalHooks(Pe),
      P = F.useSubscribe,
      T = F.setInitialValues,
      R = F.setCallbacks,
      N = F.setValidateMessages,
      M = F.setPreserve,
      z = F.destroyForm;
    (d.useImperativeHandle(n, function () {
      return j(j({}, I), {}, { nativeElement: w.current });
    }),
      d.useEffect(
        function () {
          return (
            $.registerForm(o, I),
            function () {
              $.unregisterForm(o);
            }
          );
        },
        [$, I, o],
      ),
      N(j(j({}, $.validateMessages), f)),
      R({
        onValuesChange: h,
        onFieldsChange: function (k) {
          if (($.triggerFormChange(o, k), p)) {
            for (var Q = arguments.length, _ = new Array(Q > 1 ? Q - 1 : 0), ae = 1; ae < Q; ae++)
              _[ae - 1] = arguments[ae];
            p.apply(void 0, [k].concat(_));
          }
        },
        onFinish: function (k) {
          ($.triggerFormFinish(o, k), m && m(k));
        },
        onFinishFailed: y,
      }),
      M(s));
    var H = d.useRef(null);
    (T(r, !H.current),
      H.current || (H.current = !0),
      d.useEffect(function () {
        return function () {
          return z(v);
        };
      }, []));
    var G,
      re = typeof l == "function";
    if (re) {
      var ve = I.getFieldsValue(!0);
      G = l(ve, I);
    } else G = l;
    P(!re);
    var oe = d.useRef();
    d.useEffect(
      function () {
        (_i(oe.current || [], a || []) || I.setFields(a || []), (oe.current = a));
      },
      [a, I],
    );
    var de = d.useMemo(
        function () {
          return j(j({}, I), {}, { validateTrigger: b });
        },
        [I, b],
      ),
      Y = d.createElement(it.Provider, { value: null }, d.createElement(Ae.Provider, { value: de }, G));
    return c === !1
      ? Y
      : d.createElement(
          c,
          pe({}, C, {
            ref: w,
            onSubmit: function (k) {
              (k.preventDefault(), k.stopPropagation(), I.submit());
            },
            onReset: function (k) {
              var Q;
              (k.preventDefault(), I.resetFields(), (Q = C.onReset) === null || Q === void 0 || Q.call(C, k));
            },
          }),
          Y,
        );
  };
function _n(e) {
  try {
    return JSON.stringify(e);
  } catch {
    return Math.random();
  }
}
function Yi() {
  for (var e = arguments.length, t = new Array(e), n = 0; n < e; n++) t[n] = arguments[n];
  var o = t[0],
    r = t[1],
    a = r === void 0 ? {} : r,
    i = ii(a) ? { form: a } : a,
    s = i.form,
    l = d.useState(),
    u = we(l, 2),
    c = u[0],
    f = u[1],
    g = d.useMemo(
      function () {
        return _n(c);
      },
      [c],
    ),
    b = d.useRef(g);
  b.current = g;
  var h = d.useContext(Ae),
    p = s || h,
    m = p && p._init,
    y = Z(o),
    v = d.useRef(y);
  return (
    (v.current = y),
    d.useEffect(
      function () {
        if (m) {
          var C = p.getFieldsValue,
            w = p.getInternalHooks,
            $ = w(Pe),
            S = $.registerWatch,
            O = function (T, R) {
              var N = i.preserve ? R : T;
              return typeof o == "function" ? o(N) : Oe(N, v.current);
            },
            I = S(function (P, T) {
              var R = O(P, T),
                N = _n(R);
              b.current !== N && ((b.current = N), f(R));
            }),
            F = O(C(), C(!0));
          return (c !== F && f(F), I);
        }
      },
      [m],
    ),
    c
  );
}
var Qi = d.forwardRef(Ji),
  et = Qi;
et.FormProvider = Ki;
et.Field = Rr;
et.List = Gi;
et.useForm = Nr;
et.useWatch = Yi;
const Wn = d.createContext({}),
  es = ({ children: e, status: t, override: n }) => {
    const o = d.useContext(Wn),
      r = d.useMemo(() => {
        const a = Object.assign({}, o);
        return (n && delete a.isFormItemInput, t && (delete a.status, delete a.hasFeedback, delete a.feedbackIcon), a);
      }, [t, n, o]);
    return d.createElement(Wn.Provider, { value: r }, e);
  },
  Ml = d.createContext(void 0),
  ts = (e) => {
    const { space: t, form: n, children: o } = e;
    if (o == null) return null;
    let r = o;
    return (
      n && (r = E.createElement(es, { override: !0, status: !0 }, r)),
      t && (r = E.createElement(Ho, null, r)),
      r
    );
  };
function qn(...e) {
  const t = {};
  return (
    e.forEach((n) => {
      n &&
        Object.keys(n).forEach((o) => {
          n[o] !== void 0 && (t[o] = n[o]);
        });
    }),
    t
  );
}
function Gn(e) {
  if (!e) return;
  const { closable: t, closeIcon: n } = e;
  return { closable: t, closeIcon: n };
}
function Un(e) {
  const { closable: t, closeIcon: n } = e || {};
  return E.useMemo(() => {
    if (!t && (t === !1 || n === !1 || n === null)) return !1;
    if (t === void 0 && n === void 0) return null;
    let o = { closeIcon: typeof n != "boolean" && n !== null ? n : void 0 };
    return (t && typeof t == "object" && (o = Object.assign(Object.assign({}, o), t)), o);
  }, [t, n]);
}
const ns = {};
function rs(e, t, n = ns) {
  const o = Un(e),
    r = Un(t),
    [a] = ct("global", rt.global),
    i = typeof o != "boolean" ? !!o?.disabled : !1,
    s = E.useMemo(() => Object.assign({ closeIcon: E.createElement(nn, null) }, n), [n]),
    l = E.useMemo(
      () => (o === !1 ? !1 : o ? qn(s, r, o) : r === !1 ? !1 : r ? qn(s, r) : s.closable ? s : !1),
      [o, r, s],
    );
  return E.useMemo(() => {
    var u, c;
    if (l === !1) return [!1, null, i, {}];
    const { closeIconRender: f } = s,
      { closeIcon: g } = l;
    let b = g;
    const h = tn(l, !0);
    return (
      b != null &&
        (f && (b = f(g)),
        (b = E.isValidElement(b)
          ? E.cloneElement(
              b,
              Object.assign(
                Object.assign(Object.assign({}, b.props), {
                  "aria-label":
                    (c = (u = b.props) === null || u === void 0 ? void 0 : u["aria-label"]) !== null && c !== void 0
                      ? c
                      : a.close,
                }),
                h,
              ),
            )
          : E.createElement("span", Object.assign({ "aria-label": a.close }, h), b))),
      [!0, b, i, h]
    );
  }, [l, s]);
}
const os = () => go() && window.document.documentElement,
  ht = (e) => {
    const { prefixCls: t, className: n, style: o, size: r, shape: a } = e,
      i = V({ [`${t}-lg`]: r === "large", [`${t}-sm`]: r === "small" }),
      s = V({ [`${t}-circle`]: a === "circle", [`${t}-square`]: a === "square", [`${t}-round`]: a === "round" }),
      l = d.useMemo(() => (typeof r == "number" ? { width: r, height: r, lineHeight: `${r}px` } : {}), [r]);
    return d.createElement("span", { className: V(t, i, s, n), style: Object.assign(Object.assign({}, l), o) });
  },
  as = new te("ant-skeleton-loading", {
    "0%": { backgroundPosition: "100% 50%" },
    "100%": { backgroundPosition: "0 50%" },
  }),
  pt = (e) => ({ height: e, lineHeight: q(e) }),
  Le = (e) => Object.assign({ width: e }, pt(e)),
  is = (e) => ({
    background: e.skeletonLoadingBackground,
    backgroundSize: "400% 100%",
    animationName: as,
    animationDuration: e.skeletonLoadingMotionDuration,
    animationTimingFunction: "ease",
    animationIterationCount: "infinite",
  }),
  Tt = (e, t) => Object.assign({ width: t(e).mul(5).equal(), minWidth: t(e).mul(5).equal() }, pt(e)),
  ss = (e) => {
    const { skeletonAvatarCls: t, gradientFromColor: n, controlHeight: o, controlHeightLG: r, controlHeightSM: a } = e;
    return {
      [t]: Object.assign({ display: "inline-block", verticalAlign: "top", background: n }, Le(o)),
      [`${t}${t}-circle`]: { borderRadius: "50%" },
      [`${t}${t}-lg`]: Object.assign({}, Le(r)),
      [`${t}${t}-sm`]: Object.assign({}, Le(a)),
    };
  },
  ls = (e) => {
    const {
      controlHeight: t,
      borderRadiusSM: n,
      skeletonInputCls: o,
      controlHeightLG: r,
      controlHeightSM: a,
      gradientFromColor: i,
      calc: s,
    } = e;
    return {
      [o]: Object.assign({ display: "inline-block", verticalAlign: "top", background: i, borderRadius: n }, Tt(t, s)),
      [`${o}-lg`]: Object.assign({}, Tt(r, s)),
      [`${o}-sm`]: Object.assign({}, Tt(a, s)),
    };
  },
  kn = (e) => Object.assign({ width: e }, pt(e)),
  cs = (e) => {
    const { skeletonImageCls: t, imageSizeBase: n, gradientFromColor: o, borderRadiusSM: r, calc: a } = e;
    return {
      [t]: Object.assign(
        Object.assign(
          {
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            verticalAlign: "middle",
            background: o,
            borderRadius: r,
          },
          kn(a(n).mul(2).equal()),
        ),
        {
          [`${t}-path`]: { fill: "#bfbfbf" },
          [`${t}-svg`]: Object.assign(Object.assign({}, kn(n)), {
            maxWidth: a(n).mul(4).equal(),
            maxHeight: a(n).mul(4).equal(),
          }),
          [`${t}-svg${t}-svg-circle`]: { borderRadius: "50%" },
        },
      ),
      [`${t}${t}-circle`]: { borderRadius: "50%" },
    };
  },
  Nt = (e, t, n) => {
    const { skeletonButtonCls: o } = e;
    return {
      [`${n}${o}-circle`]: { width: t, minWidth: t, borderRadius: "50%" },
      [`${n}${o}-round`]: { borderRadius: t },
    };
  },
  Bt = (e, t) => Object.assign({ width: t(e).mul(2).equal(), minWidth: t(e).mul(2).equal() }, pt(e)),
  us = (e) => {
    const {
      borderRadiusSM: t,
      skeletonButtonCls: n,
      controlHeight: o,
      controlHeightLG: r,
      controlHeightSM: a,
      gradientFromColor: i,
      calc: s,
    } = e;
    return Object.assign(
      Object.assign(
        Object.assign(
          Object.assign(
            Object.assign(
              {
                [n]: Object.assign(
                  {
                    display: "inline-block",
                    verticalAlign: "top",
                    background: i,
                    borderRadius: t,
                    width: s(o).mul(2).equal(),
                    minWidth: s(o).mul(2).equal(),
                  },
                  Bt(o, s),
                ),
              },
              Nt(e, o, n),
            ),
            { [`${n}-lg`]: Object.assign({}, Bt(r, s)) },
          ),
          Nt(e, r, `${n}-lg`),
        ),
        { [`${n}-sm`]: Object.assign({}, Bt(a, s)) },
      ),
      Nt(e, a, `${n}-sm`),
    );
  },
  ds = (e) => {
    const {
      componentCls: t,
      skeletonAvatarCls: n,
      skeletonTitleCls: o,
      skeletonParagraphCls: r,
      skeletonButtonCls: a,
      skeletonInputCls: i,
      skeletonImageCls: s,
      controlHeight: l,
      controlHeightLG: u,
      controlHeightSM: c,
      gradientFromColor: f,
      padding: g,
      marginSM: b,
      borderRadius: h,
      titleHeight: p,
      blockRadius: m,
      paragraphLiHeight: y,
      controlHeightXS: v,
      paragraphMarginTop: C,
    } = e;
    return {
      [t]: {
        display: "table",
        width: "100%",
        [`${t}-header`]: {
          display: "table-cell",
          paddingInlineEnd: g,
          verticalAlign: "top",
          [n]: Object.assign({ display: "inline-block", verticalAlign: "top", background: f }, Le(l)),
          [`${n}-circle`]: { borderRadius: "50%" },
          [`${n}-lg`]: Object.assign({}, Le(u)),
          [`${n}-sm`]: Object.assign({}, Le(c)),
        },
        [`${t}-content`]: {
          display: "table-cell",
          width: "100%",
          verticalAlign: "top",
          [o]: { width: "100%", height: p, background: f, borderRadius: m, [`+ ${r}`]: { marginBlockStart: c } },
          [r]: {
            padding: 0,
            "> li": {
              width: "100%",
              height: y,
              listStyle: "none",
              background: f,
              borderRadius: m,
              "+ li": { marginBlockStart: v },
            },
          },
          [`${r}> li:last-child:not(:first-child):not(:nth-child(2))`]: { width: "61%" },
        },
        [`&-round ${t}-content`]: { [`${o}, ${r} > li`]: { borderRadius: h } },
      },
      [`${t}-with-avatar ${t}-content`]: { [o]: { marginBlockStart: b, [`+ ${r}`]: { marginBlockStart: C } } },
      [`${t}${t}-element`]: Object.assign(
        Object.assign(Object.assign(Object.assign({ display: "inline-block", width: "auto" }, us(e)), ss(e)), ls(e)),
        cs(e),
      ),
      [`${t}${t}-block`]: { width: "100%", [a]: { width: "100%" }, [i]: { width: "100%" } },
      [`${t}${t}-active`]: {
        [`
        ${o},
        ${r} > li,
        ${n},
        ${a},
        ${i},
        ${s}
      `]: Object.assign({}, is(e)),
      },
    };
  },
  fs = (e) => {
    const { colorFillContent: t, colorFill: n } = e,
      o = t,
      r = n;
    return {
      color: o,
      colorGradientEnd: r,
      gradientFromColor: o,
      gradientToColor: r,
      titleHeight: e.controlHeight / 2,
      blockRadius: e.borderRadiusSM,
      paragraphMarginTop: e.marginLG + e.marginXXS,
      paragraphLiHeight: e.controlHeight / 2,
    };
  },
  ze = Xe(
    "Skeleton",
    (e) => {
      const { componentCls: t, calc: n } = e,
        o = Te(e, {
          skeletonAvatarCls: `${t}-avatar`,
          skeletonTitleCls: `${t}-title`,
          skeletonParagraphCls: `${t}-paragraph`,
          skeletonButtonCls: `${t}-button`,
          skeletonInputCls: `${t}-input`,
          skeletonImageCls: `${t}-image`,
          imageSizeBase: n(e.controlHeight).mul(1.5).equal(),
          borderRadius: 100,
          skeletonLoadingBackground: `linear-gradient(90deg, ${e.gradientFromColor} 25%, ${e.gradientToColor} 37%, ${e.gradientFromColor} 63%)`,
          skeletonLoadingMotionDuration: "1.4s",
        });
      return ds(o);
    },
    fs,
    {
      deprecatedTokens: [
        ["color", "gradientFromColor"],
        ["colorGradientEnd", "gradientToColor"],
      ],
    },
  ),
  ms = (e) => {
    const { prefixCls: t, className: n, rootClassName: o, active: r, shape: a = "circle", size: i = "default" } = e,
      { getPrefixCls: s } = d.useContext(ne),
      l = s("skeleton", t),
      [u, c, f] = ze(l),
      g = lt(e, ["prefixCls", "className"]),
      b = V(l, `${l}-element`, { [`${l}-active`]: r }, n, o, c, f);
    return u(
      d.createElement(
        "div",
        { className: b },
        d.createElement(ht, Object.assign({ prefixCls: `${l}-avatar`, shape: a, size: i }, g)),
      ),
    );
  },
  gs = (e) => {
    const { prefixCls: t, className: n, rootClassName: o, active: r, block: a = !1, size: i = "default" } = e,
      { getPrefixCls: s } = d.useContext(ne),
      l = s("skeleton", t),
      [u, c, f] = ze(l),
      g = lt(e, ["prefixCls"]),
      b = V(l, `${l}-element`, { [`${l}-active`]: r, [`${l}-block`]: a }, n, o, c, f);
    return u(
      d.createElement(
        "div",
        { className: b },
        d.createElement(ht, Object.assign({ prefixCls: `${l}-button`, size: i }, g)),
      ),
    );
  },
  vs =
    "M365.714286 329.142857q0 45.714286-32.036571 77.677714t-77.677714 32.036571-77.677714-32.036571-32.036571-77.677714 32.036571-77.677714 77.677714-32.036571 77.677714 32.036571 32.036571 77.677714zM950.857143 548.571429l0 256-804.571429 0 0-109.714286 182.857143-182.857143 91.428571 91.428571 292.571429-292.571429zM1005.714286 146.285714l-914.285714 0q-7.460571 0-12.873143 5.412571t-5.412571 12.873143l0 694.857143q0 7.460571 5.412571 12.873143t12.873143 5.412571l914.285714 0q7.460571 0 12.873143-5.412571t5.412571-12.873143l0-694.857143q0-7.460571-5.412571-12.873143t-12.873143-5.412571zM1097.142857 164.571429l0 694.857143q0 37.741714-26.843429 64.585143t-64.585143 26.843429l-914.285714 0q-37.741714 0-64.585143-26.843429t-26.843429-64.585143l0-694.857143q0-37.741714 26.843429-64.585143t64.585143-26.843429l914.285714 0q37.741714 0 64.585143 26.843429t26.843429 64.585143z",
  hs = (e) => {
    const { prefixCls: t, className: n, rootClassName: o, style: r, active: a } = e,
      { getPrefixCls: i } = d.useContext(ne),
      s = i("skeleton", t),
      [l, u, c] = ze(s),
      f = V(s, `${s}-element`, { [`${s}-active`]: a }, n, o, u, c);
    return l(
      d.createElement(
        "div",
        { className: f },
        d.createElement(
          "div",
          { className: V(`${s}-image`, n), style: r },
          d.createElement(
            "svg",
            { viewBox: "0 0 1098 1024", xmlns: "http://www.w3.org/2000/svg", className: `${s}-image-svg` },
            d.createElement("title", null, "Image placeholder"),
            d.createElement("path", { d: vs, className: `${s}-image-path` }),
          ),
        ),
      ),
    );
  },
  ps = (e) => {
    const { prefixCls: t, className: n, rootClassName: o, active: r, block: a, size: i = "default" } = e,
      { getPrefixCls: s } = d.useContext(ne),
      l = s("skeleton", t),
      [u, c, f] = ze(l),
      g = lt(e, ["prefixCls"]),
      b = V(l, `${l}-element`, { [`${l}-active`]: r, [`${l}-block`]: a }, n, o, c, f);
    return u(
      d.createElement(
        "div",
        { className: b },
        d.createElement(ht, Object.assign({ prefixCls: `${l}-input`, size: i }, g)),
      ),
    );
  },
  bs = (e) => {
    const { prefixCls: t, className: n, rootClassName: o, style: r, active: a, children: i } = e,
      { getPrefixCls: s } = d.useContext(ne),
      l = s("skeleton", t),
      [u, c, f] = ze(l),
      g = V(l, `${l}-element`, { [`${l}-active`]: a }, c, n, o, f);
    return u(
      d.createElement("div", { className: g }, d.createElement("div", { className: V(`${l}-image`, n), style: r }, i)),
    );
  },
  ys = (e, t) => {
    const { width: n, rows: o = 2 } = t;
    if (Array.isArray(n)) return n[e];
    if (o - 1 === e) return n;
  },
  Cs = (e) => {
    const { prefixCls: t, className: n, style: o, rows: r = 0 } = e,
      a = Array.from({ length: r }).map((i, s) => d.createElement("li", { key: s, style: { width: ys(s, e) } }));
    return d.createElement("ul", { className: V(t, n), style: o }, a);
  },
  xs = ({ prefixCls: e, className: t, width: n, style: o }) =>
    d.createElement("h3", { className: V(e, t), style: Object.assign({ width: n }, o) });
function Mt(e) {
  return e && typeof e == "object" ? e : {};
}
function $s(e, t) {
  return e && !t ? { size: "large", shape: "square" } : { size: "large", shape: "circle" };
}
function Ss(e, t) {
  return !e && t ? { width: "38%" } : e && t ? { width: "50%" } : {};
}
function ws(e, t) {
  const n = {};
  return ((!e || !t) && (n.width = "61%"), !e && t ? (n.rows = 3) : (n.rows = 2), n);
}
const De = (e) => {
  const {
      prefixCls: t,
      loading: n,
      className: o,
      rootClassName: r,
      style: a,
      children: i,
      avatar: s = !1,
      title: l = !0,
      paragraph: u = !0,
      active: c,
      round: f,
    } = e,
    { getPrefixCls: g, direction: b, className: h, style: p } = sr("skeleton"),
    m = g("skeleton", t),
    [y, v, C] = ze(m);
  if (n || !("loading" in e)) {
    const w = !!s,
      $ = !!l,
      S = !!u;
    let O;
    if (w) {
      const P = Object.assign(Object.assign({ prefixCls: `${m}-avatar` }, $s($, S)), Mt(s));
      O = d.createElement("div", { className: `${m}-header` }, d.createElement(ht, Object.assign({}, P)));
    }
    let I;
    if ($ || S) {
      let P;
      if ($) {
        const R = Object.assign(Object.assign({ prefixCls: `${m}-title` }, Ss(w, S)), Mt(l));
        P = d.createElement(xs, Object.assign({}, R));
      }
      let T;
      if (S) {
        const R = Object.assign(Object.assign({ prefixCls: `${m}-paragraph` }, ws(w, $)), Mt(u));
        T = d.createElement(Cs, Object.assign({}, R));
      }
      I = d.createElement("div", { className: `${m}-content` }, P, T);
    }
    const F = V(
      m,
      { [`${m}-with-avatar`]: w, [`${m}-active`]: c, [`${m}-rtl`]: b === "rtl", [`${m}-round`]: f },
      h,
      o,
      r,
      v,
      C,
    );
    return y(d.createElement("div", { className: F, style: Object.assign(Object.assign({}, p), a) }, O, I));
  }
  return i ?? null;
};
De.Button = gs;
De.Avatar = ms;
De.Input = ps;
De.Image = hs;
De.Node = bs;
function Zn() {}
const Fs = d.createContext({ add: Zn, remove: Zn });
function Es(e) {
  const t = d.useContext(Fs),
    n = d.useRef(null);
  return or((r) => {
    if (r) {
      const a = e ? r.querySelector(e) : r;
      (t.add(a), (n.current = a));
    } else t.remove(n.current);
  });
}
const Kn = () => {
    const { cancelButtonProps: e, cancelTextLocale: t, onCancel: n } = d.useContext(Ye);
    return E.createElement(Je, Object.assign({ onClick: n }, e), t);
  },
  Xn = () => {
    const { confirmLoading: e, okButtonProps: t, okType: n, okTextLocale: o, onOk: r } = d.useContext(Ye);
    return E.createElement(Je, Object.assign({}, br(n), { loading: e, onClick: r }, t), o);
  };
function Br(e, t) {
  return E.createElement(
    "span",
    { className: `${e}-close-x` },
    t || E.createElement(nn, { className: `${e}-close-icon` }),
  );
}
const Mr = (e) => {
    const {
        okText: t,
        okType: n = "primary",
        cancelText: o,
        confirmLoading: r,
        onOk: a,
        onCancel: i,
        okButtonProps: s,
        cancelButtonProps: l,
        footer: u,
      } = e,
      [c] = ct("Modal", ur()),
      f = t || c?.okText,
      g = o || c?.cancelText,
      b = {
        confirmLoading: r,
        okButtonProps: s,
        cancelButtonProps: l,
        okTextLocale: f,
        cancelTextLocale: g,
        okType: n,
        onOk: a,
        onCancel: i,
      },
      h = E.useMemo(() => b, B(Object.values(b)));
    let p;
    return (
      typeof u == "function" || typeof u > "u"
        ? ((p = E.createElement(E.Fragment, null, E.createElement(Kn, null), E.createElement(Xn, null))),
          typeof u == "function" && (p = u(p, { OkBtn: Xn, CancelBtn: Kn })),
          (p = E.createElement(Sr, { value: h }, p)))
        : (p = u),
      E.createElement(vo, { disabled: !1 }, p)
    );
  },
  Os = (e) => {
    const { componentCls: t } = e;
    return {
      [t]: {
        display: "flex",
        flexFlow: "row wrap",
        minWidth: 0,
        "&::before, &::after": { display: "flex" },
        "&-no-wrap": { flexWrap: "nowrap" },
        "&-start": { justifyContent: "flex-start" },
        "&-center": { justifyContent: "center" },
        "&-end": { justifyContent: "flex-end" },
        "&-space-between": { justifyContent: "space-between" },
        "&-space-around": { justifyContent: "space-around" },
        "&-space-evenly": { justifyContent: "space-evenly" },
        "&-top": { alignItems: "flex-start" },
        "&-middle": { alignItems: "center" },
        "&-bottom": { alignItems: "flex-end" },
      },
    };
  },
  Ps = (e) => {
    const { componentCls: t } = e;
    return { [t]: { position: "relative", maxWidth: "100%", minHeight: 1 } };
  },
  Is = (e, t) => {
    const { prefixCls: n, componentCls: o, gridColumns: r } = e,
      a = {};
    for (let i = r; i >= 0; i--)
      i === 0
        ? ((a[`${o}${t}-${i}`] = { display: "none" }),
          (a[`${o}-push-${i}`] = { insetInlineStart: "auto" }),
          (a[`${o}-pull-${i}`] = { insetInlineEnd: "auto" }),
          (a[`${o}${t}-push-${i}`] = { insetInlineStart: "auto" }),
          (a[`${o}${t}-pull-${i}`] = { insetInlineEnd: "auto" }),
          (a[`${o}${t}-offset-${i}`] = { marginInlineStart: 0 }),
          (a[`${o}${t}-order-${i}`] = { order: 0 }))
        : ((a[`${o}${t}-${i}`] = [
            { "--ant-display": "block", display: "block" },
            { display: "var(--ant-display)", flex: `0 0 ${(i / r) * 100}%`, maxWidth: `${(i / r) * 100}%` },
          ]),
          (a[`${o}${t}-push-${i}`] = { insetInlineStart: `${(i / r) * 100}%` }),
          (a[`${o}${t}-pull-${i}`] = { insetInlineEnd: `${(i / r) * 100}%` }),
          (a[`${o}${t}-offset-${i}`] = { marginInlineStart: `${(i / r) * 100}%` }),
          (a[`${o}${t}-order-${i}`] = { order: i }));
    return ((a[`${o}${t}-flex`] = { flex: `var(--${n}${t}-flex)` }), a);
  },
  Zt = (e, t) => Is(e, t),
  js = (e, t, n) => ({ [`@media (min-width: ${q(t)})`]: Object.assign({}, Zt(e, n)) }),
  Rs = () => ({}),
  Ts = () => ({}),
  Vl = Xe("Grid", Os, Rs),
  Vr = (e) => ({
    xs: e.screenXSMin,
    sm: e.screenSMMin,
    md: e.screenMDMin,
    lg: e.screenLGMin,
    xl: e.screenXLMin,
    xxl: e.screenXXLMin,
  }),
  Hl = Xe(
    "Grid",
    (e) => {
      const t = Te(e, { gridColumns: 24 }),
        n = Vr(t);
      return (
        delete n.xs,
        [
          Ps(t),
          Zt(t, ""),
          Zt(t, "-xs"),
          Object.keys(n)
            .map((o) => js(t, n[o], `-${o}`))
            .reduce((o, r) => Object.assign(Object.assign({}, o), r), {}),
        ]
      );
    },
    Ts,
  );
function Jn(e) {
  return { position: e, inset: 0 };
}
const Ns = (e) => {
    const { componentCls: t, antCls: n } = e;
    return [
      {
        [`${t}-root`]: {
          [`${t}${n}-zoom-enter, ${t}${n}-zoom-appear`]: {
            transform: "none",
            opacity: 0,
            animationDuration: e.motionDurationSlow,
            userSelect: "none",
          },
          [`${t}${n}-zoom-leave ${t}-content`]: { pointerEvents: "none" },
          [`${t}-mask`]: Object.assign(Object.assign({}, Jn("fixed")), {
            zIndex: e.zIndexPopupBase,
            height: "100%",
            backgroundColor: e.colorBgMask,
            pointerEvents: "none",
            [`${t}-hidden`]: { display: "none" },
          }),
          [`${t}-wrap`]: Object.assign(Object.assign({}, Jn("fixed")), {
            zIndex: e.zIndexPopupBase,
            overflow: "auto",
            outline: 0,
            WebkitOverflowScrolling: "touch",
          }),
        },
      },
      { [`${t}-root`]: da(e) },
    ];
  },
  Bs = (e) => {
    const { componentCls: t } = e;
    return [
      {
        [`${t}-root`]: {
          [`${t}-wrap-rtl`]: { direction: "rtl" },
          [`${t}-centered`]: {
            textAlign: "center",
            "&::before": { display: "inline-block", width: 0, height: "100%", verticalAlign: "middle", content: '""' },
            [t]: { top: 0, display: "inline-block", paddingBottom: 0, textAlign: "start", verticalAlign: "middle" },
          },
          [`@media (max-width: ${e.screenSMMax}px)`]: {
            [t]: { maxWidth: "calc(100vw - 16px)", margin: `${q(e.marginXS)} auto` },
            [`${t}-centered`]: { [t]: { flex: 1 } },
          },
        },
      },
      {
        [t]: Object.assign(Object.assign({}, ho(e)), {
          pointerEvents: "none",
          position: "relative",
          top: 100,
          width: "auto",
          maxWidth: `calc(100vw - ${q(e.calc(e.margin).mul(2).equal())})`,
          margin: "0 auto",
          paddingBottom: e.paddingLG,
          [`${t}-title`]: {
            margin: 0,
            color: e.titleColor,
            fontWeight: e.fontWeightStrong,
            fontSize: e.titleFontSize,
            lineHeight: e.titleLineHeight,
            wordWrap: "break-word",
          },
          [`${t}-content`]: {
            position: "relative",
            backgroundColor: e.contentBg,
            backgroundClip: "padding-box",
            border: 0,
            borderRadius: e.borderRadiusLG,
            boxShadow: e.boxShadow,
            pointerEvents: "auto",
            padding: e.contentPadding,
          },
          [`${t}-close`]: Object.assign(
            {
              position: "absolute",
              top: e.calc(e.modalHeaderHeight).sub(e.modalCloseBtnSize).div(2).equal(),
              insetInlineEnd: e.calc(e.modalHeaderHeight).sub(e.modalCloseBtnSize).div(2).equal(),
              zIndex: e.calc(e.zIndexPopupBase).add(10).equal(),
              padding: 0,
              color: e.modalCloseIconColor,
              fontWeight: e.fontWeightStrong,
              lineHeight: 1,
              textDecoration: "none",
              background: "transparent",
              borderRadius: e.borderRadiusSM,
              width: e.modalCloseBtnSize,
              height: e.modalCloseBtnSize,
              border: 0,
              outline: 0,
              cursor: "pointer",
              transition: `color ${e.motionDurationMid}, background-color ${e.motionDurationMid}`,
              "&-x": {
                display: "flex",
                fontSize: e.fontSizeLG,
                fontStyle: "normal",
                lineHeight: q(e.modalCloseBtnSize),
                justifyContent: "center",
                textTransform: "none",
                textRendering: "auto",
              },
              "&:disabled": { pointerEvents: "none" },
              "&:hover": {
                color: e.modalCloseIconHoverColor,
                backgroundColor: e.colorBgTextHover,
                textDecoration: "none",
              },
              "&:active": { backgroundColor: e.colorBgTextActive },
            },
            ir(e),
          ),
          [`${t}-header`]: {
            color: e.colorText,
            background: e.headerBg,
            borderRadius: `${q(e.borderRadiusLG)} ${q(e.borderRadiusLG)} 0 0`,
            marginBottom: e.headerMarginBottom,
            padding: e.headerPadding,
            borderBottom: e.headerBorderBottom,
          },
          [`${t}-body`]: {
            fontSize: e.fontSize,
            lineHeight: e.lineHeight,
            wordWrap: "break-word",
            padding: e.bodyPadding,
            [`${t}-body-skeleton`]: {
              width: "100%",
              height: "100%",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              margin: `${q(e.margin)} auto`,
            },
          },
          [`${t}-footer`]: {
            textAlign: "end",
            background: e.footerBg,
            marginTop: e.footerMarginTop,
            padding: e.footerPadding,
            borderTop: e.footerBorderTop,
            borderRadius: e.footerBorderRadius,
            [`> ${e.antCls}-btn + ${e.antCls}-btn`]: { marginInlineStart: e.marginXS },
          },
          [`${t}-open`]: { overflow: "hidden" },
        }),
      },
      {
        [`${t}-pure-panel`]: {
          top: "auto",
          padding: 0,
          display: "flex",
          flexDirection: "column",
          [`${t}-content,
          ${t}-body,
          ${t}-confirm-body-wrapper`]: { display: "flex", flexDirection: "column", flex: "auto" },
          [`${t}-confirm-body`]: { marginBottom: "auto" },
        },
      },
    ];
  },
  Ms = (e) => {
    const { componentCls: t } = e;
    return { [`${t}-root`]: { [`${t}-wrap-rtl`]: { direction: "rtl", [`${t}-confirm-body`]: { direction: "rtl" } } } };
  },
  Vs = (e) => {
    const { componentCls: t } = e,
      n = Vr(e),
      o = Object.assign({}, n);
    delete o.xs;
    const r = `--${t.replace(".", "")}-`,
      a = Object.keys(o).map((i) => ({ [`@media (min-width: ${q(o[i])})`]: { width: `var(${r}${i}-width)` } }));
    return {
      [`${t}-root`]: {
        [t]: [].concat(
          B(
            Object.keys(n).map((i, s) => {
              const l = Object.keys(n)[s - 1];
              return l ? { [`${r}${i}-width`]: `var(${r}${l}-width)` } : null;
            }),
          ),
          [{ width: `var(${r}xs-width)` }],
          B(a),
        ),
      },
    };
  },
  Hr = (e) => {
    const t = e.padding,
      n = e.fontSizeHeading5,
      o = e.lineHeightHeading5;
    return Te(e, {
      modalHeaderHeight: e.calc(e.calc(o).mul(n).equal()).add(e.calc(t).mul(2).equal()).equal(),
      modalFooterBorderColorSplit: e.colorSplit,
      modalFooterBorderStyle: e.lineType,
      modalFooterBorderWidth: e.lineWidth,
      modalCloseIconColor: e.colorIcon,
      modalCloseIconHoverColor: e.colorIconHover,
      modalCloseBtnSize: e.controlHeight,
      modalConfirmIconSize: e.fontHeight,
      modalTitleHeight: e.calc(e.titleFontSize).mul(e.titleLineHeight).equal(),
    });
  },
  Lr = (e) => ({
    footerBg: "transparent",
    headerBg: e.colorBgElevated,
    titleLineHeight: e.lineHeightHeading5,
    titleFontSize: e.fontSizeHeading5,
    contentBg: e.colorBgElevated,
    titleColor: e.colorTextHeading,
    contentPadding: e.wireframe ? 0 : `${q(e.paddingMD)} ${q(e.paddingContentHorizontalLG)}`,
    headerPadding: e.wireframe ? `${q(e.padding)} ${q(e.paddingLG)}` : 0,
    headerBorderBottom: e.wireframe ? `${q(e.lineWidth)} ${e.lineType} ${e.colorSplit}` : "none",
    headerMarginBottom: e.wireframe ? 0 : e.marginXS,
    bodyPadding: e.wireframe ? e.paddingLG : 0,
    footerPadding: e.wireframe ? `${q(e.paddingXS)} ${q(e.padding)}` : 0,
    footerBorderTop: e.wireframe ? `${q(e.lineWidth)} ${e.lineType} ${e.colorSplit}` : "none",
    footerBorderRadius: e.wireframe ? `0 0 ${q(e.borderRadiusLG)} ${q(e.borderRadiusLG)}` : 0,
    footerMarginTop: e.wireframe ? 0 : e.marginSM,
    confirmBodyPadding: e.wireframe ? `${q(e.padding * 2)} ${q(e.padding * 2)} ${q(e.paddingLG)}` : 0,
    confirmIconMarginInlineEnd: e.wireframe ? e.margin : e.marginSM,
    confirmBtnsMarginTop: e.wireframe ? e.marginLG : e.marginSM,
  }),
  Ar = Xe(
    "Modal",
    (e) => {
      const t = Hr(e);
      return [Bs(t), Ms(t), Ns(t), Sa(t, "zoom"), Vs(t)];
    },
    Lr,
    { unitless: { titleLineHeight: !0 } },
  );
var Hs = function (e, t) {
  var n = {};
  for (var o in e) Object.prototype.hasOwnProperty.call(e, o) && t.indexOf(o) < 0 && (n[o] = e[o]);
  if (e != null && typeof Object.getOwnPropertySymbols == "function")
    for (var r = 0, o = Object.getOwnPropertySymbols(e); r < o.length; r++)
      t.indexOf(o[r]) < 0 && Object.prototype.propertyIsEnumerable.call(e, o[r]) && (n[o[r]] = e[o[r]]);
  return n;
};
let Kt;
const Ls = (e) => {
  ((Kt = { x: e.pageX, y: e.pageY }),
    setTimeout(() => {
      Kt = null;
    }, 100));
};
os() && document.documentElement.addEventListener("click", Ls, !0);
const zr = (e) => {
    const {
        prefixCls: t,
        className: n,
        rootClassName: o,
        open: r,
        wrapClassName: a,
        centered: i,
        getContainer: s,
        focusTriggerAfterClose: l = !0,
        style: u,
        visible: c,
        width: f = 520,
        footer: g,
        classNames: b,
        styles: h,
        children: p,
        loading: m,
        confirmLoading: y,
        zIndex: v,
        mousePosition: C,
        onOk: w,
        onCancel: $,
        destroyOnHidden: S,
        destroyOnClose: O,
        panelRef: I = null,
      } = e,
      F = Hs(e, [
        "prefixCls",
        "className",
        "rootClassName",
        "open",
        "wrapClassName",
        "centered",
        "getContainer",
        "focusTriggerAfterClose",
        "style",
        "visible",
        "width",
        "footer",
        "classNames",
        "styles",
        "children",
        "loading",
        "confirmLoading",
        "zIndex",
        "mousePosition",
        "onOk",
        "onCancel",
        "destroyOnHidden",
        "destroyOnClose",
        "panelRef",
      ]),
      { getPopupContainer: P, getPrefixCls: T, direction: R, modal: N } = d.useContext(ne),
      M = (D) => {
        y || $?.(D);
      },
      z = (D) => {
        w?.(D);
      },
      H = T("modal", t),
      G = T(),
      re = mr(H),
      [ve, oe, de] = Ar(H, re),
      Y = V(a, { [`${H}-centered`]: i ?? N?.centered, [`${H}-wrap-rtl`]: R === "rtl" }),
      fe = g !== null && !m ? d.createElement(Mr, Object.assign({}, e, { onOk: z, onCancel: M })) : null,
      [k, Q, _, ae] = rs(Gn(e), Gn(N), {
        closable: !0,
        closeIcon: d.createElement(nn, { className: `${H}-close-icon` }),
        closeIconRender: (D) => Br(H, D),
      }),
      xe = Es(`.${H}-content`),
      Fe = Xt(I, xe),
      [_e, me] = So("Modal", v),
      [Ne, ie] = d.useMemo(() => (f && typeof f == "object" ? [void 0, f] : [f, void 0]), [f]),
      ce = d.useMemo(() => {
        const D = {};
        return (
          ie &&
            Object.keys(ie).forEach((he) => {
              const Ee = ie[he];
              Ee !== void 0 && (D[`--${H}-${he}-width`] = typeof Ee == "number" ? `${Ee}px` : Ee);
            }),
          D
        );
      }, [ie]);
    return ve(
      d.createElement(
        ts,
        { form: !0, space: !0 },
        d.createElement(
          wo.Provider,
          { value: me },
          d.createElement(
            Or,
            Object.assign({ width: Ne }, F, {
              zIndex: _e,
              getContainer: s === void 0 ? P : s,
              prefixCls: H,
              rootClassName: V(oe, o, de, re),
              footer: fe,
              visible: r ?? c,
              mousePosition: C ?? Kt,
              onClose: M,
              closable: k && Object.assign({ disabled: _, closeIcon: Q }, ae),
              closeIcon: Q,
              focusTriggerAfterClose: l,
              transitionName: at(G, "zoom", e.transitionName),
              maskTransitionName: at(G, "fade", e.maskTransitionName),
              className: V(oe, n, N?.className),
              style: Object.assign(Object.assign(Object.assign({}, N?.style), u), ce),
              classNames: Object.assign(Object.assign(Object.assign({}, N?.classNames), b), {
                wrapper: V(Y, b?.wrapper),
              }),
              styles: Object.assign(Object.assign({}, N?.styles), h),
              panelRef: Fe,
              destroyOnClose: S ?? O,
            }),
            m
              ? d.createElement(De, { active: !0, title: !1, paragraph: { rows: 4 }, className: `${H}-body-skeleton` })
              : p,
          ),
        ),
      ),
    );
  },
  As = (e) => {
    const {
        componentCls: t,
        titleFontSize: n,
        titleLineHeight: o,
        modalConfirmIconSize: r,
        fontSize: a,
        lineHeight: i,
        modalTitleHeight: s,
        fontHeight: l,
        confirmBodyPadding: u,
      } = e,
      c = `${t}-confirm`;
    return {
      [c]: {
        "&-rtl": { direction: "rtl" },
        [`${e.antCls}-modal-header`]: { display: "none" },
        [`${c}-body-wrapper`]: Object.assign({}, po()),
        [`&${t} ${t}-body`]: { padding: u },
        [`${c}-body`]: {
          display: "flex",
          flexWrap: "nowrap",
          alignItems: "start",
          [`> ${e.iconCls}`]: {
            flex: "none",
            fontSize: r,
            marginInlineEnd: e.confirmIconMarginInlineEnd,
            marginTop: e.calc(e.calc(l).sub(r).equal()).div(2).equal(),
          },
          [`&-has-title > ${e.iconCls}`]: { marginTop: e.calc(e.calc(s).sub(r).equal()).div(2).equal() },
        },
        [`${c}-paragraph`]: {
          display: "flex",
          flexDirection: "column",
          flex: "auto",
          rowGap: e.marginXS,
          maxWidth: `calc(100% - ${q(e.marginSM)})`,
        },
        [`${e.iconCls} + ${c}-paragraph`]: {
          maxWidth: `calc(100% - ${q(e.calc(e.modalConfirmIconSize).add(e.marginSM).equal())})`,
        },
        [`${c}-title`]: { color: e.colorTextHeading, fontWeight: e.fontWeightStrong, fontSize: n, lineHeight: o },
        [`${c}-content`]: { color: e.colorText, fontSize: a, lineHeight: i },
        [`${c}-btns`]: {
          textAlign: "end",
          marginTop: e.confirmBtnsMarginTop,
          [`${e.antCls}-btn + ${e.antCls}-btn`]: { marginBottom: 0, marginInlineStart: e.marginXS },
        },
      },
      [`${c}-error ${c}-body > ${e.iconCls}`]: { color: e.colorError },
      [`${c}-warning ${c}-body > ${e.iconCls},
        ${c}-confirm ${c}-body > ${e.iconCls}`]: { color: e.colorWarning },
      [`${c}-info ${c}-body > ${e.iconCls}`]: { color: e.colorInfo },
      [`${c}-success ${c}-body > ${e.iconCls}`]: { color: e.colorSuccess },
    };
  },
  zs = gr(
    ["Modal", "confirm"],
    (e) => {
      const t = Hr(e);
      return As(t);
    },
    Lr,
    { order: -1e3 },
  );
var Ds = function (e, t) {
  var n = {};
  for (var o in e) Object.prototype.hasOwnProperty.call(e, o) && t.indexOf(o) < 0 && (n[o] = e[o]);
  if (e != null && typeof Object.getOwnPropertySymbols == "function")
    for (var r = 0, o = Object.getOwnPropertySymbols(e); r < o.length; r++)
      t.indexOf(o[r]) < 0 && Object.prototype.propertyIsEnumerable.call(e, o[r]) && (n[o[r]] = e[o[r]]);
  return n;
};
function Dr(e) {
  const {
      prefixCls: t,
      icon: n,
      okText: o,
      cancelText: r,
      confirmPrefixCls: a,
      type: i,
      okCancel: s,
      footer: l,
      locale: u,
    } = e,
    c = Ds(e, [
      "prefixCls",
      "icon",
      "okText",
      "cancelText",
      "confirmPrefixCls",
      "type",
      "okCancel",
      "footer",
      "locale",
    ]);
  let f = n;
  if (!n && n !== null)
    switch (i) {
      case "info":
        f = d.createElement(Io, null);
        break;
      case "success":
        f = d.createElement(Po, null);
        break;
      case "error":
        f = d.createElement(Oo, null);
        break;
      default:
        f = d.createElement(Eo, null);
    }
  const g = s ?? i === "confirm",
    b = e.autoFocusButton === null ? !1 : e.autoFocusButton || "ok",
    [h] = ct("Modal"),
    p = u || h,
    m = o || (g ? p?.okText : p?.justOkText),
    y = r || p?.cancelText,
    v = Object.assign({ autoFocusButton: b, cancelTextLocale: y, okTextLocale: m, mergedOkCancel: g }, c),
    C = d.useMemo(() => v, B(Object.values(v))),
    w = d.createElement(d.Fragment, null, d.createElement(In, null), d.createElement(jn, null)),
    $ = e.title !== void 0 && e.title !== null,
    S = `${a}-body`;
  return d.createElement(
    "div",
    { className: `${a}-body-wrapper` },
    d.createElement(
      "div",
      { className: V(S, { [`${S}-has-title`]: $ }) },
      f,
      d.createElement(
        "div",
        { className: `${a}-paragraph` },
        $ && d.createElement("span", { className: `${a}-title` }, e.title),
        d.createElement("div", { className: `${a}-content` }, e.content),
      ),
    ),
    l === void 0 || typeof l == "function"
      ? d.createElement(
          Sr,
          { value: C },
          d.createElement(
            "div",
            { className: `${a}-btns` },
            typeof l == "function" ? l(w, { OkBtn: jn, CancelBtn: In }) : w,
          ),
        )
      : l,
    d.createElement(zs, { prefixCls: t }),
  );
}
const _s = (e) => {
    const {
        close: t,
        zIndex: n,
        maskStyle: o,
        direction: r,
        prefixCls: a,
        wrapClassName: i,
        rootPrefixCls: s,
        bodyStyle: l,
        closable: u = !1,
        onConfirm: c,
        styles: f,
      } = e,
      g = `${a}-confirm`,
      b = e.width || 416,
      h = e.style || {},
      p = e.mask === void 0 ? !0 : e.mask,
      m = e.maskClosable === void 0 ? !1 : e.maskClosable,
      y = V(g, `${g}-${e.type}`, { [`${g}-rtl`]: r === "rtl" }, e.className),
      [, v] = Jt(),
      C = d.useMemo(() => (n !== void 0 ? n : v.zIndexPopupBase + Fo), [n, v]);
    return d.createElement(
      zr,
      Object.assign({}, e, {
        className: y,
        wrapClassName: V({ [`${g}-centered`]: !!e.centered }, i),
        onCancel: () => {
          (t?.({ triggerCancel: !0 }), c?.(!1));
        },
        title: "",
        footer: null,
        transitionName: at(s || "", "zoom", e.transitionName),
        maskTransitionName: at(s || "", "fade", e.maskTransitionName),
        mask: p,
        maskClosable: m,
        style: h,
        styles: Object.assign({ body: l, mask: o }, f),
        width: b,
        zIndex: C,
        closable: u,
      }),
      d.createElement(Dr, Object.assign({}, e, { confirmPrefixCls: g })),
    );
  },
  _r = (e) => {
    const { rootPrefixCls: t, iconPrefixCls: n, direction: o, theme: r } = e;
    return d.createElement(
      en,
      { prefixCls: t, iconPrefixCls: n, direction: o, theme: r },
      d.createElement(_s, Object.assign({}, e)),
    );
  },
  Ie = [];
let Wr = "";
function qr() {
  return Wr;
}
const Ws = (e) => {
  var t, n;
  const { prefixCls: o, getContainer: r, direction: a } = e,
    i = ur(),
    s = d.useContext(ne),
    l = qr() || s.getPrefixCls(),
    u = o || `${l}-modal`;
  let c = r;
  return (
    c === !1 && (c = void 0),
    E.createElement(
      _r,
      Object.assign({}, e, {
        rootPrefixCls: l,
        prefixCls: u,
        iconPrefixCls: s.iconPrefixCls,
        theme: s.theme,
        direction: a ?? s.direction,
        locale: (n = (t = s.locale) === null || t === void 0 ? void 0 : t.Modal) !== null && n !== void 0 ? n : i,
        getContainer: c,
      }),
    )
  );
};
function tt(e) {
  const t = bo(),
    n = document.createDocumentFragment();
  let o = Object.assign(Object.assign({}, e), { close: l, open: !0 }),
    r,
    a;
  function i(...c) {
    var f;
    if (c.some((h) => h?.triggerCancel)) {
      var b;
      (f = e.onCancel) === null || f === void 0 || (b = f).call.apply(b, [e, () => {}].concat(B(c.slice(1))));
    }
    for (let h = 0; h < Ie.length; h++)
      if (Ie[h] === l) {
        Ie.splice(h, 1);
        break;
      }
    a();
  }
  function s(c) {
    (clearTimeout(r),
      (r = setTimeout(() => {
        const f = t.getPrefixCls(void 0, qr()),
          g = t.getIconPrefixCls(),
          b = t.getTheme(),
          h = E.createElement(Ws, Object.assign({}, c));
        a = dr()(
          E.createElement(en, { prefixCls: f, iconPrefixCls: g, theme: b }, t.holderRender ? t.holderRender(h) : h),
          n,
        );
      })));
  }
  function l(...c) {
    ((o = Object.assign(Object.assign({}, o), {
      open: !1,
      afterClose: () => {
        (typeof e.afterClose == "function" && e.afterClose(), i.apply(this, c));
      },
    })),
      o.visible && delete o.visible,
      s(o));
  }
  function u(c) {
    (typeof c == "function" ? (o = c(o)) : (o = Object.assign(Object.assign({}, o), c)), s(o));
  }
  return (s(o), Ie.push(l), { destroy: l, update: u });
}
function Gr(e) {
  return Object.assign(Object.assign({}, e), { type: "warning" });
}
function Ur(e) {
  return Object.assign(Object.assign({}, e), { type: "info" });
}
function kr(e) {
  return Object.assign(Object.assign({}, e), { type: "success" });
}
function Zr(e) {
  return Object.assign(Object.assign({}, e), { type: "error" });
}
function Kr(e) {
  return Object.assign(Object.assign({}, e), { type: "confirm" });
}
function qs({ rootPrefixCls: e }) {
  Wr = e;
}
var Gs = function (e, t) {
  var n = {};
  for (var o in e) Object.prototype.hasOwnProperty.call(e, o) && t.indexOf(o) < 0 && (n[o] = e[o]);
  if (e != null && typeof Object.getOwnPropertySymbols == "function")
    for (var r = 0, o = Object.getOwnPropertySymbols(e); r < o.length; r++)
      t.indexOf(o[r]) < 0 && Object.prototype.propertyIsEnumerable.call(e, o[r]) && (n[o[r]] = e[o[r]]);
  return n;
};
const Us = (e, t) => {
    var n,
      { afterClose: o, config: r } = e,
      a = Gs(e, ["afterClose", "config"]);
    const [i, s] = d.useState(!0),
      [l, u] = d.useState(r),
      { direction: c, getPrefixCls: f } = d.useContext(ne),
      g = f("modal"),
      b = f(),
      h = () => {
        var v;
        (o(), (v = l.afterClose) === null || v === void 0 || v.call(l));
      },
      p = (...v) => {
        var C;
        if ((s(!1), v.some((S) => S?.triggerCancel))) {
          var $;
          (C = l.onCancel) === null || C === void 0 || ($ = C).call.apply($, [l, () => {}].concat(B(v.slice(1))));
        }
      };
    d.useImperativeHandle(t, () => ({
      destroy: p,
      update: (v) => {
        u((C) => {
          const w = typeof v == "function" ? v(C) : v;
          return Object.assign(Object.assign({}, C), w);
        });
      },
    }));
    const m = (n = l.okCancel) !== null && n !== void 0 ? n : l.type === "confirm",
      [y] = ct("Modal", rt.Modal);
    return d.createElement(
      _r,
      Object.assign(
        { prefixCls: g, rootPrefixCls: b },
        l,
        {
          close: p,
          open: i,
          afterClose: h,
          okText: l.okText || (m ? y?.okText : y?.justOkText),
          direction: l.direction || c,
          cancelText: l.cancelText || y?.cancelText,
        },
        a,
      ),
    );
  },
  ks = d.forwardRef(Us);
let Yn = 0;
const Zs = d.memo(
  d.forwardRef((e, t) => {
    const [n, o] = Do();
    return (d.useImperativeHandle(t, () => ({ patchElement: o }), []), d.createElement(d.Fragment, null, n));
  }),
);
function Ks() {
  const e = d.useRef(null),
    [t, n] = d.useState([]);
  d.useEffect(() => {
    t.length &&
      (B(t).forEach((i) => {
        i();
      }),
      n([]));
  }, [t]);
  const o = d.useCallback(
    (a) =>
      function (s) {
        var l;
        Yn += 1;
        const u = d.createRef();
        let c;
        const f = new Promise((m) => {
          c = m;
        });
        let g = !1,
          b;
        const h = d.createElement(ks, {
          key: `modal-${Yn}`,
          config: a(s),
          ref: u,
          afterClose: () => {
            b?.();
          },
          isSilent: () => g,
          onConfirm: (m) => {
            c(m);
          },
        });
        return (
          (b = (l = e.current) === null || l === void 0 ? void 0 : l.patchElement(h)),
          b && Ie.push(b),
          {
            destroy: () => {
              function m() {
                var y;
                (y = u.current) === null || y === void 0 || y.destroy();
              }
              u.current ? m() : n((y) => [].concat(B(y), [m]));
            },
            update: (m) => {
              function y() {
                var v;
                (v = u.current) === null || v === void 0 || v.update(m);
              }
              u.current ? y() : n((v) => [].concat(B(v), [y]));
            },
            then: (m) => ((g = !0), f.then(m)),
          }
        );
      },
    [],
  );
  return [
    d.useMemo(() => ({ info: o(Ur), success: o(kr), error: o(Zr), warning: o(Gr), confirm: o(Kr) }), []),
    d.createElement(Zs, { key: "modal-holder", ref: e }),
  ];
}
function Xr(e) {
  return (t) =>
    d.createElement(
      en,
      { theme: { token: { motion: !1, zIndexPopupBase: 0 } } },
      d.createElement(e, Object.assign({}, t)),
    );
}
const Ll = (e, t, n, o, r) =>
  Xr((i) => {
    const { prefixCls: s, style: l } = i,
      u = d.useRef(null),
      [c, f] = d.useState(0),
      [g, b] = d.useState(0),
      [h, p] = jo(!1, { value: i.open }),
      { getPrefixCls: m } = d.useContext(ne),
      y = m(o || "select", s);
    d.useEffect(() => {
      if ((p(!0), typeof ResizeObserver < "u")) {
        const w = new ResizeObserver((S) => {
            const O = S[0].target;
            (f(O.offsetHeight + 8), b(O.offsetWidth));
          }),
          $ = setInterval(() => {
            var S;
            const O = r ? `.${r(y)}` : `.${y}-dropdown`,
              I = (S = u.current) === null || S === void 0 ? void 0 : S.querySelector(O);
            I && (clearInterval($), w.observe(I));
          }, 10);
        return () => {
          (clearInterval($), w.disconnect());
        };
      }
    }, []);
    let v = Object.assign(Object.assign({}, i), {
      style: Object.assign(Object.assign({}, l), { margin: 0 }),
      open: h,
      visible: h,
      getPopupContainer: () => u.current,
    });
    t && Object.assign(v, { [t]: { overflow: { adjustX: !1, adjustY: !1 } } });
    const C = { paddingBottom: c, position: "relative", minWidth: g };
    return d.createElement("div", { ref: u, style: C }, d.createElement(e, Object.assign({}, v)));
  });
var Xs = function (e, t) {
  var n = {};
  for (var o in e) Object.prototype.hasOwnProperty.call(e, o) && t.indexOf(o) < 0 && (n[o] = e[o]);
  if (e != null && typeof Object.getOwnPropertySymbols == "function")
    for (var r = 0, o = Object.getOwnPropertySymbols(e); r < o.length; r++)
      t.indexOf(o[r]) < 0 && Object.prototype.propertyIsEnumerable.call(e, o[r]) && (n[o[r]] = e[o[r]]);
  return n;
};
const Js = (e) => {
    const { prefixCls: t, className: n, closeIcon: o, closable: r, type: a, title: i, children: s, footer: l } = e,
      u = Xs(e, ["prefixCls", "className", "closeIcon", "closable", "type", "title", "children", "footer"]),
      { getPrefixCls: c } = d.useContext(ne),
      f = c(),
      g = t || c("modal"),
      b = mr(f),
      [h, p, m] = Ar(g, b),
      y = `${g}-confirm`;
    let v = {};
    return (
      a
        ? (v = {
            closable: r ?? !1,
            title: "",
            footer: "",
            children: d.createElement(
              Dr,
              Object.assign({}, e, { prefixCls: g, confirmPrefixCls: y, rootPrefixCls: f, content: s }),
            ),
          })
        : (v = {
            closable: r ?? !0,
            title: i,
            footer: l !== null && d.createElement(Mr, Object.assign({}, e)),
            children: s,
          }),
      h(
        d.createElement(
          Fr,
          Object.assign(
            { prefixCls: g, className: V(p, `${g}-pure-panel`, a && y, a && `${y}-${a}`, n, m, b) },
            u,
            { closeIcon: Br(g, o), closable: r },
            v,
          ),
        ),
      )
    );
  },
  Ys = Xr(Js);
function Jr(e) {
  return tt(Gr(e));
}
const ge = zr;
ge.useModal = Ks;
ge.info = function (t) {
  return tt(Ur(t));
};
ge.success = function (t) {
  return tt(kr(t));
};
ge.error = function (t) {
  return tt(Zr(t));
};
ge.warning = Jr;
ge.warn = Jr;
ge.confirm = function (t) {
  return tt(Kr(t));
};
ge.destroyAll = function () {
  for (; Ie.length;) {
    const t = Ie.pop();
    t && t();
  }
};
ge.config = qs;
ge._InternalPanelDoNotUseOrYouWillBeFired = Ys;
const Qs = "modalCustom__J9pNs",
  el = "isFooterLeft__g4pDG",
  tl = "hasFooter__TWvny",
  nl = "footerDefault__NjtTK",
  rl = "modalContent__KFqd6",
  ol = "isInfo__suXbT",
  al = "modalContentInner__zVtxe",
  il = "modalTitleBox__oT1OJ",
  sl = "hasFeedback__-lHd0",
  ll = "titleText__H5qw9",
  cl = "titleExtraBox__WdLT5",
  ul = "hasTitleExtraText__upOcK",
  dl = "titleExtraText__gLsvs",
  fl = "titleIcon__AfQv1",
  ml = "buttonFeedback__lrXo0",
  gl = "modalContained__nfO7o",
  X = {
    modalCustom: Qs,
    isFooterLeft: el,
    hasFooter: tl,
    footerDefault: nl,
    modalContent: rl,
    isInfo: ol,
    modalContentInner: al,
    modalTitleBox: il,
    hasFeedback: sl,
    titleText: ll,
    titleExtraBox: cl,
    hasTitleExtraText: ul,
    titleExtraText: dl,
    titleIcon: fl,
    buttonFeedback: ml,
    modalContained: gl,
  };
class Ve {
  static instance;
  FPS_THRESHOLD = 15;
  REPORT_THROTTLE = 5e3;
  SAMPLE_WINDOW = 1e3;
  BUFFER_SIZE = 120;
  enablefpsDetect = !1;
  enabled = !1;
  rafId = null;
  lastReportTime = 0;
  frameTimestamps = new Array(this.BUFFER_SIZE);
  bufferHead = 0;
  bufferTail = 0;
  bufferCount = 0;
  constructor() {}
  static getInstance() {
    return (Ve.instance || (Ve.instance = new Ve()), Ve.instance);
  }
  start() {
    if (this.enablefpsDetect) {
      if (this.enabled) {
        console.log("[FpsDetect] Already started");
        return;
      }
      ((this.enabled = !0),
        (this.bufferHead = 0),
        (this.bufferTail = 0),
        (this.bufferCount = 0),
        (this.lastReportTime = 0),
        this.loop(),
        console.log("[FpsDetect] Started"));
    }
  }
  stop() {
    this.enabled &&
      ((this.enabled = !1),
      this.rafId !== null && (cancelAnimationFrame(this.rafId), (this.rafId = null)),
      (this.bufferHead = 0),
      (this.bufferTail = 0),
      (this.bufferCount = 0),
      console.log("[FpsDetect] Stopped"));
  }
  loop = () => {
    if (!this.enabled) return;
    const t = performance.now();
    (this.addTimestamp(t), this.removeExpiredTimestamps(t));
    const n = this.calculateFps();
    (n > 0 && n < this.FPS_THRESHOLD && this.handleLowFps(n, t),
      this.enabled && (this.rafId = requestAnimationFrame(this.loop)));
  };
  addTimestamp(t) {
    ((this.frameTimestamps[this.bufferTail] = t),
      (this.bufferTail = (this.bufferTail + 1) % this.BUFFER_SIZE),
      this.bufferCount === this.BUFFER_SIZE
        ? (this.bufferHead = (this.bufferHead + 1) % this.BUFFER_SIZE)
        : this.bufferCount++);
  }
  removeExpiredTimestamps(t) {
    const n = t - this.SAMPLE_WINDOW;
    for (; this.bufferCount > 0 && this.frameTimestamps[this.bufferHead] <= n;)
      ((this.bufferHead = (this.bufferHead + 1) % this.BUFFER_SIZE), this.bufferCount--);
  }
  calculateFps() {
    if (this.bufferCount < 2) return 0;
    const t = this.frameTimestamps[this.bufferHead],
      n = (this.bufferTail - 1 + this.BUFFER_SIZE) % this.BUFFER_SIZE,
      r = this.frameTimestamps[n] - t;
    return r === 0 ? 0 : ((this.bufferCount - 1) / r) * 1e3;
  }
  handleLowFps(t, n) {
    const o = Date.now();
    if (!(o - this.lastReportTime < this.REPORT_THROTTLE)) {
      ((this.lastReportTime = o), console.warn(`[FpsDetect] Low FPS detected: ${t.toFixed(2)} fps`));
      try {
        window.infras?.logger?.recordLowFps
          ? window.infras.logger.recordLowFps(t, o)
          : console.warn("[FpsDetect] recordLowFps API not available");
      } catch (r) {
        console.error("[FpsDetect] Failed to report low FPS:", r);
      }
    }
  }
  isEnabled() {
    return this.enabled;
  }
  setEnableMainJankDetect(t) {
    this.enablefpsDetect = t;
  }
  getEnableMainJankDetect() {
    return this.enablefpsDetect;
  }
  getCurrentFps() {
    return this.calculateFps();
  }
}
Ve.getInstance();
const vl = async (e, t, n = !0, o) => {
    if ((t && t.preventDefault(), !e)) {
      console.warn("链接URL为空");
      return;
    }
    o && Ro({ Para1: e, Para2: o });
    try {
      n
        ? (window.utils.browser.createTab(e, !0), console.log("使用Browser窗口打开链接:", e))
        : (window.utils?.browser?.openWithDefaultBrowser
            ? await window.utils.browser.openWithDefaultBrowser(e)
            : window.open(e, "_blank", "noopener,noreferrer"),
          console.log("使用默认浏览器打开链接:", e));
    } catch (r) {
      console.error("打开链接失败:", r);
      try {
        window.open(e, "_blank", "noopener,noreferrer");
      } catch (a) {
        console.error("降级打开链接也失败:", a);
      }
    }
  },
  Qn = (e) => {
    let t;
    const n = new Set(),
      o = (u, c) => {
        const f = typeof u == "function" ? u(t) : u;
        if (!Object.is(f, t)) {
          const g = t;
          ((t = (c ?? (typeof f != "object" || f === null)) ? f : Object.assign({}, t, f)), n.forEach((b) => b(t, g)));
        }
      },
      r = () => t,
      s = { setState: o, getState: r, getInitialState: () => l, subscribe: (u) => (n.add(u), () => n.delete(u)) },
      l = (t = e(o, r, s));
    return s;
  },
  hl = (e) => (e ? Qn(e) : Qn),
  pl = (e) => e;
function bl(e, t = pl) {
  const n = E.useSyncExternalStore(
    e.subscribe,
    E.useCallback(() => t(e.getState()), [e, t]),
    E.useCallback(() => t(e.getInitialState()), [e, t]),
  );
  return (E.useDebugValue(n), n);
}
const er = (e) => {
    const t = hl(e),
      n = (o) => bl(t, o);
    return (Object.assign(n, t), n);
  },
  yl = (e) => (e ? er(e) : er),
  Cl = {
    modals: {
      common: null,
      settings: null,
      hardwareLow: null,
      batExecution: null,
      helper: null,
      accountManager: null,
      changeLog: null,
    },
  },
  xl = yl(() => Cl),
  { setState: $l, getState: Sl } = xl,
  wl = (e) => {
    const t = Sl();
    $l({ modals: { ...t.modals, ...e } });
  },
  tr = (e) => {
    (console.log("modalOpenChange", e), To.emit("modal-open-change", e));
  },
  Al = async () => new Promise((e) => setTimeout(() => e(document.querySelectorAll(".ant-modal").length > 0))),
  Yr = (e, t) => {
    wl({ [e]: t });
  },
  zl = (e = "common", t = {}) => {
    Yr(e, t);
  },
  Dl = (e = "common") => {
    Yr(e, null);
  };
function Fl(e) {
  if (typeof e != "string") return e;
  const t = /(https?:\/\/[A-Za-z0-9\-._~:/?#\[\]@!$&'()*+,;=%]+)/g,
    n = e.split(t);
  return n.length === 1
    ? e
    : n.map((o, r) => {
        if (/^https?:\/\//.test(o)) {
          const a = /[.,;!?)>\]]+$/,
            i = o.match(a),
            s = i ? o.slice(0, -i[0].length) : o,
            l = i ? i[0] : "";
          if (s.length > 8)
            return U.jsxs(
              E.Fragment,
              {
                children: [
                  U.jsx("a", {
                    href: s,
                    onClick: (u) => {
                      (u.preventDefault(), vl(s));
                    },
                    style: { color: "#3391ff", textDecoration: "underline", cursor: "pointer" },
                    children: s,
                  }),
                  l,
                ],
              },
              r,
            );
        }
        return o;
      });
}
const nr = d.createContext(void 0),
  El = (e) => {
    const { closeIcon: t = !0, width: n = 710, height: o = 428, mask: r = !1 } = e,
      a = d.useContext(nr),
      i = d.useRef(null),
      s = () => {
        e.onModalCancel?.();
      },
      l = t ? (e.keyboard ?? !0) : !1,
      u = !!e.open,
      c = e.getContainer !== void 0 ? e.getContainer : a,
      f = e.onConfirm !== void 0,
      g = e.onCancel !== void 0,
      b = () =>
        U.jsx("div", {
          className: X.footerDefault,
          children:
            (f || g) &&
            U.jsxs(Lo, {
              size: 24,
              children: [
                f &&
                  U.jsx($n, {
                    type: "primary",
                    onClick: e.onConfirm,
                    disabled: e.confirmDisabled || e.loading,
                    children: e.confirmText || "确定",
                  }),
                g &&
                  U.jsx($n, {
                    type: "secondary",
                    onClick: e.onCancel,
                    disabled: e.cancelDisabled,
                    children: e.cancelText || "取消",
                  }),
              ],
            }),
        }),
      h = () => {
        e.onConfirm && !e.loading && e.onConfirm();
      };
    (d.useEffect(() => {
      tr(u);
    }, [u]),
      d.useEffect(
        () => () => {
          (tr(!1), (i.current = null));
        },
        [],
      ));
    const p = () =>
        U.jsxs("div", {
          className: V(X.modalTitleBox, e.feedback && X.hasFeedback),
          children: [
            U.jsx("p", { className: X.titleText, children: e.title }),
            U.jsx("div", {
              className: V(X.titleExtraBox, e.titleExtraText && X.hasTitleExtraText),
              children: U.jsx("span", { className: X.titleExtraText, children: e.titleExtraText }),
            }),
            e.feedback &&
              U.jsx("div", {
                className: X.titleIcon,
                children: U.jsx("i", { className: X.buttonFeedback, onClick: e.feedback }),
              }),
          ],
        }),
      m = d.useCallback(($) => {
        if ($) {
          const S = $.closest(".ant-modal-content");
          i.current = S || null;
        } else i.current = null;
      }, []),
      y = d.useCallback(() => i.current || document.body, []),
      v = ($) => {
        if (typeof $ == "string") return Fl($);
        if (Array.isArray($)) return $.map((S, O) => U.jsx(E.Fragment, { children: v(S) }, O));
        if (E.isValidElement($)) {
          const S = $;
          if (S.props.children) return E.cloneElement(S, {}, v(S.props.children));
        }
        return $;
      },
      w = (e.autoLink ?? e.contentType === "info") ? v(e.children) : e.children;
    return U.jsx(ge, {
      onOk: h,
      wrapClassName: e.wrapClassName,
      rootClassName: c ? X.modalContained : "",
      mask: r,
      maskClosable: !1,
      closeIcon: t,
      centered: !0,
      title: U.jsx(p, {}),
      open: u,
      onCancel: s,
      className: V(X.modalCustom, e.footerType === "left" && X.isFooterLeft, e.footer && X.hasFooter, e.className),
      transitionName: "",
      destroyOnHidden: !0,
      width: n,
      height: o,
      footer: e.footer === !1 ? !1 : e.footer || b,
      keyboard: l,
      getContainer: c,
      children: U.jsx(nr.Provider, {
        value: y,
        children: U.jsx("div", {
          ref: m,
          className: V(
            X.modalContent,
            e.contentType === "info" && X.isInfo,
            e.contentClassName,
            !e.title && X.isNoTitle,
          ),
          "data-type": "modalContent",
          children: e.contentType === "info" ? U.jsx("div", { className: X.modalContentInner, children: w }) : w,
        }),
      }),
    });
  },
  Ol = "winModal__rz8Ou",
  Pl = "winModalWrap__hAkTN",
  rr = { winModal: Ol, winModalWrap: Pl },
  _l = (e) => {
    const { draggable: t = !0, ...n } = e;
    return U.jsxs(U.Fragment, {
      children: [
        t ? U.jsx("span", { className: "absolute top-0 left-0 w-full h-[56px] [-webkit-app-region:drag]" }) : null,
        U.jsx(El, { ...n, open: !0, className: V(rr.winModal, e.className), mask: !1, wrapClassName: rr.winModalWrap }),
      ],
    });
  };
export {
  la as A,
  Je as B,
  ts as C,
  Or as D,
  Ve as F,
  El as M,
  rn as P,
  De as S,
  hr as T,
  Ml as V,
  _l as W,
  vl as a,
  Dl as b,
  vr as c,
  Wn as d,
  ct as e,
  rs as f,
  Ko as g,
  Al as h,
  da as i,
  nr as j,
  Ns as k,
  Sa as l,
  Ll as m,
  qa as n,
  qn as o,
  Gn as p,
  yl as q,
  zo as r,
  zl as s,
  Hl as t,
  xl as u,
  Vl as v,
  Ao as w,
  tr as x,
};
