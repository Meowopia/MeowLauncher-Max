"use strict";
const e = require("electron");
let r;
e.contextBridge.exposeInMainWorld("jsbridge", {
  call: ({ namespace: i, funcName: l, params: n, callback: a = function () {} }) => {
    (r && e.ipcRenderer.removeListener("jsbridge-call-callback-from-main", r),
      (r = (d, c) => {
        c && a(c);
      }),
      e.ipcRenderer.on("jsbridge-call-callback-from-main", r),
      e.ipcRenderer.send("jsbridge-call", { namespace: i, funcName: l, params: n }));
  },
});
