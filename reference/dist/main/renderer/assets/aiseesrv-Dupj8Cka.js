import {
  l as kt,
  c0 as Ht,
  O as Ot,
  a6 as ht,
  aA as Vt,
  ag as mt,
  ah as qt,
  ai as Kt,
  C as A,
  aM as $t,
  c1 as Ut,
  X as jt,
  Y as zt,
  aq as Zt,
  aI as Gt,
  aJ as Yt,
} from "./tailwind-DQtP6n5j.js";
import { H as Ft, L as Jt, B as Wt } from "./basesrv-74goQQzz.js";
import { g as Qt } from "./service-cQURVrXX.js";
var Xt = Ht,
  te = Xt;
const lt = kt(te);
var ee = ((r) => (
  (r[(r.CosTypeNone = 0)] = "CosTypeNone"),
  (r[(r.CosTypeLauncherLog = 3)] = "CosTypeLauncherLog"),
  (r[(r.CosTypeVideoCenterTmp = 5)] = "CosTypeVideoCenterTmp"),
  (r[(r.CosTypeVideoCenter = 6)] = "CosTypeVideoCenter"),
  (r[(r.CosTypeHighlight = 7)] = "CosTypeHighlight"),
  r
))(ee || {});
class N {
  static instance = null;
  http;
  initPromise = null;
  cosCredentialRes = null;
  config = null;
  constructor() {}
  get credentialHost() {
    return this.cosCredentialRes?.cdn_host || null;
  }
  static async getInstance() {
    return (
      N.instance || ((N.instance = new N()), (N.instance.initPromise = N.instance.initialize())),
      await N.instance.initPromise,
      N.instance
    );
  }
  async initialize() {
    ((this.config = await Ot()),
      (this.http = new Ft({ baseURL: this.config.getServiceEndpoint("launcherSrv"), headerBuilder: new Jt(!1) })));
  }
  get cosConfig() {
    return {
      getTemporaryKey: async () => {
        if (!this.cosCredentialRes)
          return { tmp_secret_id: "", tmp_secret_key: "", session_token: "", start_time: "", expired_time: "" };
        const t = ht().format("YYYY-MM-DD"),
          e = `${new Date(this.cosCredentialRes.expired_time).getTime() / 1e3}`,
          i = `${new Date(this.cosCredentialRes.start_time).getTime() / 1e3}`,
          n = `${this.cosCredentialRes.dir.slice(0, this.cosCredentialRes.dir.lastIndexOf("/"))}/${t}`;
        return {
          region: this.cosCredentialRes.region,
          dir: n,
          bucket: this.cosCredentialRes.bucket,
          tmp_secret_id: this.cosCredentialRes.tmp_secret_id,
          tmp_secret_key: this.cosCredentialRes.tmp_secret_key,
          session_token: this.cosCredentialRes.session_token,
          expired_time: e,
          start_time: i,
        };
      },
    };
  }
  async md5(t) {
    return new Promise((e) => {
      const i = File.prototype.slice,
        n = 1024 * 1024 * 2,
        s = Math.ceil(t.size / n),
        o = new Vt.ArrayBuffer(),
        a = new FileReader();
      let h = 0;
      const f = () => {
        const l = h * n;
        let c = l + n;
        (c > t.size && (c = t.size), a.readAsArrayBuffer(i.call(t, l, c)));
      };
      ((a.onload = (l) => {
        if (!l.target || !l.target.result || typeof l.target.result == "string")
          return (console.error("Upload component md5 error", l), e(""));
        if ((o.append(l.target.result), h++, h < s)) f();
        else {
          const c = o.end();
          e(c);
        }
      }),
        (a.onerror = (l) => {
          (console.error("Upload component md5 error", l), e(""));
        }),
        f());
    });
  }
  async getTemporaryKey(t) {
    try {
      const e = t.transparentData || {},
        i = await this.http.post(t.api, e, void 0, void 0);
      return t.transformField ? t.transformField(i) : i;
    } catch (e) {
      return (console.error("[CosSrv] getTemporaryKey error:", e), null);
    }
  }
  async uploadFileCos(t, e, i) {
    let n = i;
    i || (n = await this.md5(e));
    const s = { ...t };
    let o = null;
    if (
      (s.getTemporaryKey && (o = await s.getTemporaryKey()),
      s.temporaryKeyConfigTransform && (o = await this.getTemporaryKey(s.temporaryKeyConfigTransform)),
      !o)
    )
      throw (console.error("Upload component get temporary key error"), new Error("get temporary key error"));
    s.cosClassInstance = lt;
    const a = this.getCos(s, o);
    return new Promise((h) => {
      a.putObject(
        { Bucket: o.bucket || t.bucket, Region: o.region || t.region, Key: `/${o.dir || t.dir}/${n}`, Body: e },
        (f, l) => {
          if (l && l.statusCode === 200) {
            if (!l.ETag || l.ETag.length < 2) {
              console.error("Upload component upload file cos error", l);
              return;
            }
            h({ key: l.ETag.substring(1, l.ETag.length - 1), url: l.Location });
          } else {
            console.error("Upload component upload file cos error", f);
            return;
          }
        },
      );
    });
  }
  getCos(t, e) {
    return new t.cosClassInstance({
      async getAuthorization(i, n) {
        try {
          n({
            TmpSecretId: e.tmp_secret_id,
            TmpSecretKey: e.tmp_secret_key,
            XCosSecurityToken: e.session_token,
            StartTime: e.start_time,
            ExpiredTime: e.expired_time,
          });
        } catch (s) {
          (console.error("Upload component getCos", s), n());
        }
      },
      Domain: this.cosCredentialRes?.host,
    });
  }
  async uploadFileToCos(t, e, i = !1, n = 3) {
    const s = await (await Wt.getInstance()).getCosCredential(n, i);
    if (s && typeof s != "number") this.cosCredentialRes = s;
    else return ((this.cosCredentialRes = null), null);
    const o = this.cosConfig,
      a = await this.uploadFileCos(o, t, e);
    return (console.log("upload client logs success res=>>>>>>>>>", JSON.stringify(a)), a);
  }
  async downloadFileFromCos(t, e, i) {
    console.log(`[CosSrv] downloadFileFromCos, cosFilePath: ${t}`);
    try {
      let n = null;
      const s = { ...this.cosConfig, ...i };
      if (
        (s.getTemporaryKey && (n = await s.getTemporaryKey()),
        s.temporaryKeyConfigTransform && (n = await this.getTemporaryKey(s.temporaryKeyConfigTransform)),
        !n)
      )
        return (
          console.error("[CosSrv] Failed to get temporary key for download"),
          { success: !1, error: "Failed to get temporary key" }
        );
      s.cosClassInstance = lt;
      const o = this.getCos(s, n),
        a = t.startsWith("/") ? t.substring(1) : t;
      return (
        console.log(`[CosSrv] Starting download from COS: ${a}`),
        new Promise((h) => {
          o.getObject(
            {
              Bucket: n.bucket || s.bucket,
              Region: n.region || s.region,
              Key: a,
              onProgress: (f) => {
                const l = { loaded: f.loaded, total: f.total, percent: Math.round((f.loaded / f.total) * 100) };
                (console.log(`[CosSrv] Download progress: ${l.percent}% (${l.loaded}/${l.total})`), e && e(l));
              },
            },
            (f, l) => {
              f
                ? (console.error("[CosSrv] Download failed:", f),
                  h({ success: !1, error: f.message || "Download failed" }))
                : (console.log(`[CosSrv] Download success, status: ${l.statusCode}`), h({ success: !0, data: l.Body }));
            },
          );
        })
      );
    } catch (n) {
      const s = n instanceof Error ? n.message : String(n);
      return (console.error("[CosSrv] downloadFileFromCos exception:", n), { success: !1, error: s });
    }
  }
  async checkCosFileExists(t, e) {
    console.log(`[CosSrv] checkCosFileExists, cosFilePath: ${t}`);
    try {
      let i = null;
      const n = { ...this.cosConfig, ...e };
      if (
        (n.getTemporaryKey && (i = await n.getTemporaryKey()),
        n.temporaryKeyConfigTransform && (i = await this.getTemporaryKey(n.temporaryKeyConfigTransform)),
        !i)
      )
        return (
          console.error("[CosSrv] Failed to get temporary key for check"),
          { exists: !1, error: "Failed to get temporary key" }
        );
      n.cosClassInstance = lt;
      const s = this.getCos(n, i),
        o = t.startsWith("/") ? t.substring(1) : t;
      return new Promise((a) => {
        s.headObject({ Bucket: i.bucket || n.bucket, Region: i.region || n.region, Key: o }, (h, f) => {
          if (h) (console.log(`[CosSrv] File does not exist: ${t}`), a({ exists: !1 }));
          else {
            const l = f.headers?.["content-length"] ? parseInt(f.headers["content-length"], 10) : void 0;
            (console.log(`[CosSrv] File exists: ${t}, size: ${l || "unknown"}`), a({ exists: !0, size: l }));
          }
        });
      });
    } catch (i) {
      return (console.error("[CosSrv] checkCosFileExists exception:", i), { exists: !1, error: String(i) });
    }
  }
  async post(t, e) {
    return this.http.post(t, e, this.launcherResponseHandler);
  }
  async launcherResponseHandler(t) {
    if (!t || t.ret === void 0) throw new mt(`launcher response error: ${JSON.stringify(t)}`, void 0, !0);
    if (t.ret === qt.Ok) return t.data;
    throw (
      Kt(t.ret),
      new mt(`Launcher response error: ret=${t.ret}, msg=${t.msg || "unknown"}`, t.msg || "服务异常，请稍后再试。", !0)
    );
  }
}
var ie = "0123456789abcdefghijklmnopqrstuvwxyz";
function M(r) {
  return ie.charAt(r);
}
function re(r, t) {
  return r & t;
}
function tt(r, t) {
  return r | t;
}
function St(r, t) {
  return r ^ t;
}
function wt(r, t) {
  return r & ~t;
}
function ne(r) {
  if (r == 0) return -1;
  var t = 0;
  return (
    r & 65535 || ((r >>= 16), (t += 16)),
    r & 255 || ((r >>= 8), (t += 8)),
    r & 15 || ((r >>= 4), (t += 4)),
    r & 3 || ((r >>= 2), (t += 2)),
    r & 1 || ++t,
    t
  );
}
function se(r) {
  for (var t = 0; r != 0;) ((r &= r - 1), ++t);
  return t;
}
var Z = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/",
  Nt = "=";
function Q(r) {
  var t,
    e,
    i = "";
  for (t = 0; t + 3 <= r.length; t += 3)
    ((e = parseInt(r.substring(t, t + 3), 16)), (i += Z.charAt(e >> 6) + Z.charAt(e & 63)));
  for (
    t + 1 == r.length
      ? ((e = parseInt(r.substring(t, t + 1), 16)), (i += Z.charAt(e << 2)))
      : t + 2 == r.length &&
        ((e = parseInt(r.substring(t, t + 2), 16)), (i += Z.charAt(e >> 2) + Z.charAt((e & 3) << 4)));
    (i.length & 3) > 0;
  )
    i += Nt;
  return i;
}
function Tt(r) {
  var t = "",
    e,
    i = 0,
    n = 0;
  for (e = 0; e < r.length && r.charAt(e) != Nt; ++e) {
    var s = Z.indexOf(r.charAt(e));
    s < 0 ||
      (i == 0
        ? ((t += M(s >> 2)), (n = s & 3), (i = 1))
        : i == 1
          ? ((t += M((n << 2) | (s >> 4))), (n = s & 15), (i = 2))
          : i == 2
            ? ((t += M(n)), (t += M(s >> 2)), (n = s & 3), (i = 3))
            : ((t += M((n << 2) | (s >> 4))), (t += M(s & 15)), (i = 0)));
  }
  return (i == 1 && (t += M(n << 2)), t);
}
var j,
  oe = {
    decode: function (r) {
      var t;
      if (j === void 0) {
        var e = "0123456789ABCDEF",
          i = ` \f
\r	 \u2028\u2029`;
        for (j = {}, t = 0; t < 16; ++t) j[e.charAt(t)] = t;
        for (e = e.toLowerCase(), t = 10; t < 16; ++t) j[e.charAt(t)] = t;
        for (t = 0; t < i.length; ++t) j[i.charAt(t)] = -1;
      }
      var n = [],
        s = 0,
        o = 0;
      for (t = 0; t < r.length; ++t) {
        var a = r.charAt(t);
        if (a == "=") break;
        if (((a = j[a]), a != -1)) {
          if (a === void 0) throw new Error("Illegal character at offset " + t);
          ((s |= a), ++o >= 2 ? ((n[n.length] = s), (s = 0), (o = 0)) : (s <<= 4));
        }
      }
      if (o) throw new Error("Hex encoding incomplete: 4 bits missing");
      return n;
    },
  },
  U,
  pt = {
    decode: function (r) {
      var t;
      if (U === void 0) {
        var e = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/",
          i = `= \f
\r	 \u2028\u2029`;
        for (U = Object.create(null), t = 0; t < 64; ++t) U[e.charAt(t)] = t;
        for (U["-"] = 62, U._ = 63, t = 0; t < i.length; ++t) U[i.charAt(t)] = -1;
      }
      var n = [],
        s = 0,
        o = 0;
      for (t = 0; t < r.length; ++t) {
        var a = r.charAt(t);
        if (a == "=") break;
        if (((a = U[a]), a != -1)) {
          if (a === void 0) throw new Error("Illegal character at offset " + t);
          ((s |= a),
            ++o >= 4
              ? ((n[n.length] = s >> 16), (n[n.length] = (s >> 8) & 255), (n[n.length] = s & 255), (s = 0), (o = 0))
              : (s <<= 6));
        }
      }
      switch (o) {
        case 1:
          throw new Error("Base64 encoding incomplete: at least 2 bits missing");
        case 2:
          n[n.length] = s >> 10;
          break;
        case 3:
          ((n[n.length] = s >> 16), (n[n.length] = (s >> 8) & 255));
          break;
      }
      return n;
    },
    re: /-----BEGIN [^-]+-----([A-Za-z0-9+\/=\s]+)-----END [^-]+-----|begin-base64[^\n]+\n([A-Za-z0-9+\/=\s]+)====/,
    unarmor: function (r) {
      var t = pt.re.exec(r);
      if (t)
        if (t[1]) r = t[1];
        else if (t[2]) r = t[2];
        else throw new Error("RegExp out of sync");
      return pt.decode(r);
    },
  },
  z = 1e13,
  W = (function () {
    function r(t) {
      this.buf = [+t || 0];
    }
    return (
      (r.prototype.mulAdd = function (t, e) {
        var i = this.buf,
          n = i.length,
          s,
          o;
        for (s = 0; s < n; ++s) ((o = i[s] * t + e), o < z ? (e = 0) : ((e = 0 | (o / z)), (o -= e * z)), (i[s] = o));
        e > 0 && (i[s] = e);
      }),
      (r.prototype.sub = function (t) {
        var e = this.buf,
          i = e.length,
          n,
          s;
        for (n = 0; n < i; ++n) ((s = e[n] - t), s < 0 ? ((s += z), (t = 1)) : (t = 0), (e[n] = s));
        for (; e[e.length - 1] === 0;) e.pop();
      }),
      (r.prototype.toString = function (t) {
        if ((t || 10) != 10) throw new Error("only base 10 is supported");
        for (var e = this.buf, i = e[e.length - 1].toString(), n = e.length - 2; n >= 0; --n)
          i += (z + e[n]).toString().substring(1);
        return i;
      }),
      (r.prototype.valueOf = function () {
        for (var t = this.buf, e = 0, i = t.length - 1; i >= 0; --i) e = e * z + t[i];
        return e;
      }),
      (r.prototype.simplify = function () {
        var t = this.buf;
        return t.length == 1 ? t[0] : this;
      }),
      r
    );
  })(),
  _t = "…",
  ae =
    /^(\d\d)(0[1-9]|1[0-2])(0[1-9]|[12]\d|3[01])([01]\d|2[0-3])(?:([0-5]\d)(?:([0-5]\d)(?:[.,](\d{1,3}))?)?)?(Z|[-+](?:[0]\d|1[0-2])([0-5]\d)?)?$/,
  he =
    /^(\d\d\d\d)(0[1-9]|1[0-2])(0[1-9]|[12]\d|3[01])([01]\d|2[0-3])(?:([0-5]\d)(?:([0-5]\d)(?:[.,](\d{1,3}))?)?)?(Z|[-+](?:[0]\d|1[0-2])([0-5]\d)?)?$/;
