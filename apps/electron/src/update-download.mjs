import fs from 'node:fs';
import path from 'node:path';
import https from 'node:https';
import crypto from 'node:crypto';
import {pipeline} from 'node:stream/promises';
import {Transform} from 'node:stream';

const hosts=new Set(['github.com','release-assets.githubusercontent.com','objects.githubusercontent.com']);
function allowed(value){const u=new URL(value);if(u.protocol!=='https:'||u.username||u.password||!hosts.has(u.hostname))throw Error('更新下载地址不可信。');return u;}
function response(url,offset,signal,redirects=0){
  return new Promise((resolve,reject)=>{
    const req=https.get(allowed(url),{signal,headers:{'User-Agent':'Mrad-Launcher','Accept-Encoding':'identity',...(offset?{Range:`bytes=${offset}-`}:{})}},res=>{
      if([301,302,303,307,308].includes(res.statusCode)){res.resume();if(redirects>=5||!res.headers.location)return reject(Error('更新重定向异常。'));response(new URL(res.headers.location,url).href,offset,signal,redirects+1).then(resolve,reject);return;}
      resolve(res);
    });req.setTimeout(30000,()=>req.destroy(Error('下载超时，可重新点击继续下载。')));req.on('error',reject);
  });
}
async function digest(file){const h=crypto.createHash('sha256');for await(const bytes of fs.createReadStream(file))h.update(bytes);return h.digest('hex');}
export async function downloadVerified(release,directory,{signal,onProgress=()=>{},open=response}={}){
  if(!Number.isSafeInteger(release.size)||release.size<1||release.size>1024**3||!/^[a-f0-9]{64}$/.test(release.sha256)||!/^\w[\w.-]*\.(exe|zip)$/.test(release.asset))throw Error('更新附件清单无效。');
  fs.mkdirSync(directory,{recursive:true});
  const file=path.join(directory,release.sha256+'-'+release.asset),partial=file+'.partial';
  for(const p of [directory,file,partial])if(fs.existsSync(p)&&fs.lstatSync(p).isSymbolicLink())throw Error('更新目录不能使用符号链接。');
  if(fs.existsSync(file)&&fs.statSync(file).size===release.size&&await digest(file)===release.sha256)return file;
  let offset=fs.existsSync(partial)?fs.statSync(partial).size:0;if(offset>release.size){fs.truncateSync(partial,0);offset=0;}
  const space=fs.statfsSync(directory);if(space.bavail*space.bsize<release.size-offset+32*1024**2)throw Error('下载磁盘空间不足。');
  if(offset<release.size){
    const res=await open(release.downloadUrl,offset,signal);
    if(res.statusCode===200)offset=0;
    else if(res.statusCode!==206||res.headers['content-range']!==`bytes ${offset}-${release.size-1}/${release.size}`){res.destroy();throw Error('服务器未返回正确的续传范围，请重新检查更新。');}
    let received=offset;
    const meter=new Transform({transform(chunk,_encoding,done){received+=chunk.length;if(received>release.size)return done(Error('下载包超过清单大小。'));onProgress({phase:'download',received,total:release.size});done(null,chunk);}});
    await pipeline(res,meter,fs.createWriteStream(partial,{flags:offset?'a':'w',mode:0o600}),{signal});
  }
  onProgress({phase:'verify',received:release.size,total:release.size});
  if(fs.statSync(partial).size!==release.size||await digest(partial)!==release.sha256){fs.unlinkSync(partial);throw Error('更新包校验失败，未启动安装。');}
  fs.renameSync(partial,file);return file;
}
