const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      "./index-8UkLaQH4.js",
      "./tailwind-DQtP6n5j.js",
      "./tailwind-g2nTid1M.css",
      "./index-DjC31G_n.js",
      "./electron-BApK-5tJ.js",
      "./path-BkOl0AGO.js",
      "./fs-CoXPT_3z.js",
      "./configs-4OMm7zpv.js",
      "./dnf-game-assist-DeIVt-Rn.js",
      "./websocket-B1Mj7-OZ.js",
      "./upgrader-CAAdElCq.js",
      "./lodash-CCyj-dLb.js",
      "./thin-client-dnf-KKRpFLK5.js",
      "./index-DNT89nIR.js",
      "./pet-nZa_Q1Is.js",
      "./time-BWLc1WNQ.js",
    ]),
) => i.map((i) => d[i]);
import {
  a1 as _t,
  a2 as Lt,
  a3 as xt,
  aB as Nt,
  br as Te,
  O as I,
  as as V,
  ar as he,
  ag as we,
  aM as Pt,
  aw as Be,
  ax as qe,
  an as et,
  ae as tt,
  ah as Fe,
  ai as Dt,
} from "./tailwind-DQtP6n5j.js";
function nt(t, e) {
  return function () {
    return t.apply(e, arguments);
  };
}
const { toString: Ut } = Object.prototype,
  { getPrototypeOf: Ae } = Object,
  { iterator: ie, toStringTag: rt } = Symbol,
  ae = ((t) => (e) => {
    const n = Ut.call(e);
    return t[n] || (t[n] = n.slice(8, -1).toLowerCase());
  })(Object.create(null)),
  x = (t) => ((t = t.toLowerCase()), (e) => ae(e) === t),
  ce = (t) => (e) => typeof e === t,
  { isArray: j } = Array,
  M = ce("undefined");
function G(t) {
  return (
    t !== null &&
    !M(t) &&
    t.constructor !== null &&
    !M(t.constructor) &&
    T(t.constructor.isBuffer) &&
    t.constructor.isBuffer(t)
  );
}
const st = x("ArrayBuffer");
function Bt(t) {
  let e;
  return (
    typeof ArrayBuffer < "u" && ArrayBuffer.isView ? (e = ArrayBuffer.isView(t)) : (e = t && t.buffer && st(t.buffer)),
    e
  );
}
const qt = ce("string"),
  T = ce("function"),
  ot = ce("number"),
  K = (t) => t !== null && typeof t == "object",
  Ft = (t) => t === !0 || t === !1,
  ne = (t) => {
    if (ae(t) !== "object") return !1;
    const e = Ae(t);
    return (e === null || e === Object.prototype || Object.getPrototypeOf(e) === null) && !(rt in t) && !(ie in t);
  },
  kt = (t) => {
    if (!K(t) || G(t)) return !1;
    try {
      return Object.keys(t).length === 0 && Object.getPrototypeOf(t) === Object.prototype;
    } catch {
      return !1;
    }
  },
  It = x("Date"),
  vt = x("File"),
  Ht = x("Blob"),
  $t = x("FileList"),
  Mt = (t) => K(t) && T(t.pipe),
  jt = (t) => {
    let e;
    return (
      t &&
      ((typeof FormData == "function" && t instanceof FormData) ||
        (T(t.append) &&
          ((e = ae(t)) === "formdata" || (e === "object" && T(t.toString) && t.toString() === "[object FormData]"))))
    );
  },
  Jt = x("URLSearchParams"),
  [Wt, zt, Vt, Gt] = ["ReadableStream", "Request", "Response", "Headers"].map(x),
  Kt = (t) => (t.trim ? t.trim() : t.replace(/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g, ""));
function X(t, e, { allOwnKeys: n = !1 } = {}) {
  if (t === null || typeof t > "u") return;
  let r, s;
  if ((typeof t != "object" && (t = [t]), j(t))) for (r = 0, s = t.length; r < s; r++) e.call(null, t[r], r, t);
  else {
    if (G(t)) return;
    const i = n ? Object.getOwnPropertyNames(t) : Object.keys(t),
      o = i.length;
    let a;
    for (r = 0; r < o; r++) ((a = i[r]), e.call(null, t[a], a, t));
  }
}
function it(t, e) {
  if (G(t)) return null;
  e = e.toLowerCase();
  const n = Object.keys(t);
  let r = n.length,
    s;
  for (; r-- > 0;) if (((s = n[r]), e === s.toLowerCase())) return s;
  return null;
}
const k = typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : global,
  at = (t) => !M(t) && t !== k;
function be() {
  const { caseless: t, skipUndefined: e } = (at(this) && this) || {},
    n = {},
    r = (s, i) => {
      const o = (t && it(n, i)) || i;
      ne(n[o]) && ne(s)
        ? (n[o] = be(n[o], s))
        : ne(s)
          ? (n[o] = be({}, s))
          : j(s)
            ? (n[o] = s.slice())
            : (!e || !M(s)) && (n[o] = s);
    };
  for (let s = 0, i = arguments.length; s < i; s++) arguments[s] && X(arguments[s], r);
  return n;
}
const Xt = (t, e, n, { allOwnKeys: r } = {}) => (
    X(
      e,
      (s, i) => {
        n && T(s) ? (t[i] = nt(s, n)) : (t[i] = s);
      },
      { allOwnKeys: r },
    ),
    t
  ),
  Qt = (t) => (t.charCodeAt(0) === 65279 && (t = t.slice(1)), t),
  Zt = (t, e, n, r) => {
    ((t.prototype = Object.create(e.prototype, r)),
      (t.prototype.constructor = t),
      Object.defineProperty(t, "super", { value: e.prototype }),
      n && Object.assign(t.prototype, n));
  },
  Yt = (t, e, n, r) => {
    let s, i, o;
    const a = {};
    if (((e = e || {}), t == null)) return e;
    do {
      for (s = Object.getOwnPropertyNames(t), i = s.length; i-- > 0;)
        ((o = s[i]), (!r || r(o, t, e)) && !a[o] && ((e[o] = t[o]), (a[o] = !0)));
      t = n !== !1 && Ae(t);
    } while (t && (!n || n(t, e)) && t !== Object.prototype);
    return e;
  },
  en = (t, e, n) => {
    ((t = String(t)), (n === void 0 || n > t.length) && (n = t.length), (n -= e.length));
    const r = t.indexOf(e, n);
    return r !== -1 && r === n;
  },
  tn = (t) => {
    if (!t) return null;
    if (j(t)) return t;
    let e = t.length;
    if (!ot(e)) return null;
    const n = new Array(e);
    for (; e-- > 0;) n[e] = t[e];
    return n;
  },
  nn = (
    (t) => (e) =>
      t && e instanceof t
  )(typeof Uint8Array < "u" && Ae(Uint8Array)),
  rn = (t, e) => {
    const r = (t && t[ie]).call(t);
    let s;
    for (; (s = r.next()) && !s.done;) {
      const i = s.value;
      e.call(t, i[0], i[1]);
    }
  },
  sn = (t, e) => {
    let n;
    const r = [];
    for (; (n = t.exec(e)) !== null;) r.push(n);
    return r;
  },
  on = x("HTMLFormElement"),
  an = (t) =>
    t.toLowerCase().replace(/[-_\s]([a-z\d])(\w*)/g, function (n, r, s) {
      return r.toUpperCase() + s;
    }),
  ke = (
    ({ hasOwnProperty: t }) =>
    (e, n) =>
      t.call(e, n)
  )(Object.prototype),
  cn = x("RegExp"),
  ct = (t, e) => {
    const n = Object.getOwnPropertyDescriptors(t),
      r = {};
    (X(n, (s, i) => {
      let o;
      (o = e(s, i, t)) !== !1 && (r[i] = o || s);
    }),
      Object.defineProperties(t, r));
  },
  ln = (t) => {
    ct(t, (e, n) => {
      if (T(t) && ["arguments", "caller", "callee"].indexOf(n) !== -1) return !1;
      const r = t[n];
      if (T(r)) {
        if (((e.enumerable = !1), "writable" in e)) {
          e.writable = !1;
          return;
        }
        e.set ||
          (e.set = () => {
            throw Error("Can not rewrite read-only method '" + n + "'");
          });
      }
    });
  },
  un = (t, e) => {
    const n = {},
      r = (s) => {
        s.forEach((i) => {
          n[i] = !0;
        });
      };
    return (j(t) ? r(t) : r(String(t).split(e)), n);
  },
  fn = () => {},
  dn = (t, e) => (t != null && Number.isFinite((t = +t)) ? t : e);
function hn(t) {
  return !!(t && T(t.append) && t[rt] === "FormData" && t[ie]);
}
const pn = (t) => {
    const e = new Array(10),
      n = (r, s) => {
        if (K(r)) {
          if (e.indexOf(r) >= 0) return;
          if (G(r)) return r;
          if (!("toJSON" in r)) {
            e[s] = r;
            const i = j(r) ? [] : {};
            return (
              X(r, (o, a) => {
                const f = n(o, s + 1);
                !M(f) && (i[a] = f);
              }),
              (e[s] = void 0),
              i
            );
          }
        }
        return r;
      };
    return n(t, 0);
  },
  mn = x("AsyncFunction"),
  gn = (t) => t && (K(t) || T(t)) && T(t.then) && T(t.catch),
  lt = ((t, e) =>
    t
      ? setImmediate
      : e
        ? ((n, r) => (
            k.addEventListener(
              "message",
              ({ source: s, data: i }) => {
                s === k && i === n && r.length && r.shift()();
              },
              !1,
            ),
            (s) => {
              (r.push(s), k.postMessage(n, "*"));
            }
          ))(`axios@${Math.random()}`, [])
        : (n) => setTimeout(n))(typeof setImmediate == "function", T(k.postMessage)),
  yn = typeof queueMicrotask < "u" ? queueMicrotask.bind(k) : (typeof process < "u" && process.nextTick) || lt,
  wn = (t) => t != null && T(t[ie]),
  c = {
    isArray: j,
    isArrayBuffer: st,
    isBuffer: G,
    isFormData: jt,
    isArrayBufferView: Bt,
    isString: qt,
    isNumber: ot,
    isBoolean: Ft,
    isObject: K,
    isPlainObject: ne,
    isEmptyObject: kt,
    isReadableStream: Wt,
    isRequest: zt,
    isResponse: Vt,
    isHeaders: Gt,
    isUndefined: M,
    isDate: It,
    isFile: vt,
    isBlob: Ht,
    isRegExp: cn,
    isFunction: T,
    isStream: Mt,
    isURLSearchParams: Jt,
    isTypedArray: nn,
    isFileList: $t,
    forEach: X,
    merge: be,
    extend: Xt,
    trim: Kt,
    stripBOM: Qt,
    inherits: Zt,
    toFlatObject: Yt,
    kindOf: ae,
    kindOfTest: x,
    endsWith: en,
    toArray: tn,
    forEachEntry: rn,
    matchAll: sn,
    isHTMLForm: on,
    hasOwnProperty: ke,
    hasOwnProp: ke,
    reduceDescriptors: ct,
    freezeMethods: ln,
    toObjectSet: un,
    toCamelCase: an,
    noop: fn,
    toFiniteNumber: dn,
    findKey: it,
    global: k,
    isContextDefined: at,
    isSpecCompliantForm: hn,
    toJSONObject: pn,
    isAsyncFn: mn,
    isThenable: gn,
    setImmediate: lt,
    asap: yn,
    isIterable: wn,
  };
