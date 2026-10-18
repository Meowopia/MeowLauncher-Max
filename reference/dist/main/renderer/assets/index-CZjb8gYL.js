import { L as z, f as Ft, F as vt } from "./wechat-CRyBKYKn.js";
import { g as zt } from "./mitt-Jadc1If9.js";
import { M as Y } from "./index-DXo20xKw.js";
import { s as q } from "./window-BSEMtA91.js";
import { I as W, a7 as Qt, a8 as Vt, a9 as Ht, aG as Kt, R as Jt, m as jt, z as v } from "./tailwind-DQtP6n5j.js";
import { I as Ot } from "./configs-4OMm7zpv.js";
const Ke = async (t) => {
    const e = window.modules.launcherLogin.onPwdEditInitialize(t.onTasEditInitialize),
      i = window.modules.launcherLogin.onTasUnexpectedExit(t.onTasUnexpectedExit);
    return (console.log("invoke initPwdWindow"), await window.modules.launcherLogin.initPwdWindow(await zt()), [e, i]);
  },
  pt = "tas-init-timestamp",
  Je = () => {
    const t = sessionStorage.getItem(pt);
    return t ? +t : 0;
  },
  je = (t) => {
    sessionStorage.setItem(pt, `${t}`);
  },
  Oe = (t) => t && [z.QQFast, z.QQPassword, z.QQQRCode].includes(t),
  Ge = async () => {
    (await window.modules.game.isGameRunning()) && (await window.modules.game.quitGame());
    const e = "您的账号密码已更改，请重新登录";
    (await Y.confirm({
      title: "登录态失效",
      content: e,
      height: 400,
      width: 660,
      okText: "重新登录",
      onModalCancel: () => {},
      feedback: () => q({ module: W.Login, description: e }),
    }),
      await window.modules.launcherLogin.logout());
  },
  Gt = async () => {
    const { showNotifyWindowOnTokenExpire: t } = Ft || {};
    t &&
      (console.log("show token expired notify window"),
      await window.infras.window.showNotify({
        icon: Ht.Game,
        title: "登录态失效",
        message: "当前账号登录态已失效，请重新登录",
        button: { text: "前往登录", onClickAction: Vt.Logout },
        autoCloseDuration: 0,
        priority: Qt.Medium,
      }));
  },
  Ye = async () => {
    await Gt();
    const t = "您的登录态已失效，请重新登录";
    (await Y.info({
      title: "登录态失效",
      content: t,
      height: 400,
      width: 660,
      okText: "重新登录",
      onModalCancel: () => {},
      feedback: () => q({ module: W.Login, description: t }),
    }),
      await window.modules.launcherLogin.logout());
  },
  qe = async () =>
    (await window.modules.launcherLogin.isInited())
      ? !0
      : new Promise((e) => {
          window.modules.launcherLogin.onInited(() => e(!0));
        }),
  We = (t) => {
    [z.QQFast, z.QQQRCode].includes(t) && window.infras.eventBus.publish({ group: Ot.Login, event: Kt.BeginLogin });
  },
  xe = async (t, e) => {
    (e(),
      Y.error({
        title: "登录失败",
        content: "扫码已取消，请重新扫码登录",
        feedback: () =>
          q({ module: W.Login, description: "未知错误，请重新扫码登录", errorCode: t?.loginResult?.code }),
      }));
  },
  Xe = async (t, e) => {
    (e(),
      Y.error({
        title: "登录失败",
        content: "未知错误，请重新扫码登录",
        feedback: () =>
          q({ module: W.Login, description: "未知错误，请重新扫码登录", errorCode: t?.loginResult?.code }),
      }));
  };
var H = {},
  Yt = function () {
    return typeof Promise == "function" && Promise.prototype && Promise.prototype.then;
  },
  Et = {},
  A = {};
let lt;
const qt = [
  0, 26, 44, 70, 100, 134, 172, 196, 242, 292, 346, 404, 466, 532, 581, 655, 733, 815, 901, 991, 1085, 1156, 1258, 1364,
  1474, 1588, 1706, 1828, 1921, 2051, 2185, 2323, 2465, 2611, 2761, 2876, 3034, 3196, 3362, 3532, 3706,
];
A.getSymbolSize = function (e) {
  if (!e) throw new Error('"version" cannot be null or undefined');
  if (e < 1 || e > 40) throw new Error('"version" should be in range from 1 to 40');
  return e * 4 + 17;
};
A.getSymbolTotalCodewords = function (e) {
  return qt[e];
};
A.getBCHDigit = function (t) {
  let e = 0;
  for (; t !== 0;) (e++, (t >>>= 1));
  return e;
};
A.setToSJISFunction = function (e) {
  if (typeof e != "function") throw new Error('"toSJISFunc" is not a valid function.');
  lt = e;
};
A.isKanjiModeEnabled = function () {
  return typeof lt < "u";
};
A.toSJIS = function (e) {
  return lt(e);
};
var x = {};
(function (t) {
  ((t.L = { bit: 1 }), (t.M = { bit: 0 }), (t.Q = { bit: 3 }), (t.H = { bit: 2 }));
  function e(i) {
    if (typeof i != "string") throw new Error("Param is not a string");
    switch (i.toLowerCase()) {
      case "l":
      case "low":
        return t.L;
      case "m":
      case "medium":
        return t.M;
      case "q":
      case "quartile":
        return t.Q;
      case "h":
      case "high":
        return t.H;
      default:
        throw new Error("Unknown EC Level: " + i);
    }
  }
  ((t.isValid = function (r) {
    return r && typeof r.bit < "u" && r.bit >= 0 && r.bit < 4;
  }),
    (t.from = function (r, n) {
      if (t.isValid(r)) return r;
      try {
        return e(r);
      } catch {
        return n;
      }
    }));
})(x);
function Bt() {
  ((this.buffer = []), (this.length = 0));
}
Bt.prototype = {
  get: function (t) {
    const e = Math.floor(t / 8);
    return ((this.buffer[e] >>> (7 - (t % 8))) & 1) === 1;
  },
  put: function (t, e) {
    for (let i = 0; i < e; i++) this.putBit(((t >>> (e - i - 1)) & 1) === 1);
  },
  getLengthInBits: function () {
    return this.length;
  },
  putBit: function (t) {
    const e = Math.floor(this.length / 8);
    (this.buffer.length <= e && this.buffer.push(0), t && (this.buffer[e] |= 128 >>> (this.length % 8)), this.length++);
  },
};
var Wt = Bt;
function K(t) {
  if (!t || t < 1) throw new Error("BitMatrix size must be defined and greater than 0");
  ((this.size = t), (this.data = new Uint8Array(t * t)), (this.reservedBit = new Uint8Array(t * t)));
}
K.prototype.set = function (t, e, i, r) {
  const n = t * this.size + e;
  ((this.data[n] = i), r && (this.reservedBit[n] = !0));
};
K.prototype.get = function (t, e) {
  return this.data[t * this.size + e];
};
K.prototype.xor = function (t, e, i) {
  this.data[t * this.size + e] ^= i;
};
K.prototype.isReserved = function (t, e) {
  return this.reservedBit[t * this.size + e];
};
var xt = K,
  It = {};
