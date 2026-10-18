import { m as o, aZ as H, f as b, u as n, r as $e, b0 as P, b1 as A, z as B } from "./tailwind-DQtP6n5j.js";
import { o as pe } from "./index-CzrgshKH.js";
import { g as ve, m as fe, u as Se } from "./index-WCnLFWUe.js";
import { S as Ce } from "./index-BbZvsS9U.js";
import { T as xe } from "./index-Dr7TFaGR.js";
import { u as Oe } from "./useVariants-BQ3E5JMd.js";
var je = function (e, t) {
  var r = {};
  for (var a in e) Object.prototype.hasOwnProperty.call(e, a) && t.indexOf(a) < 0 && (r[a] = e[a]);
  if (e != null && typeof Object.getOwnPropertySymbols == "function")
    for (var i = 0, a = Object.getOwnPropertySymbols(e); i < a.length; i++)
      t.indexOf(a[i]) < 0 && Object.prototype.propertyIsEnumerable.call(e, a[i]) && (r[a[i]] = e[a[i]]);
  return r;
};
const q = (e) => {
    var { prefixCls: t, className: r, hoverable: a = !0 } = e,
      i = je(e, ["prefixCls", "className", "hoverable"]);
    const { getPrefixCls: d } = o.useContext(H),
      g = d("card", t),
      h = b(`${g}-grid`, r, { [`${g}-grid-hoverable`]: a });
    return o.createElement("div", Object.assign({}, i, { className: h }));
  },
  ze = (e) => {
    const { antCls: t, componentCls: r, headerHeight: a, headerPadding: i, tabsMarginBottom: d } = e;
    return Object.assign(
      Object.assign(
        {
          display: "flex",
          justifyContent: "center",
          flexDirection: "column",
          minHeight: a,
          marginBottom: -1,
          padding: `0 ${n(i)}`,
          color: e.colorTextHeading,
          fontWeight: e.fontWeightStrong,
          fontSize: e.headerFontSize,
          background: e.headerBg,
          borderBottom: `${n(e.lineWidth)} ${e.lineType} ${e.colorBorderSecondary}`,
          borderRadius: `${n(e.borderRadiusLG)} ${n(e.borderRadiusLG)} 0 0`,
        },
        P(),
      ),
      {
        "&-wrapper": { width: "100%", display: "flex", alignItems: "center" },
        "&-title": Object.assign(Object.assign({ display: "inline-block", flex: 1 }, A), {
          [`
          > ${r}-typography,
          > ${r}-typography-edit-content
        `]: { insetInlineStart: 0, marginTop: 0, marginBottom: 0 },
        }),
        [`${t}-tabs-top`]: {
          clear: "both",
          marginBottom: d,
          color: e.colorText,
          fontWeight: "normal",
          fontSize: e.fontSize,
          "&-bar": { borderBottom: `${n(e.lineWidth)} ${e.lineType} ${e.colorBorderSecondary}` },
        },
      },
    );
  },
  Pe = (e) => {
    const { cardPaddingBase: t, colorBorderSecondary: r, cardShadow: a, lineWidth: i } = e;
    return {
      width: "33.33%",
      padding: t,
      border: 0,
      borderRadius: 0,
      boxShadow: `
      ${n(i)} 0 0 0 ${r},
      0 ${n(i)} 0 0 ${r},
      ${n(i)} ${n(i)} 0 0 ${r},
      ${n(i)} 0 0 0 ${r} inset,
      0 ${n(i)} 0 0 ${r} inset;
    `,
      transition: `all ${e.motionDurationMid}`,
      "&-hoverable:hover": { position: "relative", zIndex: 1, boxShadow: a },
    };
  },
  Te = (e) => {
    const {
      componentCls: t,
      iconCls: r,
      actionsLiMargin: a,
      cardActionsIconSize: i,
      colorBorderSecondary: d,
      actionsBg: g,
    } = e;
    return Object.assign(
      Object.assign(
        {
          margin: 0,
          padding: 0,
          listStyle: "none",
          background: g,
          borderTop: `${n(e.lineWidth)} ${e.lineType} ${d}`,
          display: "flex",
          borderRadius: `0 0 ${n(e.borderRadiusLG)} ${n(e.borderRadiusLG)}`,
        },
        P(),
      ),
      {
        "& > li": {
          margin: a,
          color: e.colorTextDescription,
          textAlign: "center",
          "> span": {
            position: "relative",
            display: "block",
            minWidth: e.calc(e.cardActionsIconSize).mul(2).equal(),
            fontSize: e.fontSize,
            lineHeight: e.lineHeight,
            cursor: "pointer",
            "&:hover": { color: e.colorPrimary, transition: `color ${e.motionDurationMid}` },
            [`a:not(${t}-btn), > ${r}`]: {
              display: "inline-block",
              width: "100%",
              color: e.colorIcon,
              lineHeight: n(e.fontHeight),
              transition: `color ${e.motionDurationMid}`,
              "&:hover": { color: e.colorPrimary },
            },
            [`> ${r}`]: { fontSize: i, lineHeight: n(e.calc(i).mul(e.lineHeight).equal()) },
          },
          "&:not(:last-child)": { borderInlineEnd: `${n(e.lineWidth)} ${e.lineType} ${d}` },
        },
      },
    );
  },
  we = (e) =>
    Object.assign(Object.assign({ margin: `${n(e.calc(e.marginXXS).mul(-1).equal())} 0`, display: "flex" }, P()), {
      "&-avatar": { paddingInlineEnd: e.padding },
      "&-detail": { overflow: "hidden", flex: 1, "> div:not(:last-child)": { marginBottom: e.marginXS } },
      "&-title": Object.assign(
        { color: e.colorTextHeading, fontWeight: e.fontWeightStrong, fontSize: e.fontSizeLG },
        A,
      ),
      "&-description": { color: e.colorTextDescription },
    }),
  Ne = (e) => {
    const { componentCls: t, colorFillAlter: r, headerPadding: a, bodyPadding: i } = e;
    return {
      [`${t}-head`]: { padding: `0 ${n(a)}`, background: r, "&-title": { fontSize: e.fontSize } },
      [`${t}-body`]: { padding: `${n(e.padding)} ${n(i)}` },
    };
  },
  Ee = (e) => {
    const { componentCls: t } = e;
    return { overflow: "hidden", [`${t}-body`]: { userSelect: "none" } };
  },
  Be = (e) => {
    const {
      componentCls: t,
      cardShadow: r,
      cardHeadPadding: a,
      colorBorderSecondary: i,
      boxShadowTertiary: d,
      bodyPadding: g,
      extraColor: h,
    } = e;
    return {
      [t]: Object.assign(Object.assign({}, $e(e)), {
        position: "relative",
        background: e.colorBgContainer,
        borderRadius: e.borderRadiusLG,
        [`&:not(${t}-bordered)`]: { boxShadow: d },
        [`${t}-head`]: ze(e),
        [`${t}-extra`]: { marginInlineStart: "auto", color: h, fontWeight: "normal", fontSize: e.fontSize },
        [`${t}-body`]: Object.assign(
          { padding: g, borderRadius: `0 0 ${n(e.borderRadiusLG)} ${n(e.borderRadiusLG)}` },
          P(),
        ),
        [`${t}-grid`]: Pe(e),
        [`${t}-cover`]: {
          "> *": { display: "block", width: "100%", borderRadius: `${n(e.borderRadiusLG)} ${n(e.borderRadiusLG)} 0 0` },
        },
        [`${t}-actions`]: Te(e),
        [`${t}-meta`]: we(e),
      }),
      [`${t}-bordered`]: {
        border: `${n(e.lineWidth)} ${e.lineType} ${i}`,
        [`${t}-cover`]: { marginTop: -1, marginInlineStart: -1, marginInlineEnd: -1 },
      },
      [`${t}-hoverable`]: {
        cursor: "pointer",
        transition: `box-shadow ${e.motionDurationMid}, border-color ${e.motionDurationMid}`,
        "&:hover": { borderColor: "transparent", boxShadow: r },
      },
      [`${t}-contain-grid`]: {
        borderRadius: `${n(e.borderRadiusLG)} ${n(e.borderRadiusLG)} 0 0 `,
        [`${t}-body`]: { display: "flex", flexWrap: "wrap" },
        [`&:not(${t}-loading) ${t}-body`]: {
          marginBlockStart: e.calc(e.lineWidth).mul(-1).equal(),
          marginInlineStart: e.calc(e.lineWidth).mul(-1).equal(),
          padding: 0,
        },
      },
      [`${t}-contain-tabs`]: {
        [`> div${t}-head`]: { minHeight: 0, [`${t}-head-title, ${t}-extra`]: { paddingTop: a } },
      },
      [`${t}-type-inner`]: Ne(e),
      [`${t}-loading`]: Ee(e),
      [`${t}-rtl`]: { direction: "rtl" },
    };
  },
  He = (e) => {
    const { componentCls: t, bodyPaddingSM: r, headerPaddingSM: a, headerHeightSM: i, headerFontSizeSM: d } = e;
    return {
      [`${t}-small`]: {
        [`> ${t}-head`]: {
          minHeight: i,
          padding: `0 ${n(a)}`,
          fontSize: d,
          [`> ${t}-head-wrapper`]: { [`> ${t}-extra`]: { fontSize: e.fontSize } },
        },
        [`> ${t}-body`]: { padding: r },
      },
      [`${t}-small${t}-contain-tabs`]: {
        [`> ${t}-head`]: { [`${t}-head-title, ${t}-extra`]: { paddingTop: 0, display: "flex", alignItems: "center" } },
      },
    };
  },
  Ge = (e) => {
    var t, r;
    return {
      headerBg: "transparent",
      headerFontSize: e.fontSizeLG,
      headerFontSizeSM: e.fontSize,
      headerHeight: e.fontSizeLG * e.lineHeightLG + e.padding * 2,
      headerHeightSM: e.fontSize * e.lineHeight + e.paddingXS * 2,
      actionsBg: e.colorBgContainer,
      actionsLiMargin: `${e.paddingSM}px 0`,
      tabsMarginBottom: -e.padding - e.lineWidth,
      extraColor: e.colorText,
      bodyPaddingSM: 12,
      headerPaddingSM: 12,
      bodyPadding: (t = e.bodyPadding) !== null && t !== void 0 ? t : e.paddingLG,
      headerPadding: (r = e.headerPadding) !== null && r !== void 0 ? r : e.paddingLG,
    };
  },
  Ie = ve(
    "Card",
    (e) => {
      const t = fe(e, {
        cardShadow: e.boxShadowCard,
        cardHeadPadding: e.padding,
        cardPaddingBase: e.paddingLG,
        cardActionsIconSize: e.fontSize,
      });
      return [Be(t), He(t)];
    },
    Ge,
  );
