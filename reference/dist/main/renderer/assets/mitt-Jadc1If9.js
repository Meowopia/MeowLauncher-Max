import {
  aj as Te,
  l as Ae,
  O as A,
  C as Ie,
  aq as Ve,
  J as v,
  a1 as P,
  a2 as R,
  a3 as $,
  bP as we,
  az as Ge,
  P as pe,
  U as xe,
  T as _e,
  aL as B,
} from "./tailwind-DQtP6n5j.js";
import { M as $e, G as Q, a as re, P as b, D as C, U as ve, S as ce, c as V } from "./configs-4OMm7zpv.js";
var be = { exports: {} };
(function (e, t) {
  (function (n, a) {
    e.exports = a();
  })(Te, function () {
    var n = 1e3,
      a = 6e4,
      s = 36e5,
      i = "millisecond",
      o = "second",
      d = "minute",
      h = "hour",
      S = "day",
      M = "week",
      U = "month",
      O = "quarter",
      w = "year",
      g = "date",
      c = "Invalid Date",
      y = /^(\d{4})[-/]?(\d{1,2})?[-/]?(\d{0,2})[Tt\s]*(\d{1,2})?:?(\d{1,2})?:?(\d{1,2})?[.:]?(\d+)?$/,
      J = /\[([^\]]+)]|Y{1,4}|M{1,4}|D{1,2}|d{1,4}|H{1,2}|h{1,2}|a|A|m{1,2}|s{1,2}|Z{1,2}|SSS/g,
      q = {
        name: "en",
        weekdays: "Sunday_Monday_Tuesday_Wednesday_Thursday_Friday_Saturday".split("_"),
        months: "January_February_March_April_May_June_July_August_September_October_November_December".split("_"),
        ordinal: function (m) {
          var u = ["th", "st", "nd", "rd"],
            r = m % 100;
          return "[" + m + (u[(r - 20) % 10] || u[r] || u[0]) + "]";
        },
      },
      E = function (m, u, r) {
        var f = String(m);
        return !f || f.length >= u ? m : "" + Array(u + 1 - f.length).join(r) + m;
      },
      he = {
        s: E,
        z: function (m) {
          var u = -m.utcOffset(),
            r = Math.abs(u),
            f = Math.floor(r / 60),
            l = r % 60;
          return (u <= 0 ? "+" : "-") + E(f, 2, "0") + ":" + E(l, 2, "0");
        },
        m: function m(u, r) {
          if (u.date() < r.date()) return -m(r, u);
          var f = 12 * (r.year() - u.year()) + (r.month() - u.month()),
            l = u.clone().add(f, U),
            p = r - l < 0,
            I = u.clone().add(f + (p ? -1 : 1), U);
          return +(-(f + (r - l) / (p ? l - I : I - l)) || 0);
        },
        a: function (m) {
          return m < 0 ? Math.ceil(m) || 0 : Math.floor(m);
        },
        p: function (m) {
          return (
            { M: U, y: w, w: M, d: S, D: g, h, m: d, s: o, ms: i, Q: O }[m] ||
            String(m || "")
              .toLowerCase()
              .replace(/s$/, "")
          );
        },
        u: function (m) {
          return m === void 0;
        },
      },
      j = "en",
      W = {};
    W[j] = q;
    var ne = "$isDayjsObject",
      se = function (m) {
        return m instanceof fe || !(!m || !m[ne]);
      },
      Y = function m(u, r, f) {
        var l;
        if (!u) return j;
        if (typeof u == "string") {
          var p = u.toLowerCase();
          (W[p] && (l = p), r && ((W[p] = r), (l = p)));
          var I = u.split("-");
          if (!l && I.length > 1) return m(I[0]);
        } else {
          var G = u.name;
          ((W[G] = u), (l = G));
        }
        return (!f && l && (j = l), l || (!f && j));
      },
      F = function (m, u) {
        if (se(m)) return m.clone();
        var r = typeof u == "object" ? u : {};
        return ((r.date = m), (r.args = arguments), new fe(r));
      },
      D = he;
    ((D.l = Y),
      (D.i = se),
      (D.w = function (m, u) {
        return F(m, { locale: u.$L, utc: u.$u, x: u.$x, $offset: u.$offset });
      }));
    var fe = (function () {
        function m(r) {
          ((this.$L = Y(r.locale, null, !0)), this.parse(r), (this.$x = this.$x || r.x || {}), (this[ne] = !0));
        }
        var u = m.prototype;
        return (
          (u.parse = function (r) {
            ((this.$d = (function (f) {
              var l = f.date,
                p = f.utc;
              if (l === null) return new Date(NaN);
              if (D.u(l)) return new Date();
              if (l instanceof Date) return new Date(l);
              if (typeof l == "string" && !/Z$/i.test(l)) {
                var I = l.match(y);
                if (I) {
                  var G = I[2] - 1 || 0,
                    k = (I[7] || "0").substring(0, 3);
                  return p
                    ? new Date(Date.UTC(I[1], G, I[3] || 1, I[4] || 0, I[5] || 0, I[6] || 0, k))
                    : new Date(I[1], G, I[3] || 1, I[4] || 0, I[5] || 0, I[6] || 0, k);
                }
              }
              return new Date(l);
            })(r)),
              this.init());
          }),
          (u.init = function () {
            var r = this.$d;
            ((this.$y = r.getFullYear()),
              (this.$M = r.getMonth()),
              (this.$D = r.getDate()),
              (this.$W = r.getDay()),
              (this.$H = r.getHours()),
              (this.$m = r.getMinutes()),
              (this.$s = r.getSeconds()),
              (this.$ms = r.getMilliseconds()));
          }),
          (u.$utils = function () {
            return D;
          }),
          (u.isValid = function () {
            return this.$d.toString() !== c;
          }),
          (u.isSame = function (r, f) {
            var l = F(r);
            return this.startOf(f) <= l && l <= this.endOf(f);
          }),
          (u.isAfter = function (r, f) {
            return F(r) < this.startOf(f);
          }),
          (u.isBefore = function (r, f) {
            return this.endOf(f) < F(r);
          }),
          (u.$g = function (r, f, l) {
            return D.u(r) ? this[f] : this.set(l, r);
          }),
          (u.unix = function () {
            return Math.floor(this.valueOf() / 1e3);
          }),
          (u.valueOf = function () {
            return this.$d.getTime();
          }),
          (u.startOf = function (r, f) {
            var l = this,
              p = !!D.u(f) || f,
              I = D.p(r),
              G = function (ee, N) {
                var K = D.w(l.$u ? Date.UTC(l.$y, N, ee) : new Date(l.$y, N, ee), l);
                return p ? K : K.endOf(S);
              },
              k = function (ee, N) {
                return D.w(l.toDate()[ee].apply(l.toDate("s"), (p ? [0, 0, 0, 0] : [23, 59, 59, 999]).slice(N)), l);
              },
              L = this.$W,
              T = this.$M,
              z = this.$D,
              ae = "set" + (this.$u ? "UTC" : "");
            switch (I) {
              case w:
                return p ? G(1, 0) : G(31, 11);
              case U:
                return p ? G(1, T) : G(0, T + 1);
              case M:
                var X = this.$locale().weekStart || 0,
                  ie = (L < X ? L + 7 : L) - X;
                return G(p ? z - ie : z + (6 - ie), T);
              case S:
              case g:
                return k(ae + "Hours", 0);
              case h:
                return k(ae + "Minutes", 1);
              case d:
                return k(ae + "Seconds", 2);
              case o:
                return k(ae + "Milliseconds", 3);
              default:
                return this.clone();
            }
          }),
          (u.endOf = function (r) {
            return this.startOf(r, !1);
          }),
          (u.$set = function (r, f) {
            var l,
              p = D.p(r),
              I = "set" + (this.$u ? "UTC" : ""),
              G = ((l = {}),
              (l[S] = I + "Date"),
              (l[g] = I + "Date"),
              (l[U] = I + "Month"),
              (l[w] = I + "FullYear"),
              (l[h] = I + "Hours"),
              (l[d] = I + "Minutes"),
              (l[o] = I + "Seconds"),
              (l[i] = I + "Milliseconds"),
              l)[p],
              k = p === S ? this.$D + (f - this.$W) : f;
            if (p === U || p === w) {
              var L = this.clone().set(g, 1);
              (L.$d[G](k), L.init(), (this.$d = L.set(g, Math.min(this.$D, L.daysInMonth())).$d));
            } else G && this.$d[G](k);
            return (this.init(), this);
          }),
          (u.set = function (r, f) {
            return this.clone().$set(r, f);
          }),
          (u.get = function (r) {
            return this[D.p(r)]();
          }),
          (u.add = function (r, f) {
            var l,
              p = this;
            r = Number(r);
            var I = D.p(f),
              G = function (T) {
                var z = F(p);
                return D.w(z.date(z.date() + Math.round(T * r)), p);
              };
            if (I === U) return this.set(U, this.$M + r);
            if (I === w) return this.set(w, this.$y + r);
            if (I === S) return G(1);
            if (I === M) return G(7);
            var k = ((l = {}), (l[d] = a), (l[h] = s), (l[o] = n), l)[I] || 1,
              L = this.$d.getTime() + r * k;
            return D.w(L, this);
          }),
          (u.subtract = function (r, f) {
            return this.add(-1 * r, f);
          }),
          (u.format = function (r) {
            var f = this,
              l = this.$locale();
            if (!this.isValid()) return l.invalidDate || c;
            var p = r || "YYYY-MM-DDTHH:mm:ssZ",
              I = D.z(this),
              G = this.$H,
              k = this.$m,
              L = this.$M,
              T = l.weekdays,
              z = l.months,
              ae = l.meridiem,
              X = function (N, K, oe, ge) {
                return (N && (N[K] || N(f, p))) || oe[K].slice(0, ge);
              },
              ie = function (N) {
                return D.s(G % 12 || 12, N, "0");
              },
              ee =
                ae ||
                function (N, K, oe) {
                  var ge = N < 12 ? "AM" : "PM";
                  return oe ? ge.toLowerCase() : ge;
                };
            return p.replace(J, function (N, K) {
              return (
                K ||
                (function (oe) {
                  switch (oe) {
                    case "YY":
                      return String(f.$y).slice(-2);
                    case "YYYY":
                      return D.s(f.$y, 4, "0");
                    case "M":
                      return L + 1;
                    case "MM":
                      return D.s(L + 1, 2, "0");
                    case "MMM":
                      return X(l.monthsShort, L, z, 3);
                    case "MMMM":
                      return X(z, L);
                    case "D":
                      return f.$D;
                    case "DD":
                      return D.s(f.$D, 2, "0");
                    case "d":
                      return String(f.$W);
                    case "dd":
                      return X(l.weekdaysMin, f.$W, T, 2);
                    case "ddd":
                      return X(l.weekdaysShort, f.$W, T, 3);
                    case "dddd":
                      return T[f.$W];
                    case "H":
                      return String(G);
                    case "HH":
                      return D.s(G, 2, "0");
                    case "h":
                      return ie(1);
                    case "hh":
                      return ie(2);
                    case "a":
                      return ee(G, k, !0);
                    case "A":
                      return ee(G, k, !1);
                    case "m":
                      return String(k);
                    case "mm":
                      return D.s(k, 2, "0");
                    case "s":
                      return String(f.$s);
                    case "ss":
                      return D.s(f.$s, 2, "0");
                    case "SSS":
                      return D.s(f.$ms, 3, "0");
                    case "Z":
                      return I;
                  }
                  return null;
                })(N) ||
                I.replace(":", "")
              );
            });
          }),
          (u.utcOffset = function () {
            return 15 * -Math.round(this.$d.getTimezoneOffset() / 15);
          }),
          (u.diff = function (r, f, l) {
            var p,
              I = this,
              G = D.p(f),
              k = F(r),
              L = (k.utcOffset() - this.utcOffset()) * a,
              T = this - k,
              z = function () {
                return D.m(I, k);
              };
            switch (G) {
              case w:
                p = z() / 12;
                break;
              case U:
                p = z();
                break;
              case O:
                p = z() / 3;
                break;
              case M:
                p = (T - L) / 6048e5;
                break;
              case S:
                p = (T - L) / 864e5;
                break;
              case h:
                p = T / s;
                break;
              case d:
                p = T / a;
                break;
              case o:
                p = T / n;
                break;
              default:
                p = T;
            }
            return l ? p : D.a(p);
          }),
          (u.daysInMonth = function () {
            return this.endOf(U).$D;
          }),
          (u.$locale = function () {
            return W[this.$L];
          }),
          (u.locale = function (r, f) {
            if (!r) return this.$L;
            var l = this.clone(),
              p = Y(r, f, !0);
            return (p && (l.$L = p), l);
          }),
          (u.clone = function () {
            return D.w(this.$d, this);
          }),
          (u.toDate = function () {
            return new Date(this.valueOf());
          }),
          (u.toJSON = function () {
            return this.isValid() ? this.toISOString() : null;
          }),
          (u.toISOString = function () {
            return this.$d.toISOString();
          }),
          (u.toString = function () {
            return this.$d.toUTCString();
          }),
          m
        );
      })(),
      Ce = fe.prototype;
    return (
      (F.prototype = Ce),
      [
        ["$ms", i],
        ["$s", o],
        ["$m", d],
        ["$H", h],
        ["$W", S],
        ["$M", U],
        ["$y", w],
        ["$D", g],
      ].forEach(function (m) {
        Ce[m[1]] = function (u) {
          return this.$g(u, m[0], m[1]);
        };
      }),
      (F.extend = function (m, u) {
        return (m.$i || (m(u, fe, F), (m.$i = !0)), F);
      }),
      (F.locale = Y),
      (F.isDayjs = se),
      (F.unix = function (m) {
        return F(1e3 * m);
      }),
      (F.en = W[j]),
      (F.Ls = W),
      (F.p = {}),
      F
    );
  });
})(be);
var He = be.exports;
const Ne = Ae(He);
function We(e = location.href) {
  const t = e || "",
    n = t.indexOf("?");
  return n === -1 ? {} : Be(t.substring(n + 1, t.length));
}
function Be(e) {
  return e
    .split("&")
    .filter(Boolean)
    .reduce((t, n) => {
      const [a, s] = n.split("=");
      return { ...t, [a]: decodeURIComponent(s || "") };
    }, {});
}
const me = (e) => (e === "session" ? sessionStorage : localStorage),
  je = (e, t, n = "local") => {
    me(n).setItem(e, t);
  },
  qe = (e, t = "local") => {
    const n = me(t).getItem(e);
    return n === "true" ? !0 : n === "false" ? !1 : null;
  },
  Tt = (e, t, n = "local") => {
    const a = JSON.stringify(t);
    me(n).setItem(e, a);
  },
  At = (e, t = "local") => {
    const n = me(t).getItem(e);
    if (n !== null) return JSON.parse(n);
  },
  Ye = {
    syncMode: !1,
    itemHeight: 35,
    itemMargin: 16,
    itemWidth: 326,
    left: 1186,
    top: 390,
    loginWindowWith: 1601,
    dwBKColor: 1448481,
    dwTextColor: 16777215,
    btAlpha: 1,
    dwTextColorTip: 9737113,
    dwBKColorSelected: 16777215,
    dwTextColorSelected: 16777215,
    bDoNotUseNoteInfo: 1,
    bSelfDefineTextFont: 1,
    dwFontHeight: 26,
    dwFontWeight: 400,
    szFontName: "方正兰亭黑",
    szUinTipText: "请输入QQ账号",
    szPswTipText: "请输入QQ密码",
    bShowSafeTip: 0,
  },
  xt = {
    syncMode: !1,
    itemHeight: 35,
    itemMargin: 24,
    itemWidth: 348,
    left: 210,
    top: 176,
    loginWindowWith: 720,
    loginWindowHeight: 438,
    dwBKColor: 1448481,
    dwTextColor: 8092539,
    btAlpha: 1,
    dwTextColorTip: 9737113,
    dwBKColorSelected: 16777215,
    dwTextColorSelected: 16777215,
    bDoNotUseNoteInfo: 1,
    bSelfDefineTextFont: 1,
    dwFontHeight: 26,
    dwFontWeight: 400,
    szFontName: "方正兰亭黑",
    szUinTipText: "请输入QQ账号",
    szPswTipText: "请输入QQ密码",
    bShowSafeTip: 0,
  },
  bt = async () => {
    const e = await window.utils.electronStore.storeGet(v.LastLoginType);
    return (console.log("get last login type", e), e);
  },
  Nt = async (e) => {
    (console.log("set last login type", e), await window.utils.electronStore.storeSet(v.LastLoginType, e));
  },
  Re = "is-logged-in",
  Rt = () => {
    je(Re, !0, "session");
  },
  Ot = () => qe(Re, "session"),
  Et = async (e) => {
    await window.utils.electronStore.storeSet(v.AgreementChecked, e);
  },
  zt = async () => await window.utils.electronStore.storeGet(v.AgreementChecked),
  Vt = async () => {
    const e = await window.infras.window.getWebContentZoomFactor(),
      t = { ...Ye };
    if (!ke() && e !== 1)
      for (const s in t) {
        const i = t[s];
        ["top", "left", "itemWidth", "itemHeight", "itemMargin", "dwFontHeight"].includes(s) &&
          Object.assign(t, { [s]: Math.round(i * e) });
      }
    const { width: n, height: a } =
      (ke()
        ? { width: $e.options.width, height: $e.options.height }
        : await window.infras.window.getCurrentWindowSize()) || {};
    return (
      n && Object.assign(t, { loginWindowWith: n, loginWindowHeight: a }),
      sessionStorage.setItem("pwd-pos", JSON.stringify({ ...t, zoomFactor: e })),
      t
    );
  },
  ye =
    "{a https://game.qq.com/contract.shtml}{c #9AD8FF}{f 2}《腾讯游戏许可及服务协议》{/f}{/c}{/a}{c #9AD8FF}{f 2}、{/f}{/c}{a https://game.qq.com/privacy_guide.shtml}{c #9AD8FF}{f 2}《腾讯游戏隐私保护指引》{/f}{/c}{/a}{c #9AD8FF}{f 2}、{/f}{/c}{a https://game.qq.com/privacy_guide_children.shtml}{c #9AD8FF}{f 2}《腾讯游戏儿童隐私保护指引》{/f}{/c}{/a}{c #9AD8FF}{f 2}、{/f}{/c}{a https://game.qq.com/zlkdatasys/privacy_SDK.html}{c #9AD8FF}{f 2}《腾讯游戏第三方信息共享清单》{/f}{/c}{/a}",
  Ue = [
    { title: "腾讯游戏许可及服务协议", url: "https://game.qq.com/contract.shtml" },
    { title: "腾讯游戏隐私保护指引", url: "https://game.qq.com/privacy_guide.shtml" },
    { title: "腾讯游戏儿童隐私保护指引", url: "https://game.qq.com/privacy_guide_children.shtml" },
    { title: "腾讯游戏第三方信息共享清单", url: "https://game.qq.com/zlkdatasys/privacy_SDK.html" },
  ],
  Ke = (e) => {
    if (!e) return Ue;
    try {
      const t = /{a (https?:\/\/[^}]+)}.*?《([^》]+)》/g,
        n = [];
      let a;
      for (; (a = t.exec(e)) !== null;) n.push({ url: a[1], title: a[2] });
      return n;
    } catch (t) {
      return (console.error("parse setup protocol error", t), Ue);
    }
  },
  _t = async () => {
    const e = await A(),
      { setupProtocol: t } = e.getLauncherConfig();
    return Ke(t || ye);
  },
  ke = () => Ie.login?.qqLoginType === Ve.SSO,
  Qe = ["underage", "real_name"],
  Ht = (e) => Qe.includes(e),
  Wt = async () => !!(await window.modules?.platform?.isPlatformMode?.());