(function (t) {
  const e = A.getSymbolSize;
  ((t.getRowColCoords = function (r) {
    if (r === 1) return [];
    const n = Math.floor(r / 7) + 2,
      o = e(r),
      s = o === 145 ? 26 : Math.ceil((o - 13) / (2 * n - 2)) * 2,
      c = [o - 7];
    for (let a = 1; a < n - 1; a++) c[a] = c[a - 1] - s;
    return (c.push(6), c.reverse());
  }),
    (t.getPositions = function (r) {
      const n = [],
        o = t.getRowColCoords(r),
        s = o.length;
      for (let c = 0; c < s; c++)
        for (let a = 0; a < s; a++)
          (c === 0 && a === 0) || (c === 0 && a === s - 1) || (c === s - 1 && a === 0) || n.push([o[c], o[a]]);
      return n;
    }));
})(It);
var Tt = {};
const Xt = A.getSymbolSize,
  wt = 7;
Tt.getPositions = function (e) {
  const i = Xt(e);
  return [
    [0, 0],
    [i - wt, 0],
    [0, i - wt],
  ];
};
var At = {};
(function (t) {
  t.Patterns = {
    PATTERN000: 0,
    PATTERN001: 1,
    PATTERN010: 2,
    PATTERN011: 3,
    PATTERN100: 4,
    PATTERN101: 5,
    PATTERN110: 6,
    PATTERN111: 7,
  };
  const e = { N1: 3, N2: 3, N3: 40, N4: 10 };
  ((t.isValid = function (n) {
    return n != null && n !== "" && !isNaN(n) && n >= 0 && n <= 7;
  }),
    (t.from = function (n) {
      return t.isValid(n) ? parseInt(n, 10) : void 0;
    }),
    (t.getPenaltyN1 = function (n) {
      const o = n.size;
      let s = 0,
        c = 0,
        a = 0,
        u = null,
        l = null;
      for (let E = 0; E < o; E++) {
        ((c = a = 0), (u = l = null));
        for (let w = 0; w < o; w++) {
          let f = n.get(E, w);
          (f === u ? c++ : (c >= 5 && (s += e.N1 + (c - 5)), (u = f), (c = 1)),
            (f = n.get(w, E)),
            f === l ? a++ : (a >= 5 && (s += e.N1 + (a - 5)), (l = f), (a = 1)));
        }
        (c >= 5 && (s += e.N1 + (c - 5)), a >= 5 && (s += e.N1 + (a - 5)));
      }
      return s;
    }),
    (t.getPenaltyN2 = function (n) {
      const o = n.size;
      let s = 0;
      for (let c = 0; c < o - 1; c++)
        for (let a = 0; a < o - 1; a++) {
          const u = n.get(c, a) + n.get(c, a + 1) + n.get(c + 1, a) + n.get(c + 1, a + 1);
          (u === 4 || u === 0) && s++;
        }
      return s * e.N2;
    }),
    (t.getPenaltyN3 = function (n) {
      const o = n.size;
      let s = 0,
        c = 0,
        a = 0;
      for (let u = 0; u < o; u++) {
        c = a = 0;
        for (let l = 0; l < o; l++)
          ((c = ((c << 1) & 2047) | n.get(u, l)),
            l >= 10 && (c === 1488 || c === 93) && s++,
            (a = ((a << 1) & 2047) | n.get(l, u)),
            l >= 10 && (a === 1488 || a === 93) && s++);
      }
      return s * e.N3;
    }),
    (t.getPenaltyN4 = function (n) {
      let o = 0;
      const s = n.data.length;
      for (let a = 0; a < s; a++) o += n.data[a];
      return Math.abs(Math.ceil((o * 100) / s / 5) - 10) * e.N4;
    }));
  function i(r, n, o) {
    switch (r) {
      case t.Patterns.PATTERN000:
        return (n + o) % 2 === 0;
      case t.Patterns.PATTERN001:
        return n % 2 === 0;
      case t.Patterns.PATTERN010:
        return o % 3 === 0;
      case t.Patterns.PATTERN011:
        return (n + o) % 3 === 0;
      case t.Patterns.PATTERN100:
        return (Math.floor(n / 2) + Math.floor(o / 3)) % 2 === 0;
      case t.Patterns.PATTERN101:
        return ((n * o) % 2) + ((n * o) % 3) === 0;
      case t.Patterns.PATTERN110:
        return (((n * o) % 2) + ((n * o) % 3)) % 2 === 0;
      case t.Patterns.PATTERN111:
        return (((n * o) % 3) + ((n + o) % 2)) % 2 === 0;
      default:
        throw new Error("bad maskPattern:" + r);
    }
  }
  ((t.applyMask = function (n, o) {
    const s = o.size;
    for (let c = 0; c < s; c++) for (let a = 0; a < s; a++) o.isReserved(a, c) || o.xor(a, c, i(n, a, c));
  }),
    (t.getBestMask = function (n, o) {
      const s = Object.keys(t.Patterns).length;
      let c = 0,
        a = 1 / 0;
      for (let u = 0; u < s; u++) {
        (o(u), t.applyMask(u, n));
        const l = t.getPenaltyN1(n) + t.getPenaltyN2(n) + t.getPenaltyN3(n) + t.getPenaltyN4(n);
        (t.applyMask(u, n), l < a && ((a = l), (c = u)));
      }
      return c;
    }));
})(At);
var X = {};
const b = x,
  J = [
    1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2, 2, 1, 2, 2, 4, 1, 2, 4, 4, 2, 4, 4, 4, 2, 4, 6, 5, 2, 4, 6, 6, 2, 5, 8, 8, 4, 5, 8,
    8, 4, 5, 8, 11, 4, 8, 10, 11, 4, 9, 12, 16, 4, 9, 16, 16, 6, 10, 12, 18, 6, 10, 17, 16, 6, 11, 16, 19, 6, 13, 18,
    21, 7, 14, 21, 25, 8, 16, 20, 25, 8, 17, 23, 25, 9, 17, 23, 34, 9, 18, 25, 30, 10, 20, 27, 32, 12, 21, 29, 35, 12,
    23, 34, 37, 12, 25, 34, 40, 13, 26, 35, 42, 14, 28, 38, 45, 15, 29, 40, 48, 16, 31, 43, 51, 17, 33, 45, 54, 18, 35,
    48, 57, 19, 37, 51, 60, 19, 38, 53, 63, 20, 40, 56, 66, 21, 43, 59, 70, 22, 45, 62, 74, 24, 47, 65, 77, 25, 49, 68,
    81,
  ],
  j = [
    7, 10, 13, 17, 10, 16, 22, 28, 15, 26, 36, 44, 20, 36, 52, 64, 26, 48, 72, 88, 36, 64, 96, 112, 40, 72, 108, 130,
    48, 88, 132, 156, 60, 110, 160, 192, 72, 130, 192, 224, 80, 150, 224, 264, 96, 176, 260, 308, 104, 198, 288, 352,
    120, 216, 320, 384, 132, 240, 360, 432, 144, 280, 408, 480, 168, 308, 448, 532, 180, 338, 504, 588, 196, 364, 546,
    650, 224, 416, 600, 700, 224, 442, 644, 750, 252, 476, 690, 816, 270, 504, 750, 900, 300, 560, 810, 960, 312, 588,
    870, 1050, 336, 644, 952, 1110, 360, 700, 1020, 1200, 390, 728, 1050, 1260, 420, 784, 1140, 1350, 450, 812, 1200,
    1440, 480, 868, 1290, 1530, 510, 924, 1350, 1620, 540, 980, 1440, 1710, 570, 1036, 1530, 1800, 570, 1064, 1590,
    1890, 600, 1120, 1680, 1980, 630, 1204, 1770, 2100, 660, 1260, 1860, 2220, 720, 1316, 1950, 2310, 750, 1372, 2040,
    2430,
  ];
