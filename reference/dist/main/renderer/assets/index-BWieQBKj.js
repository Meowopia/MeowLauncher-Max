import { m as t, I as je, a4 as Te, S as V, Q as _, z as o, f as Be } from "./tailwind-DQtP6n5j.js";
import { W as Ee } from "./index-BbZvsS9U.js";
import { a as ue, ar as Pe } from "./mitt-Jadc1If9.js";
import { I as N, e as le } from "./configs-4OMm7zpv.js";
import { M as ae } from "./index-DXo20xKw.js";
import { s as Ie, h as T } from "./window-BSEMtA91.js";
import { e as k, f as s, C as h, h as oe, g as Oe, S as se, i as $ } from "./sub-account-BCSATaWo.js";
import { h as Fe, b as Me, T as _e } from "./index-CZjb8gYL.js";
import { H as ie, g as ke } from "./wechat-CRyBKYKn.js";
import { I as we } from "./index-ia6WZ_dL.js";
import { S as B } from "./index-WCnLFWUe.js";
/* empty css              */ import "./index-CzrgshKH.js";
const Ne = "bindAccountModal__DGS1x",
  De = "loadingBox__KvBIP",
  ge = { bindAccountModal: Ne, loadingBox: De },
  Se = "little-account-pwd-init-timestamp",
  ze = () => sessionStorage.getItem(Se) || "",
  Ke = (u) => {
    sessionStorage.setItem(Se, u);
  },
  qe = async (u) => {
    const f = await window.infras.window.getWebContentZoomFactor(),
      c = { ...u };
    if (!ue() && f !== 1)
      for (const g in c) {
        const p = c[g];
        ["top", "left", "itemWidth", "itemHeight", "itemMargin", "dwFontHeight"].includes(g) &&
          Object.assign(c, { [g]: Math.round(p * f) });
      }
    const { width: l, height: w } =
      (ue()
        ? { width: le.options.width, height: le.options.height }
        : await window.infras.window.getCurrentWindowSize()) || {};
    return (
      l && Object.assign(c, { loginWindowWith: l, loginWindowHeight: w }),
      console.log("tasPos", c, "zoomFactor", f),
      c
    );
  },
  He = (u = k.TAS) => {
    const [f, c] = t.useState(!0),
      l = t.useRef(ze()),
      w = t.useRef(!1),
      g = t.useRef(s.Account),
      [p, R] = t.useState(!1),
      [y, E] = t.useState(""),
      [D, A] = t.useState(!1),
      x = t.useRef(() => {}),
      P = t.useRef(),
      L = t.useRef(() => {}),
      S = t.useRef(null),
      [I, W] = t.useState(s.Account),
      v = t.useRef(!1),
      [J, O] = t.useState({ uri: "", state: "" }),
      [Z, j] = t.useState(h.Pending),
      [Q, z] = t.useState(!1),
      [X, K] = t.useState(!1),
      [q, H] = t.useState(!1),
      b = async () => {
        if (!(!l.current || !v.current)) {
          if (u === k.SSO) {
            if (I !== s.Account) return;
          } else if (g.current !== s.Account) return;
          (console.log("show pwd window"), await window.modules.gameLogin.showPwdWindow(!0));
        }
      },
      m = async () => {
        l.current && (console.log("hide pwd window"), await window.modules.gameLogin.showPwdWindow(!1));
      },
      Y = async () => {
        l.current && (console.log("clear pwd window"), await window.modules.gameLogin.clearPwdEdit());
      },
      U = async () => {
        l.current && (console.log("focus pwd window"), await window.modules.gameLogin.focusPwdWindow());
      },
      ee = async (e) =>
        new Promise(async (n) => {
          (l.current && n({ succeed: !0 }),
            w.current && n({ succeed: !1, error: "pwd window is loading..." }),
            (w.current = !0));
          const a = window.modules.gameLogin.onPwdEditInitialize(() => {
              const r = `${+new Date()}`;
              (Ke(r), (w.current = !1), (l.current = r), n({ succeed: !0, listeners: [a, d] }));
            }),
            d = window.modules.gameLogin.onTasUnexpectedExit(() => {
              ((w.current = !1), n({ succeed: !1, error: "unexpected exit", listeners: [a, d] }));
            });
          await window.modules.gameLogin.initPwdWindow(await qe(e));
        }),
      i = async (e) => {
        c(!0);
        const { succeed: n, error: a, listeners: d } = await ee(e);
        c(!1);
        const r = await window.infras.window.getIsWindowVisible();
        return (
          (v.current = r),
          console.log("[useBindSubAccount] after pwd init. window visible is ", r),
          n ? await G() : console.error("init bind pwd window error.", a),
          c(!1),
          window.infras.eventBus.publish({ group: N.SubAccount, event: "sub-account-init-done" }),
          { succeed: n, error: a, listeners: d }
        );
      },
      C = async (e) => {
        const { type: n, msg: a, instructionError: d } = e;
        let r = a || "绑定失败，请重试";
        if ((c(!1), n === 4)) {
          await ye(e);
          return;
        }
        (n === 3 && (r = d?.userMsg || r),
          await ae.error({
            title: "小号绑定失败",
            content: r,
            width: 520,
            height: 330,
            onOk: () => {
              M(s.Account);
            },
            onModalCancel() {
              M(s.Account);
            },
          }));
      },
      G = async (e = s.Account) => {
        u === k.SSO
          ? (e === s.Account && (await me()), e === s.QRCode && (await Qe()))
          : (e === s.Account && (await he()), e === s.QRCode && (await pe()));
      },
      me = async () => {
        (await b(), L.current?.(), S.current?.());
      },
      he = async () => {
        (x.current?.(), await b());
      },
      pe = async () => {
        (A(!1), await be(), await m(), await F());
      },
      Qe = async () => {
        (A(!1), await Ce(), await m());
      },
      F = async () => {
        const e = await window.modules.gameLogin.getQQLoginQRCode();
        (console.log("get qq QR code ret", e), E(e.url || ""), R(!1));
      },
      be = async () => {
        (x.current?.(),
          console.log("start listen qr code event"),
          (x.current = window.modules.gameLogin.onQQLoginQRCodeEvent(async (e) => {
            (console.log("on QR code event", e), await Le(e));
          })));
      },
      Ce = async () => {
        (L.current?.(),
          S.current?.(),
          console.log("start listen sso qr code event"),
          (S.current = window.modules.gameLogin.onSsoQrAndFastLoginStatusEvent(async (e, n) => {
            (console.log("SsoQrAndFastLoginStatus", n),
              [V.LoginFailed, V.QrCodeScanCancel, V.FastLoginCancel].includes(n) && (M(s.Account), c(!1)),
              n === V.QrCodeScanStart && c(!0));
          })),
          (L.current = window.modules.gameLogin.onQFMsgCallback(async (e, n) => {
            (console.log("on SSoQR code event", n), await C(n));
          })));
      },
      ne = async (e) => {
        (console.log("publishStartVerifySubAccount"),
          await window.infras.window.invokeWindowMethod(Te.Main, se.WaitVerify, [{ loginResult: e, isSubAccount: !0 }]),
          window.infras.eventBus.publish({
            group: N.SubAccount,
            event: se.WaitVerify,
            data: { loginResult: e, isSubAccount: !0 },
          }));
      },
      Re = async (e) => {
        (await T(), await ne(e.loginResult));
      },
      ye = async (e) => {
        (await T(), ne({ code: 0, loginInfo: e?.loginInfo }));
      },
      Ae = async () => {
        (await T(),
          await window.infras.eventBus.publish({
            group: N.SubAccount,
            event: se.WaitVerify,
            data: { isSubAccount: !0 },
          }));
      },
      xe = async (e) => {
        if (
          (A(!0),
          await F(),
          setTimeout(() => {
            A(!1);
          }, 3e3),
          !e.loginResult)
        ) {
          console.error("QR code login failed, no login result");
          return;
        }
        const { loginResult: n } = e;
        (await oe({ loginResult: n, type: ie.AccountBind }), console.error("QR code login failed", JSON.stringify(n)));
      },
      Le = async (e) => {
        switch (e.qrCodeState) {
          case _.OpenSDK_QrScanResult_Expired:
            R(!0);
            break;
          case _.OpenSDK_QrScanResult_Success:
            await Re(e);
            break;
          case _.OpenSDK_QrScanResult_Failed:
            await xe(e);
            break;
          case _.OpenSDK_QrScanResult_Cancel:
            await Me(e, F);
            break;
          case _.OpenSDK_QrScanResult_Unknown:
            await Fe(e, F);
            break;
        }
      },
      M = async (e) => {
        if (u === k.SSO) {
          if ((W(e), e === s.QRCode)) {
            const n = await window.modules.game.getCurrentGame();
            window.modules.gameLogin.showSsoQrCodeLoginPage(n.identify);
          }
        } else (e === s.WeChat && ce(), (g.current = e));
        await G(e);
      },
      ce = async () => {
        (z(!1), K(!1), H(!1), j(h.Pending));
        const e = await ke({ enableFastLogin: !1 });
        O(e);
      },
      We = () => {
        const e = window.infras.eventBus.subscribe(N.SubAccount, async (a) => {
            const { event: d, data: r } = a;
            d === "sub-account-window-visible-change" && (de(!!a.data), r ? M(s.Account) : await m());
          }),
          n = window.infras.window.onWindowCloseConfirm(() => {
            T();
          });
        return () => {
          (de(!1), e(), n());
        };
      },
      ve = async () => {
        (u === k.SSO ? W(s.Account) : (g.current = s.Account),
          (w.current = !1),
          await Y(),
          x.current?.(),
          L.current?.(),
          S.current?.(),
          re());
      },
      re = () => {
        P.current && (clearTimeout(P.current), (P.current = void 0));
      },
      de = (e) => {
        v.current = e;
      };
    return (
      Object.assign(window, { hidePwdWindow: m }),
      {
        initBindSubAccountListeners: We,
        initBindSubAccount: i,
        switchBindType: M,
        resetUseBindSubAccount: ve,
        hidePwdWindow: m,
        showPwdWindow: b,
        focusPwdWindow: U,
        bindQQAccount: async (e) => {
          await m();
          const n = await window.modules.game.getCurrentGame(),
            a = await window.modules.gameLogin.bindQQAccount(e, n.identify);
          if (
            (oe({
              loginResult: a,
              type: ie.AccountBind,
              onOK: async () => {
                await b();
              },
              onModalCancel: async () => {
                await b();
              },
            }),
            a.code === 0)
          ) {
            const d = (await window.modules.gameLogin.getGameOpenId(n.identify, a.loginInfo?.openid)) || "";
            (Oe({ Para1: !0, Para2: 0, Para3: d || e }), await T(), await ne(a));
          } else console.error(`bind error,code ${a.code},message ${a.msg}, thirdCode ${a.thirdCode}`);
        },
        refreshQRCode: F,
        unregisterOpenBrowserTimer: re,
        QRCode: y,
        QRCodeExpired: p,
        QRCodeLoginFailed: D,
        tasLoading: f,
        ssoType: I,
        isScanned: X,
        isCancel: Q,
        isExpired: q,
        weChatQRData: J,
        setIsScanned: K,
        setIsCancel: z,
        setIsExpired: H,
        setWeChatQRData: O,
        QRCodeState: Z,
        setQRCodeState: j,
        initWeChat: ce,
        onWechatQRCodeLogin: async (e) => {
          const { code: n, state: a } = e;
          if ((console.log("subAccount wechat bind code", n, "state", a), n)) {
            const d = await window.modules.game.getCurrentGame(),
              r = await window.modules.gameLogin.bindWechatAccount(n, d.identify, !0);
            console.log("subAccount wechat bind ret", r, JSON.stringify(r));
            const te = r.code === 0 ? h.Resolved : h.Reject;
            (j(te),
              console.log("subAccount wechat QRCodeState", te),
              te === h.Resolved ? Ae() : oe({ loginResult: r, type: ie.AccountBind }));
          } else {
            const d = "code不存在";
            (ae.error({ title: "提示", content: d, feedback: () => Ie({ module: je.Login, description: d }) }),
              console.log("subAccount wechat QRCodeState", h.Reject),
              j(h.Reject));
          }
        },
      }
    );
  },
  Ue = "iconTips__pnat8",
  Ge = "tips__LoiSl",
  fe = { iconTips: Ue, tips: Ge },
  Ve = (u) => {
    const {
      tab: f,
      QQ: c,
      onQQChange: l,
      QRCode: w,
      QRCodeExpired: g,
      QRCodeLoginFailed: p,
      refreshQRCode: R,
      onUinKeyDown: y,
    } = u;
    return o.jsx("div", {
      children:
        f === s.Account
          ? o.jsxs(B, {
              size: 24,
              style: { width: "100%" },
              direction: "vertical",
              align: "center",
              className: "mt-[40px]!",
              children: [
                o.jsxs(B, {
                  size: 16,
                  children: [
                    o.jsx("span", { children: "账号" }),
                    o.jsx(we, {
                      size: "small",
                      type: "primary",
                      className: "w-[368px]! input",
                      placeholder: "请输入QQ账号",
                      value: c,
                      maxLength: 11,
                      onChange: (E) => l(E),
                      onKeyDown: y,
                      isQQ: !0,
                    }),
                  ],
                }),
                o.jsxs(B, {
                  size: 16,
                  children: [
                    o.jsx("span", { children: "密码" }),
                    o.jsx(we, { size: "small", type: "primary", className: "w-[368px]! input", readOnly: !0 }),
                  ],
                }),
              ],
            })
          : o.jsxs(B, {
              style: { width: "100%" },
              direction: "vertical",
              align: "center",
              children: [
                p &&
                  o.jsxs("span", {
                    className: "warning-tips",
                    children: [o.jsx("i", { className: "warning" }), "登录失败，请重新扫码"],
                  }),
                o.jsx("div", {
                  style: { width: 168, height: 168, margin: "16px 0" },
                  children: o.jsx(_e, { url: w, width: 168, expired: g, onRefresh: R }),
                }),
                o.jsx(B, {
                  direction: "vertical",
                  children: o.jsxs("p", {
                    className: fe.tips,
                    children: [
                      o.jsx("span", { className: fe.iconTips }),
                      "扫码登录仅本次有效，不会保存至小号列表；如需记录账号，请使用账号密码登录。",
                    ],
                  }),
                }),
              ],
            }),
    });
  },
  $e = [
    { type: s.Account, label: "QQ账密绑定" },
    { type: s.QRCode, label: "QQ扫码登录" },
  ];
