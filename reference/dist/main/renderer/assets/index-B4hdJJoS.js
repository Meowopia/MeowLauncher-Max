import { m as l, c as i, z as t, f as s } from "./tailwind-DQtP6n5j.js";
import { I as c } from "./index-CzrgshKH.js";
import { T as r } from "./index-Dr7TFaGR.js";
var m = {
    icon: {
      tag: "svg",
      attrs: { viewBox: "64 64 896 896", focusable: "false" },
      children: [
        {
          tag: "path",
          attrs: {
            d: "M765.7 486.8L314.9 134.7A7.97 7.97 0 00302 141v77.3c0 4.9 2.3 9.6 6.1 12.6l360 281.1-360 281.1c-3.9 3-6.1 7.7-6.1 12.6V883c0 6.7 7.7 10.4 12.9 6.3l450.8-352.1a31.96 31.96 0 000-50.4z",
          },
        },
      ],
    },
    name: "right",
    theme: "outlined",
  },
  h = function (o, e) {
    return l.createElement(c, i({}, o, { ref: e, icon: m }));
  },
  g = l.forwardRef(h);
const b = "tabTitle__z2jUc",
  f = "hasUpdate__P658r",
  T = "modalTab__oSwlu",
  v = "hasHolderOverflowHidden__EUH4e",
  u = "modalTabContent__2sLwU",
  _ = "modalTabMainContent__m3MyB",
  n = {
    tabTitle: b,
    hasUpdate: f,
    modalTab: T,
    hasHolderOverflowHidden: v,
    modalTabContent: u,
    modalTabMainContent: _,
  };
function M(a) {
  const o = a.items?.map((e) => {
    if (!e) return e;
    const d = e.hasUpdate;
    return { ...e, label: t.jsx("div", { className: s(n.tabTitle, d && n.hasUpdate), children: e.label }) };
  });
  return t.jsx(t.Fragment, {
    children: t.jsx(r, {
      items: o,
      defaultActiveKey: a.defaultActiveKey,
      activeKey: a.activeKey,
      onChange: a.onChange,
      className: s(n.modalTab, a.holderOverflowHidden && n.hasHolderOverflowHidden, a.className),
      tabPosition: "left",
    }),
  });
}
const w = (a) =>
  t.jsxs("div", {
    className: n.modalTabContent,
    children: [
      a.contentHeader,
      t.jsx("div", { className: n.modalTabMainContent, children: a.contentMain }),
      a.contentFooter,
    ],
  });
export { w as M, g as R, M as a };
