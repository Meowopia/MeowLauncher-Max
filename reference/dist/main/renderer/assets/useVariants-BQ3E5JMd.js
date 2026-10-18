import { m as s, aZ as c, bs as V } from "./tailwind-DQtP6n5j.js";
import { V as m } from "./index-BbZvsS9U.js";
const v = (r, i, l = void 0) => {
  var t, e;
  const { variant: d, [r]: o } = s.useContext(c),
    a = s.useContext(m),
    u = o?.variant;
  let n;
  typeof i < "u"
    ? (n = i)
    : l === !1
      ? (n = "borderless")
      : (n = (e = (t = a ?? u) !== null && t !== void 0 ? t : d) !== null && e !== void 0 ? e : "outlined");
  const f = V.includes(n);
  return [n, f];
};
export { v as u };
