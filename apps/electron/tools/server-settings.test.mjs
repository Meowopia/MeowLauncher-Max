import {test} from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import net from 'node:net';
import http from 'node:http';
import vm from 'node:vm';
import {validateServer,checkServer,probeServer} from '../src/server-settings.mjs';
import {westCoastAuthorization} from '../src/west-coast-authorization.mjs';

test('server endpoint validation rejects schemes, paths, bad ports and control characters',()=>{
  for(const value of [{host:'https://host/a',port:7000},{host:'127.0.0.1',port:0},{host:'127.0.0.1',port:65536},{host:'host',port:'1e3'},{host:'host\nother',port:7000},{host:'',port:7000},null])assert.throws(()=>validateServer(value));
  assert.deepEqual(validateServer({host:'::1',port:'7001'}),{host:'::1',port:7001});
});

test('real HTTP probes require the matching Mrad realm/server and never promote missing production authorization',async()=>{
  let response={schemaVersion:1,protocol:'mrad-service-probe-v1',service:'Mrad.Max.Server',httpReachable:true,identityConfigured:true,instanceKey:'test-coast',realm:'喵拉德',server:'西海岸',clientProfile:'cn-56.4.15.0',loginReady:false};let status=200;
  const server=http.createServer((request,reply)=>{assert.equal(request.url,'/api/health');assert.equal(request.headers.authorization,undefined);reply.writeHead(status,{'Content-Type':'application/json'});reply.end(JSON.stringify(response));});
  await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
  const input={host:'127.0.0.1',port:server.address().port,expected:{realm:'喵拉德',server:'西海岸'}};
  try{
    const result=await probeServer(input);assert.equal(result.ok,true);assert.equal(result.identityMatched,true);assert.equal(result.loginReady,false);
    response.clientProfile='cn-unknown';
    assert.equal((await probeServer(input)).ok,false);
    response.clientProfile='cn-56.5.13.0';
    assert.equal((await probeServer(input)).clientProfile,response.clientProfile);
    response.server='天空之城';assert.equal((await probeServer(input)).ok,false);
    response.identityConfigured=false;assert.equal((await probeServer(input)).ok,false);
    status=404;assert.match((await probeServer(input)).message,/升级服务端/);
    status=200;response={service:'other'};assert.equal((await probeServer(input)).ok,false);
  }finally{await new Promise(resolve=>server.close(resolve));}
});
test('connection check distinguishes a live TCP listener from a closed port',async()=>{
  const server=net.createServer(socket=>socket.end());await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
  const input={host:'127.0.0.1',port:server.address().port};
  try{const result=await checkServer(input);assert.equal(result.ok,true);assert.ok(result.elapsedMs>=0);}finally{await new Promise(resolve=>server.close(resolve));}
  const failed=await checkServer(input,{timeoutMs:500});assert.equal(failed.ok,false);assert.match(failed.message,/拒绝|超时/);
});

