import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { EventEmitter } from 'node:events';
import { Profiles, EDITIONS } from '../apps/desktop/main/profiles.mjs';

const fixture = t => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'max-profiles-'));
  t.after(() => fs.rmSync(root, {recursive: true, force: true}));
  const dir = path.join(root, 'client with spaces'); fs.mkdirSync(dir); fs.writeFileSync(path.join(dir, 'Loader.exe'), 'test fixture, not a real executable');
  const profile = {directory: dir, executable: 'Loader.exe', args: ['--server', '127.0.0.1', 'value with spaces'], entryType: 'loader', confirmed: true};
  return {root, dir, profile};
};
test('six independent profiles persist and keep selected edition', t => {
  const {root, profile} = fixture(t); const p = new Profiles(root);
  assert.equal(p.snapshot().editions.length, 6);
  assert.equal(p.snapshot().editions.filter(e => e.inspection.ready).length, 0);
  for (const [i, {id}] of EDITIONS.entries()) p.save(id, {...profile, args: [`version-${i}`]});
  p.select('115cn'); const reload = new Profiles(root);
  assert.equal(reload.data.selected, '115cn');
  EDITIONS.forEach(({id}, i) => assert.deepEqual(reload.get(id).args, [`version-${i}`]));
  assert.throws(() => reload.select('115tw'), /未知/);
});
test('invalid entrypoints and unconfirmed profiles cannot launch', async t => {
  const {root, profile} = fixture(t); const p = new Profiles(root, {spawnProcess: () => {throw new Error('must never spawn');}});
  for (const executable of ['../escape.exe', 'C:\\outside.exe', 'script.cmd', 'Loader.exe:stream', 'missing.exe', '.']) {
    p.save('115us', {...profile, executable}); assert.equal(p.inspect('115us').ready, false, executable);
    await assert.rejects(p.launch('115us'));
  }
  p.save('115us', {...profile, confirmed: false}); await assert.rejects(p.launch('115us'), /确认/);
  assert.throws(() => p.save('115us', {...profile, args: '--wrong'}), /数组/);
  assert.throws(() => p.save('115us', {...profile, args: ['\0']}), /数组/);
});
test('spawn passes exact argument array without a shell and tracks each entry', async t => {
  const {root, profile} = fixture(t); const calls = [];
  const p = new Profiles(root, {spawnProcess: (...args) => {const child = new EventEmitter(); child.pid = 111 + calls.length; child.unref = () => {}; calls.push({args, child}); queueMicrotask(() => child.emit('spawn')); return child;}});
  p.save('115cn', profile); p.save('86s4a21', {...profile, args: ['different']});
  await p.launch('115cn'); await p.launch('86s4a21');
  assert.deepEqual(calls[0].args[1], profile.args); assert.equal(calls[0].args[2].shell, false); assert.equal(calls[0].args[2].cwd, profile.directory);
  assert.deepEqual(calls[1].args[1], ['different']);
  await assert.rejects(p.launch('115cn'), /已在运行/);
  assert.throws(() => p.save('115cn', profile), /正在运行/);
  calls[0].child.emit('exit', 0); assert.equal(p.snapshot().editions.find(e => e.id === '115cn').running, false);
  assert.equal(p.snapshot().editions.find(e => e.id === '86s4a21').running, true);
});
test('spawn errors reject instead of reporting started', async t => {
  const {root, profile} = fixture(t);
  const p = new Profiles(root, {spawnProcess: () => {const c = new EventEmitter(); queueMicrotask(() => c.emit('error', new Error('invalid PE'))); return c;}});
  p.save('115cn', profile); await assert.rejects(p.launch('115cn'), /invalid PE/);
  assert.equal(p.running.size, 0);
});
test('corrupt configuration is preserved and preferences persist', t => {
  const {root} = fixture(t); fs.writeFileSync(path.join(root, 'profiles.json'), '{broken');
  const p = new Profiles(root); assert.equal(fs.readdirSync(root).filter(n => n.endsWith('.bak')).length, 1);
  p.preferences(false); assert.equal(new Profiles(root).data.closeToTray, false);
});
test('real process starts and exits through the version lifecycle', {skip: process.platform !== 'win32'}, async t => {
  const {root} = fixture(t); const p = new Profiles(root);
  p.save('86s4a21', {directory: path.dirname(process.execPath), executable: path.basename(process.execPath), args: ['-e', 'setTimeout(() => process.exit(0), 250)'], entryType: 'client', confirmed: true});
  const launched = await p.launch('86s4a21');
  const child = p.running.get('86s4a21');
  t.after(() => {if (child.exitCode === null) child.kill();});
  assert.ok(launched.pid > 0); assert.equal(p.snapshot().editions.find(e => e.id === '86s4a21').running, true);
  await new Promise((resolve, reject) => {child.once('exit', code => code === 0 ? resolve() : reject(new Error(`exit ${code}`))); child.once('error', reject);});
  assert.equal(p.running.size, 0);
});