X.getBlocksCount = function (e, i) {
  switch (i) {
    case b.L:
      return J[(e - 1) * 4 + 0];
    case b.M:
      return J[(e - 1) * 4 + 1];
    case b.Q:
      return J[(e - 1) * 4 + 2];
    case b.H:
      return J[(e - 1) * 4 + 3];
    default:
      return;
  }
};
X.getTotalCodewordsCount = function (e, i) {
  switch (i) {
    case b.L:
      return j[(e - 1) * 4 + 0];
    case b.M:
      return j[(e - 1) * 4 + 1];
    case b.Q:
      return j[(e - 1) * 4 + 2];
    case b.H:
      return j[(e - 1) * 4 + 3];
    default:
      return;
  }
};
var Nt = {},
  Z = {};
const Q = new Uint8Array(512),
  O = new Uint8Array(256);
(function () {
  let e = 1;
  for (let i = 0; i < 255; i++) ((Q[i] = e), (O[e] = i), (e <<= 1), e & 256 && (e ^= 285));
  for (let i = 255; i < 512; i++) Q[i] = Q[i - 255];
})();
Z.log = function (e) {
  if (e < 1) throw new Error("log(" + e + ")");
  return O[e];
};
Z.exp = function (e) {
  return Q[e];
};
Z.mul = function (e, i) {
  return e === 0 || i === 0 ? 0 : Q[O[e] + O[i]];
};
(function (t) {
  const e = Z;
  ((t.mul = function (r, n) {
    const o = new Uint8Array(r.length + n.length - 1);
    for (let s = 0; s < r.length; s++) for (let c = 0; c < n.length; c++) o[s + c] ^= e.mul(r[s], n[c]);
    return o;
  }),
    (t.mod = function (r, n) {
      let o = new Uint8Array(r);
      for (; o.length - n.length >= 0;) {
        const s = o[0];
        for (let a = 0; a < n.length; a++) o[a] ^= e.mul(n[a], s);
        let c = 0;
        for (; c < o.length && o[c] === 0;) c++;
        o = o.slice(c);
      }
      return o;
    }),
    (t.generateECPolynomial = function (r) {
      let n = new Uint8Array([1]);
      for (let o = 0; o < r; o++) n = t.mul(n, new Uint8Array([1, e.exp(o)]));
      return n;
    }));
})(Nt);
const St = Nt;
function ft(t) {
  ((this.genPoly = void 0), (this.degree = t), this.degree && this.initialize(this.degree));
}
ft.prototype.initialize = function (e) {
  ((this.degree = e), (this.genPoly = St.generateECPolynomial(this.degree)));
};
ft.prototype.encode = function (e) {
  if (!this.genPoly) throw new Error("Encoder not initialized");
  const i = new Uint8Array(e.length + this.degree);
  i.set(e);
  const r = St.mod(i, this.genPoly),
    n = this.degree - r.length;
  if (n > 0) {
    const o = new Uint8Array(this.degree);
    return (o.set(r, n), o);
  }
  return r;
};
var Zt = ft,
  Lt = {},
  P = {},
  dt = {};
dt.isValid = function (e) {
  return !isNaN(e) && e >= 1 && e <= 40;
};
var L = {};
const Mt = "[0-9]+",
  $t = "[A-Z $%*+\\-./:]+";
let V =
  "(?:[u3000-u303F]|[u3040-u309F]|[u30A0-u30FF]|[uFF00-uFFEF]|[u4E00-u9FAF]|[u2605-u2606]|[u2190-u2195]|u203B|[u2010u2015u2018u2019u2025u2026u201Cu201Du2225u2260]|[u0391-u0451]|[u00A7u00A8u00B1u00B4u00D7u00F7])+";