test('West Coast start-game requires a ready health probe and the matching authority before calling Core',async t=>{
  const root=fs.mkdtempSync(path.join(os.tmpdir(),'mrad-start-routing-'));t.after(()=>fs.rmSync(root,{recursive:true,force:true}));
  let requests=0,coreInput,coreStarts=0,refreshed=0,loginReady=false,instanceKey='test-west-coast';
  const gmEndpoint={host:'127.0.0.1',port:0};
  const server=http.createServer((request,response)=>{requests++;response.setHeader('Content-Type','application/json');response.end(JSON.stringify({schemaVersion:1,protocol:'mrad-service-probe-v1',service:'Mrad.Max.Server',httpReachable:true,identityConfigured:true,instanceKey,realm:'喵拉德',server:'西海岸',clientProfile:'cn-56.5.13.0',loginReady}));});
  await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
  gmEndpoint.port=server.address().port;
  try{
    const handlers=new Map(),game={gameId:320817738,channelId:1882944631};
    const meowServerDirectory={
      ensureFresh:async()=>{refreshed++;},
      endpoint:id=>{
        if(id!==5)throw Object.assign(Error('当前服务器处于维护状态，请选择其他服务器。'),{code:'server_unavailable'});
        return {host:gmEndpoint.host,port:gmEndpoint.port};
      }
    };
    let grantTarget;
    const context={ipcMain$1:{handle:(name,callback)=>handlers.set(name,callback)},meowOOAssertSender:()=>{},meowWestCoastAuthorization:westCoastAuthorization,meowOOIdentity:{status:()=>({authenticated:true}),issueGameGrant:async target=>{grantTarget=target;return {grant:'synthetic-grant',expiresAt:1}}},GameModule:{getInstance:()=>({getCurrentGame:()=>({identify:game})})},MapleModule:{getInstance:()=>({getCurrentMaple:async()=>({id:5,name:'西海岸',zoneName:'喵拉德'})})},meowServerDirectory,meowCheckServer:probeServer,FailedRet:{MAPLE_NOT_SELECTED:'maple_not_selected'},getConfig:async()=>({getGameConfig:()=>({})}),getGameInstallPath:async()=>root,getGameExePath:async()=>path.join(root,'DNF.exe'),getGameExeProcessCurrentDirectory:async()=>root,meowSavedGameDirectory:()=>root,meowFindResources:()=>root,path__default:path,meowInstallLayout:()=>({core:root,game:root}),app$1:{getPath:()=>root,getAppPath:()=>root},process:{execPath:path.join(root,'launcher.exe')},meowCheckCore:async input=>{coreInput=input;return {records:[{event:'preflight',productionAuthorizationConfigured:false,automaticConnectionConfigured:false}]};},EventBus:{getInstance:()=>({publish:()=>{}})},IpcMsgGroup:{Game:'game'}};
    const source=fs.readFileSync(new URL('../src/official-oo-main.js.txt',import.meta.url),'utf8');vm.createContext(context);vm.runInContext(source.slice(source.indexOf('let meowCoreChecking='),source.indexOf('function meowIsOfficialTestGame')),context);
    let normalInput;
    context.meowCoreSession={start:async input=>{coreStarts++;normalInput=input;}};
    const start=()=>handlers.get('meowCore:start')({},game);
    const blocked=await start();
    assert.equal(refreshed,1);assert.equal(requests,1);
    assert.equal(blocked.failedRet,'mrad_game_authorization_unavailable');
    assert.match(blocked.codeDesc,/西海岸已连接.*授权尚未就绪/);
    assert.equal(coreStarts,0);assert.equal(coreInput,undefined);assert.equal(grantTarget,undefined);

    loginReady=true;
    assert.match((await start()).codeDesc,/网关尚未配置/);
    const authorityDir=path.join(root,'dist','main');
    fs.mkdirSync(authorityDir,{recursive:true});
    const authorityFile=path.join(authorityDir,'west-coast-authorization.source.json');
    const authority={schemaVersion:1,instanceKey:'test-west-coast',healthHost:gmEndpoint.host,healthPort:gmEndpoint.port,exchangeEndpoint:'https://game.test.invalid/api/s/session/exchange',release:'integration-test'};
    fs.writeFileSync(authorityFile,JSON.stringify({...authority,exchangeEndpoint:'http://127.0.0.1:7100/api/s/session/exchange'}));
    assert.match((await start()).codeDesc,/配置无效/);
    fs.writeFileSync(authorityFile,JSON.stringify(authority));
    instanceKey='different-instance';
    assert.match((await start()).codeDesc,/服务实例.*不匹配/);
    assert.equal(coreStarts,0);assert.equal(coreInput,undefined);assert.equal(grantTarget,undefined);

    instanceKey='test-west-coast';
    const result=await start();
    assert.equal(result.result,'success');assert.equal(result.gameLoginVerified,false);
    assert.equal(coreStarts,1);
    assert.deepEqual(coreInput.server,{host:gmEndpoint.host,port:gmEndpoint.port});
    assert.deepEqual(normalInput.server,coreInput.server);
    assert.equal(coreInput.profile,'cn-56.5.13.0');assert.equal(normalInput.profile,coreInput.profile);
    assert.deepEqual(normalInput.authorization.target,{realm:'cn',profile:'cn-56.5.13.0',server:10,channel:11,release:'integration-test'});
    assert.equal(normalInput.authorization.endpoint,authority.exchangeEndpoint);
    assert.equal(grantTarget,undefined);
    assert.equal((await normalInput.authorization.issueGrant()).grant,'synthetic-grant');
    assert.deepEqual(grantTarget,normalInput.authorization.target);

    const disabledHandlers=new Map();const disabledContext={...context,meowServerDirectory:{ensureFresh:async()=>{},endpoint:()=>{throw Object.assign(Error('当前服务器处于维护状态，请选择其他服务器。'),{code:'server_unavailable'});}},ipcMain$1:{handle:(name,callback)=>disabledHandlers.set(name,callback)}};
    disabledContext.meowCheckCore=async()=>{throw Error('must not run');};disabledContext.meowCoreSession={start:async()=>{throw Error('must not run');}};
    vm.createContext(disabledContext);vm.runInContext(source.slice(source.indexOf('let meowCoreChecking='),source.indexOf('function meowIsOfficialTestGame')),disabledContext);
    const before=requests;
    const disabled=await disabledHandlers.get('meowCore:start')({},game);
    assert.equal(disabled.result,'failed');assert.equal(disabled.failedRet,'maple_under_maintenance');assert.match(disabled.codeDesc,/维护/);assert.equal(requests,before);
  }finally{await new Promise(resolve=>server.close(resolve));}
});

