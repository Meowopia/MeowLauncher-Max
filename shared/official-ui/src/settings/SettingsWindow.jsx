import React, { useCallback, useEffect, useRef, useState } from 'react';
import { api, unwrap } from '../api.js';

const TABS = [
  { id: 'general', label: '基础设置' },
  { id: 'download', label: '下载设置' },
  { id: 'repair', label: '游戏修复' },
  { id: 'storage', label: '存储' },
  { id: 'versions', label: '版本管理' },
  { id: 'about', label: '关于' },
];

const CHECK_LABEL = { ok: '正常', warn: '待配置', fail: '异常' };
const SPEED_OPTIONS = [
  { value: 0, label: '全速下载' },
  { value: 1, label: '1 MB/s' },
  { value: 2, label: '2 MB/s' },
  { value: 4, label: '4 MB/s' },
  { value: 8, label: '8 MB/s' },
];

function fmtBytes(bytes) {
  if (!bytes) return '—';
  const units = ['B', 'KB', 'MB', 'GB', 'TB'];
  let value = Number(bytes);
  let index = 0;
  while (value >= 1024 && index < units.length - 1) {
    value /= 1024;
    index += 1;
  }
  return `${value.toFixed(value >= 100 || index === 0 ? 0 : 1)} ${units[index]}`;
}

function initialDownload() {
  try {
    const saved = JSON.parse(localStorage.getItem('meow.download-settings') || 'null');
    if (saved && typeof saved === 'object') return { auto: true, mode: 'full', limit: 0, ...saved };
  } catch {
    /* corrupt local preference */
  }
  return { auto: true, mode: 'full', limit: 0 };
}

