import fs from 'node:fs';
import path from 'node:path';
import {inflateRawSync} from 'node:zlib';
import {Worker,isMainThread,parentPort,workerData} from 'node:worker_threads';
const crcTable=Array.from({length:256},(_,n)=>{for(let j=0;j<8;j++)n=(n>>>1)^((n&1)?0xedb88320:0);return n>>>0;});
const crc32=bytes=>{let n=0xffffffff;for(const b of bytes)n=(n>>>8)^crcTable[(n^b)&255];return (n^0xffffffff)>>>0;};
export async function extractPackage(archive,destination){
  return new Promise((resolve,reject)=>{
    const worker=new Worker(new URL(import.meta.url),{workerData:{task:'extract',archive,destination},execArgv:[]});
    worker.once('message',result=>result.ok?resolve():reject(Error(result.message)));
    worker.once('error',reject);worker.once('exit',code=>{if(code)reject(Error('核心解压工作进程退出。'));});
  });
}
async function extractInWorker(archive,destination){
  const zip=fs.readFileSync(archive),root=path.resolve(destination),entries=[],seen=new Set();
  if(fs.existsSync(root))throw Error('解压目标必须为空。');
  let end=-1;
  for(let i=zip.length-22;i>=Math.max(0,zip.length-65557);i--)if(zip.readUInt32LE(i)===0x06054b50&&i+22+zip.readUInt16LE(i+20)===zip.length){end=i;break;}
  if(end<0)throw Error('ZIP 目录缺失。');
  const count=zip.readUInt16LE(end+10),directorySize=zip.readUInt32LE(end+12),directoryOffset=zip.readUInt32LE(end+16);
  if(zip.readUInt16LE(end+4)||zip.readUInt16LE(end+6)||zip.readUInt16LE(end+8)!==count||count>4096||directoryOffset+directorySize!==end)throw Error('不支持此 ZIP 格式。');
  let cursor=directoryOffset,total=0;
  for(let i=0;i<count;i++){
    if(cursor+46>end||zip.readUInt32LE(cursor)!==0x02014b50)throw Error('ZIP 目录损坏。');
    const flags=zip.readUInt16LE(cursor+8),method=zip.readUInt16LE(cursor+10),crc=zip.readUInt32LE(cursor+16),compressed=zip.readUInt32LE(cursor+20),length=zip.readUInt32LE(cursor+24),nameLength=zip.readUInt16LE(cursor+28),extraLength=zip.readUInt16LE(cursor+30),commentLength=zip.readUInt16LE(cursor+32),attrs=zip.readUInt32LE(cursor+38),offset=zip.readUInt32LE(cursor+42);
    if(cursor+46+nameLength+extraLength+commentLength>end)throw Error('ZIP 条目越界。');
    const name=zip.subarray(cursor+46,cursor+46+nameLength).toString('utf8').replaceAll('\\','/');
    if(!name||name.startsWith('/')||/[\x00-\x1f:]/.test(name)||name.split('/').some(segment=>segment==='..'||segment==='.'||/[. ]$/.test(segment)||/^(CON|PRN|AUX|NUL|COM[1-9]|LPT[1-9])(?:\.|$)/i.test(segment))||((attrs>>>16)&0xf000)===0xa000||(flags&1)||![0,8].includes(method))throw Error('ZIP 含不安全的路径或条目。');
    const target=path.resolve(root,name),key=target.toLowerCase();
    if(!target.startsWith(root+path.sep)||seen.has(key))throw Error('ZIP 路径越界或重复。');seen.add(key);
    total+=length;if(total>2*1024*1024*1024||length>1024*1024*1024)throw Error('解压大小超出限制。');
    if(offset+30>directoryOffset||zip.readUInt32LE(offset)!==0x04034b50||zip.readUInt16LE(offset+8)!==method)throw Error('ZIP 数据头无效。');
    const localNameLength=zip.readUInt16LE(offset+26),dataOffset=offset+30+localNameLength+zip.readUInt16LE(offset+28);
    if(dataOffset+compressed>directoryOffset||zip.subarray(offset+30,offset+30+localNameLength).toString('utf8').replaceAll('\\','/')!==name)throw Error('ZIP 文件数据无效。');
    entries.push({name,target,method,crc,compressed,length,dataOffset});cursor+=46+nameLength+extraLength+commentLength;
  }
  if(cursor!==end)throw Error('ZIP 目录长度无效。');
  const space=fs.statfsSync(path.dirname(root));if(space.bavail*space.bsize<total+16*1024**2)throw Error('核心安装磁盘空间不足。');
  fs.mkdirSync(root);
  for(const e of entries){
    if(e.name.endsWith('/')){fs.mkdirSync(e.target,{recursive:true});continue;}
    const compressed=zip.subarray(e.dataOffset,e.dataOffset+e.compressed),bytes=e.method===0?compressed:inflateRawSync(compressed,{maxOutputLength:Math.max(1,e.length)});
    if(bytes.length!==e.length||crc32(bytes)!==e.crc)throw Error('ZIP 文件校验失败。');
    fs.mkdirSync(path.dirname(e.target),{recursive:true});fs.writeFileSync(e.target,bytes,{flag:'wx'});
  }
}
if(!isMainThread&&workerData?.task==='extract'){
  try{await extractInWorker(workerData.archive,workerData.destination);parentPort.postMessage({ok:true});}
  catch(error){parentPort.postMessage({ok:false,message:error.message});}
}