var Oe = { exports: {} };
(function (e, t) {
  (function (n, a) {
    e.exports = a();
  })(Te, function () {
    var n = "minute",
      a = /[+-]\d\d(?::?\d\d)?/g,
      s = /([+-]|\d\d)/g;
    return function (i, o, d) {
      var h = o.prototype;
      ((d.utc = function (c) {
        var y = { date: c, utc: !0, args: arguments };
        return new o(y);
      }),
        (h.utc = function (c) {
          var y = d(this.toDate(), { locale: this.$L, utc: !0 });
          return c ? y.add(this.utcOffset(), n) : y;
        }),
        (h.local = function () {
          return d(this.toDate(), { locale: this.$L, utc: !1 });
        }));
      var S = h.parse;
      h.parse = function (c) {
        (c.utc && (this.$u = !0), this.$utils().u(c.$offset) || (this.$offset = c.$offset), S.call(this, c));
      };
      var M = h.init;
      h.init = function () {
        if (this.$u) {
          var c = this.$d;
          ((this.$y = c.getUTCFullYear()),
            (this.$M = c.getUTCMonth()),
            (this.$D = c.getUTCDate()),
            (this.$W = c.getUTCDay()),
            (this.$H = c.getUTCHours()),
            (this.$m = c.getUTCMinutes()),
            (this.$s = c.getUTCSeconds()),
            (this.$ms = c.getUTCMilliseconds()));
        } else M.call(this);
      };
      var U = h.utcOffset;
      h.utcOffset = function (c, y) {
        var J = this.$utils().u;
        if (J(c)) return this.$u ? 0 : J(this.$offset) ? U.call(this) : this.$offset;
        if (
          typeof c == "string" &&
          ((c = (function (j) {
            j === void 0 && (j = "");
            var W = j.match(a);
            if (!W) return null;
            var ne = ("" + W[0]).match(s) || ["-", 0, 0],
              se = ne[0],
              Y = 60 * +ne[1] + +ne[2];
            return Y === 0 ? 0 : se === "+" ? Y : -Y;
          })(c)),
          c === null)
        )
          return this;
        var q = Math.abs(c) <= 16 ? 60 * c : c;
        if (q === 0) return this.utc(y);
        var E = this.clone();
        if (y) return ((E.$offset = q), (E.$u = !1), E);
        var he = this.$u ? this.toDate().getTimezoneOffset() : -1 * this.utcOffset();
        return (((E = this.local().add(q + he, n)).$offset = q), (E.$x.$localOffset = he), E);
      };
      var O = h.format;
      ((h.format = function (c) {
        var y = c || (this.$u ? "YYYY-MM-DDTHH:mm:ss[Z]" : "");
        return O.call(this, y);
      }),
        (h.valueOf = function () {
          var c = this.$utils().u(this.$offset)
            ? 0
            : this.$offset + (this.$x.$localOffset || this.$d.getTimezoneOffset());
          return this.$d.valueOf() - 6e4 * c;
        }),
        (h.isUTC = function () {
          return !!this.$u;
        }),
        (h.toISOString = function () {
          return this.toDate().toISOString();
        }),
        (h.toString = function () {
          return this.toDate().toUTCString();
        }));
      var w = h.toDate;
      h.toDate = function (c) {
        return c === "s" && this.$offset ? d(this.format("YYYY-MM-DD HH:mm:ss:SSS")).toDate() : w.call(this);
      };
      var g = h.diff;
      h.diff = function (c, y, J) {
        if (c && this.$u === c.$u) return g.call(this, c, y, J);
        var q = this.local(),
          E = d(c).local();
        return g.call(q, E, y, J);
      };
    };
  });
})(Oe);
var Ze = Oe.exports;
const Je = Ae(Ze);
function Xe() {
  return et().windowType === "main";
}
function et() {
  return We(window.location.href);
}
const tt = /^[A-Za-z]:\//;
function Pe(e = "") {
  return e && e.replace(/\\/g, "/").replace(tt, (t) => t.toUpperCase());
}
const nt = /^[/\\]{2}/,
  at = /^[/\\](?![/\\])|^[/\\]{2}(?!\.)|^[A-Za-z]:[/\\]/,
  Ee = /^[A-Za-z]:$/,
  st = function (e) {
    if (e.length === 0) return ".";
    e = Pe(e);
    const t = e.match(nt),
      n = de(e),
      a = e[e.length - 1] === "/";
    return (
      (e = ze(e, !n)),
      e.length === 0
        ? n
          ? "/"
          : a
            ? "./"
            : "."
        : (a && (e += "/"), Ee.test(e) && (e += "/"), t ? (n ? `//${e}` : `//./${e}`) : n && !de(e) ? `/${e}` : e)
    );
  },
  it = function (...e) {
    let t = "";
    for (const n of e)
      if (n)
        if (t.length > 0) {
          const a = t[t.length - 1] === "/",
            s = n[0] === "/";
          a && s ? (t += n.slice(1)) : (t += a || s ? n : `/${n}`);
        } else t += n;
    return st(t);
  };