export default function SettingsWindow() {
  const [tab, setTab] = useState(() => {
    try {
      return new URLSearchParams(window.location.search).get('tab') || 'general';
    } catch {
      return 'general';
    }
  });
  const [info, setInfo] = useState(null);
  const [config, setConfig] = useState(null);
  const [versions, setVersions] = useState({ root: '', list: [] });
  const [startup, setStartup] = useState(false);
  const [storage, setStorage] = useState(null);
  const [checks, setChecks] = useState(null);
  const [checking, setChecking] = useState(false);
  const [manifest, setManifest] = useState('');
  const [install, setInstall] = useState({ status: 'idle', percent: 0, message: '' });
  const [download, setDownload] = useState(initialDownload);
  const [updateResult, setUpdateResult] = useState(null);
  const [toast, setToast] = useState('');
  const toastTimer = useRef(0);

  const notify = useCallback((text) => {
    setToast(text);
    window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToast(''), 2600);
  }, []);

  const refreshConfig = useCallback(async () => {
    const data = unwrap(await api.config.get());
    setConfig(data);
    setManifest(data?.updater?.manifest || '');
    return data;
  }, []);

  const refreshVersions = useCallback(async () => {
    const data = unwrap(await api.games.list());
    setVersions({ root: data?.root || '', list: data?.versions || [] });
    return data;
  }, []);

  const refreshStorage = useCallback(async () => {
    try {
      setStorage(unwrap(await api.storage.info()));
    } catch {
      setStorage(null);
    }
  }, []);

  const runSelfCheck = useCallback(async () => {
    setChecking(true);
    try {
      setChecks(unwrap(await api.app.selfCheck()));
    } catch (err) {
      notify(`检测失败：${err?.message || err}`);
    } finally {
      setChecking(false);
    }
  }, [notify]);

  useEffect(() => {
    let alive = true;
    (async () => {
      try {
        const [i, c, list, s] = await Promise.all([
          api.info().then(unwrap).catch(() => null),
          api.config.get().then(unwrap).catch(() => null),
          api.games.list().then(unwrap).catch(() => ({ root: '', versions: [] })),
          api.storage.info().then(unwrap).catch(() => null),
        ]);
        if (!alive) return;
        setInfo(i);
        setConfig(c);
        setManifest(c?.updater?.manifest || '');
        setVersions({ root: list?.root || '', list: list?.versions || [] });
        setStorage(s);
        const st = await api.app.getStartup().then(unwrap).catch(() => ({ enabled: false }));
        if (alive) setStartup(Boolean(st?.enabled));
      } catch (err) {
        if (alive) notify(`初始化失败：${err?.message || err}`);
      }
    })();
    return () => {
      alive = false;
    };
  }, [notify]);

  useEffect(() => {
    const off = api.events.on((event) => {
      if (!event || !event.payload) return;
      if (event.type === 'state') {
        setInstall(event.payload);
        return;
      }
      if (event.type === 'install:done' || event.type === 'repair:done') {
        notify(event.type === 'repair:done' ? '修复完成' : `安装完成：${event.payload.version || ''}`);
        refreshVersions().catch(() => {});
        refreshStorage().catch(() => {});
        return;
      }
      if (event.type === 'install:error') {
        notify(`操作失败：${event.payload.message || ''}`);
        setInstall((prev) => ({ ...prev, status: 'idle' }));
        return;
      }
      if (event.type === 'config:changed') {
        setConfig(event.payload);
        setManifest(event.payload?.updater?.manifest || '');
      }
    });
    return off;
  }, [notify, refreshVersions, refreshStorage]);

  const patchConfig = useCallback(
    async (patch, message) => {
      try {
        const data = unwrap(await api.config.set(patch));
        setConfig(data);
        if (message) notify(message);
        return data;
      } catch (err) {
        notify(`保存失败：${err?.message || err}`);
        return null;
      }
    },
    [notify],
  );

  const saveManifest = useCallback(async () => {
    await patchConfig({ updater: { manifest: manifest.trim(), autoCheck: config?.updater?.autoCheck ?? true } }, '更新清单已保存');
  }, [manifest, config, patchConfig]);

  const toggleAutoCheck = useCallback(
    async (value) => {
      await patchConfig({ updater: { manifest: config?.updater?.manifest || '', autoCheck: value } }, value ? '已开启自动检查更新' : '已关闭自动检查更新');
    },
    [config, patchConfig],
  );

  const toggleCloseToTray = useCallback(
    async (value) => {
      await patchConfig({ launcher: { ...(config?.launcher || {}), closeToTray: value } }, value ? '关闭窗口时将最小化到托盘' : '关闭窗口时将退出启动器');
    },
    [config, patchConfig],
  );

  const toggleStartup = useCallback(
    async (value) => {
      try {
        const data = unwrap(await api.app.setStartup(value));
        setStartup(Boolean(data?.enabled));
        notify(data?.enabled ? '已开启开机自启动' : '已关闭开机自启动');
      } catch (err) {
        notify(`设置失败：${err?.message || err}`);
      }
    },
    [notify],
  );

  const updateDownload = useCallback((patch) => {
    setDownload((prev) => {
      const next = { ...prev, ...patch };
      try {
        localStorage.setItem('meow.download-settings', JSON.stringify(next));
      } catch {
        /* storage may be unavailable */
      }
      return next;
    });
  }, []);

  const chooseRoot = useCallback(async () => {
    try {
      const picked = unwrap(await api.dialog.pickDir());
      if (!picked?.dir) return;
      await patchConfig({ game: { ...(config?.game || {}), root: picked.dir } }, '游戏目录已更新');
      await refreshVersions();
      await refreshStorage();
    } catch (err) {
      notify(`选择失败：${err?.message || err}`);
    }
  }, [config, patchConfig, refreshVersions, refreshStorage, notify]);

  const chooseExe = useCallback(async () => {
    try {
      const picked = unwrap(await api.dialog.pickExe());
      if (!picked?.file) return;
      await patchConfig({ game: { ...(config?.game || {}), exe: picked.file } }, '可执行文件已更新');
    } catch (err) {
      notify(`选择失败：${err?.message || err}`);
    }
  }, [config, patchConfig, notify]);

  const rescan = useCallback(async () => {
    try {
      const data = await refreshVersions();
      notify(`已重新扫描：${data?.versions?.length ?? 0} 个版本`);
      await refreshStorage();
    } catch (err) {
      notify(`扫描失败：${err?.message || err}`);
    }
  }, [refreshVersions, refreshStorage, notify]);

  const selectVersion = useCallback(
    async (name) => {
      await patchConfig({ game: { ...(config?.game || {}), lastVersion: name } }, `已切换到 ${name}`);
    },
    [config, patchConfig],
  );

  const startRepair = useCallback(async () => {
    const root = config?.game?.root || versions.root || '';
    if (!root) {
      notify('请先在基础设置里选择游戏目录');
      setTab('general');
      return;
    }
    if (!manifest.trim()) {
      notify('请先在下载设置里填写更新清单地址');
      setTab('download');
      return;
    }
    try {
      const snapshot = unwrap(await api.installer.start({ mode: 'repair', manifestSource: manifest.trim(), targetRoot: root }));
      setInstall(snapshot || { status: 'checking', percent: 0 });
      notify('开始校验并修复游戏文件');
    } catch (err) {
      notify(`修复失败：${err?.message || err}`);
    }
  }, [config, versions.root, manifest, notify]);

  const cancelRepair = useCallback(async () => {
    try {
      unwrap(await api.installer.cancel());
      notify('已请求取消');
    } catch (err) {
      notify(`取消失败：${err?.message || err}`);
    }
  }, [notify]);

  const checkUpdater = useCallback(async () => {
    try {
      const result = unwrap(await api.updater.check(manifest.trim() || undefined));
      setUpdateResult(result || null);
      notify(result?.available ? `发现新版本 ${result.version || ''}` : '当前已是最新版本');
    } catch (err) {
      notify(`检查更新失败：${err?.message || err}`);
    }
  }, [manifest, notify]);

  const openPath = useCallback(
    async (target) => {
      try {
        unwrap(await api.openPath(target));
      } catch (err) {
        notify(`无法打开：${err?.message || err}`);
      }
    },
    [notify],
  );

  const activeInstall = install && ['checking', 'downloading', 'paused', 'verifying', 'repairing', 'cancelling'].includes(install.status);
  const percent = Math.max(0, Math.min(100, Number(install?.percent) || 0));
  const disk = storage?.data || null;
  const gameDisk = storage?.game || null;

  const renderDisk = (entry, title) => {
    const used = entry && entry.total ? (entry.used / entry.total) * 100 : 0;
    return (
      <div className="set-disk" key={title}>
        <div className="set-disk-head">
          <span className="set-disk-title">{title}</span>
          <span className="set-disk-path mono">{entry?.path || '—'}</span>
        </div>
        <div className="set-disk-bar">
          <i style={{ width: `${Math.min(100, Math.max(0, used))}%` }} />
        </div>
        <div className="set-disk-meta">
          <span>已用 {fmtBytes(entry?.used)}</span>
          <span>可用 {fmtBytes(entry?.free)}</span>
          <span>共 {fmtBytes(entry?.total)}</span>
        </div>
      </div>
    );
  };

  return (
    <div className="set-root">
      <div className="set-shell">
        <header className="set-titlebar">
          <div className="set-title">设置</div>
          <div className="set-title-actions">
            <button type="button" className="set-icon-btn set-min" title="最小化" onClick={() => api.window.minimize()} />
            <button type="button" className="set-icon-btn set-close" title="关闭" onClick={() => api.window.close()} />
          </div>
        </header>

        <div className="set-body">
          <nav className="set-nav">
            {TABS.map((item) => (
              <button
                key={item.id}
                type="button"
                className={`set-nav-btn ${tab === item.id ? 'is-active' : ''}`}
                onClick={() => setTab(item.id)}
              >
                {item.label}
              </button>
            ))}
          </nav>

          <section className="set-content">
            {!config && <div className="set-loading">正在读取配置…</div>}

            {config && tab === 'general' && (
              <>
                <h2 className="set-tab-title">基础设置</h2>
                <div className="set-group">
                  <div className="set-group-head">启动器</div>
                  <div className="set-row">
                    <div className="set-row-main">
                      <div className="set-row-title">自动检查更新</div>
                      <div className="set-row-sub">启动时检查启动器与游戏的新版本</div>
                    </div>
                    <button type="button" className={`set-switch ${config?.updater?.autoCheck ? 'is-on' : ''}`} onClick={() => toggleAutoCheck(!config?.updater?.autoCheck)} role="switch" aria-checked={Boolean(config?.updater?.autoCheck)}>
                      <i />
                    </button>
                  </div>
                  <div className="set-row">
                    <div className="set-row-main">
                      <div className="set-row-title">开机自启动</div>
                      <div className="set-row-sub">登录 Windows 后自动启动 MeowLauncher</div>
                    </div>
                    <button type="button" className={`set-switch ${startup ? 'is-on' : ''}`} onClick={() => toggleStartup(!startup)} role="switch" aria-checked={startup}>
                      <i />
                    </button>
                  </div>
                  <div className="set-row">
                    <div className="set-row-main">
                      <div className="set-row-title">关闭窗口时最小化到托盘</div>
                      <div className="set-row-sub">关闭主窗口时继续在后台运行</div>
                    </div>
                    <button type="button" className={`set-switch ${config?.launcher?.closeToTray ? 'is-on' : ''}`} onClick={() => toggleCloseToTray(!config?.launcher?.closeToTray)} role="switch" aria-checked={Boolean(config?.launcher?.closeToTray)}>
                      <i />
                    </button>
                  </div>
                </div>

                <div className="set-group">
                  <div className="set-group-head">游戏</div>
                  <div className="set-row">
                    <div className="set-row-main">
                      <div className="set-row-title">游戏目录</div>
                      <div className="set-row-sub mono">{config?.game?.root || '（未配置）'}</div>
                    </div>
                    <div className="set-row-actions">
                      <button type="button" className="set-btn" onClick={chooseRoot}>
                        选择目录
                      </button>
                      <button type="button" className="set-btn ghost" onClick={() => openPath('game')}>
                        打开
                      </button>
                    </div>
                  </div>
                  <div className="set-row">
                    <div className="set-row-main">
                      <div className="set-row-title">可执行文件</div>
                      <div className="set-row-sub mono">{config?.game?.exe || 'DNF.exe'}</div>
                    </div>
                    <button type="button" className="set-btn" onClick={chooseExe}>
                      选择文件
                    </button>
                  </div>
                  <div className="set-row">
                    <div className="set-row-main">
                      <div className="set-row-title">更新频道</div>
                      <div className="set-row-sub">决定清单与版本命名线</div>
                    </div>
                    <select className="set-select" value={config?.channel || 'beta'} onChange={(event) => patchConfig({ channel: event.target.value }, '更新频道已保存')}>
                      <option value="dev">dev</option>
                      <option value="snapshot">snapshot</option>
                      <option value="beta">beta</option>
                      <option value="stable">stable</option>
                    </select>
                  </div>
                  <div className="set-row">
                    <div className="set-row-main">
                      <div className="set-row-title">启动参数模板</div>
                      <div className="set-row-sub">可用 {'{root} {version} {account} {channel}'}</div>
                    </div>
                    <input
                      className="set-input"
                      defaultValue={config?.game?.args || ''}
                      onBlur={(event) => patchConfig({ game: { ...(config?.game || {}), args: event.target.value } }, '启动参数已保存')}
                    />
                  </div>
                </div>
              </>
            )}

            {config && tab === 'download' && (
              <>
                <h2 className="set-tab-title">下载设置</h2>
                <div className="set-group">
                  <div className="set-group-head">下载</div>
                  <div className="set-row">
                    <div className="set-row-main">
                      <div className="set-row-title">下载模式</div>
                      <div className="set-row-sub">全速下载会占满当前可用带宽</div>
                    </div>
                    <div className="set-segment">
                      <button type="button" className={`set-segment-btn ${download.mode === 'full' ? 'is-active' : ''}`} onClick={() => updateDownload({ mode: 'full' })}>
                        全速下载
                      </button>
                      <button type="button" className={`set-segment-btn ${download.mode === 'limit' ? 'is-active' : ''}`} onClick={() => updateDownload({ mode: 'limit' })}>
                        限速下载
                      </button>
                    </div>
                  </div>
                  <div className="set-row">
                    <div className="set-row-main">
                      <div className="set-row-title">下载速度上限</div>
                      <div className="set-row-sub">限速模式下生效</div>
                    </div>
                    <select className="set-select" value={download.limit} onChange={(event) => updateDownload({ limit: Number(event.target.value), mode: Number(event.target.value) ? 'limit' : 'full' })}>
                      {SPEED_OPTIONS.map((option) => (
                        <option key={option.value} value={option.value}>
                          {option.label}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="set-row">
                    <div className="set-row-main">
                      <div className="set-row-title">自动预下载</div>
                      <div className="set-row-sub">新版本发布后在后台提前下载</div>
                    </div>
                    <button type="button" className={`set-switch ${download.auto ? 'is-on' : ''}`} onClick={() => updateDownload({ auto: !download.auto })} role="switch" aria-checked={download.auto}>
                      <i />
                    </button>
                  </div>
                </div>

                <div className="set-group">
                  <div className="set-group-head">更新清单</div>
                  <div className="set-row column">
                    <input className="set-input wide mono" value={manifest} placeholder="https://…/channel-beta.json 或本地绝对路径" onChange={(event) => setManifest(event.target.value)} onBlur={saveManifest} />
                    <div className="set-row-sub">用于安装、更新与修复游戏；留空时这些操作不可用</div>
                  </div>
                </div>
              </>
            )}

            {config && tab === 'repair' && (
              <>
                <h2 className="set-tab-title">游戏修复</h2>
                <div className="set-group">
                  <div className="set-group-head">启动器自检</div>
                  <div className="set-row">
                    <div className="set-row-main">
                      <div className="set-row-title">运行环境检测</div>
                      <div className="set-row-sub">检查可执行文件、界面资源、数据目录、清单与游戏目录</div>
                    </div>
                    <button type="button" className="set-btn" disabled={checking} onClick={runSelfCheck}>
                      {checking ? '检测中…' : '立即检测'}
                    </button>
                  </div>
                  {checks && (
                    <div className="set-check-list">
                      {checks.items.map((item) => (
                        <div className="set-check-row" key={item.id}>
                          <span className={`set-dot is-${item.status}`} />
                          <span className="set-check-label">{item.label}</span>
                          <span className="set-check-status">{CHECK_LABEL[item.status] || item.status}</span>
                          <span className="set-check-detail mono" title={item.detail}>
                            {item.detail || ''}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <div className="set-group">
                  <div className="set-group-head">游戏修复</div>
                  <div className="set-row">
                    <div className="set-row-main">
                      <div className="set-row-title">如游戏无法正常启动，可尝试修复</div>
                      <div className="set-row-sub">按更新清单重新校验并补齐缺失或损坏的文件</div>
                    </div>
                    <div className="set-row-actions">
                      <button type="button" className="set-btn ghost" onClick={rescan}>
                        重新扫描
                      </button>
                      <button type="button" className="set-btn primary" disabled={activeInstall} onClick={startRepair}>
                        {activeInstall ? '修复中…' : '立即修复'}
                      </button>
                    </div>
                  </div>
                  {activeInstall && (
                    <div className="set-install">
                      <div className="set-install-head">
                        <span>{install.message || '正在校验文件…'}</span>
                        <span className="mono">{percent.toFixed(0)}%</span>
                      </div>
                      <div className="set-progress">
                        <i style={{ width: `${percent}%` }} />
                      </div>
                      <div className="set-install-actions">
                        <button type="button" className="set-btn ghost" onClick={cancelRepair}>
                          取消修复
                        </button>
                      </div>
                    </div>
                  )}
                  <div className="set-row">
                    <div className="set-row-main">
                      <div className="set-row-title">启动器修复</div>
                      <div className="set-row-sub">如启动器功能异常，可运行环境检测并查看日志</div>
                    </div>
                    <div className="set-row-actions">
                      <button type="button" className="set-btn ghost" onClick={() => openPath('logs')}>
                        打开日志目录
                      </button>
                    </div>
                  </div>
                </div>
              </>
            )}

            {config && tab === 'storage' && (
              <>
                <h2 className="set-tab-title">存储</h2>
                {gameDisk ? renderDisk(gameDisk, '游戏所在磁盘') : <div className="set-hint">尚未配置游戏目录，无法统计磁盘占用。</div>}
                {renderDisk(disk, '数据磁盘')}
                <div className="set-group">
                  <div className="set-group-head">目录</div>
                  <div className="set-row">
                    <div className="set-row-main">
                      <div className="set-row-title">客户端</div>
                      <div className="set-row-sub mono">{config?.game?.root || '（未配置游戏目录）'}</div>
                    </div>
                    <button type="button" className="set-btn" onClick={chooseRoot}>
                      选择目录
                    </button>
                  </div>
                  <div className="set-row">
                    <div className="set-row-main">
                      <div className="set-row-title">数据目录</div>
                      <div className="set-row-sub mono">{info?.dataDir || '—'}</div>
                    </div>
                    <button type="button" className="set-btn ghost" onClick={() => openPath('data')}>
                      打开
                    </button>
                  </div>
                  <div className="set-row">
                    <div className="set-row-main">
                      <div className="set-row-title">日志目录</div>
                      <div className="set-row-sub mono">{info?.log?.file ? info.log.file.replace(/[\\/][^\\/]+$/, '') : '—'}</div>
                    </div>
                    <button type="button" className="set-btn ghost" onClick={() => openPath('logs')}>
                      打开
                    </button>
                  </div>
                </div>
                <div className="set-group">
                  <div className="set-group-head">版本</div>
                  <div className="set-row">
                    <div className="set-row-main">
                      <div className="set-row-title">已安装版本</div>
                      <div className="set-row-sub">{versions.list.length} 个版本 · 当前 {config?.game?.lastVersion || versions.list[0]?.name || '—'}</div>
                    </div>
                    <button type="button" className="set-btn" onClick={rescan}>
                      重新扫描
                    </button>
                  </div>
                </div>
              </>
            )}

            {config && tab === 'versions' && (
              <>
                <h2 className="set-tab-title">版本管理</h2>
                <div className="set-group">
                  <div className="set-group-head">游戏根目录</div>
                  <div className="set-row">
                    <div className="set-row-main">
                      <div className="set-row-sub mono">{versions.root || '（未配置）'}</div>
                    </div>
                    <button type="button" className="set-btn" onClick={rescan}>
                      重新扫描
                    </button>
                  </div>
                </div>
                {versions.list.length === 0 && <div className="set-hint">没有发现版本。支持 &lt;root&gt;\versions\&lt;版本名&gt;\version.json 或把客户端本体直接放在 &lt;root&gt; 下。</div>}
                <div className="set-version-list">
                  {versions.list.map((entry) => {
                    const current = entry.name === (config?.game?.lastVersion || versions.list[0]?.name);
                    return (
                      <div className={`set-version-row ${current ? 'is-current' : ''}`} key={entry.name}>
                        <div className="set-version-main">
                          <div className="set-version-name">
                            {entry.version || entry.name}
                            {current && <span className="set-version-tag">当前</span>}
                          </div>
                          <div className="set-version-path mono" title={entry.dir}>
                            {entry.dir}
                          </div>
                        </div>
                        <span className={`set-chip ${entry.verified?.ok ? 'ok' : 'bad'}`}>
                          {entry.verified?.ok ? `可启动 · ${entry.exe}` : (entry.verified?.problems || []).join('；') || '不可用'}
                        </span>
                        <button type="button" className={`set-btn ${current ? 'ghost' : 'primary'}`} onClick={() => selectVersion(entry.name)}>
                          {current ? '使用中' : '切换'}
                        </button>
                      </div>
                    );
                  })}
                </div>
              </>
            )}

            {config && tab === 'about' && (
              <>
                <h2 className="set-tab-title">关于</h2>
                <div className="set-about-logo">
                  <span>MeowLauncher</span>
                  <small>{info?.version || '26.3.0'} {info?.channel ? `· ${info.channel}` : ''}</small>
                </div>
                <div className="set-kv-list">
                  <div className="set-kv"><span>版本</span><span className="mono">{info?.version || '—'}</span></div>
                  <div className="set-kv"><span>代号</span><span>{info?.codename || '—'}</span></div>
                  <div className="set-kv"><span>构建时间</span><span className="mono">{info?.builtAt || '—'}</span></div>
                  <div className="set-kv"><span>Electron / Chrome / Node</span><span className="mono">{[info?.electron, info?.chrome, info?.node].filter(Boolean).join(' / ') || '—'}</span></div>
                  <div className="set-kv"><span>平台</span><span className="mono">{info ? `${info.platform} ${info.arch}` : '—'}</span></div>
                  <div className="set-kv"><span>安装目录</span><span className="mono">{info?.exeDir || '—'}</span></div>
                  <div className="set-kv"><span>数据目录</span><span className="mono">{info?.dataDir || '—'}</span></div>
                  <div className="set-kv"><span>日志文件</span><span className="mono">{info?.log?.file || '—'}</span></div>
                </div>
                <div className="set-group">
                  <div className="set-group-head">更新</div>
                  <div className="set-row">
                    <div className="set-row-main">
                      <div className="set-row-title">启动器版本</div>
                      <div className="set-row-sub">
                        {updateResult ? (updateResult.available ? `发现新版本 ${updateResult.version || ''}` : '当前已是最新版本') : `当前版本 ${info?.version || '—'}`}
                      </div>
                    </div>
                    <button type="button" className="set-btn" onClick={checkUpdater}>
                      检查更新
                    </button>
                  </div>
                </div>
                <div className="set-group">
                  <div className="set-group-head">声明</div>
                  <div className="set-note">
                    MeowLauncher 为自研启动器外壳：界面结构与官方客户端解包结果对照实现，不加载、不执行任何官方客户端代码。官方素材仅用于内部演示对照。
                  </div>
                </div>
              </>
            )}
          </section>
        </div>

        <footer className="set-footer">
          <span className="set-footer-build">
            {info?.displayName || 'MeowLauncher'} · {info?.channel || 'beta'} · 本地存档，不联网
          </span>
          <div className="set-footer-actions">
            <button type="button" className="set-btn ghost" onClick={() => setTab('repair')}>
              检测
            </button>
            <button type="button" className="set-btn primary" onClick={() => api.window.close()}>
              关闭设置
            </button>
          </div>
        </footer>

        {toast && <div className="set-toast">{toast}</div>}
      </div>
    </div>
  );
}
