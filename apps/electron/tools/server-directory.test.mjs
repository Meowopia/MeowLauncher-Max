import {test} from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {ServerDirectory,validateSourceConfig,validateDirectoryDocument,loadSourceConfig,DIRECTORY_PROTOCOL,MAX_DOCUMENT_BYTES} from '../src/server-directory.mjs';

const source=Object.freeze({schemaVersion:1,host:'gm.example.invalid',path:'/launcher/server-directory.json',url:'https://gm.example.invalid/launcher/server-directory.json'});
const reply=(body,{statusCode=200,contentType='application/json; charset=utf-8',location}={})=>({statusCode,headers:{'content-type':contentType,...(location?{location}:{})},body:Buffer.isBuffer(body)?body:Buffer.from(typeof body==='string'?body:JSON.stringify(body))});
function document(overrides={}){
  return {
    protocol:DIRECTORY_PROTOCOL,schemaVersion:1,revision:'r-1',issuedAt:'2026-11-16T00:00:00.000Z',
    regions:[
      {id:1,name:'喵拉德',servers:[
        {id:1,name:'格兰之森',host:'1.2.3.4',port:7101,enabled:true},
        {id:5,name:'西海岸',host:'127.0.0.1',port:7000,enabled:true},
        {id:6,name:'天空之城',host:'1.15.41.30',port:7000,enabled:true}]}
    ],
    ...overrides
  };
}

test('pinned source requires https, exact host/path and no credentials, query or hash',()=>{
  assert.deepEqual(validateSourceConfig(source),{url:source.url,host:source.host,path:source.path});
  const base=source;
  for(const value of [
    {...base,url:'http://gm.example.invalid/launcher/server-directory.json'},
    {...base,url:'https://gm.example.invalid/launcher/server-directory.json?x=1'},
    {...base,url:'https://gm.example.invalid/launcher/server-directory.json#x'},
    {...base,url:'https://user:pass@gm.example.invalid/launcher/server-directory.json'},
    {...base,url:'https://other.example.invalid/launcher/server-directory.json'},
    {...base,url:'https://gm.example.invalid:444/launcher/server-directory.json'},
    {...base,url:'https://gm.example.invalid/other.json'},
    {...base,path:'/launcher/../server-directory.json',url:'https://gm.example.invalid/launcher/../server-directory.json'},
    {...base,host:'',url:'https:///launcher/server-directory.json'},
    {...base,extra:true},
    null
  ])assert.throws(()=>validateSourceConfig(value));
});

test('refresh stores a validated directory; endpoints come only from the GM document',async()=>{
  let calls=0;
  const directory=new ServerDirectory(null,{source,transport:async()=>{calls++;return reply(document());},now:()=>12345});
  assert.equal(directory.configured,true);
  assert.equal(directory.directory(),null);
  await directory.refresh();
  assert.equal(calls,1);
  assert.equal(directory.directory().revision,'r-1');
  assert.equal(directory.cached().fetchedAt,12345);
  assert.equal(directory.cached().origin,'gm');
  assert.deepEqual(directory.endpoint(1),{host:'1.2.3.4',port:7101});
  assert.deepEqual(directory.endpoint(5),{host:'127.0.0.1',port:7000});
  assert.deepEqual(directory.endpoint(6),{host:'1.15.41.30',port:7000});
  assert.equal(directory.identity(2),undefined);
  assert.equal(directory.peekEndpoint(2),undefined);
  assert.equal(directory.isEnabled(2),false);
  assert.throws(()=>directory.endpoint(2),/维护/);
  assert.throws(()=>directory.endpoint(99),/维护/);
});

test('a newer GM revision replaces the cached directory on refresh',async()=>{
  const responses=[document(),document({revision:'r-2',regions:document().regions.map(region=>region.id===1?{...region,servers:region.servers.map(server=>server.id===5?{...server,host:'10.0.0.5'}:server)}:region)})];
  const directory=new ServerDirectory(null,{source,transport:async()=>reply(responses.shift()),minRefreshMs:0});
  await directory.refresh();
  assert.deepEqual(directory.endpoint(5),{host:'127.0.0.1',port:7000});
  const second=await directory.refresh();
  assert.equal(second.revision,'r-2');
  assert.deepEqual(directory.endpoint(5),{host:'10.0.0.5',port:7000});
});