function wn() {
  const {
      tasLoading: u,
      QRCode: f,
      QRCodeExpired: c,
      QRCodeLoginFailed: l,
      setQRCodeState: w,
      initBindSubAccount: g,
      initBindSubAccountListeners: p,
      unregisterOpenBrowserTimer: R,
      switchBindType: y,
      resetUseBindSubAccount: E,
      hidePwdWindow: D,
      showPwdWindow: A,
      bindQQAccount: x,
      focusPwdWindow: P,
      refreshQRCode: L,
    } = He(),
    [S, I] = t.useState(s.Account),
    [W, v] = t.useState(""),
    [J, O] = t.useState(!1),
    [Z, j] = t.useState($.QQ),
    Q = t.useRef(!1),
    z = (i) => {
      (y(i), I(i));
    },
    X = async (i) => {
      i.key === "Tab" && (await P(), i.preventDefault());
    },
    K = async () => {
      (I(s.Account), v(""), b($.QQ), await E());
    },
    q = async () => {
      Q.current || u || (await D(), await T());
    },
    H = async () => {
      if (!(Q.current || u)) {
        if (((Q.current = !0), !W.length)) {
          (await D(),
            await ae.info({ title: "提示", content: "请先输入QQ号", okText: "确定", centered: !0 }),
            await A(),
            (Q.current = !1));
          return;
        }
        (O(!0), await x(W), O(!1), (Q.current = !1));
      }
    };
  (t.useEffect(() => {
    const i = window.infras.eventBus.subscribe(N.SubAccount, async (C) => {
      C.event === "sub-account-window-visible-change" && (await K());
    });
    return () => {
      i();
    };
  }, []),
    t.useEffect(() => {
      let i = [];
      return (
        (async () => {
          const C = p(),
            { listeners: G } = await g(Pe);
          i = [C, ...(G || [])];
        })(),
        () => {
          (i.forEach((C) => C()), R());
        }
      );
    }, []));
  const b = async (i) => {
      (w(h.Pending), i === $.WeChat && y(s.WeChat), j(i));
    },
    m = () =>
      o.jsx(B, {
        size: 18,
        style: { width: "100%" },
        className: "justify-center",
        children: $e.map((i) =>
          o.jsx(
            "span",
            {
              className: Be("tab-item", S === i.type && "tab-item-active"),
              onClick: () => z(i.type),
              children: i.label,
            },
            i.type,
          ),
        ),
      }),
    Y = () => o.jsx("div", { className: ge.loadingBox, children: o.jsx("span", { className: "login-loading-icon" }) }),
    U = u || J,
    ee = U ? !1 : S === s.Account && Z === $.QQ ? null : !1;
  return o.jsx(Ee, {
    title: "绑定小号",
    width: 720,
    height: 438,
    className: ge.bindAccountModal,
    footer: ee,
    confirmText: "绑定",
    cancelText: "取消",
    onCancel: q,
    onModalCancel: q,
    onConfirm: H,
    draggable: !1,
    children: o.jsx("div", {
      className: "contentWrapper",
      children: U
        ? Y()
        : o.jsxs(o.Fragment, {
            children: [
              m(),
              o.jsx(Ve, {
                QQ: W,
                tab: S,
                onQQChange: (i) => {
                  v(i);
                },
                QRCode: f,
                QRCodeExpired: c,
                QRCodeLoginFailed: l,
                refreshQRCode: L,
                onUinKeyDown: X,
              }),
            ],
          }),
    }),
  });
}
export { wn as default };