function g(t, e, n, r, s) {
  (Error.call(this),
    Error.captureStackTrace ? Error.captureStackTrace(this, this.constructor) : (this.stack = new Error().stack),
    (this.message = t),
    (this.name = "AxiosError"),
    e && (this.code = e),
    n && (this.config = n),
    r && (this.request = r),
    s && ((this.response = s), (this.status = s.status ? s.status : null)));
}
c.inherits(g, Error, {
  toJSON: function () {
    return {
      message: this.message,
      name: this.name,
      description: this.description,
      number: this.number,
      fileName: this.fileName,
      lineNumber: this.lineNumber,
      columnNumber: this.columnNumber,
      stack: this.stack,
      config: c.toJSONObject(this.config),
      code: this.code,
      status: this.status,
    };
  },
});
const ut = g.prototype,
  ft = {};
[
  "ERR_BAD_OPTION_VALUE",
  "ERR_BAD_OPTION",
  "ECONNABORTED",
  "ETIMEDOUT",
  "ERR_NETWORK",
  "ERR_FR_TOO_MANY_REDIRECTS",
  "ERR_DEPRECATED",
  "ERR_BAD_RESPONSE",
  "ERR_BAD_REQUEST",
  "ERR_CANCELED",
  "ERR_NOT_SUPPORT",
  "ERR_INVALID_URL",
].forEach((t) => {
  ft[t] = { value: t };
});
Object.defineProperties(g, ft);
Object.defineProperty(ut, "isAxiosError", { value: !0 });
g.from = (t, e, n, r, s, i) => {
  const o = Object.create(ut);
  c.toFlatObject(
    t,
    o,
    function (l) {
      return l !== Error.prototype;
    },
    (u) => u !== "isAxiosError",
  );
  const a = t && t.message ? t.message : "Error",
    f = e == null && t ? t.code : e;
  return (
    g.call(o, a, f, n, r, s),
    t && o.cause == null && Object.defineProperty(o, "cause", { value: t, configurable: !0 }),
    (o.name = (t && t.name) || "Error"),
    i && Object.assign(o, i),
    o
  );
};
const bn = null;
function Re(t) {
  return c.isPlainObject(t) || c.isArray(t);
}
function dt(t) {
  return c.endsWith(t, "[]") ? t.slice(0, -2) : t;
}
function Ie(t, e, n) {
  return t
    ? t
        .concat(e)
        .map(function (s, i) {
          return ((s = dt(s)), !n && i ? "[" + s + "]" : s);
        })
        .join(n ? "." : "")
    : e;
}
function Rn(t) {
  return c.isArray(t) && !t.some(Re);
}
const Sn = c.toFlatObject(c, {}, null, function (e) {
  return /^is[A-Z]/.test(e);
});
function le(t, e, n) {
  if (!c.isObject(t)) throw new TypeError("target must be an object");
  ((e = e || new FormData()),
    (n = c.toFlatObject(n, { metaTokens: !0, dots: !1, indexes: !1 }, !1, function (m, p) {
      return !c.isUndefined(p[m]);
    })));
  const r = n.metaTokens,
    s = n.visitor || l,
    i = n.dots,
    o = n.indexes,
    f = (n.Blob || (typeof Blob < "u" && Blob)) && c.isSpecCompliantForm(e);
  if (!c.isFunction(s)) throw new TypeError("visitor must be a function");
  function u(d) {
    if (d === null) return "";
    if (c.isDate(d)) return d.toISOString();
    if (c.isBoolean(d)) return d.toString();
    if (!f && c.isBlob(d)) throw new g("Blob is not supported. Use a Buffer instead.");
    return c.isArrayBuffer(d) || c.isTypedArray(d)
      ? f && typeof Blob == "function"
        ? new Blob([d])
        : Buffer.from(d)
      : d;
  }
  function l(d, m, p) {
    let R = d;
    if (d && !p && typeof d == "object") {
      if (c.endsWith(m, "{}")) ((m = r ? m : m.slice(0, -2)), (d = JSON.stringify(d)));
      else if ((c.isArray(d) && Rn(d)) || ((c.isFileList(d) || c.endsWith(m, "[]")) && (R = c.toArray(d))))
        return (
          (m = dt(m)),
          R.forEach(function (S, C) {
            !(c.isUndefined(S) || S === null) && e.append(o === !0 ? Ie([m], C, i) : o === null ? m : m + "[]", u(S));
          }),
          !1
        );
    }
    return Re(d) ? !0 : (e.append(Ie(p, m, i), u(d)), !1);
  }
  const h = [],
    y = Object.assign(Sn, { defaultVisitor: l, convertValue: u, isVisitable: Re });
  function b(d, m) {
    if (!c.isUndefined(d)) {
      if (h.indexOf(d) !== -1) throw Error("Circular reference detected in " + m.join("."));
      (h.push(d),
        c.forEach(d, function (R, O) {
          (!(c.isUndefined(R) || R === null) && s.call(e, R, c.isString(O) ? O.trim() : O, m, y)) === !0 &&
            b(R, m ? m.concat(O) : [O]);
        }),
        h.pop());
    }
  }
  if (!c.isObject(t)) throw new TypeError("data must be an object");
  return (b(t), e);
}
function ve(t) {
  const e = { "!": "%21", "'": "%27", "(": "%28", ")": "%29", "~": "%7E", "%20": "+", "%00": "\0" };
  return encodeURIComponent(t).replace(/[!'()~]|%20|%00/g, function (r) {
    return e[r];
  });
}
function Oe(t, e) {
  ((this._pairs = []), t && le(t, this, e));
}
const ht = Oe.prototype;
ht.append = function (e, n) {
  this._pairs.push([e, n]);
};
ht.toString = function (e) {
  const n = e
    ? function (r) {
        return e.call(this, r, ve);
      }
    : ve;
  return this._pairs
    .map(function (s) {
      return n(s[0]) + "=" + n(s[1]);
    }, "")
    .join("&");
};
function En(t) {
  return encodeURIComponent(t).replace(/%3A/gi, ":").replace(/%24/g, "$").replace(/%2C/gi, ",").replace(/%20/g, "+");
}
function pt(t, e, n) {
  if (!e) return t;
  const r = (n && n.encode) || En;
  c.isFunction(n) && (n = { serialize: n });
  const s = n && n.serialize;
  let i;
  if ((s ? (i = s(e, n)) : (i = c.isURLSearchParams(e) ? e.toString() : new Oe(e, n).toString(r)), i)) {
    const o = t.indexOf("#");
    (o !== -1 && (t = t.slice(0, o)), (t += (t.indexOf("?") === -1 ? "?" : "&") + i));
  }
  return t;
}
class He {
  constructor() {
    this.handlers = [];
  }
  use(e, n, r) {
    return (
      this.handlers.push({
        fulfilled: e,
        rejected: n,
        synchronous: r ? r.synchronous : !1,
        runWhen: r ? r.runWhen : null,
      }),
      this.handlers.length - 1
    );
  }
  eject(e) {
    this.handlers[e] && (this.handlers[e] = null);
  }
  clear() {
    this.handlers && (this.handlers = []);
  }
  forEach(e) {
    c.forEach(this.handlers, function (r) {
      r !== null && e(r);
    });
  }
}
const mt = { silentJSONParsing: !0, forcedJSONParsing: !0, clarifyTimeoutError: !1 },
  Cn = typeof URLSearchParams < "u" ? URLSearchParams : Oe,
  Tn = typeof FormData < "u" ? FormData : null,
  An = typeof Blob < "u" ? Blob : null,
  On = {
    isBrowser: !0,
    classes: { URLSearchParams: Cn, FormData: Tn, Blob: An },
    protocols: ["http", "https", "file", "blob", "url", "data"],
  },
  _e = typeof window < "u" && typeof document < "u",
  Se = (typeof navigator == "object" && navigator) || void 0,
  _n = _e && (!Se || ["ReactNative", "NativeScript", "NS"].indexOf(Se.product) < 0),
  Ln = typeof WorkerGlobalScope < "u" && self instanceof WorkerGlobalScope && typeof self.importScripts == "function",
  xn = (_e && window.location.href) || "http://localhost",
  Nn = Object.defineProperty(
    {
      __proto__: null,
      hasBrowserEnv: _e,
      hasStandardBrowserEnv: _n,
      hasStandardBrowserWebWorkerEnv: Ln,
      navigator: Se,
      origin: xn,
    },
    Symbol.toStringTag,
    { value: "Module" },
  ),
  E = { ...Nn, ...On };
