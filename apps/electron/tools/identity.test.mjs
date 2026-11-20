import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Identity, validateBase } from '../src/identity.mjs';

const login = () => ({ ok:true,protocol:'oo-identity-v1',account_id:'internal-fixture-account',oo:'123456',oo_number_status:'assigned',sessionToken:'fixture-native-only-token',expires_in:60 });
const current = () => ({ ok:true,protocol:'oo-identity-v1',account_id:'internal-fixture-account',oo:'123456',oo_number_status:'assigned',email_verified:true,account_type:'ordinary' });
const input = { identifier:'person@example.test',password:'fixture-password-only' };
test('login confirms server session and exposes only public display fields', async()=>{
  const calls=[];
  const identity=new Identity('https://identity.example.test/max',async(base,route,options)=>{calls.push({base,route,options});return route.endsWith('/login')?login():current();});
  const view=await identity.login(input);
  assert.equal(view.authenticated,true);assert.equal(view.gameReady,false);
  assert.equal(calls[0].options.body.identifier_type,'email');
  assert.equal(calls[1].options.token,'fixture-native-only-token');
  assert.equal(calls[1].base,'https://identity.example.test/max');
  assert.doesNotMatch(JSON.stringify(view),/fixture-native|internal-fixture|password|account_id/);
});
test('mismatched identity and unverified email cannot log in',async()=>{
  for(const patch of [{account_id:'other'},{oo:'654321'},{email_verified:false},{oo_number_status:'unassigned'},{account_type:'unknown'}]){
    const identity=new Identity('https://identity.example.test',async(_base,route)=>route.endsWith('/login')?login():{...current(),...patch});
    await assert.rejects(identity.login(input),/校验失败/);assert.equal(identity.status().authenticated,false);
  }
});
test('logout wins a race with pending login verification',async()=>{
  let finish; const pending=new Promise(resolve=>{finish=resolve;});
  let requested;const reached=new Promise(resolve=>{requested=resolve;});
  const identity=new Identity('https://identity.example.test',async(_base,route)=>{if(route.endsWith('/login'))return login();requested();return pending;});
  const task=identity.login(input);await reached;await identity.logout();finish(current());
  await assert.rejects(task,/取消/);assert.equal(identity.status().authenticated,false);
});
test('failed server logout still clears local session immediately',async()=>{
  const identity=new Identity('https://identity.example.test',async(_base,route)=>{if(route.endsWith('/logout'))throw new Error('fixture outage');return route.endsWith('/login')?login():current();});
  await identity.login(input);await assert.rejects(identity.logout());assert.equal(identity.status().authenticated,false);
});
test('expiry and invalid login DTOs fail closed',async()=>{
  let now=0;
  const identity=new Identity('https://identity.example.test',async(_base,route)=>route.endsWith('/login')?login():current(),()=>now);
  await identity.login(input);now=60001;assert.equal(identity.status().authenticated,false);
  for(const patch of [{sessionToken:'bad\nheader'},{expires_in:9999},{oo:null},{account_id:''}]){
    const invalid=new Identity('https://identity.example.test',async()=>({...login(),...patch}));
    await assert.rejects(invalid.login(input));
  }
});
test('account base forbids downgrade, credentials, query and unexpected routes',()=>{
  for(const base of ['http://example.test','https://user:pass@example.test','https://example.test/max?token=x','https://example.test/other'])assert.throws(()=>validateBase(base));
  assert.equal(validateBase('https://example.test/max/'),'https://example.test/max');
});
for (const profile of ['cn-56.4.15.0','cn-56.5.13.0']) test('game grant matches '+profile+' and short expiry',async()=>{
  const encode=x=>Buffer.from(JSON.stringify(x)).toString('base64url');let patch={},seen;
  const claims={iss:'https://mrad.meowopia.com/max',aud:'mrad-max-cn',realm:'cn',scope:'game:login',profile,iat:5,nbf:5,exp:55,targets:[{server:10,channel:1}]};
  const reply=()=>({ok:true,protocol:'oo-mrad-game-grant-v1',grant:encode({alg:'RS256',typ:'mrad-cn-grant+jwt',kid:'fixture-public-key'})+'.'+encode({...claims,...patch})+'.Zml4dHVyZQ',expires_at:55,expires_in:50,server:10,channel:1,profile});
  const identity=new Identity('https://identity.example.test',async(_base,route,options)=>{if(route.endsWith('/grants')){seen=options;return reply();}if(route.endsWith('/logout')){assert.deepEqual(options.body,{});return {ok:true};}return route.endsWith('/login')?login():current();},()=>5000);
  await identity.login(input);const target={server:10,channel:1,profile};assert.equal((await identity.issueGameGrant(target)).expiresAt,55);assert.equal(seen.token,'fixture-native-only-token');assert.deepEqual(seen.body,target);assert.doesNotMatch(JSON.stringify(identity.status()),/grant\":|fixture-native-only-token/);
  for(const invalid of [{targets:[{server:2,channel:1}]},{profile:'cn-56.3.15.0'},{aud:'other'},{exp:100},{iat:-100,nbf:-100}]){patch=invalid;await assert.rejects(identity.issueGameGrant(target),/校验失败/);}patch={};await identity.logout();await assert.rejects(identity.issueGameGrant(target),/过期/);
});
test('logout cancels a grant that was being issued for the previous session',async()=>{
  let finish;const pending=new Promise(resolve=>{finish=resolve;});
  const identity=new Identity('https://identity.example.test',async(_base,route)=>route.endsWith('/grants')?pending:route.endsWith('/login')?login():route.endsWith('/logout')?{ok:true}:current());
  await identity.login(input);const issue=identity.issueGameGrant({server:10,channel:1,profile:'cn-56.4.15.0'});await identity.logout();finish({});await assert.rejects(issue,/已取消/);
});
