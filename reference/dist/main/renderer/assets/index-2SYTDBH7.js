import { z as e, f as w, a6 as F, m as r } from "./tailwind-DQtP6n5j.js";
import { j as K, W as Z } from "./index-BbZvsS9U.js";
import { k as V } from "./window-BSEMtA91.js";
import { a as S } from "./index-B4hdJJoS.js";
import { I as R } from "./index-D3KfuIHC.js";
import { E as U } from "./index-DVlLj_z7.js";
import "./mitt-Jadc1If9.js";
import { I as L } from "./index-7SFCfQgu.js";
import { S as $ } from "./index-WCnLFWUe.js";
import { R as Y } from "./EyeOutlined-Dj2wgfFj.js";
import {
  l as q,
  g as J,
  s as D,
  a as Q,
  b as ee,
  M as b,
  m as te,
  c as se,
  e as ae,
  f as ne,
  h as ie,
  r as ce,
} from "./message-center-D-tHVsMO.js";
import { a as oe, b as le } from "./launcher-JywuURNC.js";
/* empty css              */ import "./index-CzrgshKH.js";
import "./configs-4OMm7zpv.js";
import "./index-Dr7TFaGR.js";
import "./index-7zMq70QV.js";
import "./useVariants-BQ3E5JMd.js";
import "./addEventListener-DFlBRjSI.js";
import "./basesrv-74goQQzz.js";
import "./aiseesrv-Dupj8Cka.js";
import "./service-cQURVrXX.js";
const re = "messageCenterContent__JcWnV",
  de = "messageCenterTab__lpHXV",
  me = "newMessageCount__A0nL9",
  h = { messageCenterContent: re, messageCenterTab: de, newMessageCount: me },
  xe = "itemImg__8uxcd",
  pe = "buttonText__M6xem",
  fe = "contentWrapper__DXZaP",
  ue = "contentClamped__bZ1GE",
  he = "hasImg__HbgBU",
  ge = "contentExpanded__iVC3h",
  be = "expandBtn__aFXZw",
  we = "expanded__Elb65",
  Ce = "itemCard__Tv485",
  ye = "unreadDot__fQnPX",
  Ne = "gameName__bwe5Z",
  d = {
    itemImg: xe,
    buttonText: pe,
    contentWrapper: fe,
    contentClamped: ue,
    hasImg: he,
    contentExpanded: ge,
    expandBtn: be,
    expanded: we,
    itemCard: Ce,
    unreadDot: ye,
    gameName: Ne,
  },
  je = "buttonLink__6Ps7T",
  ve = "hasArrow__rXfez",
  P = { buttonLink: je, hasArrow: ve },
  Fe = (t) => {
    const { hasArrow: s, icon: a, text: l, className: n, onClick: c } = t;
    return e.jsxs("span", { className: w(P.buttonLink, s && P.hasArrow, n), onClick: c, children: [a, l] });
  };
