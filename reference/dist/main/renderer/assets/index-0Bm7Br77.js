import { z as e, f as g, m as l } from "./tailwind-DQtP6n5j.js";
import { W as z } from "./index-BbZvsS9U.js";
import { j as W, s as $ } from "./window-BSEMtA91.js";
import { a as w } from "./index-B4hdJJoS.js";
import { B as R } from "./index-CzrgshKH.js";
import { L as G } from "./index-CBFRn2X5.js";
import { g as P } from "./launcher-JywuURNC.js";
import { S as x } from "./index-WCnLFWUe.js";
import { I as X } from "./index-7SFCfQgu.js";
import { R as Z } from "./EyeOutlined-Dj2wgfFj.js";
/* empty css              */ import "./mitt-Jadc1If9.js";
import "./configs-4OMm7zpv.js";
import "./index-Dr7TFaGR.js";
import "./index-7zMq70QV.js";
import "./basesrv-74goQQzz.js";
import "./aiseesrv-Dupj8Cka.js";
import "./service-cQURVrXX.js";
import "./message-center-D-tHVsMO.js";
import "./addEventListener-DFlBRjSI.js";
const J = "faqContent__pgZcj",
  K = "faqContentWrapper__3n7Bk",
  O = "faqModalTab__Ftxam",
  Q = "faqFooter__IxcqK",
  U = "iconBack__-B6rd",
  V = "listDetailTitle__hr-9H",
  Y = "listDetailHeader__ET7Av",
  ee = "listDetailContent__InPHd",
  te = "listDetailContentInner__IyHLE",
  se = "imageItem__EEqky",
  ie = "iconLike__SXPM0",
  ae = "iconDisLike__aiLMJ",
  ne = "isChecked__0SX0l",
  oe = "iconLikeText__eDfzs",
  s = {
    faqContent: J,
    faqContentWrapper: K,
    faqModalTab: O,
    faqFooter: Q,
    iconBack: U,
    listDetailTitle: V,
    listDetailHeader: Y,
    listDetailContent: ee,
    listDetailContentInner: te,
    imageItem: se,
    iconLike: ie,
    iconDisLike: ae,
    isChecked: ne,
    iconLikeText: oe,
  },
  le = "iconLinkBox__ErjNh",
  ce = "linkText__4--x0",
  re = "isChecked__Z2Hv7",
  j = { iconLinkBox: le, linkText: ce, isChecked: re };
function D(a) {
  return e.jsxs("div", {
    className: g(j.iconLinkBox, a.checked && j.isChecked, a.className),
    onClick: a.onClick,
    children: [a.icon, a.text && e.jsx("p", { className: j.linkText, children: a.text })],
  });
}
function Me() {
  const [a, h] = l.useState(!1),
    [N, C] = l.useState(null),
    [c, r] = l.useState(!1),
    [d, m] = l.useState(!1),
    { data: L, error: p, isLoading: _ } = P(),
    q = l.useMemo(() => {
      const t = L?.FaqConf?.contentFaq ?? [];
      return t.length === 0 || p || _
        ? []
        : t
            .filter((i) => i?.faqCategory && Array.isArray(i.list))
            .map((i) => ({
              key: i.faqCategory.category_id + "",
              label: i.faqCategory.category_name,
              data: i.list.map((o) => ({ title: o.title, detail: o.content })),
            }))
            .filter((i) => i.data.length > 0);
    }, [L, p, _]);
  console.log("tabFaqConfig", q, p, _);
  const T = (t) => {
      if (!t?.trim()) return [e.jsx("div", { children: "内容为空" }, "empty")];
      const i = [];
      let o = t,
        u = 0;
      return (
        (t.match(/<img[^>]+src="([^"]+)"[^>]*>/g) || []).forEach((n) => {
          const k = n.match(/src="([^"]+)"/)?.[1],
            f = n.match(/alt="([^"]*)"/)?.[1] || "";
          k &&
            ((o = o.replace(n, `{{IMAGE_${u}}}`)),
            i.push(
              e.jsx(
                "div",
                {
                  className: s.imageItem,
                  children: e.jsx(X, {
                    src: k,
                    alt: f,
                    preview: {
                      mask: e.jsxs(x, {
                        align: "center",
                        size: 0,
                        children: [e.jsx(Z, { style: { marginRight: 4 } }), " 预览"],
                      }),
                    },
                  }),
                },
                `img-${u}`,
              ),
            ),
            u++);
        }),
        o
          .split(/({{IMAGE_\d+}})/)
          .map((n, k) => {
            const f = n.match(/{{IMAGE_(\d+)}}/);
            return f
              ? i[parseInt(f[1])]
              : n.trim()
                ? e.jsx("div", { className: s.htmlText, dangerouslySetInnerHTML: { __html: n } }, `text-${k}`)
                : null;
          })
          .filter(Boolean)
      );
    },
    I = () => {
      W();
    },
    y = () => {
      ($(), I());
    },
    v = (t) => {
      (C(t), h(!0));
    },
    B = () => {
      (r(!c), m(!1));
    },
    S = () => {
      (m(!d), r(!1));
    },
    M = () => {
      (h(!1), C(null), r(!1), m(!1));
    },
    b = (t, i) => e.jsx(G, { data: t, onItemClick: i }),
    F = (t) =>
      t
        ? e.jsxs(x, {
            direction: "vertical",
            size: 16,
            className: "w-full",
            children: [
              e.jsxs("div", {
                className: s.listDetailHeader,
                children: [
                  e.jsx("i", { className: s.iconBack, onClick: M, "aria-label": "返回" }),
                  e.jsx("p", { className: s.listDetailTitle, children: t.title }),
                ],
              }),
              e.jsxs("div", {
                className: s.listDetailContent,
                children: [
                  e.jsx("div", {
                    className: s.listDetailContentInner,
                    children: typeof t.detail == "string" ? e.jsx("div", { children: T(t.detail) }) : t.detail,
                  }),
                  e.jsx(x, {
                    direction: "vertical",
                    size: 0,
                    children:
                      c || d
                        ? e.jsx("p", {
                            className: "text-[14px] text-[#B6B5BA]",
                            children: "若问题尚未解决，点击下方“我要反馈”，我们会持续跟进",
                          })
                        : e.jsxs(x, {
                            align: "center",
                            size: 16,
                            children: [
                              e.jsx(D, {
                                onClick: B,
                                checked: c,
                                icon: e.jsx("i", { className: g(s.iconLike, c && s.isChecked) }),
                                text: "已解决",
                                className: s.iconLikeText,
                              }),
                              e.jsx(D, {
                                onClick: S,
                                checked: d,
                                icon: e.jsx("i", { className: g(s.iconDisLike, d && s.isChecked) }),
                                text: "未解决",
                                className: s.iconLikeText,
                              }),
                            ],
                          }),
                  }),
                ],
              }),
            ],
          })
        : null,
    E = (t) => (a ? F(N) : b(t, v)),
    H = q.map((t) => ({ key: t.key, label: t.label, children: E(t.data) })),
    A = (t) => {
      (h(!1), C(null), r(!1), m(!1));
    };
  return e.jsx(z, {
    closeIcon: !0,
    contentClassName: s.faqContent,
    onModalCancel: I,
    footer: !1,
    title: "帮助反馈",
    children: e.jsxs("div", {
      className: s.faqContentWrapper,
      children: [
        e.jsx(w, { className: s.faqModalTab, items: H, onChange: A }),
        e.jsx("div", {
          className: s.faqFooter,
          children: e.jsx(R, { type: "primary", onClick: y, children: "我要反馈" }),
        }),
      ],
    }),
  });
}
export { Me as default };
