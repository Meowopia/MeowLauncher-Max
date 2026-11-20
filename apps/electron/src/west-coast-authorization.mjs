import fs from 'node:fs';

const profile='cn-56.5.13.0';
const target={realm:'cn',profile,server:10,channel:11};
const pendingMessage='西海岸已连接，OO 游戏授权尚未就绪。请稍后重试。';

function unavailable(message){
  return Object.assign(new Error(message),{code:'game_authorization_unavailable'});
}

function readAuthority(file){
  try{
    const item=fs.lstatSync(file);
    if(!item.isFile()||item.isSymbolicLink()||item.size>4096)throw new Error();
    const value=JSON.parse(fs.readFileSync(file,'utf8'));
    const keys=['schemaVersion','instanceKey','healthHost','healthPort','exchangeEndpoint','release'];
    if(!value||Object.keys(value).length!==keys.length||keys.some(key=>!Object.hasOwn(value,key))||value.schemaVersion!==1)throw new Error();
    if(!/^[A-Za-z0-9][A-Za-z0-9._-]{0,63}$/.test(value.instanceKey??'')||!/^[-A-Za-z0-9.:]{1,253}$/.test(value.healthHost??'')||!Number.isInteger(value.healthPort)||value.healthPort<1||value.healthPort>65535)throw new Error();
    if(typeof value.exchangeEndpoint!=='string'||!/^https:\/\//.test(value.exchangeEndpoint)||! /^[A-Za-z0-9][A-Za-z0-9._-]{0,31}$/.test(value.release??''))throw new Error();
    const endpoint=new URL(value.exchangeEndpoint);
    if(endpoint.protocol!=='https:'||endpoint.username||endpoint.password||endpoint.search||endpoint.hash||endpoint.href!==value.exchangeEndpoint)throw new Error();
    return value;
  }catch(error){
    if(error.code==='ENOENT')throw unavailable('西海岸的游戏授权网关尚未配置，请联系管理员。');
    throw unavailable('西海岸的游戏授权配置无效，请联系管理员。');
  }
}

export function westCoastAuthorization({file,selection,server,connection,issueGrant}){
  if(selection.id!==5||selection.zoneName!=='喵拉德'||selection.name!=='西海岸'){
    throw unavailable(connection.loginReady===true?'当前区服的游戏授权尚未配置。':'服务器已连接，游戏授权尚未就绪。请稍后重试。');
  }
  if(connection.clientProfile!==profile||connection.identityMatched!==true){
    throw unavailable('西海岸的客户端版本或区服身份不匹配。');
  }
  if(connection.loginReady!==true)throw unavailable(pendingMessage);
  const authority=readAuthority(file);
  if(server.host!==authority.healthHost||server.port!==authority.healthPort||connection.instanceKey!==authority.instanceKey){
    throw unavailable('西海岸的服务实例与游戏授权配置不匹配。');
  }
  const scope=Object.freeze({...target,release:authority.release});
  return {endpoint:authority.exchangeEndpoint,target:scope,issueGrant:()=>issueGrant(scope)};
}