function B(t) {
  const s = F(),
    a = F(t),
    l = s.diff(a, "days"),
    n = ["日", "一", "二", "三", "四", "五", "六"];
  return a.isSame(s, "day")
    ? a.format("HH:mm")
    : l < 7
      ? `星期${n[a.day()]}   ${a.format("HH:mm")}`
      : a.isSame(s, "year")
        ? a.format("M-DD HH:mm")
        : a.format("YYYY-M-DD HH:mm");
}
const ke = (t) => {
  const { item: s, handleUrlClick: a, formatDate: l } = t,
    [n, c] = r.useState(!1),
    [p, g] = r.useState(!1),
    m = r.useRef(null);
  return (
    r.useEffect(() => {
      m.current && g(m.current.scrollHeight > m.current.clientHeight);
    }, [s.Content]),
    e.jsx(R, {
      className: d.itemCard,
      contentTitle: e.jsxs("div", {
        className: "flex items-center justify-between mt-[2px]!",
        children: [
          e.jsxs("div", {
            className: "relative flex items-center text-[#FFFFFF] text-[14px]",
            children: [
              !s.isRead && e.jsx("span", { className: d.unreadDot }),
              e.jsx("span", { children: l(s.CreateTime) }),
            ],
          }),
          s.Url &&
            s.Url !== "" &&
            e.jsx("div", {
              className: "flex justify-end leading-none",
              children: e.jsx(Fe, { onClick: () => a(s), text: "前往查看", className: d.buttonText }),
            }),
        ],
      }),
      content: e.jsxs("div", {
        className: "flex gap-[24px]",
        children: [
          s.ImgUrl && e.jsx("span", { className: d.itemImg, children: e.jsx("img", { src: s.ImgUrl }) }),
          e.jsxs("div", {
            className: "flex-1 flex flex-col gap-[4px] min-w-0",
            children: [
              e.jsxs("p", {
                className: "text-[#ffffff] text-[16px] leading-[1.6] truncate",
                children: [s.gameName && e.jsx("span", { className: d.gameName, children: s.gameName }), s.Title],
              }),
              e.jsx("div", {
                className: "flex-1 flex flex-col gap-[4px]",
                children: e.jsxs("div", {
                  className: `${d.contentWrapper} ${s.ImgUrl ? d.hasImg : ""}`,
                  children: [
                    e.jsx("p", {
                      ref: m,
                      className: `text-[#FFFFFF] text-[14px] leading-[1.5714] opacity-40 ${n ? d.contentExpanded : d.contentClamped}`,
                      children: s.Content,
                    }),
                    p &&
                      e.jsx("span", {
                        onClick: () => c(!n),
                        className: `${d.expandBtn} ${n ? d.expanded : ""}`,
                        children: n ? "收起" : "展开",
                      }),
                  ],
                }),
              }),
            ],
          }),
        ],
      }),
    })
  );
};
function _e({ systemNoticeList: t = [], markSystemNoticeAsRead: s }) {
  const a = async (n) => {
      n.Url && (await s(n.ID, !0, 1));
    },
    l = (n) => {
      const c = F(parseInt(n, 10) * 1e3).toDate();
      return B(c);
    };
  return t?.length === 0
    ? e.jsx("div", { className: "h-full w-full", children: e.jsx(U, { text: "暂无消息" }) })
    : e.jsx("div", {
        className: "pb-[24px] pt-[32px] h-full overflow-hidden",
        children: e.jsx("div", {
          className:
            "overflow-y-auto pr-[16px] flex flex-col gap-[16px] h-full w-full pr-[35px]! [scrollbar-gutter:stable]",
          children: t.map((n) => e.jsx(ke, { item: n, handleUrlClick: a, formatDate: l }, n.ID)),
        }),
      });
}
const Ie = "buttonExpand__OlKF0",
  Te = "isExpand__Pho5G",
  Ee = "textFeedback__TATgG",
  Me = "isCollapsed__X-CUp",
  Se = "itemCard__nAVvs",
  Le = "isNew__OPZfm",
  De = "itemTime__RXeDH",
  x = { buttonExpand: Ie, isExpand: Te, textFeedback: Ee, isCollapsed: Me, itemCard: Se, isNew: Le, itemTime: De },
  Pe = "itemImg__xgWOU",
  Ae = "previewInModal__n9Lm-",
  A = { itemImg: Pe, previewInModal: Ae },
  H = ({ className: t, images: s, size: a = 96, gap: l = 12 }) => {
    const n = r.useContext(K);
    return !s || s.length === 0
      ? null
      : e.jsx(L.PreviewGroup, {
          preview: n ? { getContainer: n, rootClassName: A.previewInModal } : void 0,
          children: e.jsx("div", {
            className: `flex flex-wrap ${t || ""}`,
            style: { gap: l },
            children: s.map((c, p) =>
              e.jsx(
                "div",
                {
                  className: A.itemImg,
                  style: { width: a, height: a },
                  children: e.jsx(L, {
                    src: c,
                    wrapperStyle: { width: "100%", height: "100%" },
                    style: { width: "100%", height: "100%", objectFit: "cover" },
                    preview: {
                      mask: e.jsxs($, {
                        align: "center",
                        size: 4,
                        children: [
                          e.jsx(Y, { className: "text-[#FCFCFC] text-[12px]" }),
                          e.jsx("span", { className: "text-[#FCFCFC] text-[12px]", children: "预览" }),
                        ],
                      }),
                    },
                  }),
                },
                p,
              ),
            ),
          }),
        });
  },
  He = (t) => {
    const s = t.imgSrcs || [],
      a = t.replyImgs || [],
      n = (t.content?.length || 0) > 50,
      [c, p] = r.useState(!1),
      g = B(new Date(t.time)),
      m = t.title.replace(/\n/g, "<br />");
    return e.jsx(R, {
      className: w(x.itemCard, t.isNew && x.isNew),
      contentTitle: e.jsxs($, {
        direction: "vertical",
        size: 10,
        className: "align-middle m-[10px_0]! w-full",
        children: [
          e.jsx("p", {
            className: w("text-[#FFFFFF] text-[14px] opacity-70", x.itemTime, t.isNew && x.isNew),
            children: g,
          }),
          e.jsx("p", {
            className: "text-[#FFFFFF] text-[14px] break-words whitespace-normal overflow-wrap-anywhere w-full",
            dangerouslySetInnerHTML: { __html: m },
          }),
          a.length > 0 &&
            e.jsx("div", { className: "mt-0.5! mb-2.5!", children: e.jsx(H, { images: a, size: 96, gap: 12 }) }),
        ],
      }),
      content: e.jsxs("div", {
        className: "flex flex-col gap-[8px]",
        children: [
          e.jsxs("div", {
            children: [
              e.jsxs("p", {
                className: w(x.textFeedback, n && !c && x.isCollapsed),
                children: ["我的反馈：", t.content],
              }),
              n &&
                e.jsx("span", {
                  className: w(x.buttonExpand, c && x.isExpand),
                  onClick: () => p(!c),
                  children: c ? "收起" : "展开",
                }),
            ],
          }),
          e.jsx(H, { images: s, size: 60, gap: 12 }),
        ],
      }),
    });
  };
