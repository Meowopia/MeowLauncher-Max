import {
  u as m,
  b0 as Pr,
  r as Or,
  R as g,
  m as b,
  f as S,
  j as Ir,
  e as L,
  c as vr,
  _ as or,
  k as jr,
  o as mr,
  t as Kr,
  n as qr,
  D as Ur,
  x as Vr,
} from "./tailwind-DQtP6n5j.js";
import { u as Xr, o as Qr, f as Jr, a as Yr } from "./index-CzrgshKH.js";
import { n as Zr, d as kr, C as $r } from "./index-BbZvsS9U.js";
import { a as Cr, g as re } from "./index-CpGumliM.js";
import { m as pr, g as Wr, a as ee, u as oe } from "./index-WCnLFWUe.js";
import { u as ae } from "./useVariants-BQ3E5JMd.js";
function zr(r) {
  return pr(r, { inputAffixPadding: r.paddingXXS });
}
const Fr = (r) => {
    const {
        controlHeight: e,
        fontSize: o,
        lineHeight: a,
        lineWidth: t,
        controlHeightSM: c,
        controlHeightLG: u,
        fontSizeLG: d,
        lineHeightLG: w,
        paddingSM: E,
        controlPaddingHorizontalSM: y,
        controlPaddingHorizontal: O,
        colorFillAlter: q,
        colorPrimaryHover: Y,
        colorPrimary: _,
        controlOutlineWidth: I,
        controlOutline: U,
        colorErrorOutline: T,
        colorWarningOutline: v,
        colorBgContainer: M,
        inputFontSize: D,
        inputFontSizeLG: R,
        inputFontSizeSM: i,
      } = r,
      n = D || o,
      j = i || n,
      x = R || d,
      h = Math.round(((e - n * a) / 2) * 10) / 10 - t,
      A = Math.round(((c - j * a) / 2) * 10) / 10 - t,
      V = Math.ceil(((u - x * w) / 2) * 10) / 10 - t;
    return {
      paddingBlock: Math.max(h, 0),
      paddingBlockSM: Math.max(A, 0),
      paddingBlockLG: Math.max(V, 0),
      paddingInline: E - t,
      paddingInlineSM: y - t,
      paddingInlineLG: O - t,
      addonBg: q,
      activeBorderColor: _,
      hoverBorderColor: Y,
      activeShadow: `0 0 0 ${I}px ${U}`,
      errorActiveShadow: `0 0 0 ${I}px ${T}`,
      warningActiveShadow: `0 0 0 ${I}px ${v}`,
      hoverBg: M,
      activeBg: M,
      inputFontSize: n,
      inputFontSizeLG: x,
      inputFontSizeSM: j,
    };
  },
  te = (r) => ({ borderColor: r.hoverBorderColor, backgroundColor: r.hoverBg }),
  hr = (r) => ({
    color: r.colorTextDisabled,
    backgroundColor: r.colorBgContainerDisabled,
    borderColor: r.colorBorder,
    boxShadow: "none",
    cursor: "not-allowed",
    opacity: 1,
    "input[disabled], textarea[disabled]": { cursor: "not-allowed" },
    "&:hover:not([disabled])": Object.assign(
      {},
      te(pr(r, { hoverBorderColor: r.colorBorder, hoverBg: r.colorBgContainerDisabled })),
    ),
  }),
  Tr = (r, e) => ({
    background: r.colorBgContainer,
    borderWidth: r.lineWidth,
    borderStyle: r.lineType,
    borderColor: e.borderColor,
    "&:hover": { borderColor: e.hoverBorderColor, backgroundColor: r.hoverBg },
    "&:focus, &:focus-within": {
      borderColor: e.activeBorderColor,
      boxShadow: e.activeShadow,
      outline: 0,
      backgroundColor: r.activeBg,
    },
  }),
  Sr = (r, e) => ({
    [`&${r.componentCls}-status-${e.status}:not(${r.componentCls}-disabled)`]: Object.assign(
      Object.assign({}, Tr(r, e)),
      { [`${r.componentCls}-prefix, ${r.componentCls}-suffix`]: { color: e.affixColor } },
    ),
    [`&${r.componentCls}-status-${e.status}${r.componentCls}-disabled`]: { borderColor: e.borderColor },
  }),
  ne = (r, e) => ({
    "&-outlined": Object.assign(
      Object.assign(
        Object.assign(
          Object.assign(
            Object.assign(
              {},
              Tr(r, {
                borderColor: r.colorBorder,
                hoverBorderColor: r.hoverBorderColor,
                activeBorderColor: r.activeBorderColor,
                activeShadow: r.activeShadow,
              }),
            ),
            { [`&${r.componentCls}-disabled, &[disabled]`]: Object.assign({}, hr(r)) },
          ),
          Sr(r, {
            status: "error",
            borderColor: r.colorError,
            hoverBorderColor: r.colorErrorBorderHover,
            activeBorderColor: r.colorError,
            activeShadow: r.errorActiveShadow,
            affixColor: r.colorError,
          }),
        ),
        Sr(r, {
          status: "warning",
          borderColor: r.colorWarning,
          hoverBorderColor: r.colorWarningBorderHover,
          activeBorderColor: r.colorWarning,
          activeShadow: r.warningActiveShadow,
          affixColor: r.colorWarning,
        }),
      ),
      e,
    ),
  }),
  xr = (r, e) => ({
    [`&${r.componentCls}-group-wrapper-status-${e.status}`]: {
      [`${r.componentCls}-group-addon`]: { borderColor: e.addonBorderColor, color: e.addonColor },
    },
  }),
  le = (r) => ({
    "&-outlined": Object.assign(
      Object.assign(
        Object.assign(
          {
            [`${r.componentCls}-group`]: {
              "&-addon": { background: r.addonBg, border: `${m(r.lineWidth)} ${r.lineType} ${r.colorBorder}` },
              "&-addon:first-child": { borderInlineEnd: 0 },
              "&-addon:last-child": { borderInlineStart: 0 },
            },
          },
          xr(r, { status: "error", addonBorderColor: r.colorError, addonColor: r.colorErrorText }),
        ),
        xr(r, { status: "warning", addonBorderColor: r.colorWarning, addonColor: r.colorWarningText }),
      ),
      {
        [`&${r.componentCls}-group-wrapper-disabled`]: { [`${r.componentCls}-group-addon`]: Object.assign({}, hr(r)) },
      },
    ),
  }),
  ie = (r, e) => {
    const { componentCls: o } = r;
    return {
      "&-borderless": Object.assign(
        {
          background: "transparent",
          border: "none",
          "&:focus, &:focus-within": { outline: "none" },
          [`&${o}-disabled, &[disabled]`]: { color: r.colorTextDisabled, cursor: "not-allowed" },
          [`&${o}-status-error`]: { "&, & input, & textarea": { color: r.colorError } },
          [`&${o}-status-warning`]: { "&, & input, & textarea": { color: r.colorWarning } },
        },
        e,
      ),
    };
  },
  Ar = (r, e) => {
    var o;
    return {
      background: e.bg,
      borderWidth: r.lineWidth,
      borderStyle: r.lineType,
      borderColor: "transparent",
      "input&, & input, textarea&, & textarea": { color: (o = e?.inputColor) !== null && o !== void 0 ? o : "unset" },
      "&:hover": { background: e.hoverBg },
      "&:focus, &:focus-within": { outline: 0, borderColor: e.activeBorderColor, backgroundColor: r.activeBg },
    };
  },
  yr = (r, e) => ({
    [`&${r.componentCls}-status-${e.status}:not(${r.componentCls}-disabled)`]: Object.assign(
      Object.assign({}, Ar(r, e)),
      { [`${r.componentCls}-prefix, ${r.componentCls}-suffix`]: { color: e.affixColor } },
    ),
  }),
  se = (r, e) => ({
    "&-filled": Object.assign(
      Object.assign(
        Object.assign(
          Object.assign(
            Object.assign(
              {},
              Ar(r, { bg: r.colorFillTertiary, hoverBg: r.colorFillSecondary, activeBorderColor: r.activeBorderColor }),
            ),
            { [`&${r.componentCls}-disabled, &[disabled]`]: Object.assign({}, hr(r)) },
          ),
          yr(r, {
            status: "error",
            bg: r.colorErrorBg,
            hoverBg: r.colorErrorBgHover,
            activeBorderColor: r.colorError,
            inputColor: r.colorErrorText,
            affixColor: r.colorError,
          }),
        ),
        yr(r, {
          status: "warning",
          bg: r.colorWarningBg,
          hoverBg: r.colorWarningBgHover,
          activeBorderColor: r.colorWarning,
          inputColor: r.colorWarningText,
          affixColor: r.colorWarning,
        }),
      ),
      e,
    ),
  }),
  wr = (r, e) => ({
    [`&${r.componentCls}-group-wrapper-status-${e.status}`]: {
      [`${r.componentCls}-group-addon`]: { background: e.addonBg, color: e.addonColor },
    },
  }),
  de = (r) => ({
    "&-filled": Object.assign(
      Object.assign(
        Object.assign(
          {
            [`${r.componentCls}-group-addon`]: {
              background: r.colorFillTertiary,
              "&:last-child": { position: "static" },
            },
          },
          wr(r, { status: "error", addonBg: r.colorErrorBg, addonColor: r.colorErrorText }),
        ),
        wr(r, { status: "warning", addonBg: r.colorWarningBg, addonColor: r.colorWarningText }),
      ),
      {
        [`&${r.componentCls}-group-wrapper-disabled`]: {
          [`${r.componentCls}-group`]: {
            "&-addon": { background: r.colorFillTertiary, color: r.colorTextDisabled },
            "&-addon:first-child": {
              borderInlineStart: `${m(r.lineWidth)} ${r.lineType} ${r.colorBorder}`,
              borderTop: `${m(r.lineWidth)} ${r.lineType} ${r.colorBorder}`,
              borderBottom: `${m(r.lineWidth)} ${r.lineType} ${r.colorBorder}`,
            },
            "&-addon:last-child": {
              borderInlineEnd: `${m(r.lineWidth)} ${r.lineType} ${r.colorBorder}`,
              borderTop: `${m(r.lineWidth)} ${r.lineType} ${r.colorBorder}`,
              borderBottom: `${m(r.lineWidth)} ${r.lineType} ${r.colorBorder}`,
            },
          },
        },
      },
    ),
  }),
  Hr = (r, e) => ({
    background: r.colorBgContainer,
    borderWidth: `${m(r.lineWidth)} 0`,
    borderStyle: `${r.lineType} none`,
    borderColor: `transparent transparent ${e.borderColor} transparent`,
    borderRadius: 0,
    "&:hover": { borderColor: `transparent transparent ${e.borderColor} transparent`, backgroundColor: r.hoverBg },
    "&:focus, &:focus-within": {
      borderColor: `transparent transparent ${e.activeBorderColor} transparent`,
      outline: 0,
      backgroundColor: r.activeBg,
    },
  }),
  Er = (r, e) => ({
    [`&${r.componentCls}-status-${e.status}:not(${r.componentCls}-disabled)`]: Object.assign(
      Object.assign({}, Hr(r, e)),
      { [`${r.componentCls}-prefix, ${r.componentCls}-suffix`]: { color: e.affixColor } },
    ),
    [`&${r.componentCls}-status-${e.status}${r.componentCls}-disabled`]: {
      borderColor: `transparent transparent ${e.borderColor} transparent`,
    },
  }),
  ce = (r, e) => ({
    "&-underlined": Object.assign(
      Object.assign(
        Object.assign(
          Object.assign(
            Object.assign(
              {},
              Hr(r, {
                borderColor: r.colorBorder,
                hoverBorderColor: r.hoverBorderColor,
                activeBorderColor: r.activeBorderColor,
                activeShadow: r.activeShadow,
              }),
            ),
            {
              [`&${r.componentCls}-disabled, &[disabled]`]: {
                color: r.colorTextDisabled,
                boxShadow: "none",
                cursor: "not-allowed",
                "&:hover": { borderColor: `transparent transparent ${r.colorBorder} transparent` },
              },
              "input[disabled], textarea[disabled]": { cursor: "not-allowed" },
            },
          ),
          Er(r, {
            status: "error",
            borderColor: r.colorError,
            hoverBorderColor: r.colorErrorBorderHover,
            activeBorderColor: r.colorError,
            activeShadow: r.errorActiveShadow,
            affixColor: r.colorError,
          }),
        ),
        Er(r, {
          status: "warning",
          borderColor: r.colorWarning,
          hoverBorderColor: r.colorWarningBorderHover,
          activeBorderColor: r.colorWarning,
          activeShadow: r.warningActiveShadow,
          affixColor: r.colorWarning,
        }),
      ),
      e,
    ),
  }),
  ue = (r) => ({
    "&::-moz-placeholder": { opacity: 1 },
    "&::placeholder": { color: r, userSelect: "none" },
    "&:placeholder-shown": { textOverflow: "ellipsis" },
  }),
  Nr = (r) => {
    const { paddingBlockLG: e, lineHeightLG: o, borderRadiusLG: a, paddingInlineLG: t } = r;
    return { padding: `${m(e)} ${m(t)}`, fontSize: r.inputFontSizeLG, lineHeight: o, borderRadius: a };
  },
  _r = (r) => ({
    padding: `${m(r.paddingBlockSM)} ${m(r.paddingInlineSM)}`,
    fontSize: r.inputFontSizeSM,
    borderRadius: r.borderRadiusSM,
  }),
  Mr = (r) =>
    Object.assign(
      Object.assign(
        {
          position: "relative",
          display: "inline-block",
          width: "100%",
          minWidth: 0,
          padding: `${m(r.paddingBlock)} ${m(r.paddingInline)}`,
          color: r.colorText,
          fontSize: r.inputFontSize,
          lineHeight: r.lineHeight,
          borderRadius: r.borderRadius,
          transition: `all ${r.motionDurationMid}`,
        },
        ue(r.colorTextPlaceholder),
      ),
      {
        "&-lg": Object.assign({}, Nr(r)),
        "&-sm": Object.assign({}, _r(r)),
        "&-rtl, &-textarea-rtl": { direction: "rtl" },
      },
    ),
  ge = (r) => {
    const { componentCls: e, antCls: o } = r;
    return {
      position: "relative",
      display: "table",
      width: "100%",
      borderCollapse: "separate",
      borderSpacing: 0,
      "&[class*='col-']": { paddingInlineEnd: r.paddingXS, "&:last-child": { paddingInlineEnd: 0 } },
      [`&-lg ${e}, &-lg > ${e}-group-addon`]: Object.assign({}, Nr(r)),
      [`&-sm ${e}, &-sm > ${e}-group-addon`]: Object.assign({}, _r(r)),
      [`&-lg ${o}-select-single ${o}-select-selector`]: { height: r.controlHeightLG },
      [`&-sm ${o}-select-single ${o}-select-selector`]: { height: r.controlHeightSM },
      [`> ${e}`]: { display: "table-cell", "&:not(:first-child):not(:last-child)": { borderRadius: 0 } },
      [`${e}-group`]: {
        "&-addon, &-wrap": {
          display: "table-cell",
          width: 1,
          whiteSpace: "nowrap",
          verticalAlign: "middle",
          "&:not(:first-child):not(:last-child)": { borderRadius: 0 },
        },
        "&-wrap > *": { display: "block !important" },
        "&-addon": {
          position: "relative",
          padding: `0 ${m(r.paddingInline)}`,
          color: r.colorText,
          fontWeight: "normal",
          fontSize: r.inputFontSize,
          textAlign: "center",
          borderRadius: r.borderRadius,
          transition: `all ${r.motionDurationSlow}`,
          lineHeight: 1,
          [`${o}-select`]: {
            margin: `${m(r.calc(r.paddingBlock).add(1).mul(-1).equal())} ${m(r.calc(r.paddingInline).mul(-1).equal())}`,
            [`&${o}-select-single:not(${o}-select-customize-input):not(${o}-pagination-size-changer)`]: {
              [`${o}-select-selector`]: {
                backgroundColor: "inherit",
                border: `${m(r.lineWidth)} ${r.lineType} transparent`,
                boxShadow: "none",
              },
            },
          },
          [`${o}-cascader-picker`]: {
            margin: `-9px ${m(r.calc(r.paddingInline).mul(-1).equal())}`,
            backgroundColor: "transparent",
            [`${o}-cascader-input`]: { textAlign: "start", border: 0, boxShadow: "none" },
          },
        },
      },
      [e]: {
        width: "100%",
        marginBottom: 0,
        textAlign: "inherit",
        "&:focus": { zIndex: 1, borderInlineEndWidth: 1 },
        "&:hover": { zIndex: 1, borderInlineEndWidth: 1, [`${e}-search-with-button &`]: { zIndex: 0 } },
      },
      [`> ${e}:first-child, ${e}-group-addon:first-child`]: {
        borderStartEndRadius: 0,
        borderEndEndRadius: 0,
        [`${o}-select ${o}-select-selector`]: { borderStartEndRadius: 0, borderEndEndRadius: 0 },
      },
      [`> ${e}-affix-wrapper`]: {
        [`&:not(:first-child) ${e}`]: { borderStartStartRadius: 0, borderEndStartRadius: 0 },
        [`&:not(:last-child) ${e}`]: { borderStartEndRadius: 0, borderEndEndRadius: 0 },
      },
      [`> ${e}:last-child, ${e}-group-addon:last-child`]: {
        borderStartStartRadius: 0,
        borderEndStartRadius: 0,
        [`${o}-select ${o}-select-selector`]: { borderStartStartRadius: 0, borderEndStartRadius: 0 },
      },
      [`${e}-affix-wrapper`]: {
        "&:not(:last-child)": {
          borderStartEndRadius: 0,
          borderEndEndRadius: 0,
          [`${e}-search &`]: { borderStartStartRadius: r.borderRadius, borderEndStartRadius: r.borderRadius },
        },
        [`&:not(:first-child), ${e}-search &:not(:first-child)`]: {
          borderStartStartRadius: 0,
          borderEndStartRadius: 0,
        },
      },
      [`&${e}-group-compact`]: Object.assign(Object.assign({ display: "block" }, Pr()), {
        [`${e}-group-addon, ${e}-group-wrap, > ${e}`]: {
          "&:not(:first-child):not(:last-child)": {
            borderInlineEndWidth: r.lineWidth,
            "&:hover, &:focus": { zIndex: 1 },
          },
        },
        "& > *": { display: "inline-flex", float: "none", verticalAlign: "top", borderRadius: 0 },
        [`
        & > ${e}-affix-wrapper,
        & > ${e}-number-affix-wrapper,
        & > ${o}-picker-range
      `]: { display: "inline-flex" },
        "& > *:not(:last-child)": {
          marginInlineEnd: r.calc(r.lineWidth).mul(-1).equal(),
          borderInlineEndWidth: r.lineWidth,
        },
        [e]: { float: "none" },
        [`& > ${o}-select > ${o}-select-selector,
      & > ${o}-select-auto-complete ${e},
      & > ${o}-cascader-picker ${e},
      & > ${e}-group-wrapper ${e}`]: {
          borderInlineEndWidth: r.lineWidth,
          borderRadius: 0,
          "&:hover, &:focus": { zIndex: 1 },
        },
        [`& > ${o}-select-focused`]: { zIndex: 1 },
        [`& > ${o}-select > ${o}-select-arrow`]: { zIndex: 1 },
        [`& > *:first-child,
      & > ${o}-select:first-child > ${o}-select-selector,
      & > ${o}-select-auto-complete:first-child ${e},
      & > ${o}-cascader-picker:first-child ${e}`]: {
          borderStartStartRadius: r.borderRadius,
          borderEndStartRadius: r.borderRadius,
        },
        [`& > *:last-child,
      & > ${o}-select:last-child > ${o}-select-selector,
      & > ${o}-cascader-picker:last-child ${e},
      & > ${o}-cascader-picker-focused:last-child ${e}`]: {
          borderInlineEndWidth: r.lineWidth,
          borderStartEndRadius: r.borderRadius,
          borderEndEndRadius: r.borderRadius,
        },
        [`& > ${o}-select-auto-complete ${e}`]: { verticalAlign: "top" },
        [`${e}-group-wrapper + ${e}-group-wrapper`]: {
          marginInlineStart: r.calc(r.lineWidth).mul(-1).equal(),
          [`${e}-affix-wrapper`]: { borderRadius: 0 },
        },
        [`${e}-group-wrapper:not(:last-child)`]: {
          [`&${e}-search > ${e}-group`]: {
            [`& > ${e}-group-addon > ${e}-search-button`]: { borderRadius: 0 },
            [`& > ${e}`]: {
              borderStartStartRadius: r.borderRadius,
              borderStartEndRadius: 0,
              borderEndEndRadius: 0,
              borderEndStartRadius: r.borderRadius,
            },
          },
        },
      }),
    };
  },
  fe = (r) => {
    const { componentCls: e, controlHeightSM: o, lineWidth: a, calc: t } = r,
      u = t(o).sub(t(a).mul(2)).sub(16).div(2).equal();
    return {
      [e]: Object.assign(
        Object.assign(
          Object.assign(
            Object.assign(Object.assign(Object.assign(Object.assign({}, Or(r)), Mr(r)), ne(r)), se(r)),
            ie(r),
          ),
          ce(r),
        ),
        {
          '&[type="color"]': {
            height: r.controlHeight,
            [`&${e}-lg`]: { height: r.controlHeightLG },
            [`&${e}-sm`]: { height: o, paddingTop: u, paddingBottom: u },
          },
          '&[type="search"]::-webkit-search-cancel-button, &[type="search"]::-webkit-search-decoration': {
            appearance: "none",
          },
        },
      ),
    };
  },
  pe = (r) => {
    const { componentCls: e } = r;
    return {
      [`${e}-clear-icon`]: {
        margin: 0,
        padding: 0,
        lineHeight: 0,
        color: r.colorTextQuaternary,
        fontSize: r.fontSizeIcon,
        verticalAlign: -1,
        cursor: "pointer",
        transition: `color ${r.motionDurationSlow}`,
        border: "none",
        outline: "none",
        backgroundColor: "transparent",
        "&:hover": { color: r.colorIcon },
        "&:active": { color: r.colorText },
        "&-hidden": { visibility: "hidden" },
        "&-has-suffix": { margin: `0 ${m(r.inputAffixPadding)}` },
      },
    };
  },
  be = (r) => {
    const {
        componentCls: e,
        inputAffixPadding: o,
        colorTextDescription: a,
        motionDurationSlow: t,
        colorIcon: c,
        colorIconHover: u,
        iconCls: d,
      } = r,
      w = `${e}-affix-wrapper`,
      E = `${e}-affix-wrapper-disabled`;
    return {
      [w]: Object.assign(
        Object.assign(
          Object.assign(Object.assign({}, Mr(r)), {
            display: "inline-flex",
            [`&:not(${e}-disabled):hover`]: { zIndex: 1, [`${e}-search-with-button &`]: { zIndex: 0 } },
            "&-focused, &:focus": { zIndex: 1 },
            [`> input${e}`]: { padding: 0 },
            [`> input${e}, > textarea${e}`]: {
              fontSize: "inherit",
              border: "none",
              borderRadius: 0,
              outline: "none",
              background: "transparent",
              color: "inherit",
              "&::-ms-reveal": { display: "none" },
              "&:focus": { boxShadow: "none !important" },
            },
            "&::before": { display: "inline-block", width: 0, visibility: "hidden", content: '"\\a0"' },
            [e]: {
              "&-prefix, &-suffix": {
                display: "flex",
                flex: "none",
                alignItems: "center",
                "> *:not(:last-child)": { marginInlineEnd: r.paddingXS },
              },
              "&-show-count-suffix": { color: a, direction: "ltr" },
              "&-show-count-has-suffix": { marginInlineEnd: r.paddingXXS },
              "&-prefix": { marginInlineEnd: o },
              "&-suffix": { marginInlineStart: o },
            },
          }),
          pe(r),
        ),
        {
          [`${d}${e}-password-icon`]: { color: c, cursor: "pointer", transition: `all ${t}`, "&:hover": { color: u } },
        },
      ),
      [`${e}-underlined`]: { borderRadius: 0 },
      [E]: { [`${d}${e}-password-icon`]: { color: c, cursor: "not-allowed", "&:hover": { color: c } } },
    };
  },
  me = (r) => {
    const { componentCls: e, borderRadiusLG: o, borderRadiusSM: a } = r;
    return {
      [`${e}-group`]: Object.assign(Object.assign(Object.assign({}, Or(r)), ge(r)), {
        "&-rtl": { direction: "rtl" },
        "&-wrapper": Object.assign(
          Object.assign(
            Object.assign(
              {
                display: "inline-block",
                width: "100%",
                textAlign: "start",
                verticalAlign: "top",
                "&-rtl": { direction: "rtl" },
                "&-lg": { [`${e}-group-addon`]: { borderRadius: o, fontSize: r.inputFontSizeLG } },
                "&-sm": { [`${e}-group-addon`]: { borderRadius: a } },
              },
              le(r),
            ),
            de(r),
          ),
          {
            [`&:not(${e}-compact-first-item):not(${e}-compact-last-item)${e}-compact-item`]: {
              [`${e}, ${e}-group-addon`]: { borderRadius: 0 },
            },
            [`&:not(${e}-compact-last-item)${e}-compact-first-item`]: {
              [`${e}, ${e}-group-addon`]: { borderStartEndRadius: 0, borderEndEndRadius: 0 },
            },
            [`&:not(${e}-compact-first-item)${e}-compact-last-item`]: {
              [`${e}, ${e}-group-addon`]: { borderStartStartRadius: 0, borderEndStartRadius: 0 },
            },
            [`&:not(${e}-compact-last-item)${e}-compact-item`]: {
              [`${e}-affix-wrapper`]: { borderStartEndRadius: 0, borderEndEndRadius: 0 },
            },
            [`&:not(${e}-compact-first-item)${e}-compact-item`]: {
              [`${e}-affix-wrapper`]: { borderStartStartRadius: 0, borderEndStartRadius: 0 },
            },
          },
        ),
      }),
    };
  },
  ve = (r) => {
    const { componentCls: e, antCls: o } = r,
      a = `${e}-search`;
    return {
      [a]: {
        [e]: {
          "&:not([disabled]):hover, &:not([disabled]):focus": {
            [`+ ${e}-group-addon ${a}-button:not(${o}-btn-color-primary):not(${o}-btn-variant-text)`]: {
              borderInlineStartColor: r.colorPrimaryHover,
            },
          },
        },
        [`${e}-affix-wrapper`]: { height: r.controlHeight, borderRadius: 0 },
        [`${e}-lg`]: { lineHeight: r.calc(r.lineHeightLG).sub(2e-4).equal() },
        [`> ${e}-group`]: {
          [`> ${e}-group-addon:last-child`]: {
            insetInlineStart: -1,
            padding: 0,
            border: 0,
            [`${a}-button`]: {
              marginInlineEnd: -1,
              borderStartStartRadius: 0,
              borderEndStartRadius: 0,
              boxShadow: "none",
            },
            [`${a}-button:not(${o}-btn-color-primary)`]: {
              color: r.colorTextDescription,
              "&:not([disabled]):hover": { color: r.colorPrimaryHover },
              "&:active": { color: r.colorPrimaryActive },
              [`&${o}-btn-loading::before`]: { inset: 0 },
            },
          },
        },
        [`${a}-button`]: { height: r.controlHeight, "&:hover, &:focus": { zIndex: 1 } },
        "&-large": { [`${e}-affix-wrapper, ${a}-button`]: { height: r.controlHeightLG } },
        "&-small": { [`${e}-affix-wrapper, ${a}-button`]: { height: r.controlHeightSM } },
        "&-rtl": { direction: "rtl" },
        [`&${e}-compact-item`]: {
          [`&:not(${e}-compact-last-item)`]: {
            [`${e}-group-addon`]: {
              [`${e}-search-button`]: { marginInlineEnd: r.calc(r.lineWidth).mul(-1).equal(), borderRadius: 0 },
            },
          },
          [`&:not(${e}-compact-first-item)`]: { [`${e},${e}-affix-wrapper`]: { borderRadius: 0 } },
          [`> ${e}-group-addon ${e}-search-button,
        > ${e},
        ${e}-affix-wrapper`]: { "&:hover, &:focus, &:active": { zIndex: 2 } },
          [`> ${e}-affix-wrapper-focused`]: { zIndex: 2 },
        },
      },
    };
  },
  he = (r) => {
    const { componentCls: e } = r;
    return {
      [`${e}-out-of-range`]: {
        [`&, & input, & textarea, ${e}-show-count-suffix, ${e}-data-count`]: { color: r.colorError },
      },
    };
  },
  $e = Wr(
    ["Input", "Shared"],
    (r) => {
      const e = pr(r, zr(r));
      return [fe(e), be(e)];
    },
    Fr,
    { resetFont: !1 },
  ),
  Ce = Wr(
    ["Input", "Component"],
    (r) => {
      const e = pr(r, zr(r));
      return [me(e), ve(e), he(e), Zr(e)];
    },
    Fr,
    { resetFont: !1 },
  );