test('an unreachable configured server uses the plain maintenance dialog, not launcher repair',async()=>{
  const source=fs.readFileSync(new URL('../src/official-oo-main.js.txt',import.meta.url),'utf8');
  const handlers=new Map(),game={gameId:320817738,channelId:1882944631};
  const context={ipcMain$1:{handle:(name,callback)=>handlers.set(name,callback)},meowOOAssertSender:()=>{},meowOOIdentity:{status:()=>({authenticated:true})},GameModule:{getInstance:()=>({getCurrentGame:()=>({identify:game})})},MapleModule:{getInstance:()=>({getCurrentMaple:async()=>({id:6,name:'天空之城',zoneName:'喵拉德'})})},meowServerDirectory:{ensureFresh:async()=>{},endpoint:()=>({host:'1.15.41.30',port:7000})},meowCheckServer:async()=>({ok:false,message:'连接被拒绝，请确认服务端已启动且端口正确。'}),FailedRet:{MAPLE_NOT_SELECTED:'maple_not_selected'},getConfig:async()=>({getGameConfig:()=>({})}),getGameInstallPath:async()=>'/tmp',getGameExePath:async()=>'/tmp/DNF.exe',getGameExeProcessCurrentDirectory:async()=>'/tmp',meowSavedGameDirectory:()=>'/tmp',meowFindResources:()=>'/tmp',path__default:path,meowInstallLayout:()=>({core:'/tmp',game:'/tmp'}),app$1:{getPath:()=>'/tmp'},process:{execPath:'/tmp/launcher.exe'},meowCheckCore:async()=>{throw Error('must not run');},EventBus:{getInstance:()=>({publish:()=>{}})},IpcMsgGroup:{Game:'game'}};
  vm.createContext(context);vm.runInContext(source.slice(source.indexOf('let meowCoreChecking='),source.indexOf('function meowIsOfficialTestGame')),context);
  context.meowCoreSession={start:async()=>{throw Error('must not run');}};
  const result=await handlers.get('meowCore:start')({},game);
  assert.equal(result.result,'failed');assert.equal(result.failedRet,'start_game_process_timeout');assert.match(result.codeDesc,/游戏进程连接失败/);
});

test('player IPC rejects address writes and probes only a GM-enabled server id',async()=>{
  const source=fs.readFileSync(new URL('../src/official-oo-main.js.txt',import.meta.url),'utf8');
  const handlers=new Map(),calls=[];
  let refreshCalls=0;
  const directory={
    refresh:async()=>{refreshCalls++;return {directory:{regions:[]},revision:'r1',fetchedAt:1};},
    cached:()=>({directory:{regions:[]},revision:'r1',fetchedAt:1}),
    ensureFresh:async()=>{},
    endpoint:id=>id===5?{host:'127.0.0.1',port:7000}:(()=>{throw Error('当前服务器处于维护状态，请选择其他服务器。');})(),
    identity:id=>id===5?{realm:'喵拉德',server:'西海岸'}:undefined
  };
  const context={ipcMain$1:{handle:(name,fn)=>handlers.set(name,fn)},meowOOAssertSender:()=>{},meowServerDirectory:directory,meowServerChecking:false,meowCheckServer:async value=>{calls.push(value);return {ok:true};}};
  vm.createContext(context);vm.runInContext(source.slice(source.indexOf("ipcMain$1.handle('meowServer:read'"),source.indexOf('for(const [action,url]')),context);
  assert.equal(handlers.get('meowServer:save')({}, {host:'evil.invalid',port:80}).ok,false);
  for(const input of [{host:'evil.invalid',port:80},{serverId:5,host:'evil.invalid'},{serverId:999},{serverId:'5'},null])assert.equal((await handlers.get('meowServer:check')({},input)).ok,false);
  assert.equal(calls.length,0);
  assert.equal((await handlers.get('meowServer:check')({},{serverId:5})).ok,true);
  assert.deepEqual(JSON.parse(JSON.stringify(calls[0])),{host:'127.0.0.1',port:7000,expected:{realm:'喵拉德',server:'西海岸'}});
  const read=await handlers.get('meowServer:read')({});
  assert.equal(read.ok,true);assert.equal(read.revision,'r1');assert.equal(refreshCalls,1);
  const failed=await handlers.get('meowServer:check')({},{serverId:3});
  assert.equal(failed.ok,false);assert.match(failed.message,/维护/);
  const form=fs.readFileSync(new URL('../src/official-server-settings.js.txt',import.meta.url),'utf8');
  assert.ok(!form.includes('serverSave'));assert.ok(!form.includes('onInputChange'));
  // The legacy local authority must not be read anywhere in the launcher patch.
  assert.ok(!source.includes('meow-server.json'));assert.ok(!source.includes('MeowServerSettings'));
});
