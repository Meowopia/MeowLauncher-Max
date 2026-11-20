import {legacyClientProfile,supportsClientProfile} from './client-profiles.mjs';
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import {execFile,spawn} from 'node:child_process';
import {CoreAuthorization} from './core-authorization.mjs';

function contained(root,value){
  const relative=path.relative(path.resolve(root),path.resolve(value));
  return relative!==''&&!relative.startsWith('..'+path.sep)&&relative!=='..'&&!path.isAbsolute(relative);
}
export function readInstalledCore(root){
  let installed;try{installed=JSON.parse(fs.readFileSync(path.join(root,'current.json'),'utf8'));}catch{throw Error('尚未安装 Mrad Core，请先打开「Mrad核心安装」。');}
  const entry=installed.installedEntry;
  if(installed.schemaVersion!==1||typeof entry!=='string'||!path.isAbsolute(entry)||!contained(root,entry)||path.basename(entry)!==installed.entry||installed.entry!=='Mrad Core.exe'||!/^[a-f0-9]{64}$/i.test(installed.entrySha256??''))throw Error('Mrad Core 安装记录无效，请重新安装核心。');
  for(let current=entry;contained(root,current);current=path.dirname(current))if(fs.lstatSync(current).isSymbolicLink())throw Error('Mrad Core 安装目录不能使用符号链接。');
  if(fs.lstatSync(root).isSymbolicLink()||!fs.statSync(entry).isFile()||crypto.createHash('sha256').update(fs.readFileSync(entry)).digest('hex')!==installed.entrySha256)throw Error('Mrad Core 文件校验失败，请重新安装核心。');
  return entry;
}
export function findResources(candidates){
  for(const candidate of [...new Set(candidates.filter(v=>typeof v==='string'&&path.isAbsolute(v)))]){
    try{if(['Script.pvf','sk.dat','dstr.dat'].every(n=>fs.statSync(path.join(candidate,n)).isFile())&&fs.statSync(path.join(candidate,'ImagePacks2')).isDirectory())return path.resolve(candidate);}catch{}
  }
  throw Error('当前游戏目录缺少核心所需资源，请先完成官服游戏安装或下载。');
}
export function makeLauncherConfig(resourcesDirectory,server,authorization,profile=authorization?.target?.profile??legacyClientProfile){
  if(!supportsClientProfile(profile))throw Error('不支持此客户端版本。');
  if(authorization){
    const target=authorization.target;
    if(!path.isAbsolute(resourcesDirectory)||typeof authorization.endpoint!=='string'||!authorization.endpoint.startsWith('https://'))throw Error('游戏授权服务地址无效。');
    if(target?.profile!==profile||target.realm!=='cn'||!['server','channel'].every(k=>Number.isInteger(target[k])&&target[k]>=1&&target[k]<=255)||typeof target.release!=='string'||!/^[A-Za-z0-9][A-Za-z0-9._-]{0,31}$/.test(target.release))throw Error('游戏授权目标未配置。');
    return {schemaVersion:2,profile,resourcesDirectory,server:{endpoint:authorization.endpoint},target:{realm:target.realm,server:target.server,channel:target.channel,release:target.release}};
  }
  if(!path.isAbsolute(resourcesDirectory)||typeof server?.host!=='string'||!Number.isInteger(server.port)||server.port<1||server.port>65535)throw Error('核心启动配置无效。');
  return {schemaVersion:1,profile,resourcesDirectory,server:{host:server.host,port:server.port}};
}
export async function checkCore({root,resourcesDirectory,server,configDirectory,profile,run=execFile}){
  const entry=readInstalledCore(root),config=makeLauncherConfig(resourcesDirectory,server,undefined,profile);
  fs.mkdirSync(configDirectory,{recursive:true});
  const stage=fs.mkdtempSync(path.join(configDirectory,'core-check-'));
  const file=path.join(stage,'launcher.json');fs.writeFileSync(file,JSON.stringify(config),{mode:0o600,flag:'wx'});
  try{
    const {stdout,error}=await new Promise((resolve,reject)=>run(entry,['--launcher-config',file,'--check'],{cwd:path.dirname(entry),shell:false,windowsHide:true,timeout:20000,maxBuffer:1024*1024,encoding:'utf8'},(error,stdout)=>{
      if(error&&!stdout)return reject(Error('Mrad Core 配置检查未通过，请确认核心版本与游戏资源匹配。'));
      resolve({stdout,error});
    }));
    const records=stdout.split(/\r?\n/).filter(Boolean).map(line=>{try{return JSON.parse(line);}catch{return null;}}).filter(Boolean);
    const preflight=records.find(r=>r.event==='preflight');
    if(preflight?.packageFilesVerified===false)throw Error('Mrad Core 文件损坏，请重新安装核心。');
    if(preflight?.sourceClientVerified===false)throw Error('客户端版本与核心不匹配，请更新 Mrad Core。');
    if(preflight?.resourceFilesVerified===false){const names=(preflight.failedResourceFiles??[]).filter(name=>['Script.pvf','sk.dat','dstr.dat','ImagePacks2'].includes(name));throw Error('游戏资源缺失或版本不匹配'+(names.length?'（'+names.join('、')+'）':'')+'，请先使用官方游戏文件校验补全资源，再更新匹配的 Mrad Core。');}
    if(error)throw Error('Mrad Core 配置检查未通过，请确认核心版本与游戏资源匹配。');
    if(!records.some(r=>r.event==='preflight'&&r.ready===true&&r.launcherConfigurationAccepted===true))throw Error('Mrad Core 未确认配置和资源就绪，请重新安装核心或补全游戏资源。');
    return {records};
  }finally{
    // Delete only the unique directory created in this call, never a caller path.
    if(contained(configDirectory,stage))fs.rmSync(stage,{recursive:true,force:true});
  }
}
export class CoreSession{
  constructor({launch=spawn}={}){this.launch=launch;this.child=null;this.started=false;}
  get running(){return this.child!==null;}
  get gameRunning(){return this.running&&this.started;}
  async start({root,resourcesDirectory,server,configDirectory,onExit=()=>{},timeoutMs=30000,authorization,profile}){
    if(this.running)throw Error('Mrad Core 已在运行，请先退出当前游戏。');
    const entry=readInstalledCore(root),config=makeLauncherConfig(resourcesDirectory,server,authorization,profile);
    fs.mkdirSync(configDirectory,{recursive:true});
    const stage=fs.mkdtempSync(path.join(configDirectory,'core-session-')),file=path.join(stage,'launcher.json');
    fs.writeFileSync(file,JSON.stringify(config),{flag:'wx',mode:0o600});
    let child;try{child=this.launch(entry,['--launcher-config',file],{cwd:path.dirname(entry),shell:false,windowsHide:true,stdio:[authorization?'pipe':'ignore','pipe','pipe']});}catch(error){fs.rmSync(stage,{recursive:true,force:true});throw error;}
    this.child=child;this.entry=entry;
    return new Promise((resolve,reject)=>{
      let settled=false,started=false,buffer='',lastCode='';
      const fail=(message,code)=>{
        if(settled)return;
        settled=true;
        clearTimeout(timer);
        const error=Error(message);
        if(code)error.code=code;
        reject(error);
      };
      const timer=setTimeout(()=>{fail('Mrad Core 启动超时，客户端尚未确认启动。');child.kill();},timeoutMs);
      let auth;
      if(authorization)try{auth=new CoreAuthorization({child,...authorization,onFailure:error=>{fail(error.message);child.kill();}});}catch(error){fail(error.message);child.kill();}
      child.stdout.setEncoding('utf8');
      child.stdout.on('data',chunk=>{
        buffer+=chunk;if(Buffer.byteLength(buffer)>65536){fail('Mrad Core 状态响应异常。');child.kill();return;}
        let at;while((at=buffer.indexOf('\n'))>=0){const line=buffer.slice(0,at);buffer=buffer.slice(at+1);let record;try{record=JSON.parse(line);}catch{continue;}
          if(typeof record.code==='string')lastCode=record.code;
          if(record.event==='authorization-request'){
            if(!auth){fail('生产游戏授权目标尚未配置。','game_authorization_unavailable');child.kill();}
            else void auth.handle(record).catch(()=>{fail('无法取得 OO 游戏授权，请重新登录或稍后重试。','game_authorization_unavailable');child.kill();});
          }
          if(record.event==='client-resumed'&&!settled){started=true;this.started=true;settled=true;clearTimeout(timer);resolve({started:true,gameLoginVerified:false,pid:child.pid});}
        }
      });
      child.stderr.resume();
      child.once('error',()=>{fail('无法启动 Mrad Core，请检查核心安装。');});
      child.once('close',code=>{
        clearTimeout(timer);if(this.child===child){this.child=null;this.started=false;}
        if(contained(configDirectory,stage))fs.rmSync(stage,{recursive:true,force:true});
        if(!settled){
          const reasons={
            'production-authorization-unconfigured':'Mrad Core 已接收启动请求，但生产 OO 游戏授权尚未配置，客户端未启动。',
            'client-session-entry-unavailable':'此版本 Mrad Core 已完成资源检查，尚未接入客户端登录入口。'
          };
          if(Object.hasOwn(reasons,lastCode))fail(reasons[lastCode],'game_authorization_unavailable');
          else fail('Mrad Core 未确认客户端启动，请检查核心版本和服务端配置。');
        }
        onExit({started,exitCode:code});
      });
    });
  }
  async stop(){
    const child=this.child;if(!child)return;
    const logs=path.join(path.dirname(this.entry),'logs');
    if(fs.existsSync(logs)&&!fs.lstatSync(logs).isSymbolicLink()){
      for(const name of fs.readdirSync(logs)){if(!/^native-[\w-]+$/.test(name))continue;const directory=path.join(logs,name);try{
        if(fs.lstatSync(directory).isSymbolicLink())continue;
        const record=JSON.parse(fs.readFileSync(path.join(directory,'processes.safe.json'),'utf8'));
        if(record.nativePid===child.pid){fs.writeFileSync(path.join(directory,'stop.request'),'');break;}
      }catch{}}
    }
    await new Promise(resolve=>{const timer=setTimeout(()=>{child.kill();},5000);child.once('close',()=>{clearTimeout(timer);resolve();});});
  }
}
