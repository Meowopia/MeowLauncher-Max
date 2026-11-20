import {test} from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import crypto from 'node:crypto';
import {createPackage, crc32} from '../src/repair-package.mjs';
import {extractPackage} from '../src/package-archive.mjs';
import {repairLocal, repairAsset} from '../src/local-repair.mjs';
import {validateManifest, ReleaseService} from '../src/github-releases.mjs';
import {PRODUCT_VERSION} from '../src/product-version.mjs';

const sha256 = bytes => crypto.createHash('sha256').update(bytes).digest('hex');
const PRODUCT = 'MeowLauncher Max Electron';

function tempDir(t) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'mrad-repair-test-'));
  t.after(() => fs.rmSync(dir, {recursive: true, force: true}));
  return dir;
}

function writeFile(root, relative, bytes) {
  const target = path.join(root, relative);
  fs.mkdirSync(path.dirname(target), {recursive: true});
  fs.writeFileSync(target, bytes);
  return target;
}

function packageFor(t, base, files) {
  const zip = path.join(base, 'repair.zip');
  createPackage(files.map(file => ({path: file.path, file: path.join(base, file.path)})), zip);
  return zip;
}

function manifestFor(root, files) {
  const dir = path.join(root, 'meow-repair');
  fs.mkdirSync(dir, {recursive: true});
  fs.writeFileSync(path.join(dir, 'manifest.json'), JSON.stringify({
    schemaVersion: 2, product: PRODUCT, version: PRODUCT_VERSION,
    files: files.map(file => ({path: file.path, bytes: file.bytes.length, sha256: sha256(file.bytes)}))
  }, null, 2));
}

test('repair package writer round-trips through the launcher extractor', async t => {
  const root = tempDir(t);
  const files = [
    {path: 'resources/app/dist/main/index.js', bytes: Buffer.from('console.log("mrad")'.repeat(200))},
    {path: 'resources/app.asar.unpacked/dist/worker.js', bytes: Buffer.from('')},
    {path: 'resources/micro-app/pet/index.html', bytes: Buffer.from('<html>pet</html>')}
  ];
  for (const file of files) writeFile(root, 'package/' + file.path, file.bytes);
  const zip = path.join(root, 'repair.zip');
  createPackage(files.map(file => ({path: file.path, file: path.join(root, 'package/' + file.path)})), zip);
  const extracted = path.join(root, 'extracted');
  await extractPackage(zip, extracted);
  for (const file of files) assert.deepEqual(fs.readFileSync(path.join(extracted, file.path)), file.bytes);
  assert.equal(typeof crc32(Buffer.from('x')), 'number');
});

test('repair restores only missing or damaged files by downloading the verified package', async t => {
  const root = tempDir(t), install = path.join(root, 'install'), incoming = path.join(root, 'incoming'), tempRoot = path.join(root, 'temp');
  fs.mkdirSync(install, {recursive: true});
  fs.mkdirSync(incoming, {recursive: true});
  fs.mkdirSync(tempRoot, {recursive: true});
  const files = [
    {path: 'resources/app/dist/main/index.js', bytes: Buffer.from('index-v2')},
    {path: 'resources/app/dist/main/worker.js', bytes: Buffer.from('worker-v2')},
    {path: 'resources/app.asar.unpacked/dist/lib.js', bytes: Buffer.from('lib-v2')}
  ];
  writeFile(incoming, files[0].path, files[0].bytes);
  writeFile(incoming, files[1].path, files[1].bytes);
  writeFile(incoming, files[2].path, files[2].bytes);
  writeFile(install, files[0].path, files[0].bytes);
  writeFile(install, files[1].path, Buffer.from('worker-broken'));
  manifestFor(install, files);
  const zip = packageFor(t, incoming, files);
  const calls = {resolved: 0, downloaded: 0, extracted: 0};
  const result = await repairLocal(install, {
    resolvePackage: async version => {
      calls.resolved++;
      assert.equal(version, PRODUCT_VERSION);
      return {asset: 'repair.zip', size: fs.statSync(zip).size, sha256: sha256(fs.readFileSync(zip)), downloadUrl: 'https://example.invalid/repair.zip'};
    },
    download: async (_release, directory) => {
      calls.downloaded++;
      assert.ok(fs.existsSync(directory));
      return zip;
    },
    extract: async (archive, destination) => {
      calls.extracted++;
      assert.equal(archive, zip);
      await extractPackage(archive, destination);
    },
    tempRoot
  });
  assert.deepEqual(result, {checked: 3, repaired: 2, downloaded: true, schemaVersion: 2, version: PRODUCT_VERSION});
  assert.equal(calls.resolved, 1);
  for (const file of files) assert.deepEqual(fs.readFileSync(path.join(install, file.path)), file.bytes);
  assert.deepEqual(fs.readdirSync(path.join(install, 'meow-repair')), ['manifest.json']);
  assert.deepEqual(fs.readdirSync(tempRoot), []);
  const again = await repairLocal(install, {resolvePackage: async () => { throw Error('must not resolve when healthy'); }, download: async () => {}, extract: async () => {}, tempRoot});
  assert.equal(again.repaired, 0);
  assert.equal(again.downloaded, false);
});

