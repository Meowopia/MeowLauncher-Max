import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import {fileURLToPath} from 'node:url';
import {PRODUCT_ASSET_PREFIX,PRODUCT_VERSION} from './product-version.mjs';
import {createPackage} from '../src/repair-package.mjs';

// Builds the same-version online repair package from an already-built launcher
// delivery. Usage: node tools/build-repair-package.mjs <deliveryDir> <outputZip>
const project = fileURLToPath(new URL('..', import.meta.url));
const delivery = path.resolve(process.argv[2] ?? path.join(project, 'vendor/next-delivery/' + PRODUCT_VERSION));
const output = path.resolve(process.argv[3] ?? path.join(project, 'releases', PRODUCT_ASSET_PREFIX + '-' + PRODUCT_VERSION + '-Repair.zip'));
const sha256 = file => crypto.createHash('sha256').update(fs.readFileSync(file)).digest('hex');

const manifestPath = path.join(delivery, 'meow-repair/manifest.json');
const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
if (manifest?.schemaVersion !== 2 || manifest.product !== 'MeowLauncher Max Electron' || manifest.version !== PRODUCT_VERSION || !Array.isArray(manifest.files) || !manifest.files.length) {
  throw new Error('修复清单无效：需要与当前安装版本一致的 schemaVersion 2 清单。');
}
const entries = [];
let total = 0;
for (const file of manifest.files) {
  if (typeof file?.path !== 'string' || !/^(resources\/app\/|resources\/app\.asar\.unpacked\/dist\/|resources\/micro-app\/)/.test(file.path)) throw new Error('修复清单路径无效：' + String(file?.path));
  const source = path.join(delivery, file.path);
  const bytes = fs.statSync(source).size;
  if (bytes !== file.bytes || sha256(source) !== file.sha256) throw new Error('交付目录与修复清单不一致：' + file.path);
  entries.push({path: file.path, file: source});
  total += bytes;
}
const result = createPackage(entries, output);
const asset = {
  schemaVersion: 1,
  component: 'launcher',
  version: PRODUCT_VERSION,
  asset: path.basename(output),
  size: fs.statSync(output).size,
  sha256: sha256(output)
};
const metadata = path.join(path.dirname(output), 'repair-' + PRODUCT_VERSION + '.json');
fs.writeFileSync(metadata, JSON.stringify(asset, null, 2));
console.log(JSON.stringify({...result, sourceBytes: total, asset: path.basename(output), metadata}, null, 2));