function G(r, t) {
  return (r.length > t && (r = r.substring(0, t) + _t), r);
}
var ct = (function () {
    function r(t, e) {
      ((this.hexDigits = "0123456789ABCDEF"),
        t instanceof r ? ((this.enc = t.enc), (this.pos = t.pos)) : ((this.enc = t), (this.pos = e)));
    }
    return (
      (r.prototype.get = function (t) {
        if ((t === void 0 && (t = this.pos++), t >= this.enc.length))
          throw new Error("Requesting byte offset ".concat(t, " on a stream of length ").concat(this.enc.length));
        return typeof this.enc == "string" ? this.enc.charCodeAt(t) : this.enc[t];
      }),
      (r.prototype.hexByte = function (t) {
        return this.hexDigits.charAt((t >> 4) & 15) + this.hexDigits.charAt(t & 15);
      }),
      (r.prototype.hexDump = function (t, e, i) {
        for (var n = "", s = t; s < e; ++s)
          if (((n += this.hexByte(this.get(s))), i !== !0))
            switch (s & 15) {
              case 7:
                n += "  ";
                break;
              case 15:
                n += `
`;
                break;
              default:
                n += " ";
            }
        return n;
      }),
      (r.prototype.isASCII = function (t, e) {
        for (var i = t; i < e; ++i) {
          var n = this.get(i);
          if (n < 32 || n > 176) return !1;
        }
        return !0;
      }),
      (r.prototype.parseStringISO = function (t, e) {
        for (var i = "", n = t; n < e; ++n) i += String.fromCharCode(this.get(n));
        return i;
      }),
      (r.prototype.parseStringUTF = function (t, e) {
        for (var i = "", n = t; n < e;) {
          var s = this.get(n++);
          s < 128
            ? (i += String.fromCharCode(s))
            : s > 191 && s < 224
              ? (i += String.fromCharCode(((s & 31) << 6) | (this.get(n++) & 63)))
              : (i += String.fromCharCode(((s & 15) << 12) | ((this.get(n++) & 63) << 6) | (this.get(n++) & 63)));
        }
        return i;
      }),
      (r.prototype.parseStringBMP = function (t, e) {
        for (var i = "", n, s, o = t; o < e;)
          ((n = this.get(o++)), (s = this.get(o++)), (i += String.fromCharCode((n << 8) | s)));
        return i;
      }),
      (r.prototype.parseTime = function (t, e, i) {
        var n = this.parseStringISO(t, e),
          s = (i ? ae : he).exec(n);
        return s
          ? (i && ((s[1] = +s[1]), (s[1] += +s[1] < 70 ? 2e3 : 1900)),
            (n = s[1] + "-" + s[2] + "-" + s[3] + " " + s[4]),
            s[5] && ((n += ":" + s[5]), s[6] && ((n += ":" + s[6]), s[7] && (n += "." + s[7]))),
            s[8] && ((n += " UTC"), s[8] != "Z" && ((n += s[8]), s[9] && (n += ":" + s[9]))),
            n)
          : "Unrecognized time: " + n;
      }),
      (r.prototype.parseInteger = function (t, e) {
        for (var i = this.get(t), n = i > 127, s = n ? 255 : 0, o, a = ""; i == s && ++t < e;) i = this.get(t);
        if (((o = e - t), o === 0)) return n ? -1 : 0;
        if (o > 4) {
          for (a = i, o <<= 3; !((+a ^ s) & 128);) ((a = +a << 1), --o);
          a =
            "(" +
            o +
            ` bit)
`;
        }
        n && (i = i - 256);
        for (var h = new W(i), f = t + 1; f < e; ++f) h.mulAdd(256, this.get(f));
        return a + h.toString();
      }),
      (r.prototype.parseBitString = function (t, e, i) {
        for (
          var n = this.get(t),
            s = ((e - t - 1) << 3) - n,
            o =
              "(" +
              s +
              ` bit)
`,
            a = "",
            h = t + 1;
          h < e;
          ++h
        ) {
          for (var f = this.get(h), l = h == e - 1 ? n : 0, c = 7; c >= l; --c) a += (f >> c) & 1 ? "1" : "0";
          if (a.length > i) return o + G(a, i);
        }
        return o + a;
      }),
      (r.prototype.parseOctetString = function (t, e, i) {
        if (this.isASCII(t, e)) return G(this.parseStringISO(t, e), i);
        var n = e - t,
          s =
            "(" +
            n +
            ` byte)
`;
        ((i /= 2), n > i && (e = t + i));
        for (var o = t; o < e; ++o) s += this.hexByte(this.get(o));
        return (n > i && (s += _t), s);
      }),
      (r.prototype.parseOID = function (t, e, i) {
        for (var n = "", s = new W(), o = 0, a = t; a < e; ++a) {
          var h = this.get(a);
          if ((s.mulAdd(128, h & 127), (o += 7), !(h & 128))) {
            if (n === "")
              if (((s = s.simplify()), s instanceof W)) (s.sub(80), (n = "2." + s.toString()));
              else {
                var f = s < 80 ? (s < 40 ? 0 : 1) : 2;
                n = f + "." + (s - f * 40);
              }
            else n += "." + s.toString();
            if (n.length > i) return G(n, i);
            ((s = new W()), (o = 0));
          }
        }
        return (o > 0 && (n += ".incomplete"), n);
      }),
      r
    );
  })(),
  ue = (function () {
    function r(t, e, i, n, s) {
      if (!(n instanceof bt)) throw new Error("Invalid tag value.");
      ((this.stream = t), (this.header = e), (this.length = i), (this.tag = n), (this.sub = s));
    }
    return (
      (r.prototype.typeName = function () {
        switch (this.tag.tagClass) {
          case 0:
            switch (this.tag.tagNumber) {
              case 0:
                return "EOC";
              case 1:
                return "BOOLEAN";
              case 2:
                return "INTEGER";
              case 3:
                return "BIT_STRING";
              case 4:
                return "OCTET_STRING";
              case 5:
                return "NULL";
              case 6:
                return "OBJECT_IDENTIFIER";
              case 7:
                return "ObjectDescriptor";
              case 8:
                return "EXTERNAL";
              case 9:
                return "REAL";
              case 10:
                return "ENUMERATED";
              case 11:
                return "EMBEDDED_PDV";
              case 12:
                return "UTF8String";
              case 16:
                return "SEQUENCE";
              case 17:
                return "SET";
              case 18:
                return "NumericString";
              case 19:
                return "PrintableString";
              case 20:
                return "TeletexString";
              case 21:
                return "VideotexString";
              case 22:
                return "IA5String";
              case 23:
                return "UTCTime";
              case 24:
                return "GeneralizedTime";
              case 25:
                return "GraphicString";
              case 26:
                return "VisibleString";
              case 27:
                return "GeneralString";
              case 28:
                return "UniversalString";
              case 30:
                return "BMPString";
            }
            return "Universal_" + this.tag.tagNumber.toString();
          case 1:
            return "Application_" + this.tag.tagNumber.toString();
          case 2:
            return "[" + this.tag.tagNumber.toString() + "]";
          case 3:
            return "Private_" + this.tag.tagNumber.toString();
        }
      }),
      (r.prototype.content = function (t) {
        if (this.tag === void 0) return null;
        t === void 0 && (t = 1 / 0);
        var e = this.posContent(),
          i = Math.abs(this.length);
        if (!this.tag.isUniversal())
          return this.sub !== null ? "(" + this.sub.length + " elem)" : this.stream.parseOctetString(e, e + i, t);
        switch (this.tag.tagNumber) {
          case 1:
            return this.stream.get(e) === 0 ? "false" : "true";
          case 2:
            return this.stream.parseInteger(e, e + i);
          case 3:
            return this.sub ? "(" + this.sub.length + " elem)" : this.stream.parseBitString(e, e + i, t);
          case 4:
            return this.sub ? "(" + this.sub.length + " elem)" : this.stream.parseOctetString(e, e + i, t);
          case 6:
            return this.stream.parseOID(e, e + i, t);
          case 16:
          case 17:
            return this.sub !== null ? "(" + this.sub.length + " elem)" : "(no elem)";
          case 12:
            return G(this.stream.parseStringUTF(e, e + i), t);
          case 18:
          case 19:
          case 20:
          case 21:
          case 22:
          case 26:
            return G(this.stream.parseStringISO(e, e + i), t);
          case 30:
            return G(this.stream.parseStringBMP(e, e + i), t);
          case 23:
          case 24:
            return this.stream.parseTime(e, e + i, this.tag.tagNumber == 23);
        }
        return null;
      }),
      (r.prototype.toString = function () {
        return (
          this.typeName() +
          "@" +
          this.stream.pos +
          "[header:" +
          this.header +
          ",length:" +
          this.length +
          ",sub:" +
          (this.sub === null ? "null" : this.sub.length) +
          "]"
        );
      }),
      (r.prototype.toPrettyString = function (t) {
        t === void 0 && (t = "");
        var e = t + this.typeName() + " @" + this.stream.pos;
        if (
          (this.length >= 0 && (e += "+"),
          (e += this.length),
          this.tag.tagConstructed
            ? (e += " (constructed)")
            : this.tag.isUniversal() &&
              (this.tag.tagNumber == 3 || this.tag.tagNumber == 4) &&
              this.sub !== null &&
              (e += " (encapsulates)"),
          (e += `
`),
          this.sub !== null)
        ) {
          t += "  ";
          for (var i = 0, n = this.sub.length; i < n; ++i) e += this.sub[i].toPrettyString(t);
        }
        return e;
      }),
      (r.prototype.posStart = function () {
        return this.stream.pos;
      }),
      (r.prototype.posContent = function () {
        return this.stream.pos + this.header;
      }),
      (r.prototype.posEnd = function () {
        return this.stream.pos + this.header + Math.abs(this.length);
      }),
      (r.prototype.toHexString = function () {
        return this.stream.hexDump(this.posStart(), this.posEnd(), !0);
      }),
      (r.decodeLength = function (t) {
        var e = t.get(),
          i = e & 127;
        if (i == e) return i;
        if (i > 6) throw new Error("Length over 48 bits not supported at position " + (t.pos - 1));
        if (i === 0) return null;
        e = 0;
        for (var n = 0; n < i; ++n) e = e * 256 + t.get();
        return e;
      }),
      (r.prototype.getHexStringValue = function () {
        var t = this.toHexString(),
          e = this.header * 2,
          i = this.length * 2;
        return t.substring(e, e + i);
      }),
      (r.decode = function (t) {
        var e;
        t instanceof ct ? (e = t) : (e = new ct(t, 0));
        var i = new ct(e),
          n = new bt(e),
          s = r.decodeLength(e),
          o = e.pos,
          a = o - i.pos,
          h = null,
          f = function () {
            var c = [];
            if (s !== null) {
              for (var v = o + s; e.pos < v;) c[c.length] = r.decode(e);
              if (e.pos != v) throw new Error("Content size is not correct for container starting at offset " + o);
            } else
              try {
                for (;;) {
                  var d = r.decode(e);
                  if (d.tag.isEOC()) break;
                  c[c.length] = d;
                }
                s = o - e.pos;
              } catch (m) {
                throw new Error("Exception while decoding undefined length content: " + m);
              }
            return c;
          };
        if (n.tagConstructed) h = f();
        else if (n.isUniversal() && (n.tagNumber == 3 || n.tagNumber == 4))
          try {
            if (n.tagNumber == 3 && e.get() != 0) throw new Error("BIT STRINGs with unused bits cannot encapsulate.");
            h = f();
            for (var l = 0; l < h.length; ++l)
              if (h[l].tag.isEOC()) throw new Error("EOC is not supposed to be actual content.");
          } catch {
            h = null;
          }
        if (h === null) {
          if (s === null) throw new Error("We can't skip over an invalid tag with undefined length at offset " + o);
          e.pos = o + Math.abs(s);
        }
        return new r(i, a, s, n, h);
      }),
      r
    );
  })(),
  bt = (function () {
    function r(t) {
      var e = t.get();
      if (
        ((this.tagClass = e >> 6),
        (this.tagConstructed = (e & 32) !== 0),
        (this.tagNumber = e & 31),
        this.tagNumber == 31)
      ) {
        var i = new W();
        do ((e = t.get()), i.mulAdd(128, e & 127));
        while (e & 128);
        this.tagNumber = i.simplify();
      }
    }
    return (
      (r.prototype.isUniversal = function () {
        return this.tagClass === 0;
      }),
      (r.prototype.isEOC = function () {
        return this.tagClass === 0 && this.tagNumber === 0;
      }),
      r
    );
  })(),
  $,
  fe = 0xdeadbeefcafe,
  Et = (fe & 16777215) == 15715070,
  x = [
    2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59, 61, 67, 71, 73, 79, 83, 89, 97, 101, 103, 107, 109,
    113, 127, 131, 137, 139, 149, 151, 157, 163, 167, 173, 179, 181, 191, 193, 197, 199, 211, 223, 227, 229, 233, 239,
    241, 251, 257, 263, 269, 271, 277, 281, 283, 293, 307, 311, 313, 317, 331, 337, 347, 349, 353, 359, 367, 373, 379,
    383, 389, 397, 401, 409, 419, 421, 431, 433, 439, 443, 449, 457, 461, 463, 467, 479, 487, 491, 499, 503, 509, 521,
    523, 541, 547, 557, 563, 569, 571, 577, 587, 593, 599, 601, 607, 613, 617, 619, 631, 641, 643, 647, 653, 659, 661,
    673, 677, 683, 691, 701, 709, 719, 727, 733, 739, 743, 751, 757, 761, 769, 773, 787, 797, 809, 811, 821, 823, 827,
    829, 839, 853, 857, 859, 863, 877, 881, 883, 887, 907, 911, 919, 929, 937, 941, 947, 953, 967, 971, 977, 983, 991,
    997,
  ],
  le = (1 << 26) / x[x.length - 1],
  p = (function () {
    function r(t, e, i) {
      t != null &&
        (typeof t == "number"
          ? this.fromNumber(t, e, i)
          : e == null && typeof t != "string"
            ? this.fromString(t, 256)
            : this.fromString(t, e));
    }
    return (
      (r.prototype.toString = function (t) {
        if (this.s < 0) return "-" + this.negate().toString(t);
        var e;
        if (t == 16) e = 4;
        else if (t == 8) e = 3;
        else if (t == 2) e = 1;
        else if (t == 32) e = 5;
        else if (t == 4) e = 2;
        else return this.toRadix(t);
        var i = (1 << e) - 1,
          n,
          s = !1,
          o = "",
          a = this.t,
          h = this.DB - ((a * this.DB) % e);
        if (a-- > 0)
          for (h < this.DB && (n = this[a] >> h) > 0 && ((s = !0), (o = M(n))); a >= 0;)
            (h < e
              ? ((n = (this[a] & ((1 << h) - 1)) << (e - h)), (n |= this[--a] >> (h += this.DB - e)))
              : ((n = (this[a] >> (h -= e)) & i), h <= 0 && ((h += this.DB), --a)),
              n > 0 && (s = !0),
              s && (o += M(n)));
        return s ? o : "0";
      }),
      (r.prototype.negate = function () {
        var t = y();
        return (r.ZERO.subTo(this, t), t);
      }),
      (r.prototype.abs = function () {
        return this.s < 0 ? this.negate() : this;
      }),
      (r.prototype.compareTo = function (t) {
        var e = this.s - t.s;
        if (e != 0) return e;
        var i = this.t;
        if (((e = i - t.t), e != 0)) return this.s < 0 ? -e : e;
        for (; --i >= 0;) if ((e = this[i] - t[i]) != 0) return e;
        return 0;
      }),
      (r.prototype.bitLength = function () {
        return this.t <= 0 ? 0 : this.DB * (this.t - 1) + et(this[this.t - 1] ^ (this.s & this.DM));
      }),
      (r.prototype.mod = function (t) {
        var e = y();
        return (this.abs().divRemTo(t, null, e), this.s < 0 && e.compareTo(r.ZERO) > 0 && t.subTo(e, e), e);
      }),
      (r.prototype.modPowInt = function (t, e) {
        var i;
        return (t < 256 || e.isEven() ? (i = new Dt(e)) : (i = new xt(e)), this.exp(t, i));
      }),
      (r.prototype.clone = function () {
        var t = y();
        return (this.copyTo(t), t);
      }),
      (r.prototype.intValue = function () {
        if (this.s < 0) {
          if (this.t == 1) return this[0] - this.DV;
          if (this.t == 0) return -1;
        } else {
          if (this.t == 1) return this[0];
          if (this.t == 0) return 0;
        }
        return ((this[1] & ((1 << (32 - this.DB)) - 1)) << this.DB) | this[0];
      }),
      (r.prototype.byteValue = function () {
        return this.t == 0 ? this.s : (this[0] << 24) >> 24;
      }),
      (r.prototype.shortValue = function () {
        return this.t == 0 ? this.s : (this[0] << 16) >> 16;
      }),
      (r.prototype.signum = function () {
        return this.s < 0 ? -1 : this.t <= 0 || (this.t == 1 && this[0] <= 0) ? 0 : 1;
      }),
      (r.prototype.toByteArray = function () {
        var t = this.t,
          e = [];
        e[0] = this.s;
        var i = this.DB - ((t * this.DB) % 8),
          n,
          s = 0;
        if (t-- > 0)
          for (
            i < this.DB && (n = this[t] >> i) != (this.s & this.DM) >> i && (e[s++] = n | (this.s << (this.DB - i)));
            t >= 0;
          )
            (i < 8
              ? ((n = (this[t] & ((1 << i) - 1)) << (8 - i)), (n |= this[--t] >> (i += this.DB - 8)))
              : ((n = (this[t] >> (i -= 8)) & 255), i <= 0 && ((i += this.DB), --t)),
              n & 128 && (n |= -256),
              s == 0 && (this.s & 128) != (n & 128) && ++s,
              (s > 0 || n != this.s) && (e[s++] = n));
        return e;
      }),
      (r.prototype.equals = function (t) {
        return this.compareTo(t) == 0;
      }),
      (r.prototype.min = function (t) {
        return this.compareTo(t) < 0 ? this : t;
      }),
      (r.prototype.max = function (t) {
        return this.compareTo(t) > 0 ? this : t;
      }),
      (r.prototype.and = function (t) {
        var e = y();
        return (this.bitwiseTo(t, re, e), e);
      }),
      (r.prototype.or = function (t) {
        var e = y();
        return (this.bitwiseTo(t, tt, e), e);
      }),
      (r.prototype.xor = function (t) {
        var e = y();
        return (this.bitwiseTo(t, St, e), e);
      }),
      (r.prototype.andNot = function (t) {
        var e = y();
        return (this.bitwiseTo(t, wt, e), e);
      }),
      (r.prototype.not = function () {
        for (var t = y(), e = 0; e < this.t; ++e) t[e] = this.DM & ~this[e];
        return ((t.t = this.t), (t.s = ~this.s), t);
      }),
      (r.prototype.shiftLeft = function (t) {
        var e = y();
        return (t < 0 ? this.rShiftTo(-t, e) : this.lShiftTo(t, e), e);
      }),
      (r.prototype.shiftRight = function (t) {
        var e = y();
        return (t < 0 ? this.lShiftTo(-t, e) : this.rShiftTo(t, e), e);
      }),
      (r.prototype.getLowestSetBit = function () {
        for (var t = 0; t < this.t; ++t) if (this[t] != 0) return t * this.DB + ne(this[t]);
        return this.s < 0 ? this.t * this.DB : -1;
      }),
      (r.prototype.bitCount = function () {
        for (var t = 0, e = this.s & this.DM, i = 0; i < this.t; ++i) t += se(this[i] ^ e);
        return t;
      }),
      (r.prototype.testBit = function (t) {
        var e = Math.floor(t / this.DB);
        return e >= this.t ? this.s != 0 : (this[e] & (1 << (t % this.DB))) != 0;
      }),
      (r.prototype.setBit = function (t) {
        return this.changeBit(t, tt);
      }),
      (r.prototype.clearBit = function (t) {
        return this.changeBit(t, wt);
      }),
      (r.prototype.flipBit = function (t) {
        return this.changeBit(t, St);
      }),
      (r.prototype.add = function (t) {
        var e = y();
        return (this.addTo(t, e), e);
      }),
      (r.prototype.subtract = function (t) {
        var e = y();
        return (this.subTo(t, e), e);
      }),
      (r.prototype.multiply = function (t) {
        var e = y();
        return (this.multiplyTo(t, e), e);
      }),
      (r.prototype.divide = function (t) {
        var e = y();
        return (this.divRemTo(t, e, null), e);
      }),
      (r.prototype.remainder = function (t) {
        var e = y();
        return (this.divRemTo(t, null, e), e);
      }),
      (r.prototype.divideAndRemainder = function (t) {
        var e = y(),
          i = y();
        return (this.divRemTo(t, e, i), [e, i]);
      }),
      (r.prototype.modPow = function (t, e) {
        var i = t.bitLength(),
          n,
          s = q(1),
          o;
        if (i <= 0) return s;
        (i < 18 ? (n = 1) : i < 48 ? (n = 3) : i < 144 ? (n = 4) : i < 768 ? (n = 5) : (n = 6),
          i < 8 ? (o = new Dt(e)) : e.isEven() ? (o = new ge(e)) : (o = new xt(e)));
        var a = [],
          h = 3,
          f = n - 1,
          l = (1 << n) - 1;
        if (((a[1] = o.convert(this)), n > 1)) {
          var c = y();
          for (o.sqrTo(a[1], c); h <= l;) ((a[h] = y()), o.mulTo(c, a[h - 2], a[h]), (h += 2));
        }
        var v = t.t - 1,
          d,
          m = !0,
          S = y(),
          b;
        for (i = et(t[v]) - 1; v >= 0;) {
          for (
            i >= f
              ? (d = (t[v] >> (i - f)) & l)
              : ((d = (t[v] & ((1 << (i + 1)) - 1)) << (f - i)), v > 0 && (d |= t[v - 1] >> (this.DB + i - f))),
              h = n;
            !(d & 1);
          )
            ((d >>= 1), --h);
          if (((i -= h) < 0 && ((i += this.DB), --v), m)) (a[d].copyTo(s), (m = !1));
          else {
            for (; h > 1;) (o.sqrTo(s, S), o.sqrTo(S, s), (h -= 2));
            (h > 0 ? o.sqrTo(s, S) : ((b = s), (s = S), (S = b)), o.mulTo(S, a[d], s));
          }
          for (; v >= 0 && !(t[v] & (1 << i));)
            (o.sqrTo(s, S), (b = s), (s = S), (S = b), --i < 0 && ((i = this.DB - 1), --v));
        }
        return o.revert(s);
      }),
      (r.prototype.modInverse = function (t) {
        var e = t.isEven();
        if ((this.isEven() && e) || t.signum() == 0) return r.ZERO;
        for (var i = t.clone(), n = this.clone(), s = q(1), o = q(0), a = q(0), h = q(1); i.signum() != 0;) {
          for (; i.isEven();)
            (i.rShiftTo(1, i),
              e
                ? ((!s.isEven() || !o.isEven()) && (s.addTo(this, s), o.subTo(t, o)), s.rShiftTo(1, s))
                : o.isEven() || o.subTo(t, o),
              o.rShiftTo(1, o));
          for (; n.isEven();)
            (n.rShiftTo(1, n),
              e
                ? ((!a.isEven() || !h.isEven()) && (a.addTo(this, a), h.subTo(t, h)), a.rShiftTo(1, a))
                : h.isEven() || h.subTo(t, h),
              h.rShiftTo(1, h));
          i.compareTo(n) >= 0
            ? (i.subTo(n, i), e && s.subTo(a, s), o.subTo(h, o))
            : (n.subTo(i, n), e && a.subTo(s, a), h.subTo(o, h));
        }
        if (n.compareTo(r.ONE) != 0) return r.ZERO;
        if (h.compareTo(t) >= 0) return h.subtract(t);
        if (h.signum() < 0) h.addTo(t, h);
        else return h;
        return h.signum() < 0 ? h.add(t) : h;
      }),
      (r.prototype.pow = function (t) {
        return this.exp(t, new ce());
      }),
      (r.prototype.gcd = function (t) {
        var e = this.s < 0 ? this.negate() : this.clone(),
          i = t.s < 0 ? t.negate() : t.clone();
        if (e.compareTo(i) < 0) {
          var n = e;
          ((e = i), (i = n));
        }
        var s = e.getLowestSetBit(),
          o = i.getLowestSetBit();
        if (o < 0) return e;
        for (s < o && (o = s), o > 0 && (e.rShiftTo(o, e), i.rShiftTo(o, i)); e.signum() > 0;)
          ((s = e.getLowestSetBit()) > 0 && e.rShiftTo(s, e),
            (s = i.getLowestSetBit()) > 0 && i.rShiftTo(s, i),
            e.compareTo(i) >= 0 ? (e.subTo(i, e), e.rShiftTo(1, e)) : (i.subTo(e, i), i.rShiftTo(1, i)));
        return (o > 0 && i.lShiftTo(o, i), i);
      }),
      (r.prototype.isProbablePrime = function (t) {
        var e,
          i = this.abs();
        if (i.t == 1 && i[0] <= x[x.length - 1]) {
          for (e = 0; e < x.length; ++e) if (i[0] == x[e]) return !0;
          return !1;
        }
        if (i.isEven()) return !1;
        for (e = 1; e < x.length;) {
          for (var n = x[e], s = e + 1; s < x.length && n < le;) n *= x[s++];
          for (n = i.modInt(n); e < s;) if (n % x[e++] == 0) return !1;
        }
        return i.millerRabin(t);
      }),
      (r.prototype.copyTo = function (t) {
        for (var e = this.t - 1; e >= 0; --e) t[e] = this[e];
        ((t.t = this.t), (t.s = this.s));
      }),
      (r.prototype.fromInt = function (t) {
        ((this.t = 1),
          (this.s = t < 0 ? -1 : 0),
          t > 0 ? (this[0] = t) : t < -1 ? (this[0] = t + this.DV) : (this.t = 0));
      }),
      (r.prototype.fromString = function (t, e) {
        var i;
        if (e == 16) i = 4;
        else if (e == 8) i = 3;
        else if (e == 256) i = 8;
        else if (e == 2) i = 1;
        else if (e == 32) i = 5;
        else if (e == 4) i = 2;
        else {
          this.fromRadix(t, e);
          return;
        }
        ((this.t = 0), (this.s = 0));
        for (var n = t.length, s = !1, o = 0; --n >= 0;) {
          var a = i == 8 ? +t[n] & 255 : At(t, n);
          if (a < 0) {
            t.charAt(n) == "-" && (s = !0);
            continue;
          }
          ((s = !1),
            o == 0
              ? (this[this.t++] = a)
              : o + i > this.DB
                ? ((this[this.t - 1] |= (a & ((1 << (this.DB - o)) - 1)) << o), (this[this.t++] = a >> (this.DB - o)))
                : (this[this.t - 1] |= a << o),
            (o += i),
            o >= this.DB && (o -= this.DB));
        }
        (i == 8 && +t[0] & 128 && ((this.s = -1), o > 0 && (this[this.t - 1] |= ((1 << (this.DB - o)) - 1) << o)),
          this.clamp(),
          s && r.ZERO.subTo(this, this));
      }),
      (r.prototype.clamp = function () {
        for (var t = this.s & this.DM; this.t > 0 && this[this.t - 1] == t;) --this.t;
      }),
      (r.prototype.dlShiftTo = function (t, e) {
        var i;
        for (i = this.t - 1; i >= 0; --i) e[i + t] = this[i];
        for (i = t - 1; i >= 0; --i) e[i] = 0;
        ((e.t = this.t + t), (e.s = this.s));
      }),
      (r.prototype.drShiftTo = function (t, e) {
        for (var i = t; i < this.t; ++i) e[i - t] = this[i];
        ((e.t = Math.max(this.t - t, 0)), (e.s = this.s));
      }),
      (r.prototype.lShiftTo = function (t, e) {
        for (
          var i = t % this.DB,
            n = this.DB - i,
            s = (1 << n) - 1,
            o = Math.floor(t / this.DB),
            a = (this.s << i) & this.DM,
            h = this.t - 1;
          h >= 0;
          --h
        )
          ((e[h + o + 1] = (this[h] >> n) | a), (a = (this[h] & s) << i));
        for (var h = o - 1; h >= 0; --h) e[h] = 0;
        ((e[o] = a), (e.t = this.t + o + 1), (e.s = this.s), e.clamp());
      }),
      (r.prototype.rShiftTo = function (t, e) {
        e.s = this.s;
        var i = Math.floor(t / this.DB);
        if (i >= this.t) {
          e.t = 0;
          return;
        }
        var n = t % this.DB,
          s = this.DB - n,
          o = (1 << n) - 1;
        e[0] = this[i] >> n;
        for (var a = i + 1; a < this.t; ++a) ((e[a - i - 1] |= (this[a] & o) << s), (e[a - i] = this[a] >> n));
        (n > 0 && (e[this.t - i - 1] |= (this.s & o) << s), (e.t = this.t - i), e.clamp());
      }),
      (r.prototype.subTo = function (t, e) {
        for (var i = 0, n = 0, s = Math.min(t.t, this.t); i < s;)
          ((n += this[i] - t[i]), (e[i++] = n & this.DM), (n >>= this.DB));
        if (t.t < this.t) {
          for (n -= t.s; i < this.t;) ((n += this[i]), (e[i++] = n & this.DM), (n >>= this.DB));
          n += this.s;
        } else {
          for (n += this.s; i < t.t;) ((n -= t[i]), (e[i++] = n & this.DM), (n >>= this.DB));
          n -= t.s;
        }
        ((e.s = n < 0 ? -1 : 0), n < -1 ? (e[i++] = this.DV + n) : n > 0 && (e[i++] = n), (e.t = i), e.clamp());
      }),
      (r.prototype.multiplyTo = function (t, e) {
        var i = this.abs(),
          n = t.abs(),
          s = i.t;
        for (e.t = s + n.t; --s >= 0;) e[s] = 0;
        for (s = 0; s < n.t; ++s) e[s + i.t] = i.am(0, n[s], e, s, 0, i.t);
        ((e.s = 0), e.clamp(), this.s != t.s && r.ZERO.subTo(e, e));
      }),
      (r.prototype.squareTo = function (t) {
        for (var e = this.abs(), i = (t.t = 2 * e.t); --i >= 0;) t[i] = 0;
        for (i = 0; i < e.t - 1; ++i) {
          var n = e.am(i, e[i], t, 2 * i, 0, 1);
          (t[i + e.t] += e.am(i + 1, 2 * e[i], t, 2 * i + 1, n, e.t - i - 1)) >= e.DV &&
            ((t[i + e.t] -= e.DV), (t[i + e.t + 1] = 1));
        }
        (t.t > 0 && (t[t.t - 1] += e.am(i, e[i], t, 2 * i, 0, 1)), (t.s = 0), t.clamp());
      }),
      (r.prototype.divRemTo = function (t, e, i) {
        var n = t.abs();
        if (!(n.t <= 0)) {
          var s = this.abs();
          if (s.t < n.t) {
            (e?.fromInt(0), i != null && this.copyTo(i));
            return;
          }
          i == null && (i = y());
          var o = y(),
            a = this.s,
            h = t.s,
            f = this.DB - et(n[n.t - 1]);
          f > 0 ? (n.lShiftTo(f, o), s.lShiftTo(f, i)) : (n.copyTo(o), s.copyTo(i));
          var l = o.t,
            c = o[l - 1];
          if (c != 0) {
            var v = c * (1 << this.F1) + (l > 1 ? o[l - 2] >> this.F2 : 0),
              d = this.FV / v,
              m = (1 << this.F1) / v,
              S = 1 << this.F2,
              b = i.t,
              O = b - l,
              R = e ?? y();
            for (
              o.dlShiftTo(O, R),
                i.compareTo(R) >= 0 && ((i[i.t++] = 1), i.subTo(R, i)),
                r.ONE.dlShiftTo(l, R),
                R.subTo(o, o);
              o.t < l;
            )
              o[o.t++] = 0;
            for (; --O >= 0;) {
              var L = i[--b] == c ? this.DM : Math.floor(i[b] * d + (i[b - 1] + S) * m);
              if ((i[b] += o.am(0, L, i, O, 0, l)) < L)
                for (o.dlShiftTo(O, R), i.subTo(R, i); i[b] < --L;) i.subTo(R, i);
            }
            (e != null && (i.drShiftTo(l, e), a != h && r.ZERO.subTo(e, e)),
              (i.t = l),
              i.clamp(),
              f > 0 && i.rShiftTo(f, i),
              a < 0 && r.ZERO.subTo(i, i));
          }
        }
      }),
      (r.prototype.invDigit = function () {
        if (this.t < 1) return 0;
        var t = this[0];
        if (!(t & 1)) return 0;
        var e = t & 3;
        return (
          (e = (e * (2 - (t & 15) * e)) & 15),
          (e = (e * (2 - (t & 255) * e)) & 255),
          (e = (e * (2 - (((t & 65535) * e) & 65535))) & 65535),
          (e = (e * (2 - ((t * e) % this.DV))) % this.DV),
          e > 0 ? this.DV - e : -e
        );
      }),
      (r.prototype.isEven = function () {
        return (this.t > 0 ? this[0] & 1 : this.s) == 0;
      }),
      (r.prototype.exp = function (t, e) {
        if (t > 4294967295 || t < 1) return r.ONE;
        var i = y(),
          n = y(),
          s = e.convert(this),
          o = et(t) - 1;
        for (s.copyTo(i); --o >= 0;)
          if ((e.sqrTo(i, n), (t & (1 << o)) > 0)) e.mulTo(n, s, i);
          else {
            var a = i;
            ((i = n), (n = a));
          }
        return e.revert(i);
      }),
      (r.prototype.chunkSize = function (t) {
        return Math.floor((Math.LN2 * this.DB) / Math.log(t));
      }),
      (r.prototype.toRadix = function (t) {
        if ((t == null && (t = 10), this.signum() == 0 || t < 2 || t > 36)) return "0";
        var e = this.chunkSize(t),
          i = Math.pow(t, e),
          n = q(i),
          s = y(),
          o = y(),
          a = "";
        for (this.divRemTo(n, s, o); s.signum() > 0;)
          ((a = (i + o.intValue()).toString(t).substring(1) + a), s.divRemTo(n, s, o));
        return o.intValue().toString(t) + a;
      }),
      (r.prototype.fromRadix = function (t, e) {
        (this.fromInt(0), e == null && (e = 10));
        for (var i = this.chunkSize(e), n = Math.pow(e, i), s = !1, o = 0, a = 0, h = 0; h < t.length; ++h) {
          var f = At(t, h);
          if (f < 0) {
            t.charAt(h) == "-" && this.signum() == 0 && (s = !0);
            continue;
          }
          ((a = e * a + f), ++o >= i && (this.dMultiply(n), this.dAddOffset(a, 0), (o = 0), (a = 0)));
        }
        (o > 0 && (this.dMultiply(Math.pow(e, o)), this.dAddOffset(a, 0)), s && r.ZERO.subTo(this, this));
      }),
      (r.prototype.fromNumber = function (t, e, i) {
        if (typeof e == "number")
          if (t < 2) this.fromInt(1);
          else
            for (
              this.fromNumber(t, i),
                this.testBit(t - 1) || this.bitwiseTo(r.ONE.shiftLeft(t - 1), tt, this),
                this.isEven() && this.dAddOffset(1, 0);
              !this.isProbablePrime(e);
            )
              (this.dAddOffset(2, 0), this.bitLength() > t && this.subTo(r.ONE.shiftLeft(t - 1), this));
        else {
          var n = [],
            s = t & 7;
          ((n.length = (t >> 3) + 1),
            e.nextBytes(n),
            s > 0 ? (n[0] &= (1 << s) - 1) : (n[0] = 0),
            this.fromString(n, 256));
        }
      }),
      (r.prototype.bitwiseTo = function (t, e, i) {
        var n,
          s,
          o = Math.min(t.t, this.t);
        for (n = 0; n < o; ++n) i[n] = e(this[n], t[n]);
        if (t.t < this.t) {
          for (s = t.s & this.DM, n = o; n < this.t; ++n) i[n] = e(this[n], s);
          i.t = this.t;
        } else {
          for (s = this.s & this.DM, n = o; n < t.t; ++n) i[n] = e(s, t[n]);
          i.t = t.t;
        }
        ((i.s = e(this.s, t.s)), i.clamp());
      }),
      (r.prototype.changeBit = function (t, e) {
        var i = r.ONE.shiftLeft(t);
        return (this.bitwiseTo(i, e, i), i);
      }),
      (r.prototype.addTo = function (t, e) {
        for (var i = 0, n = 0, s = Math.min(t.t, this.t); i < s;)
          ((n += this[i] + t[i]), (e[i++] = n & this.DM), (n >>= this.DB));
        if (t.t < this.t) {
          for (n += t.s; i < this.t;) ((n += this[i]), (e[i++] = n & this.DM), (n >>= this.DB));
          n += this.s;
        } else {
          for (n += this.s; i < t.t;) ((n += t[i]), (e[i++] = n & this.DM), (n >>= this.DB));
          n += t.s;
        }
        ((e.s = n < 0 ? -1 : 0), n > 0 ? (e[i++] = n) : n < -1 && (e[i++] = this.DV + n), (e.t = i), e.clamp());
      }),
      (r.prototype.dMultiply = function (t) {
        ((this[this.t] = this.am(0, t - 1, this, 0, 0, this.t)), ++this.t, this.clamp());
      }),
      (r.prototype.dAddOffset = function (t, e) {
        if (t != 0) {
          for (; this.t <= e;) this[this.t++] = 0;
          for (this[e] += t; this[e] >= this.DV;)
            ((this[e] -= this.DV), ++e >= this.t && (this[this.t++] = 0), ++this[e]);
        }
      }),
      (r.prototype.multiplyLowerTo = function (t, e, i) {
        var n = Math.min(this.t + t.t, e);
        for (i.s = 0, i.t = n; n > 0;) i[--n] = 0;
        for (var s = i.t - this.t; n < s; ++n) i[n + this.t] = this.am(0, t[n], i, n, 0, this.t);
        for (var s = Math.min(t.t, e); n < s; ++n) this.am(0, t[n], i, n, 0, e - n);
        i.clamp();
      }),
      (r.prototype.multiplyUpperTo = function (t, e, i) {
        --e;
        var n = (i.t = this.t + t.t - e);
        for (i.s = 0; --n >= 0;) i[n] = 0;
        for (n = Math.max(e - this.t, 0); n < t.t; ++n)
          i[this.t + n - e] = this.am(e - n, t[n], i, 0, 0, this.t + n - e);
        (i.clamp(), i.drShiftTo(1, i));
      }),
      (r.prototype.modInt = function (t) {
        if (t <= 0) return 0;
        var e = this.DV % t,
          i = this.s < 0 ? t - 1 : 0;
        if (this.t > 0)
          if (e == 0) i = this[0] % t;
          else for (var n = this.t - 1; n >= 0; --n) i = (e * i + this[n]) % t;
        return i;
      }),
      (r.prototype.millerRabin = function (t) {
        var e = this.subtract(r.ONE),
          i = e.getLowestSetBit();
        if (i <= 0) return !1;
        var n = e.shiftRight(i);
        ((t = (t + 1) >> 1), t > x.length && (t = x.length));
        for (var s = y(), o = 0; o < t; ++o) {
          s.fromInt(x[Math.floor(Math.random() * x.length)]);
          var a = s.modPow(n, this);
          if (a.compareTo(r.ONE) != 0 && a.compareTo(e) != 0) {
            for (var h = 1; h++ < i && a.compareTo(e) != 0;)
              if (((a = a.modPowInt(2, this)), a.compareTo(r.ONE) == 0)) return !1;
            if (a.compareTo(e) != 0) return !1;
          }
        }
        return !0;
      }),
      (r.prototype.square = function () {
        var t = y();
        return (this.squareTo(t), t);
      }),
      (r.prototype.gcda = function (t, e) {
        var i = this.s < 0 ? this.negate() : this.clone(),
          n = t.s < 0 ? t.negate() : t.clone();
        if (i.compareTo(n) < 0) {
          var s = i;
          ((i = n), (n = s));
        }
        var o = i.getLowestSetBit(),
          a = n.getLowestSetBit();
        if (a < 0) {
          e(i);
          return;
        }
        (o < a && (a = o), a > 0 && (i.rShiftTo(a, i), n.rShiftTo(a, n)));
        var h = function () {
          ((o = i.getLowestSetBit()) > 0 && i.rShiftTo(o, i),
            (o = n.getLowestSetBit()) > 0 && n.rShiftTo(o, n),
            i.compareTo(n) >= 0 ? (i.subTo(n, i), i.rShiftTo(1, i)) : (n.subTo(i, n), n.rShiftTo(1, n)),
            i.signum() > 0
              ? setTimeout(h, 0)
              : (a > 0 && n.lShiftTo(a, n),
                setTimeout(function () {
                  e(n);
                }, 0)));
        };
        setTimeout(h, 10);
      }),
      (r.prototype.fromNumberAsync = function (t, e, i, n) {
        if (typeof e == "number")
          if (t < 2) this.fromInt(1);
          else {
            (this.fromNumber(t, i),
              this.testBit(t - 1) || this.bitwiseTo(r.ONE.shiftLeft(t - 1), tt, this),
              this.isEven() && this.dAddOffset(1, 0));
            var s = this,
              o = function () {
                (s.dAddOffset(2, 0),
                  s.bitLength() > t && s.subTo(r.ONE.shiftLeft(t - 1), s),
                  s.isProbablePrime(e)
                    ? setTimeout(function () {
                        n();
                      }, 0)
                    : setTimeout(o, 0));
              };
            setTimeout(o, 0);
          }
        else {
          var a = [],
            h = t & 7;
          ((a.length = (t >> 3) + 1),
            e.nextBytes(a),
            h > 0 ? (a[0] &= (1 << h) - 1) : (a[0] = 0),
            this.fromString(a, 256));
        }
      }),
      r
    );
  })(),
  ce = (function () {
    function r() {}
    return (
      (r.prototype.convert = function (t) {
        return t;
      }),
      (r.prototype.revert = function (t) {
        return t;
      }),
      (r.prototype.mulTo = function (t, e, i) {
        t.multiplyTo(e, i);
      }),
      (r.prototype.sqrTo = function (t, e) {
        t.squareTo(e);
      }),
      r
    );
  })(),
  Dt = (function () {
    function r(t) {
      this.m = t;
    }
    return (
      (r.prototype.convert = function (t) {
        return t.s < 0 || t.compareTo(this.m) >= 0 ? t.mod(this.m) : t;
      }),
      (r.prototype.revert = function (t) {
        return t;
      }),
      (r.prototype.reduce = function (t) {
        t.divRemTo(this.m, null, t);
      }),
      (r.prototype.mulTo = function (t, e, i) {
        (t.multiplyTo(e, i), this.reduce(i));
      }),
      (r.prototype.sqrTo = function (t, e) {
        (t.squareTo(e), this.reduce(e));
      }),
      r
    );
  })(),
  xt = (function () {
    function r(t) {
      ((this.m = t),
        (this.mp = t.invDigit()),
        (this.mpl = this.mp & 32767),
        (this.mph = this.mp >> 15),
        (this.um = (1 << (t.DB - 15)) - 1),
        (this.mt2 = 2 * t.t));
    }
    return (
      (r.prototype.convert = function (t) {
        var e = y();
        return (
          t.abs().dlShiftTo(this.m.t, e),
          e.divRemTo(this.m, null, e),
          t.s < 0 && e.compareTo(p.ZERO) > 0 && this.m.subTo(e, e),
          e
        );
      }),
      (r.prototype.revert = function (t) {
        var e = y();
        return (t.copyTo(e), this.reduce(e), e);
      }),
      (r.prototype.reduce = function (t) {
        for (; t.t <= this.mt2;) t[t.t++] = 0;
        for (var e = 0; e < this.m.t; ++e) {
          var i = t[e] & 32767,
            n = (i * this.mpl + (((i * this.mph + (t[e] >> 15) * this.mpl) & this.um) << 15)) & t.DM;
          for (i = e + this.m.t, t[i] += this.m.am(0, n, t, e, 0, this.m.t); t[i] >= t.DV;) ((t[i] -= t.DV), t[++i]++);
        }
        (t.clamp(), t.drShiftTo(this.m.t, t), t.compareTo(this.m) >= 0 && t.subTo(this.m, t));
      }),
      (r.prototype.mulTo = function (t, e, i) {
        (t.multiplyTo(e, i), this.reduce(i));
      }),
      (r.prototype.sqrTo = function (t, e) {
        (t.squareTo(e), this.reduce(e));
      }),
      r
    );
  })(),
  ge = (function () {
    function r(t) {
      ((this.m = t),
        (this.r2 = y()),
        (this.q3 = y()),
        p.ONE.dlShiftTo(2 * t.t, this.r2),
        (this.mu = this.r2.divide(t)));
    }
    return (
      (r.prototype.convert = function (t) {
        if (t.s < 0 || t.t > 2 * this.m.t) return t.mod(this.m);
        if (t.compareTo(this.m) < 0) return t;
        var e = y();
        return (t.copyTo(e), this.reduce(e), e);
      }),
      (r.prototype.revert = function (t) {
        return t;
      }),
      (r.prototype.reduce = function (t) {
        for (
          t.drShiftTo(this.m.t - 1, this.r2),
            t.t > this.m.t + 1 && ((t.t = this.m.t + 1), t.clamp()),
            this.mu.multiplyUpperTo(this.r2, this.m.t + 1, this.q3),
            this.m.multiplyLowerTo(this.q3, this.m.t + 1, this.r2);
          t.compareTo(this.r2) < 0;
        )
          t.dAddOffset(1, this.m.t + 1);
        for (t.subTo(this.r2, t); t.compareTo(this.m) >= 0;) t.subTo(this.m, t);
      }),
      (r.prototype.mulTo = function (t, e, i) {
        (t.multiplyTo(e, i), this.reduce(i));
      }),
      (r.prototype.sqrTo = function (t, e) {
        (t.squareTo(e), this.reduce(e));
      }),
      r
    );
  })();