function Pn(t, e) {
  return le(t, new E.classes.URLSearchParams(), {
    visitor: function (n, r, s, i) {
      return E.isNode && c.isBuffer(n)
        ? (this.append(r, n.toString("base64")), !1)
        : i.defaultVisitor.apply(this, arguments);
    },
    ...e,
  });
}
function Dn(t) {
  return c.matchAll(/\w+|\[(\w*)]/g, t).map((e) => (e[0] === "[]" ? "" : e[1] || e[0]));
}
function Un(t) {
  const e = {},
    n = Object.keys(t);
  let r;
  const s = n.length;
  let i;
  for (r = 0; r < s; r++) ((i = n[r]), (e[i] = t[i]));
  return e;
}
function gt(t) {
  function e(n, r, s, i) {
    let o = n[i++];
    if (o === "__proto__") return !0;
    const a = Number.isFinite(+o),
      f = i >= n.length;
    return (
      (o = !o && c.isArray(s) ? s.length : o),
      f
        ? (c.hasOwnProp(s, o) ? (s[o] = [s[o], r]) : (s[o] = r), !a)
        : ((!s[o] || !c.isObject(s[o])) && (s[o] = []), e(n, r, s[o], i) && c.isArray(s[o]) && (s[o] = Un(s[o])), !a)
    );
  }
  if (c.isFormData(t) && c.isFunction(t.entries)) {
    const n = {};
    return (
      c.forEachEntry(t, (r, s) => {
        e(Dn(r), s, n, 0);
      }),
      n
    );
  }
  return null;
}
function Bn(t, e, n) {
  if (c.isString(t))
    try {
      return ((e || JSON.parse)(t), c.trim(t));
    } catch (r) {
      if (r.name !== "SyntaxError") throw r;
    }
  return (n || JSON.stringify)(t);
}
const Q = {
  transitional: mt,
  adapter: ["xhr", "http", "fetch"],
  transformRequest: [
    function (e, n) {
      const r = n.getContentType() || "",
        s = r.indexOf("application/json") > -1,
        i = c.isObject(e);
      if ((i && c.isHTMLForm(e) && (e = new FormData(e)), c.isFormData(e))) return s ? JSON.stringify(gt(e)) : e;
      if (c.isArrayBuffer(e) || c.isBuffer(e) || c.isStream(e) || c.isFile(e) || c.isBlob(e) || c.isReadableStream(e))
        return e;
      if (c.isArrayBufferView(e)) return e.buffer;
      if (c.isURLSearchParams(e))
        return (n.setContentType("application/x-www-form-urlencoded;charset=utf-8", !1), e.toString());
      let a;
      if (i) {
        if (r.indexOf("application/x-www-form-urlencoded") > -1) return Pn(e, this.formSerializer).toString();
        if ((a = c.isFileList(e)) || r.indexOf("multipart/form-data") > -1) {
          const f = this.env && this.env.FormData;
          return le(a ? { "files[]": e } : e, f && new f(), this.formSerializer);
        }
      }
      return i || s ? (n.setContentType("application/json", !1), Bn(e)) : e;
    },
  ],
  transformResponse: [
    function (e) {
      const n = this.transitional || Q.transitional,
        r = n && n.forcedJSONParsing,
        s = this.responseType === "json";
      if (c.isResponse(e) || c.isReadableStream(e)) return e;
      if (e && c.isString(e) && ((r && !this.responseType) || s)) {
        const o = !(n && n.silentJSONParsing) && s;
        try {
          return JSON.parse(e, this.parseReviver);
        } catch (a) {
          if (o) throw a.name === "SyntaxError" ? g.from(a, g.ERR_BAD_RESPONSE, this, null, this.response) : a;
        }
      }
      return e;
    },
  ],
  timeout: 0,
  xsrfCookieName: "XSRF-TOKEN",
  xsrfHeaderName: "X-XSRF-TOKEN",
  maxContentLength: -1,
  maxBodyLength: -1,
  env: { FormData: E.classes.FormData, Blob: E.classes.Blob },
  validateStatus: function (e) {
    return e >= 200 && e < 300;
  },
  headers: { common: { Accept: "application/json, text/plain, */*", "Content-Type": void 0 } },
};
c.forEach(["delete", "get", "head", "post", "put", "patch"], (t) => {
  Q.headers[t] = {};
});
const qn = c.toObjectSet([
    "age",
    "authorization",
    "content-length",
    "content-type",
    "etag",
    "expires",
    "from",
    "host",
    "if-modified-since",
    "if-unmodified-since",
    "last-modified",
    "location",
    "max-forwards",
    "proxy-authorization",
    "referer",
    "retry-after",
    "user-agent",
  ]),
  Fn = (t) => {
    const e = {};
    let n, r, s;
    return (
      t &&
        t
          .split(
            `
`,
          )
          .forEach(function (o) {
            ((s = o.indexOf(":")),
              (n = o.substring(0, s).trim().toLowerCase()),
              (r = o.substring(s + 1).trim()),
              !(!n || (e[n] && qn[n])) &&
                (n === "set-cookie" ? (e[n] ? e[n].push(r) : (e[n] = [r])) : (e[n] = e[n] ? e[n] + ", " + r : r)));
          }),
      e
    );
  },
  $e = Symbol("internals");
