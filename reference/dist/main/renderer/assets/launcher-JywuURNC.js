import { m as w, R as _e, a6 as Ge } from "./tailwind-DQtP6n5j.js";
import { B as j } from "./basesrv-74goQQzz.js";
import { A as lt } from "./aiseesrv-Dupj8Cka.js";
import { i as ft } from "./message-center-D-tHVsMO.js";
import { l as $e } from "./mitt-Jadc1If9.js";
var Ye = { exports: {} },
  Xe = {};
/**
 * @license React
 * use-sync-external-store-shim.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ var X = w;
function dt(e, t) {
  return (e === t && (e !== 0 || 1 / e === 1 / t)) || (e !== e && t !== t);
}
var gt = typeof Object.is == "function" ? Object.is : dt,
  mt = X.useState,
  pt = X.useEffect,
  ht = X.useLayoutEffect,
  vt = X.useDebugValue;
function wt(e, t) {
  var n = t(),
    r = mt({ inst: { value: n, getSnapshot: t } }),
    s = r[0].inst,
    i = r[1];
  return (
    ht(
      function () {
        ((s.value = n), (s.getSnapshot = t), ge(s) && i({ inst: s }));
      },
      [e, n, t],
    ),
    pt(
      function () {
        return (
          ge(s) && i({ inst: s }),
          e(function () {
            ge(s) && i({ inst: s });
          })
        );
      },
      [e],
    ),
    vt(n),
    n
  );
}
function ge(e) {
  var t = e.getSnapshot;
  e = e.value;
  try {
    var n = t();
    return !gt(e, n);
  } catch {
    return !0;
  }
}
function Et(e, t) {
  return t();
}
var St = typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u" ? Et : wt;
Xe.useSyncExternalStore = X.useSyncExternalStore !== void 0 ? X.useSyncExternalStore : St;
Ye.exports = Xe;
var yt = Ye.exports;
const Qe = 0,
  Ze = 1,
  et = 2,
  qe = 3;
var Be = Object.prototype.hasOwnProperty;
function Se(e, t) {
  var n, r;
  if (e === t) return !0;
  if (e && t && (n = e.constructor) === t.constructor) {
    if (n === Date) return e.getTime() === t.getTime();
    if (n === RegExp) return e.toString() === t.toString();
    if (n === Array) {
      if ((r = e.length) === t.length) for (; r-- && Se(e[r], t[r]););
      return r === -1;
    }
    if (!n || typeof e == "object") {
      r = 0;
      for (n in e) if ((Be.call(e, n) && ++r && !Be.call(t, n)) || !(n in t) || !Se(e[n], t[n])) return !1;
      return Object.keys(t).length === r;
    }
  }
  return e !== e && t !== t;
}
const k = new WeakMap(),
  G = () => {},
  b = G(),
  ye = Object,
  c = (e) => e === b,
  U = (e) => typeof e == "function",
  $ = (e, t) => ({ ...e, ...t }),
  tt = (e) => U(e.then),
  me = {},
  ie = {},
  Le = "undefined",
  ne = typeof window != Le,
  Re = typeof document != Le,
  Rt = ne && "Deno" in window,
  Tt = () => ne && typeof window.requestAnimationFrame != Le,
  nt = (e, t) => {
    const n = k.get(e);
    return [
      () => (!c(t) && e.get(t)) || me,
      (r) => {
        if (!c(t)) {
          const s = e.get(t);
          (t in ie || (ie[t] = s), n[5](t, $(s, r), s || me));
        }
      },
      n[6],
      () => (!c(t) && t in ie ? ie[t] : (!c(t) && e.get(t)) || me),
    ];
  };
let Te = !0;
const bt = () => Te,
  [be, De] =
    ne && window.addEventListener
      ? [window.addEventListener.bind(window), window.removeEventListener.bind(window)]
      : [G, G],
  Dt = () => {
    const e = Re && document.visibilityState;
    return c(e) || e !== "hidden";
  },
  Ot = (e) => (
    Re && document.addEventListener("visibilitychange", e),
    be("focus", e),
    () => {
      (Re && document.removeEventListener("visibilitychange", e), De("focus", e));
    }
  ),
  It = (e) => {
    const t = () => {
        ((Te = !0), e());
      },
      n = () => {
        Te = !1;
      };
    return (
      be("online", t),
      be("offline", n),
      () => {
        (De("online", t), De("offline", n));
      }
    );
  },
  Ct = { isOnline: bt, isVisible: Dt },
  _t = { initFocus: Ot, initReconnect: It },
  He = !_e.useId,
  te = !ne || Rt,
  Lt = (e) => (Tt() ? window.requestAnimationFrame(e) : setTimeout(e, 1)),
  pe = te ? w.useEffect : w.useLayoutEffect,
  he = typeof navigator < "u" && navigator.connection,
  Je = !te && he && (["slow-2g", "2g"].includes(he.effectiveType) || he.saveData),
  ce = new WeakMap(),
  At = (e) => ye.prototype.toString.call(e),
  ve = (e, t) => e === `[object ${t}]`;
let Ft = 0;
const Oe = (e) => {
    const t = typeof e,
      n = At(e),
      r = ve(n, "Date"),
      s = ve(n, "RegExp"),
      i = ve(n, "Object");
    let a, u;
    if (ye(e) === e && !r && !s) {
      if (((a = ce.get(e)), a)) return a;
      if (((a = ++Ft + "~"), ce.set(e, a), Array.isArray(e))) {
        for (a = "@", u = 0; u < e.length; u++) a += Oe(e[u]) + ",";
        ce.set(e, a);
      }
      if (i) {
        a = "#";
        const m = ye.keys(e).sort();
        for (; !c((u = m.pop()));) c(e[u]) || (a += u + ":" + Oe(e[u]) + ",");
        ce.set(e, a);
      }
    } else a = r ? e.toJSON() : t == "symbol" ? e.toString() : t == "string" ? JSON.stringify(e) : "" + e;
    return a;
  },
  Ae = (e) => {
    if (U(e))
      try {
        e = e();
      } catch {
        e = "";
      }
    const t = e;
    return ((e = typeof e == "string" ? e : (Array.isArray(e) ? e.length : e) ? Oe(e) : ""), [e, t]);
  };
let Ut = 0;
const Ie = () => ++Ut;
async function rt(...e) {
  const [t, n, r, s] = e,
    i = $({ populateCache: !0, throwOnError: !0 }, typeof s == "boolean" ? { revalidate: s } : s || {});
  let a = i.populateCache;
  const u = i.rollbackOnError;
  let m = i.optimisticData;
  const I = (E) => (typeof u == "function" ? u(E) : u !== !1),
    h = i.throwOnError;
  if (U(n)) {
    const E = n,
      g = [],
      L = t.keys();
    for (const S of L) !/^\$(inf|sub)\$/.test(S) && E(t.get(S)._k) && g.push(S);
    return Promise.all(g.map(d));
  }
  return d(n);
  async function d(E) {
    const [g] = Ae(E);
    if (!g) return;
    const [L, S] = nt(t, g),
      [ue, o, re, Q] = k.get(t),
      W = () => {
        const D = ue[g];
        return (U(i.revalidate) ? i.revalidate(L().data, E) : i.revalidate !== !1) &&
          (delete re[g], delete Q[g], D && D[0])
          ? D[0](et).then(() => L().data)
          : L().data;
      };
    if (e.length < 3) return W();
    let T = r,
      x,
      A = !1;
    const v = Ie();
    o[g] = [v, 0];
    const H = !c(m),
      F = L(),
      J = F.data,
      se = F._c,
      q = c(se) ? J : se;
    if ((H && ((m = U(m) ? m(q, J) : m), S({ data: m, _c: q })), U(T)))
      try {
        T = T(q);
      } catch (D) {
        ((x = D), (A = !0));
      }
    if (T && tt(T))
      if (
        ((T = await T.catch((D) => {
          ((x = D), (A = !0));
        })),
        v !== o[g][0])
      ) {
        if (A) throw x;
        return T;
      } else A && H && I(x) && ((a = !0), S({ data: q, _c: b }));
    if (a && !A)
      if (U(a)) {
        const D = a(T, q);
        S({ data: D, error: b, _c: b });
      } else S({ data: T, error: b, _c: b });
    if (
      ((o[g][1] = Ie()),
      Promise.resolve(W()).then(() => {
        S({ _c: b });
      }),
      A)
    ) {
      if (h) throw x;
      return;
    }
    return T;
  }
}
const Ke = (e, t) => {
    for (const n in e) e[n][0] && e[n][0](t);
  },
  Vt = (e, t) => {
    if (!k.has(e)) {
      const n = $(_t, t),
        r = Object.create(null),
        s = rt.bind(b, e);
      let i = G;
      const a = Object.create(null),
        u = (h, d) => {
          const E = a[h] || [];
          return ((a[h] = E), E.push(d), () => E.splice(E.indexOf(d), 1));
        },
        m = (h, d, E) => {
          e.set(h, d);
          const g = a[h];
          if (g) for (const L of g) L(d, E);
        },
        I = () => {
          if (
            !k.has(e) &&
            (k.set(e, [r, Object.create(null), Object.create(null), Object.create(null), s, m, u]), !te)
          ) {
            const h = n.initFocus(setTimeout.bind(b, Ke.bind(b, r, Qe))),
              d = n.initReconnect(setTimeout.bind(b, Ke.bind(b, r, Ze)));
            i = () => {
              (h && h(), d && d(), k.delete(e));
            };
          }
        };
      return (I(), [e, s, I, i]);
    }
    return [e, k.get(e)[4]];
  },
  Nt = (e, t, n, r, s) => {
    const i = n.errorRetryCount,
      a = s.retryCount,
      u = ~~((Math.random() + 0.5) * (1 << (a < 8 ? a : 8))) * n.errorRetryInterval;
    (!c(i) && a > i) || setTimeout(r, u, s);
  },
  xt = Se,
  [st, Ce] = Vt(new Map()),
  Mt = $(
    {
      onLoadingSlow: G,
      onSuccess: G,
      onError: G,
      onErrorRetry: Nt,
      onDiscarded: G,
      revalidateOnFocus: !0,
      revalidateOnReconnect: !0,
      revalidateIfStale: !0,
      shouldRetryOnError: !0,
      errorRetryInterval: Je ? 1e4 : 5e3,
      focusThrottleInterval: 5 * 1e3,
      dedupingInterval: 2 * 1e3,
      loadingTimeout: Je ? 5e3 : 3e3,
      compare: xt,
      isPaused: () => !1,
      cache: st,
      mutate: Ce,
      fallback: {},
    },
    Ct,
  ),
  Pt = (e, t) => {
    const n = $(e, t);
    if (t) {
      const { use: r, fallback: s } = e,
        { use: i, fallback: a } = t;
      (r && i && (n.use = r.concat(i)), s && a && (n.fallback = $(s, a)));
    }
    return n;
  },
  kt = w.createContext({}),
  jt = "$inf$",
  at = ne && window.__SWR_DEVTOOLS_USE__,
  Wt = at ? window.__SWR_DEVTOOLS_USE__ : [],
  Gt = () => {
    at && (window.__SWR_DEVTOOLS_REACT__ = _e);
  },
  $t = (e) => (U(e[1]) ? [e[0], e[1], e[2] || {}] : [e[0], null, (e[1] === null ? e[2] : e[1]) || {}]),
  qt = () => {
    const e = w.useContext(kt);
    return w.useMemo(() => $(Mt, e), [e]);
  },
  Bt = (e) => (t, n, r) =>
    e(
      t,
      n &&
        ((...i) => {
          const [a] = Ae(t),
            [, , , u] = k.get(st);
          if (a.startsWith(jt)) return n(...i);
          const m = u[a];
          return c(m) ? n(...i) : (delete u[a], m);
        }),
      r,
    ),
  Ht = Wt.concat(Bt),
  Jt = (e) =>
    function (...n) {
      const r = qt(),
        [s, i, a] = $t(n),
        u = Pt(r, a);
      let m = e;
      const { use: I } = u,
        h = (I || []).concat(Ht);
      for (let d = h.length; d--;) m = h[d](m);
      return m(s, i || u.fetcher || null, u);
    },
  Kt = (e, t, n) => {
    const r = t[e] || (t[e] = []);
    return (
      r.push(n),
      () => {
        const s = r.indexOf(n);
        s >= 0 && ((r[s] = r[r.length - 1]), r.pop());
      }
    );
  };
Gt();
const we =
    _e.use ||
    ((e) => {
      switch (e.status) {
        case "pending":
          throw e;
        case "fulfilled":
          return e.value;
        case "rejected":
          throw e.reason;
        default:
          throw (
            (e.status = "pending"),
            e.then(
              (t) => {
                ((e.status = "fulfilled"), (e.value = t));
              },
              (t) => {
                ((e.status = "rejected"), (e.reason = t));
              },
            ),
            e
          );
      }
    }),
  Ee = { dedupe: !0 },
  ze = Promise.resolve(b),
  zt = (e, t, n) => {
    const {
        cache: r,
        compare: s,
        suspense: i,
        fallbackData: a,
        revalidateOnMount: u,
        revalidateIfStale: m,
        refreshInterval: I,
        refreshWhenHidden: h,
        refreshWhenOffline: d,
        keepPreviousData: E,
      } = n,
      [g, L, S, ue] = k.get(r),
      [o, re] = Ae(e),
      Q = w.useRef(!1),
      W = w.useRef(!1),
      T = w.useRef(o),
      x = w.useRef(t),
      A = w.useRef(n),
      v = () => A.current,
      H = () => v().isVisible() && v().isOnline(),
      [F, J, se, q] = nt(r, o),
      D = w.useRef({}).current,
      Z = c(a) ? (c(n.fallback) ? b : n.fallback[o]) : a,
      Ue = (l, p) => {
        for (const y in D) {
          const f = y;
          if (f === "data") {
            if (!s(l[f], p[f]) && (!c(l[f]) || !s(oe, p[f]))) return !1;
          } else if (p[f] !== l[f]) return !1;
        }
        return !0;
      },
      Ve = w.useMemo(() => {
        const l = !o || !t ? !1 : c(u) ? (v().isPaused() || i ? !1 : m !== !1) : u,
          p = (O) => {
            const M = $(O);
            return (delete M._k, l ? { isValidating: !0, isLoading: !0, ...M } : M);
          },
          y = F(),
          f = q(),
          _ = p(y),
          Y = y === f ? _ : p(f);
        let R = _;
        return [
          () => {
            const O = p(F());
            return Ue(O, R)
              ? ((R.data = O.data),
                (R.isLoading = O.isLoading),
                (R.isValidating = O.isValidating),
                (R.error = O.error),
                R)
              : ((R = O), O);
          },
          () => Y,
        ];
      }, [r, o]),
      K = yt.useSyncExternalStore(
        w.useCallback(
          (l) =>
            se(o, (p, y) => {
              Ue(y, p) || l();
            }),
          [r, o],
        ),
        Ve[0],
        Ve[1],
      ),
      Ne = !Q.current,
      ot = g[o] && g[o].length > 0,
      z = K.data,
      B = c(z) ? (Z && tt(Z) ? we(Z) : Z) : z,
      ae = K.error,
      le = w.useRef(B),
      oe = E ? (c(z) ? (c(le.current) ? B : le.current) : z) : B,
      xe = ot && !c(ae) ? !1 : Ne && !c(u) ? u : v().isPaused() ? !1 : i ? (c(B) ? !1 : m) : c(B) || m,
      Me = !!(o && t && Ne && xe),
      it = c(K.isValidating) ? Me : K.isValidating,
      ct = c(K.isLoading) ? Me : K.isLoading,
      ee = w.useCallback(
        async (l) => {
          const p = x.current;
          if (!o || !p || W.current || v().isPaused()) return !1;
          let y,
            f,
            _ = !0;
          const Y = l || {},
            R = !S[o] || !Y.dedupe,
            O = () => (He ? !W.current && o === T.current && Q.current : o === T.current),
            M = { isValidating: !1, isLoading: !1 },
            ke = () => {
              J(M);
            },
            je = () => {
              const C = S[o];
              C && C[1] === f && delete S[o];
            },
            We = { isValidating: !0 };
          c(F().data) && (We.isLoading = !0);
          try {
            if (
              (R &&
                (J(We),
                n.loadingTimeout &&
                  c(F().data) &&
                  setTimeout(() => {
                    _ && O() && v().onLoadingSlow(o, n);
                  }, n.loadingTimeout),
                (S[o] = [p(re), Ie()])),
              ([y, f] = S[o]),
              (y = await y),
              R && setTimeout(je, n.dedupingInterval),
              !S[o] || S[o][1] !== f)
            )
              return (R && O() && v().onDiscarded(o), !1);
            M.error = b;
            const C = L[o];
            if (!c(C) && (f <= C[0] || f <= C[1] || C[1] === 0)) return (ke(), R && O() && v().onDiscarded(o), !1);
            const P = F().data;
            ((M.data = s(P, y) ? P : y), R && O() && v().onSuccess(y, o, n));
          } catch (C) {
            je();
            const P = v(),
              { shouldRetryOnError: fe } = P;
            P.isPaused() ||
              ((M.error = C),
              R &&
                O() &&
                (P.onError(C, o, P),
                (fe === !0 || (U(fe) && fe(C))) &&
                  (!v().revalidateOnFocus || !v().revalidateOnReconnect || H()) &&
                  P.onErrorRetry(
                    C,
                    o,
                    P,
                    (ut) => {
                      const de = g[o];
                      de && de[0] && de[0](qe, ut);
                    },
                    { retryCount: (Y.retryCount || 0) + 1, dedupe: !0 },
                  )));
          }
          return ((_ = !1), ke(), !0);
        },
        [o, r],
      ),
      Pe = w.useCallback((...l) => rt(r, T.current, ...l), []);
    if (
      (pe(() => {
        ((x.current = t), (A.current = n), c(z) || (le.current = z));
      }),
      pe(() => {
        if (!o) return;
        const l = ee.bind(b, Ee);
        let p = 0;
        v().revalidateOnFocus && (p = Date.now() + v().focusThrottleInterval);
        const f = Kt(o, g, (_, Y = {}) => {
          if (_ == Qe) {
            const R = Date.now();
            v().revalidateOnFocus && R > p && H() && ((p = R + v().focusThrottleInterval), l());
          } else if (_ == Ze) v().revalidateOnReconnect && H() && l();
          else {
            if (_ == et) return ee();
            if (_ == qe) return ee(Y);
          }
        });
        return (
          (W.current = !1),
          (T.current = o),
          (Q.current = !0),
          J({ _k: re }),
          xe && (S[o] || (c(B) || te ? l() : Lt(l))),
          () => {
            ((W.current = !0), f());
          }
        );
      }, [o]),
      pe(() => {
        let l;
        function p() {
          const f = U(I) ? I(F().data) : I;
          f && l !== -1 && (l = setTimeout(y, f));
        }
        function y() {
          !F().error && (h || v().isVisible()) && (d || v().isOnline()) ? ee(Ee).then(p) : p();
        }
        return (
          p(),
          () => {
            l && (clearTimeout(l), (l = -1));
          }
        );
      }, [I, h, d, o]),
      w.useDebugValue(oe),
      i)
    ) {
      const l = o && c(B);
      if (!He && te && l) throw new Error("Fallback data is required when using Suspense in SSR.");
      l && ((x.current = t), (A.current = n), (W.current = !1));
      const p = ue[o],
        y = !c(p) && l ? Pe(p) : ze;
      if ((we(y), !c(ae) && l)) throw ae;
      const f = l ? ee(Ee) : ze;
      (!c(oe) && l && ((f.status = "fulfilled"), (f.value = !0)), we(f));
    }
    return {
      mutate: Pe,
      get data() {
        return ((D.data = !0), oe);
      },
      get error() {
        return ((D.error = !0), ae);
      },
      get isValidating() {
        return ((D.isValidating = !0), it);
      },
      get isLoading() {
        return ((D.isLoading = !0), ct);
      },
    };
  },
  V = Jt(zt),
  Fe = 30 * 1e3,
  N = { revalidateOnFocus: !0, revalidateOnReconnect: !0, focusThrottleInterval: 5 * 60 * 1e3, keepPreviousData: !0 },
  rn = () => {
    const {
      data: e,
      error: t,
      isLoading: n,
    } = V("getAllConf", async () => await (await j.getInstance()).getAllConfFrontend(), N);
    return { data: e, error: t, isLoading: n };
  },
  sn = async () => {
    try {
      const t = await (await j.getInstance()).getFaceImage();
      if (t === null) throw new Error("Failed to get face image configuration");
      return t;
    } catch (e) {
      return (
        console.error("[launcher] getFaceImage failed:", { error: e instanceof Error ? e.message : "Unknown error" }),
        null
      );
    }
  },
  an = async (e) => {
    if (!e || e <= 0)
      return (
        console.warn("[launcher] setFaceImageProgress: invalid imageId"),
        { ret: -1, msg: "Invalid imageId", data: void 0 }
      );
    try {
      return await (await j.getInstance()).setFaceImageProgress(e);
    } catch (t) {
      return (
        console.error("[launcher] setFaceImageProgress failed:", {
          imageId: e,
          error: t instanceof Error ? t.message : "Unknown error",
        }),
        { ret: -1, msg: `Set face image progress failed: ${t instanceof Error ? t.message : "未知错误"}`, data: void 0 }
      );
    }
  },
  on = () => {
    const { data: e, error: t, isLoading: n } = V("getAds", async () => await (await j.getInstance()).getAds(), N);
    return { data: e, error: t, isLoading: n };
  },
  Yt = (e) =>
    e
      ? e.bulletinType === 3
        ? {
            defaultJumpUrl: e.bulletinData?.DefaultJumpUrl || "",
            items:
              e.infoData?.info_sections?.map((t) => ({
                key: t.tag_alias,
                text: t.tag_alias,
                items:
                  t.infos?.slice(0, 3).map((n, r) => {
                    let s;
                    try {
                      s = decodeURIComponent(n.title);
                    } catch (i) {
                      (console.error(i), (s = n.title));
                    }
                    return {
                      id: `${n.release_time} ${r}`,
                      title: s,
                      time: `${Ge(n.release_time).format("MM/DD")}`,
                      link: n.url || "",
                    };
                  }) ?? [],
              })) ?? [],
          }
        : {
            defaultJumpUrl: e.bulletinData?.DefaultJumpUrl || "",
            items:
              e.bulletinData?.tags?.map((t) => ({
                key: t.iTag,
                text: t.sTag,
                items:
                  t.Content?.items
                    ?.slice(0, 3)
                    ?.map((n) => ({
                      id: `${n.iId}`,
                      title: n.sTitle,
                      time: `${Ge(n.sIdxTime).format("MM/DD")}`,
                      link: n.sRedirectURL || "",
                    })) ?? [],
              })) ?? [],
          }
      : { defaultJumpUrl: "", items: [] },
  cn = () => {
    const {
      data: e,
      error: t,
      isLoading: n,
    } = V(
      "getBulletin",
      async () => {
        const s = await (await j.getInstance()).getBulletin();
        return Yt(s);
      },
      N,
    );
    return { data: e, error: t, isLoading: n };
  },
  un = () => {
    const {
      data: e,
      error: t,
      isLoading: n,
    } = V("getReflinks", async () => await (await j.getInstance()).getReflinks(), N);
    return { data: e, error: t, isLoading: n };
  },
  ln = (e) => {
    const {
      data: t,
      error: n,
      isLoading: r,
      mutate: s,
    } = V(
      `useUserGrayFeatureConf${e?.openid || ""}`,
      async () => await (await j.getInstance()).getUserGrayFeatureConf(),
      { ...N, focusThrottleInterval: Fe },
    );
    return { data: t, error: n, isLoading: r, mutate: s };
  },
  fn = (e) => {
    const {
      data: t,
      error: n,
      isLoading: r,
      mutate: s,
    } = V(
      e ? "useUserGrayFeature" : null,
      async () => {
        const { baseSrv: i } = window.utils;
        return await i.getUserGrayFeature();
      },
      { ...N, focusThrottleInterval: Fe },
    );
    return { data: t, error: n, isLoading: r, mutate: s };
  },
  dn = (e, t) => {
    const n = w.useMemo(
        () =>
          !e || !t?.length
            ? null
            : `gameGrayFeatures:${t
                .map((d) => `gray:${$e(d.identify)}`)
                .sort()
                .join("|")}`,
        [t, e],
      ),
      {
        data: r,
        error: s,
        isLoading: i,
        mutate: a,
      } = V(
        n,
        async () => {
          if (!e || !t?.length) return;
          const h = await Promise.all(
              t.map(async (E) => {
                try {
                  const { baseSrv: g } = window.utils;
                  return await g.getUserGrayFeature(E.identify);
                } catch {
                  return;
                }
              }),
            ),
            d = {};
          return (
            t.forEach((E, g) => {
              h[g] && (d[$e(E.identify)] = h[g]);
            }),
            d
          );
        },
        { ...N, focusThrottleInterval: Fe },
      ),
      [u, m] = w.useState(0),
      I = w.useCallback(() => a().then((h) => (m((d) => d + 1), h)), [a]);
    return { grayFeaturesMap: r, error: s, isLoading: i, mutateAll: I, version: u };
  },
  gn = () => {
    const {
      data: e,
      error: t,
      isLoading: n,
    } = V(
      "getAllSystemTipsList",
      async () => {
        const r = await ft(),
          s = Object.keys(r).map(Number);
        return (await (await j.getInstance()).getBatchSystemTips(s))?.list ?? [];
      },
      N,
    );
    return { data: e, error: t, isLoading: n };
  },
  mn = () => {
    const {
      data: e,
      error: t,
      isLoading: n,
    } = V("getLauncherUpdateLog", async () => await (await j.getInstance()).getLauncherUpdateLog(), N);
    return { data: e, error: t, isLoading: n };
  },
  pn = () => {
    const {
      data: e,
      error: t,
      isLoading: n,
    } = V(
      "getFeedbackMessages",
      async () => {
        const s = await window.modules.launcherLogin.getUserLoginState();
        return await (await lt.getInstance()).getFeedbackMessages(s.loginInfo?.openid);
      },
      N,
    );
    return { data: e, error: t, isLoading: n };
  },
  hn = () => {
    const e = ["useUserGrayFeature", "getReflinks"];
    (Ce((t) => typeof t == "string" && e.some((n) => t.startsWith(n)), void 0, { revalidate: !0 }),
      Ce((t) => (typeof t != "string" ? !1 : !e.some((n) => t.startsWith(n)))));
  };
export {
  gn as a,
  pn as b,
  un as c,
  fn as d,
  dn as e,
  on as f,
  rn as g,
  cn as h,
  mn as i,
  sn as j,
  hn as r,
  an as s,
  ln as u,
};