var D = function (e, t) {
  var r = {};
  for (var a in e) Object.prototype.hasOwnProperty.call(e, a) && t.indexOf(a) < 0 && (r[a] = e[a]);
  if (e != null && typeof Object.getOwnPropertySymbols == "function")
    for (var i = 0, a = Object.getOwnPropertySymbols(e); i < a.length; i++)
      t.indexOf(a[i]) < 0 && Object.prototype.propertyIsEnumerable.call(e, a[i]) && (r[a[i]] = e[a[i]]);
  return r;
};
const Le = (e) => {
    const { actionClasses: t, actions: r = [], actionStyle: a } = e;
    return o.createElement(
      "ul",
      { className: t, style: a },
      r.map((i, d) => {
        const g = `action-${d}`;
        return o.createElement(
          "li",
          { style: { width: `${100 / r.length}%` }, key: g },
          o.createElement("span", null, i),
        );
      }),
    );
  },
  Me = o.forwardRef((e, t) => {
    const {
        prefixCls: r,
        className: a,
        rootClassName: i,
        style: d,
        extra: g,
        headStyle: h = {},
        bodyStyle: u = {},
        title: p,
        loading: C,
        bordered: x,
        variant: O,
        size: T,
        type: I,
        cover: L,
        actions: j,
        tabList: v,
        children: z,
        activeTabKey: M,
        defaultActiveTabKey: F,
        tabBarExtraContent: K,
        hoverable: X,
        tabProps: V = {},
        classNames: w,
        styles: N,
      } = e,
      Z = D(e, [
        "prefixCls",
        "className",
        "rootClassName",
        "style",
        "extra",
        "headStyle",
        "bodyStyle",
        "title",
        "loading",
        "bordered",
        "variant",
        "size",
        "type",
        "cover",
        "actions",
        "tabList",
        "children",
        "activeTabKey",
        "defaultActiveTabKey",
        "tabBarExtraContent",
        "hoverable",
        "tabProps",
        "classNames",
        "styles",
      ]),
      { getPrefixCls: Q, direction: J, card: m } = o.useContext(H),
      [U] = Oe("card", O, x),
      Y = (c) => {
        var s;
        (s = e.onTabChange) === null || s === void 0 || s.call(e, c);
      },
      y = (c) => {
        var s;
        return b((s = m?.classNames) === null || s === void 0 ? void 0 : s[c], w?.[c]);
      },
      $ = (c) => {
        var s;
        return Object.assign(Object.assign({}, (s = m?.styles) === null || s === void 0 ? void 0 : s[c]), N?.[c]);
      },
      k = o.useMemo(() => {
        let c = !1;
        return (
          o.Children.forEach(z, (s) => {
            s?.type === q && (c = !0);
          }),
          c
        );
      }, [z]),
      l = Q("card", r),
      [ee, te, ae] = Ie(l),
      ie = o.createElement(Ce, { loading: !0, active: !0, paragraph: { rows: 4 }, title: !1 }, z),
      _ = M !== void 0,
      re = Object.assign(Object.assign({}, V), {
        [_ ? "activeKey" : "defaultActiveKey"]: _ ? M : F,
        tabBarExtraContent: K,
      });
    let R;
    const f = Se(T),
      ne = !f || f === "default" ? "large" : f,
      W = v
        ? o.createElement(
            xe,
            Object.assign({ size: ne }, re, {
              className: `${l}-head-tabs`,
              onChange: Y,
              items: v.map((c) => {
                var { tab: s } = c,
                  E = D(c, ["tab"]);
                return Object.assign({ label: s }, E);
              }),
            }),
          )
        : null;
    if (p || g || W) {
      const c = b(`${l}-head`, y("header")),
        s = b(`${l}-head-title`, y("title")),
        E = b(`${l}-extra`, y("extra")),
        ye = Object.assign(Object.assign({}, h), $("header"));
      R = o.createElement(
        "div",
        { className: c, style: ye },
        o.createElement(
          "div",
          { className: `${l}-head-wrapper` },
          p && o.createElement("div", { className: s, style: $("title") }, p),
          g && o.createElement("div", { className: E, style: $("extra") }, g),
        ),
        W,
      );
    }
    const oe = b(`${l}-cover`, y("cover")),
      se = L ? o.createElement("div", { className: oe, style: $("cover") }, L) : null,
      le = b(`${l}-body`, y("body")),
      de = Object.assign(Object.assign({}, u), $("body")),
      ce = o.createElement("div", { className: le, style: de }, C ? ie : z),
      ge = b(`${l}-actions`, y("actions")),
      me = j?.length ? o.createElement(Le, { actionClasses: ge, actionStyle: $("actions"), actions: j }) : null,
      be = pe(Z, ["onTabChange"]),
      he = b(
        l,
        m?.className,
        {
          [`${l}-loading`]: C,
          [`${l}-bordered`]: U !== "borderless",
          [`${l}-hoverable`]: X,
          [`${l}-contain-grid`]: k,
          [`${l}-contain-tabs`]: v?.length,
          [`${l}-${f}`]: f,
          [`${l}-type-${I}`]: !!I,
          [`${l}-rtl`]: J === "rtl",
        },
        a,
        i,
        te,
        ae,
      ),
      ue = Object.assign(Object.assign({}, m?.style), d);
    return ee(o.createElement("div", Object.assign({ ref: t }, be, { className: he, style: ue }), R, se, ce, me));
  });
