import { s as V, E as p, a as _, U as L } from "./index-BgZHqsXn.js";
function h(t) {
  return {
    withGameIdentify: !0,
    withOpenId: !0,
    gameIdentify: t,
  };
}
async function f(t) {
  return (await _(p.DNFAssistantCloudVersion, h(t))) ?? 0;
}
async function r(t, n) {
  await V(p.DNFAssistantCloudVersion, n, h(t));
}
async function A(t) {
  return (await _(p.DNFAssistantLocalDirty, h(t))) === !0;
}
async function c(t, n) {
  await V(p.DNFAssistantLocalDirty, n, h(t));
}
let g = Promise.resolve();
function D(t) {
  let n;
  const o = g;
  return (
    (g = new Promise((s) => {
      n = s;
    })),
    o.then(t).finally(() => n())
  );
}
async function S(t, n, o) {
  const s = { ...n, _version: o };
  (delete s.screenshot?.isDefaultSavePath,
    delete s.screenshot?.defaultSavePath,
    delete s._updatedAt,
    await (await L.getInstance()).saveAssistantSettings(String(t.channelId), JSON.stringify(s), t));
}
function b(t) {
  return typeof t._version == "number" && t._version > 0 ? t._version : t._updatedAt ? 1 : 0;
}
async function G(t) {
  if (!(t.channelId > 0)) {
    console.warn("[CloudSync] pullAndMerge skipped, invalid channelId:", t);
    return;
  }
  return D(async () => {
    const {
        getDnfAssistantSettings: n,
        writeLocalSettingsFromCloud: o,
        notifyGameModuleDnfAssistantSettingsChanged: s,
      } = await import("./index-BgZHqsXn.js").then((e) => e.ag),
      u = await (await L.getInstance()).getAssistantSettings(String(t.channelId), t);
    if (!u?.value) {
      if (await A(t)) {
        const i = await n(t),
          d = (await f(t)) + 1;
        (await S(t, i, d),
          await r(t, d),
          await c(t, !1),
          console.log("[CloudSync] cloud empty, pushed local, version:", d));
      } else console.log("[CloudSync] cloud empty, local not dirty, skip");
      return;
    }
    let a;
    try {
      a = JSON.parse(u.value);
    } catch {
      console.warn("[CloudSync] cloud data parse failed, uploading local");
      const e = await n(t);
      (await S(t, e, 1), await r(t, 1), await c(t, !1));
      return;
    }
    const l = b(a),
      y = await f(t),
      N = await A(t);
    if (l > y) {
      const i = (await n(t)).screenshot.savePath,
        { _version: P, _updatedAt: d, ...M } = a;
      (await o(t, M, i),
        await r(t, l),
        await c(t, !1),
        await s(t),
        console.log("[CloudSync] pulled newer cloud settings, version:", l));
    } else if (N) {
      const e = await n(t),
        i = Math.max(y, l) + 1;
      (await S(t, e, i),
        await r(t, i),
        await c(t, !1),
        console.log("[CloudSync] local dirty, pushed to cloud, version:", i));
    } else console.log("[CloudSync] in sync, version:", y);
  });
}
async function O(t) {
  return D(async () => {
    await c(t, !0);
    const { notifyGameModuleDnfAssistantSettingsChanged: n } = await import("./index-BgZHqsXn.js").then((o) => o.ag);
    await n(t);
  });
}
const k = 2e3;
let w = null,
  C = null;
function E(t) {
  if (!(t.channelId > 0)) {
    console.warn("[CloudSync] push skipped, invalid channelId:", t);
    return;
  }
  ((C = t),
    w && clearTimeout(w),
    (w = setTimeout(() => {
      w = null;
      const n = C;
      ((C = null),
        n &&
          D(async () => {
            if (!(await A(n))) {
              console.log("[CloudSync] debounce: not dirty, skip push");
              return;
            }
            const { getDnfAssistantSettings: s } = await import("./index-BgZHqsXn.js").then((l) => l.ag),
              v = await f(n),
              u = await s(n),
              a = v + 1;
            (await S(n, u, a),
              await r(n, a),
              await c(n, !1),
              console.log("[CloudSync] debounced push complete, version:", a));
          }).catch((o) => {
            console.warn("[CloudSync] debounced push failed:", o);
          }));
    }, k)));
}
export { E as debouncedPushToCloud, O as markDirtyAndNotify, G as pullAndMerge };