function y() {
  return new p(null);
}
function w(r, t) {
  return new p(r, t);
}
var Rt = typeof navigator < "u";
Rt && Et && navigator.appName == "Microsoft Internet Explorer"
  ? ((p.prototype.am = function (t, e, i, n, s, o) {
      for (var a = e & 32767, h = e >> 15; --o >= 0;) {
        var f = this[t] & 32767,
          l = this[t++] >> 15,
          c = h * f + l * a;
        ((f = a * f + ((c & 32767) << 15) + i[n] + (s & 1073741823)),
          (s = (f >>> 30) + (c >>> 15) + h * l + (s >>> 30)),
          (i[n++] = f & 1073741823));
      }
      return s;
    }),
    ($ = 30))
  : Rt && Et && navigator.appName != "Netscape"
    ? ((p.prototype.am = function (t, e, i, n, s, o) {
        for (; --o >= 0;) {
          var a = e * this[t++] + i[n] + s;
          ((s = Math.floor(a / 67108864)), (i[n++] = a & 67108863));
        }
        return s;
      }),
      ($ = 26))
    : ((p.prototype.am = function (t, e, i, n, s, o) {
        for (var a = e & 16383, h = e >> 14; --o >= 0;) {
          var f = this[t] & 16383,
            l = this[t++] >> 14,
            c = h * f + l * a;
          ((f = a * f + ((c & 16383) << 14) + i[n] + s), (s = (f >> 28) + (c >> 14) + h * l), (i[n++] = f & 268435455));
        }
        return s;
      }),
      ($ = 28));
