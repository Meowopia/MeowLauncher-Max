// Same platform-session-v1 contract as packages/launcher-core/src/platform_identity.rs.
// Max-only overlay: never packaged into the public Beta edition.
import https from 'node:https';
export const PLATFORM = 'https://mrad.meowopia.com';
const unavailable = () => new Error('账号服务暂不可用，请稍后重试。');
const passwordValid = value => typeof value === 'string' && [...value].length >= 6 && [...value].length <= 128 && !/[\x00-\x1f\x7f]/.test(value);
function emailValue(value) {
  if (typeof value !== 'string') throw new Error('请输入有效邮箱。');
  const email = value.trim().toLowerCase();
  if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) throw new Error('请输入有效邮箱。');
  return email;
}
function checked(response, expected) {
  if (response?.status === expected && response.body?.ok === true) return response.body;
  const code = response?.body?.error || response?.body?.code;
  const messages = {invalid_code: '验证码不正确或已过期。', invalid_login_id: '登录 ID 须为 4–32 位英文字母或数字。', login_id_taken: '该登录 ID 已被使用。', email_taken: '该邮箱已被使用。', mail_unavailable: '邮件服务暂不可用，请稍后重试。', maintenance: '账号服务维护中，请稍后重试。', rate_limited: '操作频繁，请稍后重试。', invalid_session: '登录已失效，请重新登录。'};
  throw new Error(response?.status === 429 ? messages.rate_limited : messages[code] || '操作未完成，请稍后重试。');
}
function request(endpoint, payload, token) {
  return new Promise((resolve, reject) => {
    const body = payload === undefined ? null : JSON.stringify(payload);
    const req = https.request(new URL(endpoint, PLATFORM), {method: body ? 'POST' : 'GET', minVersion: 'TLSv1.3', timeout: 12000, headers: {'User-Agent': 'MeowLauncherMax/26.3-snapshot-1', Accept: 'application/json', ...(body ? {'Content-Type': 'application/json', 'Content-Length': Buffer.byteLength(body)} : {}), ...(token ? {Authorization: `Bearer ${token}`} : {})}}, response => {
      let size = 0; const chunks = [];
      response.on('data', chunk => {size += chunk.length; if (size > 65536) {response.destroy(); reject(unavailable());} else chunks.push(chunk);});
      response.on('end', () => {try {resolve({status: response.statusCode, body: JSON.parse(Buffer.concat(chunks).toString('utf8'))});} catch {reject(unavailable());}});
      response.on('error', () => reject(unavailable()));
    });
    req.on('timeout', () => req.destroy()); req.on('error', () => reject(unavailable()));
    if (body) req.write(body); req.end();
  });
}
export class MaxAccount {
  #session = null; #epoch = 0;
  #challenges = new Map(); #pendingCode = new Set(); #accountBusy = false;
  constructor({transport = request, now = Date.now} = {}) {this.transport = transport; this.now = now;}
  view() {
    if (!this.#session || this.#session.deadline <= this.now()) {this.#session = null; return null;}
    const {uid, username, gameReady} = this.#session; return {uid, username, gameReady};
  }
  // Main-process admission seam, never registered as an account IPC method.
  admissionIdentity() {
    const view = this.view(); return view ? {revision: this.#epoch, gameReady: view.gameReady} : null;
  }
  withGameSession(operation) {
    if (!this.view()) throw Object.assign(new Error('登录已失效。'), {code:'identity_changed'});
    return operation(Object.freeze({bearer:this.#session.token}));
  }
  async login(input) {
    const epoch = ++this.#epoch; this.#session = null;
    if (!input || typeof input.identifier !== 'string' || typeof input.password !== 'string') throw new Error('请输入账号和密码。');
    const identifier = input.identifier.trim(); const kind = input.identifierType || 'auto';
    if (!['auto', 'id', 'uid', 'email'].includes(kind)) throw new Error('该登录方式暂未开放。');
    const isId = /^[a-z0-9]{4,32}$/i.test(identifier), isUid = /^\d{8}$/.test(identifier) && identifier !== '00000000', isEmail = identifier.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(identifier);
    if (!({auto: isId || isUid || isEmail, id: isId, uid: isUid, email: isEmail})[kind]) throw new Error('请输入有效的登录 ID、UID 或邮箱。');
    if ([...input.password].length < 6 || [...input.password].length > 128 || /[\x00-\x1f\x7f]/.test(input.password)) throw new Error('请输入 6–128 位密码。');
    const response = await this.transport('/api/account/login', {identifier_type: kind, identifier, password: input.password, intent: 'platform'});
    if (epoch !== this.#epoch) throw new Error('此次登录已取消，请重新登录。');
    const {status, body: r} = response;
    if (status !== 200) {
      if (status === 401 && (r?.error === 'invalid_credentials' || r?.code === 'invalid_credentials')) throw new Error('账号或密码不正确。');
      if (status === 429) throw new Error('操作频繁，请稍后重试。');
      if (r?.error === 'ambiguous_identifier' || r?.code === 'ambiguous_identifier') throw new Error('该账号存在歧义，请明确选择登录 ID 或 UID。');
      if (r?.error === 'maintenance' || r?.code === 'maintenance') throw new Error('账号服务维护中，请稍后重试。');
      throw unavailable();
    }
    const fields = ['ok','uid','username','sessionToken','expires_in','gameReady','protocol'];
    if (!r || Object.keys(r).some(k => !fields.includes(k)) || r.ok !== true || typeof r.uid !== 'string' || !/^\d{8}$/.test(r.uid) || r.uid === '00000000' || typeof r.username !== 'string' || !r.username.trim() || [...r.username].length > 64 || /[\x00-\x1f\x7f]/.test(r.username) || r.protocol !== 'platform-session-v1' || typeof r.sessionToken !== 'string' || !/^[a-f0-9]{64}$/.test(r.sessionToken) || !Number.isSafeInteger(r.expires_in) || r.expires_in <= 5 || r.expires_in > 86400 || typeof r.gameReady !== 'boolean') throw unavailable();
    this.#session = {uid: r.uid, username: r.username, token: r.sessionToken, deadline: this.now() + r.expires_in * 1000, gameReady: r.gameReady};
    return this.view();
  }
  async logout() {
    ++this.#epoch; const old = this.#session; this.#session = null; this.#challenges.clear();
    if (old) {try {await this.transport('/api/account/logout', {}, old.token);} catch {}}
    return {loggedOut: true};
  }
  async sendCode(input) {
    const email = emailValue(input?.email), purpose = input?.purpose;
    if (!['register', 'reset'].includes(purpose)) throw new Error('不支持的验证码用途。');
    if (this.#accountBusy || this.#pendingCode.has(purpose)) throw new Error('请求处理中，请稍候。');
    const previous = this.#challenges.get(purpose);
    // Cooldown applies per purpose, even when the email input changes.
    if (previous && previous.retryAt > this.now()) throw new Error(`请在 ${Math.ceil((previous.retryAt - this.now()) / 1000)} 秒后重试。`);
    const epoch = this.#epoch;
    this.#pendingCode.add(purpose);
    try {
      const r = checked(await this.transport('/api/account/sendCode', {email, purpose}), 202);
      if (typeof r.challenge_id !== 'string' || !r.challenge_id || r.challenge_id.length > 256 || /[\x00-\x1f]/.test(r.challenge_id) || !Number.isSafeInteger(r.retry_after) || r.retry_after < 0 || r.retry_after > 3600 || r.delivery !== 'queued') throw unavailable();
      if (epoch !== this.#epoch) throw new Error('此次操作已取消，请重新获取验证码。');
      this.#challenges.set(purpose, {email, id: r.challenge_id, retryAt: this.now() + r.retry_after * 1000, deadline: this.now() + 900000});
      return {retryAfter: r.retry_after};
    } finally {this.#pendingCode.delete(purpose);}
  }
  #challenge(input, purpose) {
    const email = emailValue(input?.email), entry = this.#challenges.get(purpose);
    if (!entry || entry.email !== email || entry.deadline <= this.now()) throw new Error('请先为此邮箱获取验证码。');
    if (typeof input.code !== 'string' || !/^\d{6}$/.test(input.code)) throw new Error('请输入 6 位邮箱验证码。');
    return entry;
  }
  async register(input) {
    if (this.#accountBusy || this.#pendingCode.size) throw new Error('请求处理中，请稍候。');
    const entry = this.#challenge(input, 'register');
    if (typeof input.loginId !== 'string' || !/^[a-z0-9]{4,32}$/i.test(input.loginId)) throw new Error('登录 ID 须为 4–32 位英文字母或数字。');
    if (!passwordValid(input.password)) throw new Error('请输入 6–128 位密码。');
    const nickname = input.nickname?.trim() || '';
    if (typeof nickname !== 'string' || [...nickname].length > 64 || /[\x00-\x1f\x7f]/.test(nickname)) throw new Error('昵称最多 64 个字符。');
    const epoch = this.#epoch; this.#accountBusy = true;
    try {
      const r = checked(await this.transport('/api/account/register', {login_id: input.loginId, ...(nickname ? {username: nickname} : {}), email: entry.email, code: input.code, password: input.password, challenge_id: entry.id}), 201);
      if (epoch !== this.#epoch) throw new Error('此次操作已取消，请重新登录确认账号状态。');
      if (typeof r.uid !== 'string' || !/^\d{8}$/.test(r.uid) || r.uid === '00000000' || r.provisioning !== 'pending' || r.gameReady !== false) throw unavailable();
      this.#challenges.delete('register');
      return {uid: r.uid, provisioningPending: true};
    } finally {this.#accountBusy = false;}
  }
  async resetPassword(input) {
    if (this.#accountBusy || this.#pendingCode.size) throw new Error('请求处理中，请稍候。');
    const entry = this.#challenge(input, 'reset');
    if (!passwordValid(input.password)) throw new Error('请输入 6–128 位新密码。');
    const epoch = this.#epoch; this.#accountBusy = true;
    try {
      if (!entry.proof || entry.proofDeadline <= this.now()) {
        const proof = checked(await this.transport('/api/account/forgotPassword', {email: entry.email, code: input.code, challenge_id: entry.id}), 200);
        if (typeof proof.resetToken !== 'string' || proof.resetToken.length !== 101 || /[\x00-\x20\x7f]/.test(proof.resetToken)) throw unavailable();
        entry.proof = proof.resetToken; entry.proofDeadline = this.now() + 300000;
      }
      if (epoch !== this.#epoch) throw new Error('此次操作已取消，请重新获取验证码。');
      checked(await this.transport('/api/account/resetPassword', {resetToken: entry.proof, newPassword: input.password}), 200);
      ++this.#epoch; this.#session = null; this.#challenges.clear();
      return {reset: true};
    } finally {this.#accountBusy = false;}
  }
}
