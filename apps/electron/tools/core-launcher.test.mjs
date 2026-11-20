import {test} from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import crypto from 'node:crypto';
import vm from 'node:vm';
import {EventEmitter} from 'node:events';
import {PassThrough} from 'node:stream';
import {installLayout} from '../src/install-layout.mjs';
import {PRODUCT_VERSION} from '../src/product-version.mjs';
import {readInstalledCore,findResources,makeLauncherConfig,checkCore,CoreSession} from '../src/core-launcher.mjs';

test('Core uses installed entry, preserves spaced paths and passes only a credential-free configuration',async t=>{
  const root=fs.mkdtempSync(path.join(os.tmpdir(),'mrad core '));t.after(()=>fs.rmSync(root,{recursive:true,force:true}));
  const core=path.join(root,'Core'),version=path.join(core,'26.1-snapshot-1-123456789abc');fs.mkdirSync(version,{recursive:true});
  const entry=path.join(version,'Mrad Core.exe'),bytes=Buffer.from('test executable');fs.writeFileSync(entry,bytes);
  fs.writeFileSync(path.join(core,'current.json'),JSON.stringify({schemaVersion:1,entry:'Mrad Core.exe',installedEntry:entry,entrySha256:crypto.createHash('sha256').update(bytes).digest('hex')}));
  assert.equal(readInstalledCore(core),entry);
  const resources=path.join(root,'game resources');fs.mkdirSync(path.join(resources,'ImagePacks2'),{recursive:true});for(const f of ['Script.pvf','sk.dat','dstr.dat'])fs.writeFileSync(path.join(resources,f),'fixture');
  assert.equal(findResources(['',path.join(root,'missing'),resources]),resources);assert.throws(()=>findResources([path.join(resources,'DNF.exe')]));
  const configDirectory=path.join(root,'configs');let invoked=false;
  const result=await checkCore({root:core,resourcesDirectory:resources,server:{host:'127.0.0.1',port:7000,token:'must-not-forward'},configDirectory,run:(file,args,options,callback)=>{
    invoked=true;assert.equal(file,entry);assert.equal(options.shell,false);assert.equal(options.cwd,version);assert.equal(args[0],'--launcher-config');assert.equal(args[2],'--check');
    assert.deepEqual(JSON.parse(fs.readFileSync(args[1])),makeLauncherConfig(resources,{host:'127.0.0.1',port:7000}));
    callback(null,JSON.stringify({event:'preflight',ready:true,launcherConfigurationAccepted:true,productionAuthorizationConfigured:false})+'\n','');
  }});
  assert.equal(invoked,true);assert.equal(result.records[0].productionAuthorizationConfigured,false);assert.deepEqual(fs.readdirSync(configDirectory),[]);
  fs.writeFileSync(entry,'modified');assert.throws(()=>readInstalledCore(core),/文件校验失败/);
});

test('authorized launcher config is v2 and exposes only the public target',()=>{
  const root=path.resolve('C:/Game/Mrad/Mrad Client');
  const target={profile:'cn-56.4.15.0',realm:'cn',server:37,channel:35,release:'release-1'};
  const config=makeLauncherConfig(root,{host:'127.0.0.1',port:7000},{target,endpoint:'https://mrad.example.invalid/game'});
  assert.deepEqual(config,{schemaVersion:2,profile:'cn-56.4.15.0',resourcesDirectory:root,server:{endpoint:'https://mrad.example.invalid/game'},target:{realm:'cn',server:37,channel:35,release:'release-1'}});
  const profile='cn-56.5.13.0',server={host:'127.0.0.1',port:7000};
  const authorization={target:{...target,profile},endpoint:'https://mrad.example.invalid/game'};
  assert.equal(makeLauncherConfig(root,server,authorization).profile,profile);
  assert.equal(makeLauncherConfig(root,server,undefined,profile).profile,profile);
  assert.throws(()=>makeLauncherConfig(root,server,authorization,target.profile));
  assert.throws(()=>makeLauncherConfig(root,server,undefined,'cn-unknown'));
  assert.throws(()=>makeLauncherConfig(root,{host:'127.0.0.1',port:7000},{target,endpoint:'http://insecure.invalid'}));
  assert.throws(()=>makeLauncherConfig(root,{host:'127.0.0.1',port:7000},{target:{...target,realm:'us'},endpoint:'https://mrad.example.invalid/game'}));
  assert.deepEqual(makeLauncherConfig(root,{host:'127.0.0.1',port:7000}),{schemaVersion:1,profile:'cn-56.4.15.0',resourcesDirectory:root,server:{host:'127.0.0.1',port:7000}});
});

