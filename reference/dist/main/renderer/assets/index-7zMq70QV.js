import {
  m as i,
  a as Zr,
  a_ as Xr,
  d as Yr,
  b as en,
  bj as $r,
  bf as Ar,
  be as Hr,
  _ as I,
  bu as Mr,
  j as tn,
  c as Le,
  k as Mt,
  f as Ke,
  y as rn,
  o as x,
  s as Xe,
  p as nn,
  R as an,
  q as Pe,
  b3 as Br,
  x as on,
  bm as sn,
  bv as Sr,
  t as kr,
} from "./tailwind-DQtP6n5j.js";
import { c as et, s as un, m as ln, t as Rr, r as cn, P as Fr } from "./index-CzrgshKH.js";
import { t as fn } from "./index-WCnLFWUe.js";
var _r = i.createContext(null);
function vn(e) {
  var r = e.children,
    t = e.onBatchResize,
    n = i.useRef(0),
    a = i.useRef([]),
    o = i.useContext(_r),
    s = i.useCallback(
      function (c, l, d) {
        n.current += 1;
        var E = n.current;
        (a.current.push({ size: c, element: l, data: d }),
          Promise.resolve().then(function () {
            E === n.current && (t?.(a.current), (a.current = []));
          }),
          o?.(c, l, d));
      },
      [t, o],
    );
  return i.createElement(_r.Provider, { value: s }, r);
}
var Kr = (function () {
    if (typeof Map < "u") return Map;
    function e(r, t) {
      var n = -1;
      return (
        r.some(function (a, o) {
          return a[0] === t ? ((n = o), !0) : !1;
        }),
        n
      );
    }
    return (function () {
      function r() {
        this.__entries__ = [];
      }
      return (
        Object.defineProperty(r.prototype, "size", {
          get: function () {
            return this.__entries__.length;
          },
          enumerable: !0,
          configurable: !0,
        }),
        (r.prototype.get = function (t) {
          var n = e(this.__entries__, t),
            a = this.__entries__[n];
          return a && a[1];
        }),
        (r.prototype.set = function (t, n) {
          var a = e(this.__entries__, t);
          ~a ? (this.__entries__[a][1] = n) : this.__entries__.push([t, n]);
        }),
        (r.prototype.delete = function (t) {
          var n = this.__entries__,
            a = e(n, t);
          ~a && n.splice(a, 1);
        }),
        (r.prototype.has = function (t) {
          return !!~e(this.__entries__, t);
        }),
        (r.prototype.clear = function () {
          this.__entries__.splice(0);
        }),
        (r.prototype.forEach = function (t, n) {
          n === void 0 && (n = null);
          for (var a = 0, o = this.__entries__; a < o.length; a++) {
            var s = o[a];
            t.call(n, s[1], s[0]);
          }
        }),
        r
      );
    })();
  })(),
  Er = typeof window < "u" && typeof document < "u" && window.document === document,
  er = (function () {
    return typeof global < "u" && global.Math === Math
      ? global
      : typeof self < "u" && self.Math === Math
        ? self
        : typeof window < "u" && window.Math === Math
          ? window
          : Function("return this")();
  })(),
  dn = (function () {
    return typeof requestAnimationFrame == "function"
      ? requestAnimationFrame.bind(er)
      : function (e) {
          return setTimeout(function () {
            return e(Date.now());
          }, 1e3 / 60);
        };
  })(),
  hn = 2;
function mn(e, r) {
  var t = !1,
    n = !1,
    a = 0;
  function o() {
    (t && ((t = !1), e()), n && c());
  }
  function s() {
    dn(o);
  }
  function c() {
    var l = Date.now();
    if (t) {
      if (l - a < hn) return;
      n = !0;
    } else ((t = !0), (n = !1), setTimeout(s, r));
    a = l;
  }
  return c;
}
var gn = 20,
  yn = ["top", "right", "bottom", "left", "width", "height", "size", "weight"],
  bn = typeof MutationObserver < "u",
  wn = (function () {
    function e() {
      ((this.connected_ = !1),
        (this.mutationEventsAdded_ = !1),
        (this.mutationsObserver_ = null),
        (this.observers_ = []),
        (this.onTransitionEnd_ = this.onTransitionEnd_.bind(this)),
        (this.refresh = mn(this.refresh.bind(this), gn)));
    }
    return (
      (e.prototype.addObserver = function (r) {
        (~this.observers_.indexOf(r) || this.observers_.push(r), this.connected_ || this.connect_());
      }),
      (e.prototype.removeObserver = function (r) {
        var t = this.observers_,
          n = t.indexOf(r);
        (~n && t.splice(n, 1), !t.length && this.connected_ && this.disconnect_());
      }),
      (e.prototype.refresh = function () {
        var r = this.updateObservers_();
        r && this.refresh();
      }),
      (e.prototype.updateObservers_ = function () {
        var r = this.observers_.filter(function (t) {
          return (t.gatherActive(), t.hasActive());
        });
        return (
          r.forEach(function (t) {
            return t.broadcastActive();
          }),
          r.length > 0
        );
      }),
      (e.prototype.connect_ = function () {
        !Er ||
          this.connected_ ||
          (document.addEventListener("transitionend", this.onTransitionEnd_),
          window.addEventListener("resize", this.refresh),
          bn
            ? ((this.mutationsObserver_ = new MutationObserver(this.refresh)),
              this.mutationsObserver_.observe(document, {
                attributes: !0,
                childList: !0,
                characterData: !0,
                subtree: !0,
              }))
            : (document.addEventListener("DOMSubtreeModified", this.refresh), (this.mutationEventsAdded_ = !0)),
          (this.connected_ = !0));
      }),
      (e.prototype.disconnect_ = function () {
        !Er ||
          !this.connected_ ||
          (document.removeEventListener("transitionend", this.onTransitionEnd_),
          window.removeEventListener("resize", this.refresh),
          this.mutationsObserver_ && this.mutationsObserver_.disconnect(),
          this.mutationEventsAdded_ && document.removeEventListener("DOMSubtreeModified", this.refresh),
          (this.mutationsObserver_ = null),
          (this.mutationEventsAdded_ = !1),
          (this.connected_ = !1));
      }),
      (e.prototype.onTransitionEnd_ = function (r) {
        var t = r.propertyName,
          n = t === void 0 ? "" : t,
          a = yn.some(function (o) {
            return !!~n.indexOf(o);
          });
        a && this.refresh();
      }),
      (e.getInstance = function () {
        return (this.instance_ || (this.instance_ = new e()), this.instance_);
      }),
      (e.instance_ = null),
      e
    );
  })(),
  Vr = function (e, r) {
    for (var t = 0, n = Object.keys(r); t < n.length; t++) {
      var a = n[t];
      Object.defineProperty(e, a, { value: r[a], enumerable: !1, writable: !1, configurable: !0 });
    }
    return e;
  },
  St = function (e) {
    var r = e && e.ownerDocument && e.ownerDocument.defaultView;
    return r || er;
  },
  jr = nr(0, 0, 0, 0);
