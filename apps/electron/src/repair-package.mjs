import fs from 'node:fs';
import path from 'node:path';
import {deflateRawSync} from 'node:zlib';

// Small, dependency-free ZIP writer for the launcher repair package. It emits
// exactly the subset that package-archive.mjs can read back: UTF-8 names,
// deflate (method 8) or store (method 0), no encryption, no directories.
const table = Array.from({length: 256}, (_, n) => {
  for (let j = 0; j < 8; j++) n = (n >>> 1) ^ ((n & 1) ? 0xedb88320 : 0);
  return n >>> 0;
});
export function crc32(bytes) {
  let n = 0xffffffff;
  for (const byte of bytes) n = (n >>> 8) ^ table[(n ^ byte) & 255];
  return (n ^ 0xffffffff) >>> 0;
}
function dosStamp(date = new Date()) {
  const time = (date.getHours() << 11) | (date.getMinutes() << 5) | Math.floor(date.getSeconds() / 2);
  const day = ((date.getFullYear() - 1980) << 9) | ((date.getMonth() + 1) << 5) | date.getDate();
  return {time, day};
}
function safeName(value) {
  const name = String(value).replaceAll('\\', '/');
  if (!name || name.startsWith('/') || /[\x00-\x1f:]/.test(name)) throw Error('修复包路径无效。');
  if (name.split('/').some(segment => !segment || segment === '.' || segment === '..' || /[. ]$/.test(segment))) throw Error('修复包路径无效。');
  return name;
}
// entries: [{path, data:Buffer}] | [{path, file:string}]
export function createPackage(entries, output) {
  if (!Array.isArray(entries) || !entries.length) throw Error('修复包不能为空。');
  const chunks = [], central = [];
  let offset = 0;
  const stamp = dosStamp();
  const names = new Set();
  let total = 0;
  for (const entry of entries) {
    const name = safeName(entry.path);
    const key = name.toLowerCase();
    if (names.has(key)) throw Error('修复包含重复路径。');
    names.add(key);
    const data = entry.data ?? fs.readFileSync(entry.file);
    if (!Buffer.isBuffer(data) || data.length > 512 * 1024 * 1024) throw Error('修复包单文件大小无效。');
    total += data.length;
    if (total > 2 * 1024 * 1024 * 1024) throw Error('修复包总大小超出限制。');
    const deflated = deflateRawSync(data);
    const useDeflate = deflated.length < data.length;
    const method = useDeflate ? 8 : 0;
    const payload = useDeflate ? deflated : data;
    const nameBytes = Buffer.from(name, 'utf8');
    const crc = crc32(data);
    const local = Buffer.alloc(30);
    local.writeUInt32LE(0x04034b50, 0);
    local.writeUInt16LE(20, 4);
    local.writeUInt16LE(0x0800, 6);
    local.writeUInt16LE(method, 8);
    local.writeUInt16LE(stamp.time, 10);
    local.writeUInt16LE(stamp.day, 12);
    local.writeUInt32LE(crc, 14);
    local.writeUInt32LE(payload.length, 18);
    local.writeUInt32LE(data.length, 22);
    local.writeUInt16LE(nameBytes.length, 26);
    local.writeUInt16LE(0, 28);
    chunks.push(local, nameBytes, payload);
    const cd = Buffer.alloc(46);
    cd.writeUInt32LE(0x02014b50, 0);
    cd.writeUInt16LE(20, 4);
    cd.writeUInt16LE(20, 6);
    cd.writeUInt16LE(0x0800, 8);
    cd.writeUInt16LE(method, 10);
    cd.writeUInt16LE(stamp.time, 12);
    cd.writeUInt16LE(stamp.day, 14);
    cd.writeUInt32LE(crc, 16);
    cd.writeUInt32LE(payload.length, 20);
    cd.writeUInt32LE(data.length, 24);
    cd.writeUInt16LE(nameBytes.length, 28);
    cd.writeUInt32LE(offset, 42);
    central.push(cd, nameBytes);
    offset += 30 + nameBytes.length + payload.length;
  }
  const centralBytes = Buffer.concat(central);
  const end = Buffer.alloc(22);
  end.writeUInt32LE(0x06054b50, 0);
  end.writeUInt16LE(entries.length, 8);
  end.writeUInt16LE(entries.length, 10);
  end.writeUInt32LE(centralBytes.length, 12);
  end.writeUInt32LE(offset, 16);
  fs.mkdirSync(path.dirname(path.resolve(output)), {recursive: true});
  fs.writeFileSync(output, Buffer.concat([...chunks, centralBytes, end]));
  return {files: entries.length, bytes: total, output};
}
