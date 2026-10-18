import { A as a, B as i, C as l, M as o, br as d } from "./tailwind-DQtP6n5j.js";
var s = ((n) => ((n.MAIN = "main"), (n.RENDERER = "renderer"), n))(s || {}),
  c = ((n) => (
    (n.StartUp = "startUp"),
    (n.Login = "login"),
    (n.Entry = "entry"),
    (n.AppBootstrap = "app-bootstrap"),
    n
  ))(c || {}),
  g = ((n) => (
    (n.None = "none"),
    (n.Exception = "exception"),
    (n.Downloading = "downloading"),
    (n.Initializing = "initializing"),
    (n.Ready = "ready"),
    (n.Updating = "updating"),
    (n.UpdateFailed = "updateFailed"),
    (n.Uninstalling = "uninstalling"),
    (n.Uninstalled = "uninstalled"),
    n
  ))(g || {}),
  E = ((n) => (
    (n.None = "none"),
    (n.Downloading = "downloading"),
    (n.Downloaded = "downloaded"),
    (n.Extracting = "extracting"),
    (n.Extracted = "extracted"),
    (n.Switching = "switching"),
    (n.Completed = "completed"),
    (n.Failed = "failed"),
    n
  ))(E || {}),
  t = ((n) => (
    (n[(n.Success = 0)] = "Success"),
    (n[(n.ErrDownload = 1)] = "ErrDownload"),
    (n[(n.ErrExtract = 2)] = "ErrExtract"),
    (n[(n.ErrBackup = 3)] = "ErrBackup"),
    (n[(n.Unknown = 101)] = "Unknown"),
    n
  ))(t || {});
function f(n) {
  if (!a.modules.features.includes(i.MICROAPP)) return !1;
  const r = !!l.microApp?.apps.find((e) => e.type === n && !e.disabled);
  if (n === o.MAIN) {
    let e = !1;
    return (
      d()
        ? (e = new URLSearchParams(window.location.search).get("disableMainMicroAppResource") === "true")
        : ((e = process.launcherConfig?.disableMainMicroAppResource === !0),
          console.log(
            "[isMicroAppEnabled] disableMainMicroAppResource",
            process.launcherConfig?.disableMainMicroAppResource,
          )),
      console.log(`[isMicroAppEnabled] type ${n} enabled ${!e}`),
      !e && r
    );
  }
  return (console.log(`[isMicroAppEnabled] type ${n} enabled ${r}`), r);
}
export { c as D, t as M, E as U, s as a, g as b, f as i };
