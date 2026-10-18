import { f as w, R as d, aZ as F, O as b, an as N } from "./tailwind-DQtP6n5j.js";
import { o as O } from "./index-CzrgshKH.js";
import { g as E, m as G, i as f } from "./index-WCnLFWUe.js";
const x = ["wrap", "nowrap", "wrap-reverse"],
  u = [
    "flex-start",
    "flex-end",
    "start",
    "end",
    "center",
    "space-between",
    "space-around",
    "space-evenly",
    "stretch",
    "normal",
    "left",
    "right",
  ],
  A = ["center", "start", "end", "flex-start", "flex-end", "self-start", "self-end", "baseline", "normal", "stretch"],
  L = (e, t) => {
    const n = t.wrap === !0 ? "wrap" : t.wrap;
    return { [`${e}-wrap-${n}`]: n && x.includes(n) };
  },
  Q = (e, t) => {
    const n = {};
    return (
      A.forEach((o) => {
        n[`${e}-align-${o}`] = t.align === o;
      }),
      (n[`${e}-align-stretch`] = !t.align && !!t.vertical),
      n
    );
  },
  I = (e, t) => {
    const n = {};
    return (
      u.forEach((o) => {
        n[`${e}-justify-${o}`] = t.justify === o;
      }),
      n
    );
  };
function $(e, t) {
  return w(Object.assign(Object.assign(Object.assign({}, L(e, t)), Q(e, t)), I(e, t)));
}
const W = (e) => {
    const { componentCls: t } = e;
    return {
      [t]: {
        display: "flex",
        margin: 0,
        padding: 0,
        "&-vertical": { flexDirection: "column" },
        "&-rtl": { direction: "rtl" },
        "&:empty": { display: "none" },
      },
    };
  },
  z = (e) => {
    const { componentCls: t } = e;
    return {
      [t]: {
        "&-gap-small": { gap: e.flexGapSM },
        "&-gap-middle": { gap: e.flexGap },
        "&-gap-large": { gap: e.flexGapLG },
      },
    };
  },
  B = (e) => {
    const { componentCls: t } = e,
      n = {};
    return (
      x.forEach((o) => {
        n[`${t}-wrap-${o}`] = { flexWrap: o };
      }),
      n
    );
  },
  J = (e) => {
    const { componentCls: t } = e,
      n = {};
    return (
      A.forEach((o) => {
        n[`${t}-align-${o}`] = { alignItems: o };
      }),
      n
    );
  },
  P = (e) => {
    const { componentCls: t } = e,
      n = {};
    return (
      u.forEach((o) => {
        n[`${t}-justify-${o}`] = { justifyContent: o };
      }),
      n
    );
  },
  U = () => ({}),
  V = E(
    "Flex",
    (e) => {
      const { paddingXS: t, padding: n, paddingLG: o } = e,
        i = G(e, { flexGapSM: t, flexGap: n, flexGapLG: o });
      return [W(i), z(i), B(i), J(i), P(i)];
    },
    U,
    { resetStyle: !1 },
  );
var H = function (e, t) {
  var n = {};
  for (var o in e) Object.prototype.hasOwnProperty.call(e, o) && t.indexOf(o) < 0 && (n[o] = e[o]);
  if (e != null && typeof Object.getOwnPropertySymbols == "function")
    for (var i = 0, o = Object.getOwnPropertySymbols(e); i < o.length; i++)
      t.indexOf(o[i]) < 0 && Object.prototype.propertyIsEnumerable.call(e, o[i]) && (n[o[i]] = e[o[i]]);
  return n;
};
const Y = d.forwardRef((e, t) => {
  const {
      prefixCls: n,
      rootClassName: o,
      className: i,
      style: c,
      flex: s,
      gap: a,
      vertical: l = !1,
      component: m = "div",
    } = e,
    q = H(e, ["prefixCls", "rootClassName", "className", "style", "flex", "gap", "vertical", "component"]),
    { flex: r, direction: y, getPrefixCls: C } = d.useContext(F),
    p = C("flex", n),
    [k, j, v] = V(p),
    R = l ?? r?.vertical,
    S = w(i, o, r?.className, p, j, v, $(p, e), {
      [`${p}-rtl`]: y === "rtl",
      [`${p}-gap-${a}`]: f(a),
      [`${p}-vertical`]: R,
    }),
    g = Object.assign(Object.assign({}, r?.style), c);
  return (
    s && (g.flex = s),
    a && !f(a) && (g.gap = a),
    k(d.createElement(m, Object.assign({ ref: t, className: S, style: g }, O(q, ["justify", "wrap", "align"]))))
  );
});
var _ = ((e) => (
    (e.QQPassword = "qq-password"),
    (e.QQFast = "qq-fast"),
    (e.QQQRCode = "qq-qrcode"),
    (e.WeChat = "wechat"),
    (e.WeChatFast = "wechat-fast"),
    e
  ))(_ || {}),
  M = ((e) => ((e.WeChat = "wechat"), (e.WeChatFast = "wechat-fast"), e))(M || {}),
  T = ((e) => ((e.Login = "login"), (e.AccountBind = "AccountBind"), e))(T || {});