V = V.replace(/u/g, "\\u");
const te =
  "(?:(?![A-Z0-9 $%*+\\-./:]|" +
  V +
  `)(?:.|[\r
]))+`;
L.KANJI = new RegExp(V, "g");
L.BYTE_KANJI = new RegExp("[^A-Z0-9 $%*+\\-./:]+", "g");
L.BYTE = new RegExp(te, "g");
L.NUMERIC = new RegExp(Mt, "g");
L.ALPHANUMERIC = new RegExp($t, "g");
const ee = new RegExp("^" + V + "$"),
  ne = new RegExp("^" + Mt + "$"),
  oe = new RegExp("^[A-Z0-9 $%*+\\-./:]+$");
L.testKanji = function (e) {
  return ee.test(e);
};
L.testNumeric = function (e) {
  return ne.test(e);
};
L.testAlphanumeric = function (e) {
  return oe.test(e);
};
(function (t) {
  const e = dt,
    i = L;
  ((t.NUMERIC = { id: "Numeric", bit: 1, ccBits: [10, 12, 14] }),
    (t.ALPHANUMERIC = { id: "Alphanumeric", bit: 2, ccBits: [9, 11, 13] }),
    (t.BYTE = { id: "Byte", bit: 4, ccBits: [8, 16, 16] }),
    (t.KANJI = { id: "Kanji", bit: 8, ccBits: [8, 10, 12] }),
    (t.MIXED = { bit: -1 }),
    (t.getCharCountIndicator = function (o, s) {
      if (!o.ccBits) throw new Error("Invalid mode: " + o);
      if (!e.isValid(s)) throw new Error("Invalid version: " + s);
      return s >= 1 && s < 10 ? o.ccBits[0] : s < 27 ? o.ccBits[1] : o.ccBits[2];
    }),
    (t.getBestModeForData = function (o) {
      return i.testNumeric(o) ? t.NUMERIC : i.testAlphanumeric(o) ? t.ALPHANUMERIC : i.testKanji(o) ? t.KANJI : t.BYTE;
    }),
    (t.toString = function (o) {
      if (o && o.id) return o.id;
      throw new Error("Invalid mode");
    }),
    (t.isValid = function (o) {
      return o && o.bit && o.ccBits;
    }));
  function r(n) {
    if (typeof n != "string") throw new Error("Param is not a string");
    switch (n.toLowerCase()) {
      case "numeric":
        return t.NUMERIC;
      case "alphanumeric":
        return t.ALPHANUMERIC;
      case "kanji":
        return t.KANJI;
      case "byte":
        return t.BYTE;
      default:
        throw new Error("Unknown mode: " + n);
    }
  }
  t.from = function (o, s) {
    if (t.isValid(o)) return o;
    try {
      return r(o);
    } catch {
      return s;
    }
  };
})(P);
(function (t) {
  const e = A,
    i = X,
    r = x,
    n = P,
    o = dt,
    s = 7973,
    c = e.getBCHDigit(s);
  function a(w, f, m) {
    for (let C = 1; C <= 40; C++) if (f <= t.getCapacity(C, m, w)) return C;
  }
  function u(w, f) {
    return n.getCharCountIndicator(w, f) + 4;
  }
  function l(w, f) {
    let m = 0;
    return (
      w.forEach(function (C) {
        const T = u(C.mode, f);
        m += T + C.getBitsLength();
      }),
      m
    );
  }
  function E(w, f) {
    for (let m = 1; m <= 40; m++) if (l(w, m) <= t.getCapacity(m, f, n.MIXED)) return m;
  }
  ((t.from = function (f, m) {
    return o.isValid(f) ? parseInt(f, 10) : m;
  }),
    (t.getCapacity = function (f, m, C) {
      if (!o.isValid(f)) throw new Error("Invalid QR Code version");
      typeof C > "u" && (C = n.BYTE);
      const T = e.getSymbolTotalCodewords(f),
        h = i.getTotalCodewordsCount(f, m),
        y = (T - h) * 8;
      if (C === n.MIXED) return y;
      const g = y - u(C, f);
      switch (C) {
        case n.NUMERIC:
          return Math.floor((g / 10) * 3);
        case n.ALPHANUMERIC:
          return Math.floor((g / 11) * 2);
        case n.KANJI:
          return Math.floor(g / 13);
        case n.BYTE:
        default:
          return Math.floor(g / 8);
      }
    }),
    (t.getBestVersionForData = function (f, m) {
      let C;
      const T = r.from(m, r.M);
      if (Array.isArray(f)) {
        if (f.length > 1) return E(f, T);
        if (f.length === 0) return 1;
        C = f[0];
      } else C = f;
      return a(C.mode, C.getLength(), T);
    }),
    (t.getEncodedBits = function (f) {
      if (!o.isValid(f) || f < 7) throw new Error("Invalid QR Code version");
      let m = f << 12;
      for (; e.getBCHDigit(m) - c >= 0;) m ^= s << (e.getBCHDigit(m) - c);
      return (f << 12) | m;
    }));
})(Lt);
var Rt = {};
const st = A,
  bt = 1335,
  re = 21522,
  mt = st.getBCHDigit(bt);
Rt.getEncodedBits = function (e, i) {
  const r = (e.bit << 3) | i;
  let n = r << 10;
  for (; st.getBCHDigit(n) - mt >= 0;) n ^= bt << (st.getBCHDigit(n) - mt);
  return ((r << 10) | n) ^ re;
};
var Pt = {};
const ie = P;
function _(t) {
  ((this.mode = ie.NUMERIC), (this.data = t.toString()));
}
_.getBitsLength = function (e) {
  return 10 * Math.floor(e / 3) + (e % 3 ? (e % 3) * 3 + 1 : 0);
};
_.prototype.getLength = function () {
  return this.data.length;
};
_.prototype.getBitsLength = function () {
  return _.getBitsLength(this.data.length);
};
_.prototype.write = function (e) {
  let i, r, n;
  for (i = 0; i + 3 <= this.data.length; i += 3) ((r = this.data.substr(i, 3)), (n = parseInt(r, 10)), e.put(n, 10));
  const o = this.data.length - i;
  o > 0 && ((r = this.data.substr(i)), (n = parseInt(r, 10)), e.put(n, o * 3 + 1));
};
var se = _;
const ae = P,
  et = [
    "0",
    "1",
    "2",
    "3",
    "4",
    "5",
    "6",
    "7",
    "8",
    "9",
    "A",
    "B",
    "C",
    "D",
    "E",
    "F",
    "G",
    "H",
    "I",
    "J",
    "K",
    "L",
    "M",
    "N",
    "O",
    "P",
    "Q",
    "R",
    "S",
    "T",
    "U",
    "V",
    "W",
    "X",
    "Y",
    "Z",
    " ",
    "$",
    "%",
    "*",
    "+",
    "-",
    ".",
    "/",
    ":",
  ];