function z(t) {
  return t && String(t).trim().toLowerCase();
}
function re(t) {
  return t === !1 || t == null ? t : c.isArray(t) ? t.map(re) : String(t);
}
function kn(t) {
  const e = Object.create(null),
    n = /([^\s,;=]+)\s*(?:=\s*([^,;]+))?/g;
  let r;
  for (; (r = n.exec(t));) e[r[1]] = r[2];
  return e;
}
const In = (t) => /^[-_a-zA-Z0-9^`|~,!#$%&'*+.]+$/.test(t.trim());
function pe(t, e, n, r, s) {
  if (c.isFunction(r)) return r.call(this, e, n);
  if ((s && (e = n), !!c.isString(e))) {
    if (c.isString(r)) return e.indexOf(r) !== -1;
    if (c.isRegExp(r)) return r.test(e);
  }
}
function vn(t) {
  return t
    .trim()
    .toLowerCase()
    .replace(/([a-z\d])(\w*)/g, (e, n, r) => n.toUpperCase() + r);
}
function Hn(t, e) {
  const n = c.toCamelCase(" " + e);
  ["get", "set", "has"].forEach((r) => {
    Object.defineProperty(t, r + n, {
      value: function (s, i, o) {
        return this[r].call(this, e, s, i, o);
      },
      configurable: !0,
    });
  });
}
let A = class {
  constructor(e) {
    e && this.set(e);
  }
  set(e, n, r) {
    const s = this;
    function i(a, f, u) {
      const l = z(f);
      if (!l) throw new Error("header name must be a non-empty string");
      const h = c.findKey(s, l);
      (!h || s[h] === void 0 || u === !0 || (u === void 0 && s[h] !== !1)) && (s[h || f] = re(a));
    }
    const o = (a, f) => c.forEach(a, (u, l) => i(u, l, f));
    if (c.isPlainObject(e) || e instanceof this.constructor) o(e, n);
    else if (c.isString(e) && (e = e.trim()) && !In(e)) o(Fn(e), n);
    else if (c.isObject(e) && c.isIterable(e)) {
      let a = {},
        f,
        u;
      for (const l of e) {
        if (!c.isArray(l)) throw TypeError("Object iterator must return a key-value pair");
        a[(u = l[0])] = (f = a[u]) ? (c.isArray(f) ? [...f, l[1]] : [f, l[1]]) : l[1];
      }
      o(a, n);
    } else e != null && i(n, e, r);
    return this;
  }
  get(e, n) {
    if (((e = z(e)), e)) {
      const r = c.findKey(this, e);
      if (r) {
        const s = this[r];
        if (!n) return s;
        if (n === !0) return kn(s);
        if (c.isFunction(n)) return n.call(this, s, r);
        if (c.isRegExp(n)) return n.exec(s);
        throw new TypeError("parser must be boolean|regexp|function");
      }
    }
  }
  has(e, n) {
    if (((e = z(e)), e)) {
      const r = c.findKey(this, e);
      return !!(r && this[r] !== void 0 && (!n || pe(this, this[r], r, n)));
    }
    return !1;
  }
  delete(e, n) {
    const r = this;
    let s = !1;
    function i(o) {
      if (((o = z(o)), o)) {
        const a = c.findKey(r, o);
        a && (!n || pe(r, r[a], a, n)) && (delete r[a], (s = !0));
      }
    }
    return (c.isArray(e) ? e.forEach(i) : i(e), s);
  }
  clear(e) {
    const n = Object.keys(this);
    let r = n.length,
      s = !1;
    for (; r--;) {
      const i = n[r];
      (!e || pe(this, this[i], i, e, !0)) && (delete this[i], (s = !0));
    }
    return s;
  }
  normalize(e) {
    const n = this,
      r = {};
    return (
      c.forEach(this, (s, i) => {
        const o = c.findKey(r, i);
        if (o) {
          ((n[o] = re(s)), delete n[i]);
          return;
        }
        const a = e ? vn(i) : String(i).trim();
        (a !== i && delete n[i], (n[a] = re(s)), (r[a] = !0));
      }),
      this
    );
  }
  concat(...e) {
    return this.constructor.concat(this, ...e);
  }
  toJSON(e) {
    const n = Object.create(null);
    return (
      c.forEach(this, (r, s) => {
        r != null && r !== !1 && (n[s] = e && c.isArray(r) ? r.join(", ") : r);
      }),
      n
    );
  }
  [Symbol.iterator]() {
    return Object.entries(this.toJSON())[Symbol.iterator]();
  }
  toString() {
    return Object.entries(this.toJSON()).map(([e, n]) => e + ": " + n).join(`
`);
  }
  getSetCookie() {
    return this.get("set-cookie") || [];
  }
  get [Symbol.toStringTag]() {
    return "AxiosHeaders";
  }
  static from(e) {
    return e instanceof this ? e : new this(e);
  }
  static concat(e, ...n) {
    const r = new this(e);
    return (n.forEach((s) => r.set(s)), r);
  }
  static accessor(e) {
    const r = (this[$e] = this[$e] = { accessors: {} }).accessors,
      s = this.prototype;
    function i(o) {
      const a = z(o);
      r[a] || (Hn(s, o), (r[a] = !0));
    }
    return (c.isArray(e) ? e.forEach(i) : i(e), this);
  }
};
A.accessor(["Content-Type", "Content-Length", "Accept", "Accept-Encoding", "User-Agent", "Authorization"]);
c.reduceDescriptors(A.prototype, ({ value: t }, e) => {
  let n = e[0].toUpperCase() + e.slice(1);
  return {
    get: () => t,
    set(r) {
      this[n] = r;
    },
  };
});
c.freezeMethods(A);
function me(t, e) {
  const n = this || Q,
    r = e || n,
    s = A.from(r.headers);
  let i = r.data;
  return (
    c.forEach(t, function (a) {
      i = a.call(n, i, s.normalize(), e ? e.status : void 0);
    }),
    s.normalize(),
    i
  );
}
function yt(t) {
  return !!(t && t.__CANCEL__);
}
function J(t, e, n) {
  (g.call(this, t ?? "canceled", g.ERR_CANCELED, e, n), (this.name = "CanceledError"));
}
c.inherits(J, g, { __CANCEL__: !0 });
function wt(t, e, n) {
  const r = n.config.validateStatus;
  !n.status || !r || r(n.status)
    ? t(n)
    : e(
        new g(
          "Request failed with status code " + n.status,
          [g.ERR_BAD_REQUEST, g.ERR_BAD_RESPONSE][Math.floor(n.status / 100) - 4],
          n.config,
          n.request,
          n,
        ),
      );
}
function $n(t) {
  const e = /^([-+\w]{1,25})(:?\/\/|:)/.exec(t);
  return (e && e[1]) || "";
}
function Mn(t, e) {
  t = t || 10;
  const n = new Array(t),
    r = new Array(t);
  let s = 0,
    i = 0,
    o;
  return (
    (e = e !== void 0 ? e : 1e3),
    function (f) {
      const u = Date.now(),
        l = r[i];
      (o || (o = u), (n[s] = f), (r[s] = u));
      let h = i,
        y = 0;
      for (; h !== s;) ((y += n[h++]), (h = h % t));
      if (((s = (s + 1) % t), s === i && (i = (i + 1) % t), u - o < e)) return;
      const b = l && u - l;
      return b ? Math.round((y * 1e3) / b) : void 0;
    }
  );
}
function jn(t, e) {
  let n = 0,
    r = 1e3 / e,
    s,
    i;
  const o = (u, l = Date.now()) => {
    ((n = l), (s = null), i && (clearTimeout(i), (i = null)), t(...u));
  };
  return [
    (...u) => {
      const l = Date.now(),
        h = l - n;
      h >= r
        ? o(u, l)
        : ((s = u),
          i ||
            (i = setTimeout(() => {
              ((i = null), o(s));
            }, r - h)));
    },
    () => s && o(s),
  ];
}
const oe = (t, e, n = 3) => {
    let r = 0;
    const s = Mn(50, 250);
    return jn((i) => {
      const o = i.loaded,
        a = i.lengthComputable ? i.total : void 0,
        f = o - r,
        u = s(f),
        l = o <= a;
      r = o;
      const h = {
        loaded: o,
        total: a,
        progress: a ? o / a : void 0,
        bytes: f,
        rate: u || void 0,
        estimated: u && a && l ? (a - o) / u : void 0,
        event: i,
        lengthComputable: a != null,
        [e ? "download" : "upload"]: !0,
      };
      t(h);
    }, n);
  },
  Me = (t, e) => {
    const n = t != null;
    return [(r) => e[0]({ lengthComputable: n, total: t, loaded: r }), e[1]];
  },
  je =
    (t) =>
    (...e) =>
      c.asap(() => t(...e)),
  Jn = E.hasStandardBrowserEnv
    ? ((t, e) => (n) => (
        (n = new URL(n, E.origin)),
        t.protocol === n.protocol && t.host === n.host && (e || t.port === n.port)
      ))(new URL(E.origin), E.navigator && /(msie|trident)/i.test(E.navigator.userAgent))
    : () => !0,
  Wn = E.hasStandardBrowserEnv
    ? {
        write(t, e, n, r, s, i) {
          const o = [t + "=" + encodeURIComponent(e)];
          (c.isNumber(n) && o.push("expires=" + new Date(n).toGMTString()),
            c.isString(r) && o.push("path=" + r),
            c.isString(s) && o.push("domain=" + s),
            i === !0 && o.push("secure"),
            (document.cookie = o.join("; ")));
        },
        read(t) {
          const e = document.cookie.match(new RegExp("(^|;\\s*)(" + t + ")=([^;]*)"));
          return e ? decodeURIComponent(e[3]) : null;
        },
        remove(t) {
          this.write(t, "", Date.now() - 864e5);
        },
      }
    : {
        write() {},
        read() {
          return null;
        },
        remove() {},
      };
function zn(t) {
  return /^([a-z][a-z\d+\-.]*:)?\/\//i.test(t);
}
function Vn(t, e) {
  return e ? t.replace(/\/?\/$/, "") + "/" + e.replace(/^\/+/, "") : t;
}
function bt(t, e, n) {
  let r = !zn(e);
  return t && (r || n == !1) ? Vn(t, e) : e;
}
const Je = (t) => (t instanceof A ? { ...t } : t);
function H(t, e) {
  e = e || {};
  const n = {};
  function r(u, l, h, y) {
    return c.isPlainObject(u) && c.isPlainObject(l)
      ? c.merge.call({ caseless: y }, u, l)
      : c.isPlainObject(l)
        ? c.merge({}, l)
        : c.isArray(l)
          ? l.slice()
          : l;
  }
  function s(u, l, h, y) {
    if (c.isUndefined(l)) {
      if (!c.isUndefined(u)) return r(void 0, u, h, y);
    } else return r(u, l, h, y);
  }
  function i(u, l) {
    if (!c.isUndefined(l)) return r(void 0, l);
  }
  function o(u, l) {
    if (c.isUndefined(l)) {
      if (!c.isUndefined(u)) return r(void 0, u);
    } else return r(void 0, l);
  }
  function a(u, l, h) {
    if (h in e) return r(u, l);
    if (h in t) return r(void 0, u);
  }
  const f = {
    url: i,
    method: i,
    data: i,
    baseURL: o,
    transformRequest: o,
    transformResponse: o,
    paramsSerializer: o,
    timeout: o,
    timeoutMessage: o,
    withCredentials: o,
    withXSRFToken: o,
    adapter: o,
    responseType: o,
    xsrfCookieName: o,
    xsrfHeaderName: o,
    onUploadProgress: o,
    onDownloadProgress: o,
    decompress: o,
    maxContentLength: o,
    maxBodyLength: o,
    beforeRedirect: o,
    transport: o,
    httpAgent: o,
    httpsAgent: o,
    cancelToken: o,
    socketPath: o,
    responseEncoding: o,
    validateStatus: a,
    headers: (u, l, h) => s(Je(u), Je(l), h, !0),
  };
  return (
    c.forEach(Object.keys({ ...t, ...e }), function (l) {
      const h = f[l] || s,
        y = h(t[l], e[l], l);
      (c.isUndefined(y) && h !== a) || (n[l] = y);
    }),
    n
  );
}
const Rt = (t) => {
    const e = H({}, t);
    let { data: n, withXSRFToken: r, xsrfHeaderName: s, xsrfCookieName: i, headers: o, auth: a } = e;
    if (
      ((e.headers = o = A.from(o)),
      (e.url = pt(bt(e.baseURL, e.url, e.allowAbsoluteUrls), t.params, t.paramsSerializer)),
      a &&
        o.set(
          "Authorization",
          "Basic " + btoa((a.username || "") + ":" + (a.password ? unescape(encodeURIComponent(a.password)) : "")),
        ),
      c.isFormData(n))
    ) {
      if (E.hasStandardBrowserEnv || E.hasStandardBrowserWebWorkerEnv) o.setContentType(void 0);
      else if (c.isFunction(n.getHeaders)) {
        const f = n.getHeaders(),
          u = ["content-type", "content-length"];
        Object.entries(f).forEach(([l, h]) => {
          u.includes(l.toLowerCase()) && o.set(l, h);
        });
      }
    }
    if (E.hasStandardBrowserEnv && (r && c.isFunction(r) && (r = r(e)), r || (r !== !1 && Jn(e.url)))) {
      const f = s && i && Wn.read(i);
      f && o.set(s, f);
    }
    return e;
  },
  Gn = typeof XMLHttpRequest < "u",
  Kn =
    Gn &&
    function (t) {
      return new Promise(function (n, r) {
        const s = Rt(t);
        let i = s.data;
        const o = A.from(s.headers).normalize();
        let { responseType: a, onUploadProgress: f, onDownloadProgress: u } = s,
          l,
          h,
          y,
          b,
          d;
        function m() {
          (b && b(),
            d && d(),
            s.cancelToken && s.cancelToken.unsubscribe(l),
            s.signal && s.signal.removeEventListener("abort", l));
        }
        let p = new XMLHttpRequest();
        (p.open(s.method.toUpperCase(), s.url, !0), (p.timeout = s.timeout));
        function R() {
          if (!p) return;
          const S = A.from("getAllResponseHeaders" in p && p.getAllResponseHeaders()),
            L = {
              data: !a || a === "text" || a === "json" ? p.responseText : p.response,
              status: p.status,
              statusText: p.statusText,
              headers: S,
              config: t,
              request: p,
            };
          (wt(
            function (_) {
              (n(_), m());
            },
            function (_) {
              (r(_), m());
            },
            L,
          ),
            (p = null));
        }
        ("onloadend" in p
          ? (p.onloadend = R)
          : (p.onreadystatechange = function () {
              !p ||
                p.readyState !== 4 ||
                (p.status === 0 && !(p.responseURL && p.responseURL.indexOf("file:") === 0)) ||
                setTimeout(R);
            }),
          (p.onabort = function () {
            p && (r(new g("Request aborted", g.ECONNABORTED, t, p)), (p = null));
          }),
          (p.onerror = function (C) {
            const L = C && C.message ? C.message : "Network Error",
              q = new g(L, g.ERR_NETWORK, t, p);
            ((q.event = C || null), r(q), (p = null));
          }),
          (p.ontimeout = function () {
            let C = s.timeout ? "timeout of " + s.timeout + "ms exceeded" : "timeout exceeded";
            const L = s.transitional || mt;
            (s.timeoutErrorMessage && (C = s.timeoutErrorMessage),
              r(new g(C, L.clarifyTimeoutError ? g.ETIMEDOUT : g.ECONNABORTED, t, p)),
              (p = null));
          }),
          i === void 0 && o.setContentType(null),
          "setRequestHeader" in p &&
            c.forEach(o.toJSON(), function (C, L) {
              p.setRequestHeader(L, C);
            }),
          c.isUndefined(s.withCredentials) || (p.withCredentials = !!s.withCredentials),
          a && a !== "json" && (p.responseType = s.responseType),
          u && (([y, d] = oe(u, !0)), p.addEventListener("progress", y)),
          f &&
            p.upload &&
            (([h, b] = oe(f)), p.upload.addEventListener("progress", h), p.upload.addEventListener("loadend", b)),
          (s.cancelToken || s.signal) &&
            ((l = (S) => {
              p && (r(!S || S.type ? new J(null, t, p) : S), p.abort(), (p = null));
            }),
            s.cancelToken && s.cancelToken.subscribe(l),
            s.signal && (s.signal.aborted ? l() : s.signal.addEventListener("abort", l))));
        const O = $n(s.url);
        if (O && E.protocols.indexOf(O) === -1) {
          r(new g("Unsupported protocol " + O + ":", g.ERR_BAD_REQUEST, t));
          return;
        }
        p.send(i || null);
      });
    },
  Xn = (t, e) => {
    const { length: n } = (t = t ? t.filter(Boolean) : []);
    if (e || n) {
      let r = new AbortController(),
        s;
      const i = function (u) {
        if (!s) {
          ((s = !0), a());
          const l = u instanceof Error ? u : this.reason;
          r.abort(l instanceof g ? l : new J(l instanceof Error ? l.message : l));
        }
      };
      let o =
        e &&
        setTimeout(() => {
          ((o = null), i(new g(`timeout ${e} of ms exceeded`, g.ETIMEDOUT)));
        }, e);
      const a = () => {
        t &&
          (o && clearTimeout(o),
          (o = null),
          t.forEach((u) => {
            u.unsubscribe ? u.unsubscribe(i) : u.removeEventListener("abort", i);
          }),
          (t = null));
      };
      t.forEach((u) => u.addEventListener("abort", i));
      const { signal: f } = r;
      return ((f.unsubscribe = () => c.asap(a)), f);
    }
  },
  Qn = function* (t, e) {
    let n = t.byteLength;
    if (n < e) {
      yield t;
      return;
    }
    let r = 0,
      s;
    for (; r < n;) ((s = r + e), yield t.slice(r, s), (r = s));
  },
  Zn = async function* (t, e) {
    for await (const n of Yn(t)) yield* Qn(n, e);
  },
  Yn = async function* (t) {
    if (t[Symbol.asyncIterator]) {
      yield* t;
      return;
    }
    const e = t.getReader();
    try {
      for (;;) {
        const { done: n, value: r } = await e.read();
        if (n) break;
        yield r;
      }
    } finally {
      await e.cancel();
    }
  },
  We = (t, e, n, r) => {
    const s = Zn(t, e);
    let i = 0,
      o,
      a = (f) => {
        o || ((o = !0), r && r(f));
      };
    return new ReadableStream(
      {
        async pull(f) {
          try {
            const { done: u, value: l } = await s.next();
            if (u) {
              (a(), f.close());
              return;
            }
            let h = l.byteLength;
            if (n) {
              let y = (i += h);
              n(y);
            }
            f.enqueue(new Uint8Array(l));
          } catch (u) {
            throw (a(u), u);
          }
        },
        cancel(f) {
          return (a(f), s.return());
        },
      },
      { highWaterMark: 2 },
    );
  },
  ze = 64 * 1024,
  { isFunction: te } = c,
  er = (({ Request: t, Response: e }) => ({ Request: t, Response: e }))(c.global),
  { ReadableStream: Ve, TextEncoder: Ge } = c.global,
  Ke = (t, ...e) => {
    try {
      return !!t(...e);
    } catch {
      return !1;
    }
  },
  tr = (t) => {
    t = c.merge.call({ skipUndefined: !0 }, er, t);
    const { fetch: e, Request: n, Response: r } = t,
      s = e ? te(e) : typeof fetch == "function",
      i = te(n),
      o = te(r);
    if (!s) return !1;
    const a = s && te(Ve),
      f =
        s &&
        (typeof Ge == "function"
          ? (
              (d) => (m) =>
                d.encode(m)
            )(new Ge())
          : async (d) => new Uint8Array(await new n(d).arrayBuffer())),
      u =
        i &&
        a &&
        Ke(() => {
          let d = !1;
          const m = new n(E.origin, {
            body: new Ve(),
            method: "POST",
            get duplex() {
              return ((d = !0), "half");
            },
          }).headers.has("Content-Type");
          return d && !m;
        }),
      l = o && a && Ke(() => c.isReadableStream(new r("").body)),
      h = { stream: l && ((d) => d.body) };
    s &&
      ["text", "arrayBuffer", "blob", "formData", "stream"].forEach((d) => {
        !h[d] &&
          (h[d] = (m, p) => {
            let R = m && m[d];
            if (R) return R.call(m);
            throw new g(`Response type '${d}' is not supported`, g.ERR_NOT_SUPPORT, p);
          });
      });
    const y = async (d) => {
        if (d == null) return 0;
        if (c.isBlob(d)) return d.size;
        if (c.isSpecCompliantForm(d))
          return (await new n(E.origin, { method: "POST", body: d }).arrayBuffer()).byteLength;
        if (c.isArrayBufferView(d) || c.isArrayBuffer(d)) return d.byteLength;
        if ((c.isURLSearchParams(d) && (d = d + ""), c.isString(d))) return (await f(d)).byteLength;
      },
      b = async (d, m) => {
        const p = c.toFiniteNumber(d.getContentLength());
        return p ?? y(m);
      };
    return async (d) => {
      let {
          url: m,
          method: p,
          data: R,
          signal: O,
          cancelToken: S,
          timeout: C,
          onDownloadProgress: L,
          onUploadProgress: q,
          responseType: _,
          headers: fe,
          withCredentials: Z = "same-origin",
          fetchOptions: Le,
        } = Rt(d),
        xe = e || fetch;
      _ = _ ? (_ + "").toLowerCase() : "text";
      let Y = Xn([O, S && S.toAbortSignal()], C),
        W = null;
      const F =
        Y &&
        Y.unsubscribe &&
        (() => {
          Y.unsubscribe();
        });
      let Ne;
      try {
        if (q && u && p !== "get" && p !== "head" && (Ne = await b(fe, R)) !== 0) {
          let U = new n(m, { method: "POST", body: R, duplex: "half" }),
            $;
          if ((c.isFormData(R) && ($ = U.headers.get("content-type")) && fe.setContentType($), U.body)) {
            const [de, ee] = Me(Ne, oe(je(q)));
            R = We(U.body, ze, de, ee);
          }
        }
        c.isString(Z) || (Z = Z ? "include" : "omit");
        const N = i && "credentials" in n.prototype,
          Pe = {
            ...Le,
            signal: Y,
            method: p.toUpperCase(),
            headers: fe.normalize().toJSON(),
            body: R,
            duplex: "half",
            credentials: N ? Z : void 0,
          };
        W = i && new n(m, Pe);
        let D = await (i ? xe(W, Le) : xe(m, Pe));
        const De = l && (_ === "stream" || _ === "response");
        if (l && (L || (De && F))) {
          const U = {};
          ["status", "statusText", "headers"].forEach((Ue) => {
            U[Ue] = D[Ue];
          });
          const $ = c.toFiniteNumber(D.headers.get("content-length")),
            [de, ee] = (L && Me($, oe(je(L), !0))) || [];
          D = new r(
            We(D.body, ze, de, () => {
              (ee && ee(), F && F());
            }),
            U,
          );
        }
        _ = _ || "text";
        let Ot = await h[c.findKey(h, _) || "text"](D, d);
        return (
          !De && F && F(),
          await new Promise((U, $) => {
            wt(U, $, {
              data: Ot,
              headers: A.from(D.headers),
              status: D.status,
              statusText: D.statusText,
              config: d,
              request: W,
            });
          })
        );
      } catch (N) {
        throw (
          F && F(),
          N && N.name === "TypeError" && /Load failed|fetch/i.test(N.message)
            ? Object.assign(new g("Network Error", g.ERR_NETWORK, d, W), { cause: N.cause || N })
            : g.from(N, N && N.code, d, W)
        );
      }
    };
  },
  nr = new Map(),
  St = (t) => {
    let e = t ? t.env : {};
    const { fetch: n, Request: r, Response: s } = e,
      i = [r, s, n];
    let o = i.length,
      a = o,
      f,
      u,
      l = nr;
    for (; a--;) ((f = i[a]), (u = l.get(f)), u === void 0 && l.set(f, (u = a ? new Map() : tr(e))), (l = u));
    return u;
  };
St();
const Ee = { http: bn, xhr: Kn, fetch: { get: St } };
c.forEach(Ee, (t, e) => {
  if (t) {
    try {
      Object.defineProperty(t, "name", { value: e });
    } catch {}
    Object.defineProperty(t, "adapterName", { value: e });
  }
});
const Xe = (t) => `- ${t}`,
  rr = (t) => c.isFunction(t) || t === null || t === !1,
  Et = {
    getAdapter: (t, e) => {
      t = c.isArray(t) ? t : [t];
      const { length: n } = t;
      let r, s;
      const i = {};
      for (let o = 0; o < n; o++) {
        r = t[o];
        let a;
        if (((s = r), !rr(r) && ((s = Ee[(a = String(r)).toLowerCase()]), s === void 0)))
          throw new g(`Unknown adapter '${a}'`);
        if (s && (c.isFunction(s) || (s = s.get(e)))) break;
        i[a || "#" + o] = s;
      }
      if (!s) {
        const o = Object.entries(i).map(
          ([f, u]) =>
            `adapter ${f} ` + (u === !1 ? "is not supported by the environment" : "is not available in the build"),
        );
        let a = n
          ? o.length > 1
            ? `since :
` +
              o.map(Xe).join(`
`)
            : " " + Xe(o[0])
          : "as no adapter specified";
        throw new g("There is no suitable adapter to dispatch the request " + a, "ERR_NOT_SUPPORT");
      }
      return s;
    },
    adapters: Ee,
  };
function ge(t) {
  if ((t.cancelToken && t.cancelToken.throwIfRequested(), t.signal && t.signal.aborted)) throw new J(null, t);
}
function Qe(t) {
  return (
    ge(t),
    (t.headers = A.from(t.headers)),
    (t.data = me.call(t, t.transformRequest)),
    ["post", "put", "patch"].indexOf(t.method) !== -1 &&
      t.headers.setContentType("application/x-www-form-urlencoded", !1),
    Et.getAdapter(
      t.adapter || Q.adapter,
      t,
    )(t).then(
      function (r) {
        return (ge(t), (r.data = me.call(t, t.transformResponse, r)), (r.headers = A.from(r.headers)), r);
      },
      function (r) {
        return (
          yt(r) ||
            (ge(t),
            r &&
              r.response &&
              ((r.response.data = me.call(t, t.transformResponse, r.response)),
              (r.response.headers = A.from(r.response.headers)))),
          Promise.reject(r)
        );
      },
    )
  );
}
const Ct = "1.12.2",
  ue = {};
["object", "boolean", "number", "function", "string", "symbol"].forEach((t, e) => {
  ue[t] = function (r) {
    return typeof r === t || "a" + (e < 1 ? "n " : " ") + t;
  };
});
const Ze = {};
ue.transitional = function (e, n, r) {
  function s(i, o) {
    return "[Axios v" + Ct + "] Transitional option '" + i + "'" + o + (r ? ". " + r : "");
  }
  return (i, o, a) => {
    if (e === !1) throw new g(s(o, " has been removed" + (n ? " in " + n : "")), g.ERR_DEPRECATED);
    return (
      n &&
        !Ze[o] &&
        ((Ze[o] = !0),
        console.warn(s(o, " has been deprecated since v" + n + " and will be removed in the near future"))),
      e ? e(i, o, a) : !0
    );
  };
};
ue.spelling = function (e) {
  return (n, r) => (console.warn(`${r} is likely a misspelling of ${e}`), !0);
};
function sr(t, e, n) {
  if (typeof t != "object") throw new g("options must be an object", g.ERR_BAD_OPTION_VALUE);
  const r = Object.keys(t);
  let s = r.length;
  for (; s-- > 0;) {
    const i = r[s],
      o = e[i];
    if (o) {
      const a = t[i],
        f = a === void 0 || o(a, i, t);
      if (f !== !0) throw new g("option " + i + " must be " + f, g.ERR_BAD_OPTION_VALUE);
      continue;
    }
    if (n !== !0) throw new g("Unknown option " + i, g.ERR_BAD_OPTION);
  }
}
const se = { assertOptions: sr, validators: ue },
  P = se.validators;
let v = class {
  constructor(e) {
    ((this.defaults = e || {}), (this.interceptors = { request: new He(), response: new He() }));
  }
  async request(e, n) {
    try {
      return await this._request(e, n);
    } catch (r) {
      if (r instanceof Error) {
        let s = {};
        Error.captureStackTrace ? Error.captureStackTrace(s) : (s = new Error());
        const i = s.stack ? s.stack.replace(/^.+\n/, "") : "";
        try {
          r.stack
            ? i &&
              !String(r.stack).endsWith(i.replace(/^.+\n.+\n/, "")) &&
              (r.stack +=
                `
` + i)
            : (r.stack = i);
        } catch {}
      }
      throw r;
    }
  }
  _request(e, n) {
    (typeof e == "string" ? ((n = n || {}), (n.url = e)) : (n = e || {}), (n = H(this.defaults, n)));
    const { transitional: r, paramsSerializer: s, headers: i } = n;
    (r !== void 0 &&
      se.assertOptions(
        r,
        {
          silentJSONParsing: P.transitional(P.boolean),
          forcedJSONParsing: P.transitional(P.boolean),
          clarifyTimeoutError: P.transitional(P.boolean),
        },
        !1,
      ),
      s != null &&
        (c.isFunction(s)
          ? (n.paramsSerializer = { serialize: s })
          : se.assertOptions(s, { encode: P.function, serialize: P.function }, !0)),
      n.allowAbsoluteUrls !== void 0 ||
        (this.defaults.allowAbsoluteUrls !== void 0
          ? (n.allowAbsoluteUrls = this.defaults.allowAbsoluteUrls)
          : (n.allowAbsoluteUrls = !0)),
      se.assertOptions(n, { baseUrl: P.spelling("baseURL"), withXsrfToken: P.spelling("withXSRFToken") }, !0),
      (n.method = (n.method || this.defaults.method || "get").toLowerCase()));
    let o = i && c.merge(i.common, i[n.method]);
    (i &&
      c.forEach(["delete", "get", "head", "post", "put", "patch", "common"], (d) => {
        delete i[d];
      }),
      (n.headers = A.concat(o, i)));
    const a = [];
    let f = !0;
    this.interceptors.request.forEach(function (m) {
      (typeof m.runWhen == "function" && m.runWhen(n) === !1) ||
        ((f = f && m.synchronous), a.unshift(m.fulfilled, m.rejected));
    });
    const u = [];
    this.interceptors.response.forEach(function (m) {
      u.push(m.fulfilled, m.rejected);
    });
    let l,
      h = 0,
      y;
    if (!f) {
      const d = [Qe.bind(this), void 0];
      for (d.unshift(...a), d.push(...u), y = d.length, l = Promise.resolve(n); h < y;) l = l.then(d[h++], d[h++]);
      return l;
    }
    y = a.length;
    let b = n;
    for (; h < y;) {
      const d = a[h++],
        m = a[h++];
      try {
        b = d(b);
      } catch (p) {
        m.call(this, p);
        break;
      }
    }
    try {
      l = Qe.call(this, b);
    } catch (d) {
      return Promise.reject(d);
    }
    for (h = 0, y = u.length; h < y;) l = l.then(u[h++], u[h++]);
    return l;
  }
  getUri(e) {
    e = H(this.defaults, e);
    const n = bt(e.baseURL, e.url, e.allowAbsoluteUrls);
    return pt(n, e.params, e.paramsSerializer);
  }
};
c.forEach(["delete", "get", "head", "options"], function (e) {
  v.prototype[e] = function (n, r) {
    return this.request(H(r || {}, { method: e, url: n, data: (r || {}).data }));
  };
});
c.forEach(["post", "put", "patch"], function (e) {
  function n(r) {
    return function (i, o, a) {
      return this.request(
        H(a || {}, { method: e, headers: r ? { "Content-Type": "multipart/form-data" } : {}, url: i, data: o }),
      );
    };
  }
  ((v.prototype[e] = n()), (v.prototype[e + "Form"] = n(!0)));
});
let or = class Tt {
  constructor(e) {
    if (typeof e != "function") throw new TypeError("executor must be a function.");
    let n;
    this.promise = new Promise(function (i) {
      n = i;
    });
    const r = this;
    (this.promise.then((s) => {
      if (!r._listeners) return;
      let i = r._listeners.length;
      for (; i-- > 0;) r._listeners[i](s);
      r._listeners = null;
    }),
      (this.promise.then = (s) => {
        let i;
        const o = new Promise((a) => {
          (r.subscribe(a), (i = a));
        }).then(s);
        return (
          (o.cancel = function () {
            r.unsubscribe(i);
          }),
          o
        );
      }),
      e(function (i, o, a) {
        r.reason || ((r.reason = new J(i, o, a)), n(r.reason));
      }));
  }
  throwIfRequested() {
    if (this.reason) throw this.reason;
  }
  subscribe(e) {
    if (this.reason) {
      e(this.reason);
      return;
    }
    this._listeners ? this._listeners.push(e) : (this._listeners = [e]);
  }
  unsubscribe(e) {
    if (!this._listeners) return;
    const n = this._listeners.indexOf(e);
    n !== -1 && this._listeners.splice(n, 1);
  }
  toAbortSignal() {
    const e = new AbortController(),
      n = (r) => {
        e.abort(r);
      };
    return (this.subscribe(n), (e.signal.unsubscribe = () => this.unsubscribe(n)), e.signal);
  }
  static source() {
    let e;
    return {
      token: new Tt(function (s) {
        e = s;
      }),
      cancel: e,
    };
  }
};
function ir(t) {
  return function (n) {
    return t.apply(null, n);
  };
}
function ar(t) {
  return c.isObject(t) && t.isAxiosError === !0;
}
const Ce = {
  Continue: 100,
  SwitchingProtocols: 101,
  Processing: 102,
  EarlyHints: 103,
  Ok: 200,
  Created: 201,
  Accepted: 202,
  NonAuthoritativeInformation: 203,
  NoContent: 204,
  ResetContent: 205,
  PartialContent: 206,
  MultiStatus: 207,
  AlreadyReported: 208,
  ImUsed: 226,
  MultipleChoices: 300,
  MovedPermanently: 301,
  Found: 302,
  SeeOther: 303,
  NotModified: 304,
  UseProxy: 305,
  Unused: 306,
  TemporaryRedirect: 307,
  PermanentRedirect: 308,
  BadRequest: 400,
  Unauthorized: 401,
  PaymentRequired: 402,
  Forbidden: 403,
  NotFound: 404,
  MethodNotAllowed: 405,
  NotAcceptable: 406,
  ProxyAuthenticationRequired: 407,
  RequestTimeout: 408,
  Conflict: 409,
  Gone: 410,
  LengthRequired: 411,
  PreconditionFailed: 412,
  PayloadTooLarge: 413,
  UriTooLong: 414,
  UnsupportedMediaType: 415,
  RangeNotSatisfiable: 416,
  ExpectationFailed: 417,
  ImATeapot: 418,
  MisdirectedRequest: 421,
  UnprocessableEntity: 422,
  Locked: 423,
  FailedDependency: 424,
  TooEarly: 425,
  UpgradeRequired: 426,
  PreconditionRequired: 428,
  TooManyRequests: 429,
  RequestHeaderFieldsTooLarge: 431,
  UnavailableForLegalReasons: 451,
  InternalServerError: 500,
  NotImplemented: 501,
  BadGateway: 502,
  ServiceUnavailable: 503,
  GatewayTimeout: 504,
  HttpVersionNotSupported: 505,
  VariantAlsoNegotiates: 506,
  InsufficientStorage: 507,
  LoopDetected: 508,
  NotExtended: 510,
  NetworkAuthenticationRequired: 511,
};
Object.entries(Ce).forEach(([t, e]) => {
  Ce[e] = t;
});
function At(t) {
  const e = new v(t),
    n = nt(v.prototype.request, e);
  return (
    c.extend(n, v.prototype, e, { allOwnKeys: !0 }),
    c.extend(n, e, null, { allOwnKeys: !0 }),
    (n.create = function (s) {
      return At(H(t, s));
    }),
    n
  );
}
const w = At(Q);
w.Axios = v;
w.CanceledError = J;
w.CancelToken = or;
w.isCancel = yt;
w.VERSION = Ct;
w.toFormData = le;
w.AxiosError = g;
w.Cancel = w.CanceledError;
w.all = function (e) {
  return Promise.all(e);
};
w.spread = ir;
w.isAxiosError = ar;
w.mergeConfig = H;
w.AxiosHeaders = A;
w.formToJSON = (t) => gt(c.isHTMLForm(t) ? new FormData(t) : t);
w.getAdapter = Et.getAdapter;
w.HttpStatusCode = Ce;
w.default = w;
const {
  Axios: gr,
  AxiosError: yr,
  CanceledError: wr,
  isCancel: br,
  CancelToken: Rr,
  VERSION: Sr,
  all: Er,
  Cancel: Cr,
  isAxiosError: Tr,
  spread: Ar,
  toFormData: Or,
  AxiosHeaders: _r,
  HttpStatusCode: Lr,
  formToJSON: xr,
  getAdapter: Nr,
  mergeConfig: Pr,
} = w;
class cr {
  axios;
  config;
  requestHooks = [];
  constructor(e) {
    ((this.config = e), this.init());
  }
  addRequestHook(e) {
    return (
      this.requestHooks.push(e),
      () => {
        const n = this.requestHooks.indexOf(e);
        n > -1 && this.requestHooks.splice(n, 1);
      }
    );
  }
  triggerRequestStart(e) {
    this.requestHooks.forEach((n) => {
      try {
        n.onRequestStart?.(e);
      } catch (r) {
        console.error("Request hook onRequestStart error:", r);
      }
    });
  }
  triggerRequestEnd(e) {
    this.requestHooks.forEach((n) => {
      try {
        n.onRequestEnd?.(e);
      } catch (r) {
        console.error("Request hook onRequestEnd error:", r);
      }
    });
  }
  createLoggerHook() {
    return {
      onRequestStart: (e) => {
        console.log(`[HTTP] 请求开始: ${e.method} ${e.url}`);
      },
      onRequestEnd: (e) => {
        let n = {};
        (e.success
          ? (console.log(`[HTTP] 请求成功: ${e.method} ${e.url} - 耗时: ${e.duration}ms - 状态码: ${e.statusCode}`),
            (n = { Para1: !0, Para2: e.statusCode, Para3: e.url, Para7: e.duration }))
          : (console.error(
              `[HTTP] 请求失败: ${e.method} ${e.url} - 耗时: ${e.duration}ms - 错误: ${e.error?.message} 状态码: ${e.statusCode}`,
            ),
            (n = { Para1: !1, Para2: e.statusCode, Para3: e.url, Para4: e.error?.message || "", Para7: e.duration })),
          ((e.success && e.duration && e.duration > 1500) || e.statusCode != 200) &&
            _t.getInstance().report({ table: xt.UIFlow, eventId: Lt.LauncherFinishHttp, info: n }));
      },
    };
  }
  init() {
    ((this.axios = w.create({ timeout: this.config.timeout || 1e4, baseURL: this.config.baseURL })),
      this.axios.interceptors.request.use(
        async (e) => {
          const n = {
            url: e.url || "",
            method: e.method?.toUpperCase() || "UNKNOWN",
            startTime: Date.now(),
            success: !1,
          };
          if (
            (console.debug(
              `request url: ${e.url}, headers: ${JSON.stringify(e.headers)}, body: ${JSON.stringify(e.data)}`,
            ),
            (e.__requestStats = n),
            this.triggerRequestStart(n),
            Nt().IS_DEV && Te())
          ) {
            const s = (await I()).getServiceEndpoints().launcherHost;
            e.url?.startsWith(s)
              ? ((e.baseURL = ""), (e.url = e.url.replace(s, "/api/")), (n.url = e.url))
              : e.url?.startsWith("https://ql.livelink.qq.com") &&
                ((e.baseURL = ""),
                (e.url = e.url.replace("https://ql.livelink.qq.com", "/livelink/")),
                (n.url = e.url));
          }
          return e;
        },
        (e) => (console.error("Request Error: ", e), Promise.reject(e)),
      ),
      this.axios.interceptors.response.use(
        (e) => {
          const n = e.config.__requestStats;
          return (
            n &&
              ((n.endTime = Date.now()),
              (n.duration = n.endTime - n.startTime),
              (n.success = !0),
              (n.statusCode = e.status),
              this.triggerRequestEnd(n)),
            e
          );
        },
        (e) => {
          const n = e.config?.__requestStats;
          return (
            n &&
              ((n.endTime = Date.now()),
              (n.duration = n.endTime - n.startTime),
              (n.success = !1),
              (n.statusCode = e.response?.status || e.code),
              (n.error = e),
              this.triggerRequestEnd(n)),
            Promise.reject(this.handleError(e))
          );
        },
      ),
      this.addRequestHook(this.createLoggerHook()));
  }
  handleError(e) {
    if (
      (console.error(
        `http error: ${e.response?.config?.url} ${e.response?.status} ${e.response?.data} ${e.code} ${e.message}`,
      ),
      w.isAxiosError(e))
    )
      if (e.response) {
        const n = e.response.status,
          r = e.response.data;
        if (n === 401) return new V();
        let s = "";
        try {
          s = JSON.stringify(r);
        } catch {
          s = String(r);
        }
        return new he(`HTTP ${n}: ${s}`);
      } else
        return e.code === "ECONNABORTED"
          ? new he(`Request timeout: ${e.message}`)
          : new he(`Network error: ${e.message}`);
    return e;
  }
  async retryRequest(e, n, r, s) {
    let i;
    const o = s?.maxRetries ?? this.config.maxRetries ?? 3,
      a = s?.skipAuthRefresh ?? !1,
      f = this.config.retryDelay || 1e3;
    for (let u = 0; u <= o; u++)
      try {
        r = r || this.config.headerBuilder;
        let l = r ? await r.build() : {};
        s?.extraHeader && (l = { ...l, ...s.extraHeader });
        const h = await e(l);
        return n ? await n(h.data) : h.data;
      } catch (l) {
        i = l;
        const h = l.constructor.name;
        if (l instanceof we && !l.needRetry)
          throw (console.log(`[HTTP] 业务错误不重试: ${h}, message: ${l.message}`), l);
        if (i instanceof V && a)
          throw (console.log(`[HTTP] AuthError 跳过重试 (skipAuthRefresh=true): ${l.message}`), i);
        if (u === o) throw (console.error(`[HTTP] 达到最大重试次数 (${o}), 抛出错误: ${h}`), i);
        const y = f * Math.pow(2, u);
        (console.log(`[HTTP] 请求失败 (${h}), 第 ${u + 1}/${o + 1} 次尝试, ${y}ms 后重试`),
          await Promise.all([
            this.delay(y),
            (async () =>
              i instanceof V
                ? (console.log("[HTTP] AuthError, 尝试刷新认证..."), await r?.refresh())
                : Promise.resolve())(),
          ]));
      }
    throw i;
  }
  delay(e) {
    return new Promise((n) => setTimeout(n, e));
  }
  async post(e, n, r, s, i) {
    const o = typeof i == "number" ? { maxRetries: i } : i,
      a = async (f) => {
        let u = this.config.baseURL;
        return (
          this.config.baseURL.length > 0 && !this.config.baseURL.endsWith("/") && (u += "/"),
          e.startsWith("/") && (e = e.slice(1)),
          (u += e),
          this.axios.post(u, n, {
            headers: { "Content-Type": "application/json", ...f },
            ...(o?.timeout !== void 0 ? { timeout: o.timeout } : {}),
          })
        );
      };
    return this.retryRequest(a, r, s, o);
  }
  async postWithFullResponse(e, n, r, s, i) {
    let o = "",
      a = {};
    const f = e.startsWith("/") ? e.slice(1) : e,
      u = async (h) => {
        let y = this.config.baseURL;
        (this.config.baseURL.length > 0 && !this.config.baseURL.endsWith("/") && (y += "/"), (y += f));
        const b = await this.axios.post(y, n, {
          headers: { "Content-Type": "application/json", ...h },
          transformResponse: [
            (d) => {
              o = d;
              try {
                return JSON.parse(d);
              } catch {
                return d;
              }
            },
          ],
        });
        return ((a = b.headers), b);
      };
    return { data: await this.retryRequest(u, r, s, i), rawBody: o, headers: a };
  }
  async get(e, n, r, s) {
    const i = typeof s == "number" ? { maxRetries: s } : s,
      o = async (a) => {
        let f = this.config.baseURL;
        return (
          this.config.baseURL.length > 0 && !this.config.baseURL.endsWith("/") && (f += "/"),
          e.startsWith("/") && (e = e.slice(1)),
          (f += e),
          this.axios.get(f, { headers: a })
        );
      };
    return this.retryRequest(o, n, r, i);
  }
  async delete(e, n, r, s) {
    const i = typeof s == "number" ? { maxRetries: s } : s,
      o = async (a) => {
        let f = this.config.baseURL;
        return (
          this.config.baseURL.length > 0 && !this.config.baseURL.endsWith("/") && (f += "/"),
          e.startsWith("/") && (e = e.slice(1)),
          (f += e),
          this.axios.delete(f, { headers: a })
        );
      };
    return this.retryRequest(o, n, r, i);
  }
}
class Ye {
  needAuth = !0;
  constructor(e = !0) {
    this.needAuth = e;
  }
  async build() {
    const n = (await I()).getLauncherConfig();
    let r = await Pt();
    r === void 0 && (console.error("[LauncherHeaderBuilder] getMachineCode failed"), (r = ""));
    const s = {
      "L-Game-Id": n.gameId.toString(),
      "L-Dolphin-Channel-Id": n.channelId.toString(),
      "L-Launcher-Version": n.version,
      "L-Client-Type": "1",
      "L-Os": "windows",
      "L-Device-Id": r,
    };
    if (this.needAuth) {
      const o = await (await Be()).getUserLoginState();
      if (!o.isLogin || !o.loginInfo) throw new V();
      const a = o.loginInfo;
      if (((s["L-Gopenid"] = a.openid), !qe(a.channel))) throw new V();
      ((s["L-Login-Channel-Id"] = qe(a.channel).toString()),
        (s["L-Encrypted-Token"] = a.encryptedToken),
        (s["L-Account-Type"] = a.accountType.toString()),
        (s["L-Account-Jwt"] = a.launcherJWT));
      const f = await lr();
      ((s["L-Device-Id-Enc"] = f.machineID),
        (s["L-Device-Id-Random"] = f.random),
        (s["L-Timestamp-Enc"] = f.timestamp),
        (s["L-Itop-Game-Id"] = n.itopGameId?.toString() || ""),
        (s["L-Itop-Channel-Id"] = a.itopChannel?.toString() || ""));
    }
    return s;
  }
  async refresh() {
    if (this.needAuth) {
      const e = await Be();
      if ((await e.getUserLoginState()).loginInfo?.launcherJWT !== "") return;
      await e.refreshToken();
    }
  }
}
async function lr() {
  if (Te()) {
    const { utils: t } = window;
    return t.systemInfo.getMachineInfo();
  } else {
    const { getMachineInfo: t } = await tt(
      async () => {
        const { getMachineInfo: e } = await import("./index-8UkLaQH4.js").then((n) => n.i);
        return { getMachineInfo: e };
      },
      __vite__mapDeps([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15]),
      import.meta.url,
    );
    return (await t()) || { machineID: "", random: "", timestamp: "" };
  }
}
async function ye(t) {
  if (!(await I()).isCollection()) return {};
  if ((t || (t = (await et()).identify), !t)) return {};
  const r = (await I()).getGameConfig(t);
  return { "L-Game-GCloudId": t.gameId.toString(), "L-Game-Dolphin-Channel-Id": r.specialLauncherChannelId.toString() };
}
var ur = ((t) => (
  (t.GrayFeatureItem_None = "none"),
  (t.GameDownload = "GameDownload"),
  (t.PreDownload = "PreDownload"),
  (t.ICreate = "ICreate"),
  (t.AIAgent = "AIAgent"),
  (t.Competition = "Competition"),
  (t.Channel = "Channel"),
  (t.StartGame = "StartGame"),
  (t.GameHelper = "GameHelper"),
  (t.Loader = "Loader"),
  t
))(ur || {});
const fr = ["ICreate", "AIAgent", "Competition", "Channel"];
var dr = ((t) => (
  (t[(t.GrayFeatureTypeNone = 0)] = "GrayFeatureTypeNone"),
  (t[(t.GrayFeatureTypeWhitelist = 1)] = "GrayFeatureTypeWhitelist"),
  (t[(t.GrayFeatureTypePercentage = 2)] = "GrayFeatureTypePercentage"),
  (t[(t.GrayFeatureTypeWhitelistPercentage = 3)] = "GrayFeatureTypeWhitelistPercentage"),
  (t[(t.GrayFeatureTypeBlacklist = 4)] = "GrayFeatureTypeBlacklist"),
  t
))(dr || {});
class B {
  static instance = null;
  http;
  headerBuilderNoAuth;
  initPromise = null;
  allConfCache = void 0;
  allConfCacheTime = 0;
  CACHE_DURATION_MS = 15 * 1e3;
  constructor() {}
  static async getInstance() {
    return (
      B.instance || ((B.instance = new B()), (B.instance.initPromise = B.instance.initialize())),
      await B.instance.initPromise,
      B.instance
    );
  }
  async initialize() {
    const e = await I();
    ((this.http = new cr({ baseURL: e.getServiceEndpoint("baseSrv"), headerBuilder: new Ye() })),
      (this.headerBuilderNoAuth = new Ye(!1)));
  }
  async getUserGrayFeature(e, n) {
    let r;
    n && fr.includes(n)
      ? (r = await this.http.postWithFullResponse("/v2/get_user_gray_feature", void 0, this.launcherResponseHandler))
      : (r = await this.http.postWithFullResponse(
          "/v2/get_user_gray_feature",
          {},
          this.launcherResponseHandler,
          void 0,
          { extraHeader: await ye(e) },
        ));
    const s = JSON.stringify(r.data),
      i = r.headers["x-gray-sign"] || "";
    let o;
    if (Te()) {
      const { utils: a } = window;
      o = await a.systemInfo.verifySign(s, i);
    } else {
      const { verifySign: a } = await tt(
        async () => {
          const { verifySign: f } = await import("./index-8UkLaQH4.js").then((u) => u.v);
          return { verifySign: f };
        },
        __vite__mapDeps([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15]),
        import.meta.url,
      );
      o = await a(s, i);
    }
    if (!o.success && r.data) for (const a of Object.keys(r.data)) r.data[a].enable = 0;
    return r.data;
  }
  async getUserGrayFeatureConf(e) {
    try {
      const n = await I();
      let r;
      n.isCollection() &&
        (e || (e = (await et()).identify),
        e &&
          n.getGameConfig(e).specialLauncherChannelId !== n.getLauncherConfig()?.channelId &&
          (r = await this.http.post(
            "/get_user_gray_feature_conf",
            {},
            this.launcherResponseHandler,
            this.headerBuilderNoAuth,
          )));
      const s = await this.post("/get_user_gray_feature_conf", {}, this.headerBuilderNoAuth, void 0, e);
      if (!r) r = s;
      else {
        const i = s;
        (r.forEach((o) => {
          s?.find((f) => f.item === o.item) || i.push(o);
        }),
          (r = i));
      }
      return (console.info(`[BaseSrv] getUserGrayFeatureConf response: ${JSON.stringify(r)}`), r);
    } catch (n) {
      console.error(`[BaseSrv] getUserGrayFeatureConf failed. error: ${JSON.stringify(n)}`);
      return;
    }
  }
  async getAllConf(e, n, r, s) {
    const o = Date.now() - this.allConfCacheTime;
    if (this.allConfCache && o < this.CACHE_DURATION_MS)
      return (
        console.info(`[BaseSrv] getAllConf cache hit, cache age: ${o}ms, remaining: ${this.CACHE_DURATION_MS - o}ms`),
        this.allConfCache
      );
    console.info("[BaseSrv] getAllConf cache miss or expired, requesting...");
    try {
      const a = { Env: n, LocalVersion: r, DMPEnv: e };
      console.info(`[BaseSrv] getAllConf request: ${JSON.stringify(a)}`);
      const f = await this.post("/get_all_conf", a, this.headerBuilderNoAuth, 0, s);
      return (
        console.info(`[BaseSrv] getAllConf response: ${JSON.stringify(f)}`),
        (this.allConfCache = f),
        (this.allConfCacheTime = Date.now()),
        console.info("[BaseSrv] getAllConf cache updated"),
        f
      );
    } catch (a) {
      console.error(`[BaseSrv] getAllConf failed. error: ${a}`);
      return;
    }
  }
  async getDMPVersion(e, n, r, s) {
    try {
      const i = { Env: n, LocalVersion: r, DMPEnv: e };
      console.info(`[BaseSrv] getDMPVersion request: ${JSON.stringify(i)}`);
      const o = await this.post("/get_dmp_version", i, this.headerBuilderNoAuth, 0, s);
      return (console.info(`[BaseSrv] getDMPVersion response: ${JSON.stringify(o)}`), o?.Version);
    } catch (i) {
      console.error(`[BaseSrv] getDMPVersion failed. error: ${i}`);
      return;
    }
  }
  async getCloudConfig(e, n, r, s) {
    try {
      const i = await this.getAllConf(e, n, r, s);
      if (!i) {
        console.error("[BaseSrv] getCloudConfig: getAllConf returned undefined");
        return;
      }
      return this.parseCloudConfig(i);
    } catch (i) {
      console.error("[BaseSrv] getCloudConfig failed:", i);
      return;
    }
  }
  parseCloudConfig(e) {
    const n = e.LauncherConf?.CustomConf,
      r = n?.OneUpEnable;
    let s = !0;
    r != null && (typeof r == "boolean" ? (s = r) : typeof r == "string" && (s = r === "true"));
    const i = n?.NotUseHttpdns;
    let o;
    i != null && (typeof i == "boolean" ? (o = i) : typeof i == "string" && (o = i === "true"));
    const a = n?.HttpDnsIp;
    let f;
    if (a != null) {
      if (Array.isArray(a)) f = a;
      else if (typeof a == "string")
        try {
          const h = JSON.parse(a);
          Array.isArray(h) ? (f = h) : console.warn("[BaseSrv] HttpdnsIp parsed result is not an array:", h);
        } catch (h) {
          console.error("[BaseSrv] Failed to parse HttpdnsIp:", h);
        }
    }
    const u = n?.DnsModeType;
    let l;
    return (
      u != null && (typeof u == "number" ? (l = u) : typeof u == "string" && (l = Number(u))),
      { oneUpEnable: s, notUseHttpdns: o, httpdnsIp: f, dnsModeType: l }
    );
  }
  async getAllConfFrontend(e) {
    return { ...(await this.post("/get_all_conf", {}, this.headerBuilderNoAuth, 0, e)) };
  }
  async getAds(e) {
    return (console.info("[BaseSrv] request get ads conf"), { ...(await this.get("/get_ads?order=1", 0, e)) });
  }
  async getFaceImage(e) {
    try {
      const r = await this.get("/get_face_image", 1, e);
      return (console.info(`[BaseSrv] getFaceImage, responseData: ${JSON.stringify(r)}`), { ...r });
    } catch (n) {
      return (console.error(`[BaseSrv] request launcher face image conf failed. error: ${n}`), null);
    }
  }
  async setFaceImageProgress(e) {
    if (!e || e <= 0)
      return (
        console.error(`[BaseSrv] setFaceImageProgress invalid imageId: ${e}`),
        { ret: -1, msg: "参数错误: imageId无效", data: void 0 }
      );
    try {
      const r = await this.post("/set_face_image_progress", { imageId: e });
      return (
        console.info(`[BaseSrv] request set face image progress, imageId: ${e}, responseData: ${JSON.stringify(r)}`),
        r
      );
    } catch (n) {
      return (
        console.error(`[BaseSrv] request launcher set face image progress failed. error: ${n}`),
        { ret: -1, msg: `请求失败: ${n instanceof Error ? n.message : "未知错误"}`, data: void 0 }
      );
    }
  }
  async getBulletin(e) {
    return (console.info("[BaseSrv] request get bulletin conf"), { ...(await this.get("get_bulletin", 0, e)) });
  }
  async getHotActivity(e) {
    return (console.info("[BaseSrv] request get hot activity conf"), { ...(await this.get("get_hot_activity", 0, e)) });
  }
  async getReflinks(e) {
    return (console.info("[BaseSrv] request get reflinks conf"), [...(await this.get("get_reflinks", 0, e))]);
  }
  async getCosCredential(e, n = !1, r = 1) {
    try {
      const i = (await I()).getLauncherConfig(),
        o = !n,
        a = { game_id: i.gameId, type: e, version: r };
      let f = "/get_cos_credential";
      return (
        o && (f = "/get_cos_credential_no_login"),
        await this.http.post(f, a, this.launcherResponseHandler, o ? this.headerBuilderNoAuth : void 0)
      );
    } catch (s) {
      return (console.error(`[BaseSrv] request get_cos_credential_no_login failed. error: ${s}`), null);
    }
  }
  async getSystemTips() {
    console.info("[BaseSrv] request get systemTips");
    try {
      return await this.get("/get_system_tips", 0);
    } catch (e) {
      return (console.error(`[baseSrv] request launcher systemTips failed. error: ${e}`), null);
    }
  }
  async getBatchSystemTips(e = []) {
    console.info(`[BaseSrv] request batch get systemTips, gameChannelIds: ${JSON.stringify(e)}`);
    try {
      const n = "/batch_get_system_tips",
        r = { gameChannelIds: e };
      return await this.post(n, r, void 0, 0);
    } catch (n) {
      return (console.error(`[baseSrv] request launcher batch get systemTips failed. error: ${n}`), null);
    }
  }
  async getLauncherUpdateLog() {
    console.info("[BaseSrv] request get launcher update log");
    try {
      const n = await this.post("/get_launcher_update_log", {});
      return (console.info(`[BaseSrv] getLauncherUpdateLog response: ${JSON.stringify(n)}`), n || null);
    } catch (e) {
      return (console.error(`[BaseSrv] getLauncherUpdateLog failed. error: ${e}`), null);
    }
  }
  async getServerTimestamp() {
    return await this.http.post("/get_server_timestamp", {}, async (e) => {
      const n = e;
      return !n || n.ret === void 0
        ? (console.warn("getServerTimestamp response body empty"), { UnixMilliTimestamp: 0, ClientRefreshDuration: 0 })
        : n.ret === Fe.Ok
          ? (console.log("getServerTimestamp api", n),
            { UnixMilliTimestamp: +n.UnixMilliTimestamp, ClientRefreshDuration: n.ClientRefreshDuration })
          : (console.warn("getServerTimestamp response error", n), { UnixMilliTimestamp: 0, ClientRefreshDuration: 0 });
    });
  }
  async get(e, n, r) {
    return this.http.get(e, this.launcherResponseHandler, void 0, { maxRetries: n, extraHeader: await ye(r) });
  }
  async post(e, n, r, s, i) {
    return this.http.post(e, n, this.launcherResponseHandler, r, { maxRetries: s, extraHeader: await ye(i) });
  }
  async launcherResponseHandler(e) {
    if (!e || e.ret === void 0) throw new we(`launcher response error: ${JSON.stringify(e)}`, void 0, !0);
    if (e.ret === Fe.Ok) return e.data;
    throw (
      Dt(e.ret),
      new we(`Launcher response error: ret=${e.ret}, msg=${e.msg || "unknown"}`, e.msg || "服务异常，请稍后再试。", !0)
    );
  }
}
export { B, ur as G, cr as H, Ye as L, dr as a, w as b, lr as c, ye as g };
