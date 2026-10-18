const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      "./index-Dhc20IIH.js",
      "./tailwind-DQtP6n5j.js",
      "./tailwind-g2nTid1M.css",
      "./index-BbZvsS9U.js",
      "./index-CzrgshKH.js",
      "./index-CY3MW7py.css",
      "./mitt-Jadc1If9.js",
      "./configs-4OMm7zpv.js",
      "./index-WCnLFWUe.js",
      "./index-Csj5QYKI.css",
      "./index-CGSyTzBA.css",
      "./lodash-CCyj-dLb.js",
      "./aiseesrv-Dupj8Cka.js",
      "./basesrv-74goQQzz.js",
      "./service-cQURVrXX.js",
      "./index-BL_34-LM.js",
      "./index-CpGumliM.js",
      "./index-7zMq70QV.js",
      "./useVariants-BQ3E5JMd.js",
      "./index-Cc-NywIK.css",
      "./Input-B9KWeLR4.js",
      "./EyeOutlined-Dj2wgfFj.js",
      "./index-CvhCrDcB.js",
      "./index-CRZLHXBJ.css",
      "./index-ia6WZ_dL.js",
      "./index-BhVYLASC.css",
      "./index-DXo20xKw.js",
      "./index-DqkfwRoI.css",
      "./progress-0EHr7VZK.js",
      "./window-BSEMtA91.js",
      "./tips-kMAwcMAe.js",
      "./context-Ban6dx9f.js",
      "./index-CCI4qPdT.css",
      "./index-d-GImDr3.js",
      "./index-Dr7TFaGR.js",
      "./index-Dhnq2tIe.js",
      "./index-DDlKLidw.css",
      "./index-DzZUZkZW.js",
      "./websocket-B1Mj7-OZ.js",
      "./upgrader-CICuTijd.js",
      "./event-DdbNMbUw.js",
      "./index-DNT89nIR.js",
      "./pet-nZa_Q1Is.js",
      "./index-CbVHYuvq.css",
      "./index-Di5eJ1ev.js",
      "./index-BH_x3CYZ.js",
      "./index-B4hdJJoS.js",
      "./index-CdhChqlM.css",
      "./index-CBFRn2X5.js",
      "./index-BRbnR670.css",
      "./index-C7Z26VPw.js",
      "./index-BSuYgyU4.css",
      "./index-D3KfuIHC.js",
      "./index-BpFPX6Mv.css",
      "./index-DVlLj_z7.js",
      "./index-BwR31gC8.css",
      "./icon-light-loading-CcTsF_3N.js",
      "./upgrader-CAAdElCq.js",
      "./thin-client-dnf-KKRpFLK5.js",
      "./thin-client-service-DuF0pnVc.js",
      "./index-DNX6JmV9.css",
      "./index-A2rE5sfP.js",
      "./index-CmMUR3zD.css",
      "./index-0Bm7Br77.js",
      "./launcher-JywuURNC.js",
      "./message-center-D-tHVsMO.js",
      "./index-7SFCfQgu.js",
      "./addEventListener-DFlBRjSI.js",
      "./index-8jVxxV8N.css",
      "./index-2SYTDBH7.js",
      "./index-CaPzQ0Y9.css",
      "./index-kfNzPbLj.js",
      "./dnf-game-assist-DeIVt-Rn.js",
      "./sub-account-BCSATaWo.js",
      "./wechat-CRyBKYKn.js",
      "./index-CizlcRe1.js",
      "./index-C9eS4YXm.css",
      "./index-DCsecjs9.css",
      "./index-BWieQBKj.js",
      "./index-CZjb8gYL.js",
      "./index-BHYry0qd.css",
      "./index-CNN56RIL.css",
      "./index-Dy1rd2VB.js",
      "./index-Coz993QB.js",
      "./index-CImRZHoG.css",
      "./index-DARGU8nJ.css",
    ]),
) => i.map((i) => d[i]);
import {
  m as i,
  ae as k,
  af as $e,
  J as Fe,
  ab as Te,
  z as C,
  ac as Ie,
  ad as De,
  E as Ae,
} from "./tailwind-DQtP6n5j.js";
/**
 * react-router v7.9.4
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */ var se = "popstate";
function Me(e = {}) {
  function t(a, o) {
    let { pathname: l = "/", search: u = "", hash: s = "" } = I(a.location.hash.substring(1));
    return (
      !l.startsWith("/") && !l.startsWith(".") && (l = "/" + l),
      X(
        "",
        { pathname: l, search: u, hash: s },
        (o.state && o.state.usr) || null,
        (o.state && o.state.key) || "default",
      )
    );
  }
  function r(a, o) {
    let l = a.document.querySelector("base"),
      u = "";
    if (l && l.getAttribute("href")) {
      let s = a.location.href,
        c = s.indexOf("#");
      u = c === -1 ? s : s.slice(0, c);
    }
    return u + "#" + (typeof o == "string" ? o : B(o));
  }
  function n(a, o) {
    L(a.pathname.charAt(0) === "/", `relative pathnames are not supported in hash history.push(${JSON.stringify(o)})`);
  }
  return Oe(t, r, n, e);
}
function x(e, t) {
  if (e === !1 || e === null || typeof e > "u") throw new Error(t);
}
function L(e, t) {
  if (!e) {
    typeof console < "u" && console.warn(t);
    try {
      throw new Error(t);
    } catch {}
  }
}
function Ne() {
  return Math.random().toString(36).substring(2, 10);
}
function ue(e, t) {
  return { usr: e.state, key: e.key, idx: t };
}
function X(e, t, r = null, n) {
  return {
    pathname: typeof e == "string" ? e : e.pathname,
    search: "",
    hash: "",
    ...(typeof t == "string" ? I(t) : t),
    state: r,
    key: (t && t.key) || n || Ne(),
  };
}
function B({ pathname: e = "/", search: t = "", hash: r = "" }) {
  return (
    t && t !== "?" && (e += t.charAt(0) === "?" ? t : "?" + t),
    r && r !== "#" && (e += r.charAt(0) === "#" ? r : "#" + r),
    e
  );
}
function I(e) {
  let t = {};
  if (e) {
    let r = e.indexOf("#");
    r >= 0 && ((t.hash = e.substring(r)), (e = e.substring(0, r)));
    let n = e.indexOf("?");
    (n >= 0 && ((t.search = e.substring(n)), (e = e.substring(0, n))), e && (t.pathname = e));
  }
  return t;
}
function Oe(e, t, r, n = {}) {
  let { window: a = document.defaultView, v5Compat: o = !1 } = n,
    l = a.history,
    u = "POP",
    s = null,
    c = d();
  c == null && ((c = 0), l.replaceState({ ...l.state, idx: c }, ""));
  function d() {
    return (l.state || { idx: null }).idx;
  }
  function h() {
    u = "POP";
    let m = d(),
      p = m == null ? null : m - c;
    ((c = m), s && s({ action: u, location: w.location, delta: p }));
  }
  function y(m, p) {
    u = "PUSH";
    let f = X(w.location, m, p);
    (r && r(f, m), (c = d() + 1));
    let E = ue(f, c),
      b = w.createHref(f);
    try {
      l.pushState(E, "", b);
    } catch (P) {
      if (P instanceof DOMException && P.name === "DataCloneError") throw P;
      a.location.assign(b);
    }
    o && s && s({ action: u, location: w.location, delta: 1 });
  }
  function g(m, p) {
    u = "REPLACE";
    let f = X(w.location, m, p);
    (r && r(f, m), (c = d()));
    let E = ue(f, c),
      b = w.createHref(f);
    (l.replaceState(E, "", b), o && s && s({ action: u, location: w.location, delta: 0 }));
  }
  function v(m) {
    return Be(m);
  }
  let w = {
    get action() {
      return u;
    },
    get location() {
      return e(a, l);
    },
    listen(m) {
      if (s) throw new Error("A history only accepts one active listener");
      return (
        a.addEventListener(se, h),
        (s = m),
        () => {
          (a.removeEventListener(se, h), (s = null));
        }
      );
    },
    createHref(m) {
      return t(a, m);
    },
    createURL: v,
    encodeLocation(m) {
      let p = v(m);
      return { pathname: p.pathname, search: p.search, hash: p.hash };
    },
    push: y,
    replace: g,
    go(m) {
      return l.go(m);
    },
  };
  return w;
}
function Be(e, t = !1) {
  let r = "http://localhost";
  (typeof window < "u" && (r = window.location.origin !== "null" ? window.location.origin : window.location.href),
    x(r, "No window.location.(origin|href) available to create URL"));
  let n = typeof e == "string" ? e : B(e);
  return ((n = n.replace(/ $/, "%20")), !t && n.startsWith("//") && (n = r + n), new URL(n, r));
}
function fe(e, t, r = "/") {
  return We(e, t, r, !1);
}
function We(e, t, r, n) {
  let a = typeof t == "string" ? I(t) : t,
    o = F(a.pathname || "/", r);
  if (o == null) return null;
  let l = me(e);
  He(l);
  let u = null;
  for (let s = 0; u == null && s < l.length; ++s) {
    let c = Qe(o);
    u = qe(l[s], c, n);
  }
  return u;
}
function me(e, t = [], r = [], n = "", a = !1) {
  let o = (l, u, s = a, c) => {
    let d = {
      relativePath: c === void 0 ? l.path || "" : c,
      caseSensitive: l.caseSensitive === !0,
      childrenIndex: u,
      route: l,
    };
    if (d.relativePath.startsWith("/")) {
      if (!d.relativePath.startsWith(n) && s) return;
      (x(
        d.relativePath.startsWith(n),
        `Absolute route path "${d.relativePath}" nested under path "${n}" is not valid. An absolute child route path must start with the combined path of all its parent routes.`,
      ),
        (d.relativePath = d.relativePath.slice(n.length)));
    }
    let h = $([n, d.relativePath]),
      y = r.concat(d);
    (l.children &&
      l.children.length > 0 &&
      (x(
        l.index !== !0,
        `Index routes must not have child routes. Please remove all child routes from route path "${h}".`,
      ),
      me(l.children, t, y, h, s)),
      !(l.path == null && !l.index) && t.push({ path: h, score: Ke(h, l.index), routesMeta: y }));
  };
  return (
    e.forEach((l, u) => {
      if (l.path === "" || !l.path?.includes("?")) o(l, u);
      else for (let s of pe(l.path)) o(l, u, !0, s);
    }),
    t
  );
}
function pe(e) {
  let t = e.split("/");
  if (t.length === 0) return [];
  let [r, ...n] = t,
    a = r.endsWith("?"),
    o = r.replace(/\?$/, "");
  if (n.length === 0) return a ? [o, ""] : [o];
  let l = pe(n.join("/")),
    u = [];
  return (
    u.push(...l.map((s) => (s === "" ? o : [o, s].join("/")))),
    a && u.push(...l),
    u.map((s) => (e.startsWith("/") && s === "" ? "/" : s))
  );
}
function He(e) {
  e.sort((t, r) =>
    t.score !== r.score
      ? r.score - t.score
      : Ye(
          t.routesMeta.map((n) => n.childrenIndex),
          r.routesMeta.map((n) => n.childrenIndex),
        ),
  );
}
var Ue = /^:[\w-]+$/,
  ze = 3,
  Ve = 2,
  je = 1,
  Ge = 10,
  Je = -2,
  ce = (e) => e === "*";