function k(t) {
  ((this.mode = ae.ALPHANUMERIC), (this.data = t));
}
k.getBitsLength = function (e) {
  return 11 * Math.floor(e / 2) + 6 * (e % 2);
};
k.prototype.getLength = function () {
  return this.data.length;
};
k.prototype.getBitsLength = function () {
  return k.getBitsLength(this.data.length);
};
k.prototype.write = function (e) {
  let i;
  for (i = 0; i + 2 <= this.data.length; i += 2) {
    let r = et.indexOf(this.data[i]) * 45;
    ((r += et.indexOf(this.data[i + 1])), e.put(r, 11));
  }
  this.data.length % 2 && e.put(et.indexOf(this.data[i]), 6);
};
var ce = k;
const ue = P;
function U(t) {
  ((this.mode = ue.BYTE),
    typeof t == "string" ? (this.data = new TextEncoder().encode(t)) : (this.data = new Uint8Array(t)));
}
U.getBitsLength = function (e) {
  return e * 8;
};
U.prototype.getLength = function () {
  return this.data.length;
};
U.prototype.getBitsLength = function () {
  return U.getBitsLength(this.data.length);
};
U.prototype.write = function (t) {
  for (let e = 0, i = this.data.length; e < i; e++) t.put(this.data[e], 8);
};
var le = U;
const fe = P,
  de = A;
function D(t) {
  ((this.mode = fe.KANJI), (this.data = t));
}
D.getBitsLength = function (e) {
  return e * 13;
};
D.prototype.getLength = function () {
  return this.data.length;
};
D.prototype.getBitsLength = function () {
  return D.getBitsLength(this.data.length);
};
D.prototype.write = function (t) {
  let e;
  for (e = 0; e < this.data.length; e++) {
    let i = de.toSJIS(this.data[e]);
    if (i >= 33088 && i <= 40956) i -= 33088;
    else if (i >= 57408 && i <= 60351) i -= 49472;
    else
      throw new Error(
        "Invalid SJIS character: " +
          this.data[e] +
          `
Make sure your charset is UTF-8`,
      );
    ((i = ((i >>> 8) & 255) * 192 + (i & 255)), t.put(i, 13));
  }
};
var ge = D,
  _t = { exports: {} };
