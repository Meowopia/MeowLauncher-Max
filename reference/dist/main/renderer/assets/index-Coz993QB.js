import { m as t, aG as E, z as m, f as I } from "./tailwind-DQtP6n5j.js";
import { W as i, a as p, i as k, L as N } from "./wechat-CRyBKYKn.js";
import { s as Q } from "./mitt-Jadc1If9.js";
import { I as v } from "./configs-4OMm7zpv.js";
const H = () => {
    const n = t.useRef(),
      s = t.useRef(i.WeChat),
      r = t.useRef(!1),
      [a, u] = t.useState({ uri: "", state: "" }),
      [d, o] = t.useState(!1),
      [y, l] = t.useState(!1),
      [L, f] = t.useState(!1),
      [W, b] = t.useState(i.WeChat),
      C = () => {
        window.infras.eventBus.publish({ group: v.Login, event: E.BeginLogin });
      },
      x = async (e, h = { enableFastLogin: !0 }) => {
        k(e) &&
          (C(),
          (n.current = e),
          o(!1),
          l(!1),
          f(!1),
          e === N.WeChat ? u(await p(h)) : console.error("unhandled wechat type", e));
      },
      R = async (e) => {
        r.current = !0;
        try {
          const h = await window.modules.launcherLogin.WechatLogin(e, s.current === i.WeChatFast);
          return (h.code === 0 && (o(!1), l(!1), n.current && Q(n.current)), h);
        } finally {
          r.current = !1;
        }
      },
      T = (e) => {
        n.current = e;
      },
      _ = (e) => {
        o(e);
      },
      S = (e) => {
        (e && s.current !== i.WeChat) || f(e);
      },
      w = (e) => {
        (l(e), e && C());
      },
      B = (e) => {
        ((s.current = e), b(e), e !== i.WeChat && f(!1));
      },
      g = async () => {
        (u(await p()), f(!1), l(!1), o(!1));
      };
    return (
      t.useEffect(() => {
        if (!a.uri) return;
        const e = setTimeout(
          () => {
            if (r.current) {
              console.log("[useWeChat] 登录进行中，跳过本次自动刷新");
              return;
            }
            (console.log("[useWeChat] 微信登录二维码 9 分钟未使用，自动刷新"), g());
          },
          9 * 60 * 1e3,
        );
        return () => {
          clearTimeout(e);
        };
      }, [a.uri]),
      console.log("wechatTypeRef", s.current),
      {
        weChatQRCode: a,
        isCancel: d,
        isScanned: y,
        wechatType: W,
        wechatTypeRef: s,
        isExpired: L,
        initWeChat: T,
        onWeChatLoginTypeChange: x,
        setWeChatLoginType: B,
        onWeChatLogin: R,
        onCancel: _,
        onScanned: w,
        refreshQRCode: g,
        onExpired: S,
      }
    );
  },
  D = "buttonLogin__cmLUO",
  P = "isDisabled__Mc1l4",
  j = "isPrimary__Enf5Q",
  F = "buttonText__IVNN8",
  G = "isSecondary__l4Unm",
  M = "isBlock__tT7ee",
  c = { buttonLogin: D, isDisabled: P, isPrimary: j, buttonText: F, isSecondary: G, isBlock: M },
  J = (n) => {
    const { children: s, className: r, type: a, disabled: u, block: d, onClick: o } = n;
    return m.jsx("div", {
      className: I(
        c.buttonLogin,
        a === "primary" && c.isPrimary,
        a === "secondary" && c.isSecondary,
        u && c.isDisabled,
        d && c.isBlock,
        r,
      ),
      onClick: o,
      children: m.jsx("span", { className: c.buttonText, children: s }),
    });
  };
export { J as B, H as u };
