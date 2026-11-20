import fs from 'node:fs';
import {PRODUCT_ASSET_PREFIX,PRODUCT_VERSION} from './product-version.mjs';
import path from 'node:path';
import crypto from 'node:crypto';
import {spawnSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
const project=fileURLToPath(new URL('..',import.meta.url));
const next=process.argv.includes('--next');
const delivery=path.join(project,next?'vendor/next-delivery/'+PRODUCT_VERSION:'vendor/official-delivery/1.0.0.36');
const work=path.join(project,'vendor/installer-build');fs.mkdirSync(work,{recursive:true});
const output=path.join(project,(next?'releases/next/':'releases/')+PRODUCT_ASSET_PREFIX+'-'+PRODUCT_VERSION+'-Setup.exe');fs.mkdirSync(path.dirname(output),{recursive:true});
const files=[];
const INSTALL_DIRECTORY='Mrad Launcher';
function add(relative,target=relative){const source=path.join(delivery,relative);files.push({source,path:INSTALL_DIRECTORY+'/'+target.replaceAll('\\','/'),size:fs.statSync(source).size,sha256:crypto.createHash('sha256').update(fs.readFileSync(source)).digest('hex')});}
function walk(relative){for(const d of fs.readdirSync(path.join(delivery,relative),{withFileTypes:true})){const name=relative+'/'+d.name;if(d.isDirectory())walk(name);else if(d.isFile()&&!d.name.endsWith('.ps1'))add(name);}}
for(const d of fs.readdirSync(delivery,{withFileTypes:true})){
  if(d.isFile()&&/\.(dll|pak|bin|dat|json|txt|html)$/.test(d.name)&&!['LocalFileList.json','meow-build.json'].includes(d.name))add(d.name);
}
add('MeowLauncher Max Electron.exe','Mrad Launcher.exe');
add('mrad.ico');
for(const dir of ['locales','resources/app','resources/app.asar.unpacked/dist','resources/micro-app'])walk(dir);
// Self-repair keeps only a hash manifest inside the install; the full-file
// repair payload is a same-version release asset downloaded on demand.
add('meow-repair/manifest.json');
// Native workers create logs/databases beside themselves. Package only the
// original delivery inventory, never runtime-generated data from that directory.
const nativeInventory=JSON.parse(fs.readFileSync('E:/Game/Tencent Game/DNF/1.0.0.36/LocalFileList.json','utf8'));
for(const entry of nativeInventory){const relative=entry.file.replaceAll('\\','/');if(relative.startsWith('resources/app.asar.unpacked/game/'))add(relative);}
files.sort((a,b)=>a.path.localeCompare(b.path));
const quote=s=>s.replaceAll('$','$$').replaceAll('"','$\\"');
let total=files.reduce((n,f)=>n+f.size,0),written=0,lastDir='';const install=[],uninstall=[],dirs=new Set();
for(let i=0;i<files.length;i++){
  const f=files[i],dir=path.posix.dirname(f.path);if(dir!==lastDir){install.push('SetOutPath "$StageDirectory'+quote(dir.slice(INSTALL_DIRECTORY.length).replaceAll('/','\\'))+'"');lastDir=dir;}
  install.push('File "/oname='+quote(path.posix.basename(f.path))+'" "'+quote(f.source)+'"','IfErrors failed');
  written+=f.size;
  if(i%16===0||i===files.length-1)install.push('IfSilent +2','NSIS-UI-Plugin::SetInstallProgress "'+written+'" "'+total+'" "1000"');
  uninstall.push('Delete "$INSTDIR\\'+quote(f.path.replaceAll('/','\\'))+'"');
  for(let d=dir;d!=='.';d=path.posix.dirname(d))dirs.add(d);
}
for(const d of [...dirs].sort((a,b)=>b.length-a.length))uninstall.push('RMDir "$INSTDIR\\'+quote(d.replaceAll('/','\\'))+'"');
const installFile=path.join(work,'install-files.nsh'),uninstallFile=path.join(work,'uninstall-files.nsh');
install.unshift('SetOutPath "$StageDirectory"');
const stagedManifest=path.join(work,'installation-manifest.json');
fs.writeFileSync(stagedManifest,JSON.stringify({schemaVersion:1,version:PRODUCT_VERSION,files:files.map(f=>({path:f.path.slice(INSTALL_DIRECTORY.length+1),size:f.size,sha256:f.sha256}))}));
install.push('SetOutPath "$StageDirectory"','File "/oname=installation-manifest.json" "'+quote(stagedManifest)+'"','IfErrors failed');
uninstall.push('Delete "$INSTDIR\\${LAUNCHER_VERSION}\\installation-manifest.json"');
fs.writeFileSync(installFile,'\ufeff'+install.join('\n'));fs.writeFileSync(uninstallFile,'\ufeff'+uninstall.join('\n'));
const build=spawnSync(path.join(project,'vendor/installer-tools/nsis/Bin/makensis.exe'),['/INPUTCHARSET','UTF8','/V2','/DLAUNCHER_VERSION='+PRODUCT_VERSION,'/DOUTPUT_FILE='+output,'/DPAYLOAD_SIZE='+total,'/DPAYLOAD_INCLUDE='+installFile,'/DUNINSTALL_INCLUDE='+uninstallFile,path.join(project,'tools/mrad-installer.nsi')],{cwd:project,stdio:'inherit',windowsHide:true});
if(build.status!==0)throw Error('NSIS build failed: '+build.status);
fs.writeFileSync(path.join(work,'payload-manifest.json'),JSON.stringify({files:files.map(({source,...f})=>f)},null,2));
const result={output,installDirectory:INSTALL_DIRECTORY,size:fs.statSync(output).size,sha256:crypto.createHash('sha256').update(fs.readFileSync(output)).digest('hex'),payloadFiles:files.length,payloadBytes:total,officialInstallerSha256:'63bdf042250c58d7baa9b36839d4518aad67f02086958cc667f4e802cc8d412c',originalUiPlugin:true,coreIncluded:false};
fs.writeFileSync(path.join(project,'reports/installer-build.json'),JSON.stringify(result,null,2));console.log(JSON.stringify(result,null,2));
const launcherManifest={schemaVersion:1,component:'launcher',version:PRODUCT_VERSION,asset:path.basename(output),sha256:result.sha256};
const repairMetadata=path.join(path.dirname(output),'repair-'+PRODUCT_VERSION+'.json');
if(fs.existsSync(repairMetadata)){
  const repair=JSON.parse(fs.readFileSync(repairMetadata,'utf8'));
  if(repair?.component!=='launcher'||repair.version!==PRODUCT_VERSION||!/^[\w.-]*\.zip$/.test(repair.asset??'')||!/^[a-f0-9]{64}$/.test(repair.sha256??''))throw Error('在线修复包清单无效：'+repairMetadata);
  launcherManifest.repair={asset:repair.asset,sha256:repair.sha256};
}
fs.writeFileSync(path.join(path.dirname(output),'launcher.json'),JSON.stringify(launcherManifest,null,2));