(function (t) {
  var e = {
    single_source_shortest_paths: function (i, r, n) {
      var o = {},
        s = {};
      s[r] = 0;
      var c = e.PriorityQueue.make();
      c.push(r, 0);
      for (var a, u, l, E, w, f, m, C, T; !c.empty();) {
        ((a = c.pop()), (u = a.value), (E = a.cost), (w = i[u] || {}));
        for (l in w)
          w.hasOwnProperty(l) &&
            ((f = w[l]),
            (m = E + f),
            (C = s[l]),
            (T = typeof s[l] > "u"),
            (T || C > m) && ((s[l] = m), c.push(l, m), (o[l] = u)));
      }
      if (typeof n < "u" && typeof s[n] > "u") {
        var h = ["Could not find a path from ", r, " to ", n, "."].join("");
        throw new Error(h);
      }
      return o;
    },
    extract_shortest_path_from_predecessor_list: function (i, r) {
      for (var n = [], o = r; o;) (n.push(o), i[o], (o = i[o]));
      return (n.reverse(), n);
    },
    find_path: function (i, r, n) {
      var o = e.single_source_shortest_paths(i, r, n);
      return e.extract_shortest_path_from_predecessor_list(o, n);
    },
    PriorityQueue: {
      make: function (i) {
        var r = e.PriorityQueue,
          n = {},
          o;
        i = i || {};
        for (o in r) r.hasOwnProperty(o) && (n[o] = r[o]);
        return ((n.queue = []), (n.sorter = i.sorter || r.default_sorter), n);
      },
      default_sorter: function (i, r) {
        return i.cost - r.cost;
      },
      push: function (i, r) {
        var n = { value: i, cost: r };
        (this.queue.push(n), this.queue.sort(this.sorter));
      },
      pop: function () {
        return this.queue.shift();
      },
      empty: function () {
        return this.queue.length === 0;
      },
    },
  };
  t.exports = e;
})(_t);
var he = _t.exports;
(function (t) {
  const e = P,
    i = se,
    r = ce,
    n = le,
    o = ge,
    s = L,
    c = A,
    a = he;
  function u(h) {
    return unescape(encodeURIComponent(h)).length;
  }
  function l(h, y, g) {
    const d = [];
    let p;
    for (; (p = h.exec(g)) !== null;) d.push({ data: p[0], index: p.index, mode: y, length: p[0].length });
    return d;
  }
  function E(h) {
    const y = l(s.NUMERIC, e.NUMERIC, h),
      g = l(s.ALPHANUMERIC, e.ALPHANUMERIC, h);
    let d, p;
    return (
      c.isKanjiModeEnabled()
        ? ((d = l(s.BYTE, e.BYTE, h)), (p = l(s.KANJI, e.KANJI, h)))
        : ((d = l(s.BYTE_KANJI, e.BYTE, h)), (p = [])),
      y
        .concat(g, d, p)
        .sort(function (I, N) {
          return I.index - N.index;
        })
        .map(function (I) {
          return { data: I.data, mode: I.mode, length: I.length };
        })
    );
  }
  function w(h, y) {
    switch (y) {
      case e.NUMERIC:
        return i.getBitsLength(h);
      case e.ALPHANUMERIC:
        return r.getBitsLength(h);
      case e.KANJI:
        return o.getBitsLength(h);
      case e.BYTE:
        return n.getBitsLength(h);
    }
  }
  function f(h) {
    return h.reduce(function (y, g) {
      const d = y.length - 1 >= 0 ? y[y.length - 1] : null;
      return d && d.mode === g.mode ? ((y[y.length - 1].data += g.data), y) : (y.push(g), y);
    }, []);
  }
  function m(h) {
    const y = [];
    for (let g = 0; g < h.length; g++) {
      const d = h[g];
      switch (d.mode) {
        case e.NUMERIC:
          y.push([
            d,
            { data: d.data, mode: e.ALPHANUMERIC, length: d.length },
            { data: d.data, mode: e.BYTE, length: d.length },
          ]);
          break;
        case e.ALPHANUMERIC:
          y.push([d, { data: d.data, mode: e.BYTE, length: d.length }]);
          break;
        case e.KANJI:
          y.push([d, { data: d.data, mode: e.BYTE, length: u(d.data) }]);
          break;
        case e.BYTE:
          y.push([{ data: d.data, mode: e.BYTE, length: u(d.data) }]);
      }
    }
    return y;
  }
  function C(h, y) {
    const g = {},
      d = { start: {} };
    let p = ["start"];
    for (let B = 0; B < h.length; B++) {
      const I = h[B],
        N = [];
      for (let R = 0; R < I.length; R++) {
        const S = I[R],
          F = "" + B + R;
        (N.push(F), (g[F] = { node: S, lastCount: 0 }), (d[F] = {}));
        for (let tt = 0; tt < p.length; tt++) {
          const M = p[tt];
          g[M] && g[M].node.mode === S.mode
            ? ((d[M][F] = w(g[M].lastCount + S.length, S.mode) - w(g[M].lastCount, S.mode)),
              (g[M].lastCount += S.length))
            : (g[M] && (g[M].lastCount = S.length),
              (d[M][F] = w(S.length, S.mode) + 4 + e.getCharCountIndicator(S.mode, y)));
        }
      }
      p = N;
    }
    for (let B = 0; B < p.length; B++) d[p[B]].end = 0;
    return { map: d, table: g };
  }
  function T(h, y) {
    let g;
    const d = e.getBestModeForData(h);
    if (((g = e.from(y, d)), g !== e.BYTE && g.bit < d.bit))
      throw new Error(
        '"' +
          h +
          '" cannot be encoded with mode ' +
          e.toString(g) +
          `.
 Suggested mode is: ` +
          e.toString(d),
      );
    switch ((g === e.KANJI && !c.isKanjiModeEnabled() && (g = e.BYTE), g)) {
      case e.NUMERIC:
        return new i(h);
      case e.ALPHANUMERIC:
        return new r(h);
      case e.KANJI:
        return new o(h);
      case e.BYTE:
        return new n(h);
    }
  }
  ((t.fromArray = function (y) {
    return y.reduce(function (g, d) {
      return (typeof d == "string" ? g.push(T(d, null)) : d.data && g.push(T(d.data, d.mode)), g);
    }, []);
  }),
    (t.fromString = function (y, g) {
      const d = E(y, c.isKanjiModeEnabled()),
        p = m(d),
        B = C(p, g),
        I = a.find_path(B.map, "start", "end"),
        N = [];
      for (let R = 1; R < I.length - 1; R++) N.push(B.table[I[R]].node);
      return t.fromArray(f(N));
    }),
    (t.rawSplit = function (y) {
      return t.fromArray(E(y, c.isKanjiModeEnabled()));
    }));
})(Pt);
const $ = A,
  nt = x,
  we = Wt,
  me = xt,
  Ce = It,
  ye = Tt,
  at = At,
  ct = X,
  pe = Zt,
  G = Lt,
  Ee = Rt,
  Be = P,
  ot = Pt;
