import { L as Pe, aj as be, aY as $n, ae as Fn, C as Me, az as ot } from "./tailwind-DQtP6n5j.js";
import {
  protocol as Cn,
  session as kn,
  app as de,
  ipcMain as G,
  shell as Pn,
  BrowserWindow as Dn,
  dialog as In,
  clipboard as at,
} from "./electron-BApK-5tJ.js";
import I from "./path-BkOl0AGO.js";
import T from "./fs-CoXPT_3z.js";
const _n = require,
  J = _n("url");
J.Url;
J.parse;
J.resolve;
J.resolveObject;
const Ao = J.format;
J.URL;
J.URLSearchParams;
J.domainToASCII;
J.domainToUnicode;
const jo = J.pathToFileURL,
  Ln = J.fileURLToPath;
J.urlToHttpOptions;
J.default;
const On = require,
  F = On("os");
F.arch;
F.availableParallelism;
F.cpus;
const Mo = F.endianness,
  qo = F.freemem;
F.getPriority;
F.homedir;
F.hostname;
F.loadavg;
F.networkInterfaces;
F.platform;
const Wo = F.release;
F.setPriority;
const Bo = F.tmpdir;
F.totalmem;
F.type;
F.userInfo;
F.uptime;
F.version;
F.machine;
F.constants;
F.EOL;
F.devNull;
const Tn = F.default || F;
function Uo() {
  (Cn.registerSchemesAsPrivileged([
    {
      scheme: Pe,
      privileges: {
        standard: !0,
        secure: !0,
        supportFetchAPI: !0,
        corsEnabled: !0,
        stream: !0,
        allowServiceWorkers: !0,
      },
    },
  ]),
    console.log(`[AppProtocol] Scheme "${Pe}" registered`));
}
async function Go() {
  (kn.defaultSession.protocol.registerFileProtocol(Pe, (e, t) => {
    const n = new URL(e.url);
    let r = decodeURIComponent(n.pathname);
    (process.platform === "win32" && /^\/[a-zA-Z]:/.test(r) && (r = r.slice(1)), t(r));
  }),
    console.log("[AppProtocol] Handler registered"));
}
function Nn(e, t, n) {
  let r = e.replace(/\\/g, "/");
  r.startsWith("/") || (r = "/" + r);
  let i = `${Pe}://localhost${r}`;
  if (t && Object.keys(t).length > 0) {
    const o = Object.entries(t)
      .map(([a, s]) => `${encodeURIComponent(a)}=${encodeURIComponent(s)}`)
      .join("&");
    i += `?${o}`;
  }
  return (n && (i += `#${n}`), i);
}
const De = () => ("__dirname" in global ? global.__dirname : I.dirname(Ln(import.meta.url)));
function se() {
  if (de.isPackaged) return I.dirname(de.getAppPath());
  {
    const e = De();
    return I.resolve(e, "../../../");
  }
}
function _t() {
  return I.resolve(se(), "../..");
}
function Oe() {
  const e = se();
  return de.isPackaged ? I.join(e, "app.asar.unpacked/game") : I.join(e, "../script/game");
}
function xn(e) {
  const t = Oe();
  return I.join(t, "native", e);
}
function Rn(e) {
  const t = Oe();
  return I.join(t, e);
}
function An(e) {
  return e ? I.join(De(), "./preload", `${e}.mjs`) : I.join(De(), "./preload", "preload.mjs");
}
function jn() {
  return de.isPackaged ? I.join(se(), "app.asar.unpacked/dist/main/renderer") : I.join(De(), "./renderer");
}
function Lt() {
  const e = Oe();
  return I.join(e, "image", "game.ico");
}
function Mn() {
  return Tn.homedir();
}
function qn() {
  return I.join(se(), "micro-app");
}
const qe = {
  getAppRoot: se,
  getDllRoot: Oe,
  getNativeModulePath: xn,
  getDllPath: Rn,
  getPreloadPath: An,
  getRendererDist: jn,
  getGameIconPath: Lt,
  getLauncherInstallPath: _t,
  getUserHomePath: Mn,
  getMicroAppRoot: qn,
};
G.handle("paths:get-launcher-install-path", async () => _t());
G.handle("paths:get-app-root", async () => se());
G.handle("paths:get-app-path", async (e, t) => de.getPath(t));
G.handle("paths:get-game-icon-path", async () => Nn(Lt()));
const Wn = require,
  Q = Wn("child_process");
Q._forkChild;
Q.ChildProcess;
const Bn = Q.exec,
  bo = Q.execFile;
Q.execFileSync;
const Jo = Q.execSync;
Q.fork;
const zo = Q.spawn;
Q.spawnSync;
Q.default;
const Un = require,
  d = Un("util");
d._errnoException;
d._exceptionWithHostPort;
d._extend;
d.callbackify;
d.debug;
d.debuglog;
const Qo = d.deprecate;
d.format;
d.styleText;
d.formatWithOptions;
d.getSystemErrorMap;
d.getSystemErrorName;
d.inherits;
d.inspect;
d.isArray;
d.isBoolean;
d.isBuffer;
const Yo = d.isDeepStrictEqual;
d.isNull;
d.isNullOrUndefined;
d.isNumber;
d.isString;
d.isSymbol;
d.isUndefined;
d.isRegExp;
d.isObject;
d.isDate;
d.isError;
d.isFunction;
d.isPrimitive;
d.log;
const Gn = d.promisify;
d.stripVTControlCharacters;
d.toUSVString;
d.transferableAbortSignal;
d.transferableAbortController;
d.aborted;
const Ho = d.types;
d.parseEnv;
d.parseArgs;
d.TextDecoder;
d.TextEncoder;
d.MIMEType;
d.MIMEParams;
d.default;
var ee = {},
  W = {};
W.fromCallback = function (e) {
  return Object.defineProperty(
    function (...t) {
      if (typeof t[t.length - 1] == "function") e.apply(this, t);
      else
        return new Promise((n, r) => {
          (t.push((i, o) => (i != null ? r(i) : n(o))), e.apply(this, t));
        });
    },
    "name",
    { value: e.name },
  );
};
W.fromPromise = function (e) {
  return Object.defineProperty(
    function (...t) {
      const n = t[t.length - 1];
      if (typeof n != "function") return e.apply(this, t);
      (t.pop(), e.apply(this, t).then((r) => n(null, r), n));
    },
    "name",
    { value: e.name },
  );
};
var bn = {},
  H = require("constants"),
  Jn = process.cwd,
  Fe = null,
  zn = bn.GRACEFUL_FS_PLATFORM || process.platform;
process.cwd = function () {
  return (Fe || (Fe = Jn.call(process)), Fe);
};
try {
  process.cwd();
} catch {}
if (typeof process.chdir == "function") {
  var ct = process.chdir;
  ((process.chdir = function (e) {
    ((Fe = null), ct.call(process, e));
  }),
    Object.setPrototypeOf && Object.setPrototypeOf(process.chdir, ct));
}
var Qn = Yn;
function Yn(e) {
  (H.hasOwnProperty("O_SYMLINK") && process.version.match(/^v0\.6\.[0-2]|^v0\.5\./) && t(e),
    e.lutimes || n(e),
    (e.chown = o(e.chown)),
    (e.fchown = o(e.fchown)),
    (e.lchown = o(e.lchown)),
    (e.chmod = r(e.chmod)),
    (e.fchmod = r(e.fchmod)),
    (e.lchmod = r(e.lchmod)),
    (e.chownSync = a(e.chownSync)),
    (e.fchownSync = a(e.fchownSync)),
    (e.lchownSync = a(e.lchownSync)),
    (e.chmodSync = i(e.chmodSync)),
    (e.fchmodSync = i(e.fchmodSync)),
    (e.lchmodSync = i(e.lchmodSync)),
    (e.stat = s(e.stat)),
    (e.fstat = s(e.fstat)),
    (e.lstat = s(e.lstat)),
    (e.statSync = u(e.statSync)),
    (e.fstatSync = u(e.fstatSync)),
    (e.lstatSync = u(e.lstatSync)),
    e.chmod &&
      !e.lchmod &&
      ((e.lchmod = function (c, l, m) {
        m && process.nextTick(m);
      }),
      (e.lchmodSync = function () {})),
    e.chown &&
      !e.lchown &&
      ((e.lchown = function (c, l, m, f) {
        f && process.nextTick(f);
      }),
      (e.lchownSync = function () {})),
    zn === "win32" &&
      (e.rename =
        typeof e.rename != "function"
          ? e.rename
          : (function (c) {
              function l(m, f, y) {
                var $ = Date.now(),
                  v = 0;
                c(m, f, function k(U) {
                  if (U && (U.code === "EACCES" || U.code === "EPERM" || U.code === "EBUSY") && Date.now() - $ < 6e4) {
                    (setTimeout(function () {
                      e.stat(f, function (M, le) {
                        M && M.code === "ENOENT" ? c(m, f, k) : y(U);
                      });
                    }, v),
                      v < 100 && (v += 10));
                    return;
                  }
                  y && y(U);
                });
              }
              return (Object.setPrototypeOf && Object.setPrototypeOf(l, c), l);
            })(e.rename)),
    (e.read =
      typeof e.read != "function"
        ? e.read
        : (function (c) {
            function l(m, f, y, $, v, k) {
              var U;
              if (k && typeof k == "function") {
                var M = 0;
                U = function (le, rt, it) {
                  if (le && le.code === "EAGAIN" && M < 10) return (M++, c.call(e, m, f, y, $, v, U));
                  k.apply(this, arguments);
                };
              }
              return c.call(e, m, f, y, $, v, U);
            }
            return (Object.setPrototypeOf && Object.setPrototypeOf(l, c), l);
          })(e.read)),
    (e.readSync =
      typeof e.readSync != "function"
        ? e.readSync
        : (function (c) {
            return function (l, m, f, y, $) {
              for (var v = 0; ;)
                try {
                  return c.call(e, l, m, f, y, $);
                } catch (k) {
                  if (k.code === "EAGAIN" && v < 10) {
                    v++;
                    continue;
                  }
                  throw k;
                }
            };
          })(e.readSync)));
  function t(c) {
    ((c.lchmod = function (l, m, f) {
      c.open(l, H.O_WRONLY | H.O_SYMLINK, m, function (y, $) {
        if (y) {
          f && f(y);
          return;
        }
        c.fchmod($, m, function (v) {
          c.close($, function (k) {
            f && f(v || k);
          });
        });
      });
    }),
      (c.lchmodSync = function (l, m) {
        var f = c.openSync(l, H.O_WRONLY | H.O_SYMLINK, m),
          y = !0,
          $;
        try {
          (($ = c.fchmodSync(f, m)), (y = !1));
        } finally {
          if (y)
            try {
              c.closeSync(f);
            } catch {}
          else c.closeSync(f);
        }
        return $;
      }));
  }
  function n(c) {
    H.hasOwnProperty("O_SYMLINK") && c.futimes
      ? ((c.lutimes = function (l, m, f, y) {
          c.open(l, H.O_SYMLINK, function ($, v) {
            if ($) {
              y && y($);
              return;
            }
            c.futimes(v, m, f, function (k) {
              c.close(v, function (U) {
                y && y(k || U);
              });
            });
          });
        }),
        (c.lutimesSync = function (l, m, f) {
          var y = c.openSync(l, H.O_SYMLINK),
            $,
            v = !0;
          try {
            (($ = c.futimesSync(y, m, f)), (v = !1));
          } finally {
            if (v)
              try {
                c.closeSync(y);
              } catch {}
            else c.closeSync(y);
          }
          return $;
        }))
      : c.futimes &&
        ((c.lutimes = function (l, m, f, y) {
          y && process.nextTick(y);
        }),
        (c.lutimesSync = function () {}));
  }
  function r(c) {
    return (
      c &&
      function (l, m, f) {
        return c.call(e, l, m, function (y) {
          (h(y) && (y = null), f && f.apply(this, arguments));
        });
      }
    );
  }
  function i(c) {
    return (
      c &&
      function (l, m) {
        try {
          return c.call(e, l, m);
        } catch (f) {
          if (!h(f)) throw f;
        }
      }
    );
  }
  function o(c) {
    return (
      c &&
      function (l, m, f, y) {
        return c.call(e, l, m, f, function ($) {
          (h($) && ($ = null), y && y.apply(this, arguments));
        });
      }
    );
  }
  function a(c) {
    return (
      c &&
      function (l, m, f) {
        try {
          return c.call(e, l, m, f);
        } catch (y) {
          if (!h(y)) throw y;
        }
      }
    );
  }
  function s(c) {
    return (
      c &&
      function (l, m, f) {
        typeof m == "function" && ((f = m), (m = null));
        function y($, v) {
          (v && (v.uid < 0 && (v.uid += 4294967296), v.gid < 0 && (v.gid += 4294967296)),
            f && f.apply(this, arguments));
        }
        return m ? c.call(e, l, m, y) : c.call(e, l, y);
      }
    );
  }
  function u(c) {
    return (
      c &&
      function (l, m) {
        var f = m ? c.call(e, l, m) : c.call(e, l);
        return (f && (f.uid < 0 && (f.uid += 4294967296), f.gid < 0 && (f.gid += 4294967296)), f);
      }
    );
  }
  function h(c) {
    if (!c || c.code === "ENOSYS") return !0;
    var l = !process.getuid || process.getuid() !== 0;
    return !!(l && (c.code === "EINVAL" || c.code === "EPERM"));
  }
}
var st = require("stream").Stream,
  Hn = Vn;
