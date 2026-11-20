import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { inside } from './import-official.mjs';

const project = fileURLToPath(new URL('..', import.meta.url));
const source = path.join(project, 'vendor/official-1.0.0.36-intake');
const destination = path.join(project, 'vendor/official-direct-1.0.0.36');
const manifest = JSON.parse(fs.readFileSync(path.join(source, 'import-manifest.json'), 'utf8'));
fs.mkdirSync(destination);
for (const file of manifest.files) {
  const bytes = fs.readFileSync(inside(source, file.path));
  if (crypto.createHash('sha256').update(bytes).digest('hex') !== file.sha256) throw new Error(`Reference changed: ${file.path}`);
  const target = inside(destination, file.path);
  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.writeFileSync(target, bytes, { flag: 'wx' });
}
const pkg = JSON.parse(fs.readFileSync(path.join(destination, 'app/package.json'), 'utf8'));
if (pkg.main !== 'dist/main/index.js') throw new Error('Official entry was replaced');
const report = {
  status: 'unmodified-official-baseline-not-runnable-delivery',
  sourceAsarSha256: manifest.sourceAsarSha256,
  verifiedFiles: manifest.files.length,
  main: pkg.main,
  preserve: ['AppBootstrap', 'ModuleRegistry', 'WindowManager', 'MicroAppManager', 'official preload IPC', 'Dg login component layout and original CSS'],
  replaceAtServiceBoundaries: ['LauncherLogin account transport', 'game:start native admission', 'Config service endpoints', 'updater resource providers'],
  unresolved: ['Native runtime layout script/game vs app.asar.unpacked/game', 'QQ native password control replacement while retaining layout', 'Plugin SDK relocation', 'Missing pet payload', 'Real account/game acceptance'],
  originalMainReplaced: false, originalLoginReplaced: false,
  executed: false,
  missingOriginalArchivePaths: manifest.missingFiles
};
fs.writeFileSync(path.join(destination, 'baseline.json'), JSON.stringify(report, null, 2));
console.log(JSON.stringify({ destination, verifiedFiles: report.verifiedFiles, main: report.main, executed: false }));
