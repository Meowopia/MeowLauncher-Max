import { app, BrowserWindow, ipcMain, session, dialog, shell, screen } from 'electron';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { Identity, validateBase } from './identity.mjs';

const root = path.dirname(fileURLToPath(import.meta.url));
const smoke = process.argv.includes('--meow-smoke');
const dataRoot = path.resolve(root, '..', '..', '..', smoke ? 'smoke-profile' : 'meow-profile');
fs.mkdirSync(dataRoot, { recursive: true });
app.setName('MeowLauncher Max Electron');
app.setPath('userData', dataRoot);
app.setPath('sessionData', path.join(dataRoot, 'chromium'));
const settingsPath = path.join(dataRoot, 'settings.json');
let settings = { accountBase: 'https://mrad.meowopia.com/max', clientExe: '', resourceDirectory: '' };
try { Object.assign(settings, JSON.parse(fs.readFileSync(settingsPath, 'utf8'))); validateBase(settings.accountBase); }
catch { settings = { accountBase: 'https://mrad.meowopia.com/max', clientExe: '', resourceDirectory: '' }; }
let identity = new Identity(settings.accountBase);
let mainWindow, settingsWindow;
const diagnostics = { unsupported: new Set(), rendererErrors: [], blockedNetworkOrigins: new Set(), channels: new Set() };
const store = new Map();
const originalPreload = fs.readFileSync(path.join(root, 'official/dist/main/preload/preload.mjs'), 'utf8');
const channels = [...originalPreload.matchAll(/ipcRenderer\.invoke\("([^"\r\n]+)"/g)].map(match => match[1]);
const adaptation = JSON.parse(fs.readFileSync(path.join(root, 'adaptation.json'), 'utf8'));
const gameConfig = { gameId: 320817738, channelId: 1452613663, gameName: 'Meow · 国服客户端', gameVersion: '', isDefault: true, optionalGameStartArgs: [] };
const game = { identify: { gameId: gameConfig.gameId, channelId: gameConfig.channelId }, name: gameConfig.gameName, config: gameConfig, isDefault: true, group: { key: 'formal', name: 'Meow' }, iconPath: '' };
const serializedConfig = {
  serviceEndpoints: { launcherHost: 'https://meow-content.invalid/', baseSrv: 'https://meow-content.invalid/basesrv', launcherSrv: 'https://meow-content.invalid/glauncher.LauncherSrv' },
  gameConfig, gamesConfig: { '320817738_1452613663': gameConfig }, isCollection: false, liveConfig: {},
  launcherConfig: { gameId: 320817738, channelId: 1452613663, version: '1.0.0.36-meow-dev', launcherShortcutName: 'MeowLauncher Max Electron', gameName: 'MeowLauncher Max', gameDownloadMustLogin: true, gameCopyrightTips: '', ageRestrictionPopupContent: '', optionalGameStartArgs: [], launcherOversea: false }
};
function trusted(event) {
  const sender = BrowserWindow.fromWebContents(event.sender);
  if (![mainWindow, settingsWindow].includes(sender) || event.senderFrame !== event.sender.mainFrame) throw new Error('Untrusted IPC sender');
  const url = event.senderFrame.url;
  if (!url.startsWith(pathToFileURL(root + path.sep).href)) throw new Error('Untrusted IPC origin');
}
function publish(group, event, data) {
  for (const win of [mainWindow, settingsWindow]) if (win && !win.isDestroyed()) win.webContents.send('event-bus:msg', { group, event, data });
}
function publicLogin() { const view = identity.status(); return view.authenticated ? { channel: 'Meow', userName: view.username, nickname: view.username, avatar: '', meow: view } : null; }
function pluginRows() { return adaptation.plugins.map(plugin => ({ type: plugin.type, version: plugin.version ?? '内置', files: plugin.installedFiles, status: plugin.type === 'main' ? '当前界面已加载' : plugin.status === 'not-installed' ? '本机未安装' : '脚本已导入，宿主接口适配中', enabled: plugin.type === 'main' })); }
const unsupported = channel => { diagnostics.unsupported.add(channel); throw new Error('此功能尚未接入 Meow 服务。'); };
const handlers = {
  'meow:content': (_event, route) => {
    const name = String(route).replace(/^\//, '').split('?')[0];
    const content = {
      get_all_conf: { LauncherConf: { AppConf: { LauncherMainBackgroundVideoVoiceOff: true, LauncherLoginBackgroundVideoVoiceOff: true }, CustomConf: {} } },
      get_ads: {}, get_face_image: { faceImage: [] }, get_bulletin: {}, get_hot_activity: {}, get_reflinks: [],
      get_system_tips: null, batch_get_system_tips: {}, get_launcher_update_log: null, get_user_gray_feature_conf: []
    };
    if (!Object.hasOwn(content, name)) return unsupported('content:' + name);
    return content[name];
  },
  'config:get-serialized-config': () => serializedConfig,
  'config:get-tdm-config': () => null,
  'game:get-game-list': () => [game], 'game:get-current-game': () => game,
  'game:get-default-recommend-game': () => game,
  'game:get-running-instances': () => [], 'game:get-launch-records': () => [],
  'game:get-game-settings': () => ({}),
  'game:start': async () => ({ result: 'failed', failedRet: 'MEOW_NATIVE_BRIDGE_PENDING', message: '游戏票据与原生启动通道尚未连接。' }),
  'launcherLogin:isInited': () => true,
  'launcherLogin:getUserLoginState': () => ({ isLogin: identity.status().authenticated, loginInfo: publicLogin() }),
  'launcherLogin:logout': async () => { try { await identity.logout(); } finally { publish('login', 'userLogout'); } },
  'launcherLogin:cancelAutoLogin': () => identity.logout(),
  'gameLogin:getAccountList': () => [], 'gameLogin:getCurrentAccount': () => null,
  'gameLogin:getSubAccountList': () => [],
  'maple:isMapleEnabled': () => false,
  'maple:getCurrentMaple': () => null, 'maple:getMapleList': () => [], 'maple:getHistoryMapleList': () => [],
  'platform:isPlatformMode': () => false, 'platform:showUI': () => true,
  'app:get-config': () => ({ autoStartOnBoot: false, showMainWindowOnGameExit: true, MainWindowCloseAction: 'close' }),
  'window:get-cur-window': event => ({ id: BrowserWindow.fromWebContents(event.sender).id, type: event.sender === mainWindow.webContents ? 'main' : 'settings', query: {} }),
  'window:get-windows': () => [{ id: mainWindow.id, type: 'main', query: {} }],
  'window:get-current-window-size': event => { const [width, height] = BrowserWindow.fromWebContents(event.sender).getSize(); return { width, height }; },
  'window:get-web-content-zoom-factor': event => event.sender.getZoomFactor(),
  'window:set-game-collection-bar-open-state': (_event, value) => { store.set('collectionBarOpen', Boolean(value)); },
  'window:get-is-window-visible': event => BrowserWindow.fromWebContents(event.sender).isVisible(),
  'window:get-display-info': () => screen.getPrimaryDisplay(),
  'window:get-url': event => event.sender.getURL(),
  'window:confirm-close': event => BrowserWindow.fromWebContents(event.sender).close(),
  'window:reload': event => event.sender.reload(),
  'window:create': () => openSettings(),
  'startup-args:get-arg': () => undefined,
  'electron-store:get': (_event, key) => store.get(key),
  'electron-store:set': (_event, key, value) => { if (typeof key !== 'string' || key.length > 128 || JSON.stringify(value)?.length > 4096) throw new Error('Invalid preference'); store.set(key, value); },
  'paths:get-app-path': () => root, 'paths:get-app-root': () => root,
  'paths:get-launcher-install-path': () => path.dirname(process.execPath),
  'paths:get-game-icon-path': () => '',
  'upgrader:getCurrentLauncherVersion': () => '1.0.0.36-meow-dev',
  'upgrader:initialize': () => ({ available: false, reason: 'Meow 更新源尚未配置' }),
  'upgrader:checkUpgrade': () => ({ code: 101, codeDesc: '尚未配置 Meow 更新源，未检查更新。' }),
  'dlm:getInstallPath': () => settings.resourceDirectory,
  'dlm:getGameVersion': () => ({ code: 5, msg: '尚未验证客户端版本' }),
  'dlm:getGameStatus': () => 'not-installed',
  'dlm:getPreDownloadStatus': () => 'no-pre-version',
  'dlm:initialize': () => ({ code: 101, msg: 'Meow 下载服务尚未配置' }),
  'websocket:isConnected': () => false,
  'micro-app:get-app-status': (_event, type) => type === 'main' ? 'ready' : 'unavailable',
  'micro-app:get-app-info': (_event, type) => adaptation.plugins.find(p => p.type === type) ?? null,
  'micro-app:get-pet-whitelist': () => false,
  'micro-app:check-pet-agreement': () => false,
  'micro-app:get-is-need-confirm': () => true,
  'basesrv:getUserGrayFeature': () => ({}),
  'systeminfo:get-screen-density': () => screen.getPrimaryDisplay().scaleFactor,
  'systeminfo:get-screen-resolution': () => screen.getPrimaryDisplay().size,
  'systeminfo:get-install-channel-id': () => 0,
  'systeminfo:get-machine-code': () => '',
  'meow:status': () => identity.status(),
  'meow:login': async (_event, input) => {
    try { const view = await identity.login(input); publish('login', 'userLogin', publicLogin()); return { ok: true, data: view }; }
    catch (error) { return { ok: false, error: { code: error.code ?? 'login_failed', message: error.code ? error.message : '登录失败。' } }; }
  },
  'meow:logout': async () => { try { await identity.logout(); return { ok: true }; } catch { return { ok: false, error: { message: '本机已退出，服务端退出未确认。' } }; } finally { publish('login', 'userLogout'); } },
  'meow:register': () => shell.openExternal('https://mrad.meowopia.com/account/register/'),
  'meow:settings': () => openSettings(),
  'meow:config': () => settings,
  'meow:plugins': () => pluginRows(),
  'meow:pick-client': async () => {
    const result = await dialog.showOpenDialog(settingsWindow, { properties: ['openFile'], filters: [{ name: '游戏客户端', extensions: ['exe'] }] });
    return result.canceled ? null : result.filePaths[0];
  },
  'meow:save-config': async (_event, value) => {
    if (identity.status().authenticated) throw new Error('请先退出账号，再修改连接。');
    const next = { accountBase: validateBase(value.accountBase), clientExe: value.clientExe ?? '', resourceDirectory: value.resourceDirectory ?? '' };
    for (const key of ['clientExe', 'resourceDirectory']) if (typeof next[key] !== 'string' || next[key].length > 4096 || next[key] && !path.isAbsolute(next[key])) throw new Error('请选择有效的绝对路径。');
    if (next.clientExe && (!fs.existsSync(next.clientExe) || path.extname(next.clientExe).toLowerCase() !== '.exe')) throw new Error('客户端程序不存在。');
    if (next.resourceDirectory && !fs.statSync(next.resourceDirectory).isDirectory()) throw new Error('资源目录不存在。');
    await identity.logout().catch(() => {});
    fs.writeFileSync(settingsPath + '.tmp', JSON.stringify(next, null, 2)); fs.renameSync(settingsPath + '.tmp', settingsPath);
    settings = next; identity = new Identity(settings.accountBase); return { ok: true };
  }
};
for (const channel of ['game:is-game-running', 'game:is-game-starting', 'game:is-another-game-running', 'game:is-another-game-starting', 'game:is-any-game-instance-running']) handlers[channel] = () => false;
for (const channel of new Set([...channels, ...Object.keys(handlers)])) ipcMain.handle(channel, async (event, ...args) => { trusted(event); diagnostics.channels.add(channel); return handlers[channel] ? handlers[channel](event, ...args) : unsupported(channel); });
for (const channel of ['event-bus:subscribe', 'event-bus:unsubscribe', 'logger:write-to-log-file', 'jank-detect:record-low-fps']) ipcMain.on(channel, event => { trusted(event); });
ipcMain.on('window:operate', (event, _type, operation) => { trusted(event); const win = BrowserWindow.fromWebContents(event.sender); if (operation === 'mini') win.minimize(); else if (operation === 'close' || operation === 'destroy') win.close(); else if (operation === 'show') win.show(); });
ipcMain.on('app:confirm-quit', event => { trusted(event); app.quit(); });

function secureWindow(win) {
  win.on('page-title-updated', event => event.preventDefault());
  win.webContents.on('render-process-gone', (_event, details) => console.error('Renderer exited', details.reason, details.exitCode));
  win.webContents.on('did-fail-load', (_event, code, description) => console.error('Page load failed', code, description));
  win.webContents.setWindowOpenHandler(() => ({ action: 'deny' }));
  win.webContents.on('will-navigate', event => event.preventDefault());
  win.webContents.on('console-message', (_event, level, message) => { if (level >= 3 && diagnostics.rendererErrors.length < 30) diagnostics.rendererErrors.push(message.slice(0,300)); });
}
async function openSettings() {
  if (settingsWindow && !settingsWindow.isDestroyed()) { settingsWindow.show(); return; }
  settingsWindow = new BrowserWindow({ title: 'Meow · 连接与插件', width: 760, height: 690, parent: mainWindow, show: false, backgroundColor: '#15191f', webPreferences: { partition: 'meow-renderer', preload: path.join(root, 'settings-preload.cjs'), nodeIntegration: false, contextIsolation: true, sandbox: true } });
  settingsWindow.setMenuBarVisibility(false); secureWindow(settingsWindow);
  await settingsWindow.loadFile(path.join(root, 'settings.html'));
  if (!smoke) settingsWindow.show();
}
app.whenReady().then(async () => {
  const rendererSession = session.fromPartition('meow-renderer');
  rendererSession.setPermissionRequestHandler((_webContents, _permission, callback) => callback(false));
  rendererSession.webRequest.onBeforeRequest((details, callback) => {
    const url = new URL(details.url); const allowed = ['file:', 'data:', 'blob:', 'devtools:'].includes(url.protocol);
    if (!allowed) diagnostics.blockedNetworkOrigins.add(url.origin);
    callback({ cancel: !allowed });
  });
  mainWindow = new BrowserWindow({ title: 'MeowLauncher Max Electron', width: 1440, height: 820, show: false, backgroundColor: '#15191f', frame: true, webPreferences: { partition: 'meow-renderer', preload: path.join(root, 'preload.cjs'), contextIsolation: true, nodeIntegration: false, sandbox: true } });
  mainWindow.setMenuBarVisibility(false); secureWindow(mainWindow);
  await mainWindow.loadFile(path.join(root, 'official/dist/main/renderer/index.html'), { query: { windowType: 'main' } });
  if (!smoke) mainWindow.show();
  else {
    setTimeout(async () => {
      try {
        const body = await mainWindow.webContents.executeJavaScript('document.body.innerText');
        const screenshot = await mainWindow.webContents.capturePage();
        fs.writeFileSync(path.join(dataRoot, 'main.png'), screenshot.resize({ width: 1440 }).toPNG());
        const loginForm = await mainWindow.webContents.executeJavaScript(`(()=>{const button=document.querySelector('.meow-link:last-child'); const rect=button?.getBoundingClientRect(); return {visible:!!rect&&rect.bottom<=innerHeight, width:innerWidth,height:innerHeight,bottom:rect?.bottom}})()`);
        await mainWindow.webContents.executeJavaScript(`window.meow.openSettings()`);
        await settingsWindow.webContents.executeJavaScript('window.meow.plugins()');
        const settingsBody = await settingsWindow.webContents.executeJavaScript('document.body.innerText');
        fs.writeFileSync(path.join(dataRoot, 'settings.png'), (await settingsWindow.webContents.capturePage()).resize({width:900}).toPNG());
        const invalidLogin = await mainWindow.webContents.executeJavaScript(`window.meow.account.login({identifier:'invalid-fixture',password:'short'})`);
        const report = { title: mainWindow.getTitle(), body, loginForm, settingsBody, invalidLoginRejected: invalidLogin.ok === false, unsupported: [...diagnostics.unsupported], rendererErrors: diagnostics.rendererErrors, blockedNetworkOrigins: [...diagnostics.blockedNetworkOrigins], channels: [...diagnostics.channels], versions: process.versions, originalUi: true, gameStarted: false };
        fs.writeFileSync(path.join(dataRoot, 'smoke.json'), JSON.stringify(report, null, 2));
      } finally { app.quit(); }
    }, 4000);
  }
}).catch(error => { console.error('Meow startup failed:', error.message); app.exit(1); });
app.on('window-all-closed', () => app.quit());