test('Core entry never escapes its installation root',t=>{
  const root=fs.mkdtempSync(path.join(os.tmpdir(),'mrad core bounds '));t.after(()=>fs.rmSync(root,{recursive:true,force:true}));
  fs.writeFileSync(path.join(root,'current.json'),JSON.stringify({schemaVersion:1,entry:'Mrad Core.exe',installedEntry:path.resolve(root,'../Mrad Core.exe'),entrySha256:'a'.repeat(64)}));
  assert.throws(()=>readInstalledCore(root),/安装记录无效/);
});
test('failed normal preflight reports missing resources without forwarding raw Core logs',async t=>{
  const root=fs.mkdtempSync(path.join(os.tmpdir(),'mrad-preflight-error-'));t.after(()=>fs.rmSync(root,{recursive:true,force:true}));
  const folder=path.join(root,'version');fs.mkdirSync(folder);const entry=path.join(folder,'Mrad Core.exe');fs.writeFileSync(entry,'fixture');
  fs.writeFileSync(path.join(root,'current.json'),JSON.stringify({schemaVersion:1,entry:'Mrad Core.exe',installedEntry:entry,entrySha256:crypto.createHash('sha256').update('fixture').digest('hex')}));
  await assert.rejects(checkCore({root,resourcesDirectory:root,server:{host:'127.0.0.1',port:7000},configDirectory:path.join(root,'config'),run:(_file,_args,_options,cb)=>cb(Error('exit 2'),JSON.stringify({event:'preflight',ready:false,resourceFilesVerified:false,failedResourceFiles:['ImagePacks2','secret-path']}),'private stderr')}),error=>/ImagePacks2/.test(error.message)&&!error.message.includes('secret-path'));
});

test('normal Core launch preserves authorization rejection and owns the started process until exit',async t=>{
  const root=fs.mkdtempSync(path.join(os.tmpdir(),'mrad-normal-core-'));t.after(()=>fs.rmSync(root,{recursive:true,force:true}));
  const version=path.join(root,'26.1-snapshot-2');fs.mkdirSync(version);const entry=path.join(version,'Mrad Core.exe');fs.writeFileSync(entry,'fixture');
  fs.writeFileSync(path.join(root,'current.json'),JSON.stringify({schemaVersion:1,entry:'Mrad Core.exe',installedEntry:entry,entrySha256:crypto.createHash('sha256').update('fixture').digest('hex')}));
  const configuration={root,resourcesDirectory:root,server:{host:'127.0.0.1',port:7000,token:'not-forwarded'},configDirectory:path.join(root,'config')};
  let child,allowed=false;
  const session=new CoreSession({launch:(file,args,options)=>{
    assert.equal(file,entry);assert.equal(options.shell,false);assert.equal(options.cwd,version);assert.equal(args.length,2);assert.equal(args[0],'--launcher-config');
    assert.deepEqual(JSON.parse(fs.readFileSync(args[1])),makeLauncherConfig(root,configuration.server));
    child=new EventEmitter();child.pid=42;child.stdout=new PassThrough();child.stderr=new PassThrough();child.kill=()=>{child.emit('close',1);return true;};
    queueMicrotask(()=>{if(allowed)child.stdout.write(JSON.stringify({event:'client-resumed'})+'\n');else {child.stdout.write(JSON.stringify({event:'startup-failed',code:'production-authorization-unconfigured'})+'\n');child.emit('close',2);}});
    return child;
  }});
  await assert.rejects(session.start(configuration),/生产 OO 游戏授权尚未配置/);assert.equal(session.running,false);assert.deepEqual(fs.readdirSync(configuration.configDirectory),[]);
  allowed=true;const started=await session.start(configuration);assert.equal(started.started,true);assert.equal(started.gameLoginVerified,false);assert.equal(session.gameRunning,true);
  await assert.rejects(session.start(configuration),/已在运行/);
  const log=path.join(version,'logs/native-test');fs.mkdirSync(log,{recursive:true});fs.writeFileSync(path.join(log,'processes.safe.json'),JSON.stringify({nativePid:42}));
  const stopped=session.stop();assert.equal(fs.existsSync(path.join(log,'stop.request')),true);child.emit('close',0);await stopped;assert.equal(session.running,false);assert.deepEqual(fs.readdirSync(configuration.configDirectory),[]);
});