function Re({ feedbackMessage: t, clearFeedback: s }) {
  const a = !!t && t.total > 0 && (t.feedbackList?.length ?? 0) > 0;
  return a
    ? e.jsxs("div", {
        className: "h-full w-full flex flex-col",
        children: [
          a && !1,
          e.jsx("div", {
            className: "overflow-y-auto pr-[16px] h-full w-full flex-1 flex flex-col gap-[16px] mb-[32px] pr-[35px]!",
            children: t?.feedbackList.map((l) => e.jsx(He, { ...l }, l.id)),
          }),
        ],
      })
    : e.jsx("div", { className: "h-full w-full", children: e.jsx(U, { text: "暂无消息" }) });
}
var k = ((t) => ((t.SystemNotice = "system-notice"), (t.Feedback = "feedback"), t))(k || {});
function ot(t) {
  const { onClose: s } = t || {},
    a = !!s,
    [l, n] = r.useState([]),
    [c, p] = r.useState(),
    [g, m] = r.useState([]),
    [_, N] = r.useState("system-notice");
  r.useEffect(() => {
    if (a) t?.initialTab && Object.values(k).includes(t.initialTab) && N(t.initialTab);
    else {
      const i = new URLSearchParams(window.location.search).get("initialTab");
      i && Object.values(k).includes(i) && N(i);
    }
  }, []);
  const I = r.useMemo(() => l.filter((o) => !o.isRead) ?? [], [l]),
    { data: C } = oe(),
    { data: j } = le();
  (r.useEffect(() => {
    C && v();
  }, [C]),
    r.useEffect(() => {
      j && y();
    }, [j]),
    r.useEffect(() => {
      const i = q(async (u) => {
        if (u.event === ee) {
          const f = u.data?.type;
          setTimeout(async () => {
            (f === b.SystemNotify && (await v()), f === b.Feedback && (await y()));
          }, 500);
        }
        if (u.event === te) {
          const f = u.data?.type;
          (f === b.SystemNotify && (await v(!0)), f === b.Feedback && (await y(!0)));
        }
      });
      return () => {
        i();
      };
    }, []));
  const v = async (o) => {
      const { sortList: i } = await J(void 0, o ? void 0 : (C ?? void 0));
      (await D(i), n(i));
    },
    y = async (o) => {
      const i = await Q(o ? void 0 : (j ?? void 0), !0);
      (m(i?.unreadIds ?? []),
        p({ total: i?.total ?? 0, feedbackNewCount: i?.feedbackNewCount ?? 0, feedbackList: i?.feedbackList ?? [] }));
    },
    O = async (o, i, u) => {
      const f = await se(o, i, u, C ?? void 0);
      n(f);
    },
    W = async () => {
      if ((console.log("清空反馈"), (c?.feedbackList.length ?? 0) > 0)) {
        const o = await Promise.all((c?.feedbackList || []).map((i) => ae(i.id)));
        (console.log("delFeedbacks", o), await y());
      }
    },
    T = [
      {
        key: "system-notice",
        label: e.jsxs("div", {
          className: "inline-flex items-center relative",
          children: [
            e.jsx("span", { children: "系统通知" }),
            I.length > 0 &&
              e.jsx("div", { className: h.newMessageCount, children: e.jsx("span", { children: I.length }) }),
          ],
        }),
        children: e.jsx(_e, { systemNoticeList: l, markSystemNoticeAsRead: O }),
      },
      {
        key: "feedback",
        label: e.jsxs("div", {
          className: "inline-flex items-center relative",
          children: [
            e.jsx("span", { children: "反馈" }),
            (c?.feedbackNewCount ?? 0) > 0 &&
              e.jsx("div", {
                className: h.newMessageCount,
                children: e.jsx("span", { children: c?.feedbackNewCount }),
              }),
          ],
        }),
        children: e.jsx(Re, { feedbackMessage: c, clearFeedback: W }),
      },
    ],
    E = async (o) => {
      (N(o), o !== "system-notice" && (await M()));
    },
    M = async () => {
      const o = l.map((i) => ({ ...i, isRead: !0 }));
      (n(o), await D(o), ne({ type: b.SystemNotify, id: "all", needOpenUrl: !1 }));
    },
    X = async () => {
      if (c && c.feedbackNewCount > 0) {
        const o = await Promise.all(g.map((i) => ce(i)));
        console.log("reportFeedback", o);
      }
    },
    z = async () => {
      (await M(), await X(), ie(), V());
    },
    G = async () => {
      a ? s?.() : await z();
    };
  return a
    ? e.jsx(S, { items: T, activeKey: _, onChange: E, holderOverflowHidden: !0, className: h.messageCenterTab })
    : e.jsx(Z, {
        title: "消息中心",
        contentClassName: h.messageCenterContent,
        onModalCancel: G,
        footer: !1,
        className: h.messageCenter,
        children: e.jsx(S, {
          items: T,
          activeKey: _,
          onChange: E,
          holderOverflowHidden: !0,
          className: h.messageCenterTab,
        }),
      });
}
export { ot as default };
