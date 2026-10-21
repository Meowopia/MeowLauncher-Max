import { app, BrowserWindow, ipcMain, dialog, shell, Tray, Menu, nativeImage } from 'electron';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { Profiles } from './profiles.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const exeDir = path.dirname(process.execPath);
const smokeOut = process.argv.find(a => a.startsWith('--max-smoke-out='))?.slice('--max-smoke-out='.length);
if (smokeOut) app.commandLine.appendSwitch('force-device-scale-factor', '1');
const dataDir = smokeOut ? path.join(os.tmpdir(), `meow-max-smoke-${process.pid}`) : path.join(exeDir, 'MeowLauncher-max-data');
fs.mkdirSync(dataDir, {recursive: true});
app.setName('MeowLauncher Max');
app.setPath('userData', path.join(dataDir, 'chromium'));
let win, tray, profiles, quitting = false;
const broadcast = () => {if (win && !win.isDestroyed()) win.webContents.send('max:changed', profiles.snapshot());};
const guarded = fn => async (event, ...args) => {
  if (!win || event.sender !== win.webContents) return {ok: false, error: '请求来源无效。'};
  try {return {ok: true, data: await fn(...args)};} catch (error) {return {ok: false, error: error.message};}
};
const restore = () => {if (win) {win.show(); win.restore(); win.focus();}};

