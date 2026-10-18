"use strict";
const y = require("electron"),
  e = (o, c) => {
    y.ipcRenderer.sendToHost(o, c);
  };
window.addEventListener(
  "message",
  function (o) {
    var r;
    const d = new URL(window.location.href).searchParams.get("state");
    if (o.data.state === d) {
      const t = document.querySelector(".web_qrcode_wrp > .web_qrcode_msg.js_status.js_wx_after_cancel"),
        i = ["", "block"].includes(t == null ? void 0 : t.style.display);
      e("is-cancel", i);
      const n = document.querySelector(".web_qrcode_wrp > .web_qrcode_msg.js_status.js_wx_after_scan"),
        a = ["", "block"].includes(n == null ? void 0 : n.style.display);
      e("is-scanned", a);
      const s = document.querySelector(".web_qrcode_img_wrp >.js_refresh_qrcode_mask"),
        l = s && ((r = s == null ? void 0 : s.style) == null ? void 0 : r.display) !== "none";
      if ((e("is-refresh-mask-show", !!l), i || a)) return;
      const _ = document.querySelector('.web_qrcode_panel_quick_login:not([style="display: none;"])');
      e("is-wechat-fast-login", !!_);
      const w = document.querySelector('#tpl_for_page .web_qrcode_initial_context:not([style="display: none;"])'),
        u = !!document.querySelector('.web_qrcode_img_area:not([style="display: none;"])') && !!w;
      e("is-qr-code-show", !!u);
    }
  },
  !1,
);
