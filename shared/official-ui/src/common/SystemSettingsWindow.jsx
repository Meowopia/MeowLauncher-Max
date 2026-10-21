import React, { useCallback, useEffect, useMemo, useState } from 'react';
import './system-settings.css';
import { api } from '../api.js';
import iconGameLogo from '../assets/official/launcher/icon-setting-modal-game-logo-vco97LNt.png';
import iconAge16 from '../assets/official/launcher/login-icon-age-16-Pp6KCXxY.png';
import iconFinished from '../assets/official/launcher/icon-finished-CWHQZt1o.png';
import iconArrowRight from '../assets/official/launcher/icon-setting-about-arrow-right-D88d1oqX.png';
import iconDiskSsd from '../assets/official/launcher/icon-disk-ssd-DO-NXs6A.png';
import iconDiskHdd from '../assets/official/launcher/icon-disk-hdd-DD6brO6i.png';
import iconDiskOther from '../assets/official/launcher/icon-disk-other-DMSyMXO9.png';
import iconMove from '../assets/official/launcher/icon-move-CkDNwh7D.png';
import iconDelete from '../assets/official/launcher/icon-system-delete-C1G6lFgj.png';

// P1 official `SystemSettingsWindowConfig` replica: common.html#system-settings,
// 900x680. Structure and strings follow the official SystemSettings chunk
// (index-BH_x3CYZ.js) and its CSS module (index-DNX6JmV9.css):
//   tabs 通用 / 下载和修复 / 存储空间 / 扩展包管理 / 关于（关于 tab 支持 hasUpdate 红点）,
//   .systemSettingsContent padding-right 4px, .barTitle 20px #fcfcfc,
//   .innerItem min-height 80px / padding 8px / margin-left 20px / bg #3a434a14,
//   .tabItem radius 12 active border #ff4c4c, .tagCustom 18/12 #31afd8,
//   .protocolText 12px/1.5 #858585.
// No official code is copied; every string below is a measured literal and the
// interactions are local-only (no network / no game injection).

const TABS = [
  { key: 'common', label: '通用' },
  { key: 'download', label: '下载和修复' },
  { key: 'storage', label: '存储空间' },
  { key: 'downloadCenter', label: '扩展包管理' },
  { key: 'about', label: '关于' },
];

const GAME = {
  name: '地下城与勇士',
  folder: 'D:\\Games\\DNF',
  diskType: 'ssd',
  free: '412.6 GB',
  total: '1.00 TB',
  size: '24.6 GB',
  status: '已安装',
};

const DEFAULT_SETTINGS = {
  autoStartOnBoot: false,
  showMainWindowOnGameExit: false,
  mainWindowCloseAction: 'minimize',
  launchArgs: '',
  autoUpdate: false,
  autoPreDownload: false,
  gameAutoUpdate: true,
  gameAutoPreDownload: false,
  downloadMode: 'full',
  downloadSpeedLimit: '0',
  downloadCenterSpeedLimit: '0',
  outsideGameDownload: false,
};

const STORAGE_KEY = 'meow.system-settings';

function loadSettings() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : null;
    return { ...DEFAULT_SETTINGS, ...(parsed && typeof parsed === 'object' ? parsed : {}) };
  } catch {
    return { ...DEFAULT_SETTINGS };
  }
}

function saveSettings(next) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    /* storage unavailable: keep in-memory only */
  }
}

function Tip({ text, img }) {
  if (!text) return null;
  return (
    <span className="ss-tip-wrap">
      <i className="ss-tip-icon" aria-hidden>?</i>
      <span className={`ss-tip-panel${img ? ' has-img' : ''}`} role="tooltip">
        {img ? <img src={img} alt="" className="ss-tip-img" /> : null}
        {text}
      </span>
    </span>
  );
}

function Switch({ checked, onChange, label }) {
  return (
    <button
      type="button"
      className={`ss-switch${checked ? ' is-on' : ''}`}
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={() => onChange(!checked)}
    >
      <span className="ss-switch-text">{checked ? 'ON' : 'OFF'}</span>
      <span className="ss-switch-knob" />
    </button>
  );
}