test('repair rejects a package whose files do not match the manifest and cleans up', async t => {
  const root = tempDir(t), install = path.join(root, 'install'), incoming = path.join(root, 'incoming'), tempRoot = path.join(root, 'temp');
  fs.mkdirSync(install, {recursive: true});
  fs.mkdirSync(incoming, {recursive: true});
  fs.mkdirSync(tempRoot, {recursive: true});
  const file = {path: 'resources/app/dist/main/index.js', bytes: Buffer.from('index-v2')};
  writeFile(incoming, file.path, Buffer.from('tampered'));
  writeFile(install, file.path, Buffer.from('broken'));
  manifestFor(install, [file]);
  const zip = packageFor(t, incoming, [file]);
  await assert.rejects(() => repairLocal(install, {
    resolvePackage: async () => ({asset: 'repair.zip', size: fs.statSync(zip).size, sha256: sha256(fs.readFileSync(zip)), downloadUrl: 'https://example.invalid/repair.zip'}),
    download: async () => zip,
    extract: async (archive, destination) => extractPackage(archive, destination),
    tempRoot
  }), /修复包文件校验失败/);
  assert.deepEqual(fs.readdirSync(tempRoot), []);
});

test('repair rejects unsafe manifests and unsupported schema', async t => {
  const root = tempDir(t), install = path.join(root, 'install');
  fs.mkdirSync(path.join(install, 'meow-repair'), {recursive: true});
  const write = value => fs.writeFileSync(path.join(install, 'meow-repair/manifest.json'), JSON.stringify(value));
  write({schemaVersion: 2, product: PRODUCT, version: PRODUCT_VERSION, files: [{path: '../escape.js', bytes: 1, sha256: sha256('x')}]});
  await assert.rejects(() => repairLocal(install, {resolvePackage: async () => ({}), download: async () => '', extract: async () => {}}), /Invalid repair entry|Invalid repair/);
  write({schemaVersion: 3, product: PRODUCT, files: []});
  await assert.rejects(() => repairLocal(install, {}), /Invalid local repair package/);
  fs.rmSync(path.join(install, 'meow-repair'), {recursive: true, force: true});
  await assert.rejects(() => repairLocal(install, {}), /修复清单缺失/);
});

test('legacy installs with a full backup still repair without network access', async t => {
  const root = tempDir(t), install = path.join(root, 'install');
  fs.mkdirSync(install, {recursive: true});
  const file = {path: 'resources/app/dist/main/index.js', bytes: Buffer.from('legacy-v1')};
  writeFile(install, 'meow-repair/' + file.path, file.bytes);
  writeFile(install, file.path, Buffer.from('broken'));
  fs.writeFileSync(path.join(install, 'meow-repair/manifest.json'), JSON.stringify({product: PRODUCT, version: 1, files: [{path: file.path, sha256: sha256(file.bytes)}]}));
  const result = await repairLocal(install, {});
  assert.equal(result.schemaVersion, 1);
  assert.equal(result.repaired, 1);
  assert.deepEqual(fs.readFileSync(path.join(install, file.path)), file.bytes);
});

