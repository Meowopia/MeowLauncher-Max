import {test} from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import os from 'node:os';
import path from 'node:path';
import {RegionSelections} from '../src/region-selections.mjs';
import {REGIONS} from '../src/server-directory.mjs';
import {parse} from './babel-parser.mjs';
const original=fs.readFileSync(new URL('../vendor/official-1.0.0.36-intake/app/dist/main/index-BxlxQYaF.js',import.meta.url),'utf8');
const patched=fs.readFileSync(new URL('../vendor/official-direct-1.0.0.36/app/dist/main/index-BxlxQYaF.js',import.meta.url),'utf8');
const trees=new Map([[original,parse(original,{sourceType:'module'})],[patched,parse(patched,{sourceType:'module'})]]);
const classSource=(source,name)=>{const c=trees.get(source).program.body.find(n=>n.type==='ClassDeclaration'&&n.id.name===name);assert.ok(c);return source.slice(c.start,c.end);};
test('OO reproduces old accountType crash; patched push lifecycle never connects',async()=>{
  const context={LoginChannel:{QQ:'QQ',Wechat:'Wechat'},LauncherLogin:{getInstance:()=>({getUserLoginState:async()=>({isLogin:true,loginInfo:{channel:'OO',meowOO:true}})})},Config:{getInstance:()=>({getLauncherConfig:()=>({gameId:1,channelId:2})})}};
  vm.createContext(context);vm.runInContext(classSource(original,'AuthHeadersBuilder')+';globalThis.builder=AuthHeadersBuilder;',context);
  await assert.rejects(context.builder.build(),/toString/);
  vm.runInContext('globalThis.Ws='+classSource(patched,'WSClient')+';',context);
  const socket=Object.create(context.Ws.prototype);let disconnects=0;socket.disconnect=()=>{disconnects++;};socket.doConnect=()=>{throw Error('Tencent socket must not connect');};
  await socket.initialize();assert.equal(await socket.connect(),false);assert.equal(await socket.waitForConnection(),false);assert.equal(disconnects,2);
});
test('launcher shows only Meow Arad and preserves valid choices per OO account',async t=>{
  const hook=fs.readFileSync(new URL('../src/official-oo-main.js.txt',import.meta.url),'utf8');
  const node=parse(hook,{sourceType:'module'}).program.body.find(n=>n.type==='FunctionDeclaration'&&n.id.name==='meowMaxMaple');
  const game={gameId:320817738,channelId:1882944631};let server={host:'127.0.0.1',port:7000};
  const root=fs.mkdtempSync(path.join(os.tmpdir(),'mrad-regions-'));t.after(()=>fs.rmSync(root,{recursive:true,force:true}));
  const selectionFile=path.join(root,'selections.json');let account='test-account-1';
  const context={MeowRegions:REGIONS,meowMapleSelections:new RegionSelections(selectionFile),meowOOIdentity:{status:()=>({oo:account})},meowServerDirectory:{ensureFresh:async()=>{},isEnabled:()=>true,endpoint:()=>server,peekEndpoint:()=>server},MapleSelectRet:{Success:'success',MapleNotFound:'not-found',UnderMaintenance:'under_maintenance'},GameIdentifyToString:g=>JSON.stringify(g),GameModule:{getInstance:()=>({getCurrentGame:()=>({identify:game})})},appFeature:{maple:{}}};
  const testGame=parse(hook,{sourceType:'module'}).program.body.find(n=>n.type==='FunctionDeclaration'&&n.id.name==='meowIsOfficialTestGame');
  vm.createContext(context);vm.runInContext(hook.slice(testGame.start,testGame.end)+'\n'+hook.slice(node.start,node.end)+';globalThis.Maple='+classSource(patched,'MapleModule')+';',context);
  const instance=new context.Maple(),list=JSON.parse(JSON.stringify(await instance.getMapleList()));
  assert.deepEqual(list.map(({id,name,zoneId,zoneName})=>({id,name,zoneId,zoneName})),[
    {id:1,name:'格兰之森',zoneId:1,zoneName:'喵拉德'},
    {id:5,name:'西海岸',zoneId:1,zoneName:'喵拉德'},
    {id:6,name:'天空之城',zoneId:1,zoneName:'喵拉德'}
  ]);
  assert.deepEqual(list.map(m=>m.url),['127.0.0.1:7000','127.0.0.1:7000','127.0.0.1:7000']);
  assert.ok(list.every(m=>m.flag===''));
  assert.equal(await instance.getCurrentMaple(),undefined);
  await instance._doInitCurrentMaple(game);assert.equal(await instance.getCurrentMaple(),undefined);
  assert.equal(fs.existsSync(selectionFile),false);
  const oldSelection=JSON.stringify({schemaVersion:1,selections:{[JSON.stringify([account,game.gameId,game.channelId])]:2}});
  fs.writeFileSync(selectionFile,oldSelection);
  assert.equal(await instance.getCurrentMaple(game),undefined);
  assert.equal(fs.readFileSync(selectionFile,'utf8'),oldSelection);
  for(const id of [1,6,5]){
    assert.equal(await instance.selectMaple({id},game),'success');
    await instance._doInitCurrentMaple(game);
    assert.equal((await instance.getCurrentMaple(game)).id,id);
  }
  server={host:'::1',port:7000};assert.equal((await instance.getCurrentMaple(game)).url,'[::1]:7000');
  context.meowMapleSelections=new RegionSelections(selectionFile);const restarted=new context.Maple();
  assert.equal((await restarted.getCurrentMaple(game)).id,5);
  account='test-account-2';assert.equal(await restarted.getCurrentMaple(game),undefined);
  await restarted.selectMaple({id:6},game);assert.equal((await restarted.getCurrentMaple(game)).id,6);
  account='test-account-1';assert.equal((await restarted.getCurrentMaple(game)).id,5);
  for(const id of [2,3,4,99,undefined,'1','__proto__'])assert.equal((await instance.mapleValid({},id)).ret,'not-found');
  // A server without a usable endpoint is shown as the official 维护 flag and
  // cannot be selected/started; enabled servers stay 流畅.
  context.meowServerDirectory.peekEndpoint=id=>id===5?server:undefined;
  const mixed=new context.Maple(),mixedList=JSON.parse(JSON.stringify(await mixed.getMapleList()));
  assert.equal(mixedList[0].flag,'TnFlagUnavailable');assert.equal(mixedList[1].flag,'');
  assert.equal((await mixed.mapleValid({},1)).ret,'under_maintenance');
  assert.equal((await mixed.mapleValid({},5)).ret,'success');
  assert.ok(hook.indexOf('meowServerDirectory.ensureFresh()')<hook.indexOf('meowServerDirectory.endpoint(maple.id)'));
  assert.ok(hook.indexOf('meowServerDirectory.endpoint(maple.id)')<hook.indexOf('await meowCheckCore('));
  assert.ok(!hook.includes('meowServerSettings'));
  assert.ok(!hook.includes('if(maple.id!==2)'));
});

