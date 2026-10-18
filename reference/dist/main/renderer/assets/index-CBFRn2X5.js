import { z as n, f as o } from "./tailwind-DQtP6n5j.js";
const L = "commonList__2Zjki",
  a = "isLinkItem__1LzEL",
  t = { commonList: L, isLinkItem: a };
function k({ data: m, onItemClick: i, className: c }) {
  const e = (s) => {
    i ? i(s) : s.onClick && s.onClick();
  };
  return n.jsx("ul", {
    className: o(t.commonList, c),
    children: m.map((s, l) =>
      n.jsx("li", { onClick: () => e(s), className: o(t.ListCustomItem, i && t.isLinkItem), children: s.title }, l),
    ),
  });
}
export { k as L };