function Se(r) {
  return !!(r.addonBefore || r.addonAfter);
}
function xe(r) {
  return !!(r.prefix || r.suffix || r.allowClear);
}
function Br(r, e, o) {
  var a = e.cloneNode(!0),
    t = Object.create(r, { target: { value: a }, currentTarget: { value: a } });
  return (
    (a.value = o),
    typeof e.selectionStart == "number" &&
      typeof e.selectionEnd == "number" &&
      ((a.selectionStart = e.selectionStart), (a.selectionEnd = e.selectionEnd)),
    (a.setSelectionRange = function () {
      e.setSelectionRange.apply(e, arguments);
    }),
    t
  );
}
function Rr(r, e, o, a) {
  if (o) {
    var t = e;
    if (e.type === "click") {
      ((t = Br(e, r, "")), o(t));
      return;
    }
    if (r.type !== "file" && a !== void 0) {
      ((t = Br(e, r, a)), o(t));
      return;
    }
    o(t);
  }
}
function ye(r, e) {
  if (r) {
    r.focus(e);
    var o = e || {},
      a = o.cursor;
    if (a) {
      var t = r.value.length;
      switch (a) {
        case "start":
          r.setSelectionRange(0, 0);
          break;
        case "end":
          r.setSelectionRange(t, t);
          break;
        default:
          r.setSelectionRange(0, t);
      }
    }
  }
}
var we = g.forwardRef(function (r, e) {
    var o,
      a,
      t,
      c = r.inputElement,
      u = r.children,
      d = r.prefixCls,
      w = r.prefix,
      E = r.suffix,
      y = r.addonBefore,
      O = r.addonAfter,
      q = r.className,
      Y = r.style,
      _ = r.disabled,
      I = r.readOnly,
      U = r.focused,
      T = r.triggerFocus,
      v = r.allowClear,
      M = r.value,
      D = r.handleReset,
      R = r.hidden,
      i = r.classes,
      n = r.classNames,
      j = r.dataAttrs,
      x = r.styles,
      h = r.components,
      A = r.onClear,
      V = u ?? c,
      s = h?.affixWrapper || "span",
      X = h?.groupWrapper || "span",
      W = h?.wrapper || "span",
      p = h?.groupAddon || "span",
      H = b.useRef(null),
      Z = function (P) {
        var J;
        (J = H.current) !== null && J !== void 0 && J.contains(P.target) && T?.();
      },
      ar = xe(r),
      z = b.cloneElement(V, {
        value: M,
        className: S((o = V.props) === null || o === void 0 ? void 0 : o.className, !ar && n?.variant) || null,
      }),
      Q = b.useRef(null);
    if (
      (g.useImperativeHandle(e, function () {
        return { nativeElement: Q.current || H.current };
      }),
      ar)
    ) {
      var F = null;
      if (v) {
        var k = !_ && !I && M,
          rr = "".concat(d, "-clear-icon"),
          tr = Ir(v) === "object" && v !== null && v !== void 0 && v.clearIcon ? v.clearIcon : "✖";
        F = g.createElement(
          "button",
          {
            type: "button",
            tabIndex: -1,
            onClick: function (P) {
              (D?.(P), A?.());
            },
            onMouseDown: function (P) {
              return P.preventDefault();
            },
            className: S(rr, L(L({}, "".concat(rr, "-hidden"), !k), "".concat(rr, "-has-suffix"), !!E)),
          },
          tr,
        );
      }
      var B = "".concat(d, "-affix-wrapper"),
        dr = S(
          B,
          L(
            L(
              L(L(L({}, "".concat(d, "-disabled"), _), "".concat(B, "-disabled"), _), "".concat(B, "-focused"), U),
              "".concat(B, "-readonly"),
              I,
            ),
            "".concat(B, "-input-with-clear-btn"),
            E && v && M,
          ),
          i?.affixWrapper,
          n?.affixWrapper,
          n?.variant,
        ),
        $ =
          (E || v) &&
          g.createElement("span", { className: S("".concat(d, "-suffix"), n?.suffix), style: x?.suffix }, F, E);
      z = g.createElement(
        s,
        vr({ className: dr, style: x?.affixWrapper, onClick: Z }, j?.affixWrapper, { ref: H }),
        w && g.createElement("span", { className: S("".concat(d, "-prefix"), n?.prefix), style: x?.prefix }, w),
        z,
        $,
      );
    }
    if (Se(r)) {
      var N = "".concat(d, "-group"),
        G = "".concat(N, "-addon"),
        nr = "".concat(N, "-wrapper"),
        lr = S("".concat(d, "-wrapper"), N, i?.wrapper, n?.wrapper),
        cr = S(nr, L({}, "".concat(nr, "-disabled"), _), i?.group, n?.groupWrapper);
      z = g.createElement(
        X,
        { className: cr, ref: Q },
        g.createElement(
          W,
          { className: lr },
          y && g.createElement(p, { className: G }, y),
          z,
          O && g.createElement(p, { className: G }, O),
        ),
      );
    }
    return g.cloneElement(z, {
      className: S((a = z.props) === null || a === void 0 ? void 0 : a.className, q) || null,
      style: or(or({}, (t = z.props) === null || t === void 0 ? void 0 : t.style), Y),
      hidden: R,
    });
  }),
  Ee = ["show"];