test('launcher menu no longer exposes server settings or rollback',()=>{
  const source=fs.readFileSync(new URL('../src/official-releases.js.txt',import.meta.url),'utf8');
  const noop=()=>{};
  const context={window:{},_e:{},s:{},c:{},openMeowServerSettings:noop,openMeowReleaseDialog:noop,openMeowSetup:noop,meowRollback:noop,meowExportDiagnostics:noop};
  vm.createContext(context);vm.runInContext(source,context);
  const labels=JSON.parse(JSON.stringify(vm.runInContext('meowMenuItems().map(item=>item.label)',context)));
  assert.deepEqual(labels,['Mrad核心安装','检查启动器更新','开始游戏准备','导出诊断报告']);
  assert.ok(!labels.includes('服务器状态'));assert.ok(!labels.includes('服务端设置'));assert.ok(!labels.includes('恢复旧版本'));
});

test('game update notification shows Mrad Max instead of the DB product name',()=>{
  const notify=fs.readFileSync(new URL('../vendor/official-direct-1.0.0.36/app/dist/main/renderer/assets/index-DYuhygS9.js',import.meta.url),'utf8');
  const original=fs.readFileSync(new URL('../vendor/official-1.0.0.36-intake/app/dist/main/renderer/assets/index-DYuhygS9.js',import.meta.url),'utf8');
  assert.ok(original.includes('C(e?.gameName)'));
  assert.ok(notify.includes('C("Mrad Max")'));
  assert.ok(!notify.includes('C(e?.gameName)'));
});

test('launcher uses the Codex MRAD wordmark and shows a selected-server status dot',()=>{
  const targetRoot=new URL('../vendor/official-direct-1.0.0.36/app/dist/main/renderer/',import.meta.url);
  const originRoot=new URL('../vendor/official-1.0.0.36-intake/app/dist/main/renderer/',import.meta.url);
  const patched=fs.readFileSync(new URL('assets/index-C_cVY4oK.js',targetRoot),'utf8');
  const original=fs.readFileSync(new URL('assets/index-C_cVY4oK.js',originRoot),'utf8');
  assert.ok(!original.includes('backgroundColor:_==="smooth"'));
  assert.ok(patched.includes('backgroundColor:_==="smooth"'));
  assert.ok(patched.includes('children:[m.jsx("i",{style:{display:"inline-block"')); 
  const wordmark=fs.readFileSync(new URL('../src/assets/mrad-wordmark.png',import.meta.url));
  const installedLogo=fs.readFileSync(new URL('assets/app-logo-login-mqasHnSv.png',targetRoot));
  assert.deepEqual(installedLogo,wordmark);
});

