import fs from 'node:fs/promises';
import fsSync from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import crypto from 'node:crypto';

// Launcher self-repair. A new install only ships a small hash manifest
// (meow-repair/manifest.json); missing or damaged files are restored from the
// same-version online repair package after hash verification. A downloaded or
// extracted package is a transient replacement source, never a retained backup.
// Legacy installs that still carry the old full-backup directory keep working.

const hash = bytes => crypto.createHash('sha256').update(bytes).digest('hex');
const PRODUCT = 'MeowLauncher Max Electron';
const ALLOWED = /^(resources\/app\/|resources\/app\.asar\.unpacked\/dist\/|resources\/micro-app\/)/;
const SHA256 = /^[a-f0-9]{64}$/;

function entry(name, bytes, sha256) {
  if (typeof name !== 'string' || !ALLOWED.test(name) || name.includes('\\') || name.includes('..')) throw new Error('Invalid repair entry');
  if (!Number.isSafeInteger(bytes) || bytes < 0 || !SHA256.test(sha256)) throw new Error('Invalid repair entry');
  return {name, bytes, sha256};
}

async function contained(root, relative) {
  if (typeof relative !== 'string' || relative.includes('\\') || relative.split('/').some(part => !part || part === '.' || part === '..') || path.isAbsolute(relative)) throw new Error('Invalid repair path');
  const absolute = path.resolve(root, relative);
  let parent = absolute;
  for (;;) {
    try {
      const real = await fs.realpath(parent);
      const base = await fs.realpath(root);
      if (real !== base && !real.startsWith(base + path.sep)) throw new Error('Repair link escapes application');
      break;
    } catch (error) {
      if (error.code !== 'ENOENT') throw error;
      if (parent === path.dirname(parent)) throw error;
      parent = path.dirname(parent);
    }
  }
  return absolute;
}

async function currentHash(file) {
  try {
    const bytes = await fs.readFile(file);
    return {bytes: bytes.length, sha256: hash(bytes)};
  } catch (error) {
    if (error.code === 'ENOENT') return null;
    throw error;
  }
}

async function readManifest(applicationRoot) {
  const manifestPath = path.join(applicationRoot, 'meow-repair', 'manifest.json');
  let manifest;
  try {
    manifest = JSON.parse(await fs.readFile(manifestPath, 'utf8'));
  } catch (error) {
    throw new Error(error.code === 'ENOENT' ? '启动器修复清单缺失。' : '启动器修复清单损坏。');
  }
  if (manifest?.product !== PRODUCT) throw new Error('Invalid local repair package');
  if (manifest.schemaVersion === 2 || manifest.version === 2) {
    if (!Array.isArray(manifest.files) || !manifest.files.length) throw new Error('Invalid repair manifest');
    const files = manifest.files.map(file => {
      const valid = entry(file.path, file.bytes ?? file.size, file.sha256);
      return {path: valid.name, bytes: valid.bytes, sha256: valid.sha256};
    });
    return {schemaVersion: 2, version: typeof manifest.version === 'string' ? manifest.version : undefined, files};
  }
  if (manifest.version === 1 && Array.isArray(manifest.files)) return {schemaVersion: 1, files: manifest.files};
  throw new Error('Invalid local repair package');
}

async function legacyBackupRepair(applicationRoot, manifest) {
  const backup = path.join(applicationRoot, 'meow-repair');
  const pending = [];
  for (const file of manifest.files) {
    const valid = entry(file.path, 0, file.sha256);
    const source = await contained(backup, valid.name);
    const target = await contained(applicationRoot, valid.name);
    const bytes = await fs.readFile(source);
    if (hash(bytes) !== valid.sha256) throw new Error('Local repair backup is damaged');
    const current = await currentHash(target);
    if (!current || current.sha256 !== valid.sha256) pending.push({bytes, target, sha256: valid.sha256});
  }
  for (const item of pending) {
    if (hash(item.bytes) !== item.sha256) throw new Error('Repair backup changed');
    await fs.mkdir(path.dirname(item.target), {recursive: true});
    await fs.writeFile(item.target + '.meow-repair-tmp', item.bytes);
    await fs.rename(item.target + '.meow-repair-tmp', item.target);
  }
  return {checked: manifest.files.length, repaired: pending.length, schemaVersion: 1};
}

export async function repairLocal(applicationRoot, {resolvePackage, download, extract, tempRoot = os.tmpdir()} = {}) {
  const manifest = await readManifest(applicationRoot);
  if (manifest.schemaVersion === 1) return legacyBackupRepair(applicationRoot, manifest);

  const damaged = [];
  let checked = 0;
  for (const file of manifest.files) {
    checked++;
    const target = await contained(applicationRoot, file.path);
    const current = await currentHash(target);
    if (!current || current.sha256 !== file.sha256 || current.bytes !== file.bytes) damaged.push({...file, target});
  }
  if (!damaged.length) return {checked, repaired: 0, downloaded: false, schemaVersion: 2, version: manifest.version};
  if (typeof resolvePackage !== 'function' || typeof download !== 'function' || typeof extract !== 'function') throw new Error('启动器修复包来源不可用。');

  const release = await resolvePackage(manifest.version);
  if (!release || !/^[\w.-]*\.zip$/.test(release.asset ?? '') || !SHA256.test(release.sha256 ?? '') || !Number.isSafeInteger(release.size) || release.size < 1 || typeof release.downloadUrl !== 'string' || !release.downloadUrl.startsWith('https://')) throw new Error('当前版本在线修复包清单无效。');

  const temp = path.join(tempRoot, 'mrad-repair-' + crypto.randomUUID());
  const extracted = path.join(temp, 'package');
  await fs.mkdir(temp, {recursive: false});
  try {
    const archive = await download(release, temp);
    if (typeof archive !== 'string') throw new Error('修复包下载失败。');
    const archiveInfo = await currentHash(archive);
    if (!archiveInfo || archiveInfo.bytes !== release.size || archiveInfo.sha256 !== release.sha256) throw new Error('修复包校验失败。');
    await extract(archive, extracted);
    const replacements = [];
    for (const file of damaged) {
      const source = path.join(extracted, file.path);
      const info = await currentHash(source);
      if (!info || info.bytes !== file.bytes || info.sha256 !== file.sha256) throw new Error('修复包文件校验失败：' + file.path);
      replacements.push({target: file.target, source});
    }
    let repaired = 0;
    for (const item of replacements) {
      await fs.mkdir(path.dirname(item.target), {recursive: true});
      await fs.copyFile(item.source, item.target + '.meow-repair-tmp');
      await fs.rename(item.target + '.meow-repair-tmp', item.target);
      repaired++;
    }
    return {checked, repaired, downloaded: true, schemaVersion: 2, version: manifest.version};
  } finally {
    // Temporary download/extraction is never retained as an old-resource backup.
    await fs.rm(temp, {recursive: true, force: true}).catch(() => {});
  }
}

export function repairAsset(version, file) {
  if (typeof version !== 'string' || !/^\d{2}\.[1-9]\d*(?:\.[1-9]\d*)?(?:-(?:snapshot|pre|rc)-[1-9]\d*)?$/.test(version)) throw new Error('Invalid repair version');
  const name = path.basename(file);
  if (!/^[\w.-]*\.zip$/.test(name)) throw new Error('Invalid repair asset');
  const bytes = fsSync.statSync(file).size;
  const sha256 = hash(fsSync.readFileSync(file));
  return {schemaVersion: 1, component: 'launcher', version, asset: name, size: bytes, sha256};
}