function Ie(t, e) {
  const i = t.size,
    r = ye.getPositions(e);
  for (let n = 0; n < r.length; n++) {
    const o = r[n][0],
      s = r[n][1];
    for (let c = -1; c <= 7; c++)
      if (!(o + c <= -1 || i <= o + c))
        for (let a = -1; a <= 7; a++)
          s + a <= -1 ||
            i <= s + a ||
            ((c >= 0 && c <= 6 && (a === 0 || a === 6)) ||
            (a >= 0 && a <= 6 && (c === 0 || c === 6)) ||
            (c >= 2 && c <= 4 && a >= 2 && a <= 4)
              ? t.set(o + c, s + a, !0, !0)
              : t.set(o + c, s + a, !1, !0));
  }
}
function Te(t) {
  const e = t.size;
  for (let i = 8; i < e - 8; i++) {
    const r = i % 2 === 0;
    (t.set(i, 6, r, !0), t.set(6, i, r, !0));
  }
}
function Ae(t, e) {
  const i = Ce.getPositions(e);
  for (let r = 0; r < i.length; r++) {
    const n = i[r][0],
      o = i[r][1];
    for (let s = -2; s <= 2; s++)
      for (let c = -2; c <= 2; c++)
        s === -2 || s === 2 || c === -2 || c === 2 || (s === 0 && c === 0)
          ? t.set(n + s, o + c, !0, !0)
          : t.set(n + s, o + c, !1, !0);
  }
}
function Ne(t, e) {
  const i = t.size,
    r = G.getEncodedBits(e);
  let n, o, s;
  for (let c = 0; c < 18; c++)
    ((n = Math.floor(c / 3)),
      (o = (c % 3) + i - 8 - 3),
      (s = ((r >> c) & 1) === 1),
      t.set(n, o, s, !0),
      t.set(o, n, s, !0));
}
function rt(t, e, i) {
  const r = t.size,
    n = Ee.getEncodedBits(e, i);
  let o, s;
  for (o = 0; o < 15; o++)
    ((s = ((n >> o) & 1) === 1),
      o < 6 ? t.set(o, 8, s, !0) : o < 8 ? t.set(o + 1, 8, s, !0) : t.set(r - 15 + o, 8, s, !0),
      o < 8 ? t.set(8, r - o - 1, s, !0) : o < 9 ? t.set(8, 15 - o - 1 + 1, s, !0) : t.set(8, 15 - o - 1, s, !0));
  t.set(r - 8, 8, 1, !0);
}
function Se(t, e) {
  const i = t.size;
  let r = -1,
    n = i - 1,
    o = 7,
    s = 0;
  for (let c = i - 1; c > 0; c -= 2)
    for (c === 6 && c--; ;) {
      for (let a = 0; a < 2; a++)
        if (!t.isReserved(n, c - a)) {
          let u = !1;
          (s < e.length && (u = ((e[s] >>> o) & 1) === 1), t.set(n, c - a, u), o--, o === -1 && (s++, (o = 7)));
        }
      if (((n += r), n < 0 || i <= n)) {
        ((n -= r), (r = -r));
        break;
      }
    }
}
function Le(t, e, i) {
  const r = new we();
  i.forEach(function (a) {
    (r.put(a.mode.bit, 4), r.put(a.getLength(), Be.getCharCountIndicator(a.mode, t)), a.write(r));
  });
  const n = $.getSymbolTotalCodewords(t),
    o = ct.getTotalCodewordsCount(t, e),
    s = (n - o) * 8;
  for (r.getLengthInBits() + 4 <= s && r.put(0, 4); r.getLengthInBits() % 8 !== 0;) r.putBit(0);
  const c = (s - r.getLengthInBits()) / 8;
  for (let a = 0; a < c; a++) r.put(a % 2 ? 17 : 236, 8);
  return Me(r, t, e);
}
function Me(t, e, i) {
  const r = $.getSymbolTotalCodewords(e),
    n = ct.getTotalCodewordsCount(e, i),
    o = r - n,
    s = ct.getBlocksCount(e, i),
    c = r % s,
    a = s - c,
    u = Math.floor(r / s),
    l = Math.floor(o / s),
    E = l + 1,
    w = u - l,
    f = new pe(w);
  let m = 0;
  const C = new Array(s),
    T = new Array(s);
  let h = 0;
  const y = new Uint8Array(t.buffer);
  for (let I = 0; I < s; I++) {
    const N = I < a ? l : E;
    ((C[I] = y.slice(m, m + N)), (T[I] = f.encode(C[I])), (m += N), (h = Math.max(h, N)));
  }
  const g = new Uint8Array(r);
  let d = 0,
    p,
    B;
  for (p = 0; p < h; p++) for (B = 0; B < s; B++) p < C[B].length && (g[d++] = C[B][p]);
  for (p = 0; p < w; p++) for (B = 0; B < s; B++) g[d++] = T[B][p];
  return g;
}
function Re(t, e, i, r) {
  let n;
  if (Array.isArray(t)) n = ot.fromArray(t);
  else if (typeof t == "string") {
    let u = e;
    if (!u) {
      const l = ot.rawSplit(t);
      u = G.getBestVersionForData(l, i);
    }
    n = ot.fromString(t, u || 40);
  } else throw new Error("Invalid data");
  const o = G.getBestVersionForData(n, i);
  if (!o) throw new Error("The amount of data is too big to be stored in a QR Code");
  if (!e) e = o;
  else if (e < o)
    throw new Error(
      `
The chosen QR Code version cannot contain this amount of data.
Minimum version required to store current data is: ` +
        o +
        `.
`,
    );
  const s = Le(e, i, n),
    c = $.getSymbolSize(e),
    a = new me(c);
  return (
    Ie(a, e),
    Te(a),
    Ae(a, e),
    rt(a, i, 0),
    e >= 7 && Ne(a, e),
    Se(a, s),
    isNaN(r) && (r = at.getBestMask(a, rt.bind(null, a, i))),
    at.applyMask(r, a),
    rt(a, i, r),
    { modules: a, version: e, errorCorrectionLevel: i, maskPattern: r, segments: n }
  );
}
Et.create = function (e, i) {
  if (typeof e > "u" || e === "") throw new Error("No input text");
  let r = nt.M,
    n,
    o;
  return (
    typeof i < "u" &&
      ((r = nt.from(i.errorCorrectionLevel, nt.M)),
      (n = G.from(i.version)),
      (o = at.from(i.maskPattern)),
      i.toSJISFunc && $.setToSJISFunction(i.toSJISFunc)),
    Re(e, n, r, o)
  );
};
var kt = {},
  gt = {};
