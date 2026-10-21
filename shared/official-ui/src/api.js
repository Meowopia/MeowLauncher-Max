// Bridge to the Electron main process: window.meow is exposed by
// src/preload/preload.cjs. When the UI is opened in a plain browser (design
// preview / headless screenshot QA), a read-only mock keeps the shell renderable.
import mock from './mock.js';

const bridge = typeof window !== 'undefined' ? window.meow : null;

export const hasBridge = Boolean(bridge);

const preview = (data) => Promise.resolve(data);
const previewFail = (message) => Promise.resolve({ ok: false, error: { code: 'preview', message } });

export const api = {
  account: {
    login: (input) => bridge?.account ? bridge.account.login(input) : previewFail('请通过 MeowLauncher Max 登录账号'),
    logout: () => bridge?.account ? bridge.account.logout() : preview({ok: true, data: {loggedOut: true}}),
    status: () => bridge?.account ? bridge.account.status() : preview({ok: true, data: null}),
    sendCode: (input) => bridge?.account?.sendCode ? bridge.account.sendCode(input) : previewFail('请使用桌面启动器'),
    register: (input) => bridge?.account?.register ? bridge.account.register(input) : previewFail('请使用桌面启动器'),
    resetPassword: (input) => bridge?.account?.resetPassword ? bridge.account.resetPassword(input) : previewFail('请使用桌面启动器'),
  },
  info: () => (bridge ? bridge.info() : preview({ ok: true, data: mock.info })),
  versionScheme: () => (bridge ? bridge.versionScheme() : preview({ ok: true, data: mock.versionScheme })),
  config: {
    get: () => (bridge ? bridge.config.get() : preview({ ok: true, data: mock.config })),
    set: (patch) => (bridge ? bridge.config.set(patch) : preview({ ok: true, data: { ...mock.config, ...patch } })),
  },
  games: {
    list: () => (bridge ? bridge.games.list() : preview({ ok: true, data: mock.versions })),
    launch: (opts) => (bridge ? bridge.games.launch(opts) : previewFail('预览模式不能启动游戏')),
    stop: () => (bridge ? bridge.games.stop() : preview({ ok: true, data: { stopped: false } })),
    status: () => (bridge ? bridge.games.status() : preview({ ok: true, data: mock.status })),
    instances: () => (bridge ? bridge.games.instances() : preview({ ok: true, data: [] })),
  },
  dialog: {
    pickDir: () => (bridge ? bridge.dialog.pickDir() : preview({ ok: true, data: { canceled: true } })),
    pickExe: () => (bridge ? bridge.dialog.pickExe() : preview({ ok: true, data: { canceled: true } })),
  },
  updater: {
    check: (source) => (bridge ? bridge.updater.check(source) : preview({ ok: true, data: { available: false, current: '26.2.0', reason: 'preview' } })),
  },
  installer: {
    check: (source) =>
      bridge
        ? bridge.installer.check(source)
        : preview({ ok: true, data: { source: source || '', version: 'preview', files: 0, totalBytes: 0, installed: false, versions: [] } }),
    start: (opts) => (bridge ? bridge.installer.start(opts) : previewFail('预览模式不能安装游戏')),
    pause: () => (bridge ? bridge.installer.pause() : previewFail('预览模式')),
    resume: () => (bridge ? bridge.installer.resume() : previewFail('预览模式')),
    cancel: () => (bridge ? bridge.installer.cancel() : previewFail('预览模式')),
    status: () => (bridge ? bridge.installer.status() : preview({ ok: true, data: { status: 'idle', percent: 0, running: false, paused: false } })),
  },
  events: {
    on: (listener) => (bridge && bridge.events ? bridge.events.on(listener) : () => {}),
  },
  // Official `window.app.onScreenSizeTooSmall` / `onDisplayResolutionChanged` bridge.
  screen: {
    info: () =>
      bridge
        ? bridge.screen.info()
        : preview({
            ok: true,
            data: {
              width: 1707,
              height: 1019,
              scaleFactor: 1,
              mini: { width: 1024, height: 576 },
              recommended: { width: 1707, height: 1019 },
            },
          }),
    onSizeTooSmall: (listener) => (bridge && bridge.screen ? bridge.screen.onSizeTooSmall(listener) : () => {}),
    onResolutionChanged: (listener) => (bridge && bridge.screen ? bridge.screen.onResolutionChanged(listener) : () => {}),
  },
  log: {
    read: (max) => (bridge ? bridge.log.read(max) : preview({ ok: true, data: mock.logLines })),
  },
  openPath: (target) => (bridge ? bridge.openPath(target) : previewFail('预览模式')),
  openExternal: (url) => (bridge ? bridge.openExternal(url) : previewFail('预览模式')),
  storage: {
    info: () => (bridge ? bridge.storage.info() : preview({ ok: true, data: mock.storage || { game: null, data: { path: '', total: 0, free: 0, used: 0 }, root: '', versionsDir: '' } })),
  },
  app: {
    selfCheck: () => (bridge ? bridge.app.selfCheck() : preview({ ok: true, data: mock.selfCheck || { items: [], ok: true, summary: '0/0' } })),
    getStartup: () => (bridge ? bridge.app.getStartup() : preview({ ok: true, data: { enabled: false } })),
    setStartup: (enabled) => (bridge ? bridge.app.setStartup(enabled) : preview({ ok: true, data: { enabled: Boolean(enabled) } })),
  },
  window: {
    minimize: () => (bridge ? bridge.window.minimize() : undefined),
    toggleMaximize: () => (bridge ? bridge.window.toggleMaximize() : undefined),
    close: () => (bridge ? bridge.window.close() : undefined),
    setHeight: (height) => (bridge ? bridge.window.setHeight(height) : Promise.resolve({ ok: true, data: { height } })),
    openSettings: (tab) => (bridge ? bridge.window.openSettings(tab) : preview({ ok: true, data: { opened: true, preview: true } })),
    openCommon: (type) => (bridge ? bridge.window.openCommon(type) : preview({ ok: true, data: { opened: true, type, preview: true } })),
    openBrowser: (url) => (bridge ? bridge.window.openBrowser(url) : preview({ ok: true, data: { opened: true, preview: true } })),
    notify: (payload) => (bridge ? bridge.window.notify(payload) : preview({ ok: true, data: { shown: true, preview: true } })),
    crash: (payload) => (bridge ? bridge.window.crash(payload) : preview({ ok: true, data: { shown: true, preview: true } })),
  },
  system: {
    disks: () =>
      bridge
        ? bridge.system.disks()
        : preview({
            ok: true,
            data: {
              disks: [
                { mount: 'C:\\', name: 'C:', label: 'Windows（C:）', diskType: 'ssd', size: 1099511627776, free: 549755813888 },
                { mount: 'D:\\', name: 'D:', label: 'NewDisk（D:）', diskType: 'hdd', size: 2199023255552, free: 1099511627776 },
              ],
            },
          }),
    // Official `window.utils.systemInfo.getDiskInfo(dir)` substitute: mount/free/
    // total/diskType for a folder; feeds the installLocation dialog (SSD tag and
    // 可用空间) and the 600x323 SSD warning.
    diskInfo: (dir) =>
      bridge
        ? bridge.system.diskInfo(dir)
        : preview({
            ok: true,
            data: { path: dir, mount: 'D:\\', free: 1099511627776, total: 2199023255552, diskType: 'hdd' },
          }),
  },
  crash: {
    getInfo: () => (bridge ? bridge.crash.getInfo() : preview({ ok: true, data: { type: 'renderer', error: 'preview error' } })),
    onErrorInfo: (listener) => (bridge && bridge.crash ? bridge.crash.onErrorInfo(listener) : () => {}),
    action: (name) => (bridge ? bridge.crash.action(name) : preview({ ok: true, data: { action: name, preview: true } })),
  },
};

/** Unwrap the { ok, data, error } envelope used by every IPC handler. */
export function unwrap(res) {
  if (res && typeof res === 'object' && 'ok' in res) {
    if (res.ok) return res.data;
    const err = new Error(res.error?.message || '调用失败');
    err.code = res.error?.code;
    throw err;
  }
  return res;
}

export { mock };
