// GM-managed server directory for the Mrad Launcher.
//
// Authority: region/server ids and names are fixed client protocol. Each
// server's host/port/enabled state comes only from the GM-owned directory.
// There is no player-writable authority: the legacy meow-server.json file is
// never read, and there is no address input or save IPC.
//
// Two pinned, build-time sources are supported (never read from the profile):
//   1. dist/main/server-directory.source.json  -> remote GM directory (preferred)
//   2. dist/main/server-directory.seed.json    -> GM-published snapshot shipped
//      with the release (used only when no remote source is configured).
// If neither is present/valid the launcher fails closed (directory_not_configured).
//
// The wire schema below is PROPOSED and must be confirmed by the GM/service
// owner before deployment. No endpoint or deployment is assumed here.
import fs from 'node:fs';
import net from 'node:net';
import https from 'node:https';

export const DIRECTORY_PROTOCOL='mrad-server-directory-v1';
export const SOURCE_PROTOCOL='mrad-server-directory-source-v1';
export const DIRECTORY_SCHEMA_VERSION=1;
export const SOURCE_SCHEMA_VERSION=1;
export const MAX_DOCUMENT_BYTES=65536;
export const MAX_SOURCE_BYTES=4096;
export const DEFAULT_TIMEOUT_MS=8000;
export const DEFAULT_FRESHNESS_MS=10*60*1000;
export const DEFAULT_MIN_REFRESH_MS=5000;

// Region/server ids and names are part of the client protocol: the game
// admission probe verifies realm/server identity by these names. The GM
// directory changes host/port/enabled state only.
export const REGIONS=Object.freeze([
  Object.freeze({id:1,name:'喵拉德',servers:Object.freeze([
    Object.freeze({id:1,name:'格兰之森'}),
    Object.freeze({id:5,name:'西海岸'}),
    Object.freeze({id:6,name:'天空之城'})])})
]);

const fail=(code,message)=>Object.assign(new Error(message),{code});
const plain=value=>value!==null&&typeof value==='object'&&!Array.isArray(value);
const exactKeys=(value,keys)=>{const actual=Object.keys(value).sort();const expected=[...keys].sort();return actual.length===expected.length&&actual.every((key,index)=>key===expected[index]);};

