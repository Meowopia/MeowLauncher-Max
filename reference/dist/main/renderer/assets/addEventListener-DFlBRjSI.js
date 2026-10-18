import { m as o, c as d, bt as i } from "./tailwind-DQtP6n5j.js";
import { I as l } from "./index-CzrgshKH.js";
var f = {
    icon: {
      tag: "svg",
      attrs: { viewBox: "64 64 896 896", focusable: "false" },
      children: [
        {
          tag: "path",
          attrs: {
            d: "M724 218.3V141c0-6.7-7.7-10.4-12.9-6.3L260.3 486.8a31.86 31.86 0 000 50.3l450.8 352.1c5.3 4.1 12.9.4 12.9-6.3v-77.3c0-4.9-2.3-9.6-6.1-12.6l-360-281 360-281.1c3.8-3 6.1-7.7 6.1-12.6z",
          },
        },
      ],
    },
    name: "left",
    theme: "outlined",
  },
  v = function (n, t) {
    return o.createElement(l, d({}, n, { ref: t, icon: f }));
  },
  L = o.forwardRef(v);
function E(e, n, t, a) {
  var r = i.unstable_batchedUpdates
    ? function (c) {
        i.unstable_batchedUpdates(t, c);
      }
    : t;
  return (
    e != null && e.addEventListener && e.addEventListener(n, r, a),
    {
      remove: function () {
        e != null && e.removeEventListener && e.removeEventListener(n, r, a);
      },
    }
  );
}
export { L as R, E as a };
