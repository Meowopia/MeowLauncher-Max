const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      "./index-kfNzPbLj.js",
      "./tailwind-DQtP6n5j.js",
      "./tailwind-g2nTid1M.css",
      "./index-BbZvsS9U.js",
      "./index-CzrgshKH.js",
      "./index-CY3MW7py.css",
      "./mitt-Jadc1If9.js",
      "./configs-4OMm7zpv.js",
      "./index-WCnLFWUe.js",
      "./index-Csj5QYKI.css",
      "./index-CGSyTzBA.css",
      "./index-B4hdJJoS.js",
      "./index-Dr7TFaGR.js",
      "./index-7zMq70QV.js",
      "./index-CdhChqlM.css",
      "./window-BSEMtA91.js",
      "./index-ia6WZ_dL.js",
      "./index-BhVYLASC.css",
      "./index-CpGumliM.js",
      "./useVariants-BQ3E5JMd.js",
      "./index-D3KfuIHC.js",
      "./index-BpFPX6Mv.css",
      "./index-CvhCrDcB.js",
      "./index-CRZLHXBJ.css",
      "./index-DXo20xKw.js",
      "./index-DqkfwRoI.css",
      "./Input-B9KWeLR4.js",
      "./addEventListener-DFlBRjSI.js",
      "./index-C7Z26VPw.js",
      "./index-BSuYgyU4.css",
      "./dnf-game-assist-DeIVt-Rn.js",
      "./icon-light-loading-CcTsF_3N.js",
      "./lodash-CCyj-dLb.js",
      "./service-cQURVrXX.js",
      "./wechat-CRyBKYKn.js",
      "./index-CizlcRe1.js",
      "./index-C9eS4YXm.css",
      "./event-DdbNMbUw.js",
      "./index-DNT89nIR.js",
      "./pet-nZa_Q1Is.js",
      "./index-DCsecjs9.css",
    ]),
) => i.map((i) => d[i]);
import { G as S, I as b, a1 as a, bw as n, a3 as s, E as D, ae as F } from "./tailwind-DQtP6n5j.js";
import { b as v } from "./mitt-Jadc1If9.js";
import { M as N } from "./index-DXo20xKw.js";
import { s as P } from "./window-BSEMtA91.js";
import { H as f } from "./wechat-CRyBKYKn.js";
const K = async (e) => {
    const { type: t, loginResult: o, okText: d, onOK: g, onModalCancel: p } = e;
    if (!o) return;
    const { shouldShowDialog: r, userMsg: c, errorType: l } = S(o),
      u = o?.healthGameExt || "",
      k = e.feedBack !== !1,
      h = { loginResult: o, userMsg: c, type: t, feedBack: k, okText: d, onOK: g, onModalCancel: p };
    v(l)
      ? u
        ? setTimeout(async () => {
            await window.modules.launcherLogin.createHealthGameWindow(u);
          }, 300)
        : r && (await m(h))
      : o.code !== 0 && r && (await m(h));
  },
  m = async (e) => {
    const { userMsg: t, loginResult: o, type: d, feedBack: g, okText: p, onOK: r, onModalCancel: c } = e,
      l = t || (d === f.AccountBind ? "绑定失败，请重试" : (d === f.Login, "登录失败，请重试"));
    (await N.error({
      title: "提示",
      width: 720,
      height: 420,
      content: l,
      okText: p || "确定",
      feedback: g
        ? () => P({ module: b.Login, description: `${l} ${o?.code ? "(错误码：" + o.code + ")" : ""}` })
        : () => {},
      onOk: r,
      onModalCancel: c,
    }),
      console.error(`login error,code ${o?.code},message ${o?.msg}, thirdCode ${o?.thirdCode}`));
  };