function tr(e) {
  return parseFloat(e) || 0;
}
function zr(e) {
  for (var r = [], t = 1; t < arguments.length; t++) r[t - 1] = arguments[t];
  return r.reduce(function (n, a) {
    var o = e["border-" + a + "-width"];
    return n + tr(o);
  }, 0);
}
function Cn(e) {
  for (var r = ["top", "right", "bottom", "left"], t = {}, n = 0, a = r; n < a.length; n++) {
    var o = a[n],
      s = e["padding-" + o];
    t[o] = tr(s);
  }
  return t;
}
function Mn(e) {
  var r = e.getBBox();
  return nr(0, 0, r.width, r.height);
}
function Sn(e) {
  var r = e.clientWidth,
    t = e.clientHeight;
  if (!r && !t) return jr;
  var n = St(e).getComputedStyle(e),
    a = Cn(n),
    o = a.left + a.right,
    s = a.top + a.bottom,
    c = tr(n.width),
    l = tr(n.height);
  if (
    (n.boxSizing === "border-box" &&
      (Math.round(c + o) !== r && (c -= zr(n, "left", "right") + o),
      Math.round(l + s) !== t && (l -= zr(n, "top", "bottom") + s)),
    !_n(e))
  ) {
    var d = Math.round(c + o) - r,
      E = Math.round(l + s) - t;
    (Math.abs(d) !== 1 && (c -= d), Math.abs(E) !== 1 && (l -= E));
  }
  return nr(a.left, a.top, c, l);
}
var Rn = (function () {
  return typeof SVGGraphicsElement < "u"
    ? function (e) {
        return e instanceof St(e).SVGGraphicsElement;
      }
    : function (e) {
        return e instanceof St(e).SVGElement && typeof e.getBBox == "function";
      };
})();
function _n(e) {
  return e === St(e).document.documentElement;
}
function En(e) {
  return Er ? (Rn(e) ? Mn(e) : Sn(e)) : jr;
}
function Pn(e) {
  var r = e.x,
    t = e.y,
    n = e.width,
    a = e.height,
    o = typeof DOMRectReadOnly < "u" ? DOMRectReadOnly : Object,
    s = Object.create(o.prototype);
  return (Vr(s, { x: r, y: t, width: n, height: a, top: t, right: r + n, bottom: a + t, left: r }), s);
}
function nr(e, r, t, n) {
  return { x: e, y: r, width: t, height: n };
}
var Dn = (function () {
    function e(r) {
      ((this.broadcastWidth = 0), (this.broadcastHeight = 0), (this.contentRect_ = nr(0, 0, 0, 0)), (this.target = r));
    }
    return (
      (e.prototype.isActive = function () {
        var r = En(this.target);
        return ((this.contentRect_ = r), r.width !== this.broadcastWidth || r.height !== this.broadcastHeight);
      }),
      (e.prototype.broadcastRect = function () {
        var r = this.contentRect_;
        return ((this.broadcastWidth = r.width), (this.broadcastHeight = r.height), r);
      }),
      e
    );
  })(),
  kn = (function () {
    function e(r, t) {
      var n = Pn(t);
      Vr(this, { target: r, contentRect: n });
    }
    return e;
  })(),
  zn = (function () {
    function e(r, t, n) {
      if (((this.activeObservations_ = []), (this.observations_ = new Kr()), typeof r != "function"))
        throw new TypeError("The callback provided as parameter 1 is not a function.");
      ((this.callback_ = r), (this.controller_ = t), (this.callbackCtx_ = n));
    }
    return (
      (e.prototype.observe = function (r) {
        if (!arguments.length) throw new TypeError("1 argument required, but only 0 present.");
        if (!(typeof Element > "u" || !(Element instanceof Object))) {
          if (!(r instanceof St(r).Element)) throw new TypeError('parameter 1 is not of type "Element".');
          var t = this.observations_;
          t.has(r) || (t.set(r, new Dn(r)), this.controller_.addObserver(this), this.controller_.refresh());
        }
      }),
      (e.prototype.unobserve = function (r) {
        if (!arguments.length) throw new TypeError("1 argument required, but only 0 present.");
        if (!(typeof Element > "u" || !(Element instanceof Object))) {
          if (!(r instanceof St(r).Element)) throw new TypeError('parameter 1 is not of type "Element".');
          var t = this.observations_;
          t.has(r) && (t.delete(r), t.size || this.controller_.removeObserver(this));
        }
      }),
      (e.prototype.disconnect = function () {
        (this.clearActive(), this.observations_.clear(), this.controller_.removeObserver(this));
      }),
      (e.prototype.gatherActive = function () {
        var r = this;
        (this.clearActive(),
          this.observations_.forEach(function (t) {
            t.isActive() && r.activeObservations_.push(t);
          }));
      }),
      (e.prototype.broadcastActive = function () {
        if (this.hasActive()) {
          var r = this.callbackCtx_,
            t = this.activeObservations_.map(function (n) {
              return new kn(n.target, n.broadcastRect());
            });
          (this.callback_.call(r, t, r), this.clearActive());
        }
      }),
      (e.prototype.clearActive = function () {
        this.activeObservations_.splice(0);
      }),
      (e.prototype.hasActive = function () {
        return this.activeObservations_.length > 0;
      }),
      e
    );
  })(),
  pr = typeof WeakMap < "u" ? new WeakMap() : new Kr(),
  qr = (function () {
    function e(r) {
      if (!(this instanceof e)) throw new TypeError("Cannot call a class as a function.");
      if (!arguments.length) throw new TypeError("1 argument required, but only 0 present.");
      var t = wn.getInstance(),
        n = new zn(r, t, this);
      pr.set(this, n);
    }
    return e;
  })();
["observe", "unobserve", "disconnect"].forEach(function (e) {
  qr.prototype[e] = function () {
    var r;
    return (r = pr.get(this))[e].apply(r, arguments);
  };
});
var Nn = (function () {
    return typeof er.ResizeObserver < "u" ? er.ResizeObserver : qr;
  })(),
  Ye = new Map();
function xn(e) {
  e.forEach(function (r) {
    var t,
      n = r.target;
    (t = Ye.get(n)) === null ||
      t === void 0 ||
      t.forEach(function (a) {
        return a(n);
      });
  });
}
var Ur = new Nn(xn);
function Tn(e, r) {
  (Ye.has(e) || (Ye.set(e, new Set()), Ur.observe(e)), Ye.get(e).add(r));
}
function Wn(e, r) {
  Ye.has(e) && (Ye.get(e).delete(r), Ye.get(e).size || (Ur.unobserve(e), Ye.delete(e)));
}
var Ln = (function (e) {
  Zr(t, e);
  var r = Xr(t);
  function t() {
    return (Yr(this, t), r.apply(this, arguments));
  }
  return (
    en(t, [
      {
        key: "render",
        value: function () {
          return this.props.children;
        },
      },
    ]),
    t
  );
})(i.Component);
function On(e, r) {
  var t = e.children,
    n = e.disabled,
    a = i.useRef(null),
    o = i.useRef(null),
    s = i.useContext(_r),
    c = typeof t == "function",
    l = c ? t(a) : t,
    d = i.useRef({ width: -1, height: -1, offsetWidth: -1, offsetHeight: -1 }),
    E = !c && i.isValidElement(l) && $r(l),
    C = E ? Ar(l) : null,
    P = Hr(C, a),
    h = function () {
      var M;
      return (
        Mr(a.current) ||
        (a.current && tn(a.current) === "object"
          ? Mr((M = a.current) === null || M === void 0 ? void 0 : M.nativeElement)
          : null) ||
        Mr(o.current)
      );
    };
  i.useImperativeHandle(r, function () {
    return h();
  });
  var w = i.useRef(e);
  w.current = e;
  var T = i.useCallback(function (b) {
    var M = w.current,
      D = M.onResize,
      k = M.data,
      B = b.getBoundingClientRect(),
      W = B.width,
      v = B.height,
      A = b.offsetWidth,
      L = b.offsetHeight,
      ie = Math.floor(W),
      U = Math.floor(v);
    if (
      d.current.width !== ie ||
      d.current.height !== U ||
      d.current.offsetWidth !== A ||
      d.current.offsetHeight !== L
    ) {
      var Z = { width: ie, height: U, offsetWidth: A, offsetHeight: L };
      d.current = Z;
      var he = A === Math.round(W) ? W : A,
        F = L === Math.round(v) ? v : L,
        X = I(I({}, Z), {}, { offsetWidth: he, offsetHeight: F });
      (s?.(X, b, k),
        D &&
          Promise.resolve().then(function () {
            D(X, b);
          }));
    }
  }, []);
  return (
    i.useEffect(
      function () {
        var b = h();
        return (
          b && !n && Tn(b, T),
          function () {
            return Wn(b, T);
          }
        );
      },
      [a.current, n],
    ),
    i.createElement(Ln, { ref: o }, E ? i.cloneElement(l, { ref: P }) : l)
  );
}
var In = i.forwardRef(On),
  $n = "rc-observer-key";