p.prototype.DB = $;
p.prototype.DM = (1 << $) - 1;
p.prototype.DV = 1 << $;
var yt = 52;
p.prototype.FV = Math.pow(2, yt);
p.prototype.F1 = yt - $;
p.prototype.F2 = 2 * $ - yt;
var ft = [],
  Y,
  B;
Y = 48;
for (B = 0; B <= 9; ++B) ft[Y++] = B;
Y = 97;
for (B = 10; B < 36; ++B) ft[Y++] = B;
Y = 65;
for (B = 10; B < 36; ++B) ft[Y++] = B;
function At(r, t) {
  var e = ft[r.charCodeAt(t)];
  return e ?? -1;
}
function q(r) {
  var t = y();
  return (t.fromInt(r), t);
}
function et(r) {
  var t = 1,
    e;
  return (
    (e = r >>> 16) != 0 && ((r = e), (t += 16)),
    (e = r >> 8) != 0 && ((r = e), (t += 8)),
    (e = r >> 4) != 0 && ((r = e), (t += 4)),
    (e = r >> 2) != 0 && ((r = e), (t += 2)),
    (e = r >> 1) != 0 && ((r = e), (t += 1)),
    t
  );
}
p.ZERO = q(0);
p.ONE = q(1);
var de = (function () {
  function r() {
    ((this.i = 0), (this.j = 0), (this.S = []));
  }
  return (
    (r.prototype.init = function (t) {
      var e, i, n;
      for (e = 0; e < 256; ++e) this.S[e] = e;
      for (i = 0, e = 0; e < 256; ++e)
        ((i = (i + this.S[e] + t[e % t.length]) & 255), (n = this.S[e]), (this.S[e] = this.S[i]), (this.S[i] = n));
      ((this.i = 0), (this.j = 0));
    }),
    (r.prototype.next = function () {
      var t;
      return (
        (this.i = (this.i + 1) & 255),
        (this.j = (this.j + this.S[this.i]) & 255),
        (t = this.S[this.i]),
        (this.S[this.i] = this.S[this.j]),
        (this.S[this.j] = t),
        this.S[(t + this.S[this.i]) & 255]
      );
    }),
    r
  );
})();
function pe() {
  return new de();
}
var Lt = 256,
  it,
  K = null,
  C;
