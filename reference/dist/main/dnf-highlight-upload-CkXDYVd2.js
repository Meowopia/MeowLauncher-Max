import w from "fs";
import C from "path";
import R from "cos-nodejs-sdk-v5";
import $ from "moment";
import { g as b, H as T, L, b as N, B as p, c as k, l as x, d as I } from "./index-BgZHqsXn.js";
class r {
  static instance = null;
  http;
  initPromise = null;
  config = null;
  constructor() {}
  static async getInstance() {
    return (
      r.instance || ((r.instance = new r()), (r.instance.initPromise = r.instance.initialize())),
      await r.instance.initPromise,
      r.instance
    );
  }
  async initialize() {
    this.config = await b();
    const t = this.config.getServiceEndpoint("launcherHost") + "dnfsrv";
    (console.log("[DnfSrv] initialize baseURL", t),
      (this.http = new T({
        baseURL: t,
        headerBuilder: new L(),
      })));
  }
  /**
   * 上传 DNF 高光时刻。
   * 后台路径：POST /dnfsrv/dnf_highlight_upload
   * account_id / game_id 由 dnfsrv 从登录态读取，body 不传。
   */
  async uploadDnfHighlight(t, n) {
    await this.post("/dnf_highlight_upload", t, n);
  }
  // ================================ 基础方法 ================================
  async post(t, n, e) {
    return this.http.post(t, n, this.launcherResponseHandler, void 0, {
      maxRetries: 0,
      extraHeader: await N(e),
    });
  }
  async launcherResponseHandler(t) {
    if (!t || t.ret === void 0) throw new p(`launcher response error: ${JSON.stringify(t)}`, void 0, !0);
    if (t.ret === k.Ok) return t.data;
    throw (
      x(t.ret),
      new p(`Launcher response error: ret=${t.ret}, msg=${t.msg || "unknown"}`, t.msg || "服务异常，请稍后再试。", !0)
    );
  }
}
const P = 7,
  m = /* @__PURE__ */ new Set(["ENOTFOUND", "EAI_AGAIN", "ETIMEDOUT", "ECONNRESET"]),
  u = [1e3, 2e3, 4e3];
function B(c) {
  const t = c,
    n = t?.code || t?.error?.code || "";
  if (m.has(n)) return !0;
  const e = String(t?.message || "");
  for (const o of m) if (e.includes(o)) return !0;
  return !1;
}
function U(c, t, n, e) {
  return new Promise((o, h) => {
    c.putObject(
      {
        Bucket: t.bucket,
        Region: t.region,
        Key: n,
        Body: w.createReadStream(e),
      },
      (i, s) => {
        i ? h(i) : o(s);
      },
    );
  });
}
async function Y(c, t, n, e) {
  let o;
  const h = u.length + 1;
  for (let i = 0; i < h; i++)
    try {
      return await U(c, t, n, e);
    } catch (s) {
      if (((o = s), !B(s) || i >= u.length)) throw s;
      const l = u[i];
      (console.warn(`[dnf-highlight] COS put retry ${i + 1}/${u.length} after ${l}ms:`, s),
        await new Promise((a) => setTimeout(a, l)));
    }
  throw o;
}
async function z(c, t) {
  let n;
  try {
    n = JSON.parse(c);
  } catch (l) {
    console.warn("[dnf-highlight] 405 JSON parse failed:", l);
    return;
  }
  const { filePath: e, title: o, uploadType: h, emotion: i, extra_data: s } = n;
  if (!e) {
    console.warn("[dnf-highlight] filePath is empty");
    return;
  }
  if (!w.existsSync(e)) {
    console.warn("[dnf-highlight] file not found:", e);
    return;
  }
  try {
    const a = await (await I.getInstance()).getCosCredential(P, !0, 0);
    if (!a) {
      console.warn("[dnf-highlight] getCosCredential failed");
      return;
    }
    const y = new R({
        SecretId: a.tmp_secret_id,
        SecretKey: a.tmp_secret_key,
        SecurityToken: a.session_token,
      }),
      S = C.basename(e),
      O = $().format("YYYY-MM-DD"),
      g = `${a.dir.replace(/[/*]+$/, "")}/${O}/${Date.now()}_${S}`,
      E = await Y(y, a, g, e),
      d = a.cdn_host || "",
      f = d.startsWith("http") ? `${d}/${g}` : d ? `https://${d}/${g}` : `https://${E.Location}`;
    console.log("[dnf-highlight] COS upload success:", f);
    const _ = await r.getInstance(),
      H = {
        emotion: i ?? 0,
        ...(s || {}),
      };
    (await _.uploadDnfHighlight(
      {
        image_url: f,
        title: o || "",
        upload_type: h ?? 0,
        extra_data: JSON.stringify(H),
      },
      t,
    ),
      console.log("[dnf-highlight] backend report success"));
  } catch (l) {
    console.warn("[dnf-highlight] upload failed:", l);
  }
}
export { z as handleHighlightUpload };
