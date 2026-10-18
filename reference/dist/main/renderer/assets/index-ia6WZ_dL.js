import { z as l, f as c } from "./tailwind-DQtP6n5j.js";
import { S as d } from "./index-WCnLFWUe.js";
const r = "inputSet__BJs4z",
  o = "isDisabled__1PieC",
  x = "isLarge__dqY9F",
  m = "isMiddle__UpK0i",
  S = "isSmall__OFrhQ",
  _ = "inputSetInput__rk7e1",
  f = "isError__hfPjt",
  h = "inputSetButton__zNhn5",
  b = "infoText__Ntazn",
  T = "errorText__QYA8g",
  g = "inputSetLabel__pFjtB",
  t = {
    inputSet: r,
    isDisabled: o,
    isLarge: x,
    isMiddle: m,
    isSmall: S,
    inputSetInput: _,
    isError: f,
    inputSetButton: h,
    infoText: b,
    errorText: T,
    inputSetLabel: g,
  },
  j = (e) => {
    const { maxLength: a, onChange: s } = e,
      u = (i) => {
        let n = i;
        (e.isQQ && ((n = n.replace(/[^0-9]/g, "")), n.startsWith("0") && (n = "")),
          (n = a ? n.slice(0, a) : n),
          s?.(n));
      };
    return l.jsxs(d, {
      direction: "vertical",
      size: 6,
      style: { width: "100%" },
      children: [
        e.errorText && l.jsx("p", { className: t.errorText, children: e.errorText }),
        l.jsxs("div", {
          className: c(
            t.inputSet,
            e.size === "large" && t.isLarge,
            e.size === "middle" && t.isMiddle,
            e.size === "small" && t.isSmall,
            e.className,
            e.disabled && t.isDisabled,
            e.type === "primary" && t.isPrimary,
            e.type === "default" && t.isDefault,
            e.error && t.isError,
          ),
          children: [
            e.label ? l.jsx("span", { className: t.inputSetLabel, children: e.label }) : null,
            l.jsx("input", {
              className: t.inputSetInput,
              readOnly: e.readOnly,
              value: e.value ?? e.defaultValue ?? "",
              onChange: (i) => u(i.target.value),
              onBlur: e.onBlur,
              onFocus: e.onFocus,
              onKeyDown: (i) => e.onKeyDown?.(i),
              onKeyUp: (i) => e.onKeyUp?.(i),
              type: e.inputType,
              placeholder: e.placeholder,
              defaultValue: e.defaultValue,
              disabled: e.disabled,
              maxLength: e.maxLength,
              spellCheck: !1,
            }),
            e.suffix,
            e.buttonText
              ? l.jsx("span", {
                  className: t.inputSetButton,
                  onClick: e.buttonDisabled ? void 0 : e.onButtonClick,
                  children: e.buttonText,
                })
              : null,
          ],
        }),
        e.infoText && l.jsx("p", { className: t.infoText, children: e.infoText }),
      ],
    });
  };
export { j as I };
