import fs from 'node:fs';
import {PRODUCT_VERSION} from './product-version.mjs';
import path from 'node:path';
import crypto from 'node:crypto';
import {spawnSync} from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { inside } from './import-official.mjs';
import { rebaseSdk } from './prepare-overlay.mjs';

const project = fileURLToPath(new URL('..', import.meta.url));
const official = 'E:/Game/Tencent Game/DNF/1.0.0.36';
const source = path.join(project, 'vendor/official-direct-1.0.0.36');
const output = path.join(project, process.argv.includes('--next') ? 'vendor/next-delivery/'+PRODUCT_VERSION : 'vendor/official-delivery/1.0.0.36');
const resources = path.join(output, 'resources');
const app = path.join(resources, 'app');
const hash = p => crypto.createHash('sha256').update(fs.readFileSync(p)).digest('hex');
const reference = JSON.parse(fs.readFileSync(path.join(project,'vendor/official-1.0.0.36-intake/import-manifest.json')));
if (hash(path.join(official, 'resources/app.asar')) !== reference.sourceAsarSha256) throw new Error('Official version changed');
const patch = JSON.parse(fs.readFileSync(path.join(source,'oo-patch.json')));
for (const change of patch.changes) if (hash(path.join(source,'app',change.path)) !== change.after) throw new Error('Patched source changed: '+change.path);
fs.mkdirSync(output, {recursive:true});
// A previous official repair can leave app.asar, which Electron loads before
// resources/app. Quarantine it outside resources rather than silently shipping
// a candidate whose patched preload is never executed.
const conflictingArchive=path.join(resources,'app.asar');
if(fs.existsSync(conflictingArchive)){
  const archiveHash=hash(conflictingArchive);
  const quarantine=path.join(project,'vendor/quarantined-official-repair');
  fs.mkdirSync(quarantine,{recursive:true});
  fs.renameSync(conflictingArchive,path.join(quarantine,archiveHash+'-'+Date.now()+'.asar'));
}
const packaged = JSON.parse(fs.readFileSync(path.join(official,'LocalFileList.json')));
let nativeFiles = 0;
for (const entry of packaged) {
  const relative = entry.file.replaceAll('\\','/');
  if (!(/^[^/]+\.(?:exe|dll|pak|bin|dat|json|txt|html)$/.test(relative) || relative.startsWith('locales/') || relative.startsWith('resources/app.asar.unpacked/game/'))) continue;
  if (/uninstall/i.test(relative)) continue;
  const input = inside(official,relative);
  if (!fs.existsSync(input)) throw new Error('Missing packaged runtime: '+relative);
  const target = inside(output,relative === 'client.exe' ? 'MeowLauncher Max Electron.exe' : relative);
  fs.mkdirSync(path.dirname(target),{recursive:true});
  if(!fs.existsSync(target)||hash(input)!==hash(target))fs.copyFileSync(input,target);
  if (relative.startsWith('resources/')) nativeFiles++;
}
fs.cpSync(path.join(source,'app'), app, {recursive:true});
fs.copyFileSync(path.join(project,'src/assets/mrad.ico'),path.join(output,'mrad.ico'));
fs.copyFileSync(path.join(project,'src/assets/mrad.ico'),path.join(output,'resources/app.asar.unpacked/game/image/game.ico'));
const iconPatch=spawnSync(process.env.MRAD_BUILD_POWERSHELL||'pwsh.exe',['-NoProfile','-File',path.join(project,'tools/set-exe-icon.ps1'),'-Executable',path.join(output,'MeowLauncher Max Electron.exe'),'-Icon',path.join(project,'src/assets/mrad.ico')],{windowsHide:true,stdio:'inherit'});
if(iconPatch.status!==0)throw new Error('Launcher icon patch failed');
fs.cpSync(path.join(source,'app/dist/main/renderer'),path.join(resources,'app.asar.unpacked/dist/main/renderer'),{recursive:true});
fs.cpSync(path.join(source,'micro-app'),path.join(resources,'micro-app'),{recursive:true});
// Keep the approved black Mrad artwork in shortcuts, windows, tray and renderer.
fs.copyFileSync(path.join(project,'src/assets/mrad.ico'),path.join(resources,'app.asar.unpacked/game/image/game.ico'));
for(const renderer of ['app/dist/main/renderer','app.asar.unpacked/dist/main/renderer']){
  fs.copyFileSync(path.join(project,'src/assets/mrad.ico'),path.join(resources,renderer,'DNF-app-logo.ico'));
  fs.copyFileSync(path.join(project,'src/assets/mrad-game-icon.png'),path.join(resources,renderer,'assets/mrad-game-icon.png'));
}
for (const plugin of reference.plugins) for (const relative of plugin.sdkFiles) {
  const target = path.join(resources,relative);
  fs.writeFileSync(target,rebaseSdk(target,path.join(app,'dist/main/index.js')));
}
// Self-repair ships only a hash manifest. The full-file repair payload is a
// release asset (build-repair-package.mjs) and is downloaded on demand, so the
// installed launcher no longer keeps a duplicate copy of every application file.
const repairFiles=[];
function snapshot(relative){
  for(const entry of fs.readdirSync(path.join(output,relative),{withFileTypes:true})){
    const name=relative+'/'+entry.name;
    if(entry.isDirectory())snapshot(name);
    else if(entry.isFile()){
      const file=path.join(output,name);
      repairFiles.push({path:name,bytes:fs.statSync(file).size,sha256:hash(file)});
    }
  }
}
for(const root of ['resources/app','resources/app.asar.unpacked/dist','resources/micro-app'])snapshot(root);
fs.rmSync(path.join(output,'meow-repair'),{recursive:true,force:true});
fs.mkdirSync(path.join(output,'meow-repair'),{recursive:true});
fs.writeFileSync(path.join(output,'meow-repair/manifest.json'),JSON.stringify({schemaVersion:2,product:'MeowLauncher Max Electron',version:PRODUCT_VERSION,files:repairFiles},null,2));
const report = {strategy:'original-main-oo-email-login',output,executable:path.join(output,'MeowLauncher Max Electron.exe'),main:JSON.parse(fs.readFileSync(path.join(app,'package.json'))).main,nativeFiles,repairFiles:repairFiles.length,sourceAsarSha256:reference.sourceAsarSha256,guiVerified:false,liveLoginVerified:false};
fs.writeFileSync(path.join(output,'meow-build.json'),JSON.stringify(report,null,2));
console.log(JSON.stringify(report,null,2));
