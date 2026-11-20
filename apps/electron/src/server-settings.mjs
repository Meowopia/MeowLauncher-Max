import net from 'node:net';
import http from 'node:http';
import {supportsClientProfile} from './client-profiles.mjs';


export function validateServer(input) {
  const host=typeof input?.host==='string'?input.host.trim():'';
  const raw=String(input?.port??'');
  if(!host||host.length>253||!(net.isIP(host)||/^(?:[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/.test(host)))throw new Error('请输入有效的 IP 或域名，不要包含 http:// 或路径。');
  if(!/^\d{1,5}$/.test(raw)||Number(raw)<1||Number(raw)>65535)throw new Error('端口需为 1–65535 的整数。');
  return {host,port:Number(raw)};
}
export async function checkServer(input,{timeoutMs=4000}={}) {
  const config=validateServer(input),start=Date.now();
  return new Promise(resolve=>{
    const socket=new net.Socket();let complete=false;
    const finish=(ok,reason)=>{if(complete)return;complete=true;clearTimeout(timer);socket.destroy();resolve({ok,elapsedMs:Date.now()-start,...config,message:ok?'连接成功，服务端端口可达。':reason});};
    const timer=setTimeout(()=>finish(false,'连接超时，请检查地址、端口和防火墙。'),timeoutMs);
    socket.once('connect',()=>finish(true));
    socket.once('error',error=>finish(false,({ECONNREFUSED:'连接被拒绝，请确认服务端已启动且端口正确。',ENOTFOUND:'找不到该域名，请检查地址。',EAI_AGAIN:'域名解析暂时失败，请稍后重试。',ENETUNREACH:'网络不可达，请检查网络连接。',EHOSTUNREACH:'主机不可达，请检查地址和网络。'})[error.code]||'连接失败，请检查地址、端口和网络。'));
    socket.connect(config.port,config.host);
  });
}
export async function probeServer(input,{timeoutMs=4000}={}){
  const config=validateServer(input),expected=input?.expected,start=Date.now();
  if(typeof expected?.realm!=='string'||typeof expected?.server!=='string'||!expected.realm||!expected.server)throw Error('请指定需要检查的大区和服务器。');
  return new Promise(resolve=>{
    let complete=false;
    const finish=(ok,message,extra={})=>{if(complete)return;complete=true;clearTimeout(timer);resolve({ok,...config,elapsedMs:Date.now()-start,message,...extra});};
    const request=http.get({hostname:config.host,port:config.port,path:'/api/health',headers:{Accept:'application/json'},agent:false},response=>{
      if(response.statusCode!==200){response.resume();finish(false,response.statusCode===404?'此服务端版本尚不支持连接检查接口，请升级服务端。':'服务端接口返回 HTTP '+response.statusCode+'。');return;}
      let text='';response.setEncoding('utf8');response.on('data',chunk=>{text+=chunk;if(Buffer.byteLength(text)>65536){request.destroy();finish(false,'服务端检查响应超出大小限制。');}});
      response.on('error',()=>finish(false,'读取服务端响应失败。'));
      response.on('end',()=>{
        let result;try{result=JSON.parse(text);}catch{finish(false,'目标端口不是兼容的 Mrad HTTP API。');return;}
        if(result.schemaVersion!==1||result.protocol!=='mrad-service-probe-v1'||result.service!=='Mrad.Max.Server'||result.httpReachable!==true){finish(false,'目标端口不是兼容的 Mrad HTTP API。');return;}
        if(result.identityConfigured!==true||typeof result.instanceKey!=='string'||!result.instanceKey.trim()){finish(false,'HTTP API 已连接，但服务端尚未配置区服身份。',{httpReachable:true,loginReady:false});return;}
        if(result.realm!==expected.realm||result.server!==expected.server){finish(false,'服务端身份不匹配：需要 '+expected.realm+' · '+expected.server+'，实际为 '+result.realm+' · '+result.server+'。',{httpReachable:true,loginReady:false});return;}
        if(!supportsClientProfile(result.clientProfile)){finish(false,'服务端客户端版本不匹配。',{httpReachable:true,loginReady:false});return;}
        const loginReady=result.loginReady===true;
        finish(true,loginReady?'HTTP API 已连接，区服身份匹配。':'HTTP API 已连接，区服身份匹配；生产游戏授权尚未就绪。',{httpReachable:true,identityMatched:true,loginReady,instanceKey:result.instanceKey,clientProfile:result.clientProfile});
      });
    });
    const timer=setTimeout(()=>{request.destroy();finish(false,'连接超时，请检查大区 IP 和服务器端口。');},timeoutMs);
    request.on('error',error=>finish(false,error.code==='ECONNREFUSED'?'连接被拒绝，请确认该服务器已经启动。':'无法连接服务端，请检查大区 IP 和服务器端口。'));
  });
}
