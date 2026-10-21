import fs from 'node:fs';
import path from 'node:path';
import { spawn } from 'node:child_process';

export const EDITIONS = [
  ['86s4a12', '86S4A12', '86 级 · S4 A12'],
  ['86s4a21', '86S4A21', '86 级 · S4 A21'],
  ['95s5a9', '95S5A9', '95 级 · S5 A9'],
  ['115us', '115US', '115 级 · US'],
  ['115cn', '115CN', '115 级 · CN'],
  ['115kr', '115KR', '115 级 · KR'],
].map(([id, name, subtitle]) => ({ id, name, subtitle }));

const defaults = () => ({ schema: 1, selected: '86s4a21', closeToTray: true, profiles: Object.fromEntries(EDITIONS.map(({id}) => [id, { directory: '', executable: 'DNF.exe', args: [], entryType: 'loader', confirmed: false }])) });
const within = (root, file) => {
  const rel = path.relative(root, file);
  return rel !== '' && rel !== '..' && !rel.startsWith(`..${path.sep}`) && !path.isAbsolute(rel);
};
export function resolveExecutable(profile) {
  if (!profile.directory || !path.isAbsolute(profile.directory)) throw new Error('请选择客户端目录。');
  if (!profile.executable || path.isAbsolute(profile.executable) || /[:\x00-\x1f]/.test(profile.executable)) throw new Error('启动文件必须是客户端目录内的相对路径。');
  const root = path.resolve(profile.directory);
  const exe = path.resolve(root, profile.executable);
  if (!within(root, exe)) throw new Error('启动文件不能位于客户端目录之外。');
  if (path.extname(exe).toLowerCase() !== '.exe') throw new Error('请选择 EXE 启动文件。');
  if (!fs.statSync(exe).isFile()) throw new Error('启动文件不是普通文件。');
  if (!within(fs.realpathSync(root), fs.realpathSync(exe))) throw new Error('启动文件链接不能指向客户端目录之外。');
  return exe;
}

export class Profiles {
  constructor(dataDir, { spawnProcess = spawn, onChange = () => {} } = {}) {
    this.dataDir = dataDir;
    this.file = path.join(dataDir, 'profiles.json');
    this.data = defaults();
    this.running = new Map();
    this.spawnProcess = spawnProcess;
    this.onChange = onChange;
    try {
      const saved = JSON.parse(fs.readFileSync(this.file, 'utf8'));
      if (saved.schema !== 1) throw new Error('配置版本不支持');
      for (const {id} of EDITIONS) if (saved.profiles?.[id]) this.data.profiles[id] = this.clean(saved.profiles[id]);
      if (EDITIONS.some(e => e.id === saved.selected)) this.data.selected = saved.selected;
      this.data.closeToTray = saved.closeToTray !== false;
    } catch (error) {
      if (fs.existsSync(this.file)) fs.copyFileSync(this.file, `${this.file}.invalid-${Date.now()}.bak`);
    }
  }
  clean(p) {
    if (!p || typeof p.directory !== 'string' || typeof p.executable !== 'string') throw new Error('客户端配置无效。');
    if (!Array.isArray(p.args) || p.args.length > 128 || p.args.some(a => typeof a !== 'string' || a.length > 8192 || a.includes('\0'))) throw new Error('启动参数必须是 JSON 字符串数组，最多 128 项。');
    if (!['loader', 'client'].includes(p.entryType)) throw new Error('请选择启动方式。');
    return { directory: p.directory.trim(), executable: p.executable.trim(), args: [...p.args], entryType: p.entryType, confirmed: p.confirmed === true };
  }
  get(id) {
    if (!EDITIONS.some(e => e.id === id)) throw new Error('未知版本。');
    return this.data.profiles[id];
  }
  persist(next) {
    fs.mkdirSync(this.dataDir, { recursive: true });
    fs.writeFileSync(`${this.file}.tmp`, `${JSON.stringify(next, null, 2)}\n`);
    fs.renameSync(`${this.file}.tmp`, this.file);
    this.data = next;
    this.onChange();
  }
  select(id) { this.get(id); this.persist({...this.data, selected: id}); }
  preferences(closeToTray) { this.persist({...this.data, closeToTray: closeToTray === true}); }
  save(id, input) {
    this.get(id);
    if (this.running.has(id)) throw new Error('该版本正在运行，退出后才能修改配置。');
    const profile = this.clean(input);
    if (profile.directory && !path.isAbsolute(profile.directory)) throw new Error('客户端目录必须是绝对路径。');
    this.persist({...this.data, profiles: {...this.data.profiles, [id]: profile}});
    return this.inspect(id);
  }
  inspect(id) {
    const p = this.get(id);
    const checks = [];
    let exe = '';
    try { exe = resolveExecutable(p); checks.push({ok: true, label: '启动文件', detail: p.executable}); }
    catch (error) { checks.push({ok: false, label: '启动文件', detail: error.code === 'ENOENT' ? '找不到启动文件，请检查目录与文件名。' : error.message}); }
    const pvf = p.directory && fs.existsSync(path.join(p.directory, 'Script.pvf'));
    checks.push({ok: Boolean(pvf), optional: true, label: '游戏资源', detail: pvf ? '已发现 Script.pvf' : '未发现 Script.pvf；外部登录器可能使用独立资源目录。'});
    checks.push({ok: p.confirmed, label: '启动配置', detail: p.confirmed ? '已确认使用本版本的入口和参数' : '请配置本版本的启动入口及参数，并确认后启用。'});
    return {ready: Boolean(exe && p.confirmed), checks};
  }
  snapshot() {
    return {selected: this.data.selected, closeToTray: this.data.closeToTray, editions: EDITIONS.map(e => ({...e, profile: structuredClone(this.get(e.id)), inspection: this.inspect(e.id), running: this.running.has(e.id), pid: this.running.get(e.id)?.pid || null})), acceptance: 'unverified'};
  }
  async launch(id) {
    const p = this.get(id);
    if (this.running.has(id)) throw new Error('该版本的入口程序已在运行。');
    const check = this.inspect(id);
    if (!check.ready) throw new Error(check.checks.filter(c => !c.ok && !c.optional).map(c => c.detail).join('；'));
    const exe = resolveExecutable(p);
    const child = this.spawnProcess(exe, p.args, {cwd: p.directory, shell: false, detached: false, windowsHide: false, stdio: 'ignore'});
    this.running.set(id, child);
    this.onChange();
    const clear = () => { if (this.running.get(id) === child) {this.running.delete(id); this.onChange();} };
    child.once('exit', clear);
    return new Promise((resolve, reject) => {
      child.once('error', error => {clear(); reject(new Error(`启动失败：${error.message}`));});
      child.once('spawn', () => {child.unref(); this.onChange(); resolve({id, pid: child.pid, entryType: p.entryType});});
    });
  }
}
