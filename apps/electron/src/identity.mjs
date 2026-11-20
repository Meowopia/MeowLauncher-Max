import https from 'node:https';
import {supportsClientProfile} from './client-profiles.mjs';

const fail = (code, message) => Object.assign(new Error(message), { code });
const oo = value => typeof value === 'string' && /^(?:[0-9]{5}|[1-9][0-9]{5,11})$/.test(value);
export function validateBase(value) {
  const url = new URL(value);
  if (url.protocol !== 'https:' || url.username || url.password || url.search || url.hash || !['', '/', '/max', '/max/'].includes(url.pathname)) throw fail('config_invalid', '账号服务地址必须是 HTTPS，路径仅支持 /max。');
  return url.href.replace(/\/$/, '');
}
export function requestJson(base, route, { method = 'GET', body, token } = {}) {
  return new Promise((resolve, reject) => {
    const bytes = body === undefined ? undefined : Buffer.from(JSON.stringify(body));
    const req = https.request(validateBase(base) + route, { method, headers: {
      accept: 'application/json', 'cache-control': 'no-store',
      ...(bytes ? { 'content-type': 'application/json', 'content-length': bytes.length } : {}),
      ...(token ? { authorization: `Bearer ${token}` } : {})
    } }, response => {
      const chunks = []; let size = 0;
      response.on('error', () => reject(fail('identity_unavailable', '账号服务连接中断。')));
      response.on('data', chunk => {
        size += chunk.length;
        if (size > 65536) response.destroy(new Error('response too large'));
        else chunks.push(chunk);
      });
      response.on('end', () => {
        const code = response.statusCode;
        if (code !== 200) return reject(fail(`identity_http_${code}`, code === 401 ? '账号或密码无效。' : code === 429 ? '请求过于频繁，请稍后再试。' : '账号服务暂不可用。'));
        if (!/^application\/json(?:;|$)/i.test(response.headers['content-type'] ?? '')) return reject(fail('identity_response', '账号服务响应格式无效。'));
        try { resolve(JSON.parse(Buffer.concat(chunks).toString('utf8'))); }
        catch { reject(fail('identity_response', '账号服务响应格式无效。')); }
      });
    });
    req.setTimeout(12000, () => req.destroy(new Error('timeout')));
    req.on('error', () => reject(fail('identity_unavailable', '账号服务暂不可用，请检查连接。')));
    req.end(bytes);
  });
}
export class Identity {
  #session = null; #generation = 0;
  constructor(base, transport = requestJson, now = () => Date.now()) { this.base = validateBase(base); this.transport = transport; this.now = now; }
  status() {
    const session = this.#session;
    if (!session || session.deadline <= this.now()) return { authenticated: false, gameReady: false };
    return { protocol: 'oo-identity-v1', authenticated: true, oo: session.oo, username: session.oo ?? 'OO账号', gameReady: false, grantStatus: 'pending' };
  }
  async login(input) {
    const generation = ++this.#generation; this.#session = null;
    const identifier = typeof input?.identifier === 'string' ? input.identifier.trim() : '';
    const password = input?.password;
    const kind = oo(identifier) ? 'oo' : /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(identifier) && identifier.length <= 254 ? 'email' : null;
    if (!kind || typeof password !== 'string' || password.length < 8 || password.length > 128 || /[\x00-\x1f\x7f-\x9f]/.test(password)) throw fail('invalid_credentials', '请输入有效邮箱或 OO，以及 8–128 位密码。');
    const reply = await this.transport(this.base, '/api/identity/v1/login', { method: 'POST', body: { identifier_type: kind, identifier, password } });
    if (!reply || reply.ok !== true || reply.protocol !== 'oo-identity-v1' || typeof reply.account_id !== 'string' || !reply.account_id.trim() || reply.account_id.length > 4096 || /[\x00-\x1f\x7f]/.test(reply.account_id) || typeof reply.sessionToken !== 'string' || !reply.sessionToken || reply.sessionToken.length > 4096 || /\s|[\x00-\x1f\x7f]/.test(reply.sessionToken) || !Number.isInteger(reply.expires_in) || reply.expires_in < 1 || reply.expires_in > 3600 || !(reply.oo_number_status === 'assigned' && oo(reply.oo) || reply.oo_number_status === 'unassigned' && reply.oo === null)) throw fail('identity_response', '账号服务响应校验失败。');
    const session = { token: reply.sessionToken, account: reply.account_id, oo: reply.oo, deadline: this.now() + reply.expires_in * 1000 };
    reply.sessionToken = '';
    if (generation !== this.#generation) throw fail('login_cancelled', '本次登录已取消。');
    const current = await this.transport(this.base, '/api/identity/v1/session', { token: session.token });
    if (generation !== this.#generation) throw fail('login_cancelled', '本次登录已取消。');
    if (current?.ok !== true || current.protocol !== 'oo-identity-v1' || current.account_id !== session.account || current.oo !== session.oo || current.oo_number_status !== (session.oo === null ? 'unassigned' : 'assigned') || current.email_verified !== true || session.deadline <= this.now() || current.account_type != null && !['admin', 'test', 'ordinary', 'unassigned'].includes(current.account_type)) throw fail('identity_response', '账号会话校验失败。');
    this.#session = session;
    return this.status();
  }
  async logout() {
    ++this.#generation;
    const session = this.#session; this.#session = null;
    if (session) {
      const result = await this.transport(this.base, '/api/identity/v1/logout', { method: 'POST', token: session.token,body:{} });
      if (result?.ok !== true) throw fail('logout_unconfirmed', '本机已退出，服务端退出结果未确认。');
    }
    return this.status();
  }
  async issueGameGrant(target){
    const generation=this.#generation,session=this.#session,now=Math.floor(this.now()/1000);
    if(!session||session.deadline<=this.now())throw fail('login_required','账号会话已过期，请重新登录。');
    if(!supportsClientProfile(target?.profile)||!['server','channel'].every(key=>Number.isInteger(target[key])&&target[key]>=1&&target[key]<=255))throw fail('invalid_target','游戏授权目标无效，请更新区服配置。');
    const body={server:target.server,channel:target.channel,profile:target.profile};
    const reply=await this.transport(this.base,'/api/identity/v1/game/mrad/grants',{method:'POST',body,token:session.token});
    if(generation!==this.#generation||session!==this.#session||session.deadline<=this.now())throw fail('login_cancelled','账号状态已变更，本次游戏授权已取消。');
    const invalid=()=>fail('game_grant_invalid','游戏授权响应校验失败。');
    if(reply?.ok!==true||reply.protocol!=='oo-mrad-game-grant-v1'||reply.server!==body.server||reply.channel!==body.channel||reply.profile!==body.profile||!Number.isInteger(reply.expires_in)||reply.expires_in<1||reply.expires_in>60||!Number.isInteger(reply.expires_at)||reply.expires_at<=Math.floor(this.now()/1000)||reply.expires_at>now+90||typeof reply.grant!=='string'||reply.grant.length>16384||!/^[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+$/.test(reply.grant))throw invalid();
    let header,claims;try{const parts=reply.grant.split('.');header=JSON.parse(Buffer.from(parts[0],'base64url'));claims=JSON.parse(Buffer.from(parts[1],'base64url'));}catch{throw invalid();}
    if(header.alg!=='RS256'||header.typ!=='mrad-cn-grant+jwt'||typeof header.kid!=='string'||!header.kid||header.kid.startsWith('mrad-dev-admission-')||claims.iss!=='https://mrad.meowopia.com/max'||claims.aud!=='mrad-max-cn'||claims.scope!=='game:login'||claims.realm!=='cn'||claims.profile!==body.profile||claims.exp!==reply.expires_at||!Number.isInteger(claims.iat)||!Number.isInteger(claims.nbf)||claims.nbf!==claims.iat||claims.exp-claims.iat>60||claims.exp<=claims.iat||claims.iat>Math.floor(this.now()/1000)+30||!Array.isArray(claims.targets)||claims.targets.length!==1||claims.targets[0].server!==body.server||claims.targets[0].channel!==body.channel)throw invalid();
    // This is a TLS/shape/target check. Cryptographic verification stays with Core/server.
    const result={grant:reply.grant,expiresAt:reply.expires_at};reply.grant='';return result;
  }
  async revokeGameGrants(){
    const session=this.#session;if(!session)return;
    const reply=await this.transport(this.base,'/api/identity/v1/game/mrad/revoke',{method:'POST',token:session.token,body:{}});
    if(reply?.ok!==true)throw fail('game_revoke_unconfirmed','游戏授权撤销尚未确认。');
  }
}