function Vn(e) {
  return { ReadStream: t, WriteStream: n };
  function t(r, i) {
    if (!(this instanceof t)) return new t(r, i);
    st.call(this);
    var o = this;
    ((this.path = r),
      (this.fd = null),
      (this.readable = !0),
      (this.paused = !1),
      (this.flags = "r"),
      (this.mode = 438),
      (this.bufferSize = 64 * 1024),
      (i = i || {}));
    for (var a = Object.keys(i), s = 0, u = a.length; s < u; s++) {
      var h = a[s];
      this[h] = i[h];
    }
    if ((this.encoding && this.setEncoding(this.encoding), this.start !== void 0)) {
      if (typeof this.start != "number") throw TypeError("start must be a Number");
      if (this.end === void 0) this.end = 1 / 0;
      else if (typeof this.end != "number") throw TypeError("end must be a Number");
      if (this.start > this.end) throw new Error("start must be <= end");
      this.pos = this.start;
    }
    if (this.fd !== null) {
      process.nextTick(function () {
        o._read();
      });
      return;
    }
    e.open(this.path, this.flags, this.mode, function (c, l) {
      if (c) {
        (o.emit("error", c), (o.readable = !1));
        return;
      }
      ((o.fd = l), o.emit("open", l), o._read());
    });
  }
  function n(r, i) {
    if (!(this instanceof n)) return new n(r, i);
    (st.call(this),
      (this.path = r),
      (this.fd = null),
      (this.writable = !0),
      (this.flags = "w"),
      (this.encoding = "binary"),
      (this.mode = 438),
      (this.bytesWritten = 0),
      (i = i || {}));
    for (var o = Object.keys(i), a = 0, s = o.length; a < s; a++) {
      var u = o[a];
      this[u] = i[u];
    }
    if (this.start !== void 0) {
      if (typeof this.start != "number") throw TypeError("start must be a Number");
      if (this.start < 0) throw new Error("start must be >= zero");
      this.pos = this.start;
    }
    ((this.busy = !1),
      (this._queue = []),
      this.fd === null &&
        ((this._open = e.open),
        this._queue.push([this._open, this.path, this.flags, this.mode, void 0]),
        this.flush()));
  }
}
var Kn = Zn,
  Xn =
    Object.getPrototypeOf ||
    function (e) {
      return e.__proto__;
    };
function Zn(e) {
  if (e === null || typeof e != "object") return e;
  if (e instanceof Object) var t = { __proto__: Xn(e) };
  else var t = Object.create(null);
  return (
    Object.getOwnPropertyNames(e).forEach(function (n) {
      Object.defineProperty(t, n, Object.getOwnPropertyDescriptor(e, n));
    }),
    t
  );
}
var Qe = {},
  D = require("fs"),
  er = Qn,
  tr = Hn,
  nr = Kn,
  we = require("util"),
  A,
  Ie;
typeof Symbol == "function" && typeof Symbol.for == "function"
  ? ((A = Symbol.for("graceful-fs.queue")), (Ie = Symbol.for("graceful-fs.previous")))
  : ((A = "___graceful-fs.queue"), (Ie = "___graceful-fs.previous"));
function rr() {}
function Ot(e, t) {
  Object.defineProperty(e, A, {
    get: function () {
      return t;
    },
  });
}
var Z = rr;
we.debuglog
  ? (Z = we.debuglog("gfs4"))
  : /\bgfs4\b/i.test(Qe.NODE_DEBUG || "") &&
    (Z = function () {
      var e = we.format.apply(we, arguments);
      ((e =
        "GFS4: " +
        e.split(/\n/).join(`
GFS4: `)),
        console.error(e));
    });