function Ke(e, t) {
  let r = e.split("/"),
    n = r.length;
  return (
    r.some(ce) && (n += Je),
    t && (n += Ve),
    r.filter((a) => !ce(a)).reduce((a, o) => a + (Ue.test(o) ? ze : o === "" ? je : Ge), n)
  );
}
function Ye(e, t) {
  return e.length === t.length && e.slice(0, -1).every((n, a) => n === t[a]) ? e[e.length - 1] - t[t.length - 1] : 0;
}
function qe(e, t, r = !1) {
  let { routesMeta: n } = e,
    a = {},
    o = "/",
    l = [];
  for (let u = 0; u < n.length; ++u) {
    let s = n[u],
      c = u === n.length - 1,
      d = o === "/" ? t : t.slice(o.length) || "/",
      h = K({ path: s.relativePath, caseSensitive: s.caseSensitive, end: c }, d),
      y = s.route;
    if (
      (!h &&
        c &&
        r &&
        !n[n.length - 1].route.index &&
        (h = K({ path: s.relativePath, caseSensitive: s.caseSensitive, end: !1 }, d)),
      !h)
    )
      return null;
    (Object.assign(a, h.params),
      l.push({ params: a, pathname: $([o, h.pathname]), pathnameBase: rt($([o, h.pathnameBase])), route: y }),
      h.pathnameBase !== "/" && (o = $([o, h.pathnameBase])));
  }
  return l;
}
function K(e, t) {
  typeof e == "string" && (e = { path: e, caseSensitive: !1, end: !0 });
  let [r, n] = Ze(e.path, e.caseSensitive, e.end),
    a = t.match(r);
  if (!a) return null;
  let o = a[0],
    l = o.replace(/(.)\/+$/, "$1"),
    u = a.slice(1);
  return {
    params: n.reduce((c, { paramName: d, isOptional: h }, y) => {
      if (d === "*") {
        let v = u[y] || "";
        l = o.slice(0, o.length - v.length).replace(/(.)\/+$/, "$1");
      }
      const g = u[y];
      return (h && !g ? (c[d] = void 0) : (c[d] = (g || "").replace(/%2F/g, "/")), c);
    }, {}),
    pathname: o,
    pathnameBase: l,
    pattern: e,
  };
}
function Ze(e, t = !1, r = !0) {
  L(
    e === "*" || !e.endsWith("*") || e.endsWith("/*"),
    `Route path "${e}" will be treated as if it were "${e.replace(/\*$/, "/*")}" because the \`*\` character must always follow a \`/\` in the pattern. To get rid of this warning, please change the route path to "${e.replace(/\*$/, "/*")}".`,
  );
  let n = [],
    a =
      "^" +
      e
        .replace(/\/*\*?$/, "")
        .replace(/^\/*/, "/")
        .replace(/[\\.*+^${}|()[\]]/g, "\\$&")
        .replace(
          /\/:([\w-]+)(\?)?/g,
          (l, u, s) => (n.push({ paramName: u, isOptional: s != null }), s ? "/?([^\\/]+)?" : "/([^\\/]+)"),
        )
        .replace(/\/([\w-]+)\?(\/|$)/g, "(/$1)?$2");
  return (
    e.endsWith("*")
      ? (n.push({ paramName: "*" }), (a += e === "*" || e === "/*" ? "(.*)$" : "(?:\\/(.+)|\\/*)$"))
      : r
        ? (a += "\\/*$")
        : e !== "" && e !== "/" && (a += "(?:(?=\\/|$))"),
    [new RegExp(a, t ? void 0 : "i"), n]
  );
}
function Qe(e) {
  try {
    return e
      .split("/")
      .map((t) => decodeURIComponent(t).replace(/\//g, "%2F"))
      .join("/");
  } catch (t) {
    return (
      L(
        !1,
        `The URL path "${e}" could not be decoded because it is a malformed URL segment. This is probably due to a bad percent encoding (${t}).`,
      ),
      e
    );
  }
}
function F(e, t) {
  if (t === "/") return e;
  if (!e.toLowerCase().startsWith(t.toLowerCase())) return null;
  let r = t.endsWith("/") ? t.length - 1 : t.length,
    n = e.charAt(r);
  return n && n !== "/" ? null : e.slice(r) || "/";
}
function Xe(e, t = "/") {
  let { pathname: r, search: n = "", hash: a = "" } = typeof e == "string" ? I(e) : e;
  return { pathname: r ? (r.startsWith("/") ? r : et(r, t)) : t, search: nt(n), hash: at(a) };
}
function et(e, t) {
  let r = t.replace(/\/+$/, "").split("/");
  return (
    e.split("/").forEach((a) => {
      a === ".." ? r.length > 1 && r.pop() : a !== "." && r.push(a);
    }),
    r.length > 1 ? r.join("/") : "/"
  );
}
function Z(e, t, r, n) {
  return `Cannot include a '${e}' character in a manually specified \`to.${t}\` field [${JSON.stringify(n)}].  Please separate it out to the \`to.${r}\` field. Alternatively you may provide the full path as a string in <Link to="..."> and the router will parse it for you.`;
}
function tt(e) {
  return e.filter((t, r) => r === 0 || (t.route.path && t.route.path.length > 0));
}
function ye(e) {
  let t = tt(e);
  return t.map((r, n) => (n === t.length - 1 ? r.pathname : r.pathnameBase));
}
function ge(e, t, r, n = !1) {
  let a;
  typeof e == "string"
    ? (a = I(e))
    : ((a = { ...e }),
      x(!a.pathname || !a.pathname.includes("?"), Z("?", "pathname", "search", a)),
      x(!a.pathname || !a.pathname.includes("#"), Z("#", "pathname", "hash", a)),
      x(!a.search || !a.search.includes("#"), Z("#", "search", "hash", a)));
  let o = e === "" || a.pathname === "",
    l = o ? "/" : a.pathname,
    u;
  if (l == null) u = r;
  else {
    let h = t.length - 1;
    if (!n && l.startsWith("..")) {
      let y = l.split("/");
      for (; y[0] === "..";) (y.shift(), (h -= 1));
      a.pathname = y.join("/");
    }
    u = h >= 0 ? t[h] : "/";
  }
  let s = Xe(a, u),
    c = l && l !== "/" && l.endsWith("/"),
    d = (o || l === ".") && r.endsWith("/");
  return (!s.pathname.endsWith("/") && (c || d) && (s.pathname += "/"), s);
}
var $ = (e) => e.join("/").replace(/\/\/+/g, "/"),
  rt = (e) => e.replace(/\/+$/, "").replace(/^\/*/, "/"),
  nt = (e) => (!e || e === "?" ? "" : e.startsWith("?") ? e : "?" + e),
  at = (e) => (!e || e === "#" ? "" : e.startsWith("#") ? e : "#" + e);
function ot(e) {
  return (
    e != null &&
    typeof e.status == "number" &&
    typeof e.statusText == "string" &&
    typeof e.internal == "boolean" &&
    "data" in e
  );
}
var ve = ["POST", "PUT", "PATCH", "DELETE"];
new Set(ve);
var lt = ["GET", ...ve];
new Set(lt);
var M = i.createContext(null);
M.displayName = "DataRouter";
var Y = i.createContext(null);
Y.displayName = "DataRouterState";
i.createContext(!1);
var we = i.createContext({ isTransitioning: !1 });
we.displayName = "ViewTransition";
var it = i.createContext(new Map());
it.displayName = "Fetchers";
var st = i.createContext(null);
st.displayName = "Await";
var _ = i.createContext(null);
_.displayName = "Navigation";
var W = i.createContext(null);
W.displayName = "Location";
var T = i.createContext({ outlet: null, matches: [], isDataRoute: !1 });
T.displayName = "Route";
var re = i.createContext(null);
re.displayName = "RouteError";
function ut(e, { relative: t } = {}) {
  x(H(), "useHref() may be used only in the context of a <Router> component.");
  let { basename: r, navigator: n } = i.useContext(_),
    { hash: a, pathname: o, search: l } = U(e, { relative: t }),
    u = o;
  return (r !== "/" && (u = o === "/" ? r : $([r, o])), n.createHref({ pathname: u, search: l, hash: a }));
}
function H() {
  return i.useContext(W) != null;
}
function D() {
  return (x(H(), "useLocation() may be used only in the context of a <Router> component."), i.useContext(W).location);
}
var Ee = "You should call navigate() in a React.useEffect(), not when your component is first rendered.";
function xe(e) {
  i.useContext(_).static || i.useLayoutEffect(e);
}
function ct() {
  let { isDataRoute: e } = i.useContext(T);
  return e ? Rt() : dt();
}
function dt() {
  x(H(), "useNavigate() may be used only in the context of a <Router> component.");
  let e = i.useContext(M),
    { basename: t, navigator: r } = i.useContext(_),
    { matches: n } = i.useContext(T),
    { pathname: a } = D(),
    o = JSON.stringify(ye(n)),
    l = i.useRef(!1);
  return (
    xe(() => {
      l.current = !0;
    }),
    i.useCallback(
      (s, c = {}) => {
        if ((L(l.current, Ee), !l.current)) return;
        if (typeof s == "number") {
          r.go(s);
          return;
        }
        let d = ge(s, JSON.parse(o), a, c.relative === "path");
        (e == null && t !== "/" && (d.pathname = d.pathname === "/" ? t : $([t, d.pathname])),
          (c.replace ? r.replace : r.push)(d, c.state, c));
      },
      [t, r, o, a, e],
    )
  );
}
i.createContext(null);
function U(e, { relative: t } = {}) {
  let { matches: r } = i.useContext(T),
    { pathname: n } = D(),
    a = JSON.stringify(ye(r));
  return i.useMemo(() => ge(e, JSON.parse(a), n, t === "path"), [e, a, n, t]);
}
function ht(e, t) {
  return Ce(e, t);
}
function Ce(e, t, r, n, a) {
  x(H(), "useRoutes() may be used only in the context of a <Router> component.");
  let { navigator: o } = i.useContext(_),
    { matches: l } = i.useContext(T),
    u = l[l.length - 1],
    s = u ? u.params : {},
    c = u ? u.pathname : "/",
    d = u ? u.pathnameBase : "/",
    h = u && u.route;
  {
    let f = (h && h.path) || "";
    Re(
      c,
      !h || f.endsWith("*") || f.endsWith("*?"),
      `You rendered descendant <Routes> (or called \`useRoutes()\`) at "${c}" (under <Route path="${f}">) but the parent route path has no trailing "*". This means if you navigate deeper, the parent won't match anymore and therefore the child routes will never render.

Please change the parent <Route path="${f}"> to <Route path="${f === "/" ? "*" : `${f}/*`}">.`,
    );
  }
  let y = D(),
    g;
  if (t) {
    let f = typeof t == "string" ? I(t) : t;
    (x(
      d === "/" || f.pathname?.startsWith(d),
      `When overriding the location using \`<Routes location>\` or \`useRoutes(routes, location)\`, the location pathname must begin with the portion of the URL pathname that was matched by all parent routes. The current pathname base is "${d}" but pathname "${f.pathname}" was given in the \`location\` prop.`,
    ),
      (g = f));
  } else g = y;
  let v = g.pathname || "/",
    w = v;
  if (d !== "/") {
    let f = d.replace(/^\//, "").split("/");
    w = "/" + v.replace(/^\//, "").split("/").slice(f.length).join("/");
  }
  let m = fe(e, { pathname: w });
  (L(h || m != null, `No routes matched location "${g.pathname}${g.search}${g.hash}" `),
    L(
      m == null ||
        m[m.length - 1].route.element !== void 0 ||
        m[m.length - 1].route.Component !== void 0 ||
        m[m.length - 1].route.lazy !== void 0,
      `Matched leaf route at location "${g.pathname}${g.search}${g.hash}" does not have an element or Component. This means it will render an <Outlet /> with a null value by default resulting in an "empty" page.`,
    ));
  let p = gt(
    m &&
      m.map((f) =>
        Object.assign({}, f, {
          params: Object.assign({}, s, f.params),
          pathname: $([
            d,
            o.encodeLocation
              ? o.encodeLocation(f.pathname.replace(/\?/g, "%3F").replace(/#/g, "%23")).pathname
              : f.pathname,
          ]),
          pathnameBase:
            f.pathnameBase === "/"
              ? d
              : $([
                  d,
                  o.encodeLocation
                    ? o.encodeLocation(f.pathnameBase.replace(/\?/g, "%3F").replace(/#/g, "%23")).pathname
                    : f.pathnameBase,
                ]),
        }),
      ),
    l,
    r,
    n,
    a,
  );
  return t && p
    ? i.createElement(
        W.Provider,
        {
          value: {
            location: { pathname: "/", search: "", hash: "", state: null, key: "default", ...g },
            navigationType: "POP",
          },
        },
        p,
      )
    : p;
}
function ft() {
  let e = Ct(),
    t = ot(e) ? `${e.status} ${e.statusText}` : e instanceof Error ? e.message : JSON.stringify(e),
    r = e instanceof Error ? e.stack : null,
    n = "rgba(200,200,200, 0.5)",
    a = { padding: "0.5rem", backgroundColor: n },
    o = { padding: "2px 4px", backgroundColor: n },
    l = null;
  return (
    console.error("Error handled by React Router default ErrorBoundary:", e),
    (l = i.createElement(
      i.Fragment,
      null,
      i.createElement("p", null, "💿 Hey developer 👋"),
      i.createElement(
        "p",
        null,
        "You can provide a way better UX than this when your app throws errors by providing your own ",
        i.createElement("code", { style: o }, "ErrorBoundary"),
        " or",
        " ",
        i.createElement("code", { style: o }, "errorElement"),
        " prop on your route.",
      ),
    )),
    i.createElement(
      i.Fragment,
      null,
      i.createElement("h2", null, "Unexpected Application Error!"),
      i.createElement("h3", { style: { fontStyle: "italic" } }, t),
      r ? i.createElement("pre", { style: a }, r) : null,
      l,
    )
  );
}
var mt = i.createElement(ft, null),
  pt = class extends i.Component {
    constructor(e) {
      (super(e), (this.state = { location: e.location, revalidation: e.revalidation, error: e.error }));
    }
    static getDerivedStateFromError(e) {
      return { error: e };
    }
    static getDerivedStateFromProps(e, t) {
      return t.location !== e.location || (t.revalidation !== "idle" && e.revalidation === "idle")
        ? { error: e.error, location: e.location, revalidation: e.revalidation }
        : {
            error: e.error !== void 0 ? e.error : t.error,
            location: t.location,
            revalidation: e.revalidation || t.revalidation,
          };
    }
    componentDidCatch(e, t) {
      this.props.unstable_onError
        ? this.props.unstable_onError(e, t)
        : console.error("React Router caught the following error during render", e);
    }
    render() {
      return this.state.error !== void 0
        ? i.createElement(
            T.Provider,
            { value: this.props.routeContext },
            i.createElement(re.Provider, { value: this.state.error, children: this.props.component }),
          )
        : this.props.children;
    }
  };
function yt({ routeContext: e, match: t, children: r }) {
  let n = i.useContext(M);
  return (
    n &&
      n.static &&
      n.staticContext &&
      (t.route.errorElement || t.route.ErrorBoundary) &&
      (n.staticContext._deepestRenderedBoundaryId = t.route.id),
    i.createElement(T.Provider, { value: e }, r)
  );
}
function gt(e, t = [], r = null, n = null, a = null) {
  if (e == null) {
    if (!r) return null;
    if (r.errors) e = r.matches;
    else if (t.length === 0 && !r.initialized && r.matches.length > 0) e = r.matches;
    else return null;
  }
  let o = e,
    l = r?.errors;
  if (l != null) {
    let c = o.findIndex((d) => d.route.id && l?.[d.route.id] !== void 0);
    (x(c >= 0, `Could not find a matching route for errors on route IDs: ${Object.keys(l).join(",")}`),
      (o = o.slice(0, Math.min(o.length, c + 1))));
  }
  let u = !1,
    s = -1;
  if (r)
    for (let c = 0; c < o.length; c++) {
      let d = o[c];
      if (((d.route.HydrateFallback || d.route.hydrateFallbackElement) && (s = c), d.route.id)) {
        let { loaderData: h, errors: y } = r,
          g = d.route.loader && !h.hasOwnProperty(d.route.id) && (!y || y[d.route.id] === void 0);
        if (d.route.lazy || g) {
          ((u = !0), s >= 0 ? (o = o.slice(0, s + 1)) : (o = [o[0]]));
          break;
        }
      }
    }
  return o.reduceRight((c, d, h) => {
    let y,
      g = !1,
      v = null,
      w = null;
    r &&
      ((y = l && d.route.id ? l[d.route.id] : void 0),
      (v = d.route.errorElement || mt),
      u &&
        (s < 0 && h === 0
          ? (Re("route-fallback", !1, "No `HydrateFallback` element provided to render during initial hydration"),
            (g = !0),
            (w = null))
          : s === h && ((g = !0), (w = d.route.hydrateFallbackElement || null))));
    let m = t.concat(o.slice(0, h + 1)),
      p = () => {
        let f;
        return (
          y
            ? (f = v)
            : g
              ? (f = w)
              : d.route.Component
                ? (f = i.createElement(d.route.Component, null))
                : d.route.element
                  ? (f = d.route.element)
                  : (f = c),
          i.createElement(yt, {
            match: d,
            routeContext: { outlet: c, matches: m, isDataRoute: r != null },
            children: f,
          })
        );
      };
    return r && (d.route.ErrorBoundary || d.route.errorElement || h === 0)
      ? i.createElement(pt, {
          location: r.location,
          revalidation: r.revalidation,
          component: v,
          error: y,
          children: p(),
          routeContext: { outlet: null, matches: m, isDataRoute: !0 },
          unstable_onError: n,
        })
      : p();
  }, null);
}
function ne(e) {
  return `${e} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`;
}
function vt(e) {
  let t = i.useContext(M);
  return (x(t, ne(e)), t);
}
function wt(e) {
  let t = i.useContext(Y);
  return (x(t, ne(e)), t);
}
function Et(e) {
  let t = i.useContext(T);
  return (x(t, ne(e)), t);
}
function ae(e) {
  let t = Et(e),
    r = t.matches[t.matches.length - 1];
  return (x(r.route.id, `${e} can only be used on routes that contain a unique "id"`), r.route.id);
}
function xt() {
  return ae("useRouteId");
}
function Ct() {
  let e = i.useContext(re),
    t = wt("useRouteError"),
    r = ae("useRouteError");
  return e !== void 0 ? e : t.errors?.[r];
}
function Rt() {
  let { router: e } = vt("useNavigate"),
    t = ae("useNavigate"),
    r = i.useRef(!1);
  return (
    xe(() => {
      r.current = !0;
    }),
    i.useCallback(
      async (a, o = {}) => {
        (L(r.current, Ee),
          r.current && (typeof a == "number" ? e.navigate(a) : await e.navigate(a, { fromRouteId: t, ...o })));
      },
      [e, t],
    )
  );
}
var de = {};
function Re(e, t, r) {
  !t && !de[e] && ((de[e] = !0), L(!1, r));
}
i.memo(bt);
function bt({ routes: e, future: t, state: r, unstable_onError: n }) {
  return Ce(e, void 0, r, n, t);
}
function ee(e) {
  x(
    !1,
    "A <Route> is only ever to be used as the child of <Routes> element, never rendered directly. Please wrap your <Route> in a <Routes>.",
  );
}
function Pt({
  basename: e = "/",
  children: t = null,
  location: r,
  navigationType: n = "POP",
  navigator: a,
  static: o = !1,
}) {
  x(!H(), "You cannot render a <Router> inside another <Router>. You should never have more than one in your app.");
  let l = e.replace(/^\/*/, "/"),
    u = i.useMemo(() => ({ basename: l, navigator: a, static: o, future: {} }), [l, a, o]);
  typeof r == "string" && (r = I(r));
  let { pathname: s = "/", search: c = "", hash: d = "", state: h = null, key: y = "default" } = r,
    g = i.useMemo(() => {
      let v = F(s, l);
      return v == null ? null : { location: { pathname: v, search: c, hash: d, state: h, key: y }, navigationType: n };
    }, [l, s, c, d, h, y, n]);
  return (
    L(
      g != null,
      `<Router basename="${l}"> is not able to match the URL "${s}${c}${d}" because it does not start with the basename, so the <Router> won't render anything.`,
    ),
    g == null ? null : i.createElement(_.Provider, { value: u }, i.createElement(W.Provider, { children: t, value: g }))
  );
}
function St({ children: e, location: t }) {
  return ht(te(e), t);
}
function te(e, t = []) {
  let r = [];
  return (
    i.Children.forEach(e, (n, a) => {
      if (!i.isValidElement(n)) return;
      let o = [...t, a];
      if (n.type === i.Fragment) {
        r.push.apply(r, te(n.props.children, o));
        return;
      }
      (x(
        n.type === ee,
        `[${typeof n.type == "string" ? n.type : n.type.name}] is not a <Route> component. All component children of <Routes> must be a <Route> or <React.Fragment>`,
      ),
        x(!n.props.index || !n.props.children, "An index route cannot have child routes."));
      let l = {
        id: n.props.id || o.join("-"),
        caseSensitive: n.props.caseSensitive,
        element: n.props.element,
        Component: n.props.Component,
        index: n.props.index,
        path: n.props.path,
        middleware: n.props.middleware,
        loader: n.props.loader,
        action: n.props.action,
        hydrateFallbackElement: n.props.hydrateFallbackElement,
        HydrateFallback: n.props.HydrateFallback,
        errorElement: n.props.errorElement,
        ErrorBoundary: n.props.ErrorBoundary,
        hasErrorBoundary:
          n.props.hasErrorBoundary === !0 || n.props.ErrorBoundary != null || n.props.errorElement != null,
        shouldRevalidate: n.props.shouldRevalidate,
        handle: n.props.handle,
        lazy: n.props.lazy,
      };
      (n.props.children && (l.children = te(n.props.children, o)), r.push(l));
    }),
    r
  );
}
var G = "get",
  J = "application/x-www-form-urlencoded";
function q(e) {
  return e != null && typeof e.tagName == "string";
}
function Lt(e) {
  return q(e) && e.tagName.toLowerCase() === "button";
}
function kt(e) {
  return q(e) && e.tagName.toLowerCase() === "form";
}
function _t(e) {
  return q(e) && e.tagName.toLowerCase() === "input";
}
function $t(e) {
  return !!(e.metaKey || e.altKey || e.ctrlKey || e.shiftKey);
}
function Ft(e, t) {
  return e.button === 0 && (!t || t === "_self") && !$t(e);
}
var j = null;
function Tt() {
  if (j === null)
    try {
      (new FormData(document.createElement("form"), 0), (j = !1));
    } catch {
      j = !0;
    }
  return j;
}
var It = new Set(["application/x-www-form-urlencoded", "multipart/form-data", "text/plain"]);
function Q(e) {
  return e != null && !It.has(e)
    ? (L(!1, `"${e}" is not a valid \`encType\` for \`<Form>\`/\`<fetcher.Form>\` and will default to "${J}"`), null)
    : e;
}
function Dt(e, t) {
  let r, n, a, o, l;
  if (kt(e)) {
    let u = e.getAttribute("action");
    ((n = u ? F(u, t) : null),
      (r = e.getAttribute("method") || G),
      (a = Q(e.getAttribute("enctype")) || J),
      (o = new FormData(e)));
  } else if (Lt(e) || (_t(e) && (e.type === "submit" || e.type === "image"))) {
    let u = e.form;
    if (u == null) throw new Error('Cannot submit a <button> or <input type="submit"> without a <form>');
    let s = e.getAttribute("formaction") || u.getAttribute("action");
    if (
      ((n = s ? F(s, t) : null),
      (r = e.getAttribute("formmethod") || u.getAttribute("method") || G),
      (a = Q(e.getAttribute("formenctype")) || Q(u.getAttribute("enctype")) || J),
      (o = new FormData(u, e)),
      !Tt())
    ) {
      let { name: c, type: d, value: h } = e;
      if (d === "image") {
        let y = c ? `${c}.` : "";
        (o.append(`${y}x`, "0"), o.append(`${y}y`, "0"));
      } else c && o.append(c, h);
    }
  } else {
    if (q(e)) throw new Error('Cannot submit element that is not <form>, <button>, or <input type="submit|image">');
    ((r = G), (n = null), (a = J), (l = e));
  }
  return (
    o && a === "text/plain" && ((l = o), (o = void 0)),
    { action: n, method: r.toLowerCase(), encType: a, formData: o, body: l }
  );
}
Object.getOwnPropertyNames(Object.prototype).sort().join("\0");
function oe(e, t) {
  if (e === !1 || e === null || typeof e > "u") throw new Error(t);
}
function At(e, t, r) {
  let n = typeof e == "string" ? new URL(e, typeof window > "u" ? "server://singlefetch/" : window.location.origin) : e;
  return (
    n.pathname === "/"
      ? (n.pathname = `_root.${r}`)
      : t && F(n.pathname, t) === "/"
        ? (n.pathname = `${t.replace(/\/$/, "")}/_root.${r}`)
        : (n.pathname = `${n.pathname.replace(/\/$/, "")}.${r}`),
    n
  );
}
async function Mt(e, t) {
  if (e.id in t) return t[e.id];
  try {
    let r = await import(e.module);
    return ((t[e.id] = r), r);
  } catch (r) {
    return (
      console.error(`Error loading route module \`${e.module}\`, reloading page...`),
      console.error(r),
      window.__reactRouterContext && window.__reactRouterContext.isSpaMode,
      window.location.reload(),
      new Promise(() => {})
    );
  }
}
function Nt(e) {
  return e == null
    ? !1
    : e.href == null
      ? e.rel === "preload" && typeof e.imageSrcSet == "string" && typeof e.imageSizes == "string"
      : typeof e.rel == "string" && typeof e.href == "string";
}
async function Ot(e, t, r) {
  let n = await Promise.all(
    e.map(async (a) => {
      let o = t.routes[a.route.id];
      if (o) {
        let l = await Mt(o, r);
        return l.links ? l.links() : [];
      }
      return [];
    }),
  );
  return Ut(
    n
      .flat(1)
      .filter(Nt)
      .filter((a) => a.rel === "stylesheet" || a.rel === "preload")
      .map((a) => (a.rel === "stylesheet" ? { ...a, rel: "prefetch", as: "style" } : { ...a, rel: "prefetch" })),
  );
}
function he(e, t, r, n, a, o) {
  let l = (s, c) => (r[c] ? s.route.id !== r[c].route.id : !0),
    u = (s, c) =>
      r[c].pathname !== s.pathname || (r[c].route.path?.endsWith("*") && r[c].params["*"] !== s.params["*"]);
  return o === "assets"
    ? t.filter((s, c) => l(s, c) || u(s, c))
    : o === "data"
      ? t.filter((s, c) => {
          let d = n.routes[s.route.id];
          if (!d || !d.hasLoader) return !1;
          if (l(s, c) || u(s, c)) return !0;
          if (s.route.shouldRevalidate) {
            let h = s.route.shouldRevalidate({
              currentUrl: new URL(a.pathname + a.search + a.hash, window.origin),
              currentParams: r[0]?.params || {},
              nextUrl: new URL(e, window.origin),
              nextParams: s.params,
              defaultShouldRevalidate: !0,
            });
            if (typeof h == "boolean") return h;
          }
          return !0;
        })
      : [];
}
function Bt(e, t, { includeHydrateFallback: r } = {}) {
  return Wt(
    e
      .map((n) => {
        let a = t.routes[n.route.id];
        if (!a) return [];
        let o = [a.module];
        return (
          a.clientActionModule && (o = o.concat(a.clientActionModule)),
          a.clientLoaderModule && (o = o.concat(a.clientLoaderModule)),
          r && a.hydrateFallbackModule && (o = o.concat(a.hydrateFallbackModule)),
          a.imports && (o = o.concat(a.imports)),
          o
        );
      })
      .flat(1),
  );
}
function Wt(e) {
  return [...new Set(e)];
}
function Ht(e) {
  let t = {},
    r = Object.keys(e).sort();
  for (let n of r) t[n] = e[n];
  return t;
}
function Ut(e, t) {
  let r = new Set();
  return (
    new Set(t),
    e.reduce((n, a) => {
      let o = JSON.stringify(Ht(a));
      return (r.has(o) || (r.add(o), n.push({ key: o, link: a })), n);
    }, [])
  );
}
function be() {
  let e = i.useContext(M);
  return (oe(e, "You must render this element inside a <DataRouterContext.Provider> element"), e);
}
function zt() {
  let e = i.useContext(Y);
  return (oe(e, "You must render this element inside a <DataRouterStateContext.Provider> element"), e);
}
var le = i.createContext(void 0);
le.displayName = "FrameworkContext";
function Pe() {
  let e = i.useContext(le);
  return (oe(e, "You must render this element inside a <HydratedRouter> element"), e);
}
function Vt(e, t) {
  let r = i.useContext(le),
    [n, a] = i.useState(!1),
    [o, l] = i.useState(!1),
    { onFocus: u, onBlur: s, onMouseEnter: c, onMouseLeave: d, onTouchStart: h } = t,
    y = i.useRef(null);
  (i.useEffect(() => {
    if ((e === "render" && l(!0), e === "viewport")) {
      let w = (p) => {
          p.forEach((f) => {
            l(f.isIntersecting);
          });
        },
        m = new IntersectionObserver(w, { threshold: 0.5 });
      return (
        y.current && m.observe(y.current),
        () => {
          m.disconnect();
        }
      );
    }
  }, [e]),
    i.useEffect(() => {
      if (n) {
        let w = setTimeout(() => {
          l(!0);
        }, 100);
        return () => {
          clearTimeout(w);
        };
      }
    }, [n]));
  let g = () => {
      a(!0);
    },
    v = () => {
      (a(!1), l(!1));
    };
  return r
    ? e !== "intent"
      ? [o, y, {}]
      : [
          o,
          y,
          { onFocus: O(u, g), onBlur: O(s, v), onMouseEnter: O(c, g), onMouseLeave: O(d, v), onTouchStart: O(h, g) },
        ]
    : [!1, y, {}];
}
function O(e, t) {
  return (r) => {
    (e && e(r), r.defaultPrevented || t(r));
  };
}
function jt({ page: e, ...t }) {
  let { router: r } = be(),
    n = i.useMemo(() => fe(r.routes, e, r.basename), [r.routes, e, r.basename]);
  return n ? i.createElement(Jt, { page: e, matches: n, ...t }) : null;
}
function Gt(e) {
  let { manifest: t, routeModules: r } = Pe(),
    [n, a] = i.useState([]);
  return (
    i.useEffect(() => {
      let o = !1;
      return (
        Ot(e, t, r).then((l) => {
          o || a(l);
        }),
        () => {
          o = !0;
        }
      );
    }, [e, t, r]),
    n
  );
}
function Jt({ page: e, matches: t, ...r }) {
  let n = D(),
    { manifest: a, routeModules: o } = Pe(),
    { basename: l } = be(),
    { loaderData: u, matches: s } = zt(),
    c = i.useMemo(() => he(e, t, s, a, n, "data"), [e, t, s, a, n]),
    d = i.useMemo(() => he(e, t, s, a, n, "assets"), [e, t, s, a, n]),
    h = i.useMemo(() => {
      if (e === n.pathname + n.search + n.hash) return [];
      let v = new Set(),
        w = !1;
      if (
        (t.forEach((p) => {
          let f = a.routes[p.route.id];
          !f ||
            !f.hasLoader ||
            ((!c.some((E) => E.route.id === p.route.id) && p.route.id in u && o[p.route.id]?.shouldRevalidate) ||
            f.hasClientLoader
              ? (w = !0)
              : v.add(p.route.id));
        }),
        v.size === 0)
      )
        return [];
      let m = At(e, l, "data");
      return (
        w &&
          v.size > 0 &&
          m.searchParams.set(
            "_routes",
            t
              .filter((p) => v.has(p.route.id))
              .map((p) => p.route.id)
              .join(","),
          ),
        [m.pathname + m.search]
      );
    }, [l, u, n, a, c, t, e, o]),
    y = i.useMemo(() => Bt(d, a), [d, a]),
    g = Gt(d);
  return i.createElement(
    i.Fragment,
    null,
    h.map((v) => i.createElement("link", { key: v, rel: "prefetch", as: "fetch", href: v, ...r })),
    y.map((v) => i.createElement("link", { key: v, rel: "modulepreload", href: v, ...r })),
    g.map(({ key: v, link: w }) => i.createElement("link", { key: v, nonce: r.nonce, ...w })),
  );
}
function Kt(...e) {
  return (t) => {
    e.forEach((r) => {
      typeof r == "function" ? r(t) : r != null && (r.current = t);
    });
  };
}
var Se = typeof window < "u" && typeof window.document < "u" && typeof window.document.createElement < "u";
try {
  Se && (window.__reactRouterVersion = "7.9.4");
} catch {}
function Yt({ basename: e, children: t, window: r }) {
  let n = i.useRef();
  n.current == null && (n.current = Me({ window: r, v5Compat: !0 }));
  let a = n.current,
    [o, l] = i.useState({ action: a.action, location: a.location }),
    u = i.useCallback(
      (s) => {
        i.startTransition(() => l(s));
      },
      [l],
    );
  return (
    i.useLayoutEffect(() => a.listen(u), [a, u]),
    i.createElement(Pt, { basename: e, children: t, location: o.location, navigationType: o.action, navigator: a })
  );
}
var Le = /^(?:[a-z][a-z0-9+.-]*:|\/\/)/i,
  ke = i.forwardRef(function (
    {
      onClick: t,
      discover: r = "render",
      prefetch: n = "none",
      relative: a,
      reloadDocument: o,
      replace: l,
      state: u,
      target: s,
      to: c,
      preventScrollReset: d,
      viewTransition: h,
      ...y
    },
    g,
  ) {
    let { basename: v } = i.useContext(_),
      w = typeof c == "string" && Le.test(c),
      m,
      p = !1;
    if (typeof c == "string" && w && ((m = c), Se))
      try {
        let S = new URL(window.location.href),
          A = c.startsWith("//") ? new URL(S.protocol + c) : new URL(c),
          ie = F(A.pathname, v);
        A.origin === S.origin && ie != null ? (c = ie + A.search + A.hash) : (p = !0);
      } catch {
        L(
          !1,
          `<Link to="${c}"> contains an invalid URL which will probably break when clicked - please update to a valid URL path.`,
        );
      }
    let f = ut(c, { relative: a }),
      [E, b, P] = Vt(n, y),
      z = Xt(c, { replace: l, state: u, target: s, preventScrollReset: d, relative: a, viewTransition: h });
    function N(S) {
      (t && t(S), S.defaultPrevented || z(S));
    }
    let V = i.createElement("a", {
      ...y,
      ...P,
      href: m || f,
      onClick: p || o ? t : N,
      ref: Kt(g, b),
      target: s,
      "data-discover": !w && r === "render" ? "true" : void 0,
    });
    return E && !w ? i.createElement(i.Fragment, null, V, i.createElement(jt, { page: f })) : V;
  });
ke.displayName = "Link";
var qt = i.forwardRef(function (
  {
    "aria-current": t = "page",
    caseSensitive: r = !1,
    className: n = "",
    end: a = !1,
    style: o,
    to: l,
    viewTransition: u,
    children: s,
    ...c
  },
  d,
) {
  let h = U(l, { relative: c.relative }),
    y = D(),
    g = i.useContext(Y),
    { navigator: v, basename: w } = i.useContext(_),
    m = g != null && ar(h) && u === !0,
    p = v.encodeLocation ? v.encodeLocation(h).pathname : h.pathname,
    f = y.pathname,
    E = g && g.navigation && g.navigation.location ? g.navigation.location.pathname : null;
  (r || ((f = f.toLowerCase()), (E = E ? E.toLowerCase() : null), (p = p.toLowerCase())), E && w && (E = F(E, w) || E));
  const b = p !== "/" && p.endsWith("/") ? p.length - 1 : p.length;
  let P = f === p || (!a && f.startsWith(p) && f.charAt(b) === "/"),
    z = E != null && (E === p || (!a && E.startsWith(p) && E.charAt(p.length) === "/")),
    N = { isActive: P, isPending: z, isTransitioning: m },
    V = P ? t : void 0,
    S;
  typeof n == "function"
    ? (S = n(N))
    : (S = [n, P ? "active" : null, z ? "pending" : null, m ? "transitioning" : null].filter(Boolean).join(" "));
  let A = typeof o == "function" ? o(N) : o;
  return i.createElement(
    ke,
    { ...c, "aria-current": V, className: S, ref: d, style: A, to: l, viewTransition: u },
    typeof s == "function" ? s(N) : s,
  );
});
qt.displayName = "NavLink";
var Zt = i.forwardRef(
  (
    {
      discover: e = "render",
      fetcherKey: t,
      navigate: r,
      reloadDocument: n,
      replace: a,
      state: o,
      method: l = G,
      action: u,
      onSubmit: s,
      relative: c,
      preventScrollReset: d,
      viewTransition: h,
      ...y
    },
    g,
  ) => {
    let v = rr(),
      w = nr(u, { relative: c }),
      m = l.toLowerCase() === "get" ? "get" : "post",
      p = typeof u == "string" && Le.test(u),
      f = (E) => {
        if ((s && s(E), E.defaultPrevented)) return;
        E.preventDefault();
        let b = E.nativeEvent.submitter,
          P = b?.getAttribute("formmethod") || l;
        v(b || E.currentTarget, {
          fetcherKey: t,
          method: P,
          navigate: r,
          replace: a,
          state: o,
          relative: c,
          preventScrollReset: d,
          viewTransition: h,
        });
      };
    return i.createElement("form", {
      ref: g,
      method: m,
      action: w,
      onSubmit: n ? s : f,
      ...y,
      "data-discover": !p && e === "render" ? "true" : void 0,
    });
  },
);
Zt.displayName = "Form";
function Qt(e) {
  return `${e} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`;
}
function _e(e) {
  let t = i.useContext(M);
  return (x(t, Qt(e)), t);
}
function Xt(e, { target: t, replace: r, state: n, preventScrollReset: a, relative: o, viewTransition: l } = {}) {
  let u = ct(),
    s = D(),
    c = U(e, { relative: o });
  return i.useCallback(
    (d) => {
      if (Ft(d, t)) {
        d.preventDefault();
        let h = r !== void 0 ? r : B(s) === B(c);
        u(e, { replace: h, state: n, preventScrollReset: a, relative: o, viewTransition: l });
      }
    },
    [s, u, c, r, n, t, e, a, o, l],
  );
}
var er = 0,
  tr = () => `__${String(++er)}__`;
function rr() {
  let { router: e } = _e("useSubmit"),
    { basename: t } = i.useContext(_),
    r = xt();
  return i.useCallback(
    async (n, a = {}) => {
      let { action: o, method: l, encType: u, formData: s, body: c } = Dt(n, t);
      if (a.navigate === !1) {
        let d = a.fetcherKey || tr();
        await e.fetch(d, r, a.action || o, {
          preventScrollReset: a.preventScrollReset,
          formData: s,
          body: c,
          formMethod: a.method || l,
          formEncType: a.encType || u,
          flushSync: a.flushSync,
        });
      } else
        await e.navigate(a.action || o, {
          preventScrollReset: a.preventScrollReset,
          formData: s,
          body: c,
          formMethod: a.method || l,
          formEncType: a.encType || u,
          replace: a.replace,
          state: a.state,
          fromRouteId: r,
          flushSync: a.flushSync,
          viewTransition: a.viewTransition,
        });
    },
    [e, t, r],
  );
}
function nr(e, { relative: t } = {}) {
  let { basename: r } = i.useContext(_),
    n = i.useContext(T);
  x(n, "useFormAction must be used inside a RouteContext");
  let [a] = n.matches.slice(-1),
    o = { ...U(e || ".", { relative: t }) },
    l = D();
  if (e == null) {
    o.search = l.search;
    let u = new URLSearchParams(o.search),
      s = u.getAll("index");
    if (s.some((d) => d === "")) {
      (u.delete("index"), s.filter((h) => h).forEach((h) => u.append("index", h)));
      let d = u.toString();
      o.search = d ? `?${d}` : "";
    }
  }
  return (
    (!e || e === ".") && a.route.index && (o.search = o.search ? o.search.replace(/^\?/, "?index&") : "?index"),
    r !== "/" && (o.pathname = o.pathname === "/" ? r : $([r, o.pathname])),
    B(o)
  );
}
function ar(e, { relative: t } = {}) {
  let r = i.useContext(we);
  x(
    r != null,
    "`useViewTransitionState` must be used within `react-router-dom`'s `RouterProvider`.  Did you accidentally import `RouterProvider` from `react-router`?",
  );
  let { basename: n } = _e("useViewTransitionState"),
    a = U(e, { relative: t });
  if (!r.isTransitioning) return !1;
  let o = F(r.currentLocation.pathname, n) || r.currentLocation.pathname,
    l = F(r.nextLocation.pathname, n) || r.nextLocation.pathname;
  return K(a.pathname, l) != null || K(a.pathname, o) != null;
}
var R = ((e) => (
  (e.Empty = "/empty"),
  (e.GameSetting = "/game-setting"),
  (e.SystemSetting = "/system-settings"),
  (e.GameMigration = "/game-migration"),
  (e.Settings = "/settings"),
  (e.Feedback = "/feedback"),
  (e.FAQ = "/faq"),
  (e.Browser = "/browser"),
  (e.Notify = "/notify"),
  (e.Crash = "/crash"),
  (e.MessageCenter = "/message-center"),
  (e.Maple = "/maple"),
  (e.SubAccount = "/sub-account"),
  (e.Helper = "/helper"),
  (e.CloudGameWeChatScan = "/cloud-game-wechat-scan"),
  e
))(R || {});
const or = i.lazy(() =>
    k(
      () => import("./index-Dhc20IIH.js"),
      __vite__mapDeps([
        0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29,
        30, 31, 32,
      ]),
      import.meta.url,
    ),
  ),
  lr = i.lazy(() =>
    k(
      () => import("./index-d-GImDr3.js"),
      __vite__mapDeps([33, 1, 2, 4, 5, 8, 34, 17, 35, 31, 36, 10]),
      import.meta.url,
    ),
  ),
  ir = i.lazy(() =>
    k(
      () => import("./index-DzZUZkZW.js").then((e) => e.i),
      __vite__mapDeps([37, 1, 2, 38, 6, 7, 39, 29, 11, 40, 41, 42, 43, 10]),
      import.meta.url,
    ),
  ),
  sr = i.lazy(() => k(() => import("./index-Di5eJ1ev.js"), __vite__mapDeps([44, 1, 2, 8]), import.meta.url)),
  ur = i.lazy(() =>
    k(
      () => import("./index-BH_x3CYZ.js").then((e) => e.i),
      __vite__mapDeps([
        45, 1, 2, 29, 7, 3, 4, 5, 6, 8, 9, 10, 46, 34, 17, 47, 48, 49, 50, 22, 23, 51, 52, 18, 53, 15, 16, 19, 24, 25,
        11, 54, 55, 56, 41, 42, 26, 27, 57, 39, 58, 59, 14, 40, 60,
      ]),
      import.meta.url,
    ),
  ),
  cr = i.lazy(() =>
    k(
      () => import("./index-A2rE5sfP.js"),
      __vite__mapDeps([61, 1, 2, 29, 7, 3, 4, 5, 6, 8, 9, 10, 14, 59, 58, 41, 56, 16, 17, 18, 28, 62]),
      import.meta.url,
    ),
  ),
  dr = i.lazy(() =>
    k(
      () => import("./index-0Bm7Br77.js"),
      __vite__mapDeps([
        63, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 29, 46, 34, 17, 47, 48, 49, 64, 13, 12, 14, 65, 66, 21, 67, 68,
      ]),
      import.meta.url,
    ),
  ),
  hr = i.lazy(() =>
    k(
      () => import("./index-2SYTDBH7.js"),
      __vite__mapDeps([
        69, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 29, 46, 34, 17, 47, 52, 18, 53, 54, 55, 66, 21, 67, 65, 13, 12, 14, 64, 70,
      ]),
      import.meta.url,
    ),
  ),
  fr = i.lazy(() =>
    k(
      () => import("./index-kfNzPbLj.js").then((e) => e.i),
      __vite__mapDeps([
        71, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 46, 34, 17, 47, 29, 24, 25, 16, 18, 52, 53, 22, 23, 26, 27, 20, 67, 50, 51,
        72, 73, 74, 56, 11, 14, 75, 76, 40, 41, 42, 77,
      ]),
      import.meta.url,
    ),
  ),
  mr = i.lazy(() =>
    k(
      () => import("./index-BWieQBKj.js"),
      __vite__mapDeps([78, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 26, 27, 29, 73, 74, 79, 80, 24, 25, 81]),
      import.meta.url,
    ),
  ),
  pr = i.lazy(() =>
    k(
      () => import("./index-Dy1rd2VB.js"),
      __vite__mapDeps([82, 1, 2, 75, 74, 4, 5, 8, 7, 3, 6, 9, 10, 11, 76, 83, 84, 26, 27, 85]),
      import.meta.url,
    ),
  ),
  yr = [
    { path: R.Feedback, element: or },
    { path: R.Browser, element: lr },
    { path: R.Notify, element: ir },
    { path: R.Crash, element: sr },
    { path: R.SystemSetting, element: ur },
    { path: R.GameMigration, element: cr },
    { path: R.FAQ, element: dr },
    { path: R.MessageCenter, element: hr },
    { path: R.Helper, element: fr },
    { path: R.SubAccount, element: mr },
    { path: R.CloudGameWeChatScan, element: pr },
  ],
  gr = () => {
    Te.createRoot(document.getElementById("root")).render(C.jsx(vr, {}));
  },
  vr = () =>
    C.jsx(C.Fragment, {
      children: C.jsxs(Ie, {
        children: [
          C.jsx(De, { title: `${Ae().GAME_NAME}启动器` }),
          C.jsx(Yt, {
            children: C.jsx(i.Suspense, {
              children: C.jsxs(St, {
                children: [
                  C.jsx(ee, { path: "/empty", element: C.jsx("div", { children: "Empty" }) }),
                  yr.map((e) => C.jsx(ee, { path: e.path, element: C.jsx(e.element, {}) }, e.path)),
                ],
              }),
            }),
          }),
        ],
      }),
    }),
  wr = async () => {
    const t = new URLSearchParams(window.location.search).get("windowType");
    if ($e.includes(t)) return;
    const r = window?.infras?.window
      ? await window.infras.window.getWebContentZoomFactor()
      : window?.utils?.electronStore
        ? await window.utils.electronStore.storeGet(Fe.MainWindowZoomFactor)
        : 1;
    (console.log(`current ${t} window zoom factor`, r),
      document.documentElement.style.setProperty("--zoom", String(r ?? 1)));
  };
await wr();
gr();
