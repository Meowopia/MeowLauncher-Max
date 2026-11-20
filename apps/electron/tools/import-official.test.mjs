import { test } from 'node:test';
import assert from 'node:assert/strict';
import { inside, readArchive } from './import-official.mjs';
import path from 'node:path';
import { rebaseSdk } from './prepare-overlay.mjs';

test('rejects paths escaping an import root on Windows and POSIX', () => {
  for (const value of ['../x', '/x', 'C:/x', 'a/../../x', 'a\\x', './x', 'a//x']) assert.throws(() => inside('root', value));
  assert.ok(inside('root', 'dist/main/index.js').endsWith('index.js'));
});
test('plugin SDK resolves the moved application instead of the official installation', () => {
  const root = path.resolve('relocated-launcher');
  const sdk = path.join(root, 'micro-app/thin-client/24/node_modules/@tencent/launcher-sdk/index.js');
  const entry = path.join(root, 'app/dist/main/index.js');
  const code = rebaseSdk(sdk, entry);
  const relative = JSON.parse(code.match(/export \* from (.+);/)[1]);
  assert.equal(path.resolve(path.dirname(sdk), relative), entry);
  assert.equal(code.includes('file:///E:'), false);
});
test('rejects truncated archives and out-of-bounds entries', () => {
  assert.throws(() => readArchive(Buffer.alloc(8)));
  const json = Buffer.from(JSON.stringify({ files: { 'index.js': { size: 4, offset: '100' } } }));
  const bytes = Buffer.alloc(16 + json.length);
  bytes.writeUInt32LE(4, 0); bytes.writeUInt32LE(8 + json.length, 4); bytes.writeUInt32LE(json.length, 12); json.copy(bytes, 16);
  assert.throws(() => readArchive(bytes), /bounds/);
});