function An(e, r) {
  var t = e.children,
    n = typeof t == "function" ? [t] : fn(t);
  return n.map(function (a, o) {
    var s = a?.key || "".concat($n, "-").concat(o);
    return i.createElement(In, Le({}, e, { key: s, ref: o === 0 ? r : void 0 }), a);
  });
}
var It = i.forwardRef(An);
It.Collection = vn;
const Hn = new et("antSlideUpIn", {
    "0%": { transform: "scaleY(0.8)", transformOrigin: "0% 0%", opacity: 0 },
    "100%": { transform: "scaleY(1)", transformOrigin: "0% 0%", opacity: 1 },
  }),
  Bn = new et("antSlideUpOut", {
    "0%": { transform: "scaleY(1)", transformOrigin: "0% 0%", opacity: 1 },
    "100%": { transform: "scaleY(0.8)", transformOrigin: "0% 0%", opacity: 0 },
  }),
  Fn = new et("antSlideDownIn", {
    "0%": { transform: "scaleY(0.8)", transformOrigin: "100% 100%", opacity: 0 },
    "100%": { transform: "scaleY(1)", transformOrigin: "100% 100%", opacity: 1 },
  }),
  Kn = new et("antSlideDownOut", {
    "0%": { transform: "scaleY(1)", transformOrigin: "100% 100%", opacity: 1 },
    "100%": { transform: "scaleY(0.8)", transformOrigin: "100% 100%", opacity: 0 },
  }),
  Vn = new et("antSlideLeftIn", {
    "0%": { transform: "scaleX(0.8)", transformOrigin: "0% 0%", opacity: 0 },
    "100%": { transform: "scaleX(1)", transformOrigin: "0% 0%", opacity: 1 },
  }),
  jn = new et("antSlideLeftOut", {
    "0%": { transform: "scaleX(1)", transformOrigin: "0% 0%", opacity: 1 },
    "100%": { transform: "scaleX(0.8)", transformOrigin: "0% 0%", opacity: 0 },
  }),
  pn = new et("antSlideRightIn", {
    "0%": { transform: "scaleX(0.8)", transformOrigin: "100% 0%", opacity: 0 },
    "100%": { transform: "scaleX(1)", transformOrigin: "100% 0%", opacity: 1 },
  }),
  qn = new et("antSlideRightOut", {
    "0%": { transform: "scaleX(1)", transformOrigin: "100% 0%", opacity: 1 },
    "100%": { transform: "scaleX(0.8)", transformOrigin: "100% 0%", opacity: 0 },
  }),
  Un = {
    "slide-up": { inKeyframes: Hn, outKeyframes: Bn },
    "slide-down": { inKeyframes: Fn, outKeyframes: Kn },
    "slide-left": { inKeyframes: Vn, outKeyframes: jn },
    "slide-right": { inKeyframes: pn, outKeyframes: qn },
  },
  Sa = (e, r) => {
    const { antCls: t } = e,
      n = `${t}-${r}`,
      { inKeyframes: a, outKeyframes: o } = Un[r];
    return [
      un(n, a, o, e.motionDurationMid),
      {
        [`
      ${n}-enter,
      ${n}-appear
    `]: {
          transform: "scale(0)",
          transformOrigin: "0% 0%",
          opacity: 0,
          animationTimingFunction: e.motionEaseOutQuint,
          "&-prepare": { transform: "scale(1)" },
        },
        [`${n}-leave`]: { animationTimingFunction: e.motionEaseInQuint },
      },
    ];
  },
  Gn = function () {
    if (typeof navigator > "u" || typeof window > "u") return !1;
    var e = navigator.userAgent || navigator.vendor || window.opera;
    return (
      /(android|bb\d+|meego).+mobile|avantgo|bada\/|blackberry|blazer|compal|elaine|fennec|hiptop|iemobile|ip(hone|od)|iris|kindle|lge |maemo|midp|mmp|mobile.+firefox|netfront|opera m(ob|in)i|palm( os)?|phone|p(ixi|re)\/|plucker|pocket|psp|series(4|6)0|symbian|treo|up\.(browser|link)|vodafone|wap|windows ce|xda|xiino|android|ipad|playbook|silk/i.test(
        e,
      ) ||
      /1207|6310|6590|3gso|4thp|50[1-6]i|770s|802s|a wa|abac|ac(er|oo|s-)|ai(ko|rn)|al(av|ca|co)|amoi|an(ex|ny|yw)|aptu|ar(ch|go)|as(te|us)|attw|au(di|-m|r |s )|avan|be(ck|ll|nq)|bi(lb|rd)|bl(ac|az)|br(e|v)w|bumb|bw-(n|u)|c55\/|capi|ccwa|cdm-|cell|chtm|cldc|cmd-|co(mp|nd)|craw|da(it|ll|ng)|dbte|dc-s|devi|dica|dmob|do(c|p)o|ds(12|-d)|el(49|ai)|em(l2|ul)|er(ic|k0)|esl8|ez([4-7]0|os|wa|ze)|fetc|fly(-|_)|g1 u|g560|gene|gf-5|g-mo|go(\.w|od)|gr(ad|un)|haie|hcit|hd-(m|p|t)|hei-|hi(pt|ta)|hp( i|ip)|hs-c|ht(c(-| |_|a|g|p|s|t)|tp)|hu(aw|tc)|i-(20|go|ma)|i230|iac( |-|\/)|ibro|idea|ig01|ikom|im1k|inno|ipaq|iris|ja(t|v)a|jbro|jemu|jigs|kddi|keji|kgt( |\/)|klon|kpt |kwc-|kyo(c|k)|le(no|xi)|lg( g|\/(k|l|u)|50|54|-[a-w])|libw|lynx|m1-w|m3ga|m50\/|ma(te|ui|xo)|mc(01|21|ca)|m-cr|me(rc|ri)|mi(o8|oa|ts)|mmef|mo(01|02|bi|de|do|t(-| |o|v)|zz)|mt(50|p1|v )|mwbp|mywa|n10[0-2]|n20[2-3]|n30(0|2)|n50(0|2|5)|n7(0(0|1)|10)|ne((c|m)-|on|tf|wf|wg|wt)|nok(6|i)|nzph|o2im|op(ti|wv)|oran|owg1|p800|pan(a|d|t)|pdxg|pg(13|-([1-8]|c))|phil|pire|pl(ay|uc)|pn-2|po(ck|rt|se)|prox|psio|pt-g|qa-a|qc(07|12|21|32|60|-[2-7]|i-)|qtek|r380|r600|raks|rim9|ro(ve|zo)|s55\/|sa(ge|ma|mm|ms|ny|va)|sc(01|h-|oo|p-)|sdk\/|se(c(-|0|1)|47|mc|nd|ri)|sgh-|shar|sie(-|m)|sk-0|sl(45|id)|sm(al|ar|b3|it|t5)|so(ft|ny)|sp(01|h-|v-|v )|sy(01|mb)|t2(18|50)|t6(00|10|18)|ta(gt|lk)|tcl-|tdg-|tel(i|m)|tim-|t-mo|to(pl|sh)|ts(70|m-|m3|m5)|tx-9|up(\.b|g1|si)|utst|v400|v750|veri|vi(rg|te)|vk(40|5[0-3]|-v)|vm40|voda|vulc|vx(52|53|60|61|70|80|81|83|85|98)|w3c(-| )|webc|whit|wi(g |nc|nw)|wmlb|wonu|x700|yas-|your|zeto|zte-/i.test(
        e?.substr(0, 4),
      )
    );
  };
var Qn = [
    "prefixCls",
    "invalidate",
    "item",
    "renderItem",
    "responsive",
    "responsiveDisabled",
    "registerSize",
    "itemKey",
    "className",
    "style",
    "children",
    "display",
    "order",
    "component",
  ],
  wt = void 0;
function Jn(e, r) {
  var t = e.prefixCls,
    n = e.invalidate,
    a = e.item,
    o = e.renderItem,
    s = e.responsive,
    c = e.responsiveDisabled,
    l = e.registerSize,
    d = e.itemKey,
    E = e.className,
    C = e.style,
    P = e.children,
    h = e.display,
    w = e.order,
    T = e.component,
    b = T === void 0 ? "div" : T,
    M = Mt(e, Qn),
    D = s && !h;
  function k(L) {
    l(d, L);
  }
  i.useEffect(function () {
    return function () {
      k(null);
    };
  }, []);
  var B = o && a !== wt ? o(a, { index: w }) : P,
    W;
  n ||
    (W = {
      opacity: D ? 0 : 1,
      height: D ? 0 : wt,
      overflowY: D ? "hidden" : wt,
      order: s ? w : wt,
      pointerEvents: D ? "none" : wt,
      position: D ? "absolute" : wt,
    });
  var v = {};
  D && (v["aria-hidden"] = !0);
  var A = i.createElement(b, Le({ className: Ke(!n && t, E), style: I(I({}, W), C) }, v, M, { ref: r }), B);
  return (
    s &&
      (A = i.createElement(
        It,
        {
          onResize: function (ie) {
            var U = ie.offsetWidth;
            k(U);
          },
          disabled: c,
        },
        A,
      )),
    A
  );
}
var Lt = i.forwardRef(Jn);
Lt.displayName = "Item";
function Zn(e) {
  if (typeof MessageChannel > "u") rn(e);
  else {
    var r = new MessageChannel();
    ((r.port1.onmessage = function () {
      return e();
    }),
      r.port2.postMessage(void 0));
  }
}
function Xn() {
  var e = i.useRef(null),
    r = function (n) {
      (e.current ||
        ((e.current = []),
        Zn(function () {
          nn.unstable_batchedUpdates(function () {
            (e.current.forEach(function (a) {
              a();
            }),
              (e.current = null));
          });
        })),
        e.current.push(n));
    };
  return r;
}
function Tt(e, r) {
  var t = i.useState(r),
    n = x(t, 2),
    a = n[0],
    o = n[1],
    s = Xe(function (c) {
      e(function () {
        o(c);
      });
    });
  return [a, s];
}
var rr = an.createContext(null),
  Yn = ["component"],
  ea = ["className"],
  ta = ["className"],
  ra = function (r, t) {
    var n = i.useContext(rr);
    if (!n) {
      var a = r.component,
        o = a === void 0 ? "div" : a,
        s = Mt(r, Yn);
      return i.createElement(o, Le({}, s, { ref: t }));
    }
    var c = n.className,
      l = Mt(n, ea),
      d = r.className,
      E = Mt(r, ta);
    return i.createElement(
      rr.Provider,
      { value: null },
      i.createElement(Lt, Le({ ref: t, className: Ke(c, d) }, l, E)),
    );
  },
  Gr = i.forwardRef(ra);