test('invalid, oversized, redirected and failing responses fail closed',async()=>{
  const bad=enabled=>{const value=document();value.regions[0].servers[0]={id:1,name:'格兰之森',host:'',port:null,enabled};return value;};
  const cases=[
    ['directory_http',()=>reply(document(),{statusCode:503})],
    ['directory_redirect',()=>reply(document(),{statusCode:302,location:'https://evil.invalid/x'})],
    ['directory_invalid',()=>reply(document(),{contentType:'text/html'})],
    ['directory_invalid',()=>reply('{')],
    ['directory_oversize',()=>reply(Buffer.alloc(MAX_DOCUMENT_BYTES+1,0x20))],
    ['directory_invalid',()=>reply(document({protocol:'mrad-server-directory-v0'}))],
    ['directory_invalid',()=>reply(document({regions:[]}))],
    ['directory_invalid',()=>reply(document({regions:[...document().regions,{id:2,name:'天界',servers:[]}]}))],
    ['directory_invalid',()=>reply(document({extra:'field'}))],
    ['directory_invalid',()=>reply(document({revision:'bad revision'}))],
    ['directory_invalid',()=>reply(bad(true))],
    ['directory_invalid',()=>{const value=document();value.regions[0].servers[0].name='其他';return reply(value);}],
    ['directory_invalid',()=>{const value=document();value.regions[0].servers[0].host='https://5.6.7.8';return reply(value);}]
  ];
  for(const [code,make] of cases){
    const directory=new ServerDirectory(null,{source,transport:async()=>make()});
    await assert.rejects(directory.refresh(),error=>error.code===code,code);
    assert.equal(directory.directory(),null);assert.equal(directory.cached(),null);
  }
});

test('GM-disabled servers are never connectable even with a leftover address',async()=>{
  const value=document();
  value.regions[0].servers[0]={id:1,name:'格兰之森',host:'5.6.7.8',port:7100,enabled:false};
  const directory=new ServerDirectory(null,{source,transport:async()=>reply(value)});
  await directory.refresh();
  const region=directory.directory().regions.find(region=>region.id===1);
  assert.deepEqual(region.servers[0],{id:1,name:'格兰之森',host:'',port:null,enabled:false});
  assert.equal(directory.peekEndpoint(1),undefined);
  assert.equal(directory.isEnabled(1),false);
  assert.throws(()=>directory.endpoint(1),/维护/);
});

test('legacy local meow-server.json cannot override a pinned directory',async t=>{
  const root=fs.mkdtempSync(path.join(os.tmpdir(),'mrad-directory-'));t.after(()=>fs.rmSync(root,{recursive:true,force:true}));
  fs.writeFileSync(path.join(root,'meow-server.json'),JSON.stringify({host:'127.0.0.1',port:7000,regions:[{id:1,host:'evil.invalid',servers:[{id:1,port:9999}]}]}));
  const sourceFile=path.join(root,'server-directory.source.json');fs.writeFileSync(sourceFile,JSON.stringify(source));
  const directory=new ServerDirectory(sourceFile,{transport:async()=>reply(document()),minRefreshMs:0});
  assert.equal(directory.configured,true);
  await directory.refresh();
  assert.deepEqual(directory.endpoint(1),{host:'1.2.3.4',port:7101});
  assert.deepEqual(JSON.parse(fs.readFileSync(path.join(root,'meow-server.json'),'utf8')).host,'127.0.0.1');
  const moduleSource=fs.readFileSync(new URL('../src/server-directory.mjs',import.meta.url),'utf8');
  assert.ok(!moduleSource.includes('ServerSettings'));
});