const K = {
    showNotifyWindowOnTokenExpire: !1,
    enableMigration: !0,
    gameCollection: { enableGameShowCheckWhiteList: !0 },
    enableFixModeSelect: !0,
  },
  h = (e = 32) =>
    Array.from(crypto.getRandomValues(new Uint8Array(e)))
      .map((t) => t.toString(e).padStart(2, "0"))
      .join("")
      .substring(0, e),
  ee = async (e) => {
    const { enableFastLogin: t } = e || { enableFastLogin: !0 },
      n = h(),
      o = await b(),
      i = await N(),
      c = o.getGameConfig(i.identify),
      s = c.wechatAppId,
      a = c.wechatRedirectUri,
      l = `https://open.weixin.qq.com/connect/qrconnect?appid=${s}&response_type=code&scope=snsapi_login&redirect_uri=${a}&state=${n}&fast_login=${t ? 1 : 0}`;
    return (console.log("wechat  uri", l), { uri: l, state: n });
  },
  te = async (e) => {
    const { enableFastLogin: t } = e || { enableFastLogin: !0 },
      n = h(),
      o = await b(),
      { wechatAppId: i, wechatRedirectUri: c } = o.getLauncherConfig(),
      s = K.wechatLogin?.scope || "snsapi_login",
      a = `https://open.weixin.qq.com/connect/qrconnect?appid=${i}&response_type=code&scope=${s}&redirect_uri=${c}&state=${n}&fast_login=${t ? 1 : 0}`;
    return (console.log("wechat  uri", a), { uri: a, state: n });
  },
  ne = (e) => e && [_.WeChat, _.WeChatFast].includes(e),
  oe = () => `
/* ============ 全局基础 ============ */
body.web_qrcode_type_page_self {
  background-color: transparent;
  overflow: hidden;
}
body.web_qrcode_type_page_self .web_qrcode_area {
  height: 188px;
}

/* 隐藏微信原生多余元素 */
.web_qrcode_initial_context .web_qrcode_tips_logo,
.web_qrcode_initial_context .web_qrcode_tips,
.web_qrcode_initial_context .web_qrcode_app_wrp {
  display: none !important;
}
.web_qrcode_initial_context .web_qrcode_wrp {
  min-width: unset;
  color: #fcfcfc;
}
.js_quick_login_msg {
  display: none !important;
}

/* ============ 快捷登录 ============ */

/* 容器布局 */
.web_qrcode_initial_context .js_quick_login {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding-left: 8px;
}
.web_qrcode_initial_context .qlogin_mod {
  position: relative;
  line-height: 1;
  border-radius: 8px;
}

/* 头像 */
.web_qrcode_initial_context .js_quick_login_avatar {
  width: 168px;
  height: 168px;
  border-radius: 8px;
}

/* 昵称（叠加在头像底部 32px 黑条） */
.web_qrcode_initial_context .js_quick_login_nickname,
.web_qrcode_initial_context .weui-btn,
.web_qrcode_initial_context .web_qrcode_switch_wrp {
  position: absolute;
}
.web_qrcode_initial_context .js_quick_login_nickname {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 1;
  overflow: hidden;
  height: 32px;
  line-height: 32px;
  padding: 0 8px;
  margin: 0;
  font-size: 14px;
  text-align: center;
  word-break: break-all;
  text-overflow: ellipsis;
  color: #fcfcfc;
  background-color: rgba(0, 0, 0, 0.85);
  border-radius: 0 0 7px 7px;
}

/* 快捷登录按钮 */
.web_qrcode_initial_context .js_quick_login .qlogin_btn.qlogin_btn {
  position: absolute;
  top: calc(100% + 16px);
  min-width: unset;
  width: 168px;
  height: 48px;
  background-color: rgba(255, 255, 255, 0.80);
  border: 1px solid rgba(255, 255, 255, 1);
  border-radius: 999px;
  text-indent: -999px;
}
.web_qrcode_initial_context .js_switchToFast {
    color: rgba(255, 255, 255, 0.70);
    font-size: 18px;
    display: flex;
    align-items: center;
    gap: 8px;
    line-height: 1;
}
.web_qrcode_initial_context .js_switchToFast:before{
  content: "";
  display: inline-flex;
  width: 24px;
  height: 24px;
  border-radius: 4px;
  background-color: rgba(255, 255, 255, 0.15);
  background-image: url("data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAAAAXNSR0IArs4c6QAAAT5JREFUWEfNlk1OwzAQRt+IXRf0AJyhvQwnoetKgNR1e46eCNbcACR2SINd1chJnaSOxy7eRpl53/wLN35yY/9kA6jqPbARkRcL+DkA3vGTiCybAgTlwLN3LC4ErQFOygGfgnYAfeUu/1/AoVkNqGpHuRP/6qKwFxEPUvwG81hbeSAfA6iqfBAgofwHOAK74nhHBkTk/VTMfaOq6ttsE6od8AAfwLcxwLoDcFbu28xkwk3BhjnyF4GE8ikbRd8vAIqsFfxsMk4L/OdvwxJnqX//TwRcEaq1ugF7nV0Sd0ErgM4uiQHejCOwAB6Au7Pd5BaNAVbGAFvgMQJIblHzIkxM1NH7oQZAf5eM3g9mALnKJ++B3HpI7JKrLifLCIQ2zroZawBcpbxGCj7nXMuWEfCHTPa1bAaQW7TmKZgL8AtUDoQhoXNbIgAAAABJRU5ErkJggg==");
  background-size: 15px 14px;
  background-repeat: no-repeat;
  background-position: center;
}
.web_qrcode_initial_context .js_quick_login .qlogin_btn.qlogin_btn:after {
  content: "快捷登录";
  position: absolute;
  left: 0;
  right: 0;
  text-indent: 0;
  color: #000;
  font-size: 20px;
  line-height: 1;
}

/* 切换账号链接 */
.web_qrcode_initial_context .js_quick_login .web_qrcode_switch_wrp {
  top: calc(100% + 80px);
}
.web_qrcode_initial_context .js_quick_login .web_qrcode_switch {
  position: relative;
  width: 168px;
  height: 24px;
  font-size: 18px;
  line-height: 1;
  white-space: nowrap;
  color: #fcfcfc;
  text-indent: 999px;
}
.web_qrcode_initial_context .js_quick_login .web_qrcode_switch:after {
  content: "使用其他账号登录";
  position: absolute;
  right: 0;
  top: 0;
  display: inline-flex;
  text-indent: 0;
  color: rgba(255, 255, 255, 0.70);
}
.web_qrcode_initial_context .js_quick_login .web_qrcode_switch:before {
  content: "";
  position: absolute;
  left: -8px;
  top: -4px;
  display: inline-flex;
  width: 24px;
  height: 24px;
  border-radius: 4px;
  background-color: rgba(255, 255, 255, 0.15);
  background-image: url("data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAAAAXNSR0IArs4c6QAAAT5JREFUWEfNlk1OwzAQRt+IXRf0AJyhvQwnoetKgNR1e46eCNbcACR2SINd1chJnaSOxy7eRpl53/wLN35yY/9kA6jqPbARkRcL+DkA3vGTiCybAgTlwLN3LC4ErQFOygGfgnYAfeUu/1/AoVkNqGpHuRP/6qKwFxEPUvwG81hbeSAfA6iqfBAgofwHOAK74nhHBkTk/VTMfaOq6ttsE6od8AAfwLcxwLoDcFbu28xkwk3BhjnyF4GE8ikbRd8vAIqsFfxsMk4L/OdvwxJnqX//TwRcEaq1ugF7nV0Sd0ErgM4uiQHejCOwAB6Au7Pd5BaNAVbGAFvgMQJIblHzIkxM1NH7oQZAf5eM3g9mALnKJ++B3HpI7JKrLifLCIQ2zroZawBcpbxGCj7nXMuWEfCHTPa1bAaQW7TmKZgL8AtUDoQhoXNbIgAAAABJRU5ErkJggg==");
  background-size: 15px 14px;
  background-repeat: no-repeat;
  background-position: center;
}

/* ============ 扫码登录 ============ */

.web_qrcode_initial_context .js_normal_login {
  position: relative;
}
.web_qrcode_initial_context .js_normal_login .web_qrcode_img {
  width: 168px;
  height: 168px;
  border-radius: 8px;
  margin-left: 8px;
}
.web_qrcode_initial_context .js_normal_login .web_qrcode_switch_wrp {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 4px;
  width: 188px;
  position: relative;
}

/* ============ 扫码状态提示 ============ */

.web_qrcode_msg.js_status.js_wx_after_scan,
.web_qrcode_msg.js_status.js_wx_after_cancel {
  color: #fff;
  font-size: 12px !important;
}
.web_qrcode_msg_icon {
  font-size: 6px !important;
}
.web_qrcode_msg_title {
  font-size: 16px !important;
  visibility: hidden;
  display: none;
}
.web_qrcode_msg_desc {
  font-size: 14px !important;
  visibility: hidden;
  display: none;
}
.web_qrcode_msg_opr {
  display: none !important;
}
.web_qrcode_refresh_btn {
  opacity: 0 !important;
}
.js_refresh_qrcode_mask {
  opacity: 0 !important;
}
.weui_msg_title {
  font-size: 14px !important;
  color: rgba(255, 255, 255, 0.7);
}
.weui_icon_info:before {
  font-size: 64px !important;
}
`;
export { Y as F, T as H, _ as L, M as W, te as a, oe as b, K as f, ee as g, ne as i };
