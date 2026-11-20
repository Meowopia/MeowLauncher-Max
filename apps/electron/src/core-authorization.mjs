// Core's private inherited pipe. Grants never enter renderer IPC, files or argv.
import {supportsClientProfile} from './client-profiles.mjs';

export class CoreAuthorization {
  constructor({child,target,issueGrant,onFailure=()=>{}}){
    if(!child?.stdin||typeof issueGrant!=='function')throw Error('游戏授权管道不可用。');
    if(!supportsClientProfile(target?.profile)||target.realm!=='cn'||!['server','channel'].every(k=>Number.isInteger(target[k])&&target[k]>=1&&target[k]<=255)||! /^[A-Za-z0-9][A-Za-z0-9._-]{0,31}$/.test(target.release??''))throw Error('游戏授权目标未配置。');
    this.child=child;this.target=Object.freeze({profile:target.profile,realm:target.realm,server:target.server,channel:target.channel,release:target.release});this.issueGrant=issueGrant;this.onFailure=onFailure;this.index=0;this.seen=new Set();this.pending=false;this.closed=false;
    child.stdin.on('error',()=>{if(!this.closed)this.onFailure(Error('游戏授权管道已断开。'));});child.once('close',()=>{this.closed=true;});
  }
  async handle(record){
    if(this.closed||this.pending||record.protocol!=='mrad-core-auth-ipc-v1'||record.operation!=='exchange'||record.corePid!==this.child.pid||record.requestIndex!==this.index+1||record.requestIndex>5||! /^[a-f0-9]{32}$/.test(record.requestId??'')||this.seen.has(record.requestId)||!Number.isInteger(record.timeoutMs)||record.timeoutMs<100||record.timeoutMs>15000||Object.keys(record.target??{}).length!==5||Object.entries(this.target).some(([k,v])=>record.target[k]!==v))throw Error('Core 游戏授权请求不匹配。');
    this.pending=true;this.index++;this.seen.add(record.requestId);let timer;
    const frame=(status,grant='')=>new Promise((resolve,reject)=>{
      if(this.closed)return reject(Error('游戏授权请求已取消。'));
      const bytes=Buffer.from(grant,'ascii'),header=Buffer.alloc(28);header.write('MAC1');Buffer.from(record.requestId,'hex').copy(header,4);header.writeUInt32LE(status,20);header.writeUInt32LE(bytes.length,24);const output=Buffer.concat([header,bytes]);bytes.fill(0);
      this.child.stdin.write(output,error=>{output.fill(0);error?reject(Error('游戏授权管道已断开。')):resolve();});
    });
    try{
      const result=await Promise.race([this.issueGrant(this.target),new Promise((_,reject)=>{timer=setTimeout(()=>reject(Error('游戏授权请求超时。')),Math.max(50,record.timeoutMs-100));})]);
      if(this.closed||typeof result?.grant!=='string'||result.grant.length<1||result.grant.length>16384||!/^[\x21-\x7e]+$/.test(result.grant)||result.expiresAt<=Date.now()/1000)throw Error('游戏授权已失效。');
      await frame(0,result.grant);result.grant='';
    }catch(error){if(!this.closed)await frame(2).catch(()=>{});throw error;}
    finally{clearTimeout(timer);this.pending=false;}
  }
  close(){this.closed=true;this.child.stdin.end();}
}