export function validateHost(value){
  const host=typeof value==='string'?value.trim():'';
  if(!host||host.length>253||host!==value||/[\s/\\?#@]/.test(host)||host.includes(':'))throw fail('directory_invalid','区服目录包含无效的主机地址。');
  if(net.isIP(host)===4)return host;
  if(!/^(?:[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/.test(host))throw fail('directory_invalid','区服目录包含无效的主机地址。');
  return host;
}
export function validatePort(value){
  if(!Number.isInteger(value)||value<1||value>65535)throw fail('directory_invalid','区服目录包含无效的端口。');
  return value;
}

// Pinned, build-time source. It is not user-writable authority: the file is
// part of the installed application, never read from the profile directory.
export function validateSourceConfig(value){
  if(!plain(value)||!exactKeys(value,['schemaVersion','url','host','path']))throw fail('directory_source_invalid','区服目录源配置格式无效。');
  if(value.schemaVersion!==SOURCE_SCHEMA_VERSION)throw fail('directory_source_invalid','区服目录源配置版本不受支持。');
  if(typeof value.host!=='string'||typeof value.path!=='string'||typeof value.url!=='string')throw fail('directory_source_invalid','区服目录源配置字段类型无效。');
  const host=value.host.trim();
  if(net.isIP(host)===6||!(net.isIP(host)===4||/^(?:[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/.test(host)))throw fail('directory_source_invalid','区服目录源必须使用固定的域名或 IPv4 主机。');
  const path=value.path;
  if(!/^\/[A-Za-z0-9._~\/-]{0,511}$/.test(path)||path.endsWith('/')||path.includes('//')||/(^|\/)\.\.?(\/|$)/.test(path))throw fail('directory_source_invalid','区服目录源路径无效。');
  const url='https://'+host+path;
  if(value.url!==url)throw fail('directory_source_invalid','区服目录源地址与固定主机/路径不一致。');
  return Object.freeze({url,host,path});
}

export function loadSourceConfig(file){
  let raw;
  try{raw=fs.readFileSync(file);}catch(error){if(error.code==='ENOENT')return null;throw fail('directory_source_unavailable','区服目录源配置不可读。');}
  if(!raw||raw.length>MAX_SOURCE_BYTES)throw fail('directory_source_invalid','区服目录源配置超出大小限制。');
  let value;
  try{value=JSON.parse(raw.toString('utf8'));}catch{throw fail('directory_source_invalid','区服目录源配置不是有效的 JSON。');}
  return validateSourceConfig(value);
}

export function requestDocument(source,{timeoutMs=DEFAULT_TIMEOUT_MS}={}){
  const url=new URL(source.url);
  if(url.protocol!=='https:'||url.hostname!==source.host||url.pathname!==source.path||url.search||url.hash||url.username||url.password||url.port)return Promise.reject(fail('directory_source_invalid','区服目录源地址无效。'));
  return new Promise((resolve,reject)=>{
    const request=https.request(url,{method:'GET',agent:false,timeout:timeoutMs,headers:{accept:'application/json','accept-encoding':'identity','user-agent':'Mrad-Launcher/server-directory'}},response=>{
      const chunks=[];let size=0;
      response.on('data',chunk=>{
        size+=chunk.length;
        if(size>MAX_DOCUMENT_BYTES){response.destroy(fail('directory_oversize','GM 区服目录响应超出大小限制。'));return;}
        chunks.push(chunk);
      });
      response.on('error',error=>reject(error.code?error:fail('directory_unavailable','读取 GM 区服目录失败。')));
      response.on('end',()=>resolve({statusCode:response.statusCode,headers:response.headers,body:Buffer.concat(chunks)}));
    });
    request.on('timeout',()=>request.destroy(fail('directory_timeout','GM 区服目录请求超时，请检查网络后重试。')));
    request.on('error',error=>reject(error.code?error:fail('directory_unavailable','无法连接 GM 区服目录服务，请检查网络后重试。')));
    request.end();
  });
}

function validateDirectoryEntry(entry,expected){
  if(!plain(entry)||!exactKeys(entry,['enabled','host','id','name','port']))throw fail('directory_invalid','区服目录包含无效的服务器条目。');
  if(entry.id!==expected.id||entry.name!==expected.name)throw fail('directory_invalid','区服目录的服务器标识与客户端协议不一致。');
  if(typeof entry.enabled!=='boolean')throw fail('directory_invalid','区服目录的服务器启用状态无效。');
  if(typeof entry.host!=='string')throw fail('directory_invalid','区服目录的服务器主机字段无效。');
  const host=entry.host===''?'':validateHost(entry.host);
  const port=entry.port===null?null:validatePort(entry.port);
  if(entry.enabled&&(!host||port===null))throw fail('directory_invalid','GM 区服目录把服务器标记为启用但缺少主机或端口。');
  return {id:expected.id,name:expected.name,host:entry.enabled?host:'',port:entry.enabled?port:null,enabled:entry.enabled};
}

// Strict validator for the GM directory document. Unknown fields, unknown
// region/server ids, wrong names, an enabled server without host/port, and a
// disabled server with a leftover address are all rejected or normalized:
// the document is either fully authoritative or not used at all.
export function validateDirectoryDocument(value){
  if(!plain(value)||!exactKeys(value,['issuedAt','protocol','regions','revision','schemaVersion']))throw fail('directory_invalid','GM 区服目录格式无效。');
  if(value.protocol!==DIRECTORY_PROTOCOL||value.schemaVersion!==DIRECTORY_SCHEMA_VERSION)throw fail('directory_invalid','GM 区服目录协议或版本不受支持。');
  if(typeof value.revision!=='string'||!/^[A-Za-z0-9][A-Za-z0-9._:-]{0,127}$/.test(value.revision))throw fail('directory_invalid','GM 区服目录修订号无效。');
  if(typeof value.issuedAt!=='string'||value.issuedAt.length>64||!Number.isFinite(Date.parse(value.issuedAt)))throw fail('directory_invalid','GM 区服目录签发时间无效。');
  if(!Array.isArray(value.regions)||value.regions.length!==REGIONS.length)throw fail('directory_invalid','GM 区服目录的大区数量与客户端协议不一致。');
  const regions=[];
  for(const expectedRegion of REGIONS){
    const matches=value.regions.filter(region=>plain(region)&&region.id===expectedRegion.id);
    if(matches.length!==1)throw fail('directory_invalid','GM 区服目录缺少或重复大区。');
    const region=matches[0];
    if(!exactKeys(region,['id','name','servers'])||region.name!==expectedRegion.name)throw fail('directory_invalid','GM 区服目录的大区条目无效。');
    if(!Array.isArray(region.servers)||region.servers.length!==expectedRegion.servers.length)throw fail('directory_invalid','GM 区服目录的服务器数量与客户端协议不一致。');
    const servers=[];
    for(const expectedServer of expectedRegion.servers){
      const entries=region.servers.filter(entry=>plain(entry)&&entry.id===expectedServer.id);
      if(entries.length!==1)throw fail('directory_invalid','GM 区服目录缺少或重复服务器。');
      servers.push(validateDirectoryEntry(entries[0],expectedServer));
    }
    regions.push({id:expectedRegion.id,name:expectedRegion.name,servers});
  }
  return Object.freeze({schemaVersion:2,protocol:DIRECTORY_PROTOCOL,revision:value.revision,issuedAt:value.issuedAt,regions});
}

export async function fetchDirectory(source,{transport=requestDocument,timeoutMs=DEFAULT_TIMEOUT_MS}={}){
  const response=await transport(source.url,{timeoutMs});
  if(!response||!Number.isInteger(response.statusCode))throw fail('directory_unavailable','GM 区服目录服务返回无效响应。');
  if(response.statusCode>=300&&response.statusCode<400)throw fail('directory_redirect','GM 区服目录服务返回重定向，已拒绝跟随。');
  if(response.statusCode!==200)throw fail('directory_http','GM 区服目录服务暂不可用（HTTP '+response.statusCode+'）。');
  const contentType=response.headers?.['content-type'];
  if(typeof contentType!=='string'||!/^application\/json(?:\s*;|$)/i.test(contentType))throw fail('directory_invalid','GM 区服目录响应不是 JSON。');
  const raw=response.body;
  const bytes=Buffer.isBuffer(raw)?raw:Buffer.from(typeof raw==='string'?raw:'','utf8');
  if(bytes.length>MAX_DOCUMENT_BYTES)throw fail('directory_oversize','GM 区服目录响应超出大小限制。');
  let value;
  try{value=JSON.parse(bytes.toString('utf8'));}catch{throw fail('directory_invalid','GM 区服目录不是有效的 JSON。');}
  return validateDirectoryDocument(value);
}

function loadSeedDirectory(file){
  if(!file)return null;
  let raw;
  try{raw=fs.readFileSync(file);}catch(error){if(error.code==='ENOENT')return null;throw fail('directory_seed_invalid','内置 GM 区服目录不可读。');}
  if(!raw||raw.length>MAX_DOCUMENT_BYTES)throw fail('directory_seed_invalid','内置 GM 区服目录超出大小限制。');
  let value;
  try{value=JSON.parse(raw.toString('utf8'));}catch{throw fail('directory_seed_invalid','内置 GM 区服目录不是有效的 JSON。');}
  try{return validateDirectoryDocument(value);}catch(error){throw fail('directory_seed_invalid','内置 GM 区服目录无效：'+error.message);}
}

export class ServerDirectory{
  #source;
  #sourceLoaded=false;
  #sourceError=null;
  #lastGood=null;
  #inflight=null;
  #lastAttempt=0;
  constructor(sourceFile,{source=null,seedFile=null,transport=requestDocument,now=Date.now,freshnessMs=DEFAULT_FRESHNESS_MS,minRefreshMs=DEFAULT_MIN_REFRESH_MS}={}){
    this.sourceFile=sourceFile;
    this.seedFile=seedFile;
    this.transport=transport;
    this.now=now;
    this.freshnessMs=freshnessMs;
    this.minRefreshMs=minRefreshMs;
    if(source!==null)this.#source=validateSourceConfig(source);
  }
  #loadSource(){
    if(this.#sourceLoaded)return this.#source;
    this.#sourceLoaded=true;
    if(this.#source!==undefined&&this.#source!==null)return this.#source;
    try{this.#source=this.sourceFile?loadSourceConfig(this.sourceFile):null;}
    catch(error){this.#source=null;this.#sourceError=error;}
    return this.#source;
  }
  get configured(){return this.#loadSource()!==null||Boolean(this.seedFile&&fs.existsSync(this.seedFile));}
  get configuredError(){return this.#sourceError?this.#sourceError.message:'GM 区服目录服务尚未配置，且没有内置目录，请联系管理员。';}
  cached(){
    if(!this.#lastGood)return null;
    return {directory:this.#lastGood.directory,revision:this.#lastGood.directory.revision,fetchedAt:this.#lastGood.fetchedAt,origin:this.#lastGood.origin};
  }
  directory(){return this.#lastGood?this.#lastGood.directory:null;}
  stale(){if(!this.#lastGood)return true;if(this.#lastGood.origin==='seed')return false;return this.now()-this.#lastGood.fetchedAt>this.freshnessMs;}
  async refresh(){
    if(this.#inflight)return this.#inflight;
    if(this.now()-this.#lastAttempt<this.minRefreshMs&&this.#lastGood)return this.cached();
    this.#lastAttempt=this.now();
    this.#inflight=(async()=>{
      const source=this.#loadSource();
      if(source){
        const directory=await fetchDirectory(source,{transport:this.transport});
        this.#lastGood={directory,fetchedAt:this.now(),origin:'gm'};
        return this.cached();
      }
      const seed=loadSeedDirectory(this.seedFile);
      if(!seed)throw this.#sourceError?fail('directory_not_configured',this.#sourceError.message):fail('directory_not_configured','GM 区服目录服务尚未配置，且没有内置目录，请联系管理员。');
      this.#lastGood={directory:seed,fetchedAt:this.now(),origin:'seed'};
      return this.cached();
    })().finally(()=>{this.#inflight=null;});
    return this.#inflight;
  }
  async ensureFresh(){
    if(!this.configured)throw fail('directory_not_configured',this.configuredError);
    if(!this.stale())return this.cached();
    return this.refresh();
  }
  identity(serverId){
    for(const region of REGIONS)for(const server of region.servers)if(server.id===serverId)return {realm:region.name,server:server.name};
    return undefined;
  }
  #resolve(serverId){
    const directory=this.#lastGood?.directory;
    if(!directory)return undefined;
    for(const region of directory.regions){
      const server=region.servers.find(entry=>entry.id===serverId);
      if(server)return {region,server};
    }
    return undefined;
  }
  #checkFresh(){
    if(!this.configured)throw fail('directory_not_configured',this.configuredError);
    if(!this.#lastGood)throw fail('directory_unavailable','尚未获取 GM 区服目录，请刷新后重试。');
    if(this.stale())throw fail('directory_stale','区服目录已过期或刷新失败，请刷新后重试。');
  }
  endpoint(serverId){
    this.#checkFresh();
    const found=this.#resolve(serverId);
    if(!found)throw fail('server_unavailable','当前服务器处于维护状态，请选择其他服务器。');
    const {server}=found;
    if(server.enabled!==true)throw fail('server_unavailable','当前服务器处于维护状态，请选择其他服务器。');
    return Object.freeze({host:server.host,port:server.port});
  }
  peekEndpoint(serverId){
    const found=this.#resolve(serverId);
    if(!found||found.server.enabled!==true)return undefined;
    return Object.freeze({host:found.server.host,port:found.server.port});
  }
  isEnabled(serverId){return Boolean(this.peekEndpoint(serverId));}
}