if (!app.requestSingleInstanceLock()) app.quit();
else {
  app.on('second-instance', restore);
  app.on('before-quit', () => {quitting = true;});
  app.on('window-all-closed', () => app.quit());
  app.whenReady().then(async () => {
    profiles = new Profiles(dataDir, {onChange: broadcast});
    let version = '26.3-snapshot-1';
    try {version = JSON.parse(fs.readFileSync(path.join(exeDir, 'version.json'), 'utf8').replace(/^\uFEFF/, '')).version;} catch {}
    win = new BrowserWindow({width: 1280, height: 760, minWidth: 1000, minHeight: 650, frame: false, backgroundColor: '#101216', show: false, title: 'MeowLauncher Max', icon: path.join(root, 'renderer/assets/app.png'), webPreferences: {preload: path.join(root, 'preload/index.cjs'), contextIsolation: true, nodeIntegration: false, sandbox: true}});
    win.webContents.setWindowOpenHandler(() => ({action: 'deny'}));
    win.webContents.on('will-navigate', (event) => event.preventDefault());
    win.once('ready-to-show', () => win.show());
    win.on('close', event => {if (!quitting && tray && profiles.data.closeToTray && !smokeOut) {event.preventDefault(); win.hide();}});
    const handle = (name, fn) => ipcMain.handle(`max:${name}`, guarded(fn));
    handle('state', () => ({...profiles.snapshot(), version, dataDir}));
    handle('select', id => {profiles.select(id); return profiles.snapshot();});
    handle('save', (id, p) => {profiles.save(id, p); return profiles.snapshot();});
    handle('inspect', id => profiles.inspect(id));
    handle('launch', id => profiles.launch(id));
    handle('preferences', value => {profiles.preferences(value); return profiles.snapshot();});
    handle('pick-directory', async () => {
      const r = await dialog.showOpenDialog(win, {title: '选择客户端目录', properties: ['openDirectory']});
      return r.canceled ? null : r.filePaths[0];
    });
    handle('pick-executable', async directory => {
      const r = await dialog.showOpenDialog(win, {title: '选择本版本的启动入口', defaultPath: typeof directory === 'string' ? directory : undefined, properties: ['openFile'], filters: [{name: '启动程序', extensions: ['exe']}]});
      if (r.canceled) return null;
      const file = r.filePaths[0];
      const rel = directory ? path.relative(directory, file) : '';
      return directory && rel && rel !== '..' && !rel.startsWith(`..${path.sep}`) && !path.isAbsolute(rel) ? {directory, executable: rel} : {directory: path.dirname(file), executable: path.basename(file)};
    });
    handle('open-folder', async id => {
      const directory = id === 'data' ? dataDir : profiles.get(id).directory;
      if (!directory || !fs.existsSync(directory)) throw new Error('目录尚未配置或已不存在。');
      const error = await shell.openPath(directory);
      if (error) throw new Error(error);
    });
    handle('website', () => shell.openExternal('https://mrad.meowopia.com'));
    handle('window', action => {if (action === 'minimize') win.minimize(); else if (action === 'close') win.close(); else if (action === 'quit') app.quit(); else if (action === 'maximize') win.isMaximized() ? win.unmaximize() : win.maximize();});
    try {
      tray = new Tray(nativeImage.createFromPath(path.join(root, 'renderer/assets/app.png')).resize({width: 32, height: 32}));
      tray.setToolTip('MeowLauncher Max');
      tray.setContextMenu(Menu.buildFromTemplate([{label: '打开启动器', click: restore}, {label: '退出启动器', click: () => app.quit()}]));
      tray.on('click', restore);
    } catch {}
    await win.loadFile(path.join(root, 'renderer/index.html'));
    if (smokeOut) {
      const checks = [], errors = [];
      win.webContents.on('console-message', (_event, level, message) => {if (level >= 3) errors.push(message);});
      const check = (name, ok, detail) => checks.push({name, ok: Boolean(ok), detail});
      try {
        const wait = ms => new Promise(r => setTimeout(r, ms));
        await wait(500);
        const evaluate = script => win.webContents.executeJavaScript(script, true);
        const initial = await evaluate(`({title: document.title, cards: document.querySelectorAll('[data-version]').length, text: document.body.innerText})`);
        check('six independent versions', initial.cards === 6, initial.cards);
        check('own branding', initial.title === 'MeowLauncher Max' && !/QQ登录|微信登录|模拟扫码/.test(initial.text));
        check('unconfigured launch blocked', await evaluate(`document.querySelector('#launch').disabled`));
        const qaDir = path.dirname(smokeOut); fs.mkdirSync(qaDir, {recursive: true});
        fs.writeFileSync(path.join(qaDir, 'max-first-home.png'), (await win.webContents.capturePage()).toPNG());
        await evaluate(`document.querySelector('[data-version="115cn"]').click()`); await wait(100);
        check('selection persisted', profiles.data.selected === '115cn');
        await evaluate(`document.querySelector('#configure').click()`); await wait(100);
        check('profile dialog', await evaluate(`document.querySelector('#profile-dialog').open`));
        check('profile labels', await evaluate(`document.querySelector('#profile-title').textContent.includes('115CN')`));
        fs.writeFileSync(path.join(qaDir, 'max-first-profile.png'), (await win.webContents.capturePage()).toPNG());
        const fixtureDir = path.join(dataDir, 'fixture-client'); fs.mkdirSync(fixtureDir); fs.writeFileSync(path.join(fixtureDir, 'Loader.exe'), 'smoke fixture; never executed');
        await evaluate(`(() => {document.querySelector('#directory').value = ${JSON.stringify(fixtureDir)}; document.querySelector('#executable').value = 'Loader.exe'; document.querySelector('#args').value = '["--test"]'; document.querySelector('#confirmed').checked = true; document.querySelector('#profile-save').click();})()`); await wait(150);
        check('profile saved through UI and IPC', profiles.get('115cn').directory === fixtureDir && profiles.get('115cn').args[0] === '--test');
        check('configured profile enables entry', await evaluate(`!document.querySelector('#launch').disabled`));
        check('profile save persisted to disk', new Profiles(dataDir).get('115cn').directory === fixtureDir);
        await evaluate(`document.querySelector('[data-version="115us"]').click()`); await wait(100);
        check('other version stays unconfigured', await evaluate(`document.querySelector('#launch').disabled && document.querySelector('#client-title').textContent === '添加你的游戏客户端'`));
        await evaluate(`document.querySelector('#inspect').click()`); await wait(100);
        check('inspection dialog shows failed entry', await evaluate(`document.querySelector('#inspection-dialog').open && document.querySelectorAll('.check-item[data-ok="false"]').length >= 1`));
        await evaluate(`document.querySelector('#inspection-close').click(); document.querySelector('#settings').click()`); await wait(100);
        check('settings dialog', await evaluate(`document.querySelector('#settings-dialog').open`));
        await evaluate(`document.querySelector('#close-to-tray').click()`); await wait(100);
        check('tray preference saved through UI', profiles.data.closeToTray === false);
        await evaluate(`document.querySelector('#settings-close').click()`);
        win.setSize(1024, 680); await wait(200);
        check('compact viewport launch stays visible', await evaluate(`(() => {const r = document.querySelector('#launch').getBoundingClientRect(); return r.bottom <= innerHeight && r.right <= innerWidth;})()`));
        fs.writeFileSync(path.join(qaDir, 'max-first-compact.png'), (await win.webContents.capturePage()).toPNG());
        check('renderer has no node', await evaluate(`typeof window.require === 'undefined' && typeof window.process === 'undefined'`));
        check('no renderer errors', errors.length === 0, errors);
      } catch (error) {check('smoke execution', false, error.stack);}
      const report = {ok: checks.every(c => c.ok), version, checks, gameAcceptance: false, screenshot: path.join(path.dirname(smokeOut), 'max-first-home.png')};
      fs.writeFileSync(smokeOut, JSON.stringify(report, null, 2));
      quitting = true; tray?.destroy(); win.destroy();
      app.exit(report.ok ? 0 : 1);
    }
  }).catch(error => {if (smokeOut) fs.writeFileSync(smokeOut, JSON.stringify({ok: false, error: error.stack})); else dialog.showErrorBox('MeowLauncher Max', error.message); app.exit(1);});
}
