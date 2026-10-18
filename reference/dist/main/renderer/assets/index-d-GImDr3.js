import { m as w, z as e, f as d } from "./tailwind-DQtP6n5j.js";
import { B as N } from "./index-CzrgshKH.js";
/* empty css              */ import { S as p } from "./index-WCnLFWUe.js";
import { T as h } from "./index-Dr7TFaGR.js";
import { s as v } from "./index-Dhnq2tIe.js";
import "./index-7zMq70QV.js";
import "./context-Ban6dx9f.js";
const k = "browserContainer__bRiyV",
  z = "toolbar__fGRWO",
  y = "browserContent__4S20r",
  L = "buttonIcon__6zwWm",
  B = "disabled__vtiiY",
  I = "isBack__YXQ0m",
  E = "isForward__earuM",
  F = "isReload__16xdN",
  M = "isClose__cwit4",
  A = "isMinimize__3WlFm",
  S = "isMaximize__eAT-E",
  R = "isRestoresize__qkl9N",
  O = "isCopyLink__7sI1V",
  U = "isOpenBrowser__Hf6-O",
  W = "buttonItem__-16-2",
  Y = "browserTabs__MSeNk",
  G = "tabIcon__c57Jc",
  q = "tabLabelContainer__rkD8n",
  D = "tabLabelBox__Y6LgT",
  K = "iconError__zuthz",
  V = "errorTitle__EIkA9",
  H = "messageText__3Ci9j",
  J = "iconLoading__YKcq7",
  s = {
    browserContainer: k,
    toolbar: z,
    browserContent: y,
    buttonIcon: L,
    disabled: B,
    isBack: I,
    isForward: E,
    isReload: F,
    isClose: M,
    isMinimize: A,
    isMaximize: S,
    isRestoresize: R,
    isCopyLink: O,
    isOpenBrowser: U,
    buttonItem: W,
    browserTabs: Y,
    tabIcon: G,
    tabLabelContainer: q,
    tabLabelBox: D,
    iconError: K,
    errorTitle: V,
    messageText: H,
    iconLoading: J,
  },
  Q = () => {
    const [n, c] = w.useState([]),
      [r, t] = w.useState(""),
      { api: a } = window,
      g = async (o) => {
        (await a.setActiveTab(o), t(o));
      },
      T = async (o) => {
        (await a.closeTab(o), m());
      },
      m = async () => {
        c(await a.getTabs());
        const o = await a.getActiveTab();
        o && t(o);
      },
      _ = async () => {
        r && (await a.reload(r));
      },
      C = async () => {
        r && (await a.goBack(r));
      },
      j = async () => {
        r && (await a.goForward(r));
      },
      f = () => {
        (a.onTabActivated(async (o) => {
          (console.log("onTabActivated"), t(o));
        }),
          a.onTabClosed(() => {
            (console.log("onTabClosed"), m());
          }),
          a.onTabNavigationUpdated(() => {
            (console.log("onTabNavigationUpdated"), m());
          }),
          a.onTabTitleUpdated(() => {
            (console.log("onTabTitleUpdated"), m());
          }),
          a.onTabStartLoading((o) => {
            (console.log("onTabStartLoading", o),
              n.find((i) => i.id === o) && c(n.map((i) => (i.id === o ? { ...i, loading: !0 } : i))));
          }),
          a.onTabFinishedLoading((o) => {
            (console.log("onTabFinishedLoading", o),
              n.find((i) => i.id === o) && c(n.map((i) => (i.id === o ? { ...i, loading: !1 } : i))));
          }),
          a.onTabLoadError((o, b, i) => {
            (console.log("onTabLoadError", o),
              n.find((x) => x.id === o) &&
                c(n.map((x) => (x.id === o ? { ...x, error: { code: b, description: i } } : x))));
          }),
          a.onTabFaviconUpdated((o, b) => {
            (console.log("onTabFaviconUpdated", o, b), c((i) => i.map((l) => (l.id === o ? { ...l, favicon: b } : l))));
          }));
      },
      u = w.useMemo(() => n.find((o) => o.id === r) || null, [n, r]);
    return (
      console.log("browserState", { tabs: n, curActiveTab: u }),
      {
        tabs: n,
        curActiveTab: u,
        closeTab: T,
        setActiveTab: g,
        updateTabs: m,
        reload: _,
        goBack: C,
        goForward: j,
        listenBrowserEvent: f,
      }
    );
  },
  X = ({ src: n, alt: c }) => {
    const [r, t] = w.useState(!1);
    return r
      ? null
      : e.jsx("span", { className: s.tabIcon, children: e.jsx("img", { src: n, alt: c, onError: () => t(!0) }) });
  },
  ns = () => {
    const [n, c] = w.useState(!1),
      {
        tabs: r,
        curActiveTab: t,
        closeTab: a,
        setActiveTab: g,
        reload: T,
        goBack: m,
        goForward: _,
        updateTabs: C,
        listenBrowserEvent: j,
      } = Q(),
      f = () => {
        (j(), C());
      };
    w.useEffect(() => {
      f();
    }, []);
    const u = (i, l) => {
        l === "remove" && a(i);
      },
      o = (i) => {
        if (i) {
          const l = r.find((x) => x.id === i);
          l && g(l.id);
        }
      },
      b = () =>
        r.map((i) => ({
          key: i.id,
          label: e.jsxs("div", {
            className: s.tabLabelContainer,
            title: i.title,
            children: [
              i.favicon && e.jsx(X, { src: i.favicon, alt: i.title }),
              e.jsx("div", {
                className: s.tabLabelBox,
                children: e.jsx("span", { className: "label-text", children: i.title }),
              }),
            ],
          }),
          closable: !0,
        }));
    return e.jsxs("div", {
      className: s.browserContainer,
      children: [
        e.jsxs("div", {
          className: s.toolbar,
          children: [
            e.jsxs(p, {
              align: "center",
              size: 16,
              children: [
                e.jsx("i", { className: d(s.buttonIcon, s.isBack, t?.canGoBack ? "" : s.disabled), onClick: m }),
                e.jsx("i", { className: d(s.buttonIcon, s.isForward, t?.canGoForward ? "" : s.disabled), onClick: _ }),
                e.jsx("i", { className: d(s.buttonIcon, s.isReload), onClick: T }),
              ],
            }),
            e.jsx(h, {
              type: "editable-card",
              onChange: o,
              activeKey: t?.id || void 0,
              onEdit: u,
              items: b(),
              hideAdd: !0,
              size: "small",
              className: s.browserTabs,
            }),
            e.jsxs(p, {
              align: "center",
              size: 16,
              className: s.buttonItem,
              children: [
                e.jsx("i", {
                  className: d(s.buttonIcon, s.isOpenBrowser),
                  onClick: () => window.api.openWithDefaultBrowser(t?.url || ""),
                }),
                e.jsx("i", {
                  className: d(s.buttonIcon, s.isCopyLink),
                  onClick: async () => {
                    try {
                      (await navigator.clipboard.writeText(t?.url || ""),
                        v.success({ content: "复制成功", style: { marginTop: "-8px" }, className: "c-antd-message" }));
                    } catch {
                      v.error({ content: "复制失败", style: { marginTop: "-8px" }, className: "c-antd-message" });
                    }
                  },
                }),
              ],
            }),
            e.jsxs(p, {
              align: "center",
              size: 16,
              className: s.buttonItem,
              children: [
                e.jsx("i", { className: d(s.buttonIcon, s.isMinimize), onClick: () => window.api.minimize() }),
                n
                  ? e.jsx("i", {
                      className: d(s.buttonIcon, s.isRestoresize),
                      onClick: async () => {
                        (await window.api.unmaximize(), c(!1));
                      },
                    })
                  : e.jsx("i", {
                      className: d(s.buttonIcon, s.isMaximize),
                      onClick: async () => {
                        (await window.api.maximize(), c(!0));
                      },
                    }),
                e.jsx("i", { className: d(s.buttonIcon, s.isClose), onClick: () => window.api.close() }),
              ],
            }),
          ],
        }),
        e.jsxs("div", {
          className: s.browserContent,
          children: [
            t?.isLoading
              ? e.jsxs(p, {
                  direction: "vertical",
                  size: 8,
                  align: "center",
                  children: [
                    e.jsx("i", { className: s.iconLoading }),
                    e.jsx("span", { className: s.messageText, children: "页面加载中..." }),
                  ],
                })
              : null,
            t?.error
              ? e.jsxs(p, {
                  direction: "vertical",
                  size: 24,
                  align: "center",
                  children: [
                    e.jsx("i", { className: s.iconError }),
                    e.jsxs(p, {
                      direction: "vertical",
                      size: 40,
                      align: "center",
                      children: [
                        e.jsxs(p, {
                          direction: "vertical",
                          size: 16,
                          align: "center",
                          children: [
                            e.jsx("h3", { className: s.errorTitle, children: "页面加载失败，请重试" }),
                            e.jsx("p", { className: s.messageText, children: t.error.description }),
                          ],
                        }),
                        e.jsx(N, { type: "primary", onClick: T, children: "重新加载" }),
                      ],
                    }),
                  ],
                })
              : null,
          ],
        }),
      ],
    });
  };
export { ns as default };
