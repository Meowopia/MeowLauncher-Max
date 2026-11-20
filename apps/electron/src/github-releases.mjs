import https from 'node:https';
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import {downloadVerified} from './update-download.mjs';
export {extractPackage} from './package-archive.mjs';

export const RELEASE_REPOSITORY='Meowopia/Max';
import {PRODUCT_VERSION,parseVersion,VERSION_PATTERN} from './product-version.mjs';
export const LAUNCHER_VERSION=PRODUCT_VERSION;
const api='https://api.github.com/repos/'+RELEASE_REPOSITORY;
export function releaseAssetUrl(value){
  const u=new URL(value);
  if(u.protocol!=='https:'||u.username||u.password||u.hostname!=='github.com'||!u.pathname.startsWith('/'+RELEASE_REPOSITORY+'/releases/download/'))throw Error('发布附件地址无效。');
  return u.href;
}
function trustedTransport(value){
  const u=new URL(value);
  if(u.protocol!=='https:'||u.username||u.password||!['api.github.com','github.com','release-assets.githubusercontent.com','objects.githubusercontent.com'].includes(u.hostname))throw Error('下载地址无效。');
  return u;
}
export function requestBytes(url,{maxBytes=2*1024*1024,redirects=0}={}){
  return new Promise((resolve,reject)=>{
    const req=https.get(trustedTransport(url),{headers:{'User-Agent':'Mrad-Launcher/'+LAUNCHER_VERSION,Accept:'application/vnd.github+json'}},res=>{
      if([301,302,303,307,308].includes(res.statusCode)){res.resume();if(redirects>=5||!res.headers.location)return reject(Error('下载重定向异常。'));requestBytes(new URL(res.headers.location,url).href,{maxBytes,redirects:redirects+1}).then(resolve,reject);return;}
      if(res.statusCode!==200){res.resume();const error=Error(res.statusCode===404?'发布源尚未公开或尚未发布版本。':res.statusCode===403||res.statusCode===429?'GitHub 请求受限，请稍后重试。':'访问 GitHub 失败（HTTP '+res.statusCode+'）。');error.status=res.statusCode;return reject(error);}
      const chunks=[];let bytes=0;res.on('data',chunk=>{bytes+=chunk.length;if(bytes>maxBytes)req.destroy(Error('发布附件超出大小限制。'));else chunks.push(chunk);});res.on('error',reject);res.on('end',()=>resolve(Buffer.concat(chunks)));
    });
    const timer=setTimeout(()=>req.destroy(Error('连接 GitHub 超时，请稍后重试。')),30000);
    req.on('error',reject);req.on('close',()=>clearTimeout(timer));
  });
}
export function compareVersions(a,b){
  const x=parseVersion(a),y=parseVersion(b);for(let i=0;i<x.length;i++)if(x[i]!==y[i])return x[i]>y[i]?1:-1;return 0;
}
// External snapshots retain their existing identity; they are never stable updates.
const externalSnapshot=/^\d+\.\d+-snapshot-[1-9]\d*$/;
function validComponentVersion(component,version){
  return typeof version==='string'&&(VERSION_PATTERN.test(version)||/^\d+\.\d+\.\d+$/.test(version));
}
export function validateManifest(value,component,release){
  if(value?.schemaVersion!==1||value.component!==component||!validComponentVersion(component,value.version)||!(component==='launcher'?/^\w[\w.-]*\.(exe|zip)$/:/^\w[\w.-]*\.zip$/).test(value.asset)||!/^\w[\w.-]*$/.test(release.tag_name)||!/^([a-f0-9]{64})$/i.test(value.sha256))throw Error('发布清单不完整或格式不兼容。');
  const asset=release.assets?.find(a=>a.name===value.asset);
  const entry=component==='external'?(value.entry??'MradClient.Native.exe'):undefined;
  if(component==='external'&&!['Mrad Core.exe','Mrad Client.exe','MradClient.Native.exe'].includes(entry))throw Error('核心入口文件名无效。');
  if(!asset||!Number.isSafeInteger(asset.size)||asset.size<1||asset.size>1024*1024*1024)throw Error('发布包缺失或大小无效。');
  const downloadUrl=releaseAssetUrl(asset.browser_download_url);
  if(new URL(downloadUrl).pathname.split('/').at(-2)!==release.tag_name)throw Error('发布包版本不一致。');
  let repair=null;
  if(value.repair!==undefined){
    const name=value.repair?.asset,sha256=String(value.repair?.sha256??'').toLowerCase();
    if(!/^[\w.-]*\.zip$/.test(name??'')||!/^[a-f0-9]{64}$/.test(sha256))throw Error('在线修复包清单无效。');
    const repairAsset=release.assets?.find(a=>a.name===name);
    if(!repairAsset||!Number.isSafeInteger(repairAsset.size)||repairAsset.size<1||repairAsset.size>1024*1024*1024)throw Error('在线修复包缺失或大小无效。');
    const repairUrl=releaseAssetUrl(repairAsset.browser_download_url);
    if(new URL(repairUrl).pathname.split('/').at(-2)!==release.tag_name)throw Error('在线修复包版本不一致。');
    repair={asset:name,sha256,size:repairAsset.size,downloadUrl:repairUrl};
  }
  return {component,version:value.version,entry,sha256:value.sha256.toLowerCase(),size:asset.size,asset:value.asset,downloadUrl,repair,releaseUrl:'https://github.com/'+RELEASE_REPOSITORY+'/releases/tag/'+release.tag_name};
}
export class ReleaseService{
  constructor({read=requestBytes,channel='stable'}={}){if(!['stable','development'].includes(channel))throw Error('更新通道无效。');this.channel=channel;this.read=read;this.cache=new Map();this.installing=false;}
  async check(component){
    if(!['launcher','external'].includes(component))throw Error('不支持的组件。');
    const saved=this.cache.get(component);if(saved&&Date.now()-saved.time<60000)return saved.value;
    for(let page=1;page<=5;page++){
      const releases=JSON.parse((await this.read(api+'/releases?per_page=100&page='+page)).toString('utf8'));
      if(!Array.isArray(releases))throw Error('GitHub 返回的版本列表无效。');
      for(const release of releases){
        if(release.draft||(release.prerelease&&this.channel==='stable'))continue;
        const manifest=release.assets?.find(a=>a.name===component+'.json');if(!manifest)continue;
        const value=validateManifest(JSON.parse((await this.read(releaseAssetUrl(manifest.browser_download_url))).toString('utf8')),component,release);
        if(/-(snapshot|pre|rc)-/.test(value.version)&&this.channel==='stable')continue;
        value.channel=this.channel;
        value.development=Boolean(release.prerelease||/-(snapshot|pre|rc)-/.test(value.version));
        value.hasUpdate=component==='external'||compareVersions(value.version,LAUNCHER_VERSION)>0;
        this.cache.set(component,{time:Date.now(),value});return value;
      }
      if(releases.length<100)break;
    }
    return {component,available:false,hasUpdate:false,message:'尚未发布'+(component==='launcher'?'启动器':'Mrad Core')+'版本。'};
  }
  // Repair must target the installed version, not the newest release, so this
  // scans every public release for an exact launcher.json version match.
  async repairPackage(version=LAUNCHER_VERSION){
    if(!validComponentVersion('launcher',version))throw Error('修复版本无效。');
    for(let page=1;page<=5;page++){
      const releases=JSON.parse((await this.read(api+'/releases?per_page=100&page='+page)).toString('utf8'));
      if(!Array.isArray(releases))throw Error('GitHub 返回的版本列表无效。');
      for(const release of releases){
        if(release.draft)continue;
        const manifest=release.assets?.find(a=>a.name==='launcher.json');
        if(!manifest)continue;
        const value=validateManifest(JSON.parse((await this.read(releaseAssetUrl(manifest.browser_download_url))).toString('utf8')),'launcher',release);
        if(value.version!==version)continue;
        if(!value.repair)throw Error('当前版本发布未提供在线修复包，请重新安装同版本启动器。');
        return value.repair;
      }
      if(releases.length<100)break;
    }
    throw Error('发布源中未找到当前版本的在线修复包，请重新安装同版本启动器。');
  }
  async prepareLauncher(directory,options={}){
    if(this.installing)throw Error('正在安装，请稍候。');this.installing=true;
    try{const release=await this.check('launcher');if(!release.hasUpdate)throw Error(release.message||'当前已是最新版本。');if(!release.asset.endsWith('.exe'))throw Error('此旧版发布尚未提供安装器，请在发布页下载。');return {release,file:await downloadVerified(release,directory,options)};}finally{this.installing=false;}
  }
  async installExternal(root,extract,options={}){
    if(this.installing)throw Error('正在安装，请稍候。');this.installing=true;
    let stage;
    try{
      const release=await this.check('external');if(!release.downloadUrl)throw Error(release.message);
      let current;try{current=JSON.parse(fs.readFileSync(path.join(root,'current.json'),'utf8'));}catch{}
      if(VERSION_PATTERN.test(current?.version??'')&&VERSION_PATTERN.test(release.version)&&compareVersions(current.version,release.version)>0)throw Error('本地核心比发布源更新，已阻止降级。');
      fs.mkdirSync(root,{recursive:true});
      stage=fs.mkdtempSync(path.join(root,'.install-'));
      let archive;const content=path.join(stage,'content');
      if(this.read===requestBytes)archive=await downloadVerified(release,path.join(root,'.downloads'),options);
      else {const bytes=await this.read(release.downloadUrl,{maxBytes:release.size});if(bytes.length!==release.size||crypto.createHash('sha256').update(bytes).digest('hex')!==release.sha256)throw Error('发布包校验失败，未安装。');archive=path.join(stage,'package.zip');fs.writeFileSync(archive,bytes);}
      options.onProgress?.({phase:'install',received:release.size,total:release.size});await extract(archive,content);
      const entryName=release.entry??'MradClient.Native.exe';
      const entry=path.join(content,entryName);if(!fs.existsSync(entry)||!fs.statSync(entry).isFile())throw Error('发布包缺少 Mrad Core 入口。');
      const entrySha256=crypto.createHash('sha256').update(fs.readFileSync(entry)).digest('hex');
      const destination=path.join(root,release.version+'-'+release.sha256.slice(0,12));
      // Never overwrite an installed/running version. Existing versions are
      // revalidated against a fresh extraction before reusing their entry.
      if(fs.existsSync(destination)){
        const files=fs.readdirSync(content,{recursive:true,withFileTypes:true});
        for(const f of files)if(f.isFile()){
          const src=path.join(f.parentPath??f.path,f.name),relative=path.relative(content,src),dst=path.join(destination,relative);
          if(!fs.existsSync(dst)||crypto.createHash('sha256').update(fs.readFileSync(src)).digest('hex')!==crypto.createHash('sha256').update(fs.readFileSync(dst)).digest('hex'))throw Error('已有版本内容不一致，请移走该版本后重新安装。');
        }
      }else fs.renameSync(content,destination);
      const installed={schemaVersion:1,version:release.version,entry:entryName,installedEntry:path.join(destination,entryName),entrySha256,sha256:release.sha256,development:release.development===true};
      if(fs.existsSync(path.join(root,'current.json')))fs.copyFileSync(path.join(root,'current.json'),path.join(root,'previous.json'));
      fs.writeFileSync(path.join(root,'current.json.tmp'),JSON.stringify(installed,null,2));fs.renameSync(path.join(root,'current.json.tmp'),path.join(root,'current.json'));return installed;
    }finally{this.installing=false;if(stage)fs.rmSync(stage,{recursive:true,force:true});}
  }
}