if (K == null) {
  ((K = []), (C = 0));
  var rt = void 0;
  if (typeof window < "u" && self.crypto && self.crypto.getRandomValues) {
    var gt = new Uint32Array(256);
    for (self.crypto.getRandomValues(gt), rt = 0; rt < gt.length; ++rt) K[C++] = gt[rt] & 255;
  }
  var nt = 0,
    st = function (r) {
      if (((nt = nt || 0), nt >= 256 || C >= Lt)) {
        self.removeEventListener
          ? self.removeEventListener("mousemove", st, !1)
          : self.detachEvent && self.detachEvent("onmousemove", st);
        return;
      }
      try {
        var t = r.x + r.y;
        ((K[C++] = t & 255), (nt += 1));
      } catch {}
    };
  typeof window < "u" &&
    (self.addEventListener
      ? self.addEventListener("mousemove", st, !1)
      : self.attachEvent && self.attachEvent("onmousemove", st));
}
function ve() {
  if (it == null) {
    for (it = pe(); C < Lt;) {
      var r = Math.floor(65536 * Math.random());
      K[C++] = r & 255;
    }
    for (it.init(K), C = 0; C < K.length; ++C) K[C] = 0;
    C = 0;
  }
  return it.next();
}
var ut = (function () {
  function r() {}
  return (
    (r.prototype.nextBytes = function (t) {
      for (var e = 0; e < t.length; ++e) t[e] = ve();
    }),
    r
  );
})();
function vt(r) {
  return me(Re(ye(r), r.length * 8));
}
function Bt(r) {
  for (var t = "0123456789abcdef", e = "", i = 0; i < r.length; i++) {
    var n = r.charCodeAt(i);
    e += t.charAt((n >>> 4) & 15) + t.charAt(n & 15);
  }
  return e;
}
function ye(r) {
  for (var t = Array(r.length >> 2), e = 0; e < t.length; e++) t[e] = 0;
  for (var e = 0; e < r.length * 8; e += 8) t[e >> 5] |= (r.charCodeAt(e / 8) & 255) << (24 - (e % 32));
  return t;
}
function me(r) {
  for (var t = "", e = 0; e < r.length * 32; e += 8) t += String.fromCharCode((r[e >> 5] >>> (24 - (e % 32))) & 255);
  return t;
}
function _(r, t) {
  return (r >>> t) | (r << (32 - t));
}
function Pt(r, t) {
  return r >>> t;
}
function Se(r, t, e) {
  return (r & t) ^ (~r & e);
}
function we(r, t, e) {
  return (r & t) ^ (r & e) ^ (t & e);
}
function Te(r) {
  return _(r, 2) ^ _(r, 13) ^ _(r, 22);
}
function be(r) {
  return _(r, 6) ^ _(r, 11) ^ _(r, 25);
}
function Ee(r) {
  return _(r, 7) ^ _(r, 18) ^ Pt(r, 3);
}
function De(r) {
  return _(r, 17) ^ _(r, 19) ^ Pt(r, 10);
}
var xe = new Array(
  1116352408,
  1899447441,
  -1245643825,
  -373957723,
  961987163,
  1508970993,
  -1841331548,
  -1424204075,
  -670586216,
  310598401,
  607225278,
  1426881987,
  1925078388,
  -2132889090,
  -1680079193,
  -1046744716,
  -459576895,
  -272742522,
  264347078,
  604807628,
  770255983,
  1249150122,
  1555081692,
  1996064986,
  -1740746414,
  -1473132947,
  -1341970488,
  -1084653625,
  -958395405,
  -710438585,
  113926993,
  338241895,
  666307205,
  773529912,
  1294757372,
  1396182291,
  1695183700,
  1986661051,
  -2117940946,
  -1838011259,
  -1564481375,
  -1474664885,
  -1035236496,
  -949202525,
  -778901479,
  -694614492,
  -200395387,
  275423344,
  430227734,
  506948616,
  659060556,
  883997877,
  958139571,
  1322822218,
  1537002063,
  1747873779,
  1955562222,
  2024104815,
  -2067236844,
  -1933114872,
  -1866530822,
  -1538233109,
  -1090935817,
  -965641998,
);
function Re(r, t) {
  var e = new Array(1779033703, -1150833019, 1013904242, -1521486534, 1359893119, -1694144372, 528734635, 1541459225),
    i = new Array(64),
    n,
    s,
    o,
    a,
    h,
    f,
    l,
    c,
    v,
    d,
    m,
    S;
  for (r[t >> 5] |= 128 << (24 - (t % 32)), r[(((t + 64) >> 9) << 4) + 15] = t, v = 0; v < r.length; v += 16) {
    for (n = e[0], s = e[1], o = e[2], a = e[3], h = e[4], f = e[5], l = e[6], c = e[7], d = 0; d < 64; d++)
      (d < 16 ? (i[d] = r[d + v]) : (i[d] = D(D(D(De(i[d - 2]), i[d - 7]), Ee(i[d - 15])), i[d - 16])),
        (m = D(D(D(D(c, be(h)), Se(h, f, l)), xe[d]), i[d])),
        (S = D(Te(n), we(n, s, o))),
        (c = l),
        (l = f),
        (f = h),
        (h = D(a, m)),
        (a = o),
        (o = s),
        (s = n),
        (n = D(m, S)));
    ((e[0] = D(n, e[0])),
      (e[1] = D(s, e[1])),
      (e[2] = D(o, e[2])),
      (e[3] = D(a, e[3])),
      (e[4] = D(h, e[4])),
      (e[5] = D(f, e[5])),
      (e[6] = D(l, e[6])),
      (e[7] = D(c, e[7])));
  }
  return e;
}
function D(r, t) {
  var e = (r & 65535) + (t & 65535),
    i = (r >> 16) + (t >> 16) + (e >> 16);
  return (i << 16) | (e & 65535);
}
function Ae(r, t) {
  if (t < r.length + 22) return (console.error("Message too long for RSA"), null);
  for (var e = t - r.length - 6, i = "", n = 0; n < e; n += 2) i += "ff";
  var s = "0001" + i + "00" + r;
  return w(s, 16);
}
function Be(r, t) {
  if (t < r.length + 11) return (console.error("Message too long for RSA"), null);
  for (var e = [], i = r.length - 1; i >= 0 && t > 0;) {
    var n = r.charCodeAt(i--);
    n < 128
      ? (e[--t] = n)
      : n > 127 && n < 2048
        ? ((e[--t] = (n & 63) | 128), (e[--t] = (n >> 6) | 192))
        : ((e[--t] = (n & 63) | 128), (e[--t] = ((n >> 6) & 63) | 128), (e[--t] = (n >> 12) | 224));
  }
  e[--t] = 0;
  for (var s = new ut(), o = []; t > 2;) {
    for (o[0] = 0; o[0] == 0;) s.nextBytes(o);
    e[--t] = o[0];
  }
  return ((e[--t] = 2), (e[--t] = 0), new p(e));
}
function It(r, t, e) {
  for (var i = "", n = 0; i.length < t;)
    ((i += e(
      String.fromCharCode.apply(
        String,
        r.concat([(n & 4278190080) >> 24, (n & 16711680) >> 16, (n & 65280) >> 8, n & 255]),
      ),
    )),
      (n += 1));
  return i;
}
var Ie = 32;
function Ce(r, t) {
  var e = Ie,
    i = vt;
  if (r.length + 2 * e + 2 > t) throw "Message too long for RSA";
  var n = "",
    s;
  for (s = 0; s < t - r.length - 2 * e - 2; s += 1) n += "\0";
  var o = i("") + n + "" + r,
    a = new Array(e);
  new ut().nextBytes(a);
  var h = It(a, o.length, i),
    f = [];
  for (s = 0; s < o.length; s += 1) f[s] = o.charCodeAt(s) ^ h.charCodeAt(s);
  var l = It(f, a.length, i),
    c = [0];
  for (s = 0; s < a.length; s += 1) c[s + 1] = a[s] ^ l.charCodeAt(s);
  return new p(c.concat(f));
}
var Oe = (function () {
  function r() {
    ((this.n = null),
      (this.e = 0),
      (this.d = null),
      (this.p = null),
      (this.q = null),
      (this.dmp1 = null),
      (this.dmq1 = null),
      (this.coeff = null));
  }
  return (
    (r.prototype.doPublic = function (t) {
      return t.modPowInt(this.e, this.n);
    }),
    (r.prototype.doPrivate = function (t) {
      if (this.p == null || this.q == null) return t.modPow(this.d, this.n);
      for (
        var e = t.mod(this.p).modPow(this.dmp1, this.p), i = t.mod(this.q).modPow(this.dmq1, this.q);
        e.compareTo(i) < 0;
      )
        e = e.add(this.p);
      return e.subtract(i).multiply(this.coeff).mod(this.p).multiply(this.q).add(i);
    }),
    (r.prototype.setPublic = function (t, e) {
      t != null && e != null && t.length > 0 && e.length > 0
        ? ((this.n = w(t, 16)), (this.e = parseInt(e, 16)))
        : console.error("Invalid RSA public key");
    }),
    (r.prototype.encrypt = function (t, e) {
      typeof e > "u" && (e = Be);
      var i = (this.n.bitLength() + 7) >> 3,
        n = e(t, i);
      if (n == null) return null;
      var s = this.doPublic(n);
      if (s == null) return null;
      for (var o = s.toString(16), a = o.length, h = 0; h < i * 2 - a; h++) o = "0" + o;
      return o;
    }),
    (r.prototype.setPrivate = function (t, e, i) {
      t != null && e != null && t.length > 0 && e.length > 0
        ? ((this.n = w(t, 16)), (this.e = parseInt(e, 16)), (this.d = w(i, 16)))
        : console.error("Invalid RSA private key");
    }),
    (r.prototype.setPrivateEx = function (t, e, i, n, s, o, a, h) {
      t != null && e != null && t.length > 0 && e.length > 0
        ? ((this.n = w(t, 16)),
          (this.e = parseInt(e, 16)),
          (this.d = w(i, 16)),
          (this.p = w(n, 16)),
          (this.q = w(s, 16)),
          (this.dmp1 = w(o, 16)),
          (this.dmq1 = w(a, 16)),
          (this.coeff = w(h, 16)))
        : console.error("Invalid RSA private key");
    }),
    (r.prototype.generate = function (t, e) {
      var i = new ut(),
        n = t >> 1;
      this.e = parseInt(e, 16);
      for (var s = new p(e, 16); ;) {
        for (
          ;
          (this.p = new p(t - n, 1, i)),
            !(this.p.subtract(p.ONE).gcd(s).compareTo(p.ONE) == 0 && this.p.isProbablePrime(10));
        );
        for (
          ;
          (this.q = new p(n, 1, i)),
            !(this.q.subtract(p.ONE).gcd(s).compareTo(p.ONE) == 0 && this.q.isProbablePrime(10));
        );
        if (this.p.compareTo(this.q) <= 0) {
          var o = this.p;
          ((this.p = this.q), (this.q = o));
        }
        var a = this.p.subtract(p.ONE),
          h = this.q.subtract(p.ONE),
          f = a.multiply(h);
        if (f.gcd(s).compareTo(p.ONE) == 0) {
          ((this.n = this.p.multiply(this.q)),
            (this.d = s.modInverse(f)),
            (this.dmp1 = this.d.mod(a)),
            (this.dmq1 = this.d.mod(h)),
            (this.coeff = this.q.modInverse(this.p)));
          break;
        }
      }
    }),
    (r.prototype.decrypt = function (t) {
      var e = w(t, 16),
        i = this.doPrivate(e);
      return i == null ? null : Ve(i, (this.n.bitLength() + 7) >> 3);
    }),
    (r.prototype.generateAsync = function (t, e, i) {
      var n = new ut(),
        s = t >> 1;
      this.e = parseInt(e, 16);
      var o = new p(e, 16),
        a = this,
        h = function () {
          var f = function () {
              if (a.p.compareTo(a.q) <= 0) {
                var v = a.p;
                ((a.p = a.q), (a.q = v));
              }
              var d = a.p.subtract(p.ONE),
                m = a.q.subtract(p.ONE),
                S = d.multiply(m);
              S.gcd(o).compareTo(p.ONE) == 0
                ? ((a.n = a.p.multiply(a.q)),
                  (a.d = o.modInverse(S)),
                  (a.dmp1 = a.d.mod(d)),
                  (a.dmq1 = a.d.mod(m)),
                  (a.coeff = a.q.modInverse(a.p)),
                  setTimeout(function () {
                    i();
                  }, 0))
                : setTimeout(h, 0);
            },
            l = function () {
              ((a.q = y()),
                a.q.fromNumberAsync(s, 1, n, function () {
                  a.q.subtract(p.ONE).gcda(o, function (v) {
                    v.compareTo(p.ONE) == 0 && a.q.isProbablePrime(10) ? setTimeout(f, 0) : setTimeout(l, 0);
                  });
                }));
            },
            c = function () {
              ((a.p = y()),
                a.p.fromNumberAsync(t - s, 1, n, function () {
                  a.p.subtract(p.ONE).gcda(o, function (v) {
                    v.compareTo(p.ONE) == 0 && a.p.isProbablePrime(10) ? setTimeout(l, 0) : setTimeout(c, 0);
                  });
                }));
            };
          setTimeout(c, 0);
        };
      setTimeout(h, 0);
    }),
    (r.prototype.sign = function (t, e, i) {
      var n = Fe(i),
        s = n + e(t).toString(),
        o = this.n.bitLength() / 4,
        a = Ae(s, o);
      if (a == null) return null;
      var h = this.doPrivate(a);
      if (h == null) return null;
      for (var f = h.toString(16), l = f.length, c = 0; c < o - l; c++) f = "0" + f;
      return f;
    }),
    (r.prototype.verify = function (t, e, i) {
      var n = w(e, 16),
        s = this.doPublic(n);
      if (s == null) return null;
      var o = s.toString(16).replace(/^1f+00/, ""),
        a = Ne(o);
      return a == i(t).toString();
    }),
    r
  );
})();
function Ve(r, t) {
  for (var e = r.toByteArray(), i = 0; i < e.length && e[i] == 0;) ++i;
  if (e.length - i != t - 1 || e[i] != 2) return null;
  for (++i; e[i] != 0;) if (++i >= e.length) return null;
  for (var n = ""; ++i < e.length;) {
    var s = e[i] & 255;
    s < 128
      ? (n += String.fromCharCode(s))
      : s > 191 && s < 224
        ? ((n += String.fromCharCode(((s & 31) << 6) | (e[i + 1] & 63))), ++i)
        : ((n += String.fromCharCode(((s & 15) << 12) | ((e[i + 1] & 63) << 6) | (e[i + 2] & 63))), (i += 2));
  }
  return n;
}
var at = {
  md2: "3020300c06082a864886f70d020205000410",
  md5: "3020300c06082a864886f70d020505000410",
  sha1: "3021300906052b0e03021a05000414",
  sha224: "302d300d06096086480165030402040500041c",
  sha256: "3031300d060960864801650304020105000420",
  sha384: "3041300d060960864801650304020205000430",
  sha512: "3051300d060960864801650304020305000440",
  ripemd160: "3021300906052b2403020105000414",
};
function Fe(r) {
  return at[r] || "";
}
function Ne(r) {
  for (var t in at)
    if (at.hasOwnProperty(t)) {
      var e = at[t],
        i = e.length;
      if (r.substring(0, i) == e) return r.substring(i);
    }
  return r;
}
function T(r, t, e) {
  if (!t || !r) throw new Error("extend failed, please check that all dependencies are included.");
  var i = function () {};
  ((i.prototype = t.prototype),
    (r.prototype = new i()),
    (r.prototype.constructor = r),
    (r.superclass = t.prototype),
    t.prototype.constructor == Object.prototype.constructor && (t.prototype.constructor = t));
}
/**
 * @fileOverview
 * @name asn1-1.0.js
 * @author Kenji Urushima kenji.urushima@gmail.com
 * @version asn1 1.0.13 (2017-Jun-02)
 * @since jsrsasign 2.1
 * @license <a href="https://kjur.github.io/jsrsasign/license/">MIT License</a>
 */ var u = {};
