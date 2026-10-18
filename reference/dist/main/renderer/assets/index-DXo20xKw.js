import { f as i, z as a, bx as b } from "./tailwind-DQtP6n5j.js";
import { M as h, x as f } from "./index-BbZvsS9U.js";
const k = "configIcon__09gNL",
  _ = "isSuccess__uz1ea",
  j = "isWarning__Rv6pI",
  y = "isError__FhCsP",
  M = "isDelete__CjjlL",
  w = "confirmContent__95RdN",
  n = { configIcon: k, isSuccess: _, isWarning: j, isError: y, isDelete: M, confirmContent: w };
class S {
  static confirm(e) {
    return new Promise((c) => {
      const r = document.createElement("div");
      let s;
      const t = e.getContainer;
      (t === !1
        ? (s = document.body)
        : typeof t == "function"
          ? (s = t() ?? document.body)
          : typeof t == "string"
            ? (s = document.querySelector(t) ?? document.body)
            : t instanceof HTMLElement
              ? (s = t)
              : (s = document.body),
        s.appendChild(r));
      let l = null,
        o = null;
      const m = () => {
          l &&
            o &&
            (l.render(a.jsx(h, { ...o, open: !1 })),
            setTimeout(() => {
              try {
                (l?.unmount(), (l = null), r.parentNode && r.parentNode.removeChild(r));
              } catch {}
            }, 300));
        },
        x = () => {
          (e.onModalCancel?.(), m(), f(!1), c(!1));
        },
        C = () => {
          (e.onCancel?.(), m(), f(!1), c(!1));
        },
        g = () => {
          (e.onOk?.(), m(), f(!1), c(!0));
        },
        T = e.onCancel !== void 0,
        { closable: u, mask: d, ...N } = e.extraProps || {};
      ((o = {
        title: e.title,
        open: !0,
        children: a.jsxs("div", { className: n.confirmContent, "data-type": "confirm", children: [e.icon, e.content] }),
        contentClassName: "flex items-center",
        confirmText: e.okText || "确定",
        onConfirm: g,
        onModalCancel: x,
        width: e.width || 580,
        height: e.height || 360,
        buttonConfirmWidth: e.buttonConfirmWidth,
        buttonCancelWidth: e.buttonCancelWidth,
        className: i(e.className),
        mask: d !== void 0 ? d : !0,
        closeIcon: u !== void 0 ? u : !0,
        feedback: e.feedback,
        autoLink: e.autoLink ?? !0,
        getContainer: () => r,
        ...(T ? { cancelText: e.cancelText || "取消", onCancel: C } : {}),
        ...N,
      }),
        (l = b(r)),
        l.render(a.jsx(h, { ...o })),
        f(!0));
    });
  }
  static info(e) {
    return this.confirm({
      ...e,
      icon: e.icon,
      ...(e.onCancel || e.cancelText ? { cancelText: e.cancelText || "知道了" } : {}),
    });
  }
  static success(e) {
    return this.confirm({
      ...e,
      icon: e.icon || a.jsx("i", { className: i(n.configIcon, n.isSuccess) }),
      ...(e.onCancel || e.cancelText ? { cancelText: e.cancelText || "知道了" } : {}),
    });
  }
  static warning(e) {
    return this.confirm({ ...e, icon: e.icon || a.jsx("i", { className: i(n.configIcon, n.isWarning) }) });
  }
  static error(e) {
    return this.confirm({
      ...e,
      icon: e.icon || a.jsx("i", { className: i(n.configIcon, n.isError) }),
      ...(e.onCancel || e.cancelText ? { cancelText: e.cancelText || "知道了" } : {}),
    });
  }
  static delete(e) {
    return this.confirm({
      ...e,
      title: e.title || "确认删除",
      content: e.content || "删除后无法恢复，确定要删除吗？",
      icon: e.icon || a.jsx("i", { className: i(n.configIcon, n.isDelete) }),
      okText: e.okText || "删除",
      cancelText: e.cancelText || "取消",
    });
  }
  static show(e, c) {
    switch (e) {
      case "confirm":
        return this.confirm(c);
      case "info":
        return this.info(c);
      case "success":
        return this.success(c);
      case "warning":
        return this.warning(c);
      case "error":
        return this.error(c);
      case "delete":
        return this.delete(c);
      default:
        return this.confirm(c);
    }
  }
}
export { S as M };