var I = ((e) => ((e.Pending = "pending"), (e.Resolved = "resolved"), (e.Reject = "reject"), e))(I || {});
const i = () => {
    try {
      const e = D().GAME;
      return !!e && e.startsWith("DNF");
    } catch {
      return !1;
    }
  },
  Q = (e, t) => {
    i() &&
      (a.getInstance().report({ table: s.UIFlow, eventId: n.BindAccount, info: e, gameIdentify: t }),
      a.getInstance().report({ table: s.DNFSupport, eventId: n.BindAccount, info: e, gameIdentify: t }));
  },
  x = (e, t) => {
    i() &&
      (a.getInstance().report({ table: s.UIFlow, eventId: n.UnbindAccount, info: e, gameIdentify: t }),
      a.getInstance().report({ table: s.DNFSupport, eventId: n.UnbindAccount, info: e, gameIdentify: t }));
  },
  A = (e, t) => {
    i() &&
      (a.getInstance().report({ table: s.UIFlow, eventId: n.DualGameStart, info: e, gameIdentify: t }),
      a.getInstance().report({ table: s.DNFSupport, eventId: n.DualGameStart, info: e, gameIdentify: t }));
  },
  C = (e, t) => {
    i() && a.getInstance().report({ table: s.DNFSupport, eventId: n.KeySetting, info: e, gameIdentify: t });
  },
  w = (e, t) => {
    i() && a.getInstance().report({ table: s.DNFSupport, eventId: n.ScreenshotSetting, info: e, gameIdentify: t });
  },
  R = (e, t) => {
    i() && a.getInstance().report({ table: s.DNFSupport, eventId: n.ComboSetting, info: e, gameIdentify: t });
  },
  G = (e, t) => {
    i() && a.getInstance().report({ table: s.DNFSupport, eventId: n.MouseSetting, info: e, gameIdentify: t });
  },
  M = (e, t) => {
    i() && a.getInstance().report({ table: s.DNFSupport, eventId: n.OtherSetting, info: e, gameIdentify: t });
  },
  U = (e, t) => {
    i() && a.getInstance().report({ table: s.DNFSupport, eventId: n.BindSetting, info: e, gameIdentify: t });
  },
  $ = (e, t) => {
    if (!i()) return;
    const o = { Para1: e.Para1, Para2: e.Para2 };
    (e.Para3 && (o.Para3 = e.Para3),
      a.getInstance().report({ table: s.DNFSupport, eventId: n.ToolClickHover, info: o, gameIdentify: t }));
  },
  j = async (e) => {
    if (i())
      try {
        const t = await window.modules.game.getDnfAssistantSettings(e);
        if (!t) return;
        const {
          assistantHotkeyToString: o,
          vkToKeyName: d,
          assistantClickModeToUi: g,
        } = await F(
          async () => {
            const {
              assistantHotkeyToString: r,
              vkToKeyName: c,
              assistantClickModeToUi: l,
            } = await import("./index-kfNzPbLj.js").then((u) => u.v);
            return { assistantHotkeyToString: r, vkToKeyName: c, assistantClickModeToUi: l };
          },
          __vite__mapDeps([
            0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28,
            29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40,
          ]),
          import.meta.url,
        );
        if (
          (t.combo &&
            C({ Para1: t.combo.enabled ? 0 : 1, Para2: o(t.combo.hotkey) || "", Para3: t.combo.keys?.length || 0 }, e),
          t.screenshot &&
            w(
              {
                Para1: t.screenshot.enabled ? 0 : 1,
                Para2: t.screenshot.triggers?.epicDrop ? 0 : 1,
                Para3: t.screenshot.triggers?.primordialDrop ? 0 : 1,
                Para4: t.screenshot.triggers?.enhance12 ? 0 : 1,
                Para5: t.screenshot.triggers?.amplify10 ? 0 : 1,
                Para6: o(t.screenshot.hotkey) || "",
                Para7: t.screenshot.isDefaultSavePath ? 1 : 0,
              },
              e,
            ),
          t.skillCombo)
        ) {
          const r = t.skillCombo.schemes && t.skillCombo.schemes.length > 0,
            c = r ? t.skillCombo.schemes.filter((l) => l.hotkey && l.hotkey.keyVk !== 0).length : "";
          R(
            {
              Para1: t.skillCombo.enabled ? 0 : 1,
              Para2: r ? 0 : 1,
              Para3: r ? t.skillCombo.schemes.length : "",
              Para4: c,
            },
            e,
          );
        }
        if (t.mouseAssist) {
          const { click: r, fireLeft: c } = t.mouseAssist,
            l = Number(g(r?.clickMode) || "1");
          G(
            {
              Para1: r?.enabled ? 0 : 1,
              Para2: r?.leftEnable ? 0 : 1,
              Para3: r?.rightEnable ? 0 : 1,
              Para4: l,
              Para5: c?.enabled ? 0 : 1,
              Para6: d(c?.hotkeyVk) || "",
              Para7: d(c?.skillKeyVk) || "",
              Para8: c?.durationMs || 0,
            },
            e,
          );
        }
        M(
          { Para1: t.dps?.enabled ? 0 : 1, Para2: t.autoPickup?.enabled ? 0 : 1, Para3: d(t.autoPickup?.keyVk) || "" },
          e,
        );
        let p = 0;
        try {
          p = (await window.modules.gameLogin.getSubAccountList(e))?.length || 0;
        } catch (r) {
          console.error("[reportAssistantSettingsOnStartGameDNF] get sub list err:", r);
        }
        U({ Para1: t.dualWindow?.enabled ? 0 : 1, Para2: p }, e);
      } catch (t) {
        console.error("[reportAssistantSettingsOnStartGameDNF] error:", t);
      }
  },
  q = (e, t) => {
    a.getInstance().report({ table: s.DNFSupport, eventId: n.SwitchGame, info: e, gameIdentify: t });
  },
  z = (e, t) => {
    i() && a.getInstance().report({ table: s.DNFSupport, eventId: n.HotkeyChange, info: e, gameIdentify: t });
  },
  J = (e, t) => {
    i() && a.getInstance().report({ table: s.DNFSupport, eventId: n.ToolSettingSave, info: e, gameIdentify: t });
  };
var y = ((e) => ((e[(e.Account = 0)] = "Account"), (e[(e.QRCode = 1)] = "QRCode"), (e[(e.WeChat = 2)] = "WeChat"), e))(
    y || {},
  ),
  L = ((e) => ((e[(e.QQ = 0)] = "QQ"), (e[(e.WeChat = 1)] = "WeChat"), e))(L || {}),
  O = ((e) => (
    (e.WaitVerify = "sub-account-wait-verify"),
    (e.WaitStartGame = "sub-account-wait-start-game"),
    (e.VerifyFailed = "sub-account-verify-failed"),
    (e.GameStartFailed = "sub-account-game-start-failed"),
    (e.GameInstanceStillStarting = "game-instance-still-starting"),
    (e.Unbind = "sub-account-unbind"),
    (e.SubMaple = "sub-account-sub-maple"),
    e
  ))(O || {}),
  E = ((e) => ((e[(e.TAS = 0)] = "TAS"), (e[(e.SSO = 1)] = "SSO"), e))(E || {});
export {
  I as C,
  O as S,
  $ as a,
  q as b,
  z as c,
  A as d,
  E as e,
  y as f,
  Q as g,
  K as h,
  L as i,
  j as r,
  J as t,
  x as u,
};
