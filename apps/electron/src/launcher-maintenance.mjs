import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import {VERSION_PATTERN,PRODUCT_VERSION} from './product-version.mjs';
import {readInstalledCore,findResources} from './core-launcher.mjs';

export function savedGameDirectory(appData){try{const value=JSON.parse(fs.readFileSync(path.join(appData,'mrad-game-location.json'),'utf8'));return typeof value.directory==='string'?value.directory:'';}catch{return '';}}
export function saveGameDirectory(appData,directory){
  const validated=findResources([directory]);fs.mkdirSync(appData,{recursive:true});
  const file=path.join(appData,'mrad-game-location.json');fs.writeFileSync(file+'.tmp',JSON.stringify({schemaVersion:1,directory:validated}));fs.renameSync(file+'.tmp',file);return validated;
}
export function setupStatus(layout){
  let coreReady=false,resourcesReady=false;try{readInstalledCore(layout.core);coreReady=true;}catch{}
  try{findResources([savedGameDirectory(layout.appData),layout.game]);resourcesReady=true;}catch{}
  return {coreReady,resourcesReady,version:PRODUCT_VERSION};
}
// Export a schema of known non-sensitive fields, never redact arbitrary raw logs.
export function diagnosticReport({layout,directory,selection,metrics=[],runtime={}}){
  return {schemaVersion:1,createdAt:new Date().toISOString(),launcherVersion:PRODUCT_VERSION,platform:process.platform,arch:process.arch,
    runtime:{electron:String(runtime.electron??'').replace(/[^\d.]/g,''),chrome:String(runtime.chrome??'').replace(/[^\d.]/g,'')},
    setup:setupStatus(layout),selectedServerId:Number.isInteger(selection)&&selection>=1&&selection<=6?selection:null,
    servers:directory.regions.flatMap(r=>r.servers.map(s=>({regionId:r.id,serverId:s.id,configured:Boolean(s.host&&s.port&&s.enabled!==false)}))),
    processes:metrics.map(m=>({kind:['Browser','Tab','GPU','Utility'].includes(m.type)?m.type:'Other',cpuPercent:Math.max(0,Math.round(Number(m.cpu?.percentCPUUsage)||0)),workingSetKiB:Math.max(0,Math.round(Number(m.memory?.workingSetSize)||0))}))};
}
export function rollbackCandidates(root,current=PRODUCT_VERSION){
  return fs.readdirSync(root,{withFileTypes:true}).filter(d=>d.isDirectory()&&VERSION_PATTERN.test(d.name)&&d.name!==current).flatMap(d=>{
    const base=path.join(root,d.name),entry=path.join(base,'Mrad Launcher.exe');try{
      if(fs.lstatSync(base).isSymbolicLink()||fs.lstatSync(entry).isSymbolicLink())return [];
      const marker=fs.readFileSync(path.join(base,'.mrad-launcher-install.ini'),'utf8');if(!marker.includes('Name=Mrad Launcher'))return [];
      const manifest=JSON.parse(fs.readFileSync(path.join(base,'installation-manifest.json'),'utf8'));
      const file=manifest.files.find(f=>f.path==='Mrad Launcher.exe');if(manifest.version!==d.name||!file||crypto.createHash('sha256').update(fs.readFileSync(entry)).digest('hex')!==file.sha256)return [];
      return [{version:d.name,entry}];
    }catch{return [];}
  });
}
export async function verifyRollback(entry){
  const root=path.dirname(entry),manifest=JSON.parse(fs.readFileSync(path.join(root,'installation-manifest.json'),'utf8'));
  for(const file of manifest.files){
    const target=path.resolve(root,file.path),relative=path.relative(root,target);
    if(!relative||relative.startsWith('..')||path.isAbsolute(relative)||!fs.existsSync(target)||fs.lstatSync(target).isSymbolicLink())throw Error('旧版本文件清单无效。');
    const real=fs.realpathSync(target);if(!real.toLowerCase().startsWith(fs.realpathSync(root).toLowerCase()+path.sep))throw Error('旧版本文件路径无效。');
    const hash=crypto.createHash('sha256');for await(const chunk of fs.createReadStream(target))hash.update(chunk);
    if(hash.digest('hex')!==file.sha256)throw Error('旧版本文件损坏，无法恢复。');
  }
}
