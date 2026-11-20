import {test} from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import crypto from 'node:crypto';
import {Readable} from 'node:stream';
import {downloadVerified} from '../src/update-download.mjs';
import {diagnosticReport,saveGameDirectory,savedGameDirectory,rollbackCandidates} from '../src/launcher-maintenance.mjs';
import {validateManifest,ReleaseService} from '../src/github-releases.mjs';
const sha=bytes=>crypto.createHash('sha256').update(bytes).digest('hex');
test('published older Core cannot replace a newer local delivery',async t=>{
  const root=temp(t);fs.writeFileSync(path.join(root,'current.json'),JSON.stringify({version:'26.1-snapshot-3'}));
  const releases=new ReleaseService({read:()=>{throw Error('Must not download');}});releases.check=async()=>({version:'26.1-snapshot-1',downloadUrl:'unused'});
  await assert.rejects(releases.installExternal(root,()=>{}),/阻止降级/);assert.equal(JSON.parse(fs.readFileSync(path.join(root,'current.json'))).version,'26.1-snapshot-3');
});
function temp(t){const root=fs.mkdtempSync(path.join(os.tmpdir(),'mrad-maintenance-'));t.after(()=>fs.rmSync(root,{recursive:true,force:true}));return root;}
test('interrupted update resumes bytes on disk and validates digest before promoting installer',async t=>{
  const root=temp(t),bytes=Buffer.from('installer fixture'),release={asset:'Mrad-Setup.exe',size:bytes.length,sha256:sha(bytes),downloadUrl:'https://github.com/Meowopia/Max/releases/download/test/Mrad-Setup.exe'};
  const partial=path.join(root,release.sha256+'-'+release.asset+'.partial');fs.writeFileSync(partial,bytes.subarray(0,4));let seen;
  const file=await downloadVerified(release,root,{open:async(_url,offset)=>{seen=offset;return Object.assign(Readable.from([bytes.subarray(offset)]),{statusCode:206,headers:{'content-range':`bytes ${offset}-${bytes.length-1}/${bytes.length}`}});}});
  assert.equal(seen,4);assert.deepEqual(fs.readFileSync(file),bytes);assert.equal(fs.existsSync(partial),false);
  await downloadVerified(release,root,{open:()=>{throw Error('Valid cache must not download');}});
});
test('wrong content or a bad resume range never starts an installer',async t=>{
  const root=temp(t),release={asset:'setup.exe',size:4,sha256:sha('good'),downloadUrl:'unused'};
  await assert.rejects(downloadVerified(release,root,{open:async()=>Object.assign(Readable.from(['evil']),{statusCode:200,headers:{}})}),/校验失败/);
  assert.deepEqual(fs.readdirSync(root),[]);
  fs.writeFileSync(path.join(root,release.sha256+'-setup.exe.partial'),'g');
  await assert.rejects(downloadVerified(release,root,{open:async()=>Object.assign(Readable.from(['ood']),{statusCode:206,headers:{'content-range':'bytes 2-4/5'}})}),/续传范围/);
});
test('launcher manifests accept installers while Core still requires archives',()=>{
  const m={schemaVersion:1,component:'launcher',version:'26.1-snapshot-3',asset:'setup.exe',sha256:'a'.repeat(64)},release={tag_name:'launcher-test',assets:[{name:'setup.exe',size:30,browser_download_url:'https://github.com/Meowopia/Max/releases/download/launcher-test/setup.exe'}]};
  assert.equal(validateManifest(m,'launcher',release).asset,'setup.exe');assert.throws(()=>validateManifest({...m,component:'external'},'external',release));
});
test('diagnostics allowlist omits identities, endpoints, paths, tokens and arbitrary log text',t=>{
  const root=temp(t),directory={regions:[{id:1,servers:[{id:1,host:'',port:null,enabled:false},{id:5,host:'',port:null,enabled:false},{id:6,host:'',port:null,enabled:false}]},{id:2,servers:[{id:2,host:'',port:null,enabled:false}]},{id:3,servers:[{id:3,host:'',port:null,enabled:false}]},{id:4,servers:[{id:4,host:'',port:null,enabled:false}]}]};
  directory.regions[0].servers[0].host='sensitive-host';directory.regions[0].servers[0].port=1234;directory.regions[0].servers[0].enabled=true;
  const report=diagnosticReport({layout:{core:root,game:root,appData:root},directory,selection:5,metrics:[{type:'Browser',name:'secret-account',cpu:{percentCPUUsage:2.4},memory:{workingSetSize:123},token:'secret-token'}],runtime:{electron:'30.0.0',chrome:'secret-token'}});
  const text=JSON.stringify(report);for(const secret of ['sensitive-host','secret-account','secret-token',root])assert.ok(!text.includes(secret));assert.equal(report.selectedServerId,5);assert.equal(report.servers[0].configured,true);
});
test('game location persists only a complete resource directory and rollback rejects changed executable',t=>{
  const root=temp(t),game=path.join(root,'game'),profile=path.join(root,'profile');fs.mkdirSync(path.join(game,'ImagePacks2'),{recursive:true});
  assert.throws(()=>saveGameDirectory(profile,game));for(const f of ['Script.pvf','sk.dat','dstr.dat'])fs.writeFileSync(path.join(game,f),'x');
  saveGameDirectory(profile,game);assert.equal(savedGameDirectory(profile),game);
  const old=path.join(root,'26.1-snapshot-1');fs.mkdirSync(old);fs.writeFileSync(path.join(old,'Mrad Launcher.exe'),'old');fs.writeFileSync(path.join(old,'.mrad-launcher-install.ini'),'[Product]\nName=Mrad Launcher');
  fs.writeFileSync(path.join(old,'installation-manifest.json'),JSON.stringify({version:'26.1-snapshot-1',files:[{path:'Mrad Launcher.exe',sha256:sha('old')}]}));
  assert.equal(rollbackCandidates(root).length,1);fs.writeFileSync(path.join(old,'Mrad Launcher.exe'),'changed');assert.deepEqual(rollbackCandidates(root),[]);
});
