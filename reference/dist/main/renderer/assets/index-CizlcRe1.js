import { z as o, f as I, m as c, c as D } from "./tailwind-DQtP6n5j.js";
import { F as O, W as w, b as V } from "./wechat-CRyBKYKn.js";
import "./configs-4OMm7zpv.js";
import "./index-BbZvsS9U.js";
import "./mitt-Jadc1If9.js";
import { l as Z } from "./lodash-CCyj-dLb.js";
import { I as M } from "./index-CzrgshKH.js";
const U = "buttonCustom__0xt-u",
  q = "isDisabled__qKUCR",
  p = "isLink__Czdy8",
  K = "isLinkText__ZO7cz",
  B = "buttonText__t8n89",
  J = "isSsoLogin__y4OIm",
  Q = "isLogin__0UePi",
  X = "isSizeLarge__nuwbc",
  A = "isSizeMiddle__9vHyK",
  G = "isPrimary__w8fYd",
  H = "isSecondary__TKiVN",
  Y = "isThird__q9LW6",
  ee = "hasIcon__OQv3X",
  te = "buttonIcon__R0r40",
  ne = "isSizeSmall__6Zla7",
  ie = "buttonContent__aUdc1",
  se = "iconLoading__DCRJi",
  n = {
    buttonCustom: U,
    isDisabled: q,
    isLink: p,
    isLinkText: K,
    buttonText: B,
    isSsoLogin: J,
    isLogin: Q,
    isSizeLarge: X,
    isSizeMiddle: A,
    isPrimary: G,
    isSecondary: H,
    isThird: Y,
    hasIcon: ee,
    buttonIcon: te,
    isSizeSmall: ne,
    buttonContent: ie,
    iconLoading: se,
  },
  oe = (e) =>
    o.jsx("div", {
      className: I(
        n.buttonCustom,
        e.type === "login" && n.isLogin,
        e.type === "ssoLogin" && n.isSsoLogin,
        e.type === "primary" && n.isPrimary,
        e.type === "secondary" && n.isSecondary,
        e.type === "third" && n.isThird,
        (e.type === "link" || e.type === "linkText") && n.isLink,
        e.type === "linkText" && n.isLinkText,
        e.size === "large" && n.isSizeLarge,
        e.size === "middle" && n.isSizeMiddle,
        e.size === "small" && n.isSizeSmall,
        e.disabled && n.isDisabled,
        (e.loading || e.icon) && n.hasIcon,
        e.className,
      ),
      onClick: e.onClick,
      style: { width: e.block ? "100%" : e.width, height: e.height, ...e.style },
      children: o.jsxs("div", {
        className: n.buttonContent,
        children: [
          (e.loading || e.icon) &&
            o.jsx("div", {
              className: n.buttonIcon,
              children: e.loading ? o.jsx("i", { className: n.iconLoading }) : e.icon,
            }),
          o.jsx("span", {
            className: n.buttonText,
            style: { fontSize: e.textFontSize },
            children: e.children || e.text,
          }),
        ],
      }),
    });
var ae = {
    icon: {
      tag: "svg",
      attrs: { viewBox: "64 64 896 896", focusable: "false" },
      children: [
        {
          tag: "path",
          attrs: {
            d: "M758.2 839.1C851.8 765.9 912 651.9 912 523.9 912 303 733.5 124.3 512.6 124 291.4 123.7 112 302.8 112 523.9c0 125.2 57.5 236.9 147.6 310.2 3.5 2.8 8.6 2.2 11.4-1.3l39.4-50.5c2.7-3.4 2.1-8.3-1.2-11.1-8.1-6.6-15.9-13.7-23.4-21.2a318.64 318.64 0 01-68.6-101.7C200.4 609 192 567.1 192 523.9s8.4-85.1 25.1-124.5c16.1-38.1 39.2-72.3 68.6-101.7 29.4-29.4 63.6-52.5 101.7-68.6C426.9 212.4 468.8 204 512 204s85.1 8.4 124.5 25.1c38.1 16.1 72.3 39.2 101.7 68.6 29.4 29.4 52.5 63.6 68.6 101.7 16.7 39.4 25.1 81.3 25.1 124.5s-8.4 85.1-25.1 124.5a318.64 318.64 0 01-68.6 101.7c-9.3 9.3-19.1 18-29.3 26L668.2 724a8 8 0 00-14.1 3l-39.6 162.2c-1.2 5 2.6 9.9 7.7 9.9l167 .8c6.7 0 10.5-7.7 6.3-12.9l-37.3-47.9z",
          },
        },
      ],
    },
    name: "redo",
    theme: "outlined",
  },
  ce = function (u, a) {
    return c.createElement(M, D({}, u, { ref: a, icon: ae }));
  },
  le = c.forwardRef(ce);
