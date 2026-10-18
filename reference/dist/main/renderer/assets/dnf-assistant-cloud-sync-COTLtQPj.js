const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      "./index-8UkLaQH4.js",
      "./tailwind-DQtP6n5j.js",
      "./tailwind-g2nTid1M.css",
      "./index-DjC31G_n.js",
      "./electron-BApK-5tJ.js",
      "./path-BkOl0AGO.js",
      "./fs-CoXPT_3z.js",
      "./configs-4OMm7zpv.js",
      "./dnf-game-assist-DeIVt-Rn.js",
      "./basesrv-74goQQzz.js",
      "./websocket-B1Mj7-OZ.js",
      "./upgrader-CAAdElCq.js",
      "./lodash-CCyj-dLb.js",
      "./thin-client-dnf-KKRpFLK5.js",
      "./index-DNT89nIR.js",
      "./pet-nZa_Q1Is.js",
      "./time-BWLc1WNQ.js",
    ]),
) => i.map((i) => d[i]);
import { ae as D, J as h } from "./tailwind-DQtP6n5j.js";
import { s as V, a as L, U as P } from "./index-8UkLaQH4.js";
import "./index-DjC31G_n.js";
import "./electron-BApK-5tJ.js";
import "./path-BkOl0AGO.js";
import "./fs-CoXPT_3z.js";
import "F:\\agent\\workspace\\320817738_2.0\\913\\launcher\\node_modules\\.pnpm\\registry-js@1.16.1\\node_modules\\registry-js\\build\\Release\\registry.node";
import "./configs-4OMm7zpv.js";
import "./dnf-game-assist-DeIVt-Rn.js";
import "./basesrv-74goQQzz.js";
import "./websocket-B1Mj7-OZ.js";
import "./upgrader-CAAdElCq.js";
import "./lodash-CCyj-dLb.js";
import "./thin-client-dnf-KKRpFLK5.js";
import "./index-DNT89nIR.js";
import "./pet-nZa_Q1Is.js";
import "./time-BWLc1WNQ.js";
function v(t) {
  return { withGameIdentify: !0, withOpenId: !0, gameIdentify: t };
}
async function C(t) {
  return (await L(h.DNFAssistantCloudVersion, v(t))) ?? 0;
}
async function d(t, n) {
  await V(h.DNFAssistantCloudVersion, n, v(t));
}
async function A(t) {
  return (await L(h.DNFAssistantLocalDirty, v(t))) === !0;
}
async function c(t, n) {
  await V(h.DNFAssistantLocalDirty, n, v(t));
}
let m = Promise.resolve();
function g(t) {
  let n;
  const s = m;
  return (
    (m = new Promise((o) => {
      n = o;
    })),
    s.then(t).finally(() => n())
  );
}
async function S(t, n, s) {
  const o = { ...n, _version: s };
  (delete o.screenshot?.isDefaultSavePath,
    delete o.screenshot?.defaultSavePath,
    delete o._updatedAt,
    await (await P.getInstance()).saveAssistantSettings(String(t.channelId), JSON.stringify(o), t));
}
function N(t) {
  return typeof t._version == "number" && t._version > 0 ? t._version : t._updatedAt ? 1 : 0;
}
async function X(t) {
  if (!(t.channelId > 0)) {
    console.warn("[CloudSync] pullAndMerge skipped, invalid channelId:", t);
    return;
  }
  return g(async () => {
    const {
        getDnfAssistantSettings: n,
        writeLocalSettingsFromCloud: s,
        notifyGameModuleDnfAssistantSettingsChanged: o,
      } = await D(
        async () => {
          const {
            getDnfAssistantSettings: i,
            writeLocalSettingsFromCloud: e,
            notifyGameModuleDnfAssistantSettingsChanged: _,
          } = await import("./index-8UkLaQH4.js").then((l) => l.d);
          return {
            getDnfAssistantSettings: i,
            writeLocalSettingsFromCloud: e,
            notifyGameModuleDnfAssistantSettingsChanged: _,
          };
        },
        __vite__mapDeps([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16]),
        import.meta.url,
      ),
      w = await (await P.getInstance()).getAssistantSettings(String(t.channelId), t);
    if (!w?.value) {
      if (await A(t)) {
        const e = await n(t),
          l = (await C(t)) + 1;
        (await S(t, e, l),
          await d(t, l),
          await c(t, !1),
          console.log("[CloudSync] cloud empty, pushed local, version:", l));
      } else console.log("[CloudSync] cloud empty, local not dirty, skip");
      return;
    }
    let a;
    try {
      a = JSON.parse(w.value);
    } catch {
      console.warn("[CloudSync] cloud data parse failed, uploading local");
      const i = await n(t);
      (await S(t, i, 1), await d(t, 1), await c(t, !1));
      return;
    }
    const r = N(a),
      u = await C(t),
      E = await A(t);
    if (r > u) {
      const e = (await n(t)).screenshot.savePath,
        { _version: _, _updatedAt: l, ...M } = a;
      (await s(t, M, e),
        await d(t, r),
        await c(t, !1),
        await o(t),
        console.log("[CloudSync] pulled newer cloud settings, version:", r));
    } else if (E) {
      const i = await n(t),
        e = Math.max(u, r) + 1;
      (await S(t, i, e),
        await d(t, e),
        await c(t, !1),
        console.log("[CloudSync] local dirty, pushed to cloud, version:", e));
    } else console.log("[CloudSync] in sync, version:", u);
  });
}
async function Y(t) {
  return g(async () => {
    await c(t, !0);
    const { notifyGameModuleDnfAssistantSettingsChanged: n } = await D(
      async () => {
        const { notifyGameModuleDnfAssistantSettingsChanged: s } = await import("./index-8UkLaQH4.js").then((o) => o.d);
        return { notifyGameModuleDnfAssistantSettingsChanged: s };
      },
      __vite__mapDeps([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16]),
      import.meta.url,
    );
    await n(t);
  });
}
const O = 2e3;
let p = null,
  f = null;
function Z(t) {
  if (!(t.channelId > 0)) {
    console.warn("[CloudSync] push skipped, invalid channelId:", t);
    return;
  }
  ((f = t),
    p && clearTimeout(p),
    (p = setTimeout(() => {
      p = null;
      const n = f;
      ((f = null),
        n &&
          g(async () => {
            if (!(await A(n))) {
              console.log("[CloudSync] debounce: not dirty, skip push");
              return;
            }
            const { getDnfAssistantSettings: o } = await D(
                async () => {
                  const { getDnfAssistantSettings: r } = await import("./index-8UkLaQH4.js").then((u) => u.d);
                  return { getDnfAssistantSettings: r };
                },
                __vite__mapDeps([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16]),
                import.meta.url,
              ),
              y = await C(n),
              w = await o(n),
              a = y + 1;
            (await S(n, w, a),
              await d(n, a),
              await c(n, !1),
              console.log("[CloudSync] debounced push complete, version:", a));
          }).catch((s) => {
            console.warn("[CloudSync] debounced push failed:", s);
          }));
    }, O)));
}
export { Z as debouncedPushToCloud, Y as markDirtyAndNotify, X as pullAndMerge };
