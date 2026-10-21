import test from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';
import {once} from 'node:events';
import {MaxAdmission,MemoryTicket,mapHostOutcome} from '../apps/official/max-admission.mjs';
import {MaxAccount} from '../apps/official/max-account.mjs';
import {registerMaxAdmissionIpc} from '../apps/official/max-admission-ipc.mjs';
import {stageAdmission} from './stage-admission.mjs';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
const ticket='Aa0Bb1Cc2Dd3Ee4Ff5Gg6Hh7Ii8Jj9Kk';
const target={id:'115us-test',realm:'offline'};
const delay=()=>{let resolve;const promise=new Promise(r=>resolve=r);return {promise,resolve};};
function fixture(overrides={}) {
  let revision=1,now=0,issued=0,bound=0;const requests=[];
  const account={admissionIdentity:()=>({revision,gameReady:true}),withGameSession:fn=>fn({bearer:'private-platform-session'})};
  const result=(ctx,state,extra={})=>({requestId:ctx.requestId,targetId:ctx.target.id,state,...extra});
  const issuedResult=ctx=>result(ctx,'issued',{ticket,remainingSeconds:300});
  const boundResult=ctx=>result(ctx,'bound',{hostProofVerified:true,sessionBound:true,sessionActive:true,generationVerified:true});
  const provider={issue:async ctx=>{issued++;requests.push(ctx.requestId);return issuedResult(ctx);},query:async ctx=>issuedResult(ctx),cancel:async ctx=>result(ctx,'cancelled'),...overrides.provider};
  const adapter={available:true,bind:async ctx=>{bound++;assert.equal(ctx.ticket.toString(),ticket);return boundResult(ctx);},query:async ctx=>boundResult(ctx),cancel:async ctx=>result(ctx,'cancelled'),...overrides.adapter};
  const machine=new MaxAdmission({account:overrides.account||account,provider,adapter,now:()=>now,newId:()=>`request-${issued+1}`});
  return {machine,provider,adapter,account,result,issuedResult,boundResult,requests,changeIdentity:()=>revision++,advance:n=>now+=n,counts:()=>({issued,bound})};
}
test('account platform session stays private and expiry/epoch form admission boundary',async()=>{
 const account=new MaxAccount({transport:async()=>({status:200,body:{ok:true,uid:'00123456',username:'test',sessionToken:'a'.repeat(64),expires_in:3600,gameReady:true,protocol:'platform-session-v1'}})});
 await account.login({identifier:'TestAccount',password:'fixture-password'});
 assert.equal(account.admissionIdentity().gameReady,true);assert.equal(await account.withGameSession(s=>s.bearer.length),64);
 assert.ok(!JSON.stringify(account).includes('a'.repeat(64)));await account.logout();assert.equal(account.admissionIdentity(),null);assert.throws(()=>account.withGameSession(()=>{}),/失效/);
});
test('memory carrier rejects old/invalid formats, zeroes borrowed bytes and expires',async()=>{
 let now=0;for(const value of ['a1.'+'a'.repeat(43),'x'.repeat(31),'x'.repeat(33),'中'.repeat(32),'a'.repeat(31)+'_'])assert.throws(()=>new MemoryTicket(value,300));
 for(const ttl of [0,301,Infinity])assert.throws(()=>new MemoryTicket(ticket,ttl));
 const secret=new MemoryTicket(ticket,300,()=>now);let borrowed;await secret.use(bytes=>{borrowed=bytes;assert.equal(bytes.toString(),ticket);});assert.ok(borrowed.every(n=>n===0));assert.ok(!JSON.stringify(secret).includes(ticket));now=300000;await assert.rejects(secret.use(()=>{}),{code:'ticket_expired'});
});
test('successful binding clears ticket; 5 minute TTL is not active session lifetime',async()=>{
 const f=fixture();assert.equal((await f.machine.start(target)).phase,'ready');f.advance(600000);assert.equal((await f.machine.resume()).phase,'ready');assert.deepEqual(f.counts(),{issued:1,bound:1});assert.ok(!JSON.stringify(f.machine.view()).includes(ticket));assert.equal(JSON.stringify(f.machine),'{}');
});
test('missing adapter or login cannot issue or launch; account login is not admission',async()=>{
 const f=fixture({adapter:{available:false}});await assert.rejects(f.machine.start(target),{code:'game_adapter_pending'});assert.equal(f.counts().issued,0);
 const g=fixture({account:{admissionIdentity:()=>null}});await assert.rejects(g.machine.start(target),{code:'login_required'});
 const h=fixture({account:{admissionIdentity:()=>({revision:1,gameReady:false})}});await assert.rejects(h.machine.start(target),{code:'game_provisioning'});
});
test('duplicate start shares one operation; different target cannot steal pending request',async()=>{
 const wait=delay(),f=fixture();f.provider.issue=async ctx=>{await wait.promise;return f.issuedResult(ctx);};
 const a=f.machine.start(target),b=f.machine.start(target);assert.equal(a,b);await assert.rejects(f.machine.start({...target,id:'other'}),{code:'attempt_in_progress'});wait.resolve();assert.equal((await a).phase,'ready');await assert.rejects(f.machine.start(target),{code:'game_running'});
});
test('lost issue reply recovers original request through issuer query without new issue',async()=>{
 const f=fixture();let issuedId,queriedId;f.provider.issue=async ctx=>{issuedId=ctx.requestId;throw new Error(ticket);};f.provider.query=async ctx=>{queriedId=ctx.requestId;return f.issuedResult(ctx);};assert.equal((await f.machine.start(target)).phase,'ready');assert.equal(issuedId,queriedId);
});
test('hash-only issuer missing raw token remains recoverable pending, never blind reissues',async()=>{
 const f=fixture();let calls=0;f.provider.issue=async()=>{calls++;throw Error('lost');};f.provider.query=async ctx=>f.result(ctx,'issued');const first=await f.machine.start(target);assert.equal(first.code,'issue_recovery_pending');await f.machine.resume();assert.equal(f.machine.view().requestId,first.requestId);assert.equal(calls,1);assert.equal(f.counts().bound,0);
});
test('lost bind reply queries committed result once, does not bind twice',async()=>{
 const f=fixture();let binds=0,queries=0;f.adapter.bind=async()=>{binds++;throw new Error('lost response');};f.adapter.query=async ctx=>{queries++;return f.boundResult(ctx);};assert.equal((await f.machine.start(target)).phase,'ready');await f.machine.resume();assert.equal(binds,1);assert.equal(queries,1);
});
test('timeout/cancel stays unknown until exact retirement, late bound cannot become ready',async()=>{
 const wait=delay(),f=fixture();f.adapter.bind=async()=>{await wait.promise;throw Error('timeout');};f.adapter.query=async()=>{throw Error('timeout');};f.adapter.cancel=async()=>{throw Error('timeout');};const started=f.machine.start(target);await new Promise(r=>setImmediate(r));const cancel=f.machine.cancel();wait.resolve();await started;assert.equal((await cancel).outcome,'unknown');const id=f.machine.view().requestId;f.adapter.cancel=async ctx=>f.boundResult(ctx);assert.equal((await f.machine.resume()).phase,'cancelling');f.adapter.cancel=async ctx=>f.result(ctx,'retired');assert.equal((await f.machine.resume()).outcome,'retired');assert.equal(f.machine.view().requestId,id);
});
test('cancel before bind response retires late committed/active generation; no second session',async()=>{
 const wait=delay(),f=fixture();let binds=0,cancels=0;f.adapter.bind=async ctx=>{binds++;await wait.promise;return f.boundResult(ctx);};f.adapter.cancel=async ctx=>{cancels++;return f.result(ctx,'retired');};const start=f.machine.start(target);await new Promise(r=>setImmediate(r));const cancel=f.machine.cancel();wait.resolve();assert.equal((await start).phase,'cancelled');assert.equal((await cancel).outcome,'retired');assert.equal(binds,1);assert.equal(cancels,1);
});
test('logout during issue cannot resurrect authority or bind old identity',async()=>{
 const wait=delay(),f=fixture();f.provider.issue=async ctx=>{await wait.promise;return f.issuedResult(ctx);};const pending=f.machine.start(target);await new Promise(r=>setImmediate(r));f.changeIdentity();wait.resolve();assert.equal((await pending).code,'identity_changed');assert.equal(f.counts().bound,0);
});
test('cancel during issue completes through authenticated original request, never starts host',async()=>{
 const wait=delay(),f=fixture();let cancelledId;f.provider.issue=async ctx=>{await wait.promise;return f.issuedResult(ctx);};f.provider.cancel=async ctx=>{cancelledId=ctx.requestId;return f.result(ctx,'cancelled');};const pending=f.machine.start(target);await new Promise(r=>setImmediate(r));const cancelled=f.machine.cancel();wait.resolve();await pending;assert.equal((await cancelled).phase,'cancelled');assert.equal(cancelledId,f.machine.view().requestId);assert.equal(f.counts().bound,0);
});
test('commit without current host activation/fence/proof is never ready; retired cannot revive',async()=>{
 for(const patch of [{hostProofVerified:false},{sessionActive:false},{generationVerified:false},{sessionBound:false}]){const f=fixture();f.adapter.bind=async ctx=>({...f.boundResult(ctx),...patch});const first=await f.machine.start(target);assert.equal(first.code,'host_not_ready');f.adapter.query=async ctx=>({...f.boundResult(ctx),...patch});const retried=await f.machine.start(target);assert.equal(retried.requestId,first.requestId);assert.notEqual(retried.phase,'ready');assert.equal(f.counts().issued,1);}
 const f=fixture();f.adapter.bind=async ctx=>f.result(ctx,'retired');f.adapter.query=async ctx=>f.result(ctx,'retired');assert.notEqual((await f.machine.start(target)).phase,'ready');assert.notEqual((await f.machine.resume()).phase,'ready');
});
test('mismatched request or target is rejected; untrusted errors cannot reach view',async()=>{
 const f=fixture();f.provider.issue=async ctx=>({...f.issuedResult(ctx),targetId:'other'});assert.equal((await f.machine.start(target)).code,'result_mismatch');
 const g=fixture();g.provider.issue=async()=>{throw Error(ticket);};g.provider.query=async()=>{throw Error('private-platform-session');};const state=await g.machine.start(target);assert.equal(state.outcome,'unknown');assert.ok(!JSON.stringify(state).includes(ticket));assert.ok(!JSON.stringify(state).includes('private-platform-session'));
});
test('local fake HTTP API + host exercise issue/bind lost replies and idempotent session',async t=>{
 // Loopback-only normalized fixtures, not a proposed production HTTP contract.
 const rows=new Map();let issueCount=0,bindCount=0;
 const server=http.createServer(async(req,res)=>{let text='';for await(const part of req)text+=part;const ctx=JSON.parse(text);assert.equal(req.headers.authorization,'Bearer private-platform-session');const key=ctx.requestId;let row=rows.get(key);const reply=data=>{res.setHeader('content-type','application/json');res.end(JSON.stringify(data));};
  if(req.url==='/fixture/issue'){issueCount++;row={requestId:key,targetId:ctx.target.id,state:'issued',ticket,remainingSeconds:300};rows.set(key,row);req.socket.destroy();return;}
  if(req.url==='/fixture/bind'){assert.equal(ctx.ticket,ticket);bindCount++;row={requestId:key,targetId:ctx.target.id,state:'bound',hostProofVerified:true,sessionBound:true,sessionActive:true,generationVerified:true};rows.set(key,row);req.socket.destroy();return;}
  reply(row);
 });server.listen(0,'127.0.0.1');await once(server,'listening');t.after(()=>new Promise(r=>{server.closeAllConnections();server.close(r);}));
 const call=method=>async(ctx,session)=>{const body={...ctx,...(ctx.ticket?{ticket:ctx.ticket.toString('ascii')}: {})};const r=await fetch(`http://127.0.0.1:${server.address().port}/fixture/${method}`,{method:'POST',headers:{Authorization:`Bearer ${session.bearer}`},body:JSON.stringify(body)});return r.json();};
 const f=fixture();const machine=new MaxAdmission({account:f.account,provider:{issue:call('issue'),query:call('query'),cancel:call('cancel')},adapter:{available:true,bind:call('bind'),query:call('query'),cancel:call('cancel')}});
 assert.equal((await machine.start(target)).phase,'ready');assert.equal(issueCount,1);assert.equal(bindCount,1);assert.equal(rows.size,1);assert.ok(!JSON.stringify(machine.view()).includes(ticket));
});
test('delayed issuance cannot extend a 300 second ticket from receipt time',async()=>{
 const f=fixture();f.provider.issue=async ctx=>{f.advance(300001);return f.issuedResult(ctx);};assert.equal((await f.machine.start(target)).code,'ticket_expired');assert.equal(f.counts().bound,0);
});
test('stalled transport has bounded local wait, stays unknown and resumes same request',async()=>{
 const f=fixture();let issuedId;const machine=new MaxAdmission({account:f.account,operationTimeoutMs:10,provider:{issue:ctx=>{issuedId=ctx.requestId;return new Promise(()=>{});},query:()=>new Promise(()=>{})},adapter:f.adapter});
 const state=await machine.start(target);assert.equal(state.outcome,'unknown');assert.equal(state.requestId,issuedId);assert.equal((await machine.resume()).requestId,issuedId);
});
function ipcFixture(overrides={}){
 const f=fixture(overrides),handlers=new Map(),frame={},contents={mainFrame:frame},windows={window:{webContents:contents,isDestroyed:()=>false}};
 const account={...f.account,view:()=>({uid:'00123456'}),logout:async()=>({loggedOut:true})};
 const context={ipcMain:{removeHandler:name=>handlers.delete(name),handle:(name,fn)=>handlers.set(name,fn)},account:Promise.resolve(account),windows};
 return {...f,handlers,context,event:{sender:contents,senderFrame:frame}};
}
test('private IPC default remains adapter_pending, rejects subframes and ignores renderer target/secrets',async()=>{
 const f=ipcFixture();registerMaxAdmissionIpc(f.context);const launch=f.handlers.get('ml:game:launch');assert.equal((await launch(f.event,{target,ticket})).error.code,'game_adapter_pending');
 assert.equal((await launch({...f.event,senderFrame:{}},{})).error.code,'admission_unavailable');assert.equal((await launch({...f.event,sender:{}},{})).error.code,'admission_unavailable');assert.equal(f.counts().issued,0);
});
test('private IPC injected fake adapter is end-to-end and exposes sanitized state only',async()=>{
 const f=ipcFixture();registerMaxAdmissionIpc({...f.context,provider:f.provider,adapter:f.adapter,getTarget:()=>target});const result=await f.handlers.get('ml:game:launch')(f.event,{target:{id:'attacker'},ticket:'attacker'});assert.equal(result.data.phase,'ready');assert.equal(result.data.targetId,target.id);assert.ok(!JSON.stringify(result).includes(ticket));assert.equal((await f.handlers.get('ml:account:logout')(f.event)).error.code,'game_running');
});
test('logout IPC cancels pending request before clearing platform credentials',async()=>{
 const wait=delay(),f=ipcFixture();let logout=false;f.context.account=Promise.resolve({...f.context.account,...f.account,view:()=>({uid:'00123456'}),logout:async()=>{logout=true;f.changeIdentity();return {loggedOut:true};}});
 f.provider.issue=async ctx=>{await wait.promise;return f.issuedResult(ctx);};registerMaxAdmissionIpc({...f.context,provider:f.provider,adapter:f.adapter,getTarget:()=>target});
 const launch=f.handlers.get('ml:game:launch')(f.event);await new Promise(r=>setImmediate(r));const exit=f.handlers.get('ml:account:logout')(f.event);wait.resolve();await launch;assert.equal((await exit).data.loggedOut,true);assert.equal(logout,true);assert.equal(f.counts().bound,0);
});
test('staged IPC/preload injection preserves source and never enables a production adapter',t=>{
 const root=fs.mkdtempSync(path.join(os.tmpdir(),'max-admission-stage-'));t.after(()=>fs.rmSync(root,{recursive:true,force:true}));fs.mkdirSync(path.join(root,'main/modules'),{recursive:true});fs.mkdirSync(path.join(root,'preload'));
 const shared=new URL('../../../Beta/Electron/src/',import.meta.url);const ipcSource=fs.readFileSync(new URL('main/modules/ipc.mjs',shared),'utf8'),preloadSource=fs.readFileSync(new URL('preload/preload.cjs',shared),'utf8');fs.writeFileSync(path.join(root,'main/modules/ipc.mjs'),ipcSource);fs.writeFileSync(path.join(root,'preload/preload.cjs'),preloadSource);stageAdmission(root);
 assert.match(fs.readFileSync(path.join(root,'main/modules/ipc.mjs'),'utf8'),/registerMaxAdmissionIpc\(\{ipcMain, account, windows\}\)/);assert.match(fs.readFileSync(path.join(root,'preload/preload.cjs'),'utf8'),/maxAdmission: Object.freeze/);assert.equal(fs.readFileSync(new URL('main/modules/ipc.mjs',shared),'utf8'),ipcSource);assert.throws(()=>stageAdmission(root));
});
test('host contract r2 authority committed alone is pending, exact active proof/fence maps bound',()=>{
 const operation={protocol:'meow-admission-v2',issuer:'issuer',request_id:'issuer-operation',tuple_digest:'a'.repeat(64),connection_id:'socket',challenge_nonce:'b'.repeat(64),intent_id:'intent'};
 const context={requestId:'client-correlation',target},expected={operation,leaseGeneration:'7'},result={state:'committed',operation,session_id:'session-1',lease_generation:'7'};
 assert.equal(mapHostOutcome(context,expected,result).state,'pending');
 const checkpoint={operation,sessionId:'session-1',leaseGeneration:'7',proofVerified:true,active:true,current:true,nativeReady:true};assert.equal(mapHostOutcome(context,expected,result,checkpoint).state,'bound');
 for(const patch of [{active:false},{current:false},{nativeReady:false},{proofVerified:false},{leaseGeneration:'8'},{sessionId:'other'},{operation:{...operation,connection_id:'other'}}])assert.equal(mapHostOutcome(context,expected,result,{...checkpoint,...patch}).state,'pending');
 assert.equal(mapHostOutcome(context,expected,{...result,state:'retired'},checkpoint).state,'retired');assert.equal(mapHostOutcome(context,expected,{...result,state:'aborted'},checkpoint).state,'cancelled');
 assert.throws(()=>mapHostOutcome(context,expected,{...result,lease_generation:'8'},checkpoint),{code:'result_mismatch'});assert.throws(()=>mapHostOutcome(context,expected,{...result,operation:{...operation,request_id:'other'}},checkpoint),{code:'result_mismatch'});
});
test('45 second write budget does not prevent bounded status/retirement cleanup',async()=>{
 const f=fixture();let binds=0,cleanupBudget=0;f.provider.issue=async ctx=>{assert.equal(ctx.budgetMs,15000);f.advance(45001);return f.issuedResult(ctx);};f.adapter.bind=async()=>{binds++;throw Error('must not run');};f.adapter.query=async ctx=>{cleanupBudget=ctx.budgetMs;return f.result(ctx,'pending');};
 const state=await f.machine.start(target);assert.equal(state.outcome,'unknown');assert.equal(binds,0);assert.equal(cleanupBudget,15000);f.adapter.cancel=async ctx=>{assert.equal(ctx.budgetMs,15000);return f.result(ctx,'retired');};assert.equal((await f.machine.cancel()).outcome,'retired');
});