const re = "WeChatWebView__CA6XO",
  de = "expired__SI3GE",
  F = { WeChatWebView: re, expired: de },
  xe = (e) => {
    const {
        onWillNavigate: u,
        onWeChatStateChange: a,
        src: h,
        style: T,
        className: j,
        loadingNode: k,
        isExpired: N,
        refresh: x = () => {},
        ...R
      } = e,
      C = c.useRef(null),
      l = c.useRef(null),
      [L, d] = c.useState(!0),
      [v, m] = c.useState(!1),
      P = () => {
        const f = async (t) => {
            (console.log("[wechat login] wechat webview finish load"), d(!1), $(t, h));
          },
          $ = async (t, s) => {
            const g = new URL(s).searchParams.get("state"),
              r = t.target;
            (console.log("[wechat login] init webview data", g), await r.insertCSS(V()));
            const E = await window.infras.window.getWebContentZoomFactor();
            (r.setZoomFactor(E),
              console.log("[wechat login] set wechat webview zoomFactor", E),
              l.current && (clearInterval(l.current), (l.current = null)),
              (l.current = setInterval(() => {
                r?.contentWindow?.postMessage({ state: g }, "*");
              }, 300)));
          },
          y = (t) => {
            if (t.channel === "is-wechat-fast-login") {
              const s = !!t.args?.[0];
              a.loginTypeChange?.(s ? w.WeChatFast : w.WeChat);
            }
            if (t.channel === "is-qr-code-show") {
              const s = !!t.args?.[0];
              a.loginTypeChange?.(s ? w.WeChat : w.WeChatFast);
            }
            if (t.channel === "is-cancel") {
              const s = !!t.args?.[0];
              a.onCancel?.(s);
            }
            if (t.channel === "is-scanned") {
              const s = !!t.args?.[0];
              a.onScanned?.(s);
            }
            if (t.channel === "is-refresh-mask-show") {
              const s = !!t.args?.[0];
              a.onExpired?.(s);
            }
          },
          b = Z.debounce((t) => {
            console.log("wechat qrcode webview will navigate");
            const s = new URL(t.url),
              g = s.searchParams.get("code"),
              r = s.searchParams.get("state");
            g && r ? u(t, { code: g, state: r }) : console.log("wechat webview code or state is not exist");
          }, 300),
          _ = (t) => {
            (m(!0), d(!1), console.log(`[wechat login] fail load, code:${t.errorCode} desc: ${t.errorDescription}`));
          },
          S = (t) => {
            (m(!0), d(!1), console.log(`[wechat login] plugin crashed ${t.name} ${t.version}`));
          },
          W = (t) => {
            (m(!0), d(!1), console.log(`[wechat login] error, ${t.message},${JSON.stringify(t)}`));
          },
          i = C.current;
        let z = () => {};
        return (
          i &&
            (i.addEventListener("did-finish-load", f),
            i.addEventListener("did-fail-load", _),
            i.addEventListener("error", W),
            i.addEventListener("plugin-crashed", S),
            i.addEventListener("ipc-message", y),
            i.addEventListener("will-navigate", b),
            (z = window.app.onDisplayResolutionChanged(async () => {
              const t = await window.infras.window.getWebContentZoomFactor();
              (console.log("[wechat login] set wechat webview zoomFactor", t), i && i.setZoomFactor(t));
            }))),
          () => {
            (l.current && clearInterval(l.current),
              z?.(),
              b.cancel(),
              i &&
                (i.removeEventListener("did-finish-load", f),
                i.removeEventListener("did-fail-load", _),
                i.removeEventListener("error", W),
                i.removeEventListener("plugin-crashed", S),
                i.removeEventListener("ipc-message", y),
                i.removeEventListener("will-navigate", b)));
          }
        );
      };
    return (
      c.useEffect(() => (console.log("[wechat login] start"), h ? (d(!0), P()) : void 0), []),
      h
        ? o.jsxs("div", {
            className: I("flex flex-col justify-center items-center WeChatWebView", F.WeChatWebView),
            children: [
              (L && k) || null,
              v &&
                o.jsxs("div", {
                  className: "flex flex-row justify-center items-center w-full h-[200px] text-white",
                  children: [
                    o.jsx("span", { children: "微信二维码加载失败，" }),
                    o.jsx(oe, { type: "link", onClick: x, children: "重试" }),
                  ],
                }),
              N &&
                o.jsxs(O, {
                  vertical: !0,
                  justify: "center",
                  align: "center",
                  onClick: x,
                  className: F.expired,
                  children: [
                    o.jsx(le, { color: "#FFF" }),
                    o.jsx("span", { children: "二维码已过期" }),
                    o.jsx("span", { children: "点击刷新" }),
                  ],
                }),
              o.jsx("webview", {
                ref: C,
                className: j,
                src: h,
                style: { ...(T || {}), visibility: !L && !v ? "visible" : "hidden" },
                webpreferences: "transparent,preload=wechat-login,contextIsolation=false,sandbox=false",
                ...R,
              }),
            ],
          })
        : null
    );
  };
export { xe as W };