function ot() {
  return typeof process < "u" && typeof process.cwd == "function" ? process.cwd().replace(/\\/g, "/") : "/";
}
const rt = function (...e) {
  e = e.map((a) => Pe(a));
  let t = "",
    n = !1;
  for (let a = e.length - 1; a >= -1 && !n; a--) {
    const s = a >= 0 ? e[a] : ot();
    !s || s.length === 0 || ((t = `${s}/${t}`), (n = de(s)));
  }
  return ((t = ze(t, !n)), n && !de(t) ? `/${t}` : t.length > 0 ? t : ".");
};
function ze(e, t) {
  let n = "",
    a = 0,
    s = -1,
    i = 0,
    o = null;
  for (let d = 0; d <= e.length; ++d) {
    if (d < e.length) o = e[d];
    else {
      if (o === "/") break;
      o = "/";
    }
    if (o === "/") {
      if (!(s === d - 1 || i === 1))
        if (i === 2) {
          if (n.length < 2 || a !== 2 || n[n.length - 1] !== "." || n[n.length - 2] !== ".") {
            if (n.length > 2) {
              const h = n.lastIndexOf("/");
              (h === -1 ? ((n = ""), (a = 0)) : ((n = n.slice(0, h)), (a = n.length - 1 - n.lastIndexOf("/"))),
                (s = d),
                (i = 0));
              continue;
            } else if (n.length > 0) {
              ((n = ""), (a = 0), (s = d), (i = 0));
              continue;
            }
          }
          t && ((n += n.length > 0 ? "/.." : ".."), (a = 2));
        } else (n.length > 0 ? (n += `/${e.slice(s + 1, d)}`) : (n = e.slice(s + 1, d)), (a = d - s - 1));
      ((s = d), (i = 0));
    } else o === "." && i !== -1 ? ++i : (i = -1);
  }
  return n;
}
const de = function (e) {
    return at.test(e);
  },
  ct = function (e) {
    const t = Pe(e).replace(/\/$/, "").split("/").slice(0, -1);
    return (t.length === 1 && Ee.test(t[0]) && (t[0] += "/"), t.join("/") || (de(e) ? "/" : "."));
  };