if (!D[A]) {
  var ir = be[A] || [];
  (Ot(D, ir),
    (D.close = (function (e) {
      function t(n, r) {
        return e.call(D, n, function (i) {
          (i || ut(), typeof r == "function" && r.apply(this, arguments));
        });
      }
      return (Object.defineProperty(t, Ie, { value: e }), t);
    })(D.close)),
    (D.closeSync = (function (e) {
      function t(n) {
        (e.apply(D, arguments), ut());
      }
      return (Object.defineProperty(t, Ie, { value: e }), t);
    })(D.closeSync)),
    /\bgfs4\b/i.test(Qe.NODE_DEBUG || "") &&
      process.on("exit", function () {
        (Z(D[A]), require("assert").equal(D[A].length, 0));
      }));
}
be[A] || Ot(be, D[A]);
var B = Ye(nr(D));
Qe.TEST_GRACEFUL_FS_GLOBAL_PATCH && !D.__patched && ((B = Ye(D)), (D.__patched = !0));
function Ye(e) {
  (er(e), (e.gracefulify = Ye), (e.createReadStream = rt), (e.createWriteStream = it));
  var t = e.readFile;
  e.readFile = n;
  function n(p, g, S) {
    return (typeof g == "function" && ((S = g), (g = null)), N(p, g, S));
    function N(x, L, P, _) {
      return t(x, L, function (E) {
        E && (E.code === "EMFILE" || E.code === "ENFILE")
          ? ne([N, [x, L, P], E, _ || Date.now(), Date.now()])
          : typeof P == "function" && P.apply(this, arguments);
      });
    }
  }
  var r = e.writeFile;
  e.writeFile = i;
  function i(p, g, S, N) {
    return (typeof S == "function" && ((N = S), (S = null)), x(p, g, S, N));
    function x(L, P, _, E, R) {
      return r(L, P, _, function (C) {
        C && (C.code === "EMFILE" || C.code === "ENFILE")
          ? ne([x, [L, P, _, E], C, R || Date.now(), Date.now()])
          : typeof E == "function" && E.apply(this, arguments);
      });
    }
  }
  var o = e.appendFile;
  o && (e.appendFile = a);
  function a(p, g, S, N) {
    return (typeof S == "function" && ((N = S), (S = null)), x(p, g, S, N));
    function x(L, P, _, E, R) {
      return o(L, P, _, function (C) {
        C && (C.code === "EMFILE" || C.code === "ENFILE")
          ? ne([x, [L, P, _, E], C, R || Date.now(), Date.now()])
          : typeof E == "function" && E.apply(this, arguments);
      });
    }
  }
  var s = e.copyFile;
  s && (e.copyFile = u);
  function u(p, g, S, N) {
    return (typeof S == "function" && ((N = S), (S = 0)), x(p, g, S, N));
    function x(L, P, _, E, R) {
      return s(L, P, _, function (C) {
        C && (C.code === "EMFILE" || C.code === "ENFILE")
          ? ne([x, [L, P, _, E], C, R || Date.now(), Date.now()])
          : typeof E == "function" && E.apply(this, arguments);
      });
    }
  }
  var h = e.readdir;
  e.readdir = l;
  var c = /^v[0-5]\./;
  function l(p, g, S) {
    typeof g == "function" && ((S = g), (g = null));
    var N = c.test(process.version)
      ? function (P, _, E, R) {
          return h(P, x(P, _, E, R));
        }
      : function (P, _, E, R) {
          return h(P, _, x(P, _, E, R));
        };
    return N(p, g, S);
    function x(L, P, _, E) {
      return function (R, C) {
        R && (R.code === "EMFILE" || R.code === "ENFILE")
          ? ne([N, [L, P, _], R, E || Date.now(), Date.now()])
          : (C && C.sort && C.sort(), typeof _ == "function" && _.call(this, R, C));
      };
    }
  }
  if (process.version.substr(0, 4) === "v0.8") {
    var m = tr(e);
    ((k = m.ReadStream), (M = m.WriteStream));
  }
  var f = e.ReadStream;
  f && ((k.prototype = Object.create(f.prototype)), (k.prototype.open = U));
  var y = e.WriteStream;
  (y && ((M.prototype = Object.create(y.prototype)), (M.prototype.open = le)),
    Object.defineProperty(e, "ReadStream", {
      get: function () {
        return k;
      },
      set: function (p) {
        k = p;
      },
      enumerable: !0,
      configurable: !0,
    }),
    Object.defineProperty(e, "WriteStream", {
      get: function () {
        return M;
      },
      set: function (p) {
        M = p;
      },
      enumerable: !0,
      configurable: !0,
    }));
  var $ = k;
  Object.defineProperty(e, "FileReadStream", {
    get: function () {
      return $;
    },
    set: function (p) {
      $ = p;
    },
    enumerable: !0,
    configurable: !0,
  });
  var v = M;
  Object.defineProperty(e, "FileWriteStream", {
    get: function () {
      return v;
    },
    set: function (p) {
      v = p;
    },
    enumerable: !0,
    configurable: !0,
  });
  function k(p, g) {
    return this instanceof k ? (f.apply(this, arguments), this) : k.apply(Object.create(k.prototype), arguments);
  }
  function U() {
    var p = this;
    je(p.path, p.flags, p.mode, function (g, S) {
      g ? (p.autoClose && p.destroy(), p.emit("error", g)) : ((p.fd = S), p.emit("open", S), p.read());
    });
  }
  function M(p, g) {
    return this instanceof M ? (y.apply(this, arguments), this) : M.apply(Object.create(M.prototype), arguments);
  }
  function le() {
    var p = this;
    je(p.path, p.flags, p.mode, function (g, S) {
      g ? (p.destroy(), p.emit("error", g)) : ((p.fd = S), p.emit("open", S));
    });
  }
  function rt(p, g) {
    return new e.ReadStream(p, g);
  }
  function it(p, g) {
    return new e.WriteStream(p, g);
  }
  var En = e.open;
  e.open = je;
  function je(p, g, S, N) {
    return (typeof S == "function" && ((N = S), (S = null)), x(p, g, S, N));
    function x(L, P, _, E, R) {
      return En(L, P, _, function (C, Oo) {
        C && (C.code === "EMFILE" || C.code === "ENFILE")
          ? ne([x, [L, P, _, E], C, R || Date.now(), Date.now()])
          : typeof E == "function" && E.apply(this, arguments);
      });
    }
  }
  return e;
}
function ne(e) {
  (Z("ENQUEUE", e[0].name, e[1]), D[A].push(e), He());
}
var Ee;
function ut() {
  for (var e = Date.now(), t = 0; t < D[A].length; ++t) D[A][t].length > 2 && ((D[A][t][3] = e), (D[A][t][4] = e));
  He();
}
function He() {
  if ((clearTimeout(Ee), (Ee = void 0), D[A].length !== 0)) {
    var e = D[A].shift(),
      t = e[0],
      n = e[1],
      r = e[2],
      i = e[3],
      o = e[4];
    if (i === void 0) (Z("RETRY", t.name, n), t.apply(null, n));
    else if (Date.now() - i >= 6e4) {
      Z("TIMEOUT", t.name, n);
      var a = n.pop();
      typeof a == "function" && a.call(null, r);
    } else {
      var s = Date.now() - o,
        u = Math.max(o - i, 1),
        h = Math.min(u * 1.2, 100);
      s >= h ? (Z("RETRY", t.name, n), t.apply(null, n.concat([i]))) : D[A].push(e);
    }
    Ee === void 0 && (Ee = setTimeout(He, 0));
  }
}
(function (e) {
  const t = W.fromCallback,
    n = B,
    r = [
      "access",
      "appendFile",
      "chmod",
      "chown",
      "close",
      "copyFile",
      "fchmod",
      "fchown",
      "fdatasync",
      "fstat",
      "fsync",
      "ftruncate",
      "futimes",
      "lchmod",
      "lchown",
      "link",
      "lstat",
      "mkdir",
      "mkdtemp",
      "open",
      "opendir",
      "readdir",
      "readFile",
      "readlink",
      "realpath",
      "rename",
      "rm",
      "rmdir",
      "stat",
      "symlink",
      "truncate",
      "unlink",
      "utimes",
      "writeFile",
    ].filter((i) => typeof n[i] == "function");
  (Object.assign(e, n),
    r.forEach((i) => {
      e[i] = t(n[i]);
    }),
    (e.exists = function (i, o) {
      return typeof o == "function" ? n.exists(i, o) : new Promise((a) => n.exists(i, a));
    }),
    (e.read = function (i, o, a, s, u, h) {
      return typeof h == "function"
        ? n.read(i, o, a, s, u, h)
        : new Promise((c, l) => {
            n.read(i, o, a, s, u, (m, f, y) => {
              if (m) return l(m);
              c({ bytesRead: f, buffer: y });
            });
          });
    }),
    (e.write = function (i, o, ...a) {
      return typeof a[a.length - 1] == "function"
        ? n.write(i, o, ...a)
        : new Promise((s, u) => {
            n.write(i, o, ...a, (h, c, l) => {
              if (h) return u(h);
              s({ bytesWritten: c, buffer: l });
            });
          });
    }),
    typeof n.writev == "function" &&
      (e.writev = function (i, o, ...a) {
        return typeof a[a.length - 1] == "function"
          ? n.writev(i, o, ...a)
          : new Promise((s, u) => {
              n.writev(i, o, ...a, (h, c, l) => {
                if (h) return u(h);
                s({ bytesWritten: c, buffers: l });
              });
            });
      }),
    typeof n.realpath.native == "function"
      ? (e.realpath.native = t(n.realpath.native))
      : process.emitWarning(
          "fs.realpath.native is not a function. Is fs being monkey-patched?",
          "Warning",
          "fs-extra-WARN0003",
        ));
})(ee);
var Ve = {},
  Tt = {};
