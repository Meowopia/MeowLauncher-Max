import { z as u, f as s } from "./tailwind-DQtP6n5j.js";
import { S as n } from "./index-CpGumliM.js";
const r = "selectCustom__8tygn",
  C = "selectCustomDropdown__A77Ub",
  e = { selectCustom: r, selectCustomDropdown: C },
  i = (t) => {
    const { popupMatchSelectWidth: o, placement: c, open: l, className: m, popupClassName: a } = t;
    return u.jsx(n, {
      ...t,
      open: l,
      status: t.error ? "error" : void 0,
      style: { width: t.block ? "100%" : t.width, ...t.style },
      className: s(e.selectCustom, m),
      popupClassName: s(e.selectCustomDropdown, a),
      popupMatchSelectWidth: o,
      placement: c,
    });
  };
export { i as S };
