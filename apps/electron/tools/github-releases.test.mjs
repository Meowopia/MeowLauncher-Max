import {test} from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import crypto from 'node:crypto';
import {ReleaseService,validateManifest,compareVersions,releaseAssetUrl} from '../src/github-releases.mjs';
import {extractPackage} from '../src/package-archive.mjs';
const url='https://github.com/Meowopia/Max/releases/download/v1.2.3/';
test('release manifest pins component, repository, version, artifact and digest',()=>{
  const manifest={schemaVersion:1,component:'external',version:'1.2.3',asset:'package.zip',sha256:'a'.repeat(64)};
  const release={tag_name:'v1.2.3',assets:[{name:'package.zip',size:3,browser_download_url:url+'package.zip'}]};
  assert.equal(validateManifest(manifest,'external',release).version,'1.2.3');assert.throws(()=>validateManifest(manifest,'launcher',release));assert.throws(()=>releaseAssetUrl('https://evil.example/package.zip'));assert.equal(compareVersions('26.10','26.9'),1);assert.throws(()=>compareVersions('unknown','1.0.0'));
});
test('no release is distinguished from a newer version and prereleases are skipped',async()=>{
  const requests=[];const service=new ReleaseService({read:async u=>{requests.push(u);return Buffer.from('[]');}});const r=await service.check('launcher');assert.equal(r.available,false);assert.equal(r.hasUpdate,false);assert.match(r.message,/尚未发布/);assert.match(requests[0],/Meowopia\/Max\/releases/);
});

test('external snapshot manifests retain their version but never enter the stable feed',async()=>{
  const manifest={schemaVersion:1,component:'external',version:'26.1-snapshot-1',asset:'Mrad-External-26.1-snapshot-1-56.4.15.0.zip',sha256:'a'.repeat(64)};
  const release={tag_name:'external-26.1-snapshot-1',assets:[]};
  const base='https://github.com/Meowopia/Max/releases/download/'+release.tag_name+'/';
  release.assets=[{name:manifest.asset,size:102360409,browser_download_url:base+manifest.asset},{name:'external.json',browser_download_url:base+'external.json'}];
  assert.equal(validateManifest(manifest,'external',release).version,'26.1-snapshot-1');
  assert.equal(validateManifest({...manifest,component:'launcher'},'launcher',release).version,'26.1-snapshot-1');
  assert.throws(()=>validateManifest({...manifest,version:'../snapshot-1'},'external',release));
  const requests=[];
  const service=new ReleaseService({read:async u=>{requests.push(u);return Buffer.from(JSON.stringify(u.endsWith('external.json')?manifest:[release]));}});
  assert.equal((await service.check('external')).available,false);
  assert.equal(requests.length,2); // Even a mistakenly stable GitHub release is skipped.
  requests.length=0;release.prerelease=true;
  assert.equal((await service.check('external')).available,false);
  assert.equal(requests.length,1); // GitHub prereleases are skipped before fetching manifests.
});
test('installer verifies bytes before extraction and preserves installed files on mismatch',async t=>{
  const root=fs.mkdtempSync(path.join(os.tmpdir(),'mrad-package-test-'));t.after(()=>fs.rmSync(root,{recursive:true,force:true}));const bytes=Buffer.from('test-package');const sha256=crypto.createHash('sha256').update(bytes).digest('hex');
  const service=new ReleaseService({read:async()=>bytes});service.check=async()=>({version:'1.2.3',downloadUrl:url+'package.zip',sha256,size:bytes.length});
  const extract=async(_zip,destination)=>{fs.mkdirSync(destination);fs.writeFileSync(path.join(destination,'MradClient.Native.exe'),'fixture');};
  const result=await service.installExternal(root,extract);assert.ok(fs.existsSync(result.installedEntry));
  fs.writeFileSync(result.installedEntry,'tampered');await assert.rejects(service.installExternal(root,extract),/已有版本/);assert.equal(fs.readFileSync(result.installedEntry,'utf8'),'tampered');
  service.read=async()=>Buffer.from('bad');await assert.rejects(service.installExternal(root,()=>{throw Error('Must not extract');}),/校验失败/);
});