function Section({ title, hint, children, className = '' }) {
  return (
    <section className={`ss-section ${className}`.trim()}>
      <h3 className="ss-section-title">{title}</h3>
      {hint ? <p className="ss-section-hint">{hint}</p> : null}
      {children}
    </section>
  );
}

function Row({ label, desc, tip, tipImg, children, className = '' }) {
  return (
    <div className={`ss-row ${className}`.trim()}>
      <div className="ss-row-label">
        <span className="ss-row-text">{label}</span>
        <Tip text={tip} img={tipImg} />
        {desc ? <span className="ss-row-desc">{desc}</span> : null}
      </div>
      <div className="ss-row-control">{children}</div>
    </div>
  );
}

function Select({ value, onChange, children, className = '' }) {
  return (
    <span className={`ss-select${className ? ` ${className}` : ''}`}>
      <select value={value} onChange={(event) => onChange(event.target.value)}>
        {children}
      </select>
      <i className="ss-select-arrow" aria-hidden />
    </span>
  );
}

function TextInput({ value, onChange, placeholder, suffix, className = '' }) {
  return (
    <span className={`ss-input-wrap${className ? ` ${className}` : ''}`}>
      <input type="text" value={value} placeholder={placeholder} onChange={(event) => onChange(event.target.value)} />
      {suffix ? <em className="ss-input-suffix">{suffix}</em> : null}
    </span>
  );
}

function Radio({ checked, onChange, label, children }) {
  return (
    <button
      type="button"
      className={`ss-radio${checked ? ' is-active' : ''}`}
      role="radio"
      aria-checked={checked}
      onClick={() => onChange()}
    >
      <i className="ss-radio-dot" aria-hidden />
      <span className="ss-radio-label">{label}</span>
      {children}
    </button>
  );
}