Gr.displayName = "RawItem";
var na = [
    "prefixCls",
    "data",
    "renderItem",
    "renderRawItem",
    "itemKey",
    "itemWidth",
    "ssr",
    "style",
    "className",
    "maxCount",
    "renderRest",
    "renderRawRest",
    "suffix",
    "component",
    "itemComponent",
    "onVisibleChange",
  ],
  Qr = "responsive",
  Jr = "invalidate";
function aa(e) {
  return "+ ".concat(e.length, " ...");
}
function ia(e, r) {
  var t = e.prefixCls,
    n = t === void 0 ? "rc-overflow" : t,
    a = e.data,
    o = a === void 0 ? [] : a,
    s = e.renderItem,
    c = e.renderRawItem,
    l = e.itemKey,
    d = e.itemWidth,
    E = d === void 0 ? 10 : d,
    C = e.ssr,
    P = e.style,
    h = e.className,
    w = e.maxCount,
    T = e.renderRest,
    b = e.renderRawRest,
    M = e.suffix,
    D = e.component,
    k = D === void 0 ? "div" : D,
    B = e.itemComponent,
    W = e.onVisibleChange,
    v = Mt(e, na),
    A = C === "full",
    L = Xn(),
    ie = Tt(L, null),
    U = x(ie, 2),
    Z = U[0],
    he = U[1],
    F = Z || 0,
    X = Tt(L, new Map()),
    ye = x(X, 2),
    H = ye[0],
    j = ye[1],
    R = Tt(L, 0),
    oe = x(R, 2),
    Y = oe[0],
    G = oe[1],
    _ = Tt(L, 0),
    Re = x(_, 2),
    De = Re[0],
    ke = Re[1],
    se = Tt(L, 0),
    Ve = x(se, 2),
    ee = Ve[0],
    te = Ve[1],
    Oe = i.useState(null),
    ze = x(Oe, 2),
    be = ze[0],
    me = ze[1],
    ue = i.useState(null),
    p = x(ue, 2),
    le = p[0],
    Ne = p[1],
    re = i.useMemo(
      function () {
        return le === null && A ? Number.MAX_SAFE_INTEGER : le || 0;
      },
      [le, Z],
    ),
    ne = i.useState(!1),
    xe = x(ne, 2),
    ce = xe[0],
    Ie = xe[1],
    tt = "".concat(n, "-item"),
    z = Math.max(Y, De),
    $e = w === Qr,
    N = o.length && $e,
    rt = w === Jr,
    _e = N || (typeof w == "number" && o.length > w),
    Q = i.useMemo(
      function () {
        var g = o;
        return (
          N
            ? Z === null && A
              ? (g = o)
              : (g = o.slice(0, Math.min(o.length, F / E)))
            : typeof w == "number" && (g = o.slice(0, w)),
          g
        );
      },
      [o, E, Z, w, N],
    ),
    nt = i.useMemo(
      function () {
        return N ? o.slice(re + 1) : o.slice(Q.length);
      },
      [o, Q, N, re],
    ),
    Ae = i.useCallback(
      function (g, y) {
        var m;
        return typeof l == "function" ? l(g) : (m = l && g?.[l]) !== null && m !== void 0 ? m : y;
      },
      [l],
    ),
    we = i.useCallback(
      s ||
        function (g) {
          return g;
        },
      [s],
    );
  function He(g, y, m) {
    (le === g && (y === void 0 || y === be)) || (Ne(g), m || (Ie(g < o.length - 1), W?.(g)), y !== void 0 && me(y));
  }
  function fe(g, y) {
    he(y.clientWidth);
  }
  function ve(g, y) {
    j(function (m) {
      var S = new Map(m);
      return (y === null ? S.delete(g) : S.set(g, y), S);
    });
  }
  function je(g, y) {
    (ke(y), G(De));
  }
  function ae(g, y) {
    te(y);
  }
  function Ce(g) {
    return H.get(Ae(Q[g], g));
  }
  Pe(
    function () {
      if (F && typeof z == "number" && Q) {
        var g = ee,
          y = Q.length,
          m = y - 1;
        if (!y) {
          He(0, null);
          return;
        }
        for (var S = 0; S < y; S += 1) {
          var q = Ce(S);
          if ((A && (q = q || 0), q === void 0)) {
            He(S - 1, void 0, !0);
            break;
          }
          if (((g += q), (m === 0 && g <= F) || (S === m - 1 && g + Ce(m) <= F))) {
            He(m, null);
            break;
          } else if (g + z > F) {
            He(S - 1, g - q - ee + De);
            break;
          }
        }
        M && Ce(0) + ee > F && me(null);
      }
    },
    [F, H, De, ee, Ae, Q],
  );
  var ht = ce && !!nt.length,
    mt = {};
  be !== null && N && (mt = { position: "absolute", left: be, top: 0 });
  var Te = { prefixCls: tt, responsive: N, component: B, invalidate: rt },
    Rt = c
      ? function (g, y) {
          var m = Ae(g, y);
          return i.createElement(
            rr.Provider,
            { key: m, value: I(I({}, Te), {}, { order: y, item: g, itemKey: m, registerSize: ve, display: y <= re }) },
            c(g, y),
          );
        }
      : function (g, y) {
          var m = Ae(g, y);
          return i.createElement(
            Lt,
            Le({}, Te, { order: y, key: m, item: g, renderItem: we, itemKey: m, registerSize: ve, display: y <= re }),
          );
        },
    at = { order: ht ? re : Number.MAX_SAFE_INTEGER, className: "".concat(tt, "-rest"), registerSize: je, display: ht },
    ge = T || aa,
    J = b
      ? i.createElement(rr.Provider, { value: I(I({}, Te), at) }, b(nt))
      : i.createElement(Lt, Le({}, Te, at), typeof ge == "function" ? ge(nt) : ge),
    K = i.createElement(
      k,
      Le({ className: Ke(!rt && n, h), style: P, ref: r }, v),
      Q.map(Rt),
      _e ? J : null,
      M &&
        i.createElement(
          Lt,
          Le({}, Te, {
            responsive: $e,
            responsiveDisabled: !N,
            order: re,
            className: "".concat(tt, "-suffix"),
            registerSize: ae,
            display: !0,
            style: mt,
          }),
          M,
        ),
    );
  return $e ? i.createElement(It, { onResize: fe, disabled: !N }, K) : K;
}
var ar = i.forwardRef(ia);
ar.displayName = "Overflow";
ar.Item = Gr;
ar.RESPONSIVE = Qr;
ar.INVALIDATE = Jr;
function oa(e) {
  var r = e.prefixCls,
    t = e.align,
    n = e.arrow,
    a = e.arrowPos,
    o = n || {},
    s = o.className,
    c = o.content,
    l = a.x,
    d = l === void 0 ? 0 : l,
    E = a.y,
    C = E === void 0 ? 0 : E,
    P = i.useRef();
  if (!t || !t.points) return null;
  var h = { position: "absolute" };
  if (t.autoArrow !== !1) {
    var w = t.points[0],
      T = t.points[1],
      b = w[0],
      M = w[1],
      D = T[0],
      k = T[1];
    (b === D || !["t", "b"].includes(b) ? (h.top = C) : b === "t" ? (h.top = 0) : (h.bottom = 0),
      M === k || !["l", "r"].includes(M) ? (h.left = d) : M === "l" ? (h.left = 0) : (h.right = 0));
  }
  return i.createElement("div", { ref: P, className: Ke("".concat(r, "-arrow"), s), style: h }, c);
}
function sa(e) {
  var r = e.prefixCls,
    t = e.open,
    n = e.zIndex,
    a = e.mask,
    o = e.motion;
  return a
    ? i.createElement(Br, Le({}, o, { motionAppear: !0, visible: t, removeOnLeave: !0 }), function (s) {
        var c = s.className;
        return i.createElement("div", { style: { zIndex: n }, className: Ke("".concat(r, "-mask"), c) });
      })
    : null;
}
var ua = i.memo(
    function (e) {
      var r = e.children;
      return r;
    },
    function (e, r) {
      return r.cache;
    },
  ),
  la = i.forwardRef(function (e, r) {
    var t = e.popup,
      n = e.className,
      a = e.prefixCls,
      o = e.style,
      s = e.target,
      c = e.onVisibleChanged,
      l = e.open,
      d = e.keepDom,
      E = e.fresh,
      C = e.onClick,
      P = e.mask,
      h = e.arrow,
      w = e.arrowPos,
      T = e.align,
      b = e.motion,
      M = e.maskMotion,
      D = e.forceRender,
      k = e.getPopupContainer,
      B = e.autoDestroy,
      W = e.portal,
      v = e.zIndex,
      A = e.onMouseEnter,
      L = e.onMouseLeave,
      ie = e.onPointerEnter,
      U = e.onPointerDownCapture,
      Z = e.ready,
      he = e.offsetX,
      F = e.offsetY,
      X = e.offsetR,
      ye = e.offsetB,
      H = e.onAlign,
      j = e.onPrepare,
      R = e.stretch,
      oe = e.targetWidth,
      Y = e.targetHeight,
      G = typeof t == "function" ? t() : t,
      _ = l || d,
      Re = k?.length > 0,
      De = i.useState(!k || !Re),
      ke = x(De, 2),
      se = ke[0],
      Ve = ke[1];
    if (
      (Pe(
        function () {
          !se && Re && s && Ve(!0);
        },
        [se, Re, s],
      ),
      !se)
    )
      return null;
    var ee = "auto",
      te = { left: "-1000vw", top: "-1000vh", right: ee, bottom: ee };
    if (Z || !l) {
      var Oe,
        ze = T.points,
        be = T.dynamicInset || ((Oe = T._experimental) === null || Oe === void 0 ? void 0 : Oe.dynamicInset),
        me = be && ze[0][1] === "r",
        ue = be && ze[0][0] === "b";
      (me ? ((te.right = X), (te.left = ee)) : ((te.left = he), (te.right = ee)),
        ue ? ((te.bottom = ye), (te.top = ee)) : ((te.top = F), (te.bottom = ee)));
    }
    var p = {};
    return (
      R &&
        (R.includes("height") && Y ? (p.height = Y) : R.includes("minHeight") && Y && (p.minHeight = Y),
        R.includes("width") && oe ? (p.width = oe) : R.includes("minWidth") && oe && (p.minWidth = oe)),
      l || (p.pointerEvents = "none"),
      i.createElement(
        W,
        {
          open: D || _,
          getContainer:
            k &&
            function () {
              return k(s);
            },
          autoDestroy: B,
        },
        i.createElement(sa, { prefixCls: a, open: l, zIndex: v, mask: P, motion: M }),
        i.createElement(It, { onResize: H, disabled: !l }, function (le) {
          return i.createElement(
            Br,
            Le(
              {
                motionAppear: !0,
                motionEnter: !0,
                motionLeave: !0,
                removeOnLeave: !1,
                forceRender: D,
                leavedClassName: "".concat(a, "-hidden"),
              },
              b,
              {
                onAppearPrepare: j,
                onEnterPrepare: j,
                visible: l,
                onVisibleChanged: function (re) {
                  var ne;
                  (b == null || (ne = b.onVisibleChanged) === null || ne === void 0 || ne.call(b, re), c(re));
                },
              },
            ),
            function (Ne, re) {
              var ne = Ne.className,
                xe = Ne.style,
                ce = Ke(a, ne, n);
              return i.createElement(
                "div",
                {
                  ref: on(le, r, re),
                  className: ce,
                  style: I(
                    I(
                      I(I({ "--arrow-x": "".concat(w.x || 0, "px"), "--arrow-y": "".concat(w.y || 0, "px") }, te), p),
                      xe,
                    ),
                    {},
                    { boxSizing: "border-box", zIndex: v },
                    o,
                  ),
                  onMouseEnter: A,
                  onMouseLeave: L,
                  onPointerEnter: ie,
                  onClick: C,
                  onPointerDownCapture: U,
                },
                h && i.createElement(oa, { prefixCls: a, arrow: h, arrowPos: w, align: T }),
                i.createElement(ua, { cache: !l && !E }, G),
              );
            },
          );
        }),
      )
    );
  }),
  ca = i.forwardRef(function (e, r) {
    var t = e.children,
      n = e.getTriggerDOMNode,
      a = $r(t),
      o = i.useCallback(
        function (c) {
          sn(r, n ? n(c) : c);
        },
        [n],
      ),
      s = Hr(o, Ar(t));
    return a ? i.cloneElement(t, { ref: s }) : t;
  }),
  Nr = i.createContext(null);