test('selector confirmation requires a manual region and server instead of choosing the first row',async()=>{
  const source=fs.readFileSync(new URL('../vendor/official-direct-1.0.0.36/app/dist/main/renderer/assets/index-C_cVY4oK.js',import.meta.url),'utf8');
  const tree=parse(source,{sourceType:'module'});let selector,confirmation;
  function walk(node,visit){if(!node||typeof node!=='object')return;visit(node);for(const value of Object.values(node))if(Array.isArray(value))value.forEach(n=>walk(n,visit));else if(value&&typeof value==='object')walk(value,visit);}
  walk(tree,node=>{if(node.type==='VariableDeclarator'&&node.id.name==='Gg')selector=node.init;});
  walk(selector,node=>{if(node.type==='VariableDeclarator'&&node.id.name==='L'&&node.init?.async)confirmation=node.init;});
  assert.ok(confirmation);let prompts=0,saves=0,closed=0;
  const context={x:undefined,W:'',l:undefined,S:{identify:{}},ht:{info:async()=>prompts++},d:async()=>{saves++;return true;},r:()=>{},t:()=>closed++};
  vm.createContext(context);const confirm=vm.runInContext('('+source.slice(confirmation.start,confirmation.end)+')',context);
  await confirm();assert.equal(prompts,1);assert.equal(saves,0);assert.equal(closed,0);
  context.W='1';await confirm();assert.equal(saves,0);
  context.x={id:5,zoneId:1};await confirm();assert.equal(saves,1);assert.equal(closed,1);
});

test('embedded tabs are removed and compatibility links open only the system browser',async()=>{
  const opened=[],handlers=new Map();const context={openWithDefaultBrowser:async url=>opened.push(url),ipcMain$1:{handle:(key,callback)=>handlers.set(key,callback)}};
  vm.createContext(context);vm.runInContext('globalThis.Browser='+classSource(patched,'TabBrowser'),context);
  const browser=context.Browser.getInstance();browser.setupIPC();
  await handlers.get('tab-browser:create-tab')({},'https://mrad.meowopia.com/',true);
  assert.deepEqual(opened,['https://mrad.meowopia.com/']);
  assert.equal(handlers.get('tab-browser:get-tabs')().length,0);
  assert.equal(browser.initWindow,undefined);assert.equal(browser.tabs,undefined);
  assert.ok(!classSource(patched,'TabBrowser').includes('WebContentsView'));
});
test('official game download manager is unchanged and receives no OO login identity',async()=>{
  assert.equal(classSource(patched,'DownloadManager'),classSource(original,'DownloadManager'));
  assert.equal(classSource(patched,'GameModule'),classSource(original,'GameModule').replace('name: a.gameName,','name: "正式版",').replace('name: o.config.gameName,','name: "正式版",'));
  const context={};vm.createContext(context);vm.runInContext('globalThis.Pool='+classSource(patched,'DownloaderExePool')+';',context);
  const pool=Object.create(context.Pool.prototype),calls=[];pool.longWorker={loginNotify:async(...args)=>calls.push(args)};await pool.notifyLoginToAll(true,{channel:'OO',openid:'private-oo-id'});assert.equal(calls[0][0],false);assert.equal(calls[0][1],null);
});

test('only the formal edition backed by test-12 is visible',()=>{
  const helper=fs.readFileSync(new URL('../src/official-downloads.js.txt',import.meta.url),'utf8');
  const context={};vm.createContext(context);vm.runInContext(helper,context);
  const game=(channelId,gameId=320817738)=>({identify:{gameId,channelId},isDefault:false});
  assert.equal(context.meowDownloadEntryVisible(game(1882944631),false),true);
  for(const id of [1452613663,2140014599,1281329546,1676741077])for(const isDefault of [false,true])for(const permission of [false,true])assert.equal(context.meowDownloadEntryVisible({...game(id),isDefault},permission),false);
  assert.equal(context.meowDownloadEntryVisible(game(1676741077),false),false);
  assert.equal(context.meowDownloadEntryVisible(game(1676741077),true),false);
  assert.equal(context.meowDownloadEntryVisible(game(1882944631,123),false),false);
  const renderer=fs.readFileSync(new URL('../vendor/official-direct-1.0.0.36/app/dist/main/renderer/assets/index-Cpq85O92.js',import.meta.url),'utf8');
  assert.ok(renderer.includes('return t.filter(O=>meowDownloadEntryVisible(O,B.get(de(O.identify))?.installPermission))'));
  const originalRenderer=fs.readFileSync(new URL('../vendor/official-1.0.0.36-intake/app/dist/main/renderer/assets/index-Cpq85O92.js',import.meta.url),'utf8');
  for(const text of ['window.modules.game.selectGame(B)','installPermission'])assert.ok(originalRenderer.includes(text)&&renderer.includes(text));
  const main=fs.readFileSync(new URL('../src/official-oo-main.js.txt',import.meta.url),'utf8');
  assert.ok(main.includes('![1452613663,2140014599,1882944631].includes(selected.channelId)'));
  assert.ok(main.includes('await meowCoreSession.start('));
  assert.ok(!main.includes('--contract'));
});