test('development feed installs snapshots explicitly without exposing them to stable builds',async()=>{
  const base='https://github.com/Meowopia/Max/releases/download/core-26.1-snapshot-1/';
  const manifest={schemaVersion:1,component:'external',version:'26.1-snapshot-1',entry:'Mrad Core.exe',asset:'core.zip',sha256:'a'.repeat(64)};
  const release={tag_name:'core-26.1-snapshot-1',prerelease:true,assets:[{name:'external.json',browser_download_url:base+'external.json'},{name:'core.zip',size:3,browser_download_url:base+'core.zip'}]};
  const read=async u=>Buffer.from(JSON.stringify(u.endsWith('external.json')?manifest:[release]));
  const dev=await new ReleaseService({read,channel:'development'}).check('external');
  assert.equal(dev.version,manifest.version);assert.equal(dev.development,true);assert.equal(dev.channel,'development');
  assert.equal((await new ReleaseService({read}).check('external')).available,false);
  release.draft=true;
  assert.equal((await new ReleaseService({read,channel:'development'}).check('external')).available,false);
  assert.throws(()=>new ReleaseService({channel:'invalid'}));
});
function zipFixture(name,content){
  const n=Buffer.from(name),data=Buffer.from(content);let crc=0xffffffff;for(const byte of data){crc^=byte;for(let i=0;i<8;i++)crc=(crc>>>1)^((crc&1)?0xedb88320:0);}crc=(crc^0xffffffff)>>>0;
  const local=Buffer.alloc(30);local.writeUInt32LE(0x04034b50);local.writeUInt16LE(20,4);local.writeUInt32LE(crc,14);local.writeUInt32LE(data.length,18);local.writeUInt32LE(data.length,22);local.writeUInt16LE(n.length,26);
  const central=Buffer.alloc(46);central.writeUInt32LE(0x02014b50);central.writeUInt16LE(20,4);central.writeUInt16LE(20,6);central.writeUInt32LE(crc,16);central.writeUInt32LE(data.length,20);central.writeUInt32LE(data.length,24);central.writeUInt16LE(n.length,28);
  const end=Buffer.alloc(22);end.writeUInt32LE(0x06054b50);end.writeUInt16LE(1,8);end.writeUInt16LE(1,10);end.writeUInt32LE(central.length+n.length,12);end.writeUInt32LE(local.length+n.length+data.length,16);return Buffer.concat([local,n,data,central,n,end]);
}
test('Windows extractor handles spaces and rejects zip path traversal before writing',async t=>{
  const root=fs.mkdtempSync(path.join(os.tmpdir(),'mrad zip test '));t.after(()=>fs.rmSync(root,{recursive:true,force:true}));const archive=path.join(root,'package.zip'),dest=path.join(root,'out');
  fs.writeFileSync(archive,zipFixture('MradClient.Native.exe','fixture'));await extractPackage(archive,dest);assert.equal(fs.readFileSync(path.join(dest,'MradClient.Native.exe'),'utf8'),'fixture');
  fs.writeFileSync(archive,zipFixture('../outside.txt','bad'));await assert.rejects(extractPackage(archive,path.join(root,'bad')));assert.equal(fs.existsSync(path.join(root,'outside.txt')),false);
});

test('MC-style stages sort before the release and hotfix',()=>{
  const versions=['26.1-snapshot-1','26.1-snapshot-2','26.1-pre-1','26.1-rc-1','26.1','26.1.1','26.2','27.1'];
  for(let i=1;i<versions.length;i++)assert.equal(compareVersions(versions[i],versions[i-1]),1);
  for(const invalid of ['26.1-snapshot-0','26.1.0','26.0','../26.1'])assert.throws(()=>compareVersions(invalid,'26.1'));
});