function xr(e) {
  return e ? (Array.isArray(e) ? e : [e]) : [];
}
function fa(e, r, t, n) {
  return i.useMemo(
    function () {
      var a = xr(t ?? r),
        o = xr(n ?? r),
        s = new Set(a),
        c = new Set(o);
      return (
        e &&
          (s.has("hover") && (s.delete("hover"), s.add("click")),
          c.has("hover") && (c.delete("hover"), c.add("click"))),
        [s, c]
      );
    },
    [e, r, t, n],
  );
}
function va() {
  var e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : [],
    r = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : [],
    t = arguments.length > 2 ? arguments[2] : void 0;
  return t ? e[0] === r[0] : e[0] === r[0] && e[1] === r[1];
}
function da(e, r, t, n) {
  for (var a = t.points, o = Object.keys(e), s = 0; s < o.length; s += 1) {
    var c,
      l = o[s];
    if (va((c = e[l]) === null || c === void 0 ? void 0 : c.points, a, n)) return "".concat(r, "-placement-").concat(l);
  }
  return "";
}
function Tr(e, r, t, n) {
  return r || (t ? { motionName: "".concat(e, "-").concat(t) } : n ? { motionName: n } : null);
}
function $t(e) {
  return e.ownerDocument.defaultView;
}
function Pr(e) {
  for (var r = [], t = e?.parentElement, n = ["hidden", "scroll", "clip", "auto"]; t;) {
    var a = $t(t).getComputedStyle(t),
      o = a.overflowX,
      s = a.overflowY,
      c = a.overflow;
    ([o, s, c].some(function (l) {
      return n.includes(l);
    }) && r.push(t),
      (t = t.parentElement));
  }
  return r;
}
function Ot(e) {
  var r = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 1;
  return Number.isNaN(e) ? r : e;
}
function Wt(e) {
  return Ot(parseFloat(e), 0);
}
function Wr(e, r) {
  var t = I({}, e);
  return (
    (r || []).forEach(function (n) {
      if (!(n instanceof HTMLBodyElement || n instanceof HTMLHtmlElement)) {
        var a = $t(n).getComputedStyle(n),
          o = a.overflow,
          s = a.overflowClipMargin,
          c = a.borderTopWidth,
          l = a.borderBottomWidth,
          d = a.borderLeftWidth,
          E = a.borderRightWidth,
          C = n.getBoundingClientRect(),
          P = n.offsetHeight,
          h = n.clientHeight,
          w = n.offsetWidth,
          T = n.clientWidth,
          b = Wt(c),
          M = Wt(l),
          D = Wt(d),
          k = Wt(E),
          B = Ot(Math.round((C.width / w) * 1e3) / 1e3),
          W = Ot(Math.round((C.height / P) * 1e3) / 1e3),
          v = (w - T - D - k) * B,
          A = (P - h - b - M) * W,
          L = b * W,
          ie = M * W,
          U = D * B,
          Z = k * B,
          he = 0,
          F = 0;
        if (o === "clip") {
          var X = Wt(s);
          ((he = X * B), (F = X * W));
        }
        var ye = C.x + U - he,
          H = C.y + L - F,
          j = ye + C.width + 2 * he - U - Z - v,
          R = H + C.height + 2 * F - L - ie - A;
        ((t.left = Math.max(t.left, ye)),
          (t.top = Math.max(t.top, H)),
          (t.right = Math.min(t.right, j)),
          (t.bottom = Math.min(t.bottom, R)));
      }
    }),
    t
  );
}
function Lr(e) {
  var r = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 0,
    t = "".concat(r),
    n = t.match(/^(.*)\%$/);
  return n ? e * (parseFloat(n[1]) / 100) : parseFloat(t);
}
function Or(e, r) {
  var t = r || [],
    n = x(t, 2),
    a = n[0],
    o = n[1];
  return [Lr(e.width, a), Lr(e.height, o)];
}
function Ir() {
  var e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : "";
  return [e[0], e[1]];
}
function Ct(e, r) {
  var t = r[0],
    n = r[1],
    a,
    o;
  return (
    t === "t" ? (o = e.y) : t === "b" ? (o = e.y + e.height) : (o = e.y + e.height / 2),
    n === "l" ? (a = e.x) : n === "r" ? (a = e.x + e.width) : (a = e.x + e.width / 2),
    { x: a, y: o }
  );
}
function Ze(e, r) {
  var t = { t: "b", b: "t", l: "r", r: "l" };
  return e
    .map(function (n, a) {
      return a === r ? t[n] || "c" : n;
    })
    .join("");
}
function ha(e, r, t, n, a, o, s) {
  var c = i.useState({
      ready: !1,
      offsetX: 0,
      offsetY: 0,
      offsetR: 0,
      offsetB: 0,
      arrowX: 0,
      arrowY: 0,
      scaleX: 1,
      scaleY: 1,
      align: a[n] || {},
    }),
    l = x(c, 2),
    d = l[0],
    E = l[1],
    C = i.useRef(0),
    P = i.useMemo(
      function () {
        return r ? Pr(r) : [];
      },
      [r],
    ),
    h = i.useRef({}),
    w = function () {
      h.current = {};
    };
  e || w();
  var T = Xe(function () {
      if (r && t && e) {
        let Se = function (Nt, Fe) {
            var Je = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : $e,
              xt = _.x + Nt,
              Zt = _.y + Fe,
              yr = xt + ue,
              br = Zt + me,
              wr = Math.max(xt, Je.left),
              u = Math.max(Zt, Je.top),
              f = Math.min(yr, Je.right),
              O = Math.min(br, Je.bottom);
            return Math.max(0, (f - wr) * (O - u));
          },
          bt = function () {
            ((pe = _.y + S), (qe = pe + me), (ut = _.x + m), (Be = ut + ue));
          };
        var D,
          k,
          B,
          W,
          v = r,
          A = v.ownerDocument,
          L = $t(v),
          ie = L.getComputedStyle(v),
          U = ie.position,
          Z = v.style.left,
          he = v.style.top,
          F = v.style.right,
          X = v.style.bottom,
          ye = v.style.overflow,
          H = I(I({}, a[n]), o),
          j = A.createElement("div");
        ((D = v.parentElement) === null || D === void 0 || D.appendChild(j),
          (j.style.left = "".concat(v.offsetLeft, "px")),
          (j.style.top = "".concat(v.offsetTop, "px")),
          (j.style.position = U),
          (j.style.height = "".concat(v.offsetHeight, "px")),
          (j.style.width = "".concat(v.offsetWidth, "px")),
          (v.style.left = "0"),
          (v.style.top = "0"),
          (v.style.right = "auto"),
          (v.style.bottom = "auto"),
          (v.style.overflow = "hidden"));
        var R;
        if (Array.isArray(t)) R = { x: t[0], y: t[1], width: 0, height: 0 };
        else {
          var oe,
            Y,
            G = t.getBoundingClientRect();
          ((G.x = (oe = G.x) !== null && oe !== void 0 ? oe : G.left),
            (G.y = (Y = G.y) !== null && Y !== void 0 ? Y : G.top),
            (R = { x: G.x, y: G.y, width: G.width, height: G.height }));
        }
        var _ = v.getBoundingClientRect(),
          Re = L.getComputedStyle(v),
          De = Re.height,
          ke = Re.width;
        ((_.x = (k = _.x) !== null && k !== void 0 ? k : _.left),
          (_.y = (B = _.y) !== null && B !== void 0 ? B : _.top));
        var se = A.documentElement,
          Ve = se.clientWidth,
          ee = se.clientHeight,
          te = se.scrollWidth,
          Oe = se.scrollHeight,
          ze = se.scrollTop,
          be = se.scrollLeft,
          me = _.height,
          ue = _.width,
          p = R.height,
          le = R.width,
          Ne = { left: 0, top: 0, right: Ve, bottom: ee },
          re = { left: -be, top: -ze, right: te - be, bottom: Oe - ze },
          ne = H.htmlRegion,
          xe = "visible",
          ce = "visibleFirst";
        ne !== "scroll" && ne !== ce && (ne = xe);
        var Ie = ne === ce,
          tt = Wr(re, P),
          z = Wr(Ne, P),
          $e = ne === xe ? z : tt,
          N = Ie ? z : $e;
        ((v.style.left = "auto"), (v.style.top = "auto"), (v.style.right = "0"), (v.style.bottom = "0"));
        var rt = v.getBoundingClientRect();
        ((v.style.left = Z),
          (v.style.top = he),
          (v.style.right = F),
          (v.style.bottom = X),
          (v.style.overflow = ye),
          (W = v.parentElement) === null || W === void 0 || W.removeChild(j));
        var _e = Ot(Math.round((ue / parseFloat(ke)) * 1e3) / 1e3),
          Q = Ot(Math.round((me / parseFloat(De)) * 1e3) / 1e3);
        if (_e === 0 || Q === 0 || (Sr(t) && !ln(t))) return;
        var nt = H.offset,
          Ae = H.targetOffset,
          we = Or(_, nt),
          He = x(we, 2),
          fe = He[0],
          ve = He[1],
          je = Or(R, Ae),
          ae = x(je, 2),
          Ce = ae[0],
          ht = ae[1];
        ((R.x -= Ce), (R.y -= ht));
        var mt = H.points || [],
          Te = x(mt, 2),
          Rt = Te[0],
          at = Te[1],
          ge = Ir(at),
          J = Ir(Rt),
          K = Ct(R, ge),
          g = Ct(_, J),
          y = I({}, H),
          m = K.x - g.x + fe,
          S = K.y - g.y + ve,
          q = Se(m, S),
          it = Se(m, S, z),
          Me = Ct(R, ["t", "l"]),
          At = Ct(_, ["t", "l"]),
          _t = Ct(R, ["b", "r"]),
          ot = Ct(_, ["b", "r"]),
          st = H.overflow || {},
          ir = st.adjustX,
          Ht = st.adjustY,
          gt = st.shiftX,
          Et = st.shiftY,
          Bt = function (Fe) {
            return typeof Fe == "boolean" ? Fe : Fe >= 0;
          },
          pe,
          qe,
          ut,
          Be;
        bt();
        var Ft = Bt(Ht),
          de = J[0] === ge[0];
        if (Ft && J[0] === "t" && (qe > N.bottom || h.current.bt)) {
          var lt = S;
          de ? (lt -= me - p) : (lt = Me.y - ot.y - ve);
          var Kt = Se(m, lt),
            or = Se(m, lt, z);
          Kt > q || (Kt === q && (!Ie || or >= it))
            ? ((h.current.bt = !0), (S = lt), (ve = -ve), (y.points = [Ze(J, 0), Ze(ge, 0)]))
            : (h.current.bt = !1);
        }
        if (Ft && J[0] === "b" && (pe < N.top || h.current.tb)) {
          var ct = S;
          de ? (ct += me - p) : (ct = _t.y - At.y - ve);
          var Vt = Se(m, ct),
            sr = Se(m, ct, z);
          Vt > q || (Vt === q && (!Ie || sr >= it))
            ? ((h.current.tb = !0), (S = ct), (ve = -ve), (y.points = [Ze(J, 0), Ze(ge, 0)]))
            : (h.current.tb = !1);
        }
        var jt = Bt(ir),
          pt = J[1] === ge[1];
        if (jt && J[1] === "l" && (Be > N.right || h.current.rl)) {
          var ft = m;
          pt ? (ft -= ue - le) : (ft = Me.x - ot.x - fe);
          var vt = Se(ft, S),
            Pt = Se(ft, S, z);
          vt > q || (vt === q && (!Ie || Pt >= it))
            ? ((h.current.rl = !0), (m = ft), (fe = -fe), (y.points = [Ze(J, 1), Ze(ge, 1)]))
            : (h.current.rl = !1);
        }
        if (jt && J[1] === "r" && (ut < N.left || h.current.lr)) {
          var dt = m;
          pt ? (dt += ue - le) : (dt = _t.x - At.x - fe);
          var Dt = Se(dt, S),
            yt = Se(dt, S, z);
          Dt > q || (Dt === q && (!Ie || yt >= it))
            ? ((h.current.lr = !0), (m = dt), (fe = -fe), (y.points = [Ze(J, 1), Ze(ge, 1)]))
            : (h.current.lr = !1);
        }
        bt();
        var Ee = gt === !0 ? 0 : gt;
        typeof Ee == "number" &&
          (ut < z.left && ((m -= ut - z.left - fe), R.x + le < z.left + Ee && (m += R.x - z.left + le - Ee)),
          Be > z.right && ((m -= Be - z.right - fe), R.x > z.right - Ee && (m += R.x - z.right + Ee)));
        var Ue = Et === !0 ? 0 : Et;
        typeof Ue == "number" &&
          (pe < z.top && ((S -= pe - z.top - ve), R.y + p < z.top + Ue && (S += R.y - z.top + p - Ue)),
          qe > z.bottom && ((S -= qe - z.bottom - ve), R.y > z.bottom - Ue && (S += R.y - z.bottom + Ue)));
        var Ge = _.x + m,
          Qe = Ge + ue,
          kt = _.y + S,
          ur = kt + me,
          qt = R.x,
          Ut = qt + le,
          Gt = R.y,
          lr = Gt + p,
          cr = Math.max(Ge, qt),
          Qt = Math.min(Qe, Ut),
          fr = (cr + Qt) / 2,
          vr = fr - Ge,
          Jt = Math.max(kt, Gt),
          dr = Math.min(ur, lr),
          hr = (Jt + dr) / 2,
          mr = hr - kt;
        s?.(r, y);
        var We = rt.right - _.x - (m + _.width),
          zt = rt.bottom - _.y - (S + _.height);
        (_e === 1 && ((m = Math.round(m)), (We = Math.round(We))),
          Q === 1 && ((S = Math.round(S)), (zt = Math.round(zt))));
        var gr = {
          ready: !0,
          offsetX: m / _e,
          offsetY: S / Q,
          offsetR: We / _e,
          offsetB: zt / Q,
          arrowX: vr / _e,
          arrowY: mr / Q,
          scaleX: _e,
          scaleY: Q,
          align: y,
        };
        E(gr);
      }
    }),
    b = function () {
      C.current += 1;
      var k = C.current;
      Promise.resolve().then(function () {
        C.current === k && T();
      });
    },
    M = function () {
      E(function (k) {
        return I(I({}, k), {}, { ready: !1 });
      });
    };
  return (
    Pe(M, [n]),
    Pe(
      function () {
        e || M();
      },
      [e],
    ),
    [d.ready, d.offsetX, d.offsetY, d.offsetR, d.offsetB, d.arrowX, d.arrowY, d.scaleX, d.scaleY, d.align, b]
  );
}
function ma(e, r, t, n, a) {
  Pe(
    function () {
      if (e && r && t) {
        let C = function () {
          (n(), a());
        };
        var o = r,
          s = t,
          c = Pr(o),
          l = Pr(s),
          d = $t(s),
          E = new Set([d].concat(kr(c), kr(l)));
        return (
          E.forEach(function (P) {
            P.addEventListener("scroll", C, { passive: !0 });
          }),
          d.addEventListener("resize", C, { passive: !0 }),
          n(),
          function () {
            E.forEach(function (P) {
              (P.removeEventListener("scroll", C), d.removeEventListener("resize", C));
            });
          }
        );
      }
    },
    [e, r, t],
  );
}
function ga(e, r, t, n, a, o, s, c) {
  var l = i.useRef(e);
  l.current = e;
  var d = i.useRef(!1);
  i.useEffect(
    function () {
      if (r && n && (!a || o)) {
        var C = function () {
            d.current = !1;
          },
          P = function (b) {
            var M;
            l.current &&
              !s(
                ((M = b.composedPath) === null || M === void 0 || (M = M.call(b)) === null || M === void 0
                  ? void 0
                  : M[0]) || b.target,
              ) &&
              !d.current &&
              c(!1);
          },
          h = $t(n);
        (h.addEventListener("pointerdown", C, !0),
          h.addEventListener("mousedown", P, !0),
          h.addEventListener("contextmenu", P, !0));
        var w = Rr(t);
        return (
          w && (w.addEventListener("mousedown", P, !0), w.addEventListener("contextmenu", P, !0)),
          function () {
            (h.removeEventListener("pointerdown", C, !0),
              h.removeEventListener("mousedown", P, !0),
              h.removeEventListener("contextmenu", P, !0),
              w && (w.removeEventListener("mousedown", P, !0), w.removeEventListener("contextmenu", P, !0)));
          }
        );
      }
    },
    [r, t, n, a, o],
  );
  function E() {
    d.current = !0;
  }
  return E;
}
var ya = [
  "prefixCls",
  "children",
  "action",
  "showAction",
  "hideAction",
  "popupVisible",
  "defaultPopupVisible",
  "onPopupVisibleChange",
  "afterPopupVisibleChange",
  "mouseEnterDelay",
  "mouseLeaveDelay",
  "focusDelay",
  "blurDelay",
  "mask",
  "maskClosable",
  "getPopupContainer",
  "forceRender",
  "autoDestroy",
  "destroyPopupOnHide",
  "popup",
  "popupClassName",
  "popupStyle",
  "popupPlacement",
  "builtinPlacements",
  "popupAlign",
  "zIndex",
  "stretch",
  "getPopupClassNameFromAlign",
  "fresh",
  "alignPoint",
  "onPopupClick",
  "onPopupAlign",
  "arrow",
  "popupMotion",
  "maskMotion",
  "popupTransitionName",
  "popupAnimation",
  "maskTransitionName",
  "maskAnimation",
  "className",
  "getTriggerDOMNode",
];
function ba() {
  var e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : Fr,
    r = i.forwardRef(function (t, n) {
      var a = t.prefixCls,
        o = a === void 0 ? "rc-trigger-popup" : a,
        s = t.children,
        c = t.action,
        l = c === void 0 ? "hover" : c,
        d = t.showAction,
        E = t.hideAction,
        C = t.popupVisible,
        P = t.defaultPopupVisible,
        h = t.onPopupVisibleChange,
        w = t.afterPopupVisibleChange,
        T = t.mouseEnterDelay,
        b = t.mouseLeaveDelay,
        M = b === void 0 ? 0.1 : b,
        D = t.focusDelay,
        k = t.blurDelay,
        B = t.mask,
        W = t.maskClosable,
        v = W === void 0 ? !0 : W,
        A = t.getPopupContainer,
        L = t.forceRender,
        ie = t.autoDestroy,
        U = t.destroyPopupOnHide,
        Z = t.popup,
        he = t.popupClassName,
        F = t.popupStyle,
        X = t.popupPlacement,
        ye = t.builtinPlacements,
        H = ye === void 0 ? {} : ye,
        j = t.popupAlign,
        R = t.zIndex,
        oe = t.stretch,
        Y = t.getPopupClassNameFromAlign,
        G = t.fresh,
        _ = t.alignPoint,
        Re = t.onPopupClick,
        De = t.onPopupAlign,
        ke = t.arrow,
        se = t.popupMotion,
        Ve = t.maskMotion,
        ee = t.popupTransitionName,
        te = t.popupAnimation,
        Oe = t.maskTransitionName,
        ze = t.maskAnimation,
        be = t.className,
        me = t.getTriggerDOMNode,
        ue = Mt(t, ya),
        p = ie || U || !1,
        le = i.useState(!1),
        Ne = x(le, 2),
        re = Ne[0],
        ne = Ne[1];
      Pe(function () {
        ne(Gn());
      }, []);
      var xe = i.useRef({}),
        ce = i.useContext(Nr),
        Ie = i.useMemo(
          function () {
            return {
              registerSubPopup: function (f, O) {
                ((xe.current[f] = O), ce?.registerSubPopup(f, O));
              },
            };
          },
          [ce],
        ),
        tt = cn(),
        z = i.useState(null),
        $e = x(z, 2),
        N = $e[0],
        rt = $e[1],
        _e = i.useRef(null),
        Q = Xe(function (u) {
          ((_e.current = u), Sr(u) && N !== u && rt(u), ce?.registerSubPopup(tt, u));
        }),
        nt = i.useState(null),
        Ae = x(nt, 2),
        we = Ae[0],
        He = Ae[1],
        fe = i.useRef(null),
        ve = Xe(function (u) {
          Sr(u) && we !== u && (He(u), (fe.current = u));
        }),
        je = i.Children.only(s),
        ae = je?.props || {},
        Ce = {},
        ht = Xe(function (u) {
          var f,
            O,
            V = we;
          return (
            V?.contains(u) ||
            ((f = Rr(V)) === null || f === void 0 ? void 0 : f.host) === u ||
            u === V ||
            N?.contains(u) ||
            ((O = Rr(N)) === null || O === void 0 ? void 0 : O.host) === u ||
            u === N ||
            Object.values(xe.current).some(function ($) {
              return $?.contains(u) || u === $;
            })
          );
        }),
        mt = Tr(o, se, te, ee),
        Te = Tr(o, Ve, ze, Oe),
        Rt = i.useState(P || !1),
        at = x(Rt, 2),
        ge = at[0],
        J = at[1],
        K = C ?? ge,
        g = Xe(function (u) {
          C === void 0 && J(u);
        });
      Pe(
        function () {
          J(C || !1);
        },
        [C],
      );
      var y = i.useRef(K);
      y.current = K;
      var m = i.useRef([]);
      m.current = [];
      var S = Xe(function (u) {
          var f;
          (g(u),
            ((f = m.current[m.current.length - 1]) !== null && f !== void 0 ? f : K) !== u &&
              (m.current.push(u), h?.(u)));
        }),
        q = i.useRef(),
        it = function () {
          clearTimeout(q.current);
        },
        Me = function (f) {
          var O = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 0;
          (it(),
            O === 0
              ? S(f)
              : (q.current = setTimeout(function () {
                  S(f);
                }, O * 1e3)));
        };
      i.useEffect(function () {
        return it;
      }, []);
      var At = i.useState(!1),
        _t = x(At, 2),
        ot = _t[0],
        st = _t[1];
      Pe(
        function (u) {
          (!u || K) && st(!0);
        },
        [K],
      );
      var ir = i.useState(null),
        Ht = x(ir, 2),
        gt = Ht[0],
        Et = Ht[1],
        Bt = i.useState(null),
        pe = x(Bt, 2),
        qe = pe[0],
        ut = pe[1],
        Be = function (f) {
          ut([f.clientX, f.clientY]);
        },
        Ft = ha(K, N, _ && qe !== null ? qe : we, X, H, j, De),
        de = x(Ft, 11),
        lt = de[0],
        Kt = de[1],
        or = de[2],
        ct = de[3],
        Vt = de[4],
        sr = de[5],
        jt = de[6],
        pt = de[7],
        ft = de[8],
        vt = de[9],
        Pt = de[10],
        dt = fa(re, l, d, E),
        Dt = x(dt, 2),
        yt = Dt[0],
        Ee = Dt[1],
        Ue = yt.has("click"),
        Ge = Ee.has("click") || Ee.has("contextMenu"),
        Qe = Xe(function () {
          ot || Pt();
        }),
        kt = function () {
          y.current && _ && Ge && Me(!1);
        };
      (ma(K, we, N, Qe, kt),
        Pe(
          function () {
            Qe();
          },
          [qe, X],
        ),
        Pe(
          function () {
            K && !(H != null && H[X]) && Qe();
          },
          [JSON.stringify(j)],
        ));
      var ur = i.useMemo(
        function () {
          var u = da(H, o, vt, _);
          return Ke(u, Y?.(vt));
        },
        [vt, Y, H, o, _],
      );
      i.useImperativeHandle(n, function () {
        return { nativeElement: fe.current, popupElement: _e.current, forceAlign: Qe };
      });
      var qt = i.useState(0),
        Ut = x(qt, 2),
        Gt = Ut[0],
        lr = Ut[1],
        cr = i.useState(0),
        Qt = x(cr, 2),
        fr = Qt[0],
        vr = Qt[1],
        Jt = function () {
          if (oe && we) {
            var f = we.getBoundingClientRect();
            (lr(f.width), vr(f.height));
          }
        },
        dr = function () {
          (Jt(), Qe());
        },
        hr = function (f) {
          (st(!1), Pt(), w?.(f));
        },
        mr = function () {
          return new Promise(function (f) {
            (Jt(),
              Et(function () {
                return f;
              }));
          });
        };
      Pe(
        function () {
          gt && (Pt(), gt(), Et(null));
        },
        [gt],
      );
      function We(u, f, O, V) {
        Ce[u] = function ($) {
          var Xt;
          (V?.($), Me(f, O));
          for (var Cr = arguments.length, Dr = new Array(Cr > 1 ? Cr - 1 : 0), Yt = 1; Yt < Cr; Yt++)
            Dr[Yt - 1] = arguments[Yt];
          (Xt = ae[u]) === null || Xt === void 0 || Xt.call.apply(Xt, [ae, $].concat(Dr));
        };
      }
      (Ue || Ge) &&
        (Ce.onClick = function (u) {
          var f;
          y.current && Ge ? Me(!1) : !y.current && Ue && (Be(u), Me(!0));
          for (var O = arguments.length, V = new Array(O > 1 ? O - 1 : 0), $ = 1; $ < O; $++) V[$ - 1] = arguments[$];
          (f = ae.onClick) === null || f === void 0 || f.call.apply(f, [ae, u].concat(V));
        });
      var zt = ga(K, Ge, we, N, B, v, ht, Me),
        gr = yt.has("hover"),
        Se = Ee.has("hover"),
        bt,
        Nt;
      (gr &&
        (We("onMouseEnter", !0, T, function (u) {
          Be(u);
        }),
        We("onPointerEnter", !0, T, function (u) {
          Be(u);
        }),
        (bt = function (f) {
          (K || ot) && N !== null && N !== void 0 && N.contains(f.target) && Me(!0, T);
        }),
        _ &&
          (Ce.onMouseMove = function (u) {
            var f;
            (f = ae.onMouseMove) === null || f === void 0 || f.call(ae, u);
          })),
        Se &&
          (We("onMouseLeave", !1, M),
          We("onPointerLeave", !1, M),
          (Nt = function () {
            Me(!1, M);
          })),
        yt.has("focus") && We("onFocus", !0, D),
        Ee.has("focus") && We("onBlur", !1, k),
        yt.has("contextMenu") &&
          (Ce.onContextMenu = function (u) {
            var f;
            (y.current && Ee.has("contextMenu") ? Me(!1) : (Be(u), Me(!0)), u.preventDefault());
            for (var O = arguments.length, V = new Array(O > 1 ? O - 1 : 0), $ = 1; $ < O; $++) V[$ - 1] = arguments[$];
            (f = ae.onContextMenu) === null || f === void 0 || f.call.apply(f, [ae, u].concat(V));
          }),
        be && (Ce.className = Ke(ae.className, be)));
      var Fe = i.useRef(!1);
      Fe.current || (Fe.current = L || K || ot);
      var Je = I(I({}, ae), Ce),
        xt = {},
        Zt = [
          "onContextMenu",
          "onClick",
          "onMouseDown",
          "onTouchStart",
          "onMouseEnter",
          "onMouseLeave",
          "onFocus",
          "onBlur",
        ];
      Zt.forEach(function (u) {
        ue[u] &&
          (xt[u] = function () {
            for (var f, O = arguments.length, V = new Array(O), $ = 0; $ < O; $++) V[$] = arguments[$];
            ((f = Je[u]) === null || f === void 0 || f.call.apply(f, [Je].concat(V)), ue[u].apply(ue, V));
          });
      });
      var yr = i.cloneElement(je, I(I({}, Je), xt)),
        br = { x: sr, y: jt },
        wr = ke ? I({}, ke !== !0 ? ke : {}) : null;
      return i.createElement(
        i.Fragment,
        null,
        i.createElement(
          It,
          { disabled: !K, ref: ve, onResize: dr },
          i.createElement(ca, { getTriggerDOMNode: me }, yr),
        ),
        Fe.current &&
          i.createElement(
            Nr.Provider,
            { value: Ie },
            i.createElement(la, {
              portal: e,
              ref: Q,
              prefixCls: o,
              popup: Z,
              className: Ke(he, ur),
              style: F,
              target: we,
              onMouseEnter: bt,
              onMouseLeave: Nt,
              onPointerEnter: bt,
              zIndex: R,
              open: K,
              keepDom: ot,
              fresh: G,
              onClick: Re,
              onPointerDownCapture: zt,
              mask: B,
              motion: mt,
              maskMotion: Te,
              onVisibleChanged: hr,
              onPrepare: mr,
              forceRender: L,
              autoDestroy: p,
              getPopupContainer: A,
              align: vt,
              arrow: wr,
              arrowPos: br,
              ready: lt,
              offsetX: Kt,
              offsetY: or,
              offsetR: ct,
              offsetB: Vt,
              onAlign: Qe,
              stretch: oe,
              targetWidth: Gt / pt,
              targetHeight: fr / ft,
            }),
          ),
      );
    });
  return r;
}
const Ra = ba(Fr);
export { ar as F, It as R, Ra as T, Sa as a, Bn as b, Fn as c, Hn as d, Gn as e, Nn as i, Kn as s };