function Be(r, e) {
  return b.useMemo(
    function () {
      var o = {};
      (e && (o.show = Ir(e) === "object" && e.formatter ? e.formatter : !!e), (o = or(or({}, o), r)));
      var a = o,
        t = a.show,
        c = jr(a, Ee);
      return or(
        or({}, c),
        {},
        {
          show: !!t,
          showFormatter: typeof t == "function" ? t : void 0,
          strategy:
            c.strategy ||
            function (u) {
              return u.length;
            },
        },
      );
    },
    [r, e],
  );
}
var Re = [
    "autoComplete",
    "onChange",
    "onFocus",
    "onBlur",
    "onPressEnter",
    "onKeyDown",
    "onKeyUp",
    "prefixCls",
    "disabled",
    "htmlSize",
    "className",
    "maxLength",
    "suffix",
    "showCount",
    "count",
    "type",
    "classes",
    "classNames",
    "styles",
    "onCompositionStart",
    "onCompositionEnd",
  ],
  Oe = b.forwardRef(function (r, e) {
    var o = r.autoComplete,
      a = r.onChange,
      t = r.onFocus,
      c = r.onBlur,
      u = r.onPressEnter,
      d = r.onKeyDown,
      w = r.onKeyUp,
      E = r.prefixCls,
      y = E === void 0 ? "rc-input" : E,
      O = r.disabled,
      q = r.htmlSize,
      Y = r.className,
      _ = r.maxLength,
      I = r.suffix,
      U = r.showCount,
      T = r.count,
      v = r.type,
      M = v === void 0 ? "text" : v,
      D = r.classes,
      R = r.classNames,
      i = r.styles,
      n = r.onCompositionStart,
      j = r.onCompositionEnd,
      x = jr(r, Re),
      h = b.useState(!1),
      A = mr(h, 2),
      V = A[0],
      s = A[1],
      X = b.useRef(!1),
      W = b.useRef(!1),
      p = b.useRef(null),
      H = b.useRef(null),
      Z = function (l) {
        p.current && ye(p.current, l);
      },
      ar = Xr(r.defaultValue, { value: r.value }),
      z = mr(ar, 2),
      Q = z[0],
      F = z[1],
      k = Q == null ? "" : String(Q),
      rr = b.useState(null),
      tr = mr(rr, 2),
      B = tr[0],
      dr = tr[1],
      $ = Be(T, U),
      N = $.max || _,
      G = $.strategy(k),
      nr = !!N && G > N;
    (b.useImperativeHandle(e, function () {
      var f;
      return {
        focus: Z,
        blur: function () {
          var C;
          (C = p.current) === null || C === void 0 || C.blur();
        },
        setSelectionRange: function (C, gr, sr) {
          var er;
          (er = p.current) === null || er === void 0 || er.setSelectionRange(C, gr, sr);
        },
        select: function () {
          var C;
          (C = p.current) === null || C === void 0 || C.select();
        },
        input: p.current,
        nativeElement: ((f = H.current) === null || f === void 0 ? void 0 : f.nativeElement) || p.current,
      };
    }),
      b.useEffect(
        function () {
          (W.current && (W.current = !1),
            s(function (f) {
              return f && O ? !1 : f;
            }));
        },
        [O],
      ));
    var lr = function (l, C, gr) {
      var sr = C;
      if (!X.current && $.exceedFormatter && $.max && $.strategy(C) > $.max) {
        if (((sr = $.exceedFormatter(C, { max: $.max })), C !== sr)) {
          var er, br;
          dr([
            ((er = p.current) === null || er === void 0 ? void 0 : er.selectionStart) || 0,
            ((br = p.current) === null || br === void 0 ? void 0 : br.selectionEnd) || 0,
          ]);
        }
      } else if (gr.source === "compositionEnd") return;
      (F(sr), p.current && Rr(p.current, l, a, sr));
    };
    b.useEffect(
      function () {
        if (B) {
          var f;
          (f = p.current) === null || f === void 0 || f.setSelectionRange.apply(f, Kr(B));
        }
      },
      [B],
    );
    var cr = function (l) {
        lr(l, l.target.value, { source: "change" });
      },
      ir = function (l) {
        ((X.current = !1), lr(l, l.currentTarget.value, { source: "compositionEnd" }), j?.(l));
      },
      P = function (l) {
        (u && l.key === "Enter" && !W.current && ((W.current = !0), u(l)), d?.(l));
      },
      J = function (l) {
        (l.key === "Enter" && (W.current = !1), w?.(l));
      },
      fr = function (l) {
        (s(!0), t?.(l));
      },
      K = function (l) {
        (W.current && (W.current = !1), s(!1), c?.(l));
      },
      ur = function (l) {
        (F(""), Z(), p.current && Rr(p.current, l, a));
      },
      Gr = nr && "".concat(y, "-out-of-range"),
      Lr = function () {
        var l = Qr(r, [
          "prefixCls",
          "onPressEnter",
          "addonBefore",
          "addonAfter",
          "prefix",
          "suffix",
          "allowClear",
          "defaultValue",
          "showCount",
          "count",
          "classes",
          "htmlSize",
          "styles",
          "classNames",
          "onClear",
        ]);
        return g.createElement(
          "input",
          vr({ autoComplete: o }, l, {
            onChange: cr,
            onFocus: fr,
            onBlur: K,
            onKeyDown: P,
            onKeyUp: J,
            className: S(y, L({}, "".concat(y, "-disabled"), O), R?.input),
            style: i?.input,
            ref: p,
            size: q,
            type: M,
            onCompositionStart: function (gr) {
              ((X.current = !0), n?.(gr));
            },
            onCompositionEnd: ir,
          }),
        );
      },
      Dr = function () {
        var l = Number(N) > 0;
        if (I || $.show) {
          var C = $.showFormatter
            ? $.showFormatter({ value: k, count: G, maxLength: N })
            : "".concat(G).concat(l ? " / ".concat(N) : "");
          return g.createElement(
            g.Fragment,
            null,
            $.show &&
              g.createElement(
                "span",
                {
                  className: S(
                    "".concat(y, "-show-count-suffix"),
                    L({}, "".concat(y, "-show-count-has-suffix"), !!I),
                    R?.count,
                  ),
                  style: or({}, i?.count),
                },
                C,
              ),
            I,
          );
        }
        return null;
      };
    return g.createElement(
      we,
      vr({}, x, {
        prefixCls: y,
        className: S(Y, Gr),
        handleReset: ur,
        value: k,
        focused: V,
        triggerFocus: Z,
        suffix: Dr(),
        disabled: O,
        classes: D,
        classNames: R,
        styles: i,
        ref: H,
      }),
      Lr(),
    );
  });
