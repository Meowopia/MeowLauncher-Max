import test from 'node:test';
import assert from 'node:assert/strict';
import { MaxAccount, PLATFORM } from '../apps/official/max-account.mjs';
const valid = () => ({ok: true, uid: '00123456', username: '测试昵称', sessionToken: 'a'.repeat(64), expires_in: 3600, gameReady: false, protocol: 'platform-session-v1'});
const credentials = {identifierType: 'auto', identifier: 'MyAccount', password: 'test-only-password'};
test('current official platform origin and wire fields; token never reaches renderer view', async () => {
  assert.equal(PLATFORM, 'https://mrad.meowopia.com'); let seen;
  const c = new MaxAccount({transport: async (...args) => {seen = args; return {status: 200, body: valid()};}});
  const view = await c.login(credentials);
  assert.equal(seen[0], '/api/account/login'); assert.deepEqual(seen[1], {identifier_type: 'auto', identifier: 'MyAccount', password: credentials.password, intent: 'platform'});
  assert.deepEqual(view, {uid: '00123456', username: '测试昵称', gameReady: false});
  assert.ok(!JSON.stringify(view).includes('sessionToken')); assert.equal(JSON.stringify(c).includes('a'.repeat(64)), false);
});
test('rejects malformed service replies and does not create a session', async () => {
  for (const patch of [{uid: 12345678}, {uid: '00000000'}, {username: ''}, {sessionToken: 'bad'}, {expires_in: 0}, {expires_in: 90000}, {gameReady: 'true'}, {protocol: 'legacy'}, {unexpected: true}]) {
    const c = new MaxAccount({transport: async () => ({status: 200, body: {...valid(), ...patch}})});
    await assert.rejects(c.login(credentials)); assert.equal(c.view(), null);
  }
});
test('invalid input is rejected before network and numeric selectors remain explicit', async () => {
  let calls = 0; const c = new MaxAccount({transport: async () => {calls++; return {status: 200, body: valid()};}});
  for (const input of [{identifier: 'abc', password: '123456'}, {...credentials, password: 'short'}, {...credentials, identifierType: 'uid', identifier: 'abcd1234'}, {...credentials, identifierType: 'nickname'}, {...credentials, identifierType: '__proto__'}]) await assert.rejects(c.login(input));
  assert.equal(calls, 0);
  await c.login({...credentials, identifierType: 'id', identifier: '12345678'}); await c.login({...credentials, identifierType: 'uid', identifier: '12345678'}); assert.equal(calls, 2);
});
test('expiry clears session; logout clears memory even when server is unreachable', async () => {
  let now = 0; let logoutToken;
  const c = new MaxAccount({now: () => now, transport: async (endpoint, _payload, token) => {if (endpoint.endsWith('logout')) {logoutToken = token; throw new Error('offline');} return {status: 200, body: valid()};}});
  await c.login(credentials); now = 3600001; assert.equal(c.view(), null);
  await c.login(credentials); await c.logout(); assert.equal(logoutToken, 'a'.repeat(64)); assert.equal(c.view(), null);
});
test('logout cancels in-flight login and prevents stale session resurrection', async () => {
  let finish; const c = new MaxAccount({transport: () => new Promise(r => {finish = r;})});
  const pending = c.login(credentials); await c.logout(); finish({status: 200, body: valid()});
  await assert.rejects(pending, /取消/); assert.equal(c.view(), null);
});
test('failed login remains failed and raw server text is not displayed', async () => {
  const c = new MaxAccount({transport: async () => ({status: 401, body: {error: 'invalid_credentials', trace: 'private'}})});
  await assert.rejects(c.login(credentials), /账号或密码不正确/); assert.equal(c.view(), null);
});
const codeReply = {status:202,body:{ok:true,challenge_id:'private-challenge',retry_after:60,delivery:'queued'}};
test('registration binds challenge to email and purpose and never logs in automatically', async () => {
  const calls=[]; const c=new MaxAccount({transport:async (url,data)=>{calls.push({url,data}); return url.endsWith('sendCode') ? codeReply : {status:201,body:{ok:true,uid:'00123456',username:'Account1',provisioning:'pending',gameReady:false}};}});
  const view=await c.sendCode({email:' A@example.com ',purpose:'register'});
  assert.deepEqual(view,{retryAfter:60}); assert.equal(JSON.stringify(c).includes('private-challenge'),false);
  const input={email:'a@example.com',loginId:'Account1',code:'123456',password:'password123'};
  await assert.rejects(c.register({...input,email:'b@example.com'}),/先/);
  assert.deepEqual(await c.register(input),{uid:'00123456',provisioningPending:true});
  assert.equal(calls[1].data.challenge_id,'private-challenge'); assert.equal(calls[1].data.login_id,'Account1');
  assert.equal(c.view(),null); await assert.rejects(c.register(input),/先/);
});
test('resend cooldown cannot be bypassed by changing email, invalid responses do not create a challenge', async () => {
  let calls=0; const c=new MaxAccount({transport:async ()=>{calls++;return codeReply;}});
  await c.sendCode({email:'a@example.com',purpose:'register'});
  await assert.rejects(c.sendCode({email:'b@example.com',purpose:'register'}),/秒/); assert.equal(calls,1);
  const bad=new MaxAccount({transport:async ()=>({status:202,body:{...codeReply.body,delivery:'fake'}})});
  await assert.rejects(bad.sendCode({email:'a@example.com',purpose:'register'}));
  await assert.rejects(bad.register({email:'a@example.com',code:'123456',loginId:'Account1',password:'password123'}),/先/);
});
test('reset proof stays private and can be retried after second-stage transport failure', async () => {
  let proofCalls=0, resetCalls=0;
  const c=new MaxAccount({transport:async (url,data)=>{
    if(url.endsWith('sendCode'))return codeReply;
    if(url.endsWith('forgotPassword')){proofCalls++;return {status:200,body:{ok:true,resetToken:'r'.repeat(101)}};}
    resetCalls++; assert.equal(data.resetToken,'r'.repeat(101)); if(resetCalls===1)throw new Error('offline'); return {status:200,body:{ok:true}};
  }});
  await c.sendCode({email:'a@example.com',purpose:'reset'});
  const input={email:'a@example.com',code:'123456',password:'password123'};
  await assert.rejects(c.resetPassword(input),/offline/); assert.equal(JSON.stringify(c).includes('r'.repeat(101)),false);
  assert.deepEqual(await c.resetPassword(input),{reset:true}); assert.equal(proofCalls,1);assert.equal(resetCalls,2);
  await assert.rejects(c.resetPassword(input),/先/);assert.equal(c.view(),null);
});
test('expired challenges and logout prevent account operations', async () => {
  let now=0;const c=new MaxAccount({now:()=>now,transport:async ()=>codeReply});
  await c.sendCode({email:'a@example.com',purpose:'reset'});now=900001;
  await assert.rejects(c.resetPassword({email:'a@example.com',code:'123456',password:'password123'}),/先/);
  await c.sendCode({email:'a@example.com',purpose:'reset'});await c.logout();
  await assert.rejects(c.resetPassword({email:'a@example.com',code:'123456',password:'password123'}),/先/);
});