test('version directories share Core, game and AppData across upgrades',()=>{
  for(const version of ['Mrad Launcher',PRODUCT_VERSION,'26.1','26.2-rc-1','1.0.0.36']){
    const root='C:/Game/Tencent Game/DNF';const layout=installLayout(root+'/'+version+'/Mrad Launcher.exe');
    assert.equal(layout.root,path.win32.normalize(root));
    for(const [key,name] of Object.entries({core:'Mrad Core',game:'Mrad Client',appData:'AppData',launcher:'Mrad Launcher'}))assert.equal(layout[key],path.win32.join(root,name));
  }
  const main=fs.readFileSync(new URL('../vendor/official-direct-1.0.0.36/app/dist/main/index-BxlxQYaF.js',import.meta.url),'utf8');
  const statement=main.split('\n').find(line=>line.startsWith('app$1.isPackaged && app$1.setPath("userData"'));
  let actual;vm.runInNewContext(statement,{app$1:{isPackaged:true,setPath:(_key,value)=>{actual=value;}},meowInstallLayout:installLayout,process:{execPath:'D:/Custom Games/Mrad Launcher/Mrad Launcher.exe'}});
  assert.equal(actual,path.win32.normalize('D:/Custom Games/AppData'));
});

test('default download goes to the sibling Mrad Client and preserves an existing download path',async()=>{
  const source=fs.readFileSync(new URL('../vendor/official-direct-1.0.0.36/app/dist/main/renderer/assets/mitt-CqKRiR8u.js',import.meta.url),'utf8');
  const start=source.indexOf('async getInstallPath(){'),end=source.indexOf('async getDiskInfoForPath(',start);
  assert.ok(start>0&&end>start);
  const layout=installLayout('C:/Game/Tencent Game/DNF/Mrad Launcher/Mrad Launcher.exe');
  let saved='';
  const method=vm.runInNewContext('({'+source.slice(start,end)+'})',{C:{Success:0},window:{utils:{startupArgs:{getArg:async()=>null}},meowOO:{installLayout:async()=>layout}}});
  const downloader={gameIdentify:{gameId:320817738,channelId:1882944631},dlm:{getInstallPath:async()=>({code:0,result:saved})}};
  assert.equal((await method.getInstallPath.call(downloader)).path,layout.game);
  saved='D:\\Existing Download\\浣撻獙鏈?2';
  const actual=await method.getInstallPath.call(downloader);assert.equal(actual.path,saved);assert.equal(actual.isDefaultPath,false);
});

test('CoreSession sends a synthetic West Coast grant only through the owned private pipe',async t=>{
  const root=fs.mkdtempSync(path.join(os.tmpdir(),'mrad-core-auth-'));
  t.after(()=>fs.rmSync(root,{recursive:true,force:true}));
  const folder=path.join(root,'version');fs.mkdirSync(folder);
  const entry=path.join(folder,'Mrad Core.exe');fs.writeFileSync(entry,'fixture');
  fs.writeFileSync(path.join(root,'current.json'),JSON.stringify({schemaVersion:1,entry:'Mrad Core.exe',installedEntry:entry,entrySha256:crypto.createHash('sha256').update('fixture').digest('hex')}));
  const target={realm:'cn',profile:'cn-56.5.13.0',server:10,channel:11,release:'fixture'};
  const grant='synthetic-west-coast-grant',requestId='10'.repeat(16);
  let child,requested,frame;
  const session=new CoreSession({launch:(_file,args,options)=>{
    assert.deepEqual(options.stdio,['pipe','pipe','pipe']);
    assert.ok(args.every(arg=>!arg.includes(grant)));
    const configuration=JSON.parse(fs.readFileSync(args[1],'utf8'));
    assert.equal(configuration.profile,target.profile);
    assert.equal(configuration.schemaVersion,2);
    assert.ok(!JSON.stringify(configuration).includes(grant));
    child=new EventEmitter();child.pid=530;child.stdin=new PassThrough();child.stdout=new PassThrough();child.stderr=new PassThrough();
    child.kill=()=>child.emit('close',1);
    child.stdin.once('data',chunk=>{frame=Buffer.from(chunk);setImmediate(()=>child.stdout.write('{"event":"client-resumed"}\n'));});
    queueMicrotask(()=>child.stdout.write(JSON.stringify({event:'authorization-request',protocol:'mrad-core-auth-ipc-v1',requestId,requestIndex:1,corePid:530,target,operation:'exchange',timeoutMs:2500})+'\n'));
    return child;
  }});
  const start=await session.start({root,resourcesDirectory:root,server:{host:'127.0.0.1',port:7000},configDirectory:path.join(root,'config'),profile:target.profile,timeoutMs:3000,authorization:{target,endpoint:'https://game.test.invalid/api/s/session/exchange',issueGrant:async scope=>{requested=scope;return {grant,expiresAt:Math.floor(Date.now()/1000)+30};}}});
  assert.deepEqual(requested,target);
  assert.equal(frame.subarray(0,4).toString(),'MAC1');
  assert.equal(frame.subarray(4,20).toString('hex'),requestId);
  assert.equal(frame.readUInt32LE(20),0);
  assert.equal(frame.readUInt32LE(24),grant.length);
  assert.equal(frame.subarray(28).toString(),grant);
  assert.equal(start.gameLoginVerified,false);
  child.emit('close',0);
});