function De(e) {
  return e.replace(/\//g, "\\");
}
function lt(...e) {
  return De(it(...e));
}
function Me(...e) {
  return De(rt(...e));
}
function ut(e) {
  return De(ct(e));
}
var ue = ((e) => ((e[(e.Manual = 0)] = "Manual"), (e[(e.Auto = 1)] = "Auto"), e))(ue || {}),
  Z = ((e) => ((e[(e.Normal = 0)] = "Normal"), (e[(e.Pre = 1)] = "Pre"), e))(Z || {}),
  te = ((e) => (
    (e[(e.Success = 0)] = "Success"),
    (e[(e.DetectingResource = 1)] = "DetectingResource"),
    (e[(e.Downloading = 2)] = "Downloading"),
    (e[(e.Extracting = 3)] = "Extracting"),
    (e[(e.Merging = 4)] = "Merging"),
    e
  ))(te || {}),
  Se = ((e) => ((e[(e.Success = 0)] = "Success"), (e[(e.Failed = 1)] = "Failed"), e))(Se || {});
class H {
  static instance;
  downloadStartTimes = new Map();
  updateModes = new Map();
  downloadModes = new Map();
  preDownloadSizes = new Map();
  constructor() {}
  static getInstance() {
    return (H.instance || (H.instance = new H()), H.instance);
  }
  async reportGameDownloadStart(t, n, a, s, i = "unknown") {
    const d = s.channelId,
      h = `${d}-${a}`;
    (this.downloadStartTimes.set(h, Date.now()),
      this.updateModes.set(h, 1),
      this.downloadModes.set(h, t),
      await P.getInstance().report({
        table: $.UIFlow,
        eventId: R.LauncherGameDownloadStartUI,
        info: { Para1: 1, Para2: t, Para3: n, Para4: a, Para5: d, Para6: i },
        gameIdentify: s,
      }));
  }
  async reportGameDownloadFinish(t, n, a, s, i, o, d, h, S) {
    const M = S.channelId,
      U = `${M}-0`,
      O = this.updateModes.get(U) ?? 2,
      w = this.downloadStartTimes.get(U) ?? 0,
      g = w > 0 ? Date.now() - w : 0,
      c = this.downloadModes.get(U) ?? 0;
    let y = h === 0 ? a : (this.preDownloadSizes.get(`${M}-1`) ?? 0);
    ((y = y / (1024 * 1024)),
      await P.getInstance().report({
        table: $.UIFlow,
        eventId: R.launcherGameDownloadFinishUI,
        info: {
          Para1: t,
          Para2: n,
          Para3: y,
          Para4: O,
          Para5: s / 1024 / 1024,
          Para6: i,
          Para7: g,
          Para8: c,
          Para9: o ? 1 : 2,
          Para10: d,
          Para11: h,
          Para12: M,
          Para13: 0,
        },
        gameIdentify: S,
      }));
  }
  setPreDownloadSize(t, n) {
    const a = `${t}-1`;
    this.preDownloadSizes.set(a, n);
  }
  async reportGameDownloadCancel(t, n) {
    const a = `${n.channelId}-0`,
      s = this.downloadStartTimes.get(a) ?? 0,
      i = s > 0 ? Date.now() - s : 0;
    await P.getInstance().report({
      table: $.UIFlow,
      eventId: R.launcherGameDownloadCancelUI,
      info: { Para1: t, Para2: i, Para3: 0 },
      gameIdentify: n,
    });
  }
  async reportGameLocateFinish(t, n, a, s, i, o = !1) {
    await P.getInstance().report({
      table: $.UIFlow,
      eventId: o ? R.LauncherGameAutoLocateFinishUI : R.LauncherGameLocateFinishUI,
      info: { Para1: t, Para2: n, Para3: 0, Para4: s ?? "", Para5: i ?? "" },
      gameIdentify: a,
    });
  }
  async reportThinClientEnterGame(t, n, a, s, i, o, d) {
    const h = { Para1: t, Para2: n, Para4: a, Para6: s };
    (t && ((h.Para3 = o ?? 0), (h.Para5 = d ?? 0)),
      await P.getInstance().report({ table: $.UIFlow, eventId: we.EnterGameDownloadedSize, info: h, gameIdentify: i }));
  }
  async reportThinClientExitGame(t, n, a) {
    await P.getInstance().report({
      table: $.UIFlow,
      eventId: we.ExitGameDownloadedSize,
      info: { Para1: t, Para2: n },
      gameIdentify: a,
    });
  }
  async reportThinClientPauseProgress(t, n) {
    await P.getInstance().report({
      table: $.UIFlow,
      eventId: we.PauseDownloadProgress,
      info: { Para1: t },
      gameIdentify: n,
    });
  }
}
const dt = 5 * 60 * 1e3,
  ht = 4 * 1024 * 1024 * 1024,
  ft = 200,
  le = {
    autoStartDownloadAfterInstall: !1,
    enablePreDownload: !0,
    autoPreDownload: !1,
    autoUpdate: !1,
    downloadSpeedLimit: 0,
    startGameAfterDownload: !1,
  },
  gt = ["installPath", "totalSize", "freeSize", "diskType", "gameVersion", "status", "gameSize", "preDownloads"];
var x = ((e) => (
  (e.DiskSpaceNotEnough = "disk-space-not-enough"),
  (e.PathInvalid = "path-invalid"),
  (e.PathTooLong = "path-too-long"),
  (e.PathNotWritable = "path-not-writable"),
  (e.PathNotConfirmed = "path-not-confirmed"),
  (e.DiskInfoGetFailed = "disk-info-get-failed"),
  (e.PathContainsNonEnglish = "path-contains-non-english"),
  (e.HotspotDiskSpaceNotEnough = "hotspot-disk-space-not-enough"),
  e
))(x || {});
class _ {
  static instances = new Map();
  static initPromises = new Map();
  gameIdentify;
  dlm;
  game;
  gameName;
  launcherLogin;
  versionCheckTimer = void 0;
  gameSelectVersionCheckCleanup = void 0;
  listeners = [];
  checkGameVersionPromise = void 0;
  lastDownloadProgress;
  dlmListenerCleanups = [];
  storeOptions;
  constructor(t) {
    const { dlm: n, game: a, launcherLogin: s } = window.modules;
    ((this.dlm = n),
      (this.game = a),
      (this.launcherLogin = s),
      (this.gameIdentify = t),
      (this.storeOptions = { withGameIdentify: !0, gameIdentify: this.gameIdentify }));
  }
  static async getInstance(t, n = !0) {
    const a = t ?? (await window.modules.game.getCurrentGame()).identify,
      s = Ge(a);
    if (_.instances.has(s)) return _.instances.get(s);
    if (_.initPromises.has(s)) return _.initPromises.get(s);
    const i = (async () => {
      try {
        const o = new _(a);
        return (await o.initialize(n), _.instances.set(s, o), o);
      } finally {
        _.initPromises.delete(s);
      }
    })();
    return (_.initPromises.set(s, i), i);
  }
  static async destroyInstance(t) {
    const n = Ge(t),
      a = _.instances.get(n);
    a && (await a.uninitialize(), _.instances.delete(n));
  }
  async initialize(t) {
    if (
      (await this.dlm.initialize(),
      t || (await this.dlm.setEnabled(this.gameIdentify, t)),
      this.registerListener(),
      Xe())
    ) {
      const n = async () => {
        try {
          const a = await this.dlm.getGameStatus(this.gameIdentify),
            s = await this.getUserConfig();
          s.downloadSpeedLimit !== 0 &&
            (await this.dlm.setLimitSpeed(this.gameIdentify, s.downloadSpeedLimit).catch((o) => {
              console.error(`[DownloaderService] setLimitSpeed error: ${o}`);
            }));
          const i = (await A()).isCollection();
          (a === Q.NotInstalled &&
            !i &&
            s?.autoStartDownloadAfterInstall &&
            (await this.startInstallGame(!0).catch((o) => {
              console.error(`[DownloaderService] startInstallGame error: ${o}`);
            })),
            a === Q.UpdateFailed &&
              s?.autoUpdate &&
              (await this.startUpdateGame().catch((o) => {
                console.error(`[DownloaderService] startUpdateGame error: ${o}`);
              })),
            this.checkGameVersionTimer());
        } catch (a) {
          console.error(`[DownloaderService] handleAutoInstallAndVersionCheck error: ${a}`);
        }
      };
      (this.launcherLogin.onUserLogin(n),
        this.launcherLogin.onUserLogout(() => {
          this.stopVersionCheck();
        }));
    }
    this.gameName = (await A()).getGameConfig(this.gameIdentify).gameName;
  }
  async setEnabled(t) {
    (await this.dlm.setEnabled(this.gameIdentify, t), t && this.triggerVersionCheck());
  }
  async triggerVersionCheck() {
    try {
      const t = await this.game.getCurrentGame();
      if (
        t.identify.gameId !== this.gameIdentify.gameId ||
        t.identify.channelId !== this.gameIdentify.channelId ||
        (await this.game.isGameRunning(this.gameIdentify)) ||
        (await this.game.isGameStarting(this.gameIdentify))
      )
        return;
      const n = await this.dlm.getGameStatus(this.gameIdentify),
        a = await this.dlm.getPreDownloadStatus(this.gameIdentify);
      if (n !== Q.Ready || a === re.Downloading) return;
      await this.checkGameVersion();
    } catch (t) {
      console.error(`[DownloaderService] triggerVersionCheck error: ${t}`);
    }
  }
  async needAutoLocateGame() {
    try {
      return !(
        (await this.dlm.getGameStatus(this.gameIdentify)) !== Q.NotInstalled ||
        ((await window.utils.electronStore.storeGet(v.AutoLocateGame, this.storeOptions)) ?? !1) ||
        (await this.getUserConfig())?.autoStartDownloadAfterInstall ||
        (await A()).isQF()
      );
    } catch (t) {
      return (console.error(`[DownloaderService] needAutoLocateGame error: ${t}`), !1);
    }
  }
  async startLocateGame(t) {
    const n = await this.dlm.startLocateGame(this.gameIdentify, t);
    console.log(`[DownloaderService] start locate game result: ${n}`);
    const a = !!n,
      s = a ? Se.Success : Se.Failed,
      i = !t;
    return (
      i && (await window.utils.electronStore.storeSet(v.AutoLocateGame, !0, this.storeOptions)),
      await H.getInstance().reportGameLocateFinish(a, s, this.gameIdentify, "", this.gameName, i),
      n
    );
  }
  async checkInstallPermission() {
    return this.dlm.checkInstallPermission(this.gameIdentify);
  }
  registerListener() {
    const t = this.dlm.onInstallProgress(async (w, g) => {
        this.isGameMatch(w) &&
          (this.notifyListeners((c) => c.onProgress?.(b.Install, g)), (this.lastDownloadProgress = g));
      }),
      n = this.dlm.onInstallResult(async (w, g) => {
        if (!this.isGameMatch(w)) return;
        let c = !1;
        if (g.code === C.Success) {
          await this.setUserConfig({ autoStartDownloadAfterInstall: !1 });
          const y = await this.dlm.checkGameUpgrade(this.gameIdentify);
          y.code === C.Success && y.result?.needUpgrade && y.result?.upgradeType === ve.ForceUpgrade && (c = !0);
        }
        (this.reportGameDownloadFinish(g, Z.Normal), this.notifyListeners((y) => y.onResult?.(b.Install, g, c)));
      }),
      a = this.dlm.onMigrateProgress(async (w, g) => {
        this.isGameMatch(w) && this.notifyListeners((c) => c.onMigrateProgress?.(g));
      }),
      s = this.dlm.onMigrateResult(async (w, g) => {
        this.isGameMatch(w) && this.notifyListeners((c) => c.onMigrateResult?.(g));
      }),
      i = this.dlm.onUpgradeProgress(async (w, g) => {
        this.isGameMatch(w) && this.notifyListeners((c) => c.onProgress?.(b.Upgrade, g));
      }),
      o = this.dlm.onUpgradeResult((w, g) => {
        this.isGameMatch(w) && this.notifyListeners((c) => c.onResult?.(b.Upgrade, g));
      }),
      d = this.dlm.onFixProgress(async (w, g) => {
        this.isGameMatch(w) && this.notifyListeners((c) => c.onProgress?.(b.Fix, g));
      }),
      h = this.dlm.onFixResult((w, g) => {
        this.isGameMatch(w) && this.notifyListeners((c) => c.onResult?.(b.Fix, g));
      }),
      S = this.dlm.onGameStatusChanged((w, g) => {
        this.isGameMatch(w) && this.notifyListeners((c) => c.onGameStatusChanged?.(g));
      }),
      M = this.dlm.onPreDownloadProgress(async (w, g) => {
        this.isGameMatch(w) && this.notifyListeners((c) => c.onPreDownloadProgress?.(g));
      }),
      U = this.dlm.onPreDownloadResult(async (w, g) => {
        this.isGameMatch(w) &&
          (this.reportGameDownloadFinish(g, Z.Pre), this.notifyListeners((c) => c.onPreDownloadResult?.(g)));
      }),
      O = this.dlm.onPreDownloadStatusChanged((w, g, c) => {
        this.isGameMatch(w) && this.notifyListeners((y) => y.onPreDownloadStatusChanged?.(g, c));
      });
    this.dlmListenerCleanups.push(t, n, a, s, i, o, d, h, M, U, S, O);
  }
  notifyListeners(t) {
    this.listeners.forEach((n) => {
      try {
        t(n);
      } catch (a) {
        console.error("[DownloaderService] listener error:", a);
      }
    });
  }
  isGameMatch(t) {
    return this.gameIdentify.gameId === t.gameId && this.gameIdentify.channelId === t.channelId;
  }
  async reportGameDownloadFinish(t, n) {
    await this.refreshGameVersion();
    const [a, s, i] = await Promise.all([
        this.getStorageInfo(["gameSize"]),
        this.dlm.getInstallPackageSize(this.gameIdentify),
        this.getUserConfig(),
      ]),
      o = a.gameSize,
      d = i.startGameAfterDownload,
      h = s.code === C.Success && s.result ? s.result : 0;
    let S;
    switch (this.lastDownloadProgress?.installStage) {
      case ce.DetectingResource:
        S = te.DetectingResource;
        break;
      case ce.SourceDownloading:
        S = te.Downloading;
        break;
      case ce.SourceExtracting:
        S = te.Extracting;
        break;
      case ce.MergeFile:
      case ce.Md5Checking:
        S = te.Merging;
        break;
      default:
        S = te.Success;
        break;
    }
    const M = t.code === C.Success;
    await H.getInstance().reportGameDownloadFinish(
      M,
      M ? 0 : (t.thirdCode ?? 0),
      n === Z.Normal ? h : 0,
      n === Z.Normal ? (o ?? 0) : 0,
      n === Z.Normal ? S : te.Downloading,
      d,
      this.gameName ?? "",
      n,
      this.gameIdentify,
    );
  }
  async uninitialize() {
    (this.stopVersionCheck(),
      (this.checkGameVersionPromise = void 0),
      this.dlmListenerCleanups.forEach((t) => t()),
      (this.dlmListenerCleanups = []),
      (this.listeners = []),
      (this.lastDownloadProgress = void 0));
  }
  async getInstallPath() {
    const t = await this.dlm.getInstallPath(this.gameIdentify);
    if (t.code === C.Success && t.result) return { path: t.result, isDefaultPath: !1 };
    const n = await window.utils.startupArgs.getArg("autoInstallGame"),
      a = await window.utils.startupArgs.getArg("gameInstallPath");
    if (n && a) return (await this.dlm.setInstallPath(this.gameIdentify, a), { path: a, isDefaultPath: !1 });
    let s = Me(await window.utils.paths.getLauncherInstallPath(), "Game");
    if ((await A()).isCollection()) {
      const o = (await A()).getGameConfig(this.gameIdentify).gameName;
      s = Me(s, o);
    }
    return { path: s, isDefaultPath: !0 };
  }
  async getDiskInfoForPath(t) {
    try {
      const n = await window.utils.systemInfo.getDiskInfo(t);
      if (!Array.isArray(n) || n.length === 0)
        return (
          console.error(`[DownloaderService] getDiskInfoForPath: No disk information retrieved for path: ${t}`),
          { freeSpace: 0, totalSpace: 0, diskType: "UNKNOWN" }
        );
      const a = n[0],
        s = a.available * 1024,
        i = a.size * 1024,
        o = a.diskType ?? "UNKNOWN";
      return { freeSpace: s, totalSpace: i, diskType: o };
    } catch (n) {
      return (
        console.error(`[DownloaderService] getDiskInfoForPath error: ${n}`),
        { freeSpace: 0, totalSpace: 0, diskType: "UNKNOWN" }
      );
    }
  }
  async checkInstallPath(t) {
    t = t.trim();
    const n = { path: t, packageSize: 0, extractSize: 0, freeSpace: 0, totalSpace: 0, diskType: "UNKNOWN" },
      a = (d) => ({ ...n, invalidReason: d }),
      s = t.match(/^[a-zA-Z]:[/\\]/),
      i = s ? `${s[0][0]}:\\` : void 0;
    if (!i || /[^\S ]/.test(t) || /\s\\|\\\s/.test(t) || !(await window.utils.file.isPathExists(i)))
      return a("path-invalid");
    try {
      const [d, h] = await Promise.all([
        this.dlm.getInstallPackageSize(this.gameIdentify, t),
        this.getDiskInfoForPath(t),
      ]);
      let S = 0;
      d.code === C.Success && d.result && (S = d.result);
      const U = (await this.dlm.getGameStatus(this.gameIdentify)) === Q.Ready ? S : S + ht,
        O = {
          path: t,
          packageSize: S,
          extractSize: U,
          freeSpace: h.freeSpace,
          totalSpace: h.totalSpace,
          diskType: h.diskType,
          rootPath: i,
        },
        w = (y) => ((O.invalidReason = y), O);
      if (t.length >= ft) return w("path-too-long");
      if (Ie.downloader?.onlyEnglishInstallPath && /[^\x20-\x7E]/.test(t)) return w("path-contains-non-english");
      let g = t;
      for (; g !== i && !(await window.utils.file.isPathExists(g));) g = ut(g);
      return (await window.utils.file.isPathWritable(g))
        ? h.diskType === "UNKNOWN" && h.freeSpace === 0 && h.totalSpace === 0
          ? w("disk-info-get-failed")
          : h.totalSpace > 0 && h.freeSpace < U
            ? w("disk-space-not-enough")
            : O
        : w("path-not-writable");
    } catch (d) {
      return (
        console.error(`[DownloaderService] checkInstallPath error: ${d}`),
        { ...n, invalidReason: "path-invalid" }
      );
    }
  }
  async getStorageInfo(t) {
    (!t || t.length === 0) && (t = gt);
    const n = {},
      a = new Set(t),
      i =
        a.has("installPath") || a.has("totalSize") || a.has("freeSize") || a.has("diskType") || a.has("gameSize")
          ? (await this.getInstallPath()).path
          : void 0;
    return (
      await Promise.all([
        (async () => {
          if (
            (a.has("installPath") && i && (n.installPath = i),
            (a.has("totalSize") || a.has("freeSize") || a.has("diskType")) && i)
          ) {
            const d = await this.getDiskInfoForPath(i);
            (a.has("totalSize") && (n.totalSize = d.totalSpace),
              a.has("freeSize") && (n.freeSize = d.freeSpace),
              a.has("diskType") && (n.diskType = d.diskType));
          }
        })(),
        (async () => {
          if (a.has("gameSize") && i) {
            const o = (await this.dlm.getLocalGameSourceSize(this.gameIdentify, i)).result ?? 0;
            n.gameSize = o;
          }
        })(),
        (async () => {
          if (a.has("gameVersion")) {
            const o = (await this.dlm.getGameVersion(this.gameIdentify)).result ?? "";
            n.gameVersion = o;
          }
        })(),
        (async () => {
          if (a.has("status")) {
            const o = await this.dlm.getGameStatus(this.gameIdentify);
            n.status = o;
          }
        })(),
        (async () => {
          if (a.has("preDownloads")) {
            const d = (await this.getUserConfig())?.enablePreDownload
              ? await this.dlm.getPreDownloadStatus(this.gameIdentify)
              : re.NoPreVersion;
            if (d) {
              const h = (await this.dlm.getLocalPreDownloadFileSize(this.gameIdentify)).result ?? 0,
                S = (await this.dlm.getPreDownloadVersion(this.gameIdentify)).result ?? "";
              n.preDownloads = { status: d, size: h, version: S };
            }
          }
        })(),
      ]),
      n
    );
  }
  async setUserConfig(t) {
    try {
      const n = await this.getUserConfig();
      if (
        (t.downloadSpeedLimit != null &&
          t.downloadSpeedLimit !== n?.downloadSpeedLimit &&
          (await this.dlm.setLimitSpeed(this.gameIdentify, t.downloadSpeedLimit)),
        t.autoUpdate && !n?.autoUpdate)
      ) {
        const i = await this.dlm.getGameStatus(this.gameIdentify);
        i === Q.UpdatePaused
          ? await this.resume().catch((o) => {
              console.error(`[DownloaderService] resumeDownload error: ${o}`);
            })
          : i === Q.NeedUpdate &&
            (await this.startUpdateGame().catch((o) => {
              console.error(`[DownloaderService] startUpdateGame error: ${o}`);
            }));
      }
      if (t.autoPreDownload && !n?.autoPreDownload) {
        const i = await this.dlm.getPreDownloadStatus(this.gameIdentify);
        i === re.Paused
          ? await this.continuePreDownload().catch((o) => {
              console.error(`[DownloaderService] continuePreDownload error: ${o}`);
            })
          : i === re.NotStart &&
            (await this.startPreDownloadGame().catch((o) => {
              console.error(`[DownloaderService] startPreDownloadGame error: ${o}`);
            }));
      }
      const a = { ...n, ...Object.fromEntries(Object.entries(t).filter(([i, o]) => o !== void 0)) };
      if ((await A()).isCollection()) {
        const { autoPreDownload: i, autoUpdate: o, ...d } = a;
        await this.saveAllConfig(d, { autoPreDownload: i, autoUpdate: o });
      } else await window.utils.electronStore.storeSet(v.GameUpdateUserConfig, a);
    } catch (n) {
      console.error(`[DownloaderService] setUserConfig error: ${n}`);
    }
  }
  async getUserConfig() {
    try {
      return (await A()).isCollection()
        ? await this.getUserConfigForCollection()
        : await this.getUserConfigForSingleGame();
    } catch (t) {
      return (console.error(`[DownloaderService] getUserConfig error: ${t}`), le);
    }
  }
  async getInitialConfig() {
    const t = (await A()).getLauncherConfig().defaultStartGameAfterDownloadFinished;
    return { ...le, startGameAfterDownload: t };
  }
  async getUserConfigForSingleGame() {
    let t = await window.utils.electronStore.storeGet(v.GameUpdateUserConfig),
      n = !t;
    if ((t || (t = await this.getInitialConfig()), await window.utils.startupArgs.getArg("setupPid"))) {
      const s = !!(await window.utils.startupArgs.getArg("autoInstallGame"));
      s !== t.autoStartDownloadAfterInstall && ((t.autoStartDownloadAfterInstall = s), (n = !0));
    }
    return (n && (await window.utils.electronStore.storeSet(v.GameUpdateUserConfig, t)), t);
  }
  async getUserConfigForCollection() {
    const t = await window.utils.electronStore.storeGet(v.GameUpdateUserConfig);
    let n = await window.utils.electronStore.storeGet(v.GameUpdateUserConfig, this.storeOptions);
    if (!t) {
      const a = await this.getInitialConfig(),
        { autoPreDownload: s, autoUpdate: i, ...o } = a;
      ((n = { autoPreDownload: s, autoUpdate: i }), await this.saveAllConfig(o, n));
    }
    return (t && !n && (n = await this.migrateToCollectionConfig(t)), { ...le, ...t, ...n });
  }
  async saveAllConfig(t, n) {
    (await window.utils.electronStore.storeSet(v.GameUpdateUserConfig, t),
      await window.utils.electronStore.storeSet(v.GameUpdateUserConfig, n, this.storeOptions));
  }
  async migrateToCollectionConfig(t) {
    const { autoPreDownload: n, autoUpdate: a, ...s } = t,
      i = { autoPreDownload: n ?? le.autoPreDownload, autoUpdate: a ?? le.autoUpdate };
    return (await this.saveAllConfig(s, i), i);
  }
  async getStatus() {
    const t = await this.dlm.getGameStatus(this.gameIdentify),
      n = await this.dlm.getPreDownloadStatus(this.gameIdentify);
    return { gameStatus: t, preDownloadStatus: n };
  }
  async setInstallPath(t) {
    const n = await this.checkInstallPath(t);
    if (!n.invalidReason || n.invalidReason === "disk-info-get-failed") {
      const a = await this.dlm.setInstallPath(this.gameIdentify, t.trim());
      return { code: a.code, codeDesc: a.codeDesc, result: n };
    }
    return { code: C.ErrInstallPathInvalid, codeDesc: V.InstallPathInvalid, result: n };
  }
  async locateGame(t) {
    try {
      console.log(`[DownloaderService] locateGame path: ${t}`);
      const a = (await A()).getGameConfig(this.gameIdentify).gameExePath;
      if (!a) return !1;
      const s = lt(t, a);
      if (!(await window.utils.file.isPathExists(s)))
        return (console.error(`[DownloaderService] locateGame game exe file not found: ${s}`), !1);
      const o = await this.dlm.setInstallPath(this.gameIdentify, t);
      return o.code === C.Success
        ? (await this.dlm.locateGameNotify(this.gameIdentify),
          (await this.dlm.getGameStatus(this.gameIdentify)) === Q.Ready && this.checkGameVersion(),
          !0)
        : (console.error(`[DownloaderService] locateGame set install path failed: ${o.codeDesc}`), !1);
    } catch (n) {
      return (console.error(`[DownloaderService] locateGame error: ${n}`), !1);
    }
  }
  async startInstallGame(t = !1) {
    const { path: n, isDefaultPath: a } = await this.getInstallPath(),
      s = await this.getUserConfig(),
      i = (await A()).isCollection();
    if (a && (i || !s.autoStartDownloadAfterInstall)) {
      const S = await this.checkInstallPath(n);
      return (
        (S.invalidReason = "path-not-confirmed"),
        this.notifyListeners((M) => M.onInstallPathInvalid?.(S)),
        { code: C.ErrInstallPathInvalid, codeDesc: V.InstallPathNotConfirmed }
      );
    }
    const o = await this.checkInstallPath(n);
    if (o.invalidReason && o.invalidReason !== "disk-info-get-failed")
      return (
        this.notifyListeners((S) => S.onInstallPathInvalid?.(o)),
        { code: C.ErrInstallPathInvalid, codeDesc: V.InstallPathInvalid }
      );
    const d = await this.dlm.setInstallPath(this.gameIdentify, n);
    return d.code !== C.Success
      ? d
      : (await H.getInstance().reportGameDownloadStart(
          t ? ue.Auto : ue.Manual,
          this.gameName ?? "",
          Z.Normal,
          this.gameIdentify,
        ),
        (await this.ensureInstallPathExists(n))
          ? await this.dlm.startInstallGame(this.gameIdentify)
          : { code: C.ErrFileOp, codeDesc: V.CreateInstallPathFailed });
  }
  async ensureInstallPathExists(t) {
    if (!(await window.utils.file.isPathExists(t))) {
      console.log(`[DownloaderService] create install path: ${t}`);
      const a = await window.utils.file.createDir(t);
      return (a || console.error(`[DownloaderService] create install path failed: ${t}`), a);
    }
    return !0;
  }
  async resume() {
    return this.dlm.resumeDownload(this.gameIdentify);
  }
  async pause() {
    return this.dlm.pauseDownload(this.gameIdentify);
  }
  async cancelDownload() {
    return this.dlm.cancelDownload(this.gameIdentify);
  }
  async cancelDownloadAndCleanCache(t) {
    const n = (this.lastDownloadProgress?.stageProgress[0]?.nowSize ?? 0) / 1048576;
    return (
      await H.getInstance().reportGameDownloadCancel(n, this.gameIdentify),
      this.dlm.cancelDownloadAndCleanCache(this.gameIdentify, t)
    );
  }
  async checkGameUpgrade() {
    return this.dlm.checkGameUpgrade(this.gameIdentify);
  }
  async startUpdateGame() {
    return (await this.game.isGameRunning(this.gameIdentify))
      ? { code: C.ErrGameRunning, codeDesc: V.GameRunningForUpdate }
      : (await this.game.quitAllGameInstances(this.gameIdentify), this.dlm.startUpgradeGame(this.gameIdentify));
  }
  async startFixGame(t) {
    return (await this.game.isGameRunning(this.gameIdentify))
      ? { code: C.ErrGameRunning, codeDesc: V.GameRunningForFix }
      : (await this.game.quitAllGameInstances(this.gameIdentify), this.dlm.startFixGame(this.gameIdentify, t));
  }
  async startPreDownloadGame(t = !1) {
    if ((await this.game.isGameRunning(this.gameIdentify)) || (await this.game.isGameStarting(this.gameIdentify)))
      return { code: C.ErrGameRunning, codeDesc: V.GameRunning };
    await this.refreshGameVersion();
    const n = (await this.dlm.getPreDownloadVersion(this.gameIdentify)).result ?? "";
    return (
      await H.getInstance().reportGameDownloadStart(
        t ? ue.Auto : ue.Manual,
        this.gameName ?? "",
        Z.Pre,
        this.gameIdentify,
        n,
      ),
      this.dlm.startPreDownloadGame(this.gameIdentify)
    );
  }
  async getLocalPreDownloadFileSize() {
    return this.dlm.getLocalPreDownloadFileSize(this.gameIdentify);
  }
  async cleanLocalPreDownloadFile() {
    return this.dlm.cleanLocalPreDownloadFile(this.gameIdentify);
  }
  async removeCuresFile() {
    return this.dlm.removeCuresFile(this.gameIdentify);
  }
  async cleanupOccupyProcesses() {
    return this.dlm.cleanupOccupyProcesses(this.gameIdentify);
  }
  async startMigrateGame(t) {
    if (await this.game.isGameRunning(this.gameIdentify))
      return { code: C.ErrGameRunning, codeDesc: V.GameRunningForMigrate };
    const n = await window.utils.file.isDirEmpty(t);
    return n === null && (await window.utils.file.isPathExists(t))
      ? { code: C.ErrInstallPathInvalid, codeDesc: V.MigrateTargetMustBeDir }
      : n === !1
        ? { code: C.ErrInstallPathInvalid, codeDesc: V.MigrateTargetNotEmpty }
        : this.dlm.startMigrateGame(this.gameIdentify, t);
  }
  async cancelMigrateGame() {
    return this.dlm.cancelMigrateGame(this.gameIdentify);
  }
  async uninstallGame() {
    if (await this.game.isGameRunning(this.gameIdentify))
      return { code: C.ErrGameRunning, codeDesc: V.GameRunningForUninstall };
    await this.game.quitAllGameInstances(this.gameIdentify);
    const t = this.gameIdentify;
    return (await A()).isQF()
      ? await this.dlm.startUninstallGame(this.gameIdentify)
      : new Promise(async (n) => {
          const a = this.dlm.onUninstallFinish(async (i, o) => {
              i.gameId === t.gameId && i.channelId === t.channelId && (a(), n(o));
            }),
            s = await this.dlm.startUninstallGame(this.gameIdentify);
          s.code !== C.Success && (a(), n(s));
        });
  }
  async pausePreDownload() {
    return this.dlm.pausePreDownload(this.gameIdentify);
  }
  async continuePreDownload() {
    return this.dlm.continuePreDownload(this.gameIdentify);
  }
  async cancelPreDownloadGame() {
    return this.dlm.cancelPreDownloadGame(this.gameIdentify);
  }
  stopVersionCheck() {
    (this.versionCheckTimer && (clearInterval(this.versionCheckTimer), (this.versionCheckTimer = void 0)),
      this.gameSelectVersionCheckCleanup &&
        (this.gameSelectVersionCheckCleanup(), (this.gameSelectVersionCheckCleanup = void 0)));
  }
  checkGameVersionTimer() {
    (this.stopVersionCheck(),
      this.triggerVersionCheck(),
      (this.versionCheckTimer = setInterval(() => this.triggerVersionCheck(), dt)),
      (this.gameSelectVersionCheckCleanup = this.game.onGameSelect((t) => {
        t.identify.gameId === this.gameIdentify.gameId &&
          t.identify.channelId === this.gameIdentify.channelId &&
          this.triggerVersionCheck();
      })));
  }
  async checkGameVersion() {
    return this.checkGameVersionPromise
      ? this.checkGameVersionPromise
      : ((this.checkGameVersionPromise = (async () => {
          try {
            const t = await this.dlm.checkGameUpgrade(this.gameIdentify);
            if (t.code !== C.Success) return;
            if (t.result?.needUpgrade) return this.onGameNewVersion(t.result);
            if (
              (Ie.downloader?.enablePreDownload,
              (await this.dlm.getPreDownloadStatus(this.gameIdentify)) !== re.NoPreVersion)
            )
              return;
            const a = await this.dlm.checkGamePreUpgrade(this.gameIdentify);
            if (a.code !== C.Success || !a.result) return;
            if (a.result?.needPreDownload) return this.onGameNewPreVersion(a.result);
          } finally {
            this.checkGameVersionPromise = void 0;
          }
        })()),
        this.checkGameVersionPromise);
  }
  async onGameNewVersion(t) {
    const n = await this.game.isAnyGameInstanceRunning(this.gameIdentify);
    let s = (await this.getUserConfig()).autoUpdate && !n;
    (s && (s = (await this.startUpdateGame()).code === C.Success),
      this.notifyListeners((i) =>
        i.onNewVersion?.(t.newVersion, t.upgradeDescription ?? "", t.upgradeType ?? ve.ForceUpgrade, s),
      ));
  }
  async onGameNewPreVersion(t) {
    const n = await this.game.isAnyGameInstanceRunning(this.gameIdentify);
    let s = (await this.getUserConfig()).autoPreDownload && !n;
    (s && (s = (await this.startPreDownloadGame(s)).code === C.Success),
      H.getInstance().setPreDownloadSize(this.gameIdentify.channelId, t.newPrePackageSize ?? 0),
      this.notifyListeners((i) => i.onNewPreVersion?.(t.newPreVersion, t.newPrePackageSize, t.curPreVersion, s)));
  }
  setListener(t) {
    return (
      this.listeners.includes(t) || this.listeners.push(t),
      () => {
        const n = this.listeners.indexOf(t);
        n !== -1 && this.listeners.splice(n, 1);
      }
    );
  }
  async getInstallPackageSize(t) {
    try {
      const n = await this.dlm.getInstallPackageSize(this.gameIdentify, t);
      if (n && n.code === C.Success && typeof n.result == "number" && n.result >= 0) return n.result;
      console.warn("[DownloaderService] getInstallPackageSize failed:", n);
    } catch (n) {
      console.warn("[DownloaderService] getInstallPackageSize error:", n);
    }
    return 0;
  }
  async getUpdateSize(t) {
    try {
      const n = await this.dlm.getUpdateSize(this.gameIdentify, t);
      if (n && n.code === C.Success && typeof n.result == "number" && n.result >= 0) return n.result;
      console.warn("[DownloaderService] getUpdateSize failed:", n);
    } catch (n) {
      console.warn("[DownloaderService] getUpdateSize error:", n);
    }
    return 0;
  }
  async refreshGameVersion() {
    try {
      const t = await this.dlm.getGameVersion(this.gameIdentify);
      if (t.code !== C.Success || !t.result) return;
      (await A()).updateGameVersion(this.gameIdentify, t.result);
    } catch (t) {
      console.error(`[DownloadManager] refreshGameVersion error: ${t}, game: ${JSON.stringify(this.gameIdentify)}`);
    }
  }
}
var mt = ((e) => ((e[(e.UserCancel = -1)] = "UserCancel"), e))(mt || {});
const Bt = {
  [b.Fix]: "检测到有其他多开游戏运行中，无法开始游戏修复，请手动关闭其他游戏后重试",
  [b.Upgrade]: "检测到有其他多开游戏运行中，无法开始游戏更新，请手动关闭其他游戏后重试",
};
var wt = ((e) => ((e.Auto = "Auto"), (e.Manual = "Manual"), e))(wt || {}),
  pt = ((e) => (
    (e.UnLocated = "UnLocated"),
    (e.Locating = "Locating"),
    (e.Located = "Located"),
    (e.NoLocated = "NoLocated"),
    e
  ))(pt || {});
const jt = 556793857,
  qt = [555745392, 555024496],
  Yt = [556793864, 555745480, 555745481, 555746672, 555745330, 556793873],
  Kt = [259],
  Qt = [70254604],
  Zt = [269811824];
var It = ((e) => (
  (e.NotWritable = "磁盘不具备写入权限，请修改为其它安装路径"),
  (e.NotEnoughSpace = "磁盘空间不足，请修改为其他路径"),
  (e.PathInvalid = "路径无效，请检查路径后重试"),
  (e.PathNotConfirmed = "路径未经用户确认，请确认路径后重试"),
  (e.PathTooLong = "路径过长，请修改为其他路径"),
  (e.DiskInfoGetFailed = "系统无法读取该磁盘剩余空间，如确认空间充足，可忽略此提示继续安装"),
  (e.PathContainsNonEnglish = "路径包含非英文字符，请修改为其他路径"),
  (e.HotspotDiskSpaceNotEnough = "磁盘空间不足以下载热点资源包"),
  (e.NotEnoughSpaceForOperation = "磁盘空间不足，请清理空间后重试"),
  (e.UpdateFileInUse = "由于游戏文件被占用，游戏更新失败，请清理进程后重试"),
  (e.FixFileInUse = "由于游戏文件被占用，游戏修复失败，请清理进程后重试"),
  (e.InstallFileInUse = "由于游戏文件被占用，游戏安装失败，请清理进程后重试"),
  (e.Damaged = "文件损坏，请重新安装游戏"),
  e
))(It || {});
const Fe = {
  [x.DiskSpaceNotEnough]: "磁盘空间不足，请修改为其他路径",
  [x.PathInvalid]: "路径无效，请检查路径后重试",
  [x.PathNotWritable]: "磁盘不具备写入权限，请修改为其它安装路径",
  [x.PathNotConfirmed]: "路径未经用户确认，请确认路径后重试",
  [x.PathTooLong]: "路径过长，请修改为其他路径",
  [x.DiskInfoGetFailed]: "系统无法读取该磁盘剩余空间，如确认空间充足，可忽略此提示继续安装",
  [x.PathContainsNonEnglish]: "路径包含非英文字符，请修改为其他路径",
  [x.HotspotDiskSpaceNotEnough]: "磁盘空间不足以下载热点资源包",
};
var St = ((e) => (
  (e.FixGame = "fix-game"),
  (e.StartGame = "start-game"),
  (e.UpgradeGame = "upgrade-game"),
  (e.StartFixSuccess = "start-fix-success"),
  (e.UninstallGameConfirm = "uninstall-game-confirm"),
  (e.GameDownloadError = "game-download-error"),
  (e.PreDownloadGame = "pre-download-game"),
  (e.StartGameResult = "start-game-result"),
  (e.DownloadGame = "download-game"),
  (e.PauseGame = "pause-game"),
  (e.ResumeGame = "resume-game"),
  (e.PausePreDownloadGame = "pause-pre-download-game"),
  (e.ResumePreDownloadGame = "resume-pre-download-game"),
  (e.ShowAutoUpgradeTip = "show-auto-upgrade-tip"),
  (e.ShowAutoPreDownloadTip = "show-auto-pre-download-tip"),
  e
))(St || {});
const Jt = { [pe.DownloadingPaused]: b.Install, [pe.UpgradingPaused]: b.Upgrade, [pe.FixingPaused]: b.Fix },
  Xt = {
    installPermission: void 0,
    gameInfo: null,
    gameProgress: null,
    gameStatus: null,
    waitingDownload: !1,
    preDownloadStatus: null,
    preDownloadProgress: null,
    waitingPreDownload: !1,
    preVersionInfo: null,
    isGameRunning: !1,
    hasGameRunning: !1,
    waitingGameRunning: !1,
    isGameStarting: !1,
    autoInstallAfterMigrate: !1,
    migrateProgress: null,
    isLocatingGame: !1,
    thinClientProgress: null,
    downloadStatus: null,
    agreementChecked: !1,
  };
Ne.extend(Je);
const yt = (e) => e || ye,
  Pt = async (e) => {
    try {
      const t = await Ct(e);
      return yt(t?.setupProtocol);
    } catch {
      return ye;
    }
  },
  en = async (e, t) => {
    let n = e;
    return (n || (n = await Pt(t)), (await Dt(t)) === n);
  },
  Dt = async (e) =>
    window.utils.electronStore.storeGet(v.AgreementProtocolWithGame, {
      gameIdentify: e,
      withOpenId: !0,
      withGameIdentify: !0,
    }),
  tn = async (e, t) => {
    await window.utils.electronStore.storeSet(v.AgreementProtocolWithGame, e, {
      gameIdentify: t,
      withOpenId: !0,
      withGameIdentify: !0,
    });
  },
  nn = (e) => (e ? `${e.gameId}-${e.channelId}` : ""),
  Ct = async (e) => (await A()).getGameConfig(e),
  an = async () => (await A()).isCollection(),
  sn = () => window.utils.electronStore.storeGet(v.HideAutoUpgradeOpenTip),
  on = (e) => window.utils.electronStore.storeSet(v.HideAutoUpgradeOpenTip, e),
  rn = () => window.utils.electronStore.storeGet(v.HideAutoPreGameDownloadTip),
  cn = (e) => window.utils.electronStore.storeSet(v.HideAutoPreGameDownloadTip, e),
  Gt = async (e) => {
    const t = await window.utils.electronStore.storeGet(v.PreDownloadVersionTip, {
      withGameIdentify: !0,
      gameIdentify: e,
    });
    return Array.isArray(t) ? t : [];
  },
  ln = async (e, t) => {
    const n = await Gt(t);
    if (!n.includes(e)) {
      const a = [...n, e];
      return window.utils.electronStore.storeSet(v.PreDownloadVersionTip, a, { withGameIdentify: !0, gameIdentify: t });
    }
  },
  un = () => window.utils.electronStore.storeGet(v.GameRunningManualPaused),
  dn = (e) => window.utils.electronStore.storeSet(v.GameRunningManualPaused, e),
  hn = (e) => (e ? (e >= 1e3 ? `${(e / 1024).toFixed(2)} MB/s` : `${e.toFixed(2)} KB/s`) : "0 MB/s"),
  fn = (e) => (e ? `${Ne.utc(e * 1e3).format("HH:mm:ss")}` : "00:00:00"),
  gn = (e, t, n = 1, a = "GB") => {
    const s = Le(e, n, a),
      i = Le(t, n, a);
    return `${s}/${i}`;
  },
  mn = (e, t = 0) => (e === 100 ? e.toString() : (Math.floor(e * 10 ** t) / 10 ** t).toFixed(t)),
  Le = (e, t = 2, n = "GB") =>
    n === "GB"
      ? (e / 1024 / 1024 / 1024).toFixed(t) + "GB"
      : n === "MB"
        ? (e / 1024 / 1024).toFixed(t) + "MB"
        : n === "KB"
          ? (e / 1024).toFixed(t) + "KB"
          : e.toFixed(t) + "B",
  wn = (e) =>
    e === b.Upgrade ? "更新" : e === b.Fix ? "修复" : e === b.Install ? "安装" : e === b.PreDownload ? "预下载" : "",
  pn = async (e) => {
    const t = await window.utils.file.openDir(e);
    return (console.log("open dir result:", t), t);
  },
  In = async () => await window.utils.file.selectDir(),
  Sn = (e) => (e ? Fe[e] || Fe[x.PathInvalid] : ""),
  $t = async (e, t, n) => {
    if (n && t.some((d) => d.identify.gameId === n.gameId && d.identify.channelId === n.channelId)) return n;
    const a = `${v.SwitchVersionPrefix}_${e}`,
      s = await window.utils.electronStore.storeGet(a);
    if (s && typeof s == "object" && "gameId" in s && "channelId" in s) {
      const o = s;
      if (t.some((h) => h.identify.gameId === o.gameId && h.identify.channelId === o.channelId)) return o;
    }
    return t.find((o) => o.group?.key === xe.FullClient)?.identify || t[0].identify;
  },
  yn = async (e, t) => {
    const n = {};
    e.forEach((s) => {
      const i = _e(s.name);
      (n[i] || (n[i] = []), n[i].push({ ...s, name: i }));
    });
    const a = [];
    for (const [s, i] of Object.entries(n)) {
      const o = await $t(s, i, t);
      a.push({ currentIdentify: o, name: s, canChange: i.length > 1, games: i });
    }
    return a;
  },
  Pn = (e) => e.uin || e.userName,
  vt = [x.PathNotConfirmed, x.HotspotDiskSpaceNotEnough],
  Ut = [x.DiskInfoGetFailed, x.PathNotConfirmed, x.HotspotDiskSpaceNotEnough],
  Dn = (e) => (e ? !Ut.includes(e) : !1),
  Cn = (e) => (e ? vt.includes(e) : !0),
  Gn = (e) => e?.group?.key === xe.ThinClient,
  $n = (e, t = "StartGame") => {
    let n = 1 / 0;
    for (const a of Object.values(e)) {
      const s = a?.[t];
      s && !s.enable && s.expected_start_time && (n = Math.min(n, s.expected_start_time * 1e3));
    }
    return n;
  },
  vn = (e) => {
    P.getInstance().report({ table: $.UIExpose, eventId: B.LauncherHomepageExpose, info: { Para1: e } });
  },
  Un = (e) => {
    P.getInstance().report({ table: $.UIExpose, eventId: B.LauncherHide, info: e });
  },
  kn = (e) => {
    const t = typeof e.Para2 == "string" ? parseInt(e.Para2, 10) : e.Para2;
    P.getInstance().isBannerReported(t) ||
      (P.getInstance().report({ table: $.UIExpose, eventId: B.LauncherActivityExpose, info: e }),
      P.getInstance().addBannerReportStatus(t));
  },
  Mn = (e) => {
    P.getInstance().report({ table: $.UIExpose, eventId: B.LauncherLinkClick, info: e });
  },
  Fn = (e) => {
    P.getInstance().report({ table: $.UIExpose, eventId: B.LauncherAdPopup, info: e });
  },
  Ln = (e) => {
    P.getInstance().report({ table: $.UIExpose, eventId: B.LauncherAdClose, info: e });
  },
  Tn = (e) => {
    P.getInstance().report({ table: $.UIExpose, eventId: B.LauncherAdClickLink, info: e });
  },
  An = (e) => {
    P.getInstance().report({ table: $.UIExpose, eventId: B.LauncherTipsPopup, info: e });
  },
  xn = (e) => {
    P.getInstance().report({ table: $.UIExpose, eventId: B.LauncherTipsClickLink, info: e });
  },
  bn = (e, t) => {
    P.getInstance().report({ table: $.UIExpose, eventId: B.GameRecordClick, info: { Para1: e }, gameIdentify: t });
  },
  Nn = () => {
    P.getInstance().report({ table: $.UIFlow, eventId: R.FeedbackOpen });
  },
  Rn = (e) => {
    P.getInstance().report({ table: $.UIFlow, eventId: R.FeedbackImageUpload, info: e });
  },
  On = async (e) => {
    (await P.getInstance().report({ table: $.UIFlow, eventId: R.FeedbackSubmit, info: e }),
      await P.getInstance().forceFlush());
  },
  En = (e, t) => {
    P.getInstance().report({ table: $.UIFlow, eventId: R.PreDownloadTipsPopupUI, info: e, gameIdentify: t });
  },
  zn = (e, t) => {
    P.getInstance().report({ table: $.UIFlow, eventId: R.PreDownloadTipsCloseUI, info: e, gameIdentify: t });
  },
  Vn = (e, t) => {
    P.getInstance().report({ table: $.UIFlow, eventId: R.PreDownloadSetOnUI, info: e, gameIdentify: t });
  },
  _n = (e, t) => {
    P.getInstance().report({ table: $.UIFlow, eventId: R.LauncherStartGameUI, info: e, gameIdentify: t });
  },
  Hn = async (e, t) => {
    (await P.getInstance().report({ table: $.UIFlow, eventId: R.GamemoveCancel, info: e, gameIdentify: t }),
      await P.getInstance().forceFlush());
  };
function kt(e) {
  return {
    all: (e = e || new Map()),
    on: function (t, n) {
      var a = e.get(t);
      a ? a.push(n) : e.set(t, [n]);
    },
    off: function (t, n) {
      var a = e.get(t);
      a && (n ? a.splice(a.indexOf(n) >>> 0, 1) : e.set(t, []));
    },
    emit: function (t, n) {
      var a = e.get(t);
      (a &&
        a.slice().map(function (s) {
          s(n);
        }),
        (a = e.get("*")) &&
          a.slice().map(function (s) {
            s(t, n);
          }));
    },
  };
}
const Mt = kt();
window.mitt = Mt;
export {
  kn as $,
  St as A,
  Gn as B,
  In as C,
  Xt as D,
  Le as E,
  yt as F,
  Ke as G,
  tn as H,
  It as I,
  Jt as J,
  un as K,
  pt as L,
  dn as M,
  qt as N,
  Dn as O,
  Kt as P,
  x as Q,
  Cn as R,
  Sn as S,
  lt as T,
  on as U,
  Vn as V,
  cn as W,
  Ne as X,
  At as Y,
  Tt as Z,
  $n as _,
  ke as a,
  vn as a0,
  Un as a1,
  an as a2,
  Rt as a3,
  yn as a4,
  Hn as a5,
  Gt as a6,
  En as a7,
  ln as a8,
  mt as a9,
  sn as aa,
  rn as ab,
  en as ac,
  Fn as ad,
  Tn as ae,
  Ln as af,
  Rn as ag,
  Nn as ah,
  On as ai,
  et as aj,
  Ct as ak,
  zn as al,
  Xe as am,
  _ as an,
  H as ao,
  bn as ap,
  Pn as aq,
  xt as ar,
  Mn as as,
  An as at,
  xn as au,
  Ht as b,
  Ot as c,
  _t as d,
  Mt as e,
  zt as f,
  Vt as g,
  bt as h,
  Wt as i,
  it as j,
  Et as k,
  nn as l,
  wt as m,
  Zt as n,
  jt as o,
  Qt as p,
  Yt as q,
  Bt as r,
  Nt as s,
  wn as t,
  pn as u,
  mn as v,
  gn as w,
  hn as x,
  fn as y,
  _n as z,
};