(typeof u.asn1 > "u" || !u.asn1) && (u.asn1 = {});
u.asn1.ASN1Util = new (function () {
  ((this.integerToByteHex = function (r) {
    var t = r.toString(16);
    return (t.length % 2 == 1 && (t = "0" + t), t);
  }),
    (this.bigIntToMinTwosComplementsHex = function (r) {
      var t = r.toString(16);
      if (t.substring(0, 1) != "-") t.length % 2 == 1 ? (t = "0" + t) : t.match(/^[0-7]/) || (t = "00" + t);
      else {
        var e = t.substring(1),
          i = e.length;
        i % 2 == 1 ? (i += 1) : t.match(/^[0-7]/) || (i += 2);
        for (var n = "", s = 0; s < i; s++) n += "f";
        var o = new p(n, 16),
          a = o.xor(r).add(p.ONE);
        t = a.toString(16).replace(/^-/, "");
      }
      return t;
    }),
    (this.getPEMStringFromHex = function (r, t) {
      return hextopem(r, t);
    }),
    (this.newObject = function (r) {
      var t = u,
        e = t.asn1,
        i = e.DERBoolean,
        n = e.DERInteger,
        s = e.DERBitString,
        o = e.DEROctetString,
        a = e.DERNull,
        h = e.DERObjectIdentifier,
        f = e.DEREnumerated,
        l = e.DERUTF8String,
        c = e.DERNumericString,
        v = e.DERPrintableString,
        d = e.DERTeletexString,
        m = e.DERIA5String,
        S = e.DERUTCTime,
        b = e.DERGeneralizedTime,
        O = e.DERSequence,
        R = e.DERSet,
        L = e.DERTaggedObject,
        E = e.ASN1Util.newObject,
        k = Object.keys(r);
      if (k.length != 1) throw "key of param shall be only one.";
      var g = k[0];
      if (
        ":bool:int:bitstr:octstr:null:oid:enum:utf8str:numstr:prnstr:telstr:ia5str:utctime:gentime:seq:set:tag:".indexOf(
          ":" + g + ":",
        ) == -1
      )
        throw "undefined key: " + g;
      if (g == "bool") return new i(r[g]);
      if (g == "int") return new n(r[g]);
      if (g == "bitstr") return new s(r[g]);
      if (g == "octstr") return new o(r[g]);
      if (g == "null") return new a(r[g]);
      if (g == "oid") return new h(r[g]);
      if (g == "enum") return new f(r[g]);
      if (g == "utf8str") return new l(r[g]);
      if (g == "numstr") return new c(r[g]);
      if (g == "prnstr") return new v(r[g]);
      if (g == "telstr") return new d(r[g]);
      if (g == "ia5str") return new m(r[g]);
      if (g == "utctime") return new S(r[g]);
      if (g == "gentime") return new b(r[g]);
      if (g == "seq") {
        for (var V = r[g], F = [], P = 0; P < V.length; P++) {
          var J = E(V[P]);
          F.push(J);
        }
        return new O({ array: F });
      }
      if (g == "set") {
        for (var V = r[g], F = [], P = 0; P < V.length; P++) {
          var J = E(V[P]);
          F.push(J);
        }
        return new R({ array: F });
      }
      if (g == "tag") {
        var I = r[g];
        if (Object.prototype.toString.call(I) === "[object Array]" && I.length == 3) {
          var Mt = E(I[2]);
          return new L({ tag: I[0], explicit: I[1], obj: Mt });
        } else {
          var X = {};
          if (
            (I.explicit !== void 0 && (X.explicit = I.explicit), I.tag !== void 0 && (X.tag = I.tag), I.obj === void 0)
          )
            throw "obj shall be specified for 'tag'.";
          return ((X.obj = E(I.obj)), new L(X));
        }
      }
    }),
    (this.jsonToASN1HEX = function (r) {
      var t = this.newObject(r);
      return t.getEncodedHex();
    }));
})();
u.asn1.ASN1Util.oidHexToInt = function (r) {
  for (
    var n = "", t = parseInt(r.substring(0, 2), 16), e = Math.floor(t / 40), i = t % 40, n = e + "." + i, s = "", o = 2;
    o < r.length;
    o += 2
  ) {
    var a = parseInt(r.substring(o, o + 2), 16),
      h = ("00000000" + a.toString(2)).slice(-8);
    if (((s = s + h.substring(1, 8)), h.substring(0, 1) == "0")) {
      var f = new p(s, 2);
      ((n = n + "." + f.toString(10)), (s = ""));
    }
  }
  return n;
};
u.asn1.ASN1Util.oidIntToHex = function (r) {
  var t = function (a) {
      var h = a.toString(16);
      return (h.length == 1 && (h = "0" + h), h);
    },
    e = function (a) {
      var h = "",
        f = new p(a, 10),
        l = f.toString(2),
        c = 7 - (l.length % 7);
      c == 7 && (c = 0);
      for (var v = "", d = 0; d < c; d++) v += "0";
      l = v + l;
      for (var d = 0; d < l.length - 1; d += 7) {
        var m = l.substring(d, d + 7);
        (d != l.length - 7 && (m = "1" + m), (h += t(parseInt(m, 2))));
      }
      return h;
    };
  if (!r.match(/^[0-9.]+$/)) throw "malformed oid string: " + r;
  var i = "",
    n = r.split("."),
    s = parseInt(n[0]) * 40 + parseInt(n[1]);
  ((i += t(s)), n.splice(0, 2));
  for (var o = 0; o < n.length; o++) i += e(n[o]);
  return i;
};
u.asn1.ASN1Object = function () {
  var r = "";
  ((this.getLengthHexFromValue = function () {
    if (typeof this.hV > "u" || this.hV == null) throw "this.hV is null or undefined.";
    if (this.hV.length % 2 == 1) throw "value hex must be even length: n=" + r.length + ",v=" + this.hV;
    var t = this.hV.length / 2,
      e = t.toString(16);
    if ((e.length % 2 == 1 && (e = "0" + e), t < 128)) return e;
    var i = e.length / 2;
    if (i > 15) throw "ASN.1 length too long to represent by 8x: n = " + t.toString(16);
    var n = 128 + i;
    return n.toString(16) + e;
  }),
    (this.getEncodedHex = function () {
      return (
        (this.hTLV == null || this.isModified) &&
          ((this.hV = this.getFreshValueHex()),
          (this.hL = this.getLengthHexFromValue()),
          (this.hTLV = this.hT + this.hL + this.hV),
          (this.isModified = !1)),
        this.hTLV
      );
    }),
    (this.getValueHex = function () {
      return (this.getEncodedHex(), this.hV);
    }),
    (this.getFreshValueHex = function () {
      return "";
    }));
};
u.asn1.DERAbstractString = function (r) {
  (u.asn1.DERAbstractString.superclass.constructor.call(this),
    (this.getString = function () {
      return this.s;
    }),
    (this.setString = function (t) {
      ((this.hTLV = null), (this.isModified = !0), (this.s = t), (this.hV = stohex(this.s)));
    }),
    (this.setStringHex = function (t) {
      ((this.hTLV = null), (this.isModified = !0), (this.s = null), (this.hV = t));
    }),
    (this.getFreshValueHex = function () {
      return this.hV;
    }),
    typeof r < "u" &&
      (typeof r == "string"
        ? this.setString(r)
        : typeof r.str < "u"
          ? this.setString(r.str)
          : typeof r.hex < "u" && this.setStringHex(r.hex)));
};
T(u.asn1.DERAbstractString, u.asn1.ASN1Object);
u.asn1.DERAbstractTime = function (r) {
  (u.asn1.DERAbstractTime.superclass.constructor.call(this),
    (this.localDateToUTC = function (t) {
      utc = t.getTime() + t.getTimezoneOffset() * 6e4;
      var e = new Date(utc);
      return e;
    }),
    (this.formatDate = function (t, e, i) {
      var n = this.zeroPadding,
        s = this.localDateToUTC(t),
        o = String(s.getFullYear());
      e == "utc" && (o = o.substring(2, 4));
      var a = n(String(s.getMonth() + 1), 2),
        h = n(String(s.getDate()), 2),
        f = n(String(s.getHours()), 2),
        l = n(String(s.getMinutes()), 2),
        c = n(String(s.getSeconds()), 2),
        v = o + a + h + f + l + c;
      if (i === !0) {
        var d = s.getMilliseconds();
        if (d != 0) {
          var m = n(String(d), 3);
          ((m = m.replace(/[0]+$/, "")), (v = v + "." + m));
        }
      }
      return v + "Z";
    }),
    (this.zeroPadding = function (t, e) {
      return t.length >= e ? t : new Array(e - t.length + 1).join("0") + t;
    }),
    (this.getString = function () {
      return this.s;
    }),
    (this.setString = function (t) {
      ((this.hTLV = null), (this.isModified = !0), (this.s = t), (this.hV = stohex(t)));
    }),
    (this.setByDateValue = function (t, e, i, n, s, o) {
      var a = new Date(Date.UTC(t, e - 1, i, n, s, o, 0));
      this.setByDate(a);
    }),
    (this.getFreshValueHex = function () {
      return this.hV;
    }));
};
T(u.asn1.DERAbstractTime, u.asn1.ASN1Object);
u.asn1.DERAbstractStructured = function (r) {
  (u.asn1.DERAbstractString.superclass.constructor.call(this),
    (this.setByASN1ObjectArray = function (t) {
      ((this.hTLV = null), (this.isModified = !0), (this.asn1Array = t));
    }),
    (this.appendASN1Object = function (t) {
      ((this.hTLV = null), (this.isModified = !0), this.asn1Array.push(t));
    }),
    (this.asn1Array = new Array()),
    typeof r < "u" && typeof r.array < "u" && (this.asn1Array = r.array));
};
T(u.asn1.DERAbstractStructured, u.asn1.ASN1Object);
u.asn1.DERBoolean = function () {
  (u.asn1.DERBoolean.superclass.constructor.call(this), (this.hT = "01"), (this.hTLV = "0101ff"));
};
T(u.asn1.DERBoolean, u.asn1.ASN1Object);
u.asn1.DERInteger = function (r) {
  (u.asn1.DERInteger.superclass.constructor.call(this),
    (this.hT = "02"),
    (this.setByBigInteger = function (t) {
      ((this.hTLV = null), (this.isModified = !0), (this.hV = u.asn1.ASN1Util.bigIntToMinTwosComplementsHex(t)));
    }),
    (this.setByInteger = function (t) {
      var e = new p(String(t), 10);
      this.setByBigInteger(e);
    }),
    (this.setValueHex = function (t) {
      this.hV = t;
    }),
    (this.getFreshValueHex = function () {
      return this.hV;
    }),
    typeof r < "u" &&
      (typeof r.bigint < "u"
        ? this.setByBigInteger(r.bigint)
        : typeof r.int < "u"
          ? this.setByInteger(r.int)
          : typeof r == "number"
            ? this.setByInteger(r)
            : typeof r.hex < "u" && this.setValueHex(r.hex)));
};
T(u.asn1.DERInteger, u.asn1.ASN1Object);
u.asn1.DERBitString = function (r) {
  if (r !== void 0 && typeof r.obj < "u") {
    var t = u.asn1.ASN1Util.newObject(r.obj);
    r.hex = "00" + t.getEncodedHex();
  }
  (u.asn1.DERBitString.superclass.constructor.call(this),
    (this.hT = "03"),
    (this.setHexValueIncludingUnusedBits = function (e) {
      ((this.hTLV = null), (this.isModified = !0), (this.hV = e));
    }),
    (this.setUnusedBitsAndHexValue = function (e, i) {
      if (e < 0 || 7 < e) throw "unused bits shall be from 0 to 7: u = " + e;
      var n = "0" + e;
      ((this.hTLV = null), (this.isModified = !0), (this.hV = n + i));
    }),
    (this.setByBinaryString = function (e) {
      e = e.replace(/0+$/, "");
      var i = 8 - (e.length % 8);
      i == 8 && (i = 0);
      for (var n = 0; n <= i; n++) e += "0";
      for (var s = "", n = 0; n < e.length - 1; n += 8) {
        var o = e.substring(n, n + 8),
          a = parseInt(o, 2).toString(16);
        (a.length == 1 && (a = "0" + a), (s += a));
      }
      ((this.hTLV = null), (this.isModified = !0), (this.hV = "0" + i + s));
    }),
    (this.setByBooleanArray = function (e) {
      for (var i = "", n = 0; n < e.length; n++) e[n] == !0 ? (i += "1") : (i += "0");
      this.setByBinaryString(i);
    }),
    (this.newFalseArray = function (e) {
      for (var i = new Array(e), n = 0; n < e; n++) i[n] = !1;
      return i;
    }),
    (this.getFreshValueHex = function () {
      return this.hV;
    }),
    typeof r < "u" &&
      (typeof r == "string" && r.toLowerCase().match(/^[0-9a-f]+$/)
        ? this.setHexValueIncludingUnusedBits(r)
        : typeof r.hex < "u"
          ? this.setHexValueIncludingUnusedBits(r.hex)
          : typeof r.bin < "u"
            ? this.setByBinaryString(r.bin)
            : typeof r.array < "u" && this.setByBooleanArray(r.array)));
};
T(u.asn1.DERBitString, u.asn1.ASN1Object);
u.asn1.DEROctetString = function (r) {
  if (r !== void 0 && typeof r.obj < "u") {
    var t = u.asn1.ASN1Util.newObject(r.obj);
    r.hex = t.getEncodedHex();
  }
  (u.asn1.DEROctetString.superclass.constructor.call(this, r), (this.hT = "04"));
};
T(u.asn1.DEROctetString, u.asn1.DERAbstractString);
u.asn1.DERNull = function () {
  (u.asn1.DERNull.superclass.constructor.call(this), (this.hT = "05"), (this.hTLV = "0500"));
};
T(u.asn1.DERNull, u.asn1.ASN1Object);
u.asn1.DERObjectIdentifier = function (r) {
  var t = function (i) {
      var n = i.toString(16);
      return (n.length == 1 && (n = "0" + n), n);
    },
    e = function (i) {
      var n = "",
        s = new p(i, 10),
        o = s.toString(2),
        a = 7 - (o.length % 7);
      a == 7 && (a = 0);
      for (var h = "", f = 0; f < a; f++) h += "0";
      o = h + o;
      for (var f = 0; f < o.length - 1; f += 7) {
        var l = o.substring(f, f + 7);
        (f != o.length - 7 && (l = "1" + l), (n += t(parseInt(l, 2))));
      }
      return n;
    };
  (u.asn1.DERObjectIdentifier.superclass.constructor.call(this),
    (this.hT = "06"),
    (this.setValueHex = function (i) {
      ((this.hTLV = null), (this.isModified = !0), (this.s = null), (this.hV = i));
    }),
    (this.setValueOidString = function (i) {
      if (!i.match(/^[0-9.]+$/)) throw "malformed oid string: " + i;
      var n = "",
        s = i.split("."),
        o = parseInt(s[0]) * 40 + parseInt(s[1]);
      ((n += t(o)), s.splice(0, 2));
      for (var a = 0; a < s.length; a++) n += e(s[a]);
      ((this.hTLV = null), (this.isModified = !0), (this.s = null), (this.hV = n));
    }),
    (this.setValueName = function (i) {
      var n = u.asn1.x509.OID.name2oid(i);
      if (n !== "") this.setValueOidString(n);
      else throw "DERObjectIdentifier oidName undefined: " + i;
    }),
    (this.getFreshValueHex = function () {
      return this.hV;
    }),
    r !== void 0 &&
      (typeof r == "string"
        ? r.match(/^[0-2].[0-9.]+$/)
          ? this.setValueOidString(r)
          : this.setValueName(r)
        : r.oid !== void 0
          ? this.setValueOidString(r.oid)
          : r.hex !== void 0
            ? this.setValueHex(r.hex)
            : r.name !== void 0 && this.setValueName(r.name)));
};
T(u.asn1.DERObjectIdentifier, u.asn1.ASN1Object);
u.asn1.DEREnumerated = function (r) {
  (u.asn1.DEREnumerated.superclass.constructor.call(this),
    (this.hT = "0a"),
    (this.setByBigInteger = function (t) {
      ((this.hTLV = null), (this.isModified = !0), (this.hV = u.asn1.ASN1Util.bigIntToMinTwosComplementsHex(t)));
    }),
    (this.setByInteger = function (t) {
      var e = new p(String(t), 10);
      this.setByBigInteger(e);
    }),
    (this.setValueHex = function (t) {
      this.hV = t;
    }),
    (this.getFreshValueHex = function () {
      return this.hV;
    }),
    typeof r < "u" &&
      (typeof r.int < "u"
        ? this.setByInteger(r.int)
        : typeof r == "number"
          ? this.setByInteger(r)
          : typeof r.hex < "u" && this.setValueHex(r.hex)));
};
T(u.asn1.DEREnumerated, u.asn1.ASN1Object);
u.asn1.DERUTF8String = function (r) {
  (u.asn1.DERUTF8String.superclass.constructor.call(this, r), (this.hT = "0c"));
};
T(u.asn1.DERUTF8String, u.asn1.DERAbstractString);
u.asn1.DERNumericString = function (r) {
  (u.asn1.DERNumericString.superclass.constructor.call(this, r), (this.hT = "12"));
};
T(u.asn1.DERNumericString, u.asn1.DERAbstractString);
u.asn1.DERPrintableString = function (r) {
  (u.asn1.DERPrintableString.superclass.constructor.call(this, r), (this.hT = "13"));
};
T(u.asn1.DERPrintableString, u.asn1.DERAbstractString);
u.asn1.DERTeletexString = function (r) {
  (u.asn1.DERTeletexString.superclass.constructor.call(this, r), (this.hT = "14"));
};
T(u.asn1.DERTeletexString, u.asn1.DERAbstractString);
u.asn1.DERIA5String = function (r) {
  (u.asn1.DERIA5String.superclass.constructor.call(this, r), (this.hT = "16"));
};
T(u.asn1.DERIA5String, u.asn1.DERAbstractString);
u.asn1.DERUTCTime = function (r) {
  (u.asn1.DERUTCTime.superclass.constructor.call(this, r),
    (this.hT = "17"),
    (this.setByDate = function (t) {
      ((this.hTLV = null),
        (this.isModified = !0),
        (this.date = t),
        (this.s = this.formatDate(this.date, "utc")),
        (this.hV = stohex(this.s)));
    }),
    (this.getFreshValueHex = function () {
      return (
        typeof this.date > "u" &&
          typeof this.s > "u" &&
          ((this.date = new Date()), (this.s = this.formatDate(this.date, "utc")), (this.hV = stohex(this.s))),
        this.hV
      );
    }),
    r !== void 0 &&
      (r.str !== void 0
        ? this.setString(r.str)
        : typeof r == "string" && r.match(/^[0-9]{12}Z$/)
          ? this.setString(r)
          : r.hex !== void 0
            ? this.setStringHex(r.hex)
            : r.date !== void 0 && this.setByDate(r.date)));
};
T(u.asn1.DERUTCTime, u.asn1.DERAbstractTime);
u.asn1.DERGeneralizedTime = function (r) {
  (u.asn1.DERGeneralizedTime.superclass.constructor.call(this, r),
    (this.hT = "18"),
    (this.withMillis = !1),
    (this.setByDate = function (t) {
      ((this.hTLV = null),
        (this.isModified = !0),
        (this.date = t),
        (this.s = this.formatDate(this.date, "gen", this.withMillis)),
        (this.hV = stohex(this.s)));
    }),
    (this.getFreshValueHex = function () {
      return (
        this.date === void 0 &&
          this.s === void 0 &&
          ((this.date = new Date()),
          (this.s = this.formatDate(this.date, "gen", this.withMillis)),
          (this.hV = stohex(this.s))),
        this.hV
      );
    }),
    r !== void 0 &&
      (r.str !== void 0
        ? this.setString(r.str)
        : typeof r == "string" && r.match(/^[0-9]{14}Z$/)
          ? this.setString(r)
          : r.hex !== void 0
            ? this.setStringHex(r.hex)
            : r.date !== void 0 && this.setByDate(r.date),
      r.millis === !0 && (this.withMillis = !0)));
};
T(u.asn1.DERGeneralizedTime, u.asn1.DERAbstractTime);
u.asn1.DERSequence = function (r) {
  (u.asn1.DERSequence.superclass.constructor.call(this, r),
    (this.hT = "30"),
    (this.getFreshValueHex = function () {
      for (var t = "", e = 0; e < this.asn1Array.length; e++) {
        var i = this.asn1Array[e];
        t += i.getEncodedHex();
      }
      return ((this.hV = t), this.hV);
    }));
};
T(u.asn1.DERSequence, u.asn1.DERAbstractStructured);
u.asn1.DERSet = function (r) {
  (u.asn1.DERSet.superclass.constructor.call(this, r),
    (this.hT = "31"),
    (this.sortFlag = !0),
    (this.getFreshValueHex = function () {
      for (var t = new Array(), e = 0; e < this.asn1Array.length; e++) {
        var i = this.asn1Array[e];
        t.push(i.getEncodedHex());
      }
      return (this.sortFlag == !0 && t.sort(), (this.hV = t.join("")), this.hV);
    }),
    typeof r < "u" && typeof r.sortflag < "u" && r.sortflag == !1 && (this.sortFlag = !1));
};
T(u.asn1.DERSet, u.asn1.DERAbstractStructured);
u.asn1.DERTaggedObject = function (r) {
  (u.asn1.DERTaggedObject.superclass.constructor.call(this),
    (this.hT = "a0"),
    (this.hV = ""),
    (this.isExplicit = !0),
    (this.asn1Object = null),
    (this.setASN1Object = function (t, e, i) {
      ((this.hT = e),
        (this.isExplicit = t),
        (this.asn1Object = i),
        this.isExplicit
          ? ((this.hV = this.asn1Object.getEncodedHex()), (this.hTLV = null), (this.isModified = !0))
          : ((this.hV = null),
            (this.hTLV = i.getEncodedHex()),
            (this.hTLV = this.hTLV.replace(/^../, e)),
            (this.isModified = !1)));
    }),
    (this.getFreshValueHex = function () {
      return this.hV;
    }),
    typeof r < "u" &&
      (typeof r.tag < "u" && (this.hT = r.tag),
      typeof r.explicit < "u" && (this.isExplicit = r.explicit),
      typeof r.obj < "u" &&
        ((this.asn1Object = r.obj), this.setASN1Object(this.isExplicit, this.hT, this.asn1Object))));
};
T(u.asn1.DERTaggedObject, u.asn1.ASN1Object);
var _e = (function () {
    var r = function (t, e) {
      return (
        (r =
          Object.setPrototypeOf ||
          ({ __proto__: [] } instanceof Array &&
            function (i, n) {
              i.__proto__ = n;
            }) ||
          function (i, n) {
            for (var s in n) Object.prototype.hasOwnProperty.call(n, s) && (i[s] = n[s]);
          }),
        r(t, e)
      );
    };
    return function (t, e) {
      if (typeof e != "function" && e !== null)
        throw new TypeError("Class extends value " + String(e) + " is not a constructor or null");
      r(t, e);
      function i() {
        this.constructor = t;
      }
      t.prototype = e === null ? Object.create(e) : ((i.prototype = e.prototype), new i());
    };
  })(),
  Ct = (function (r) {
    _e(t, r);
    function t(e) {
      var i = r.call(this) || this;
      return (
        e &&
          (typeof e == "string"
            ? i.parseKey(e)
            : (t.hasPrivateKeyProperty(e) || t.hasPublicKeyProperty(e)) && i.parsePropertiesFrom(e)),
        i
      );
    }
    return (
      (t.prototype.parseKey = function (e) {
        try {
          var i = 0,
            n = 0,
            s = /^\s*(?:[0-9A-Fa-f][0-9A-Fa-f]\s*)+$/,
            o = s.test(e) ? oe.decode(e) : pt.unarmor(e),
            a = ue.decode(o);
          if ((a.sub.length === 3 && (a = a.sub[2].sub[0]), a.sub.length === 9)) {
            ((i = a.sub[1].getHexStringValue()),
              (this.n = w(i, 16)),
              (n = a.sub[2].getHexStringValue()),
              (this.e = parseInt(n, 16)));
            var h = a.sub[3].getHexStringValue();
            this.d = w(h, 16);
            var f = a.sub[4].getHexStringValue();
            this.p = w(f, 16);
            var l = a.sub[5].getHexStringValue();
            this.q = w(l, 16);
            var c = a.sub[6].getHexStringValue();
            this.dmp1 = w(c, 16);
            var v = a.sub[7].getHexStringValue();
            this.dmq1 = w(v, 16);
            var d = a.sub[8].getHexStringValue();
            this.coeff = w(d, 16);
          } else if (a.sub.length === 2)
            if (a.sub[0].sub) {
              var m = a.sub[1],
                S = m.sub[0];
              ((i = S.sub[0].getHexStringValue()),
                (this.n = w(i, 16)),
                (n = S.sub[1].getHexStringValue()),
                (this.e = parseInt(n, 16)));
            } else
              ((i = a.sub[0].getHexStringValue()),
                (this.n = w(i, 16)),
                (n = a.sub[1].getHexStringValue()),
                (this.e = parseInt(n, 16)));
          else return !1;
          return !0;
        } catch {
          return !1;
        }
      }),
      (t.prototype.getPrivateBaseKey = function () {
        var e = {
            array: [
              new u.asn1.DERInteger({ int: 0 }),
              new u.asn1.DERInteger({ bigint: this.n }),
              new u.asn1.DERInteger({ int: this.e }),
              new u.asn1.DERInteger({ bigint: this.d }),
              new u.asn1.DERInteger({ bigint: this.p }),
              new u.asn1.DERInteger({ bigint: this.q }),
              new u.asn1.DERInteger({ bigint: this.dmp1 }),
              new u.asn1.DERInteger({ bigint: this.dmq1 }),
              new u.asn1.DERInteger({ bigint: this.coeff }),
            ],
          },
          i = new u.asn1.DERSequence(e);
        return i.getEncodedHex();
      }),
      (t.prototype.getPrivateBaseKeyB64 = function () {
        return Q(this.getPrivateBaseKey());
      }),
      (t.prototype.getPublicBaseKey = function () {
        var e = new u.asn1.DERSequence({
            array: [new u.asn1.DERObjectIdentifier({ oid: "1.2.840.113549.1.1.1" }), new u.asn1.DERNull()],
          }),
          i = new u.asn1.DERSequence({
            array: [new u.asn1.DERInteger({ bigint: this.n }), new u.asn1.DERInteger({ int: this.e })],
          }),
          n = new u.asn1.DERBitString({ hex: "00" + i.getEncodedHex() }),
          s = new u.asn1.DERSequence({ array: [e, n] });
        return s.getEncodedHex();
      }),
      (t.prototype.getPublicBaseKeyB64 = function () {
        return Q(this.getPublicBaseKey());
      }),
      (t.wordwrap = function (e, i) {
        if (((i = i || 64), !e)) return e;
        var n =
          "(.{1," +
          i +
          `})( +|$
?)|(.{1,` +
          i +
          "})";
        return e.match(RegExp(n, "g")).join(`
`);
      }),
      (t.prototype.getPrivateKey = function () {
        var e = `-----BEGIN RSA PRIVATE KEY-----
`;
        return (
          (e +=
            t.wordwrap(this.getPrivateBaseKeyB64()) +
            `
`),
          (e += "-----END RSA PRIVATE KEY-----"),
          e
        );
      }),
      (t.prototype.getPublicKey = function () {
        var e = `-----BEGIN PUBLIC KEY-----
`;
        return (
          (e +=
            t.wordwrap(this.getPublicBaseKeyB64()) +
            `
`),
          (e += "-----END PUBLIC KEY-----"),
          e
        );
      }),
      (t.hasPublicKeyProperty = function (e) {
        return ((e = e || {}), e.hasOwnProperty("n") && e.hasOwnProperty("e"));
      }),
      (t.hasPrivateKeyProperty = function (e) {
        return (
          (e = e || {}),
          e.hasOwnProperty("n") &&
            e.hasOwnProperty("e") &&
            e.hasOwnProperty("d") &&
            e.hasOwnProperty("p") &&
            e.hasOwnProperty("q") &&
            e.hasOwnProperty("dmp1") &&
            e.hasOwnProperty("dmq1") &&
            e.hasOwnProperty("coeff")
        );
      }),
      (t.prototype.parsePropertiesFrom = function (e) {
        ((this.n = e.n),
          (this.e = e.e),
          e.hasOwnProperty("d") &&
            ((this.d = e.d),
            (this.p = e.p),
            (this.q = e.q),
            (this.dmp1 = e.dmp1),
            (this.dmq1 = e.dmq1),
            (this.coeff = e.coeff)));
      }),
      t
    );
  })(Oe),
  Le = {},
  dt,
  Pe = typeof process < "u" ? ((dt = Le) === null || dt === void 0 ? void 0 : dt.npm_package_version) : void 0,
  Me = (function () {
    function r(t) {
      (t === void 0 && (t = {}),
        (this.default_key_size = t.default_key_size ? parseInt(t.default_key_size, 10) : 1024),
        (this.default_public_exponent = t.default_public_exponent || "010001"),
        (this.log = t.log || !1),
        (this.key = t.key || null));
    }
    return (
      (r.prototype.setKey = function (t) {
        t
          ? (this.log && this.key && console.warn("A key was already set, overriding existing."),
            (this.key = new Ct(t)))
          : !this.key && this.log && console.error("A key was not set.");
      }),
      (r.prototype.setPrivateKey = function (t) {
        this.setKey(t);
      }),
      (r.prototype.setPublicKey = function (t) {
        this.setKey(t);
      }),
      (r.prototype.decrypt = function (t) {
        try {
          return this.getKey().decrypt(Tt(t));
        } catch {
          return !1;
        }
      }),
      (r.prototype.encrypt = function (t) {
        try {
          return Q(this.getKey().encrypt(t));
        } catch {
          return !1;
        }
      }),
      (r.prototype.encryptOAEP = function (t) {
        try {
          return Q(this.getKey().encrypt(t, Ce));
        } catch {
          return !1;
        }
      }),
      (r.prototype.sign = function (t, e, i) {
        (e === void 0 &&
          (e = function (n) {
            return n;
          }),
          i === void 0 && (i = ""));
        try {
          return Q(this.getKey().sign(t, e, i));
        } catch {
          return !1;
        }
      }),
      (r.prototype.signSha256 = function (t) {
        return this.sign(
          t,
          function (e) {
            return Bt(vt(e));
          },
          "sha256",
        );
      }),
      (r.prototype.verify = function (t, e, i) {
        i === void 0 &&
          (i = function (n) {
            return n;
          });
        try {
          return this.getKey().verify(t, Tt(e), i);
        } catch {
          return !1;
        }
      }),
      (r.prototype.verifySha256 = function (t, e) {
        return this.verify(t, e, function (i) {
          return Bt(vt(i));
        });
      }),
      (r.prototype.getKey = function (t) {
        if (!this.key) {
          if (((this.key = new Ct()), t && {}.toString.call(t) === "[object Function]")) {
            this.key.generateAsync(this.default_key_size, this.default_public_exponent, t);
            return;
          }
          this.key.generate(this.default_key_size, this.default_public_exponent);
        }
        return this.key;
      }),
      (r.prototype.getPrivateKey = function () {
        return this.getKey().getPrivateKey();
      }),
      (r.prototype.getPrivateKeyB64 = function () {
        return this.getKey().getPrivateBaseKeyB64();
      }),
      (r.prototype.getPublicKey = function () {
        return this.getKey().getPublicKey();
      }),
      (r.prototype.getPublicKeyB64 = function () {
        return this.getKey().getPublicBaseKeyB64();
      }),
      (r.version = Pe),
      r
    );
  })();