test('formal edition retains official download identity and cannot restore or recommend hidden games',async()=>{
  const cls=trees.get(patched).program.body.find(n=>n.type==='ClassDeclaration'&&n.id.name==='Config');
  const method=cls.body.body.find(n=>n.key?.name==='updateGameConfigFromDB');
  const reads=[],configs={readConfsDB:async p=>{reads.push(p);return {params:{productName:'体验服12'}};},updateSigleGameConfigFromDB:(p,isDefault)=>({gameName:p.productName,isDefault,gameExePath:'DNF.exe'})};
  const context={Paths:{getDllPath:p=>p},GameIdentifyToString:g=>g.gameId+'_'+g.channelId};vm.createContext(context);
  const updater=vm.runInContext('({'+patched.slice(method.start,method.end)+'})',context);
  const list=[1452613663,2140014599,1281329546,1676741077,1882944631].map(channelId=>({identify:{gameId:320817738,channelId},isDefault:channelId===1452613663}));
  await updater.updateGameConfigFromDB.call(configs,{},true,list);
  const values=Object.values(configs.gamesConfig);assert.equal(values.length,1);assert.equal(values[0].channelId,1882944631);assert.equal(values[0].isDefault,true);assert.equal(values[0].gameName,'体验服12');assert.deepEqual(reads,['confs.320817738.1882944631.db']);
  context.Config={getInstance:()=>({getGamesConfig:()=>values})};context.Game=class{constructor(info){Object.assign(this,info);}};context.resolveGameGroup=()=>({key:'full-client',name:'完整版'});context.buildGameIconPath=()=>'';context.runPackagedInGameStartupChecks=async()=>{};
  vm.runInContext('globalThis.Module='+classSource(patched,'GameModule')+';',context);const module=Object.create(context.Module.prototype);await module.prepareCurGame();
  assert.equal(module.currentGame.identify.channelId,1882944631);assert.equal(module.currentGame.name,'正式版');assert.equal(module.buildGameInfo(module.currentGame).name,'正式版');assert.equal(module.getDefaultGame().config.gameName,'体验服12');
  await assert.rejects(updater.updateGameConfigFromDB.call(configs,{},true,list.slice(0,4)),/正式版下载配置缺失/);
});

test('Mrad game update card presents stage-specific actions and retains progress while paused',async()=>{
  const source=fs.readFileSync(new URL('../src/official-game-update.js.txt',import.meta.url),'utf8');
  const D={NeedUpdate:1,Updating:2,UpdatePaused:3,UpdateFailed:4,UpdateQueued:5};
  const Oe={DetectingResource:6,SourceDownloading:7,SourceExtracting:8,Md5Checking:9,MergeFile:10};
  const jsx=(type,props)=>({type,props});
  const context={D,Oe,es:()=> '6 MB/s',ts:()=> '3 分钟',s:{jsx,jsxs:jsx},c:{useState:initial=>[initial,()=>{}],useRef:initial=>({current:initial})}};
  vm.createContext(context);vm.runInContext(source,context);
  const view=context.meowGameUpdateView;
  const progress={installStage:Oe.SourceDownloading,totalPercent:43.9,downloadSpeed:6,leftTime:180,newVersion:'demo'};
  assert.equal(view(D.Updating,progress).metrics,'6 MB/s · 剩余 3 分钟');
  assert.equal(view(D.UpdatePaused,progress).percent,43);
  assert.equal(view(D.UpdatePaused,progress).metrics,'');
  assert.equal(view(D.UpdateFailed).action,'重试更新');
  assert.equal(view(D.Updating,{...progress,installStage:Oe.Md5Checking}).action,undefined);
  assert.equal(view(D.NeedUpdate,{totalPercent:100}).percent,undefined);
  const nodes=node=>!node||typeof node!=='object'?[]:[node,...[node.props?.children].flat().flatMap(nodes)];
  let calls=0,finish;
  const card=context.MeowGameUpdateCard({status:D.UpdatePaused,progress,onAction:()=>{calls++;return new Promise(resolve=>{finish=resolve;});}});
  const button=nodes(card).find(node=>node.type==='button');
  assert.equal(button.props.children,'继续更新');
  assert.equal(nodes(card).find(node=>node.type==='progress').props.value,43);
  const pending=button.props.onClick();
  await button.props.onClick();
  assert.equal(calls,1);
  finish();await pending;
});