const Ie = (r) => {
  let e;
  return (typeof r == "object" && r?.clearIcon ? (e = r) : r && (e = { clearIcon: g.createElement(Jr, null) }), e);
};
function je(r, e) {
  const o = b.useRef([]),
    a = () => {
      o.current.push(
        setTimeout(() => {
          var t, c, u, d;
          !((t = r.current) === null || t === void 0) &&
            t.input &&
            ((c = r.current) === null || c === void 0 ? void 0 : c.input.getAttribute("type")) === "password" &&
            !((u = r.current) === null || u === void 0) &&
            u.input.hasAttribute("value") &&
            ((d = r.current) === null || d === void 0 || d.input.removeAttribute("value"));
        }),
      );
    };
  return (
    b.useEffect(
      () => (
        e && a(),
        () =>
          o.current.forEach((t) => {
            t && clearTimeout(t);
          })
      ),
      [],
    ),
    a
  );
}
function We(r) {
  return !!(r.prefix || r.suffix || r.allowClear || r.showCount);
}
var ze = function (r, e) {
  var o = {};
  for (var a in r) Object.prototype.hasOwnProperty.call(r, a) && e.indexOf(a) < 0 && (o[a] = r[a]);
  if (r != null && typeof Object.getOwnPropertySymbols == "function")
    for (var t = 0, a = Object.getOwnPropertySymbols(r); t < a.length; t++)
      e.indexOf(a[t]) < 0 && Object.prototype.propertyIsEnumerable.call(r, a[t]) && (o[a[t]] = r[a[t]]);
  return o;
};
const Me = b.forwardRef((r, e) => {
  const {
      prefixCls: o,
      bordered: a = !0,
      status: t,
      size: c,
      disabled: u,
      onBlur: d,
      onFocus: w,
      suffix: E,
      allowClear: y,
      addonAfter: O,
      addonBefore: q,
      className: Y,
      style: _,
      styles: I,
      rootClassName: U,
      onChange: T,
      classNames: v,
      variant: M,
    } = r,
    D = ze(r, [
      "prefixCls",
      "bordered",
      "status",
      "size",
      "disabled",
      "onBlur",
      "onFocus",
      "suffix",
      "allowClear",
      "addonAfter",
      "addonBefore",
      "className",
      "style",
      "styles",
      "rootClassName",
      "onChange",
      "classNames",
      "variant",
    ]),
    {
      getPrefixCls: R,
      direction: i,
      allowClear: n,
      autoComplete: j,
      className: x,
      style: h,
      classNames: A,
      styles: V,
    } = qr("input"),
    s = R("input", o),
    X = b.useRef(null),
    W = Yr(s),
    [p, H, Z] = $e(s, U),
    [ar] = Ce(s, W),
    { compactSize: z, compactItemClassnames: Q } = ee(s, i),
    F = oe((K) => {
      var ur;
      return (ur = c ?? z) !== null && ur !== void 0 ? ur : K;
    }),
    k = g.useContext(Ur),
    rr = u ?? k,
    { status: tr, hasFeedback: B, feedbackIcon: dr } = b.useContext(kr),
    $ = re(tr, t),
    N = We(r) || !!B;
  b.useRef(N);
  const G = je(X, !0),
    nr = (K) => {
      (G(), d?.(K));
    },
    lr = (K) => {
      (G(), w?.(K));
    },
    cr = (K) => {
      (G(), T?.(K));
    },
    ir = (B || E) && g.createElement(g.Fragment, null, E, B && dr),
    P = Ie(y ?? n),
    [J, fr] = ae("input", M, a);
  return p(
    ar(
      g.createElement(
        Oe,
        Object.assign({ ref: Vr(e, X), prefixCls: s, autoComplete: j }, D, {
          disabled: rr,
          onBlur: nr,
          onFocus: lr,
          style: Object.assign(Object.assign({}, h), _),
          styles: Object.assign(Object.assign({}, V), I),
          suffix: ir,
          allowClear: P,
          className: S(Y, U, Z, W, Q, x),
          onChange: cr,
          addonBefore: q && g.createElement($r, { form: !0, space: !0 }, q),
          addonAfter: O && g.createElement($r, { form: !0, space: !0 }, O),
          classNames: Object.assign(Object.assign(Object.assign({}, v), A), {
            input: S(
              { [`${s}-sm`]: F === "small", [`${s}-lg`]: F === "large", [`${s}-rtl`]: i === "rtl" },
              v?.input,
              A.input,
              H,
            ),
            variant: S({ [`${s}-${J}`]: fr }, Cr(s, $)),
            affixWrapper: S(
              {
                [`${s}-affix-wrapper-sm`]: F === "small",
                [`${s}-affix-wrapper-lg`]: F === "large",
                [`${s}-affix-wrapper-rtl`]: i === "rtl",
              },
              H,
            ),
            wrapper: S({ [`${s}-group-rtl`]: i === "rtl" }, H),
            groupWrapper: S(
              {
                [`${s}-group-wrapper-sm`]: F === "small",
                [`${s}-group-wrapper-lg`]: F === "large",
                [`${s}-group-wrapper-rtl`]: i === "rtl",
                [`${s}-group-wrapper-${J}`]: fr,
              },
              Cr(`${s}-group-wrapper`, $, B),
              H,
            ),
          }),
        }),
      ),
    ),
  );
});
export {
  we as B,
  Me as I,
  Fr as a,
  je as b,
  Be as c,
  $e as d,
  Mr as e,
  ne as f,
  Ie as g,
  se as h,
  zr as i,
  ce as j,
  ie as k,
  ue as l,
  ge as m,
  le as n,
  de as o,
  Tr as p,
  hr as q,
  Rr as r,
  _r as s,
  ye as t,
  Ce as u,
};
