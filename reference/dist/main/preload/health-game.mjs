"use strict";
const a = require("electron"),
  s = () => {
    const e = process.argv;
    for (const o of e) if (o.startsWith("--tab-id=")) return o.substring(9);
    return null;
  },
  n = s();
console.log("[health-game-preload] Current tab ID:", n);
window.addEventListener("DOMContentLoaded", () => {
  const e = document.createElement("script");
  ((e.textContent = `
    (function() {
      console.log('[health-game-preload] Injected script executing in page context');
      // 注入 __zkPage__ 对象以支持中控H5页面通信
      window.__zkPage__ = {
        closePage: function() {
          console.log('[health-game-preload] __zkPage__.closePage called');
          window.dispatchEvent(new CustomEvent('health-game-close-page'));
        },
        closePageRes: function(isSuccess) {
          console.log('[health-game-preload] __zkPage__.closePageRes called, isSuccess:', isSuccess);
          window.dispatchEvent(new CustomEvent('health-game-close-page'));
        }
      };
    })();
  `),
    document.documentElement.appendChild(e),
    e.remove());
});
let t = !1;
window.addEventListener("health-game-close-page", () => {
  t ||
    ((t = !0),
    console.log("[health-game-preload] Sending close event for tab:", n),
    a.ipcRenderer.send("close-health-game-tab", n),
    setTimeout(() => {
      t = !1;
    }, 1e3));
});