// Official confirm modal (`pn`, 720x438) reused for repair / uninstall / cache
// deletion; rendered inside the 900x680 common window as a dimmed overlay.
function Dialog({ open, title, children, okText, cancelText, onOk, onCancel, hideFooter = false, width = 720, height = 438 }) {
  if (!open) return null;
  return (
    <div className="ss-dialog-mask" data-testid="ss-dialog">
      <div className="ss-dialog" style={{ width, height }} role="dialog" aria-modal="true" aria-label={title}>
        <div className="ss-dialog-head">
          <span className="ss-dialog-title">{title}</span>
          <button type="button" className="ss-dialog-close" aria-label="关闭" onClick={onCancel}>
            ×
          </button>
        </div>
        <div className="ss-dialog-content">{children}</div>
        {hideFooter ? null : (
          <div className="ss-dialog-footer">
            <button type="button" className="ss-dialog-btn is-cancel" onClick={onCancel}>
              {cancelText || '取消'}
            </button>
            <button type="button" className="ss-dialog-btn is-primary" onClick={onOk}>
              {okText || '确定'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default function SystemSettingsWindow({ notify }) {
  const [active, setActive] = useState(TABS[0].key);
  const [settings, setSettings] = useState(loadSettings);
  useEffect(() => saveSettings(settings), [settings]);
  const patch = useCallback((key, value) => setSettings((prev) => ({ ...prev, [key]: value })), []);
  const toast = useCallback((text) => (notify ? notify(text) : undefined), [notify]);

  return (
    <div className="ss-root">
      <nav className="ss-side">
        {TABS.map((tab) => (
          <button
            key={tab.key}
            type="button"
            className={`ss-tab${tab.key === active ? ' is-active' : ''}`}
            data-tab={tab.key}
            onClick={() => setActive(tab.key)}
          >
            {tab.label}
          </button>
        ))}
      </nav>
      <div className="ss-main">
        {active === 'common' && <CommonTab settings={settings} patch={patch} />}
        {active === 'download' && <DownloadTab settings={settings} patch={patch} toast={toast} />}
        {active === 'storage' && <StorageTab toast={toast} />}
        {active === 'downloadCenter' && <DownloadCenterTab settings={settings} patch={patch} toast={toast} />}
        {active === 'about' && <AboutTab toast={toast} />}
      </div>
    </div>
  );
}

function CommonTab({ settings, patch }) {
  return (
    <div className="ss-pane" data-pane="common">
      <Section title="基础设置">
        <Row label="开机自启动">
          <Switch checked={settings.autoStartOnBoot} onChange={(v) => patch('autoStartOnBoot', v)} label="开机自启动" />
        </Row>
        <Row label="退出游戏时弹出">
          <Switch checked={settings.showMainWindowOnGameExit} onChange={(v) => patch('showMainWindowOnGameExit', v)} label="退出游戏时弹出" />
        </Row>
      </Section>
      <Section title="游戏启动选项" hint="设置后，下次启动游戏将使用此选项">
        <Row label="启动参数">
          <Select value={settings.launchArgs} onChange={(v) => patch('launchArgs', v)} className="is-wide">
            <option value="">无</option>
            <option value="-windowed">-windowed（窗口化）</option>
            <option value="-popupwindow">-popupwindow（无边框窗口）</option>
            <option value="-dx11">-dx11（DirectX 11）</option>
          </Select>
        </Row>
      </Section>
      <Section title="关闭设置">
        <Row label="关闭主窗口时">
          <Select value={settings.mainWindowCloseAction} onChange={(v) => patch('mainWindowCloseAction', v)} className="is-wide">
            <option value="minimize">最小化到系统托盘</option>
            <option value="close">关闭窗口</option>
            <option value="quit">退出启动器</option>
          </Select>
        </Row>
      </Section>
    </div>
  );
}

function DownloadTab({ settings, patch, toast }) {
  const [launcherRepairing, setLauncherRepairing] = useState(false);
  const [gameRepairing, setGameRepairing] = useState(false);
  const [gameStatus, setGameStatus] = useState(GAME.status);
  const [repairDialog, setRepairDialog] = useState(false);

  // Official `vt` handler (index-BH_x3CYZ.js): 立即修复 opens the 720x438
  // 「游戏修复」 confirm whose OK is 快速修复(推荐) and Cancel is 完整修复.
  const runGameRepair = (isFastFix) => {
    setRepairDialog(false);
    setGameRepairing(true);
    setGameStatus(isFastFix ? '快速修复中' : '完整修复中');
    toast(isFastFix ? '正在快速修复游戏文件…（本地演示，未联网）' : '正在完整修复游戏文件…（本地演示，未联网）');
    window.setTimeout(() => {
      setGameRepairing(false);
      setGameStatus('已安装');
      toast(isFastFix ? '快速修复完成' : '完整修复完成');
    }, 1200);
  };
  const repairLauncher = () => {
    setLauncherRepairing(true);
    toast('正在校验启动器文件…（本地演示，未联网）');
    window.setTimeout(() => {
      setLauncherRepairing(false);
      toast('启动器文件校验完成');
    }, 900);
  };

  return (
    <div className="ss-pane" data-pane="download">
      <Section title="启动器更新">
        <Row label="自动更新">
          <Switch checked={settings.autoUpdate} onChange={(v) => patch('autoUpdate', v)} label="自动更新" />
        </Row>
        <Row label="启动器自动预下载" tip="微端游戏无需预下载">
          <Switch checked={settings.autoPreDownload} onChange={(v) => patch('autoPreDownload', v)} label="启动器自动预下载" />
        </Row>
      </Section>
      <Section title="游戏更新">
        <Row label={GAME.name} className="is-game-row">
          <span className="ss-inline-switch">
            <em>自动更新</em>
            <Switch checked={settings.gameAutoUpdate} onChange={(v) => patch('gameAutoUpdate', v)} label="游戏自动更新" />
          </span>
          <span className="ss-inline-switch">
            <em>自动预下载</em>
            <Switch checked={settings.gameAutoPreDownload} onChange={(v) => patch('gameAutoPreDownload', v)} label="游戏自动预下载" />
          </span>
        </Row>
      </Section>
      <Section title="下载速度">
        <Row label="下载模式">
          <Select value={settings.downloadMode} onChange={(v) => patch('downloadMode', v)} className="is-wide">
            <option value="full">全速下载</option>
            <option value="limit">限速下载</option>
          </Select>
        </Row>
        <Row label="下载速度上限" desc="不填写视为全速下载">
          <TextInput
            value={settings.downloadSpeedLimit}
            onChange={(v) => patch('downloadSpeedLimit', v.replace(/[^\d.]/g, ''))}
            placeholder="0"
            suffix="MB/s"
            className={settings.downloadMode === 'limit' ? '' : 'is-disabled'}
          />
        </Row>
      </Section>
      <Section title="游戏修复" hint="如游戏无法正常启动，请尝试进行文件校验与修复">
        <div className="ss-repair-row">
          <div className="ss-repair-info">
            <span className="ss-repair-name">{GAME.name}</span>
            <span className={`ss-repair-status${gameRepairing ? ' is-busy' : ''}`}>{gameStatus}</span>
          </div>
          <button
            type="button"
            className="ss-btn is-primary"
            data-testid="ss-repair-game"
            disabled={gameRepairing}
            onClick={() => setRepairDialog(true)}
          >
            {gameRepairing ? '修复中…' : '立即修复'}
          </button>
        </div>
      </Section>
      <Section title="启动器修复" hint="如启动器功能异常，请尝试进行启动器文件校验">
        <div className="ss-repair-row">
          <div className="ss-repair-info">
            <span className="ss-repair-name">MeowLauncher</span>
            <span className="ss-repair-status">正常</span>
          </div>
          <button type="button" className="ss-btn" disabled={launcherRepairing} onClick={repairLauncher}>
            {launcherRepairing ? '修复中…' : '立即修复'}
          </button>
        </div>
      </Section>
      <Dialog
        open={repairDialog}
        title="游戏修复"
        okText="快速修复(推荐)"
        cancelText="完整修复"
        onOk={() => runGameRepair(true)}
        onCancel={() => runGameRepair(false)}
      >
        <p className="ss-dialog-text">
          如果游戏启动遇到问题，建议先尝试快速修复。若快速修复仍无法正常启动，再尝试完整修复。完整修复流程耗费时间更长
        </p>
      </Dialog>
    </div>
  );
}

const DISK_ICONS = { ssd: iconDiskSsd, hdd: iconDiskHdd, other: iconDiskOther };
const DISK_LABELS = { ssd: 'SSD', hdd: 'HDD', other: '其他' };

function GameStorageCard({ toast, onUninstall }) {
  const openFolder = () => {
    if (api && api.openPath) api.openPath('game').catch(() => toast('无法打开游戏目录，请检查游戏安装路径。'));
  };
  return (
    <div className="ss-game-card">
      <div className="ss-game-head">
        <span className="ss-game-icon" aria-hidden />
        <div className="ss-game-title">
          <strong>{GAME.name}</strong>
          <span className="ss-game-path">{GAME.folder}</span>
        </div>
        <span className="ss-game-size">{GAME.size}</span>
      </div>
      <div className="ss-disk-line">
        <img className="ss-disk-icon" src={DISK_ICONS[GAME.diskType]} alt="" />
        <span className="ss-disk-type">{DISK_LABELS[GAME.diskType]}</span>
        <span className="ss-disk-free">剩余 {GAME.free} / 总大小 {GAME.total}</span>
        <span className="ss-game-status">{GAME.status}</span>
      </div>
      <div className="ss-game-actions">
        <button type="button" className="ss-btn is-ghost" onClick={openFolder}>
          前往目录
        </button>
        <button
          type="button"
          className="ss-btn is-ghost"
          onClick={() => {
            api.window.openCommon('game-migration').catch(() => toast('迁移窗口打开失败，请稍后重试'));
          }}
        >
          <img src={iconMove} alt="" className="ss-btn-icon" />
          迁移
        </button>
        <button type="button" className="ss-btn is-ghost" data-testid="ss-uninstall-game" onClick={onUninstall}>
          卸载
        </button>
        <button type="button" className="ss-btn is-ghost is-danger" onClick={() => toast('删除功能需接入官方安装器，本地演示暂不可用')}>
          <img src={iconDelete} alt="" className="ss-btn-icon" />
          删除
        </button>
      </div>
    </div>
  );
}

function StorageTab({ toast }) {
  const [uninstallDialog, setUninstallDialog] = useState(false);
  const [cacheDialog, setCacheDialog] = useState(false);
  return (
    <div className="ss-pane" data-pane="storage">
      <Section title="已安装游戏">
        <GameStorageCard toast={toast} onUninstall={() => setUninstallDialog(true)} />
      </Section>
      <Section title="预下载缓存">
        <div className="ss-empty">
          <span className="ss-empty-text">暂无内容</span>
        </div>
      </Section>
      <div className="ss-storage-footer">
        <span className="ss-storage-hint">删除预下载缓存文件不会影响已安装的游戏</span>
        <button type="button" className="ss-btn is-ghost is-danger" onClick={() => setCacheDialog(true)}>
          删除预下载缓存文件
        </button>
      </div>
      <Dialog
        open={uninstallDialog}
        title="提示"
        okText="确认卸载"
        cancelText="取消"
        onOk={() => {
          setUninstallDialog(false);
          toast('卸载需要调用官方安装器，本地演示暂不可用');
        }}
        onCancel={() => setUninstallDialog(false)}
      >
        <p className="ss-dialog-text">卸载后将需要重新下载，确认卸载{GAME.name}吗？</p>
      </Dialog>
      <Dialog
        open={cacheDialog}
        title="删除预下载缓存文件"
        okText="确定删除"
        cancelText="暂停并删除"
        onOk={() => {
          setCacheDialog(false);
          toast('已删除预下载缓存文件（本地演示）');
        }}
        onCancel={() => {
          setCacheDialog(false);
          toast('预下载进度清零，可能需要重新下载。');
        }}
      >
        <p className="ss-dialog-text">将为您删除已下载的预下载资源（0 MB）。预下载进度清零，可能需要重新下载。确认删除吗？</p>
      </Dialog>
    </div>
  );
}

function DownloadCenterTab({ settings, patch, toast }) {
  const [deleteDialog, setDeleteDialog] = useState(false);
  return (
    <div className="ss-pane" data-pane="download-center">
      <Section title="下载队列">
        <div className="ss-empty">
          <span className="ss-empty-text">暂无下载内容</span>
        </div>
        <p className="ss-section-hint">下载中心服务暂不可用，请稍后再试</p>
      </Section>
      <Section title="已下载">
        <div className="ss-empty">
          <span className="ss-empty-text">暂无内容</span>
        </div>
      </Section>
      <Section title="扩展包资源列表" hint="鼠标按住列表拖拽调整下载优先级，排在上面的优先下载">
        <Row label="游戏版本" className="is-plain-row">
          <span className="ss-muted-text">26.2.0</span>
        </Row>
        <div className="ss-empty">
          <span className="ss-empty-text">暂无内容</span>
        </div>
        <div className="ss-inline-actions">
          <button type="button" className="ss-btn is-ghost" disabled>
            加入下载
          </button>
          <button type="button" className="ss-btn is-ghost" onClick={() => setDeleteDialog(true)}>
            <img src={iconDelete} alt="" className="ss-btn-icon" />
            删除扩展资源包
          </button>
        </div>
      </Section>
      <Section title="扩展包下载速度">
        <Row label="下载速度上限" desc="不填写视为全速下载">
          <TextInput
            value={settings.downloadCenterSpeedLimit}
            onChange={(v) => patch('downloadCenterSpeedLimit', v.replace(/[^\d.]/g, ''))}
            placeholder="0"
            suffix="MB/s"
          />
        </Row>
        <Row label="游戏外" tip="游戏中，扩展包下载速度默认为 5M，可自行调整">
          <Switch
            checked={settings.outsideGameDownload}
            onChange={(v) => patch('outsideGameDownload', v)}
            label="游戏外"
          />
        </Row>
      </Section>
      <Dialog
        open={deleteDialog}
        title="提示"
        okText="确定"
        cancelText="取消"
        onOk={() => {
          setDeleteDialog(false);
          toast('已删除扩展资源包（本地演示）');
        }}
        onCancel={() => setDeleteDialog(false)}
      >
        <p className="ss-dialog-text">
          将删除已下载的扩展资源文件，进入游戏后可能需要重新按需下载。确认删除【{GAME.name}】吗？
        </p>
      </Dialog>
    </div>
  );
}

const UPDATE_LOG_URL =
  'data:text/html;charset=utf-8,' +
  encodeURIComponent(
    '<!doctype html><meta charset="utf-8"><title>更新日志</title>' +
      '<style>body{background:#16161a;color:#eee;font:14px/1.8 "Microsoft YaHei";padding:32px}h1{font-size:20px}</style>' +
      '<h1>MeowLauncher Beta · 26.3-snapshot-1 更新日志</h1>' +
      '<p>1. 大厅首屏对齐官方实机（Banner 轮播 / 四页签 / 收藏栏 / 音量 / 区服选择）。</p>' +
      '<p>2. 安装器按官方 setup_cn.xml 重做 CN 皮肤。</p>' +
      '<p>3. 登录窗补音量控件与 16+ 适龄徽标；大厅新增官方 2D 桌宠入口。</p>',
  );

function AboutTab({ toast }) {
  const [checking, setChecking] = useState(false);
  const [checked, setChecked] = useState(false);
  const [hasUpdate, setHasUpdate] = useState(false);
  const latestVersion = '26.3-snapshot-1';
  const updateVersion = '待更新源提供';

  const checkUpdate = async () => {
    setChecking(true); setChecked(false); setHasUpdate(false);
    try {
      const result = await api.updater.check();
      if (!result?.ok) throw new Error(result?.error?.message || '更新检查失败');
      const data = result.data || {};
      if (!data.configured) { toast('尚未配置启动器更新源'); return; }
      setChecked(true); setHasUpdate(Boolean(data.hasUpdate));
      toast(data.hasUpdate ? `发现新版本：${data.latest}` : '当前更新源没有新版本');
    } catch (error) { toast(error.message || '更新检查失败'); }
    finally { setChecking(false); }
  };
  const openLogs = () => {
    if (api && api.openPath) api.openPath('logs').catch(() => toast('日志目录尚未生成，请先启动一次游戏客户端'));
  };
  const openUpdateLog = () => {
    api.window.openBrowser(UPDATE_LOG_URL).catch(() => toast('更新日志打开失败，请稍后重试'));
  };

  return (
    <div className="ss-pane" data-pane="about">
      <div className="ss-about-head">
        <img className="ss-about-logo" src={iconGameLogo} alt="" />
        <div className="ss-about-version">
          <span>当前启动器版本：{latestVersion}</span>
          <button type="button" className="ss-btn" data-testid="ss-check-update" disabled={checking} onClick={checkUpdate}>
            {checking ? '检查中…' : checked ? '重新检查' : '检查更新'}
          </button>
        </div>
        {checked && !hasUpdate ? (
          <span className="ss-about-latest">
            <img src={iconFinished} alt="" />
            当前已是最新版本！
          </span>
        ) : null}
      </div>
      {hasUpdate ? (
        <div className="ss-about-update" data-testid="ss-about-update">
          <span className="ss-about-update-version">新版本：{updateVersion}</span>
          <span className="ss-about-update-hint">更新包已下载完成</span>
          <div className="ss-about-update-actions">
            <button type="button" className="ss-btn is-primary" onClick={() => toast('正在重启新版本…（本地演示）')}>
              立即更新
            </button>
            <button type="button" className="ss-about-link" onClick={openUpdateLog}>
              查看更新日志
              <img src={iconArrowRight} alt="" />
            </button>
          </div>
        </div>
      ) : (
        <div className="ss-about-grid">
          <div className="ss-about-item">
            <span className="ss-about-label">查看客户端日志目录</span>
            <p className="ss-about-hint">日志目录尚未生成，请先启动一次游戏客户端；打开客户端日志目录失败，请检查客户端安装路径。</p>
            <button type="button" className="ss-about-link" onClick={openLogs}>
              打开客户端日志目录
              <img src={iconArrowRight} alt="" />
            </button>
            <button type="button" className="ss-about-link" onClick={openUpdateLog}>
              查看更新日志
              <img src={iconArrowRight} alt="" />
            </button>
          </div>
          <div className="ss-about-item is-age">
            <span className="ss-about-label">适龄提示</span>
            <img className="ss-age-icon" src={iconAge16} alt="16+" />
            <p className="ss-about-hint">用户已阅读并同意:</p>
            <p className="ss-protocol">
              本启动器为本地演示程序，不加载、不执行任何官方客户端代码；界面按官方启动器结构复刻，素材仅用于界面还原演示。
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