(function (t) {
  function e(i) {
    if ((typeof i == "number" && (i = i.toString()), typeof i != "string"))
      throw new Error("Color should be defined as hex string");
    let r = i.slice().replace("#", "").split("");
    if (r.length < 3 || r.length === 5 || r.length > 8) throw new Error("Invalid hex color: " + i);
    ((r.length === 3 || r.length === 4) &&
      (r = Array.prototype.concat.apply(
        [],
        r.map(function (o) {
          return [o, o];
        }),
      )),
      r.length === 6 && r.push("F", "F"));
    const n = parseInt(r.join(""), 16);
    return { r: (n >> 24) & 255, g: (n >> 16) & 255, b: (n >> 8) & 255, a: n & 255, hex: "#" + r.slice(0, 6).join("") };
  }
  ((t.getOptions = function (r) {
    (r || (r = {}), r.color || (r.color = {}));
    const n = typeof r.margin > "u" || r.margin === null || r.margin < 0 ? 4 : r.margin,
      o = r.width && r.width >= 21 ? r.width : void 0,
      s = r.scale || 4;
    return {
      width: o,
      scale: o ? 4 : s,
      margin: n,
      color: { dark: e(r.color.dark || "#000000ff"), light: e(r.color.light || "#ffffffff") },
      type: r.type,
      rendererOpts: r.rendererOpts || {},
    };
  }),
    (t.getScale = function (r, n) {
      return n.width && n.width >= r + n.margin * 2 ? n.width / (r + n.margin * 2) : n.scale;
    }),
    (t.getImageWidth = function (r, n) {
      const o = t.getScale(r, n);
      return Math.floor((r + n.margin * 2) * o);
    }),
    (t.qrToImageData = function (r, n, o) {
      const s = n.modules.size,
        c = n.modules.data,
        a = t.getScale(s, o),
        u = Math.floor((s + o.margin * 2) * a),
        l = o.margin * a,
        E = [o.color.light, o.color.dark];
      for (let w = 0; w < u; w++)
        for (let f = 0; f < u; f++) {
          let m = (w * u + f) * 4,
            C = o.color.light;
          if (w >= l && f >= l && w < u - l && f < u - l) {
            const T = Math.floor((w - l) / a),
              h = Math.floor((f - l) / a);
            C = E[c[T * s + h] ? 1 : 0];
          }
          ((r[m++] = C.r), (r[m++] = C.g), (r[m++] = C.b), (r[m] = C.a));
        }
    }));
})(gt);
(function (t) {
  const e = gt;
  function i(n, o, s) {
    (n.clearRect(0, 0, o.width, o.height),
      o.style || (o.style = {}),
      (o.height = s),
      (o.width = s),
      (o.style.height = s + "px"),
      (o.style.width = s + "px"));
  }
  function r() {
    try {
      return document.createElement("canvas");
    } catch {
      throw new Error("You need to specify a canvas element");
    }
  }
  ((t.render = function (o, s, c) {
    let a = c,
      u = s;
    (typeof a > "u" && (!s || !s.getContext) && ((a = s), (s = void 0)), s || (u = r()), (a = e.getOptions(a)));
    const l = e.getImageWidth(o.modules.size, a),
      E = u.getContext("2d"),
      w = E.createImageData(l, l);
    return (e.qrToImageData(w.data, o, a), i(E, u, l), E.putImageData(w, 0, 0), u);
  }),
    (t.renderToDataURL = function (o, s, c) {
      let a = c;
      (typeof a > "u" && (!s || !s.getContext) && ((a = s), (s = void 0)), a || (a = {}));
      const u = t.render(o, s, a),
        l = a.type || "image/png",
        E = a.rendererOpts || {};
      return u.toDataURL(l, E.quality);
    }));
})(kt);
var Ut = {};
const be = gt;
function Ct(t, e) {
  const i = t.a / 255,
    r = e + '="' + t.hex + '"';
  return i < 1 ? r + " " + e + '-opacity="' + i.toFixed(2).slice(1) + '"' : r;
}
function it(t, e, i) {
  let r = t + e;
  return (typeof i < "u" && (r += " " + i), r);
}
function Pe(t, e, i) {
  let r = "",
    n = 0,
    o = !1,
    s = 0;
  for (let c = 0; c < t.length; c++) {
    const a = Math.floor(c % e),
      u = Math.floor(c / e);
    (!a && !o && (o = !0),
      t[c]
        ? (s++,
          (c > 0 && a > 0 && t[c - 1]) || ((r += o ? it("M", a + i, 0.5 + u + i) : it("m", n, 0)), (n = 0), (o = !1)),
          (a + 1 < e && t[c + 1]) || ((r += it("h", s)), (s = 0)))
        : n++);
  }
  return r;
}
Ut.render = function (e, i, r) {
  const n = be.getOptions(i),
    o = e.modules.size,
    s = e.modules.data,
    c = o + n.margin * 2,
    a = n.color.light.a ? "<path " + Ct(n.color.light, "fill") + ' d="M0 0h' + c + "v" + c + 'H0z"/>' : "",
    u = "<path " + Ct(n.color.dark, "stroke") + ' d="' + Pe(s, o, n.margin) + '"/>',
    l = 'viewBox="0 0 ' + c + " " + c + '"',
    w =
      '<svg xmlns="http://www.w3.org/2000/svg" ' +
      (n.width ? 'width="' + n.width + '" height="' + n.width + '" ' : "") +
      l +
      ' shape-rendering="crispEdges">' +
      a +
      u +
      `</svg>
`;
  return (typeof r == "function" && r(null, w), w);
};
const _e = Yt,
  ut = Et,
  Dt = kt,
  ke = Ut;
function ht(t, e, i, r, n) {
  const o = [].slice.call(arguments, 1),
    s = o.length,
    c = typeof o[s - 1] == "function";
  if (!c && !_e()) throw new Error("Callback required as last argument");
  if (c) {
    if (s < 2) throw new Error("Too few arguments provided");
    s === 2
      ? ((n = i), (i = e), (e = r = void 0))
      : s === 3 &&
        (e.getContext && typeof n > "u" ? ((n = r), (r = void 0)) : ((n = r), (r = i), (i = e), (e = void 0)));
  } else {
    if (s < 1) throw new Error("Too few arguments provided");
    return (
      s === 1 ? ((i = e), (e = r = void 0)) : s === 2 && !e.getContext && ((r = i), (i = e), (e = void 0)),
      new Promise(function (a, u) {
        try {
          const l = ut.create(i, r);
          a(t(l, e, r));
        } catch (l) {
          u(l);
        }
      })
    );
  }
  try {
    const a = ut.create(i, r);
    n(null, t(a, e, r));
  } catch (a) {
    n(a);
  }
}
H.create = ut.create;
H.toCanvas = ht.bind(null, Dt.render);
H.toDataURL = ht.bind(null, Dt.renderToDataURL);
H.toString = ht.bind(null, function (t, e, i) {
  return ke.render(t, i);
});
const Ue = "qrCodeWrapper__v7X01",
  De = "expired__cGJlv",
  yt = { qrCodeWrapper: Ue, expired: De },
  Ze = (t) => {
    const { url: e, setCodeLoading: i, expired: r, onRefresh: n, width: o = 114 } = t,
      s = Jt.useRef(null),
      c = () => {
        if (s.current) {
          const a = s.current.getContext("2d");
          H.toCanvas(s.current, e, { width: o, margin: 2.4 }, (u) => {
            if (u) console.error("Error generating QR code:", u);
            else {
              if (a) {
                const l = a.createLinearGradient(0, 0, o, o);
                (l.addColorStop(0, "#000000ff"),
                  l.addColorStop(1, "#151515ff"),
                  (a.globalCompositeOperation = "lighten"),
                  (a.fillStyle = l),
                  a.fillRect(0, 0, o, o));
              }
              console.log("QR code generated successfully");
            }
            i?.(!1);
          });
        }
      };
    return (
      jt.useEffect(() => {
        s.current && e && c();
      }, [e]),
      v.jsxs("div", {
        className: yt.qrCodeWrapper,
        style: { width: o, height: o },
        children: [
          r
            ? v.jsxs(vt, {
                vertical: !0,
                justify: "center",
                align: "center",
                onClick: n,
                className: yt.expired,
                children: [v.jsx("span", { children: "二维码已过期" }), v.jsx("span", { children: "点击刷新" })],
              })
            : null,
          v.jsx("canvas", { ref: s }),
        ],
      })
    );
  };
export { Ze as T, Ke as a, xe as b, Gt as c, Ge as d, Je as g, Xe as h, Oe as i, We as p, je as s, Ye as t, qe as w };
