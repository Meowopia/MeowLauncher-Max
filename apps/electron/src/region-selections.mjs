import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import {REGIONS} from './server-directory.mjs';
const allowed=new Set(REGIONS.flatMap(region=>region.servers.map(server=>server.id)));
export class RegionSelections{
  constructor(file){this.file=file;}
  key(account,game){
    if(typeof account!=='string'||!account||!Number.isSafeInteger(game?.gameId)||!Number.isSafeInteger(game?.channelId))return undefined;
    return JSON.stringify([account,game.gameId,game.channelId]);
  }
  load(){
    try{const value=JSON.parse(fs.readFileSync(this.file,'utf8'));if(value.schemaVersion===1&&value.selections&&typeof value.selections==='object'&&!Array.isArray(value.selections))return value.selections;}catch{}
    return {};
  }
  read(account,game){const key=this.key(account,game),value=key&&this.load()[key];return allowed.has(value)?value:undefined;}
  save(account,game,id){
    const key=this.key(account,game);if(!key||!allowed.has(id))throw Error('请选择有效的大区和服务器。');
    const selections=this.load();selections[key]=id;
    fs.mkdirSync(path.dirname(this.file),{recursive:true});
    const temporary=this.file+'.'+crypto.randomUUID()+'.tmp';
    try{fs.writeFileSync(temporary,JSON.stringify({schemaVersion:1,selections}),{flag:'wx',mode:0o600});fs.renameSync(temporary,this.file);}finally{if(fs.existsSync(temporary))fs.unlinkSync(temporary);}
  }
}