var _e = function (e, t) {
  var r = {};
  for (var a in e) Object.prototype.hasOwnProperty.call(e, a) && t.indexOf(a) < 0 && (r[a] = e[a]);
  if (e != null && typeof Object.getOwnPropertySymbols == "function")
    for (var i = 0, a = Object.getOwnPropertySymbols(e); i < a.length; i++)
      t.indexOf(a[i]) < 0 && Object.prototype.propertyIsEnumerable.call(e, a[i]) && (r[a[i]] = e[a[i]]);
  return r;
};
const Re = (e) => {
    const { prefixCls: t, className: r, avatar: a, title: i, description: d } = e,
      g = _e(e, ["prefixCls", "className", "avatar", "title", "description"]),
      { getPrefixCls: h } = o.useContext(H),
      u = h("card", t),
      p = b(`${u}-meta`, r),
      C = a ? o.createElement("div", { className: `${u}-meta-avatar` }, a) : null,
      x = i ? o.createElement("div", { className: `${u}-meta-title` }, i) : null,
      O = d ? o.createElement("div", { className: `${u}-meta-description` }, d) : null,
      T = x || O ? o.createElement("div", { className: `${u}-meta-detail` }, x, O) : null;
    return o.createElement("div", Object.assign({}, g, { className: p }), C, T);
  },
  G = Me;
G.Grid = q;
G.Meta = Re;
const We = "itemCard__2RvjI",
  De = "itemTitle__nQvXg",
  Ae = "itemContent__jj7F0",
  qe = "hasHoverContent__kqnvq",
  Fe = "isCheckedContent__0ZERI",
  S = { itemCard: We, itemTitle: De, itemContent: Ae, hasHoverContent: qe, isCheckedContent: Fe },
  Ue = (e) =>
    B.jsxs("div", {
      className: b(S.itemCard, e.className, e.onClick && "cursor-pointer"),
      onClick: e.onClick,
      children: [
        e.title && B.jsx("p", { className: S.itemTitle, children: e.title }),
        e.content &&
          B.jsx(G, {
            title: e.contentTitle,
            size: "small",
            className: b(
              S.itemContent,
              e.checkedContent && S.isCheckedContent,
              e.hoverContent && S.hasHoverContent,
              e.contentClassName,
            ),
            children: e.content,
          }),
      ],
    });
export { Ue as I };