class ot {
  headers = null;
  async build() {
    if (!this.headers) {
      const e = (await window.utils.systemInfo.getUuid()).replaceAll("-", "").substring(0, 22);
      this.headers = { "X-Tone-RequestId": `${e}_${ht().unix()}`, Source: "api", "Content-Type": "application/json" };
    }
    return this.headers;
  }
  async refresh() {
    this.headers = null;
  }
}
class H {
  static instance = null;
  initPromise = null;
  config;
  deviceId = "";
  http;
  constructor() {}
  encryptWithRSA(t) {
    const e = new Me();
    e.setPublicKey(A.aisee.aiSeePubKey);
    const i = e.encrypt(t);
    return i || (console.error("Aisee RSA encrypt error"), "");
  }
  static async getInstance() {
    return (
      H.instance || ((H.instance = new H()), (H.instance.initPromise = H.instance.initialize())),
      await H.instance.initPromise,
      H.instance
    );
  }
  async initialize() {
    ((this.config = await Ot()),
      (this.deviceId = await $t()),
      (this.http = new Ft({ baseURL: A.aisee.aiSeeUrl, timeout: 1e4, maxRetries: 1 })));
  }
  async aiSeeFeedbacks(t, e, i, n) {
    try {
      const s = await this.getRsaSecretData(e, i),
        o = `feedbacks?appId=${A.aisee.aiSeeAppid}&data=${s}`,
        a = {
          message: t.message,
          levelId: A.aisee.moduleIds[t.moduleName],
          img: t.img,
          attach: t.attach,
          abnormalModule: "",
          errorCode: "",
        },
        h = this.config?.getLauncherConfig(),
        f = {
          ...a,
          partId: e ? "2" : "1",
          customField: {
            custom_openid: e || "0",
            custom_deviceId: this.deviceId,
            custom_launcherVersion: h?.version || "",
            custom_gameId: h?.gameId?.toString() || "",
            custom_contactInfo_qq: n?.contactInfo_qq,
            custom_contactInfo_wx: n?.contactInfo_wx,
          },
        };
      return await this.http.post(o, f, void 0, new ot());
    } catch (s) {
      return (
        console.error("aiSeeFeedbacks error:", s),
        { status: "error", errcode: -1, msg: `aiSeeFeedbacks error: ${s}` }
      );
    }
  }
  async uploadIssueFeedbackFile(t, e) {
    const i = `${ht().format("YYYYMMDDHHmmss")}.zip`,
      n = "issue-feedback-content.txt";
    try {
      const s = this.config?.getLauncherConfig(),
        o = s?.version;
      let a;
      try {
        a = (await Qt(["gameVersion"])).gameVersion;
      } catch {
        a = void 0;
      }
      const h = (A.aisee.gameLogDirNames?.length ?? 0) > 0,
        f = !h && !!e?.includeLog && !!A.aisee.gameLogDirs?.length,
        l = h ? !!e?.includeGameLog : f;
      if (e) {
        let E = `${Object.entries(e)
          .filter(([g]) => g !== "includeLog" && g !== "includeGameLog" && g !== "gameLogFiles")
          ?.map(([g, V]) => {
            const F = [g, V];
            return (
              g === "images" &&
                (F[1] = V?.map(({ url: P, name: J }) => `${J}：${P}`).join(`\r
`)),
              F.join(`：\r
`)
            );
          }).join(`\r
`)}
  \r
反馈时间：\r
${ht().format("YYYYMMDD HH:mm:ss")}
  \r
用户openid：\r
${t?.loginInfo?.openid || "0"}
  \r
QQ号：\r
${e?.contactInfo_qq || ""}
  \r
微信号：\r
${e?.contactInfo_wx || ""}
  \r
区服信息：\r
${e?.mapleInfo || ""}
  \r
设备id：\r
${this.deviceId}
  \r
启动器版本号：\r
${o}
  \r
游戏gameid：\r
${s?.gameId}
  \r
游戏版本号：\r
${a ?? ""}`;
        if (l) {
          const g = await Ut(),
            V = await jt(),
            F = await zt();
          E += `\r
系统版本：\r
${g}
        \r
内存大小：\r
${V}
        \r
显卡信息：\r
${F}
        `;
        }
        (await window.infras.logger.writeToLogFile(n, E)) ||
          console.error("uploadIssueFeedbackFile writeToLogFile failed");
      }
      let c = [];
      e?.images &&
        (c = e.images
          .map((E) => {
            const k = E.originFileObj;
            return { name: E.name, path: k?.path ?? "" };
          })
          .filter((E) => !!E.path));
      const v = 7,
        m = e?.includeLog ? 60 : 0;
      let S = null;
      if (l) {
        let E;
        (h
          ? (E = (e?.gameLogFiles ?? []).map((k) => k.fileName))
          : (E = (await window.infras.logger.getGameLogFiles()).map((g) => g.fileName)),
          E.length &&
            ((S = await window.infras.logger.createGameLogZip(E)),
            S || console.warn("uploadIssueFeedbackFile createGameLogZip failed, continue without game log zip")));
      }
      let b = null;
      A.aisee.petLogDirName &&
        A.aisee.petLogDirName.trim().length > 0 &&
        ((b = await window.infras.logger.createPetLogZip()),
        b || console.warn("uploadIssueFeedbackFile createPetLogZip failed, continue without pet log zip"));
      let O = null;
      A.login?.qqLoginType == Zt.SSO &&
        ((O = await window.infras.logger.createSSOLogZip()),
        O || console.warn("uploadIssueFeedbackFile createSSOLogZip failed, continue without sso log zip"));
      const R = await window.infras.logger.compressLogAndAttachFile(i, c, v, m, S ?? void 0, b ?? void 0, O ?? void 0);
      if (!R) return (console.error("uploadIssueFeedbackFile compressLogAndAttachFile failed"), null);
      const L = await (await N.getInstance()).uploadFileToCos(new Blob([R.buffer]), i, t?.isLogin);
      return L?.url ? L : (console.error("uploadIssueFeedbackFile uploadFileToCos failed"), null);
    } catch (s) {
      return (console.error("uploadIssueFeedbackFile error:", s), null);
    } finally {
      (window.infras.logger.deleteLogFile(n),
        window.infras.logger.deleteLogFile(i),
        window.infras.logger.deleteLogFile(Gt),
        window.infras.logger.deleteLogFile(Yt),
        window.infras.logger.deleteLogFile("ssologin.zip"));
    }
  }
  async getFeedbackMessages(t) {
    try {
      const e = Date.now(),
        i = this.encryptWithRSA(`userid=${t || this.deviceId}&t=${e}`),
        n = `get-feedbacks?appId=${A.aisee.aiSeeAppid}&start=0&limit=20&filter=0&data=${i}`;
      return await this.http.get(n, void 0, new ot());
    } catch (e) {
      return (console.error(`getFeedbackMessages Failed: ${e.message || e}`), null);
    }
  }
  async reportFeedback(t, e) {
    try {
      const i = Date.now(),
        n = this.encryptWithRSA(`t=${i}&userid=${e || this.deviceId}&fid=${t}`),
        s = `report-feedback?appId=${A.aisee.aiSeeAppid}&data=${n}`,
        o = { eventType: "read" };
      return await this.http.post(s, o, void 0, new ot());
    } catch (i) {
      return (console.error(`reportFeedback Failed: ${i.message || i}`), null);
    }
  }
  async delFeedback(t, e) {
    try {
      const i = Date.now(),
        n = this.encryptWithRSA(`t=${i}&userid=${e || this.deviceId}&fid=${t}`),
        s = `del-feedback?appId=${A.aisee.aiSeeAppid}&data=${n}`;
      return await this.http.delete(s, void 0, new ot());
    } catch (i) {
      return (console.error(`delFeedback Failed: ${i.message || i}`), null);
    }
  }
  async replaceHostToCDN(t) {
    try {
      const e = new URL(t),
        n = (await N.getInstance()).credentialHost || A.aisee.cdnHost;
      return ((e.hostname = n?.replace(/^https?:\/\//, "")), e.toString());
    } catch (e) {
      return (console.error(`replaceHostToCDN error: ${e}`), t);
    }
  }
  async getRsaSecretData(t, e) {
    const i = Date.now(),
      s = `userid=${t || Vt.hash(this.deviceId)}&t=${i}&username=${e}&version=${this.config?.getLauncherConfig().version}&deviceId=${this.deviceId}`;
    return this.encryptWithRSA(s);
  }
}
export { H as A, N as C, ee as a };
