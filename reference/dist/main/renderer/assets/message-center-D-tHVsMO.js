import { I as f } from "./configs-4OMm7zpv.js";
import { B } from "./basesrv-74goQQzz.js";
import { Z as h, Y as N, at as D, au as R } from "./mitt-Jadc1If9.js";
import { A as g } from "./aiseesrv-Dupj8Cka.js";
import { O as F, a7 as I, a9 as b, c2 as C } from "./tailwind-DQtP6n5j.js";
import { a as G } from "./window-BSEMtA91.js";
var M = ((e) => ((e.SystemNotify = "SystemNotify"), (e.Feedback = "FeedBack"), e))(M || {});
const E = "message-center-close",
  K = "system-notify-read",
  U = "message-center-updated",
  Q = (e) => window.infras.eventBus.subscribe(f.MessageCenter, e),
  V = () => {
    window.infras.eventBus.publish({ group: f.MessageCenter, event: E, data: {} });
  },
  X = (e) => {
    const { type: a = "SystemNotify", ...s } = e;
    window.infras.eventBus.publish({ group: f.MessageCenter, event: K, data: { type: a, ...s } });
  },
  k = (e) => {
    window.infras.eventBus.publish({ group: f.MessageCenter, event: U, data: { type: e } });
  },
  S = (e = [], a = []) => {
    const s = new Map();
    return (
      e.forEach((t) => {
        const o = t.ID;
        s.set(o, { ...t });
      }),
      a.forEach((t) => {
        const o = t.ID,
          n = s.get(o);
        n ? s.set(o, { ...n, ...t, isRead: n.isRead || t.isRead }) : s.set(o, { ...t });
      }),
      Array.from(s.values())
    );
  },
  P = (e) =>
    [...e].sort((s, t) => {
      const o = parseInt(s.CreateTime) * 1e3;
      return parseInt(t.CreateTime) * 1e3 - o;
    }),
  y = async () => (await window.modules.launcherLogin.getUserLoginState())?.loginInfo?.openid ?? "",
  p = async () => {
    const e = await y();
    return e ? `system-notice-${e}` : "";
  },
  T = async (e = !1) => {
    const a = await p();
    if (a !== "") {
      const s = N(a) || [];
      if (!e) {
        const t = await L(),
          o = new Set(Object.keys(t).map(Number)),
          n = s.filter((r) => r.gameChannelId !== void 0 && o.has(r.gameChannelId));
        return (console.log("cacheData filtered by channel", n), n);
      }
      return (console.log("cacheData", s), s);
    }
    return [];
  },
  A = async (e) => {
    const a = await p();
    if (a !== "") {
      const s = await T(!0),
        t = S(s, e);
      h(a, t);
    }
  },
  O = async (e, a) => {
    const s = new Set(a.map((n) => n.ID)),
      t = e.filter((n) => !s.has(n.ID));
    console.log("system-notice-newtips", t);
    const o = await window.modules.game.isGameRunning();
    t.length > 0 &&
      !o &&
      (t.forEach((n, r) => {
        setTimeout(() => {
          (window.infras.window.showNotify({
            customType: C.SystemNotify,
            customData: {
              type: "SystemNotify",
              icon: b.Game,
              title: n.Title,
              message: n.Content,
              imgUrl: n.ImgUrl,
              button: { text: "立即查看", actionId: n.ID },
            },
            autoCloseDuration: 60,
            priority: I.Medium,
          }),
            D({ Para1: n.ID, Para2: n.Title }));
        }, r * 300);
      }),
      k("SystemNotify"));
  },
  L = async () => {
    const e = await F(),
      a = e.isCollection() ? e.getGamesConfig() : [e.getGameConfig()],
      s = {};
    return (
      a.forEach((t) => {
        const o = Number(t?.specialLauncherChannelId);
        Number.isFinite(o) && o > 0 && t?.gameName && (s[o] = t.gameName);
      }),
      s
    );
  },
  j = (e, a) => {
    const s = [],
      t = {};
    return (
      e.forEach((o) => {
        if (!o) return;
        const n = o.gameChannelId,
          r = a[n] || "",
          d = (o.systemTips ?? []).map((i) => ({ ...i, gameChannelId: n, gameName: r }));
        ((t[n] = d), s.push(...d));
      }),
      { flat: s, byChannel: t }
    );
  },
  q = async (e, a, s = !0) => {
    if (!(await p())) return { cacheList: [], sortList: [], list: [], systemTipsByChannel: {} };
    const o = await L(),
      n = Object.keys(o).map(Number);
    let r;
    a ? (r = a) : (r = (await (await B.getInstance()).getBatchSystemTips(n))?.list ?? []);
    const { flat: d, byChannel: i } = j(r, o),
      c = await T(),
      m = new Set(c.filter((l) => l.isRead).map((l) => l.ID)),
      u = d.map((l) => (m.has(l.ID) ? { ...l, isRead: !0 } : l)),
      v = S(c, u),
      w = P(v);
    return (s && O(w, c), { cacheList: c, sortList: w, list: r, systemTipsByChannel: i });
  },
  _ = async (e, a = !1, s, t) => {
    const n = (await q(void 0, t)).sortList.map((d) => (d.ID === e ? { ...d, isRead: !0 } : d)),
      r = n.find((d) => d.ID === e);
    return (
      r &&
        a &&
        (r.Url
          ? (window.utils.browser.createTab(r.Url), R({ Para1: r.ID, Para2: r.Url, Para3: s }))
          : G({ initialTab: "system-notice" })),
      await A(n),
      console.log("markSystemNoticeAsRead", e, a, s),
      n
    );
  },
  ee = async (e, a = !1) => {
    let s = e ?? null;
    if (!e) {
      const i = await y();
      s = await (await g.getInstance()).getFeedbackMessages(i);
    }
    if (!s || s?.errcode !== 0 || !s?.data) return null;
    const t = [],
      o = [];
    (s?.data.feedbacks.filter((i) => i.readStatus === 0)).forEach((i) => o.push(i.id));
    const r = s?.data.feedbacks
      .map((i) => {
        if (i.replys && i.replys.length > 0) {
          const c = i.replys[i.replys.length - 1],
            m = (c.faq ? c.faq.faqContent : c.content) || "",
            u = c.imgs ?? [];
          return {
            id: i.id,
            time: c.postTime || "",
            title: m,
            content: i.content || "",
            imgSrcs: i.imgs || [],
            replyImgs: u,
            isNew: i.readStatus === 0,
          };
        }
      })
      .filter((i) => i !== void 0);
    t.push(...r);
    const d = {
      total: s.data.total || 0,
      feedbackNewCount: s.data.unreadReplyCount || 0,
      feedbackList: t.sort((i, c) => c.time.localeCompare(i.time)),
      unreadIds: o,
    };
    return (a && (await $(d)), d);
  },
  x = async () => {
    const e = await y();
    return e ? `feedback-notify-${e}` : "";
  },
  $ = async (e) => {
    const a = await x();
    if (!a || (await window.modules.game.isGameRunning())) return;
    const t = N(a) ?? [],
      o = new Set(t),
      n = new Set(e.unreadIds),
      r = t.filter((c) => n.has(c)),
      d = e.feedbackList.filter((c) => c.isNew && !o.has(c.id)),
      i = new Set([...r, ...d.map((c) => c.id)]);
    (h(a, [...i]),
      d.length !== 0 &&
        (d.forEach((c, m) => {
          setTimeout(() => {
            window.infras.window.showNotify({
              customType: C.SystemNotify,
              customData: {
                type: "FeedBack",
                icon: b.Game,
                title: "您有一条新的反馈回复",
                message: c.title,
                button: { text: "立即查看", actionId: c.id },
              },
              autoCloseDuration: 60,
              priority: I.Medium,
            });
          }, m * 300);
        }),
        k("FeedBack")));
  },
  te = async (e) => {
    const a = await y(),
      t = await (await g.getInstance()).reportFeedback(e, a);
    return !(!t || t?.errcode !== 0 || !t?.data);
  },
  se = async (e) => {
    const a = await y(),
      t = await (await g.getInstance()).delFeedback(e, a);
    return !(!t || t?.errcode !== 0 || !t?.data);
  };
export { M, ee as a, K as b, _ as c, E as d, se as e, X as f, q as g, V as h, L as i, Q as l, U as m, te as r, A as s };