test('release manifest carries a verified same-tag repair asset', () => {
  const sha = sha256('repair');
  const release = {
    tag_name: '26.1-snapshot-2',
    assets: [
      {name: 'Mrad-Launcher-26.1-snapshot-2-Setup.exe', size: 10, browser_download_url: 'https://github.com/Meowopia/Max/releases/download/26.1-snapshot-2/Mrad-Launcher-26.1-snapshot-2-Setup.exe'},
      {name: 'Mrad-Launcher-26.1-snapshot-2-Repair.zip', size: 20, browser_download_url: 'https://github.com/Meowopia/Max/releases/download/26.1-snapshot-2/Mrad-Launcher-26.1-snapshot-2-Repair.zip'}
    ]
  };
  const value = {schemaVersion: 1, component: 'launcher', version: '26.1-snapshot-2', asset: 'Mrad-Launcher-26.1-snapshot-2-Setup.exe', sha256: sha256('setup'), repair: {asset: 'Mrad-Launcher-26.1-snapshot-2-Repair.zip', sha256: sha}};
  const manifest = validateManifest(value, 'launcher', release);
  assert.equal(manifest.repair.asset, 'Mrad-Launcher-26.1-snapshot-2-Repair.zip');
  assert.equal(manifest.repair.sha256, sha);
  assert.equal(manifest.repair.size, 20);
  assert.throws(() => validateManifest({...value, repair: {asset: 'missing.zip', sha256: sha}}, 'launcher', release), /修复包缺失/);
  assert.throws(() => validateManifest({...value, repair: {asset: '../bad.zip', sha256: sha}}, 'launcher', release), /修复包清单无效/);
});

test('release service resolves the repair package for the installed version only', async () => {
  const repair = {asset: 'repair.zip', sha256: sha256('r')};
  const release = tag => ({
    tag_name: tag, draft: false, prerelease: true,
    assets: [
      {name: 'launcher.json', size: 100, browser_download_url: 'https://github.com/Meowopia/Max/releases/download/' + tag + '/launcher.json'},
      {name: 'Mrad-Launcher-' + tag + '-Setup.exe', size: 10, browser_download_url: 'https://github.com/Meowopia/Max/releases/download/' + tag + '/Mrad-Launcher-' + tag + '-Setup.exe'},
      {name: 'repair.zip', size: 20, browser_download_url: 'https://github.com/Meowopia/Max/releases/download/' + tag + '/repair.zip'}
    ]
  });
  const payloads = new Map();
  payloads.set('https://api.github.com/repos/Meowopia/Max/releases?per_page=100&page=1', Buffer.from(JSON.stringify([release('26.1-snapshot-3'), release('26.1-snapshot-2')])));
  for (const tag of ['26.1-snapshot-2', '26.1-snapshot-3']) {
    payloads.set('https://github.com/Meowopia/Max/releases/download/' + tag + '/launcher.json', Buffer.from(JSON.stringify({
      schemaVersion: 1, component: 'launcher', version: tag, asset: 'Mrad-Launcher-' + tag + '-Setup.exe', sha256: sha256(tag), repair
    })));
  }
  const service = new ReleaseService({channel: 'development', read: async url => {
    if (!payloads.has(url)) throw Error('unexpected url ' + url);
    return payloads.get(url);
  }});
  const resolved = await service.repairPackage('26.1-snapshot-2');
  assert.equal(resolved.asset, 'repair.zip');
  assert.equal(resolved.size, 20);
  assert.equal(resolved.downloadUrl, 'https://github.com/Meowopia/Max/releases/download/26.1-snapshot-2/repair.zip');
  await assert.rejects(() => service.repairPackage('26.1-snapshot-1'), /未找到当前版本的在线修复包/);
});

test('repair asset metadata matches the built package', async t => {
  const root = tempDir(t);
  const zip = path.join(root, 'repair.zip');
  fs.writeFileSync(zip, 'zip-bytes');
  const asset = repairAsset(PRODUCT_VERSION, zip);
  assert.equal(asset.component, 'launcher');
  assert.equal(asset.version, PRODUCT_VERSION);
  assert.equal(asset.asset, 'repair.zip');
  assert.equal(asset.size, 9);
  assert.equal(asset.sha256, sha256(fs.readFileSync(zip)));
  assert.throws(() => repairAsset('bad version', zip));
});


