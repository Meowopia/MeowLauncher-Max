import { B as a } from "./basesrv-74goQQzz.js";
let t;
async function o() {
  const r = s();
  if (t) {
    if (Math.abs(t.timestamp - t.lastRefreshTime) < 2e3) return (console.log("getServerTimeStamp", r), r);
    const e = r - t.lastRefreshTime;
    if (e <= t.clientRefreshDuration && e > 0) {
      const i = t.timestamp + e;
      return (console.log("getServerTimeStamp", i), i);
    }
  }
  try {
    const { UnixMilliTimestamp: e, ClientRefreshDuration: i } = await (await a.getInstance()).getServerTimestamp();
    return (
      (t = { timestamp: e, clientRefreshDuration: i * 1e3, lastRefreshTime: r }),
      console.log("getServerTimeStamp", e),
      e
    );
  } catch (e) {
    return (console.error("getServerTimestamp error", e), console.log("getServerTimeStamp", r), r);
  }
}
function s() {
  return Date.now();
}
export { o as g };