test('the shipped seed has only Meow Arad with the approved West Coast and Sky City addresses',async()=>{
  const seed=JSON.parse(fs.readFileSync(new URL('../src/server-directory.seed.json',import.meta.url),'utf8'));
  const directory=new ServerDirectory(null,{seedFile:fileURLToPath(new URL('../src/server-directory.seed.json',import.meta.url)),now:()=>12345});
  assert.equal(directory.configured,true);
  await directory.refresh();
  assert.equal(directory.cached().origin,'seed');
  assert.deepEqual(seed.regions.map(region=>[region.id,region.name]),[[1,'喵拉德']]);
  assert.deepEqual(seed.regions[0].servers,[
    {id:1,name:'格兰之森',host:'',port:null,enabled:false},
    {id:5,name:'西海岸',host:'127.0.0.1',port:7000,enabled:true},
    {id:6,name:'天空之城',host:'1.15.41.30',port:7000,enabled:true}
  ]);
  assert.deepEqual(directory.endpoint(5),{host:'127.0.0.1',port:7000});
  assert.deepEqual(directory.endpoint(6),{host:'1.15.41.30',port:7000});
  assert.equal(directory.peekEndpoint(1),undefined);
  assert.equal(directory.isEnabled(1),false);
  for(const id of [2,3,4])assert.equal(directory.isEnabled(id),false);
});

test('a configured remote source takes precedence over the seed snapshot',async()=>{
  const seedFile=fileURLToPath(new URL('../src/server-directory.seed.json',import.meta.url));
  const remote=document({revision:'remote-1'});
  remote.regions[0].servers[1]={id:5,name:'西海岸',host:'10.9.8.7',port:7000,enabled:true};
  remote.regions[0].servers[2]={id:6,name:'天空之城',host:'sky.example.invalid',port:7001,enabled:true};
  const directory=new ServerDirectory(null,{source,seedFile,transport:async()=>reply(remote)});
  await directory.refresh();
  assert.equal(directory.cached().origin,'gm');
  assert.deepEqual(directory.endpoint(5),{host:'10.9.8.7',port:7000});
  assert.deepEqual(directory.endpoint(6),{host:'sky.example.invalid',port:7001});
});

test('stale or unconfigured directories block endpoints and start checks',async()=>{
  let now=1000,offline=false,calls=0;
  const transport=async()=>{calls++;if(offline)throw Object.assign(Error('offline'),{code:'directory_unavailable'});return reply(document());};
  const directory=new ServerDirectory(null,{source,transport,now:()=>now,freshnessMs:5000,minRefreshMs:0});
  await directory.ensureFresh();
  now=7000;
  assert.throws(()=>directory.endpoint(5),/过期|刷新/);
  offline=true;
  await assert.rejects(directory.ensureFresh(),error=>error.code==='directory_unavailable');
  assert.equal(directory.directory().revision,'r-1');
  assert.equal(calls,2);

  const unconfigured=new ServerDirectory(path.join(os.tmpdir(),'absent-'+process.pid+'.json'));
  assert.equal(unconfigured.configured,false);
  await assert.rejects(unconfigured.ensureFresh(),error=>error.code==='directory_not_configured');
  assert.throws(()=>unconfigured.endpoint(5),error=>error.code==='directory_not_configured');
});

test('source file parsing rejects malformed or oversized configuration',async t=>{
  const root=fs.mkdtempSync(path.join(os.tmpdir(),'mrad-source-'));t.after(()=>fs.rmSync(root,{recursive:true,force:true}));
  const good=path.join(root,'good.json');fs.writeFileSync(good,JSON.stringify(source));
  assert.deepEqual(loadSourceConfig(good),{url:source.url,host:source.host,path:source.path});
  assert.equal(loadSourceConfig(path.join(root,'missing.json')),null);
  const bad=path.join(root,'bad.json');fs.writeFileSync(bad,'{');
  assert.throws(()=>loadSourceConfig(bad),error=>error.code==='directory_source_invalid');
  const big=path.join(root,'big.json');fs.writeFileSync(big,Buffer.alloc(5000,0x20));
  assert.throws(()=>loadSourceConfig(big),error=>error.code==='directory_source_invalid');
  for(const value of [null,{...source,url:'https://gm.example.invalid/x'},{...source,host:'::1',url:'https://[::1]/launcher/server-directory.json'}])assert.throws(()=>validateSourceConfig(value));
  assert.doesNotThrow(()=>validateDirectoryDocument(document()));
});
