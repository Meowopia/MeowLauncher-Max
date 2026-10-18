import { I as r } from "./configs-4OMm7zpv.js";
import { a4 as s, a5 as n } from "./tailwind-DQtP6n5j.js";
var u = ((o) => ((o.Minimize = "minimize"), (o.Quit = "quit"), o))(u || {});
const f = () => {
    window.infras.window.operateWindow(s.Main, n.Show);
  },
  i = (o) => {
    window.infras.window.operateWindow(o, n.Close);
  },
  w = async (o, e, t) => {
    const c = window.infras.window;
    try {
      const [a] = await c.getWindows(o);
      if (a && a.id) {
        if (e && JSON.stringify(e) === JSON.stringify(a.query)) {
          c.operateWindow(o, n.Show);
          return;
        }
        (await c.operateWindow(o, n.Close), await new Promise((d) => setTimeout(d, 100)));
      }
      (c.createWindow(o, e, t), console.log(`show popup ${o}`));
    } catch (a) {
      console.error(`${o} error: ${a}`);
    }
  },
  S = () => {
    i(s.SystemSettings);
  },
  l = () => {
    i(s.GameMigration);
  },
  W = async (o = {}) => {
    w(s.GameMigration, { ...o });
  },
  g = () => {
    i(s.IssueFeedback);
  },
  h = async (o, e = !1) => {
    const t = o?.description ? `${o.description}${o.errorCode ? `(错误码：${o.errorCode})` : ""}` : void 0;
    w(s.IssueFeedback, { ...o, ...(t ? { description: t } : {}) }, { alwaysOnTop: e });
  },
  m = () => {
    i(s.MessageCenter);
  },
  k = async (o = {}, e = !1) => {
    w(s.MessageCenter, { ...o }, { alwaysOnTop: e });
  },
  M = () => {
    i(s.Faq);
  },
  A = () => {
    i(s.Helper);
  },
  v = async () => {
    await window.infras.window.createWindow(s.SubAccount);
  },
  C = async () => {
    (await window.infras.window.createWindow(s.SubAccount),
      window.infras.window.operateWindow(s.SubAccount, n.SetSkipTaskbar, { skipTaskbar: !1 }),
      window.infras.window.operateWindow(s.SubAccount, n.Show),
      window.infras.eventBus.publish({ group: r.SubAccount, event: "sub-account-window-visible-change", data: !0 }));
  },
  I = async () => {
    (window.infras.window.operateWindow(s.SubAccount, n.Hide),
      setTimeout(() => {
        window.infras.window.operateWindow(s.SubAccount, n.SetSkipTaskbar, { skipTaskbar: !0 });
      }, 60),
      window.infras.eventBus.publish({ group: r.SubAccount, event: "sub-account-window-visible-change", data: !1 }));
  };
export {
  u as W,
  k as a,
  W as b,
  C as c,
  f as d,
  v as e,
  g as f,
  S as g,
  I as h,
  l as i,
  M as j,
  m as k,
  A as l,
  h as s,
};
