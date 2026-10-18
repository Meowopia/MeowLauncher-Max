import { m as u, z as e, f as s, a4 as U, a5 as E, G as b } from "./tailwind-DQtP6n5j.js";
import { W as z } from "./index-CizlcRe1.js";
import { W as F } from "./index-BbZvsS9U.js";
import { u as D, B as O } from "./index-Coz993QB.js";
import { b as $ } from "./mitt-Jadc1If9.js";
import { L as l } from "./wechat-CRyBKYKn.js";
import { M as L } from "./index-DXo20xKw.js";
import { S as H } from "./index-WCnLFWUe.js";
import "./configs-4OMm7zpv.js";
import "./lodash-CCyj-dLb.js";
import "./index-CzrgshKH.js";
/* empty css              */ const I = "loginWechatQRCode__YzvMj",
  V = "loginWechatBox__38qHS",
  k = "wechatLoginCancel__lhwur",
  q = "wechatLoginScanned__JwdUW",
  J = "loginLoadingBox__IsNC5",
  Y = "innerLoading__WRLnb",
  A = "loginGameText__Nr6BF",
  a = {
    loginWechatQRCode: I,
    loginWechatBox: V,
    wechatLoginCancel: k,
    wechatLoginScanned: q,
    loginLoadingBox: J,
    innerLoading: Y,
    loginGameText: A,
  },
  K = "" + new URL("icon-login-avatar-platform-wechat-By8Vzo9i.png", import.meta.url).href,
  le = () => {
    const {
        initWeChat: W,
        weChatQRCode: d,
        isCancel: f,
        isScanned: j,
        onWeChatLoginTypeChange: g,
        onWeChatLogin: N,
        onCancel: R,
        onScanned: _,
        setWeChatLoginType: S,
        onExpired: y,
        isExpired: B,
        refreshQRCode: r,
      } = D(),
      [G, c] = u.useState(!1),
      h = () => {
        window.infras.window.operateWindow(U.CloudGameWechatScan, E.Close);
      },
      T = () => {
        (h(), window.app.confirmQuit());
      },
      m = (n) => {
        const { userMsg: t, loginResult: i } = n,
          o = t || "登录失败，请重试";
        (L.error({ title: "提示", width: 720, height: 420, content: o }),
          console.error(`login error,code ${i.code},message ${i.msg}, thirdCode ${i.thirdCode}`));
      },
      v = async (n) => {
        const { code: t, state: i } = n;
        if ((console.log("wechat login code", t, "state", i), t)) {
          c(!0);
          const o = await N(t),
            { shouldShowDialog: p, userMsg: w, errorType: M } = b(o),
            x = o?.healthGameExt || "";
          ($(M)
            ? x
              ? window.modules.launcherLogin.createHealthGameWindow(x)
              : p && m({ loginResult: o, userMsg: w })
            : o.code !== 0 && p && m({ loginResult: o, userMsg: w }),
            r(),
            c(!1));
        } else (L.error({ title: "提示", content: "code不存在" }), r(), c(!1));
      };
    u.useEffect(() => {
      (W(l.WeChat), g(l.WeChat));
      const n = window.modules.launcherLogin.onUserLogin(() => {
        (console.log("receieved user login"), window.modules.game.startGame(), h());
      });
      return () => {
        n();
      };
    }, []);
    const C = (n) =>
        e.jsx("div", {
          className: s(a.loginLoadingBox, n === "inner" ? a.innerLoading : ""),
          children: e.jsx("span", { className: "login-loading-icon" }),
        }),
      Q = () =>
        e.jsxs(e.Fragment, {
          children: [
            e.jsx(
              z,
              {
                src: d.uri,
                onWillNavigate: (n, t) => v(t),
                onWeChatStateChange: { loginTypeChange: (n) => S(n), onCancel: R, onScanned: _, onExpired: y },
                isExpired: B,
                loadingNode: C("inner"),
                refresh: r,
                className: a.loginWechatQRCode,
              },
              d.uri,
            ),
            j
              ? e.jsx("div", {
                  className: s(a.wechatLoginScanned),
                  children: e.jsx("p", { children: "在微信中轻触允许即可登录" }),
                })
              : null,
            f
              ? e.jsxs("div", {
                  className: s(a.wechatLoginCancel),
                  children: [
                    e.jsx("p", { children: "你已取消此次登录" }),
                    e.jsx(O, {
                      type: "secondary",
                      onClick: async () => await g(l.WeChat, { enableFastLogin: !0 }),
                      children: "重新登录",
                    }),
                  ],
                })
              : null,
          ],
        });
    return e.jsx(F, {
      onModalCancel: T,
      contentClassName: "items-center justify-center p-0!",
      children: e.jsxs("div", {
        className: s(a.loginWechatBox, "w-full", "flex", "flex-col", "items-center", "gap-4"),
        children: [
          e.jsxs(H, {
            direction: "horizontal",
            size: 10,
            children: [
              e.jsx("img", { width: 24, src: K, alt: "" }),
              e.jsx("p", { className: "text-white font-[18px] font-bold", children: "微信扫码登录" }),
            ],
          }),
          e.jsx("div", { className: "h-[284px]! w-[238px]!", children: G ? C() : Q() }),
          e.jsx("p", { className: s(a.loginGameText, "text-white"), children: "使用微信扫一扫登录“DNF”" }),
        ],
      }),
    });
  };
export { le as default };
