import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { inside } from './import-official.mjs';

const hash = bytes => crypto.createHash('sha256').update(bytes).digest('hex');
export function rebaseSdk(sdkPath, entryPath) {
  let relative = path.relative(path.dirname(sdkPath), entryPath).split(path.sep).join('/');
  if (!relative.startsWith('.')) relative = './' + relative;
  return `// MeowLauncher Max Electron: resolve the SDK inside this application.\nexport * from ${JSON.stringify(relative)};\n`;
}

export function prepareOverlay(source, destination) {
  source = fs.realpathSync(source);
  destination = path.resolve(destination);
  const manifest = JSON.parse(fs.readFileSync(path.join(source, 'import-manifest.json'), 'utf8'));
  if (manifest.sourceAsarSha256 !== 'eb70bf32df5c8e53d7b3b07b279548ad5976a62e1ff0946796ec034dddc26a99') throw new Error('Unreviewed official build; re-inspect before adapting');
  if (destination.toLowerCase().startsWith(source.toLowerCase() + path.sep)) throw new Error('Overlay cannot be inside the reference tree');
  fs.mkdirSync(path.dirname(destination), { recursive: true });
  fs.mkdirSync(destination);
  const changes = [];
  for (const file of manifest.files) {
    const input = inside(source, file.path);
    const bytes = fs.readFileSync(input);
    if (hash(bytes) !== file.sha256) throw new Error(`Reference changed: ${file.path}`);
    // Keep the working files independent of the immutable import.
    const output = inside(destination, file.path);
    fs.mkdirSync(path.dirname(output), { recursive: true });
    fs.copyFileSync(input, output, fs.constants.COPYFILE_EXCL);
  }
  function replace(relative, text) {
    const target = inside(destination, relative);
    const before = fs.readFileSync(target);
    fs.unlinkSync(target);
    fs.writeFileSync(target, text, { flag: 'wx' });
    changes.push({ path: relative, before: hash(before), after: hash(text) });
  }
  const pkg = JSON.parse(fs.readFileSync(path.join(destination, 'app/package.json'), 'utf8'));
  pkg.name = 'meowlauncher-max-electron';
  pkg.productName = 'MeowLauncher Max Electron';
  pkg.companyName = 'Meowopia';
  pkg.bundleID = 'com.meowopia.launcher.max.electron';
  pkg.protocol = 'meowlauncher-max';
  replace('app/package.json', JSON.stringify(pkg, null, 2) + '\n');
  for (const plugin of manifest.plugins) {
    for (const sdk of plugin.sdkFiles) {
      replace(sdk, rebaseSdk(inside(destination, sdk), inside(destination, 'app/dist/main/index.js')));
    }
  }
  const result = { product: 'MeowLauncher Max Electron', officialVersion: '1.0.0.36',
    sourceAsarSha256: manifest.sourceAsarSha256, changes,
    plugins: manifest.plugins, nativeLayoutRequiresAdaptation: true,
    runnable: false, loginAdapted: false, updatesAdapted: false, gameLaunchVerified: false,
    pending: ['Replace official bootstrap service dependencies', 'Connect Meow identity and game ticket transport', 'Replace game:start native launch carrier', 'Adapt micro-app service dependencies', 'Acquire missing pet plugin if required', 'Build and verify GUI and game launch'] };
  fs.writeFileSync(path.join(destination, 'adaptation.json'), JSON.stringify(result, null, 2) + '\n', { flag: 'wx' });
  return result;
}
if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  if (!process.argv[2] || !process.argv[3]) throw new Error('Usage: node tools/prepare-overlay.mjs <reference-import> <new-working-directory>');
  console.log(JSON.stringify(prepareOverlay(process.argv[2], process.argv[3]), null, 2));
}