const or = require("path");
Tt.checkPath = function (t) {
  if (process.platform === "win32" && /[<>:"|?*]/.test(t.replace(or.parse(t).root, ""))) {
    const r = new Error(`Path contains invalid characters: ${t}`);
    throw ((r.code = "EINVAL"), r);
  }
};
const Nt = ee,
  { checkPath: xt } = Tt,
  Rt = (e) => {
    const t = { mode: 511 };
    return typeof e == "number" ? e : { ...t, ...e }.mode;
  };
Ve.makeDir = async (e, t) => (xt(e), Nt.mkdir(e, { mode: Rt(t), recursive: !0 }));
Ve.makeDirSync = (e, t) => (xt(e), Nt.mkdirSync(e, { mode: Rt(t), recursive: !0 }));
const ar = W.fromPromise,
  { makeDir: cr, makeDirSync: We } = Ve,
  Be = ar(cr);
var Y = { mkdirs: Be, mkdirsSync: We, mkdirp: Be, mkdirpSync: We, ensureDir: Be, ensureDirSync: We };
const sr = W.fromPromise,
  At = ee;
function ur(e) {
  return At.access(e)
    .then(() => !0)
    .catch(() => !1);
}
var te = { pathExists: sr(ur), pathExistsSync: At.existsSync };
const oe = B;
function lr(e, t, n, r) {
  oe.open(e, "r+", (i, o) => {
    if (i) return r(i);
    oe.futimes(o, t, n, (a) => {
      oe.close(o, (s) => {
        r && r(a || s);
      });
    });
  });
}
function fr(e, t, n) {
  const r = oe.openSync(e, "r+");
  return (oe.futimesSync(r, t, n), oe.closeSync(r));
}
var jt = { utimesMillis: lr, utimesMillisSync: fr };
const ae = ee,
  O = require("path"),
  mr = require("util");
function dr(e, t, n) {
  const r = n.dereference ? (i) => ae.stat(i, { bigint: !0 }) : (i) => ae.lstat(i, { bigint: !0 });
  return Promise.all([
    r(e),
    r(t).catch((i) => {
      if (i.code === "ENOENT") return null;
      throw i;
    }),
  ]).then(([i, o]) => ({ srcStat: i, destStat: o }));
}
function yr(e, t, n) {
  let r;
  const i = n.dereference ? (a) => ae.statSync(a, { bigint: !0 }) : (a) => ae.lstatSync(a, { bigint: !0 }),
    o = i(e);
  try {
    r = i(t);
  } catch (a) {
    if (a.code === "ENOENT") return { srcStat: o, destStat: null };
    throw a;
  }
  return { srcStat: o, destStat: r };
}
function hr(e, t, n, r, i) {
  mr.callbackify(dr)(e, t, r, (o, a) => {
    if (o) return i(o);
    const { srcStat: s, destStat: u } = a;
    if (u) {
      if (ve(s, u)) {
        const h = O.basename(e),
          c = O.basename(t);
        return n === "move" && h !== c && h.toLowerCase() === c.toLowerCase()
          ? i(null, { srcStat: s, destStat: u, isChangingCase: !0 })
          : i(new Error("Source and destination must not be the same."));
      }
      if (s.isDirectory() && !u.isDirectory())
        return i(new Error(`Cannot overwrite non-directory '${t}' with directory '${e}'.`));
      if (!s.isDirectory() && u.isDirectory())
        return i(new Error(`Cannot overwrite directory '${t}' with non-directory '${e}'.`));
    }
    return s.isDirectory() && Ke(e, t) ? i(new Error(Te(e, t, n))) : i(null, { srcStat: s, destStat: u });
  });
}
function pr(e, t, n, r) {
  const { srcStat: i, destStat: o } = yr(e, t, r);
  if (o) {
    if (ve(i, o)) {
      const a = O.basename(e),
        s = O.basename(t);
      if (n === "move" && a !== s && a.toLowerCase() === s.toLowerCase())
        return { srcStat: i, destStat: o, isChangingCase: !0 };
      throw new Error("Source and destination must not be the same.");
    }
    if (i.isDirectory() && !o.isDirectory())
      throw new Error(`Cannot overwrite non-directory '${t}' with directory '${e}'.`);
    if (!i.isDirectory() && o.isDirectory())
      throw new Error(`Cannot overwrite directory '${t}' with non-directory '${e}'.`);
  }
  if (i.isDirectory() && Ke(e, t)) throw new Error(Te(e, t, n));
  return { srcStat: i, destStat: o };
}
function Mt(e, t, n, r, i) {
  const o = O.resolve(O.dirname(e)),
    a = O.resolve(O.dirname(n));
  if (a === o || a === O.parse(a).root) return i();
  ae.stat(a, { bigint: !0 }, (s, u) =>
    s ? (s.code === "ENOENT" ? i() : i(s)) : ve(t, u) ? i(new Error(Te(e, n, r))) : Mt(e, t, a, r, i),
  );
}
function qt(e, t, n, r) {
  const i = O.resolve(O.dirname(e)),
    o = O.resolve(O.dirname(n));
  if (o === i || o === O.parse(o).root) return;
  let a;
  try {
    a = ae.statSync(o, { bigint: !0 });
  } catch (s) {
    if (s.code === "ENOENT") return;
    throw s;
  }
  if (ve(t, a)) throw new Error(Te(e, n, r));
  return qt(e, t, o, r);
}
function ve(e, t) {
  return t.ino && t.dev && t.ino === e.ino && t.dev === e.dev;
}
function Ke(e, t) {
  const n = O.resolve(e)
      .split(O.sep)
      .filter((i) => i),
    r = O.resolve(t)
      .split(O.sep)
      .filter((i) => i);
  return n.reduce((i, o, a) => i && r[a] === o, !0);
}
function Te(e, t, n) {
  return `Cannot ${n} '${e}' to a subdirectory of itself, '${t}'.`;
}
var ue = {
  checkPaths: hr,
  checkPathsSync: pr,
  checkParentPaths: Mt,
  checkParentPathsSync: qt,
  isSrcSubdir: Ke,
  areIdentical: ve,
};
const b = B,
  ye = require("path"),
  Sr = Y.mkdirs,
  gr = te.pathExists,
  vr = jt.utimesMillis,
  he = ue;
function wr(e, t, n, r) {
  (typeof n == "function" && !r ? ((r = n), (n = {})) : typeof n == "function" && (n = { filter: n }),
    (r = r || function () {}),
    (n = n || {}),
    (n.clobber = "clobber" in n ? !!n.clobber : !0),
    (n.overwrite = "overwrite" in n ? !!n.overwrite : n.clobber),
    n.preserveTimestamps &&
      process.arch === "ia32" &&
      process.emitWarning(
        `Using the preserveTimestamps option in 32-bit node is not recommended;

	see https://github.com/jprichardson/node-fs-extra/issues/269`,
        "Warning",
        "fs-extra-WARN0001",
      ),
    he.checkPaths(e, t, "copy", n, (i, o) => {
      if (i) return r(i);
      const { srcStat: a, destStat: s } = o;
      he.checkParentPaths(e, a, t, "copy", (u) => (u ? r(u) : n.filter ? Wt(lt, s, e, t, n, r) : lt(s, e, t, n, r)));
    }));
}
function lt(e, t, n, r, i) {
  const o = ye.dirname(n);
  gr(o, (a, s) => {
    if (a) return i(a);
    if (s) return _e(e, t, n, r, i);
    Sr(o, (u) => (u ? i(u) : _e(e, t, n, r, i)));
  });
}
function Wt(e, t, n, r, i, o) {
  Promise.resolve(i.filter(n, r)).then(
    (a) => (a ? e(t, n, r, i, o) : o()),
    (a) => o(a),
  );
}
function Er(e, t, n, r, i) {
  return r.filter ? Wt(_e, e, t, n, r, i) : _e(e, t, n, r, i);
}
function _e(e, t, n, r, i) {
  (r.dereference ? b.stat : b.lstat)(t, (a, s) =>
    a
      ? i(a)
      : s.isDirectory()
        ? Ir(s, e, t, n, r, i)
        : s.isFile() || s.isCharacterDevice() || s.isBlockDevice()
          ? $r(s, e, t, n, r, i)
          : s.isSymbolicLink()
            ? Or(e, t, n, r, i)
            : s.isSocket()
              ? i(new Error(`Cannot copy a socket file: ${t}`))
              : s.isFIFO()
                ? i(new Error(`Cannot copy a FIFO pipe: ${t}`))
                : i(new Error(`Unknown file: ${t}`)),
  );
}
function $r(e, t, n, r, i, o) {
  return t ? Fr(e, n, r, i, o) : Bt(e, n, r, i, o);
}
function Fr(e, t, n, r, i) {
  if (r.overwrite) b.unlink(n, (o) => (o ? i(o) : Bt(e, t, n, r, i)));
  else return r.errorOnExist ? i(new Error(`'${n}' already exists`)) : i();
}
function Bt(e, t, n, r, i) {
  b.copyFile(t, n, (o) => (o ? i(o) : r.preserveTimestamps ? Cr(e.mode, t, n, i) : Ne(n, e.mode, i)));
}
function Cr(e, t, n, r) {
  return kr(e) ? Pr(n, e, (i) => (i ? r(i) : ft(e, t, n, r))) : ft(e, t, n, r);
}
function kr(e) {
  return (e & 128) === 0;
}
function Pr(e, t, n) {
  return Ne(e, t | 128, n);
}
function ft(e, t, n, r) {
  Dr(t, n, (i) => (i ? r(i) : Ne(n, e, r)));
}
function Ne(e, t, n) {
  return b.chmod(e, t, n);
}
function Dr(e, t, n) {
  b.stat(e, (r, i) => (r ? n(r) : vr(t, i.atime, i.mtime, n)));
}
function Ir(e, t, n, r, i, o) {
  return t ? Ut(n, r, i, o) : _r(e.mode, n, r, i, o);
}
function _r(e, t, n, r, i) {
  b.mkdir(n, (o) => {
    if (o) return i(o);
    Ut(t, n, r, (a) => (a ? i(a) : Ne(n, e, i)));
  });
}
function Ut(e, t, n, r) {
  b.readdir(e, (i, o) => (i ? r(i) : Gt(o, e, t, n, r)));
}
function Gt(e, t, n, r, i) {
  const o = e.pop();
  return o ? Lr(e, o, t, n, r, i) : i();
}
function Lr(e, t, n, r, i, o) {
  const a = ye.join(n, t),
    s = ye.join(r, t);
  he.checkPaths(a, s, "copy", i, (u, h) => {
    if (u) return o(u);
    const { destStat: c } = h;
    Er(c, a, s, i, (l) => (l ? o(l) : Gt(e, n, r, i, o)));
  });
}
function Or(e, t, n, r, i) {
  b.readlink(t, (o, a) => {
    if (o) return i(o);
    if ((r.dereference && (a = ye.resolve(process.cwd(), a)), e))
      b.readlink(n, (s, u) =>
        s
          ? s.code === "EINVAL" || s.code === "UNKNOWN"
            ? b.symlink(a, n, i)
            : i(s)
          : (r.dereference && (u = ye.resolve(process.cwd(), u)),
            he.isSrcSubdir(a, u)
              ? i(new Error(`Cannot copy '${a}' to a subdirectory of itself, '${u}'.`))
              : e.isDirectory() && he.isSrcSubdir(u, a)
                ? i(new Error(`Cannot overwrite '${u}' with '${a}'.`))
                : Tr(a, n, i)),
      );
    else return b.symlink(a, n, i);
  });
}
function Tr(e, t, n) {
  b.unlink(t, (r) => (r ? n(r) : b.symlink(e, t, n)));
}
var Nr = wr;
const j = B,
  pe = require("path"),
  xr = Y.mkdirsSync,
  Rr = jt.utimesMillisSync,
  Se = ue;
function Ar(e, t, n) {
  (typeof n == "function" && (n = { filter: n }),
    (n = n || {}),
    (n.clobber = "clobber" in n ? !!n.clobber : !0),
    (n.overwrite = "overwrite" in n ? !!n.overwrite : n.clobber),
    n.preserveTimestamps &&
      process.arch === "ia32" &&
      process.emitWarning(
        `Using the preserveTimestamps option in 32-bit node is not recommended;

	see https://github.com/jprichardson/node-fs-extra/issues/269`,
        "Warning",
        "fs-extra-WARN0002",
      ));
  const { srcStat: r, destStat: i } = Se.checkPathsSync(e, t, "copy", n);
  return (Se.checkParentPathsSync(e, r, t, "copy"), jr(i, e, t, n));
}
function jr(e, t, n, r) {
  if (r.filter && !r.filter(t, n)) return;
  const i = pe.dirname(n);
  return (j.existsSync(i) || xr(i), bt(e, t, n, r));
}
function Mr(e, t, n, r) {
  if (!(r.filter && !r.filter(t, n))) return bt(e, t, n, r);
}
function bt(e, t, n, r) {
  const o = (r.dereference ? j.statSync : j.lstatSync)(t);
  if (o.isDirectory()) return Jr(o, e, t, n, r);
  if (o.isFile() || o.isCharacterDevice() || o.isBlockDevice()) return qr(o, e, t, n, r);
  if (o.isSymbolicLink()) return Yr(e, t, n, r);
  throw o.isSocket()
    ? new Error(`Cannot copy a socket file: ${t}`)
    : o.isFIFO()
      ? new Error(`Cannot copy a FIFO pipe: ${t}`)
      : new Error(`Unknown file: ${t}`);
}
function qr(e, t, n, r, i) {
  return t ? Wr(e, n, r, i) : Jt(e, n, r, i);
}
function Wr(e, t, n, r) {
  if (r.overwrite) return (j.unlinkSync(n), Jt(e, t, n, r));
  if (r.errorOnExist) throw new Error(`'${n}' already exists`);
}
function Jt(e, t, n, r) {
  return (j.copyFileSync(t, n), r.preserveTimestamps && Br(e.mode, t, n), Xe(n, e.mode));
}
function Br(e, t, n) {
  return (Ur(e) && Gr(n, e), br(t, n));
}
function Ur(e) {
  return (e & 128) === 0;
}
function Gr(e, t) {
  return Xe(e, t | 128);
}
function Xe(e, t) {
  return j.chmodSync(e, t);
}
function br(e, t) {
  const n = j.statSync(e);
  return Rr(t, n.atime, n.mtime);
}
function Jr(e, t, n, r, i) {
  return t ? zt(n, r, i) : zr(e.mode, n, r, i);
}
function zr(e, t, n, r) {
  return (j.mkdirSync(n), zt(t, n, r), Xe(n, e));
}
function zt(e, t, n) {
  j.readdirSync(e).forEach((r) => Qr(r, e, t, n));
}
function Qr(e, t, n, r) {
  const i = pe.join(t, e),
    o = pe.join(n, e),
    { destStat: a } = Se.checkPathsSync(i, o, "copy", r);
  return Mr(a, i, o, r);
}
function Yr(e, t, n, r) {
  let i = j.readlinkSync(t);
  if ((r.dereference && (i = pe.resolve(process.cwd(), i)), e)) {
    let o;
    try {
      o = j.readlinkSync(n);
    } catch (a) {
      if (a.code === "EINVAL" || a.code === "UNKNOWN") return j.symlinkSync(i, n);
      throw a;
    }
    if ((r.dereference && (o = pe.resolve(process.cwd(), o)), Se.isSrcSubdir(i, o)))
      throw new Error(`Cannot copy '${i}' to a subdirectory of itself, '${o}'.`);
    if (j.statSync(n).isDirectory() && Se.isSrcSubdir(o, i)) throw new Error(`Cannot overwrite '${o}' with '${i}'.`);
    return Hr(i, n);
  } else return j.symlinkSync(i, n);
}
function Hr(e, t) {
  return (j.unlinkSync(t), j.symlinkSync(e, t));
}
var Vr = Ar;
const Kr = W.fromCallback;
var Ze = { copy: Kr(Nr), copySync: Vr };
const mt = B,
  Qt = require("path"),
  w = require("assert"),
  ge = process.platform === "win32";
function Yt(e) {
  (["unlink", "chmod", "stat", "lstat", "rmdir", "readdir"].forEach((n) => {
    ((e[n] = e[n] || mt[n]), (n = n + "Sync"), (e[n] = e[n] || mt[n]));
  }),
    (e.maxBusyTries = e.maxBusyTries || 3));
}
function et(e, t, n) {
  let r = 0;
  (typeof t == "function" && ((n = t), (t = {})),
    w(e, "rimraf: missing path"),
    w.strictEqual(typeof e, "string", "rimraf: path should be a string"),
    w.strictEqual(typeof n, "function", "rimraf: callback function required"),
    w(t, "rimraf: invalid options argument provided"),
    w.strictEqual(typeof t, "object", "rimraf: options should be object"),
    Yt(t),
    dt(e, t, function i(o) {
      if (o) {
        if ((o.code === "EBUSY" || o.code === "ENOTEMPTY" || o.code === "EPERM") && r < t.maxBusyTries) {
          r++;
          const a = r * 100;
          return setTimeout(() => dt(e, t, i), a);
        }
        o.code === "ENOENT" && (o = null);
      }
      n(o);
    }));
}
function dt(e, t, n) {
  (w(e),
    w(t),
    w(typeof n == "function"),
    t.lstat(e, (r, i) => {
      if (r && r.code === "ENOENT") return n(null);
      if (r && r.code === "EPERM" && ge) return yt(e, t, r, n);
      if (i && i.isDirectory()) return Ce(e, t, r, n);
      t.unlink(e, (o) => {
        if (o) {
          if (o.code === "ENOENT") return n(null);
          if (o.code === "EPERM") return ge ? yt(e, t, o, n) : Ce(e, t, o, n);
          if (o.code === "EISDIR") return Ce(e, t, o, n);
        }
        return n(o);
      });
    }));
}
function yt(e, t, n, r) {
  (w(e),
    w(t),
    w(typeof r == "function"),
    t.chmod(e, 438, (i) => {
      i
        ? r(i.code === "ENOENT" ? null : n)
        : t.stat(e, (o, a) => {
            o ? r(o.code === "ENOENT" ? null : n) : a.isDirectory() ? Ce(e, t, n, r) : t.unlink(e, r);
          });
    }));
}
function ht(e, t, n) {
  let r;
  (w(e), w(t));
  try {
    t.chmodSync(e, 438);
  } catch (i) {
    if (i.code === "ENOENT") return;
    throw n;
  }
  try {
    r = t.statSync(e);
  } catch (i) {
    if (i.code === "ENOENT") return;
    throw n;
  }
  r.isDirectory() ? ke(e, t, n) : t.unlinkSync(e);
}
function Ce(e, t, n, r) {
  (w(e),
    w(t),
    w(typeof r == "function"),
    t.rmdir(e, (i) => {
      i && (i.code === "ENOTEMPTY" || i.code === "EEXIST" || i.code === "EPERM")
        ? Xr(e, t, r)
        : i && i.code === "ENOTDIR"
          ? r(n)
          : r(i);
    }));
}
function Xr(e, t, n) {
  (w(e),
    w(t),
    w(typeof n == "function"),
    t.readdir(e, (r, i) => {
      if (r) return n(r);
      let o = i.length,
        a;
      if (o === 0) return t.rmdir(e, n);
      i.forEach((s) => {
        et(Qt.join(e, s), t, (u) => {
          if (!a) {
            if (u) return n((a = u));
            --o === 0 && t.rmdir(e, n);
          }
        });
      });
    }));
}
function Ht(e, t) {
  let n;
  ((t = t || {}),
    Yt(t),
    w(e, "rimraf: missing path"),
    w.strictEqual(typeof e, "string", "rimraf: path should be a string"),
    w(t, "rimraf: missing options"),
    w.strictEqual(typeof t, "object", "rimraf: options should be object"));
  try {
    n = t.lstatSync(e);
  } catch (r) {
    if (r.code === "ENOENT") return;
    r.code === "EPERM" && ge && ht(e, t, r);
  }
  try {
    n && n.isDirectory() ? ke(e, t, null) : t.unlinkSync(e);
  } catch (r) {
    if (r.code === "ENOENT") return;
    if (r.code === "EPERM") return ge ? ht(e, t, r) : ke(e, t, r);
    if (r.code !== "EISDIR") throw r;
    ke(e, t, r);
  }
}
function ke(e, t, n) {
  (w(e), w(t));
  try {
    t.rmdirSync(e);
  } catch (r) {
    if (r.code === "ENOTDIR") throw n;
    if (r.code === "ENOTEMPTY" || r.code === "EEXIST" || r.code === "EPERM") Zr(e, t);
    else if (r.code !== "ENOENT") throw r;
  }
}
function Zr(e, t) {
  if ((w(e), w(t), t.readdirSync(e).forEach((n) => Ht(Qt.join(e, n), t)), ge)) {
    const n = Date.now();
    do
      try {
        return t.rmdirSync(e, t);
      } catch {}
    while (Date.now() - n < 500);
  } else return t.rmdirSync(e, t);
}
var ei = et;
et.sync = Ht;
const Le = B,
  ti = W.fromCallback,
  Vt = ei;
function ni(e, t) {
  if (Le.rm) return Le.rm(e, { recursive: !0, force: !0 }, t);
  Vt(e, t);
}
function ri(e) {
  if (Le.rmSync) return Le.rmSync(e, { recursive: !0, force: !0 });
  Vt.sync(e);
}
var xe = { remove: ti(ni), removeSync: ri };
const ii = W.fromPromise,
  Kt = ee,
  Xt = require("path"),
  Zt = Y,
  en = xe,
  pt = ii(async function (t) {
    let n;
    try {
      n = await Kt.readdir(t);
    } catch {
      return Zt.mkdirs(t);
    }
    return Promise.all(n.map((r) => en.remove(Xt.join(t, r))));
  });
function St(e) {
  let t;
  try {
    t = Kt.readdirSync(e);
  } catch {
    return Zt.mkdirsSync(e);
  }
  t.forEach((n) => {
    ((n = Xt.join(e, n)), en.removeSync(n));
  });
}
var oi = { emptyDirSync: St, emptydirSync: St, emptyDir: pt, emptydir: pt };
const ai = W.fromCallback,
  tn = require("path"),
  K = B,
  nn = Y;
function ci(e, t) {
  function n() {
    K.writeFile(e, "", (r) => {
      if (r) return t(r);
      t();
    });
  }
  K.stat(e, (r, i) => {
    if (!r && i.isFile()) return t();
    const o = tn.dirname(e);
    K.stat(o, (a, s) => {
      if (a)
        return a.code === "ENOENT"
          ? nn.mkdirs(o, (u) => {
              if (u) return t(u);
              n();
            })
          : t(a);
      s.isDirectory()
        ? n()
        : K.readdir(o, (u) => {
            if (u) return t(u);
          });
    });
  });
}
function si(e) {
  let t;
  try {
    t = K.statSync(e);
  } catch {}
  if (t && t.isFile()) return;
  const n = tn.dirname(e);
  try {
    K.statSync(n).isDirectory() || K.readdirSync(n);
  } catch (r) {
    if (r && r.code === "ENOENT") nn.mkdirsSync(n);
    else throw r;
  }
  K.writeFileSync(e, "");
}
var ui = { createFile: ai(ci), createFileSync: si };
const li = W.fromCallback,
  rn = require("path"),
  V = B,
  on = Y,
  fi = te.pathExists,
  { areIdentical: an } = ue;
function mi(e, t, n) {
  function r(i, o) {
    V.link(i, o, (a) => {
      if (a) return n(a);
      n(null);
    });
  }
  V.lstat(t, (i, o) => {
    V.lstat(e, (a, s) => {
      if (a) return ((a.message = a.message.replace("lstat", "ensureLink")), n(a));
      if (o && an(s, o)) return n(null);
      const u = rn.dirname(t);
      fi(u, (h, c) => {
        if (h) return n(h);
        if (c) return r(e, t);
        on.mkdirs(u, (l) => {
          if (l) return n(l);
          r(e, t);
        });
      });
    });
  });
}
function di(e, t) {
  let n;
  try {
    n = V.lstatSync(t);
  } catch {}
  try {
    const o = V.lstatSync(e);
    if (n && an(o, n)) return;
  } catch (o) {
    throw ((o.message = o.message.replace("lstat", "ensureLink")), o);
  }
  const r = rn.dirname(t);
  return (V.existsSync(r) || on.mkdirsSync(r), V.linkSync(e, t));
}
var yi = { createLink: li(mi), createLinkSync: di };
const X = require("path"),
  fe = B,
  hi = te.pathExists;
function pi(e, t, n) {
  if (X.isAbsolute(e))
    return fe.lstat(e, (r) =>
      r ? ((r.message = r.message.replace("lstat", "ensureSymlink")), n(r)) : n(null, { toCwd: e, toDst: e }),
    );
  {
    const r = X.dirname(t),
      i = X.join(r, e);
    return hi(i, (o, a) =>
      o
        ? n(o)
        : a
          ? n(null, { toCwd: i, toDst: e })
          : fe.lstat(e, (s) =>
              s
                ? ((s.message = s.message.replace("lstat", "ensureSymlink")), n(s))
                : n(null, { toCwd: e, toDst: X.relative(r, e) }),
            ),
    );
  }
}
function Si(e, t) {
  let n;
  if (X.isAbsolute(e)) {
    if (((n = fe.existsSync(e)), !n)) throw new Error("absolute srcpath does not exist");
    return { toCwd: e, toDst: e };
  } else {
    const r = X.dirname(t),
      i = X.join(r, e);
    if (((n = fe.existsSync(i)), n)) return { toCwd: i, toDst: e };
    if (((n = fe.existsSync(e)), !n)) throw new Error("relative srcpath does not exist");
    return { toCwd: e, toDst: X.relative(r, e) };
  }
}
var gi = { symlinkPaths: pi, symlinkPathsSync: Si };
const cn = B;
function vi(e, t, n) {
  if (((n = typeof t == "function" ? t : n), (t = typeof t == "function" ? !1 : t), t)) return n(null, t);
  cn.lstat(e, (r, i) => {
    if (r) return n(null, "file");
    ((t = i && i.isDirectory() ? "dir" : "file"), n(null, t));
  });
}
function wi(e, t) {
  let n;
  if (t) return t;
  try {
    n = cn.lstatSync(e);
  } catch {
    return "file";
  }
  return n && n.isDirectory() ? "dir" : "file";
}
var Ei = { symlinkType: vi, symlinkTypeSync: wi };
const $i = W.fromCallback,
  sn = require("path"),
  z = ee,
  un = Y,
  Fi = un.mkdirs,
  Ci = un.mkdirsSync,
  ln = gi,
  ki = ln.symlinkPaths,
  Pi = ln.symlinkPathsSync,
  fn = Ei,
  Di = fn.symlinkType,
  Ii = fn.symlinkTypeSync,
  _i = te.pathExists,
  { areIdentical: mn } = ue;
function Li(e, t, n, r) {
  ((r = typeof n == "function" ? n : r),
    (n = typeof n == "function" ? !1 : n),
    z.lstat(t, (i, o) => {
      !i && o.isSymbolicLink()
        ? Promise.all([z.stat(e), z.stat(t)]).then(([a, s]) => {
            if (mn(a, s)) return r(null);
            gt(e, t, n, r);
          })
        : gt(e, t, n, r);
    }));
}
function gt(e, t, n, r) {
  ki(e, t, (i, o) => {
    if (i) return r(i);
    ((e = o.toDst),
      Di(o.toCwd, n, (a, s) => {
        if (a) return r(a);
        const u = sn.dirname(t);
        _i(u, (h, c) => {
          if (h) return r(h);
          if (c) return z.symlink(e, t, s, r);
          Fi(u, (l) => {
            if (l) return r(l);
            z.symlink(e, t, s, r);
          });
        });
      }));
  });
}
function Oi(e, t, n) {
  let r;
  try {
    r = z.lstatSync(t);
  } catch {}
  if (r && r.isSymbolicLink()) {
    const s = z.statSync(e),
      u = z.statSync(t);
    if (mn(s, u)) return;
  }
  const i = Pi(e, t);
  ((e = i.toDst), (n = Ii(i.toCwd, n)));
  const o = sn.dirname(t);
  return (z.existsSync(o) || Ci(o), z.symlinkSync(e, t, n));
}
var Ti = { createSymlink: $i(Li), createSymlinkSync: Oi };
const { createFile: vt, createFileSync: wt } = ui,
  { createLink: Et, createLinkSync: $t } = yi,
  { createSymlink: Ft, createSymlinkSync: Ct } = Ti;
var Ni = {
  createFile: vt,
  createFileSync: wt,
  ensureFile: vt,
  ensureFileSync: wt,
  createLink: Et,
  createLinkSync: $t,
  ensureLink: Et,
  ensureLinkSync: $t,
  createSymlink: Ft,
  createSymlinkSync: Ct,
  ensureSymlink: Ft,
  ensureSymlinkSync: Ct,
};
function xi(
  e,
  {
    EOL: t = `
`,
    finalEOL: n = !0,
    replacer: r = null,
    spaces: i,
  } = {},
) {
  const o = n ? t : "";
  return JSON.stringify(e, r, i).replace(/\n/g, t) + o;
}
function Ri(e) {
  return (Buffer.isBuffer(e) && (e = e.toString("utf8")), e.replace(/^\uFEFF/, ""));
}
var tt = { stringify: xi, stripBom: Ri };
let ce;
try {
  ce = B;
} catch {
  ce = require("fs");
}
const Re = W,
  { stringify: dn, stripBom: yn } = tt;
async function Ai(e, t = {}) {
  typeof t == "string" && (t = { encoding: t });
  const n = t.fs || ce,
    r = "throws" in t ? t.throws : !0;
  let i = await Re.fromCallback(n.readFile)(e, t);
  i = yn(i);
  let o;
  try {
    o = JSON.parse(i, t ? t.reviver : null);
  } catch (a) {
    if (r) throw ((a.message = `${e}: ${a.message}`), a);
    return null;
  }
  return o;
}
const ji = Re.fromPromise(Ai);
function Mi(e, t = {}) {
  typeof t == "string" && (t = { encoding: t });
  const n = t.fs || ce,
    r = "throws" in t ? t.throws : !0;
  try {
    let i = n.readFileSync(e, t);
    return ((i = yn(i)), JSON.parse(i, t.reviver));
  } catch (i) {
    if (r) throw ((i.message = `${e}: ${i.message}`), i);
    return null;
  }
}
async function qi(e, t, n = {}) {
  const r = n.fs || ce,
    i = dn(t, n);
  await Re.fromCallback(r.writeFile)(e, i, n);
}
const Wi = Re.fromPromise(qi);
function Bi(e, t, n = {}) {
  const r = n.fs || ce,
    i = dn(t, n);
  return r.writeFileSync(e, i, n);
}
var Ui = { readFile: ji, readFileSync: Mi, writeFile: Wi, writeFileSync: Bi };
const $e = Ui;
var Gi = {
  readJson: $e.readFile,
  readJsonSync: $e.readFileSync,
  writeJson: $e.writeFile,
  writeJsonSync: $e.writeFileSync,
};
const bi = W.fromCallback,
  me = B,
  hn = require("path"),
  pn = Y,
  Ji = te.pathExists;
function zi(e, t, n, r) {
  typeof n == "function" && ((r = n), (n = "utf8"));
  const i = hn.dirname(e);
  Ji(i, (o, a) => {
    if (o) return r(o);
    if (a) return me.writeFile(e, t, n, r);
    pn.mkdirs(i, (s) => {
      if (s) return r(s);
      me.writeFile(e, t, n, r);
    });
  });
}
function Qi(e, ...t) {
  const n = hn.dirname(e);
  if (me.existsSync(n)) return me.writeFileSync(e, ...t);
  (pn.mkdirsSync(n), me.writeFileSync(e, ...t));
}
var nt = { outputFile: bi(zi), outputFileSync: Qi };
const { stringify: Yi } = tt,
  { outputFile: Hi } = nt;
async function Vi(e, t, n = {}) {
  const r = Yi(t, n);
  await Hi(e, r, n);
}
var Ki = Vi;
const { stringify: Xi } = tt,
  { outputFileSync: Zi } = nt;
function eo(e, t, n) {
  const r = Xi(t, n);
  Zi(e, r, n);
}
var to = eo;
const no = W.fromPromise,
  q = Gi;
q.outputJson = no(Ki);
q.outputJsonSync = to;
q.outputJSON = q.outputJson;
q.outputJSONSync = q.outputJsonSync;
q.writeJSON = q.writeJson;
q.writeJSONSync = q.writeJsonSync;
q.readJSON = q.readJson;
q.readJSONSync = q.readJsonSync;
var ro = q;
const io = B,
  Je = require("path"),
  oo = Ze.copy,
  Sn = xe.remove,
  ao = Y.mkdirp,
  co = te.pathExists,
  kt = ue;
function so(e, t, n, r) {
  (typeof n == "function" && ((r = n), (n = {})), (n = n || {}));
  const i = n.overwrite || n.clobber || !1;
  kt.checkPaths(e, t, "move", n, (o, a) => {
    if (o) return r(o);
    const { srcStat: s, isChangingCase: u = !1 } = a;
    kt.checkParentPaths(e, s, t, "move", (h) => {
      if (h) return r(h);
      if (uo(t)) return Pt(e, t, i, u, r);
      ao(Je.dirname(t), (c) => (c ? r(c) : Pt(e, t, i, u, r)));
    });
  });
}
function uo(e) {
  const t = Je.dirname(e);
  return Je.parse(t).root === t;
}
function Pt(e, t, n, r, i) {
  if (r) return Ue(e, t, n, i);
  if (n) return Sn(t, (o) => (o ? i(o) : Ue(e, t, n, i)));
  co(t, (o, a) => (o ? i(o) : a ? i(new Error("dest already exists.")) : Ue(e, t, n, i)));
}
function Ue(e, t, n, r) {
  io.rename(e, t, (i) => (i ? (i.code !== "EXDEV" ? r(i) : lo(e, t, n, r)) : r()));
}
function lo(e, t, n, r) {
  oo(e, t, { overwrite: n, errorOnExist: !0 }, (o) => (o ? r(o) : Sn(e, r)));
}
var fo = so;
const gn = B,
  ze = require("path"),
  mo = Ze.copySync,
  vn = xe.removeSync,
  yo = Y.mkdirpSync,
  Dt = ue;
function ho(e, t, n) {
  n = n || {};
  const r = n.overwrite || n.clobber || !1,
    { srcStat: i, isChangingCase: o = !1 } = Dt.checkPathsSync(e, t, "move", n);
  return (Dt.checkParentPathsSync(e, i, t, "move"), po(t) || yo(ze.dirname(t)), So(e, t, r, o));
}
function po(e) {
  const t = ze.dirname(e);
  return ze.parse(t).root === t;
}
function So(e, t, n, r) {
  if (r) return Ge(e, t, n);
  if (n) return (vn(t), Ge(e, t, n));
  if (gn.existsSync(t)) throw new Error("dest already exists.");
  return Ge(e, t, n);
}
function Ge(e, t, n) {
  try {
    gn.renameSync(e, t);
  } catch (r) {
    if (r.code !== "EXDEV") throw r;
    return go(e, t, n);
  }
}
function go(e, t, n) {
  return (mo(e, t, { overwrite: n, errorOnExist: !0 }), vn(e));
}
var vo = ho;
const wo = W.fromCallback;
var Eo = { move: wo(fo), moveSync: vo },
  Ae = { ...ee, ...Ze, ...oi, ...Ni, ...ro, ...Y, ...Eo, ...nt, ...te, ...xe };
const It = Gn(Bn);
async function $o(e) {
  try {
    const t = I.resolve(e),
      n = await T.promises.stat(t);
    let r;
    if (n.isDirectory()) r = t;
    else if (n.isFile()) r = I.dirname(t);
    else return (console.error(`Unsupported path type: ${t}`), !1);
    const i = await Pn.openPath(r);
    return i ? (console.error(`Failed to open folder: ${i}`), !1) : !0;
  } catch (t) {
    return (console.error(`Failed to open directory: ${e}:`, t), !1);
  }
}
async function Fo(e) {
  try {
    const t = Dn.getFocusedWindow(),
      n = await In.showOpenDialog(t || void 0, { properties: ["openDirectory"], defaultPath: e });
    return n.canceled ? "" : n.filePaths?.[0] || "";
  } catch (t) {
    return (console.error("Failed to select directory:", t), "");
  }
}
async function re(e) {
  try {
    return (await T.promises.stat(e), !0);
  } catch (t) {
    return t.code === "ENOENT" || t.message?.includes("ENOENT") || t.toString().includes("ENOENT")
      ? !1
      : t.code === "EPERM" || t.code === "EACCES"
        ? (console.warn(`[File] Path exists but access denied: ${e}:`, t), !0)
        : (console.error(`Failed to check directory exists: ${e}:`, t), !1);
  }
}
async function Co(e) {
  try {
    const t = I.resolve(e);
    return (await T.promises.mkdir(t, { recursive: !0 }), !0);
  } catch (t) {
    return (console.error(`Failed to create directory at ${e}:`, t), !1);
  }
}
async function Vo(e) {
  try {
    const t = I.resolve(e),
      n = await T.promises.stat(t).catch(() => null);
    if (!n) return !0;
    if (n.isFile()) return (await T.promises.unlink(t), !0);
    if (!n.isDirectory()) return (console.error(`[File] Unsupported file type at path: ${t}`), !1);
    try {
      if ((await T.promises.rm(t, { recursive: !0, force: !0, maxRetries: 3, retryDelay: 100 }), !(await re(t))))
        return !0;
    } catch (i) {
      console.warn(`[File] fs.promises.rm failed for ${t}:`, i);
    }
    try {
      const i = `rmdir /s /q "${t}"`;
      if ((await It(i), !(await re(t)))) return !0;
    } catch (i) {
      console.warn(`[File] rmdir failed for ${t}:`, i);
    }
    try {
      const i = `powershell -Command "Remove-Item -Path '${t}' -Recurse -Force -ErrorAction SilentlyContinue"`;
      if ((await It(i), !(await re(t)))) return !0;
    } catch (i) {
      console.warn(`[File] PowerShell Remove-Item failed for ${t}:`, i);
    }
    try {
      if (
        (console.log(`[File] Final attempt with fs.promises.rm: ${t}`),
        await T.promises.rm(t, { recursive: !0, force: !0, maxRetries: 5, retryDelay: 200 }),
        !(await re(t)))
      )
        return !0;
    } catch (i) {
      console.warn(`[File] Final fs.promises.rm attempt failed for ${t}:`, i);
    }
    return (await re(t)) ? (console.error(`[File] Failed to delete directory after all attempts: ${t}`), !1) : !0;
  } catch (t) {
    return (console.error(`[File] Failed to delete path at "${e}": ${t}`), !1);
  }
}
async function ko(e) {
  const t = I.extname(e).toLowerCase();
  return { isImage: [".jpg", ".jpeg", ".png", ".gif", ".bmp", ".webp", ".tiff"].includes(t), extname: t.slice(1) };
}
async function Po() {
  try {
    const e = at.readImage();
    if (!e.isEmpty()) return { imageBuffer: e.toPNG(), ext: "png", source: "clipboard-image", path: "" };
    const t = at.readBuffer("FileNameW");
    if (!t || t.length === 0) return null;
    let n = t.toString("ucs2");
    n = n.replace(/\0/g, "");
    const { isImage: r, extname: i } = await ko(n);
    return T.existsSync(n) && r ? { imageBuffer: await T.promises.readFile(n), ext: i, source: "file", path: n } : null;
  } catch (e) {
    return (console.error("Error reading clipboard image:", e), null);
  }
}
async function Do(e) {
  const t = `${Date.now()}`,
    n = I.join(e, `write_test_${t}.tmp`),
    r = I.join(e, `write_test_dir_${t}`);
  try {
    (await T.promises.writeFile(n, "write test"), await T.promises.unlink(n));
  } catch (i) {
    return (console.warn(`The path ${e} is not writable (file creation denied):`, i), !1);
  }
  try {
    (await T.promises.mkdir(r), await T.promises.rmdir(r));
  } catch (i) {
    return (console.warn(`The path ${e} is not writable (folder creation denied):`, i), !1);
  }
  return !0;
}
async function Io(e) {
  try {
    const t = I.resolve(e);
    return (await T.promises.stat(t).catch(() => null))?.isDirectory()
      ? (await T.promises.readdir(t)).length === 0
      : null;
  } catch (t) {
    return (console.error(`Failed to check if directory is empty at ${e}:`, t), null);
  }
}
async function _o(e, t) {
  try {
    const n = I.resolve(e);
    return (await T.promises.writeFile(n, t), !0);
  } catch (n) {
    return (console.error(`Failed to write file at ${e}:`, n), !1);
  }
}
function Lo(e) {
  return Ae.readJsonSync(e, { throws: !1 }) ?? void 0;
}
async function Ko(e) {
  try {
    return await Ae.readJson(e);
  } catch {
    return;
  }
}
function Xo(e, t, n = {}) {
  try {
    return (Ae.outputJsonSync(e, t, { spaces: n.spaces ?? 2 }), !0);
  } catch (r) {
    return (console.warn(`[File] writeJsonSafeSync failed: ${e}`, r), !1);
  }
}
async function Zo(e, t, n = {}) {
  try {
    return (await Ae.outputJson(e, t, { spaces: n.spaces ?? 2 }), !0);
  } catch (r) {
    return (console.warn(`[File] writeJsonSafe failed: ${e}`, r), !1);
  }
}
function ea() {
  (G.handle("file:open-dir", async (e, t) => $o(t)),
    G.handle("file:select-dir", async (e, t) => Fo(t)),
    G.handle("file:is-path-exists", async (e, t) => re(t)),
    G.handle("file:create-dir", async (e, t) => Co(t)),
    G.handle("file:get-clipboard-image", async () => Po()),
    G.handle("file:is-path-writable", async (e, t) => Do(t)),
    G.handle("file:is-dir-empty", async (e, t) => Io(t)),
    G.handle("file:write-file", async (e, t, n) => _o(t, n)));
}
var wn = ((e) => ((e.None = "none"), (e.iCreate = "icreate"), (e.launcher = "launcher"), e))(wn || {});
class ie extends $n {
  static instance;
  isInitialized = !1;
  initPromise = null;
  tdmConfig = null;
  constructor() {
    super();
  }
  static getInstance() {
    return (ie.instance || (ie.instance = new ie()), ie.instance);
  }
  async initialize() {
    if (!this.isInitialized)
      return this.initPromise
        ? this.initPromise
        : ((this.initPromise = this.doInitialize().finally(() => {
            this.initPromise = null;
          })),
          this.initPromise);
  }
  async doInitialize() {
    (console.log("[Config] doInitialize started"),
      await this.loadDBConfig(),
      console.log("[Config] doInitialize completed, setting isInitialized = true"),
      (this.isInitialized = !0));
  }
  initialized() {
    return this.isInitialized;
  }
  async destroy() {
    this.isInitialized = !1;
  }
  async loadDBConfig() {
    const t = qe.getDllPath("confs.db");
    if (!T.existsSync(t)) throw (console.error("Database file not found:", t), new Error("Database file not found"));
    try {
      const { params: n, isCollection: r, gameList: i } = await this.readConfsDB(t);
      (this.updateLauncherConfigFromDB(n),
        await this.updateGameConfigFromDB(n, r, i),
        this.updateLocalConfig(),
        this.validateConfig());
    } catch (n) {
      throw (
        console.error(`Failed to load config from database: ${JSON.stringify(n)}`),
        new Error("Failed to initialize config: " + n)
      );
    }
  }
  async readConfsDB(t, n) {
    if (!T.existsSync(t)) throw (console.error("Database file not found:", t), new Error("Database file not found"));
    const r = (
        await Fn(
          async () => {
            const { default: l } = await import("better-sqlite3");
            return { default: l };
          },
          [],
          import.meta.url,
        )
      ).default,
      i = new r(t),
      o = i.prepare("SELECT key, value FROM params").all(),
      a = {};
    for (const l of o) a[l.key] = l.value;
    if (n) return (i.close(), { params: a, isCollection: !1, gameList: [] });
    const h =
      i.prepare("SELECT count(*) as count FROM sqlite_master WHERE type='table' AND name='game_list'").get().count > 0;
    let c = [];
    return (
      h
        ? (c = i
            .prepare("SELECT * FROM game_list")
            .all()
            .map((m) => ({
              identify: { gameId: +m.game_id, channelId: +m.game_channel_id },
              isDefault: m.is_default === 1,
            })))
        : (c = [
            {
              identify: { gameId: parseInt(a.GameId || "0"), channelId: parseInt(a.GameHdiffChannelId || "0") },
              isDefault: !0,
            },
          ]),
      i.close(),
      { params: a, isCollection: h, gameList: c }
    );
  }
  validateConfig() {
    if (!this.serviceEndpoints?.launcherHost) throw new Error("Missing required service endpoints configuration");
    if (!this.gamesConfig) throw new Error("Missing required games configuration");
    for (const t of Object.values(this.gamesConfig))
      if (!t.gameId || !t.channelId) throw new Error("Missing required game configuration");
    if (!this.launcherConfig?.gameId || !this.launcherConfig?.channelId || !this.launcherConfig?.version)
      throw new Error("Missing required launcher configuration");
  }
  updateLauncherConfigFromDB(t) {
    (this.updateServiceEndpointsFromDB(t), this.updateLauncherBaseConfigFromDB(t));
  }
  updateLocalConfig() {
    ((this.liveConfig = {
      liveLinkGameCode: Me.live?.LiveLinkGameCode || "",
      liveLinkBiLiBindURL: Me.live?.liveLinkBiLiBindURL || "",
      liveLinkBiLiRealURL: "https://link.bilibili.com/p/center/index#/my-room/start-live",
    }),
      this.gameConfig && (this.gameConfig.windowKeyword = Me.game?.windowKeyword || ""));
  }
  updateServiceEndpointsFromDB(t) {
    if (!t.LauncherApiEndpoint) throw new Error("Missing required service endpoints in database config");
    let n = t.LauncherApiEndpoint;
    n.endsWith("/") || (n += "/");
    let r;
    (n.startsWith("http") ? (r = n.replace("http", "ws")) : ((r = "wss://" + n), (n = "https://" + n)),
      (this.serviceEndpoints = {
        launcherHost: n,
        roomSrv: n + "roomsrv",
        connectSrv: r + "ws",
        liveLinkSrv: "https://ql.livelink.qq.com",
        launcherSrv: n + "glauncher.LauncherSrv",
        esportSrv: n + "esportsrv",
        baseSrv: n + "basesrv",
        loginSrv: n + "loginsrv",
        loginGameSrv: n + "logingamesrv",
        channelSrv: n + "channelsrv",
      }));
  }
  async updateGameConfigFromDB(t, n, r) {
    if (((this.isCollection_ = n), n)) {
      const i = {};
      (await Promise.all(
        r.map(async (o) => {
          const a = qe.getDllPath(`confs.${o.identify.gameId}.${o.identify.channelId}.db`),
            { params: s } = await this.readConfsDB(a, o.identify),
            u = this.updateSigleGameConfigFromDB(s, o.isDefault);
          ((u.gameId = o.identify.gameId), (u.channelId = o.identify.channelId), (i[ot(o.identify)] = u));
        }),
      ),
        (this.gamesConfig = i));
    } else {
      const i = this.updateSigleGameConfigFromDB(t, !0);
      ((this.gameConfig = i), (this.gamesConfig = { [ot({ gameId: i.gameId, channelId: i.channelId })]: i }));
    }
  }
  updateSigleGameConfigFromDB(t, n) {
    const r = t.UseDMP2?.toLocaleLowerCase() === "true",
      i = !t.GameWeChatAppID,
      o = !t.GameQQAppID,
      a = [];
    if (t.OptionalGameStartArgs)
      try {
        const u = JSON.parse(t.OptionalGameStartArgs);
        if (Array.isArray(u)) for (const h of u) h.optional && h.args && a.push({ name: h.optional, args: h.args });
      } catch (u) {
        console.error("[config] Failed to parse OptionalGameStartArgs:", u);
      }
    return {
      gameId: parseInt(t.GameId || "0"),
      channelId: parseInt(r ? t.GameChannelId || "0" : t.GameHdiffChannelId || "0"),
      gameVersion: t.GameCurAppVersion || "",
      gameName: t.productName || "",
      gameExePath: t.GameExePath || "",
      gameStartArgs: t.GameStartArgs ? t.GameStartArgs.split(" ") : [],
      optionalGameStartArgs: a,
      gameExeProcessCurrentDirectory: t.GameExeProcessCurrentDirectory || "",
      wechatAppId: i ? t.LauncherWeChatAppID || "" : t.GameWeChatAppID || "",
      wechatRedirectUri: i ? t.LauncherWeChatRedirectURI || "" : t.GameWeChatRedirectURI || "",
      qqAppId: o ? t.LauncherQQAppID || "" : t.GameQQAppID || "",
      qqRedirectUri: o ? t.LauncherQQRedirectURI || "" : t.GameQQRedirectURI || "",
      isDefault: n,
      specialLauncherChannelId: parseInt(t.LauncherChannelId || "0"),
      setupProtocol: t.SetupProtocol || "",
      mapleTreeId: parseInt(t.MapleTreeId || "0", 10) || 0,
    };
  }
  updateLauncherBaseConfigFromDB(t) {
    if (!t.LauncherChannelId || !t.LauncherCurAppVersion)
      throw new Error("Missing required launcher config in database");
    ((this.launcherConfig = {
      gameId: parseInt(t.GameId || "0"),
      channelId: parseInt(t.LauncherChannelId),
      version: t.LauncherCurResourceVersion || "",
      launcherShortcutName: t.LauncherShortcutName || "",
      launcherInstallPathSuffix: t.LauncherInstallPathSuffix || "",
      env: t.Env || "",
      wechatAppId: t.LauncherWeChatAppID || "",
      wechatRedirectUri: t.LauncherWeChatRedirectURI || "",
      qqAppId: t.LauncherQQAppID || "",
      qqRedirectUri: t.LauncherQQRedirectURI || "",
      DMPServiceEnv: t.DMPServiceEnv || "",
      updateEnv: t.GameUpdateEnv || "",
      setupProtocol: t.SetupProtocol || "",
      gameCopyrightTips: t.LauncherGameCopyrightTips || "",
      ageRestrictionPopupContent: t.LauncherAgeRestrictionPopupContent || "",
      defaultStartGameAfterDownloadFinished:
        t.LauncherStartGameWhenDownloadFinished?.toLocaleLowerCase() === "true" || !1,
      gameDownloadMustLogin: t.LoginObtainInformation?.toLocaleLowerCase() === "true" || !1,
      uninstallSpecifyPath: t.UninstallSpecifyPath || "",
      oldGameKey: t.OldGameKey || "",
      launcherOversea: t.LauncherOversea?.toLocaleLowerCase() === "true" || !1,
      itopGameId: parseInt(t.ItopGameId || "0", 10) || 0,
      disableMainMicroAppResource: t.DisableMainMicroAppResource?.toLocaleLowerCase() === "true" || !1,
    }),
      (process.launcherConfig = this.launcherConfig));
  }
  getSerializedConfig() {
    return {
      serviceEndpoints: this.serviceEndpoints,
      gameConfig: this.gameConfig,
      launcherConfig: this.launcherConfig,
      liveConfig: this.liveConfig,
      isCollection: this.isCollection_,
      gamesConfig: this.gamesConfig ?? {},
    };
  }
  getTdmConfig() {
    try {
      if (this.tdmConfig) return this.tdmConfig;
      const t = qe.getDllPath("tdm.json"),
        n = Lo(t);
      return n ? ((this.tdmConfig = { appId: n.AppId, url: n.Url }), this.tdmConfig) : null;
    } catch (t) {
      return (console.error("Failed to read TDM config:", t), null);
    }
  }
  ipcRegister() {
    (G.handle("config:get-serialized-config", () => this.getSerializedConfig()),
      G.handle("config:get-tdm-config", () => this.getTdmConfig()));
  }
}
const ta = Object.defineProperty({ __proto__: null, Config: ie, WonderfulMomentSource: wn }, Symbol.toStringTag, {
  value: "Module",
});
export {
  Bo as A,
  Jo as B,
  ie as C,
  qo as D,
  ta as E,
  qe as P,
  bo as a,
  Mo as b,
  re as c,
  Lo as d,
  Bn as e,
  Ko as f,
  Qo as g,
  Ao as h,
  Yo as i,
  jo as j,
  Tn as k,
  Ae as l,
  De as m,
  Co as n,
  Vo as o,
  Gn as p,
  B as q,
  Wo as r,
  zo as s,
  Ho as t,
  Uo as u,
  Go as v,
  Zo as w,
  Nn as x,
  ea as y,
  Xo as z,
};
