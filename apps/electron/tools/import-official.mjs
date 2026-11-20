import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';

const sha256 = bytes => crypto.createHash('sha256').update(bytes).digest('hex');

export function inside(root, relative) {
  if (typeof relative !== 'string' || !relative || relative.includes('\\') || relative.includes(':') || relative.startsWith('/') || relative.split('/').some(p => p === '..' || p === '.' || !p)) throw new Error(`Invalid relative path: ${relative}`);
  const result = path.resolve(root, relative);
  if (!result.startsWith(path.resolve(root) + path.sep)) throw new Error('Path escapes root');
  return result;
}

export function readArchive(bytes) {
  if (bytes.length < 16 || bytes.readUInt32LE(0) !== 4) throw new Error('Invalid ASAR prefix');
  const base = 8 + bytes.readUInt32LE(4);
  const length = bytes.readUInt32LE(12);
  if (16 + length > base || base > bytes.length) throw new Error('Invalid ASAR header bounds');
  const header = JSON.parse(bytes.subarray(16, 16 + length).toString('utf8'));
  const entries = [];
  function visit(tree, prefix = '') {
    for (const [name, entry] of Object.entries(tree.files ?? {})) {
      const relative = prefix + name;
      inside(path.resolve('validation-root'), relative);
      if (entry.link) throw new Error(`Unsupported ASAR link: ${relative}`);
      if (entry.files) visit(entry, relative + '/');
      else {
        if (!Number.isSafeInteger(entry.size) || entry.size < 0) throw new Error('Invalid entry size');
        if (!entry.unpacked) {
          const offset = Number(entry.offset);
          if (!Number.isSafeInteger(offset) || offset < 0 || base + offset + entry.size > bytes.length) throw new Error('Invalid entry bounds');
        }
        entries.push({ relative, ...entry });
      }
    }
  }
  visit(header);
  return { base, entries };
}

export function importOfficial(source, destination) {
  source = fs.realpathSync(source);
  destination = path.resolve(destination);
  if (destination.toLowerCase().startsWith(source.toLowerCase() + path.sep) || destination.toLowerCase() === source.toLowerCase()) throw new Error('Destination must be outside official installation');
  // Never overwrite an earlier import or a working installation.
  fs.mkdirSync(path.dirname(destination), { recursive: true });
  fs.mkdirSync(destination);
  const asarPath = path.join(source, 'resources', 'app.asar');
  const archive = fs.readFileSync(asarPath);
  const { base, entries } = readArchive(archive);
  const files = [];
  const missingFiles = [];
  function write(relative, bytes) {
    const target = inside(destination, relative);
    fs.mkdirSync(path.dirname(target), { recursive: true });
    fs.writeFileSync(target, bytes, { flag: 'wx' });
    files.push({ path: relative, bytes: bytes.length, sha256: sha256(bytes) });
  }
  function readLocal(root, relative) {
    const candidate = inside(root, relative);
    const real = fs.realpathSync(candidate);
    if (!real.toLowerCase().startsWith(fs.realpathSync(root).toLowerCase() + path.sep)) throw new Error('Source link escapes root');
    return fs.readFileSync(real);
  }
  for (const entry of entries) {
    if (entry.unpacked && !fs.existsSync(inside(asarPath + '.unpacked', entry.relative))) {
      missingFiles.push({ path: entry.relative, expectedBytes: entry.size, reason: 'missing-unpacked-file' });
      continue;
    }
    const bytes = entry.unpacked ? readLocal(asarPath + '.unpacked', entry.relative) : archive.subarray(base + Number(entry.offset), base + Number(entry.offset) + entry.size);
    if (bytes.length !== entry.size) throw new Error(`Size mismatch: ${entry.relative}`);
    if (entry.integrity && (entry.integrity.algorithm !== 'SHA256' || sha256(bytes) !== entry.integrity.hash)) throw new Error(`Integrity mismatch: ${entry.relative}`);
    write('app/' + entry.relative, bytes);
  }
  const microRoot = path.join(source, 'resources', 'micro-app');
  function copyTree(root, prefix = '') {
    for (const entry of fs.readdirSync(path.join(root, prefix), { withFileTypes: true })) {
      const relative = prefix + entry.name;
      if (entry.isSymbolicLink()) throw new Error('Plugin symlinks are not imported');
      if (entry.isDirectory()) copyTree(root, relative + '/');
      else if (entry.isFile()) write('micro-app/' + relative, readLocal(root, relative));
    }
  }
  copyTree(microRoot);
  const config = JSON.parse(fs.readFileSync(path.join(microRoot, 'micro-app.json'), 'utf8'));
  const plugins = config.apps.map(plugin => {
    const target = plugin.target?.replace(/\/$/, '');
    const installed = target ? files.filter(f => f.path.startsWith('micro-app/' + target + '/')) : [];
    const sdk = installed.filter(f => f.path.endsWith('/@tencent/launcher-sdk/index.js'));
    return { type: plugin.type, builtIn: Boolean(plugin.isBuiltIn), declaredEnabled: !plugin.disabled,
      installedFiles: installed.length, status: plugin.isBuiltIn ? 'bundled-renderer' : installed.length ? 'imported-needs-host-adapter' : 'not-installed',
      sdkFiles: sdk.map(f => f.path), main: plugin.resource?.main, renderer: plugin.resource?.renderer,
      version: plugin.resource?.resConfig?.version, executableInMeow: false };
  });
  const report = { product: 'MeowLauncher Max Electron', source, sourceAsarSha256: sha256(archive),
    importedAt: new Date().toISOString(), sourceKind: 'official-extracted-distribution',
    originalFilesModified: false, officialCodeExecuted: false, gameLaunchVerified: false,
    complete: missingFiles.length === 0, missingFiles, plugins, files };
  fs.writeFileSync(path.join(destination, 'import-manifest.json'), JSON.stringify(report, null, 2) + '\n', { flag: 'wx' });
  return report;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const source = process.argv[2];
  if (!source) throw new Error('Usage: node tools/import-official.mjs <official-directory> [new-output-directory]');
  const destination = process.argv[3] ?? fileURLToPath(new URL('../vendor/official-1.0.0.36', import.meta.url));
  const report = importOfficial(source, destination);
  console.log(JSON.stringify({ destination, sourceAsarSha256: report.sourceAsarSha256, files: report.files.length, missingFiles: report.missingFiles.length, plugins: report.plugins }, null, 2));
}
