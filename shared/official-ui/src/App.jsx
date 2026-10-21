import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import TitleBar from './components/TitleBar.jsx';
import OfficialBackground from './components/OfficialBackground.jsx';
import NewsPanel from './components/NewsPanel.jsx';
import LaunchBlock from './components/LaunchBlock.jsx';
import CollectionRail from './components/CollectionRail.jsx';
import RegionSelectModal from './components/RegionSelectModal.jsx';
import {
  FixConfirmModal,
  FixModeSelectModal,
  LocateGameModal,
  GameInfoModal,
  GameConfirmModal,
  GameAgreementModal,
  GameErrorModal,
  GameUpgradeModal,
  AutoUpdateModal,
  AutoPreDownloadModal,
  DownloadErrGameRunningModal,
  InstallPathModal,
  SsdWarningModal,
} from './components/GameModals.jsx';
import LogsModal from './components/LogsModal.jsx';
import LoginPage from './components/LoginPage.jsx';
import Toast from './components/Toast.jsx';
import Toolbox from './components/Toolbox.jsx';
import { api, unwrap, hasBridge } from './api.js';
import { AGREEMENTS } from './agreements.js';
import bgImage from './assets/official/seasonal/lobby-1600x910.jpg';
import launchBg from './assets/official/button-bottom-right-bg-C_bPzHtD.png';
import iconToolboxMenuCdk from './assets/official/launcher/toolbox/icon-toolbox-menu-cdk-2gjr3gVr.png';
import iconToolboxMenuCloudgame from './assets/official/launcher/toolbox/icon-toolbox-menu-cloudgame-DPr0yvAY.png';
import iconToolboxMenuCreative from './assets/official/launcher/toolbox/icon-toolbox-menu-creative-qxcPpybV.png';
import iconToolboxMenuDnfhelper from './assets/official/launcher/toolbox/icon-toolbox-menu-dnfhelper-CGrOZ-A3.png';
import iconToolboxMenuFeedback from './assets/official/launcher/toolbox/icon-toolbox-menu-feedback-CJiuEhI3.png';
import iconToolboxMenuPet from './assets/official/launcher/toolbox/icon-toolbox-menu-pet-BcLocj4z.png';
import iconToolboxMenuTool from './assets/official/launcher/toolbox/icon-toolbox-menu-tool-DuO_wWLx.png';
import iconToolboxMenuWechat from './assets/official/launcher/toolbox/icon-toolbox-menu-wechat-BAM6GeI4.png';
import petReadyImage from './assets/official/launcher/icon-2D-pet-Co6gWQF2.png';

// Server cards kept in sync with the MeowLauncher 0.7.x server list. The official
// 区服选择 dialog (`Fh` in index-kfNzPbLj.js) groups maples by 大区 (zoneId) and
// draws each server with the `Lt` status pill (流畅/忙碌/爆满/维护), so the demo
// data mirrors that shape: zone key + server state + optional recommended badge.
export const MAPLE_ZONES = [
  { key: '1', label: '跨区1' },
  { key: '2', label: '跨区2' },
  { key: '3', label: '跨区3' },
];

export const SERVERS = [
  { id: '86s4a12', zoneId: '1', name: '86S4A12', state: 'smooth', tip: '推荐' },
  { id: '86s4a21', zoneId: '1', name: '86S4A21', state: 'busy' },
  { id: '95s5a9', zoneId: '1', name: '95S5A9', state: 'full' },
  { id: '115us', zoneId: '2', name: '115US', state: 'maintained' },
  { id: '115cn', zoneId: '2', name: '115CN', state: 'smooth', tip: '推荐' },
  { id: '115kr', zoneId: '2', name: '115KR', state: 'busy' },
  { id: '115tw', zoneId: '3', name: '115TW', state: 'smooth' },
  { id: '115jp', zoneId: '3', name: '115JP', state: 'busy' },
];

// Official top-bar service icon opens this customer-service page in the official
// multi-tab Browser window (`index-UfOIYXJv.js` @≈230900 onClick URL).
export const OFFICIAL_SERVICE_URL =
  'https://kf.qq.com/newgames/inpc/dnf/app/index.html?hcfrom=WeGame.helper#/app/home/index.html?ADTAG=cop.innercop.wegame&e_code=545702';

// Official lobby news list: the server config tags every row with one of
// 综合/新闻/公告/活动 (the tab strip filters on it). The demo keeps local rows
// in the official shape — short title + right-aligned M/D date — but the copy is
// MeowLauncher's own (no official announcement text is shipped).
const NEWS = [
  { tag: '公告', title: '10月17日 5点30分停机更新公告', date: '10/17', fresh: true },
  { tag: '新闻', title: '梅尔文：金秋版本攻坚模式及竞逐赛前瞻', date: '10/16', fresh: true },
  { tag: '新闻', title: '金秋版本攻略指引，完成教学领 30 天黑钻', date: '10/15' },
  { tag: '公告', title: '26w42a 快照频道开放，可在设置中切换更新频道', date: '10/15' },
  { tag: '活动', title: '回归玩家专属加速活动开启，材料掉率提升', date: '10/14' },
  { tag: '新闻', title: 'MeowLauncher Beta · 26.3-snapshot-1：大厅界面结构对照官方 1.0.0.34', date: '10/14' },
];

// Official lobby toolbox quick entries. The official build resolves labels and
// icon URLs from its server quick-link config; this demo build ships the icon set
// unpacked from the official client and uses the documented `items` adapter
// contract (id / label / iconUrl / isNew). Only the entries that map to a window
// this launcher really implements are wired; the rest report a demo notice.
const TOOLBOX_ITEMS = [
  { id: 'cloud-game', label: '云游戏', iconUrl: iconToolboxMenuCloudgame },
  { id: 'creative', label: '创意工坊', iconUrl: iconToolboxMenuCreative },
  { id: 'pet', label: '宠物', iconUrl: iconToolboxMenuPet },
  { id: 'dnfhelper', label: 'DNF助手', iconUrl: iconToolboxMenuDnfhelper },
  { id: 'feedback', label: '问题反馈', iconUrl: iconToolboxMenuFeedback },
  { id: 'tool', label: '工具箱', iconUrl: iconToolboxMenuTool },
  { id: 'wechat', label: '微信', iconUrl: iconToolboxMenuWechat },
  { id: 'cdk', label: 'CDK兑换', iconUrl: iconToolboxMenuCdk },
];

function toMessage(err) {
  return (err && err.message) || String(err || '未知错误');
}

// Official launcher renders news details in its 1601x910 multi-tab Browser
// window. The demo build has no network access, so the tab loads this local
// data: URL page (same window, toolbar, tabs and hover states as the official UI).
function newsPageHtml(item) {
  const escape = (text) =>
    String(text || '').replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
  if (item.body) {
    const own = `<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><title>${escape(item.title)}</title></head><body style="margin:0;padding:64px 48px;background:#131315;color:#e8e8ec;font:15px/1.9 'Microsoft YaHei',sans-serif"><p style="color:#9c99a3">${escape(item.tag)} · ${escape(item.date)}</p><h1 style="font-size:28px">${escape(item.title)}</h1><p>${escape(item.body)}</p></body></html>`;
    return `data:text/html;charset=utf-8,${encodeURIComponent(own)}`;
  }
  const html = `<!doctype html><html lang="zh-CN"><head><meta charset="utf-8" /><title>${escape(item.title)}</title></head>
<body style="margin:0;background:#0f1114;color:#e8ecef;font-family:'Microsoft YaHei',system-ui,sans-serif">
<div style="max-width:920px;margin:0 auto;padding:64px 40px">
<div style="display:flex;align-items:center;gap:12px;color:#a7a1ab;font-size:13px">
<span style="padding:2px 8px;border-radius:4px;background:rgba(237,56,63,.16);color:#ff6b6b">${escape(item.tag)}</span>
<span>${escape(item.date)}</span></div>
<h1 style="margin:24px 0 16px;font-size:30px;line-height:1.4">${escape(item.title)}</h1>
<p style="color:#a7a1ab;font-size:15px;line-height:1.9">这是由 MeowLauncher 内置浏览器打开的本地演示公告页（不联网获取）。官方 Browser 窗口为 1601×910 多标签浏览器，单击大厅公告即按官方交互在独立窗口中打开详情页。</p>
<p style="color:#666e75;font-size:13px;line-height:1.9;margin-top:40px">本启动器不加载、不执行任何官方客户端代码。页面内容为本地演示数据。</p>
</div></body></html>`;
  return `data:text/html;charset=utf-8,${encodeURIComponent(html)}`;
}

const STYLE = {
  '--bg-image': `url(${bgImage})`,
  '--launch-bg': `url(${launchBg})`,
};

// Official resolution-tip persistence keys (`Pg()` in index-UfOIYXJv.js uses
// electronStore ScreenSizeTooSmallTip / DisplayResolutionChangedTip; the demo
// keeps the same two "不再提示" flags in localStorage).
const RES_TIP_STORAGE = {
  mini: 'meow.screen-size-too-small',
  changed: 'meow.display-resolution-changed',
};

// Official auto-update / pre-download suggestion persistence (`hp` / `Sp` use
// electronStore AutoUpdateEnabled / AutoPreDownloadEnabled plus a "不再提醒" flag
// each); the demo keeps the same four flags in localStorage (round 22).
const UPDATE_PROMPT_STORAGE = {
  autoUpdate: 'meow.auto-update',
  autoUpdateNoRemind: 'meow.auto-update-noremind',
  preDownload: 'meow.auto-predownload',
  preDownloadNoRemind: 'meow.auto-predownload-noremind',
};

const writeFlag = (key, on) => {
  try {
    window.localStorage.setItem(key, on ? '1' : '0');
  } catch {
    /* localStorage unavailable: the prompt stays session-local */
  }
};

const readFlag = (key) => {
  try {
    return window.localStorage.getItem(key) === '1';
  } catch {
    return false;
  }
};

// Official `agreement_checked` equivalent for the lobby StartGame gate (`Nr`):
// the official client persists the accepted-agreement state and renders the 352px
// agreement strip only while it is unchecked (round 21).
const GAME_AGREEMENT_STORAGE_KEY = 'meow.game-agreement-checked';

const readGameAgreement = () => {
  try {
    return window.localStorage.getItem(GAME_AGREEMENT_STORAGE_KEY) === '1';
  } catch {
    return false;
  }
};

const persistGameAgreement = (checked) => {
  try {
    window.localStorage.setItem(GAME_AGREEMENT_STORAGE_KEY, checked ? '1' : '0');
  } catch {
    /* localStorage unavailable: the gate stays session-local */
  }
};

// Official top bar account wrapper (demo account; the real launcher reads it from
// the QQ/WeChat login channel). Official avatar artwork is not shipped with the
// client, so the official default user avatar (`icon-default-user-avatar`) is used.
// Account display comes only from the authenticated main-process identity.
const MAX_ZONES = [{key: 'max', label: 'Meowopia'}];
const MAX_SERVERS = ['86S4A12', '86S4A21', '95S5A9', '115US', '115CN', '115KR'].map(name => ({id: name.toLowerCase(), zoneId: 'max', name, state: 'maintained'}));
const MAX_NEWS = [
  {tag: '公告', title: 'MeowLauncher Max 首版开发：沿用官版启动器布局', date: '10/18', body: '登录页、大厅、设置与区服选择沿用现有官版底板，替换为 MRAD 品牌与自有账号入口。'},
  {tag: '新闻', title: 'Meowopia 账号支持登录 ID、UID 与邮箱', date: '10/18', body: '账号通过 mrad.meowopia.com 自有账号服务认证，注册与找回可从登录页打开官网。'},
  {tag: '公告', title: '六版本接入联调中，开放状态以服务端为准', date: '10/18', body: '86S4A12、86S4A21、95S5A9、115US、115CN、115KR 正在逐版本接入。平台登录不代表游戏入场已经验收。'},
];

export default function App() {
  const [info, setInfo] = useState(null);
  const [config, setConfig] = useState(null);
  const [platformAccount, setPlatformAccount] = useState(null);
  const betaLoginEpoch=useRef(0);
  const isMax = info?.edition === 'max';
  const serverList = isMax ? MAX_SERVERS : SERVERS;
  const zoneList = isMax ? MAX_ZONES : MAPLE_ZONES;
  const [versions, setVersions] = useState({ root: '', list: [] });
  const [game, setGame] = useState({ running: false, pid: null, version: '' });
  const [progress, setProgress] = useState({ percent: 0, text: '' });
  const [modal, setModal] = useState(null);
  const [toasts, setToasts] = useState([]);
  const [busy, setBusy] = useState(false);
  // Official 区服选择 dialog (`Fh`): the selection stays null until the user
  // confirms a maple in the 880x660 dialog, so the bottom pill keeps the default
  // 区服选择 label exactly like the official lobby screenshot.
  const [mapleSelection, setMapleSelection] = useState(null);
  const [mapleOpen, setMapleOpen] = useState(false);
  const [mapleZoneKey, setMapleZoneKey] = useState(MAPLE_ZONES[0].key);
  const [mapleDraftId, setMapleDraftId] = useState(null);
  // Official lobby collection rail (`collectionBox`): expanded by default while the
  // account has saved characters; collapsing it moves the news panel and the top
  // bar logo back to left 32 (`operations.showCollection` / `topBarLogo.showCollection`).
  const collectionExpanded = true;
  const [clientEdition, setClientEdition] = useState(() => {
    try { return localStorage.getItem('meow.client.edition') === 'full' ? 'full' : 'fast'; } catch { return 'fast'; }
  });
  const [install, setInstall] = useState({ status: 'idle', mode: '', percent: 0, running: false });
  // Official launcher starts on the login screen; the lobby is only reachable
  // after "logging in" (local demo login, no Tencent service is contacted).
  const [phase, setPhase] = useState('login');
  const [quitDialog, setQuitDialog] = useState(null);
  const [resTip, setResTip] = useState(null);
  // Official lobby game setting popover + its 720x438 dialogs (round 20).
  const [gameModal, setGameModal] = useState(null);
  const [gameUpdateStatus, setGameUpdateStatus] = useState('');
  // Official StartGame agreement gate (`Nr` strip + `gameAgreementModal`, round 21).
  const [gameAgreementChecked, setGameAgreementChecked] = useState(readGameAgreement);
  // Official installLocation dialog chain (round 23): 720x438 `gamePathModal` plus
  // the 600x323 `ssdWarningModal` raised when the chosen folder is not on an SSD.
  const [ssdWarning, setSsdWarning] = useState(null);
  const gameModalRef = useRef(null);
  const toastId = useRef(0);

  const pushToast = useCallback((text, kind = 'info') => {
    const id = ++toastId.current;
    // A completed operation replaces the previous transient notice; do not
    // stack debug/lifecycle messages across the official lobby artwork.
    setToasts([{ id, text, kind }]);
    window.setTimeout(() => setToasts((list) => list.filter((t) => t.id !== id)), 3800);
  }, []);

  const listVersions = useCallback(async () => {
    const data = unwrap(await api.games.list());
    setVersions({ root: data?.root || '', list: data?.versions || [] });
    return data;
  }, []);

  const refreshStatus = useCallback(async () => {
    const status = unwrap(await api.games.status());
    setGame({
      running: Boolean(status?.running),
      pid: status?.pid ?? null,
      version: status?.version || '',
    });
    return status;
  }, []);

  const refreshInfoConfig = useCallback(async () => {
    const [i, c] = await Promise.all([api.info(), api.config.get()]);
    setInfo(unwrap(i));
    setConfig(unwrap(c));
  }, []);

  useEffect(() => {
    let alive = true;
    (async () => {
      try {
        await refreshInfoConfig();
        if (!alive) return;
        await Promise.all([listVersions(), refreshStatus()]);
      } catch (err) {
        if (alive) pushToast(`初始化失败：${toMessage(err)}`, 'err');
      }
    })();
    return () => {
      alive = false;
    };
  }, [refreshInfoConfig, listVersions, refreshStatus, pushToast]);

  // game:status polling (IPC events are a later milestone; polling keeps the shell honest)
  useEffect(() => {
    const timer = window.setInterval(() => refreshStatus().catch(() => {}), 2500);
    return () => window.clearInterval(timer);
  }, [refreshStatus]);

  useEffect(() => {
    if (!hasBridge) pushToast('预览模式：未检测到启动器桥接，数据为演示数据', 'info');
  }, [pushToast]);

  // Official resolution dialogs (`Pg()` in index-UfOIYXJv.js): the main process
  // pushes screen-size-too-small / display-resolution-changed (see
  // WindowManager.watchScreenChanges) and the renderer owns the 720x438 modal.
  // 不再提示 persists per kind; 确定 only closes for this occurrence.
  useEffect(() => {
    const offMini = api.screen.onSizeTooSmall((payload) => {
      if (readFlag(RES_TIP_STORAGE.mini)) return;
      setResTip({ kind: 'mini', width: Number(payload?.width) || 1024, height: Number(payload?.height) || 576 });
    });
    const offChanged = api.screen.onResolutionChanged((payload) => {
      if (readFlag(RES_TIP_STORAGE.changed)) return;
      setResTip((current) =>
        current || {
          kind: 'changed',
          width: Number(payload?.width) || 1024,
          height: Number(payload?.height) || 576,
        },
      );
    });
    return () => {
      offMini?.();
      offChanged?.();
    };
  }, []);

  // 26.2.0 — installer progress/lifecycle pushed from the main process.
  useEffect(() => {
    const off = api.events.on((event) => {
      if (!event || !event.payload) return;
      if (event.type === 'state') {
        setInstall(event.payload);
        return;
      }
      // P3 — game lifecycle pushed from the main process (official game:start contract).
      if (event.type === 'game:starting') {
        setBusy(true);
        setProgress({ percent: 12, text: '正在启动游戏…' });
        return;
      }
      if (event.type === 'game:started') {
        setBusy(false);
        setProgress({ percent: 100, text: '游戏已启动' });
        setGame({ running: true, pid: event.payload.gamePid ?? event.payload.pid ?? null, version: event.payload.version || '' });
        pushToast(`已启动 ${event.payload.version || ''}`, 'ok');
        return;
      }
      if (event.type === 'game:exit') {
        setBusy(false);
        setProgress({ percent: 0, text: '' });
        setGame({ running: false, pid: null, version: '' });
        refreshStatus().catch(() => {});
        pushToast(event.payload.error ? `游戏启动失败：${event.payload.error}` : '游戏已退出', event.payload.error ? 'err' : 'info');
        return;
      }
      if (event.type === 'install:done' || event.type === 'repair:done') {
        const result = event.payload;
        const fixed = result.stats ? result.stats.fixed : 0;
        pushToast(event.type === 'repair:done' ? `修复完成：修复 ${fixed} 个文件` : `安装完成：${result.version}`, 'ok');
        refreshInfoConfig().catch(() => {});
        listVersions().catch(() => {});
        return;
      }
      if (event.type === 'install:error') pushToast(`安装失败：${event.payload.message || ''}`, 'err');
      if (event.type === 'config:changed') {
        // Saved from the standalone settings window: re-read config/versions.
        refreshInfoConfig().catch(() => {});
        listVersions().catch(() => {});
        return;
      }
    });
    return off;
  }, [pushToast, refreshInfoConfig, listVersions]);

  // Official launcher opens settings in a dedicated 720x806 window (common.html).
  const openSettings = useCallback(
    (tab = 'general') => {
      api.window
        .openSettings(tab)
        .then((res) => {
          if (res && res.ok === false) pushToast(`无法打开设置：${res.error?.message || '未知错误'}`, 'err');
        })
        .catch((err) => pushToast(`无法打开设置：${toMessage(err)}`, 'err'));
    },
    [pushToast],
  );

  // Official launcher opens help / message center / feedback in common.html
  // windows (900x680 / 720x750 frameless).
  const openCommon = useCallback(
    (type) => {
      api.window
        .openCommon(type)
        .then((res) => {
          if (res && res.ok === false) pushToast(`无法打开窗口：${res.error?.message || '未知错误'}`, 'err');
        })
        .catch((err) => pushToast(`无法打开窗口：${toMessage(err)}`, 'err'));
    },
    [pushToast],
  );

  // Official launcher opens news detail links in the 1601x910 Browser window.
  const openNews = useCallback(
    (item) => {
      api.window
        .openBrowser(newsPageHtml(item || {}))
        .then((res) => {
          if (res && res.ok === false) pushToast(`无法打开浏览器：${res.error?.message || '未知错误'}`, 'err');
        })
        .catch((err) => pushToast(`无法打开浏览器：${toMessage(err)}`, 'err'));
    },
    [pushToast],
  );

  // Official lobby toolbox (`.toolboxWrapper`): the entries the demo set maps
  // to a window this launcher really implements stay live, the other official
  // service entries report a demo notice instead of faking a feature.
  const handleToolboxActivate = useCallback(
    (id) => {
      if (id === 'feedback') {
        openCommon('feedback');
        return;
      }
      if (id === 'dnfhelper') {
        openCommon('helper');
        return;
      }
      const item = TOOLBOX_ITEMS.find((entry) => entry.id === id);
      pushToast(`${item ? item.label : id}：官方快捷入口演示，当前启动器未接入该服务`, 'info');
    },
    [openCommon, pushToast],
  );

  const selectedVersion = useMemo(() => {
    if (!versions.list.length) return null;
    const wanted = config?.game?.lastVersion;
    return versions.list.find((v) => v.name === wanted) || versions.list[0];
  }, [versions, config]);

  // Official 区服选择 dialog handlers (component `Fh`, index-kfNzPbLj.js): open
  // seeds the current zone + selection, switching 大区 clears the draft server
  // (official radio group re-initialises the first maple of the chosen zone), and
  // confirm only commits when a server is selected.
  const openMaplePicker = useCallback(() => {
    const zoneKey = mapleSelection ? String(mapleSelection.zoneId) : zoneList[0].key;
    setMapleZoneKey(zoneKey);
    setMapleDraftId(
      mapleSelection ? mapleSelection.id : (serverList.find((item) => item.zoneId === zoneKey) || {}).id || null,
    );
    setMapleOpen(true);
  }, [mapleSelection, serverList, zoneList]);

  const closeMaplePicker = useCallback(() => setMapleOpen(false), []);

  const changeMapleZone = useCallback((key) => {
    setMapleZoneKey(key);
    setMapleDraftId(null);
  }, []);

  const confirmMaple = useCallback(() => {
    const picked = serverList.find((item) => item.id === mapleDraftId);
    if (!picked) return;
    setMapleSelection(picked);
    setMapleOpen(false);
  }, [mapleDraftId, serverList]);

  const currentServer = mapleSelection;

  // Active install/download snapshot shared by the button label and the StartGame
  // agreement strip (official `Nr` renders only on the StartGame action, round 21).
  const installActive = useMemo(
    () => Boolean(install && ['checking', 'downloading', 'paused', 'verifying', 'repairing', 'cancelling'].includes(install.status)),
    [install],
  );

  const applyConfig = useCallback(
    async (patch, { silent = false } = {}) => {
      const data = unwrap(await api.config.set(patch));
      setConfig(data);
      if (!silent) pushToast('设置已保存', 'ok');
      return data;
    },
    [pushToast],
  );

  // Official StartGame action (`pr()` → StartGame): launch failures surface through
  // the official `gameErrorModal` (`sp`, round 21) instead of the round-20 toast.
  const launchGame = useCallback(async () => {
    if (busy) return;
    if (!selectedVersion) {
      openSettings('general');
      pushToast('请先在设置里选择游戏目录', 'err');
      return;
    }
    setGameModal(null);
    setBusy(true);
    setProgress({ percent: 35, text: '正在启动游戏…' });
    try {
      unwrap(await api.games.launch({ version: selectedVersion.name, account: 'local' }));
      await applyConfig({ game: { lastVersion: selectedVersion.name } }, { silent: true });
      // The authoritative "started" state arrives through the game:started push
      // event (single source of truth, same contract as the official client).
      await refreshStatus();
    } catch (err) {
      setProgress({ percent: 0, text: '' });
      setGameModal({
        type: 'error',
        title: '游戏启动失败',
        gameName: selectedVersion?.name || '',
        codeDesc: toMessage(err),
        errorCode: err?.code || '',
      });
    } finally {
      setBusy(false);
    }
  }, [busy, selectedVersion, applyConfig, refreshStatus, pushToast, openSettings]);

  const toggleGameAgreement = useCallback((checked) => {
    setGameAgreementChecked(Boolean(checked));
    persistGameAgreement(Boolean(checked));
  }, []);

  const acceptGameAgreement = useCallback(() => {
    toggleGameAgreement(true);
    setGameModal(null);
    launchGame();
  }, [toggleGameAgreement, launchGame]);

  // Official lobby StartGame gate: while the agreement is unchecked the client shows
  // the 640x400 登录提示 dialog instead of launching (round 21).
  const handleLaunch = useCallback(() => {
    if (busy) return;
    if (!gameAgreementChecked) {
      setGameModal({ type: 'agreement' });
      return;
    }
    launchGame();
  }, [busy, gameAgreementChecked, launchGame]);

  const handleStop = useCallback(async () => {
    try {
      unwrap(await api.games.stop());
      // game:exit push drives the state/toast; only refresh the snapshot here.
      await refreshStatus();
    } catch (err) {
      pushToast(`结束进程失败：${toMessage(err)}`, 'err');
    }
  }, [refreshStatus, pushToast]);

  const handleRescan = useCallback(async () => {
    try {
      const data = await listVersions();
      pushToast(`已重新扫描：${data?.versions?.length ?? 0} 个版本`, 'ok');
    } catch (err) {
      pushToast(`扫描失败：${toMessage(err)}`, 'err');
    }
  }, [listVersions, pushToast]);

  const openDir = useCallback(
    async (target) => {
      try {
        unwrap(await api.openPath(target));
      } catch (err) {
        pushToast(`无法打开目录：${toMessage(err)}`, 'err');
      }
    },
    [pushToast],
  );

  const saveSettings = useCallback(
    async (form) => {
      const data = await applyConfig({
        channel: form.channel,
        game: {
          root: form.root,
          exe: form.exe || 'DNF.exe',
          args: form.args,
          lastVersion: config?.game?.lastVersion || '',
        },
        updater: { manifest: form.manifest, autoCheck: config?.updater?.autoCheck ?? true },
      });
      await listVersions();
      return data;
    },
    [applyConfig, listVersions, config],
  );

  // ---- 26.2.0 installer actions -------------------------------------------------
  const startInstall = useCallback(
    async (mode, overrides = {}) => {
      try {
        let root = overrides.targetRoot || config?.game?.root || versions.root || '';
        if (!root) {
          const picked = unwrap(await api.dialog.pickDir());
          if (!picked?.dir) return;
          root = picked.dir;
          await applyConfig({ game: { root } }, { silent: true });
        }
        const manifest = overrides.manifestSource || config?.updater?.manifest || '';
        if (!manifest) {
          openSettings('general');
          pushToast('请先在设置里填写更新清单地址', 'err');
          return;
        }
        const snapshot = unwrap(await api.installer.start({ mode, manifestSource: manifest, targetRoot: root }));
        setInstall(snapshot);
        setProgress({ percent: 0, text: '' });
        pushToast(mode === 'repair' ? '开始校验并修复游戏文件' : '开始安装游戏', 'info');
      } catch (err) {
        setGameModal({
          type: 'error',
          title: mode === 'repair' ? '修复游戏失败' : '安装游戏失败',
          gameName: selectedVersion?.name || '',
          codeDesc: toMessage(err),
          errorCode: err?.code || '',
        });
      }
    },
    [config, versions.root, applyConfig, pushToast, selectedVersion],
  );

  const installerAction = useCallback(
    async (fn, message) => {
      try {
        unwrap(await fn());
        if (message) pushToast(message, 'ok');
      } catch (err) {
        pushToast(toMessage(err), 'err');
      }
    },
    [pushToast],
  );

  const handlePause = useCallback(() => installerAction(() => api.installer.pause(), '已暂停下载'), [installerAction]);
  const handleResume = useCallback(() => installerAction(() => api.installer.resume(), '继续下载'), [installerAction]);
  const handleCancel = useCallback(() => installerAction(() => api.installer.cancel(), '正在取消安装'), [installerAction]);
  const handleRepairOrRescan = useCallback(() => {
    if (versions.list.length && config?.updater?.manifest) startInstall('repair');
    else handleRescan();
  }, [versions.list, config, startInstall, handleRescan]);

  // ---- official lobby game setting popover + 720x438 dialogs (round 20) ---------
  // The official `buttonGame` gear opens `gameSettingTooltip` (前往游戏目录 / 手动定位
  // 游戏 / 取消下载 / 启动选项 / 检查更新 / 修复游戏 / 卸载游戏 / 退出游戏). The
  // demo wires the entries this launcher really implements; 启动选项/卸载游戏 stay out
  // (no matching official-grade flow in the demo yet).
  const closeGameModal = useCallback(() => setGameModal(null), []);
  // Official `gameFixModal` confirmation precedes `fixModeSelectModal` (round 21):
  // 修复游戏 → 检测到本地游戏资源异常，请确认是否修复？ → 快速修复(推荐)/完整修复.
  const openGameFix = useCallback(() => setGameModal({ type: 'fix-confirm' }), []);
  const confirmGameFix = useCallback(() => setGameModal({ type: 'fix' }), []);
  const openGameErrorFeedback = useCallback(() => {
    setGameModal(null);
    openCommon('feedback');
  }, [openCommon]);
  const runGameRepair = useCallback(
    (mode, { full = false } = {}) => {
      setGameModal(null);
      if (full) pushToast('完整修复：当前演示复用官方修复流程（全量校验）', 'info');
      startInstall(mode);
    },
    [startInstall, pushToast],
  );
  const openLocateGame = useCallback(
    () => setGameModal({ type: 'locate', state: 'default', path: '', manual: false }),
    [],
  );

  const locateGame = useCallback(
    async ({ manual = false } = {}) => {
      setGameModal((current) => (current?.type === 'locate' ? { ...current, state: 'locating' } : current));
      try {
        if (manual) {
          const picked = unwrap(await api.dialog.pickDir());
          if (!picked?.dir) {
            setGameModal((current) => (current?.type === 'locate' ? { ...current, state: 'default' } : current));
            return;
          }
          await applyConfig({ game: { root: picked.dir } }, { silent: true });
          await listVersions();
          setGameModal((current) =>
            current?.type === 'locate' ? { ...current, state: 'located', path: picked.dir, manual: true } : current,
          );
          return;
        }
        const data = await listVersions();
        const found = data?.versions?.length || 0;
        const foundPath = found ? data.root || data.versions[0].dir || '' : '';
        setGameModal((current) =>
          current?.type === 'locate'
            ? { ...current, state: found ? 'located' : 'not-found', path: foundPath, manual: false }
            : current,
        );
      } catch (err) {
        setGameModal((current) => (current?.type === 'locate' ? { ...current, state: 'not-found', manual } : current));
        pushToast(`定位游戏失败：${toMessage(err)}`, 'err');
      }
    },
    [applyConfig, listVersions, pushToast],
  );

  // ---- official installLocation dialog (gamePathModal `ip`, round 23) -----------
  // 开始游戏（未选择游戏目录）→ 官方弹出 720x438「安装位置」：游戏版本下拉、资源包
  // 大小 / 解压所需空间（installer.check 下发）、安装路径输入 + 修改路径、可用空间
  // （系统磁盘信息）、SSD 标签；路径不在 SSD 时先弹 600x323 SSD 警告。
  // 「已安装，定位路径」直接进入手动定位流程，与官方一致。
  useEffect(() => {
    gameModalRef.current = gameModal;
  }, [gameModal]);

  const readDiskInfo = useCallback(async (dir) => {
    if (!dir) return { path: '', mount: '', free: 0, total: 0, diskType: 'UNKNOWN' };
    try {
      return unwrap(await api.system.diskInfo(dir)) || { free: 0, diskType: 'UNKNOWN' };
    } catch {
      return { path: dir, mount: '', free: 0, total: 0, diskType: 'UNKNOWN' };
    }
  }, []);

  const suggestSsdPath = useCallback(async (dir) => {
    try {
      const data = unwrap(await api.system.disks());
      const ssd = (data?.disks || []).find((disk) => String(disk.diskType).toLowerCase() === 'ssd');
      if (!ssd?.mount) return '';
      return /^[a-zA-Z]:\\/.test(dir) ? dir.replace(/^[a-zA-Z]:\\/, ssd.mount) : ssd.mount;
    } catch {
      return '';
    }
  }, []);

  const openInstallPath = useCallback(async () => {
    if (busy) return;
    try {
      const fresh = (await api.config.get().then(unwrap).catch(() => null)) || config;
      const manifest = fresh?.updater?.manifest || '';
      const root = fresh?.game?.root || versions.root || '';
      let check = null;
      if (manifest) {
        try {
          check = unwrap(await api.installer.check(manifest));
        } catch {
          check = null;
        }
      }
      const disk = await readDiskInfo(root);
      const versionOptions = check?.version ? [{ value: check.version, label: check.version }] : [];
      setGameModal({
        type: 'path',
        path: root,
        version: check?.version || '',
        versionOptions,
        manifestSource: manifest,
        diskType: disk.diskType || 'UNKNOWN',
        freeSpace: disk.free || 0,
        packageSize: check?.packageSize || 0,
        extractSize: check?.extractSize || 0,
        invalidReason: manifest ? '' : '请先在设置里填写更新清单地址',
      });
      if (root && disk.diskType && String(disk.diskType).toLowerCase() !== 'ssd') {
        const suggested = await suggestSsdPath(root);
        if (suggested) {
          const suggestedRoot = (suggested.match(/^[a-zA-Z]:\\/) || ['C:\\'])[0];
          setSsdWarning({ suggestedPath: suggested, suggestedRoot });
        }
      }
    } catch (err) {
      pushToast(`无法读取安装信息：${toMessage(err)}`, 'err');
    }
  }, [busy, config, versions.root, readDiskInfo, suggestSsdPath, pushToast]);

  const patchPathModal = useCallback((patch) => {
    setGameModal((current) => (current?.type === 'path' ? { ...current, ...patch } : current));
  }, []);

  const changeInstallPath = useCallback(
    (value) => patchPathModal({ path: value, invalidReason: value ? '' : '请选择安装路径' }),
    [patchPathModal],
  );

  const refreshInstallDisk = useCallback(async () => {
    const current = gameModalRef.current;
    if (current?.type !== 'path' || !current.path) return;
    const disk = await readDiskInfo(current.path);
    patchPathModal({ diskType: disk.diskType || 'UNKNOWN', freeSpace: disk.free || 0 });
  }, [readDiskInfo, patchPathModal]);

  const browseInstallPath = useCallback(async () => {
    try {
      const picked = unwrap(await api.dialog.pickDir());
      if (!picked?.dir) return;
      const disk = await readDiskInfo(picked.dir);
      patchPathModal({
        path: picked.dir,
        diskType: disk.diskType || 'UNKNOWN',
        freeSpace: disk.free || 0,
        invalidReason: '',
      });
    } catch (err) {
      pushToast(`修改路径失败：${toMessage(err)}`, 'err');
    }
  }, [readDiskInfo, patchPathModal, pushToast]);

  const closeInstallPath = useCallback(() => {
    setSsdWarning(null);
    setGameModal(null);
  }, []);

  const locateFromInstallPath = useCallback(() => {
    setSsdWarning(null);
    openLocateGame();
  }, [openLocateGame]);

  const confirmInstallPath = useCallback(async () => {
    const current = gameModalRef.current;
    if (current?.type !== 'path' || busy) return;
    if (!current.path || current.invalidReason) return;
    const target = current.path;
    const manifestSource = current.manifestSource || '';
    setSsdWarning(null);
    setGameModal(null);
    setBusy(true);
    try {
      // Official order: the installer creates the folder from the dialog choice,
      // then the launcher persists it as the game root (so a brand-new path is
      // accepted even though the settings validator requires an existing folder).
      await startInstall('install', { targetRoot: target, manifestSource });
      try {
        await applyConfig({ game: { root: target } }, { silent: true });
      } catch {
        /* folder may still be materialising; the installer already owns it */
      }
    } finally {
      setBusy(false);
    }
  }, [busy, applyConfig, startInstall]);

  const confirmSsdSwitch = useCallback(async () => {
    const pending = ssdWarning;
    if (!pending) return;
    const disk = await readDiskInfo(pending.suggestedPath);
    patchPathModal({
      path: pending.suggestedPath,
      diskType: disk.diskType || 'UNKNOWN',
      freeSpace: disk.free || 0,
      invalidReason: '',
    });
    setSsdWarning(null);
  }, [ssdWarning, readDiskInfo, patchPathModal]);

  const cancelSsdSwitch = useCallback(() => setSsdWarning(null), []);

  // ---- official update dialogs (round 22) --------------------------------------
  // Official lobby flow: 检查更新 → `installer.check(manifest)`; when a new version
  // is available the client chains the auto-update suggestion (`autoUpgradeModal`
  // `hp`), the pre-download suggestion (`autoPreDownloadModal` `Sp`) and finally the
  // update dialog (`gameUpgradeModal` `up`). While the game is running the official
  // client raises `downloadErrGameRunningModal` (`Pp`) instead.
  const updateInfoFrom = useCallback(
    (modal) => ({
      newVersion: modal?.newVersion || '',
      versionDescription: modal?.versionDescription || '',
    }),
    [],
  );

  const advanceGameUpdate = useCallback((info) => {
    if (!readFlag(UPDATE_PROMPT_STORAGE.autoUpdate) && !readFlag(UPDATE_PROMPT_STORAGE.autoUpdateNoRemind)) {
      setGameModal({ type: 'auto-update', ...(info || {}) });
      return;
    }
    if (!readFlag(UPDATE_PROMPT_STORAGE.preDownload) && !readFlag(UPDATE_PROMPT_STORAGE.preDownloadNoRemind)) {
      setGameModal({ type: 'auto-predownload', ...(info || {}) });
      return;
    }
    setGameModal({ type: 'upgrade', ...(info || {}) });
  }, []);

  const finishAutoUpdate = useCallback(
    ({ enable = false, noRemind = false } = {}) => {
      if (enable) {
        writeFlag(UPDATE_PROMPT_STORAGE.autoUpdate, true);
        pushToast('已开启自动更新', 'ok');
      } else if (noRemind) {
        writeFlag(UPDATE_PROMPT_STORAGE.autoUpdateNoRemind, true);
      }
      advanceGameUpdate(updateInfoFrom(gameModal));
    },
    [advanceGameUpdate, updateInfoFrom, gameModal, pushToast],
  );

  const finishAutoPreDownload = useCallback(
    ({ enable = false, noRemind = false } = {}) => {
      if (enable) {
        writeFlag(UPDATE_PROMPT_STORAGE.preDownload, true);
        pushToast('已开启自动预下载', 'ok');
      } else if (noRemind) {
        writeFlag(UPDATE_PROMPT_STORAGE.preDownloadNoRemind, true);
      }
      setGameModal({ type: 'upgrade', ...updateInfoFrom(gameModal) });
    },
    [updateInfoFrom, gameModal, pushToast],
  );

  const confirmGameUpgrade = useCallback(() => {
    setGameModal(null);
    startInstall('update');
  }, [startInstall]);

  const retryGameUpdate = useCallback(() => {
    setGameModal(null);
    pushToast('请先退出游戏，再重新检查更新', 'info');
  }, [pushToast]);

  const quitGameForUpdate = useCallback(() => {
    setGameModal(null);
    pushToast('已关闭所有游戏进程', 'ok');
    handleStop();
  }, [handleStop, pushToast]);

  const checkGameUpdate = useCallback(async () => {
    setGameUpdateStatus('update_check');
    try {
      const fresh = unwrap(await api.config.get());
      const manifest = fresh?.updater?.manifest || '';
      await listVersions();
      if (!manifest) {
        setGameUpdateStatus('no_update');
        pushToast('已是最新版本', 'ok');
        return;
      }
      const check = unwrap(await api.installer.check(manifest));
      if (!check?.updateAvailable) {
        setGameUpdateStatus('no_update');
        pushToast('已是最新版本', 'ok');
        return;
      }
      setGameUpdateStatus('update');
      const info = { newVersion: check.version || '', versionDescription: check.notes || '' };
      if (game.running) {
        setGameModal({
          type: 'download-err',
          title: '游戏更新',
          content: '当前游戏正在运行，请先退出游戏后再进行更新。',
          actionBtnText: '退出游戏',
          ...info,
        });
        return;
      }
      advanceGameUpdate(info);
    } catch (err) {
      setGameUpdateStatus('');
      pushToast(`检查更新失败：${toMessage(err)}`, 'err');
    }
  }, [listVersions, pushToast, game.running, advanceGameUpdate]);

  const openFolderFailed = useCallback(
    (dir) => {
      setGameModal({
        type: 'info',
        title: '提示',
        content: `打开游戏目录失败，请检查游戏安装路径。游戏目录：${dir || ''}`,
      });
    },
    [],
  );

  const handleGameSettingSelect = useCallback(
    async (key) => {
      switch (key) {
        case 'open-folder': {
          const result = await api.openPath('game').catch((err) => ({ ok: false, error: { message: toMessage(err) } }));
          if (result && result.ok === false) openFolderFailed(selectedVersion?.dir || versions.root || '');
          return;
        }
        case 'locate':
          openLocateGame();
          return;
        case 'cancel-download':
          setGameModal({
            type: 'confirm',
            content: '取消后，下载缓存将同步删除，再次下载需要从头开始，确认要取消下载吗？',
            okText: '取消下载',
            cancelText: '返回',
            action: 'cancelInstall',
          });
          return;
        case 'check-update':
          checkGameUpdate();
          return;
        case 'fix':
          openGameFix();
          return;
        case 'exit-game':
          setGameModal({
            type: 'confirm',
            content: '您确定要退出游戏吗？',
            okText: '确定',
            cancelText: '取消',
            action: 'stopGame',
          });
          return;
        default:
          return;
      }
    },
    [selectedVersion, versions.root, openLocateGame, checkGameUpdate, openGameFix, openFolderFailed],
  );

  const runGameConfirm = useCallback(() => {
    const action = gameModal?.action;
    setGameModal(null);
    if (action === 'stopGame') handleStop();
    if (action === 'cancelInstall') handleCancel();
  }, [gameModal, handleStop, handleCancel]);

  const gameSettingItems = useMemo(() => {
    const items = [];
    if (game.running) items.push({ key: 'exit-game', label: '退出游戏' });
    if (selectedVersion && !game.running) items.push({ key: 'open-folder', label: '前往游戏目录' });
    if (!selectedVersion) items.push({ key: 'locate', label: '手动定位游戏' });
    if (installActive) items.push({ key: 'cancel-download', label: '取消下载' });
    // 检查更新 stays reachable while the game runs: the official client fires
    // `downloadErrGameRunningModal` (`Pp`) instead of silently upgrading.
    if (selectedVersion) items.push({ key: 'check-update', label: '检查更新' });
    if (selectedVersion && !game.running) items.push({ key: 'fix', label: '修复游戏' });
    return items;
  }, [game.running, selectedVersion, installActive]);

  // ---- official login screen (P1 replica) --------------------------------------
  const handleLogin = useCallback(
    (payload = {}) => {
      if (isMax) {
        if (payload.method !== 'platform' || !payload.account?.uid) return;
        setPlatformAccount(payload.account);
        setPhase('main');
        pushToast(`欢迎回来，${payload.account.username}`, 'ok');
        return;
      }
      if (payload.method !== 'generic') return;
      const epoch=++betaLoginEpoch.current;
      void api.account.status().then(result => {
        if(epoch!==betaLoginEpoch.current)return;
        if (!result.ok || !result.data?.nativeAccountId) {pushToast('账号认证尚未完成，请重新登录。', 'error');return;}
        setPlatformAccount(result.data);setPhase('main');pushToast(`欢迎回来，${result.data.username}`, 'ok');
      }).catch(() => pushToast('无法确认账号状态，请重新登录。', 'error'));
    },
    [pushToast, isMax],
  );

  const handleLogout = useCallback(async () => {
    betaLoginEpoch.current++;
    if (isMax) {
      setPlatformAccount(null);
      setPhase('login');
      try {await api.account.logout();} catch {}
      return;
    }
    setPlatformAccount(null);setPhase('login');
    try {await api.account.logout();} catch {}
    pushToast('已退出登录', 'info');
  }, [pushToast, isMax]);

  useEffect(() => {
    if (phase !== 'main') return;
    let active = true;
    const timer = setInterval(async () => {
      try {
        const result = await api.account.status();
        if (active && (!result.ok || !result.data)) {setPlatformAccount(null); setPhase('login'); pushToast('登录已失效，请重新登录。', 'info');}
      } catch {}
    }, 5000);
    return () => {active = false; clearInterval(timer);};
  }, [isMax, phase, pushToast]);

  // Official quit flow (`index-UfOIYXJv.js` `g()` / `onMainWindowClose`): three
  // branches — startingGames / runningGames / migratingGames. The local demo has a
  // single game slot and no migration task, so `busy` (game:starting window) maps to
  // the official starting branch and `game.running` to the running branch.
  const requestQuit = useCallback(() => {
    if (busy && !game.running) {
      setQuitDialog({
        title: '提示',
        content: '游戏正在启动，强制退出可能导致游戏异常，确认退出？',
        okText: '确定',
        cancelText: '取消',
      });
      return;
    }
    if (game.running) {
      setQuitDialog({
        title: '提示',
        content: '游戏运行中，退出启动器可能会导致游戏异常。请确认是否退出？',
        okText: '确定',
        cancelText: '取消',
      });
      return;
    }
    api.window.close();
  }, [busy, game.running]);

  // 分辨率调整提醒 (official modal in `Pg()`: 720x438, title 分辨率调整提醒,
  // footer [不再提示 primary][确定 secondary]; 不再提示 persists per kind).
  const dismissResTip = useCallback((forever) => {
    setResTip((current) => {
      if (forever && current) {
        try {
          window.localStorage.setItem(RES_TIP_STORAGE[current.kind], '1');
        } catch {
          /* private mode / no localStorage */
        }
      }
      return null;
    });
  }, []);

  const resolutionDialog = resTip ? (
    <div className="overlay" onClick={() => dismissResTip(false)}>
      <div
        className="modal resolution-modal"
        data-testid="resolution-modal"
        role="dialog"
        aria-modal="true"
        aria-label="分辨率调整提醒"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="modal-head">
          <h2>分辨率调整提醒</h2>
          <button type="button" className="x" onClick={() => dismissResTip(false)}>
            ×
          </button>
        </div>
        <div className="modal-body">
          <div className="resolution-content">
            {resTip.kind === 'mini' ? (
              <>
                <div className="resolution-line">当前分辨率下，启动器画面可能显示不完整。</div>
                <div className="resolution-line">
                  建议调整显示器分辨率至 {resTip.width}*{resTip.height} 或以上并重启。
                </div>
              </>
            ) : (
              <>
                <div className="resolution-line">检测到你的屏幕分辨率设置发生变化，</div>
                <div className="resolution-line">若显示异常，请尝试重启客户端。</div>
              </>
            )}
            <div className="resolution-tip">
              推荐分辨率：{resTip.width} × {resTip.height} 及以上
            </div>
          </div>
          <div className="resolution-actions">
            <button
              type="button"
              className="btn primary"
              data-testid="resolution-dismiss-forever"
              onClick={() => dismissResTip(true)}
            >
              不再提示
            </button>
            <button type="button" className="btn ghost" data-testid="resolution-close" onClick={() => dismissResTip(false)}>
              确定
            </button>
          </div>
        </div>
      </div>
    </div>
  ) : null;

  if (phase === 'login') {
    return (
      <>
        <LoginPage info={info} onLogin={handleLogin} onOpenFeedback={() => openCommon('feedback')} />
        <Toast toasts={toasts} />
        {resolutionDialog}
      </>
    );
  }

  return (
    <div className={`shell edition-${clientEdition}${isMax ? ' max-official-lobby' : ''}`} style={STYLE}>
      <OfficialBackground />
      <div className="lobby-bg" aria-hidden />

      <TitleBar
        info={info}
        collectionExpanded={collectionExpanded}
        onAbout={() => openSettings('about')}
        onService={() => api.window.openBrowser(info?.website || 'https://github.com/zkonikishi/MeowLauncher')}
        account={isMax ? {name: platformAccount?.username || '', account: platformAccount?.uid || '', platform: 'meowopia'} : {name: platformAccount?.username || '', account: platformAccount?.nativeAccountId || '', platform: 'generic'}}
        onClose={requestQuit}
        onOpenSettings={openSettings}
        onOpenCommon={openCommon}
        onLogout={handleLogout}
      />

      <div className="stage">
        <CollectionRail maxEdition={isMax} clientEdition={clientEdition} installed={Boolean(selectedVersion)} switchingDisabled={installActive || game.running}
          onSwitchEdition={() => setClientEdition((current) => {
            const next = current === 'full' ? 'fast' : 'full';
            try { localStorage.setItem('meow.client.edition', next); } catch { /* Optional persistence. */ }
            return next;
          })} />
        {/* Official `.buttonPartner` (132x132 @ right 0 / top 260): after the
            user logs in and the server reports a 2D pet (小井盖), the ready-state
            artwork is shown and clicks open the pet plane. The artwork is the
            live install's `unpack/icon-2D-pet-Co6gWQF2.png`; the panel itself is a
            micro-app, so the demo explains that with a toast (docs/32). */}
        <button
          type="button"
          className="partner-pet"
          data-testid="partner-pet"
          title="桌宠"
          onClick={() => pushToast('桌宠面板为在线 micro-app 功能，演示版未接入', 'info')}
        >
          <img src={petReadyImage} alt="桌宠" draggable={false} data-testid="partner-pet-image" />
        </button>
        <NewsPanel
          news={isMax ? MAX_NEWS : NEWS}
          collectionExpanded={collectionExpanded}
          onOpenLogs={() => setModal('logs')}
          onOpenNews={openNews}
        />
        <LaunchBlock
          version={selectedVersion}
          totalVersions={versions.list.length}
          root={versions.root}
          running={game.running}
          busy={busy}
          locating={Boolean(gameModal && gameModal.type === 'locate' && gameModal.state === 'locating')}
          progress={progress}
          install={install}
          gameName="地下城与勇士"
          versionLabel={selectedVersion?.version || ''}
          updateStatus={gameUpdateStatus}
          settingItems={gameSettingItems}
          onSelectSetting={handleGameSettingSelect}
          agreementChecked={gameAgreementChecked}
          showAgreement={
            Boolean(selectedVersion) && !game.running && !busy && !installActive && gameUpdateStatus !== 'update'
          }
          protocols={AGREEMENTS}
          onToggleAgreement={toggleGameAgreement}
          onOpenProtocol={(url) => api.window.openBrowser(url)}
          currentServer={currentServer}
          onOpenServerPicker={openMaplePicker}
          onLaunch={handleLaunch}
          onUpdate={() => startInstall('update')}
          onStop={handleStop}
          onInstall={openInstallPath}
          onRepair={openGameFix}
          onPause={handlePause}
          onResume={handleResume}
          onCancel={handleCancel}
          onOpenVersions={() => openSettings('versions')}
          onOpenSettings={() => openSettings('general')}
        />
        <Toolbox items={isMax ? TOOLBOX_ITEMS.filter(item => ['tool', 'feedback'].includes(item.id)) : TOOLBOX_ITEMS} onActivate={handleToolboxActivate} />
      </div>

      {/* The official lobby has no bottom toolbar, and every demo-only helper
          lives behind the titlebar account menu instead (docs/36). */}

      {modal === 'logs' && <LogsModal onClose={() => setModal(null)} onToast={pushToast} onOpenDir={() => openDir('logs')} />}

      {mapleOpen && (
        <RegionSelectModal
          zones={zoneList}
          servers={serverList}
          zoneKey={mapleZoneKey}
          serverId={mapleDraftId}
          onZoneChange={changeMapleZone}
          onServerChange={setMapleDraftId}
          onClose={closeMaplePicker}
          onConfirm={confirmMaple}
        />
      )}

      {quitDialog && (
        <div className="overlay" onClick={() => setQuitDialog(null)}>
          <div className="modal quit-modal" onClick={(event) => event.stopPropagation()}>
            <div className="modal-head">
              <h2>{quitDialog.title}</h2>
              <button type="button" className="x" onClick={() => setQuitDialog(null)}>
                ×
              </button>
            </div>
            <div className="modal-body">
              <p className="quit-text">{quitDialog.content}</p>
              <div className="quit-actions">
                <button type="button" className="btn ghost" onClick={() => setQuitDialog(null)}>
                  {quitDialog.cancelText}
                </button>
                <button
                  type="button"
                  className="btn primary"
                  onClick={() => {
                    setQuitDialog(null);
                    api.window.close();
                  }}
                >
                  {quitDialog.okText}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <FixConfirmModal
        open={gameModal?.type === 'fix-confirm'}
        gameName={selectedVersion?.name || ''}
        onConfirm={confirmGameFix}
        onRelocate={openLocateGame}
        onClose={closeGameModal}
      />

      <FixModeSelectModal
        open={gameModal?.type === 'fix'}
        gameName={selectedVersion?.name || ''}
        busy={busy}
        onQuick={() => runGameRepair('repair')}
        onFull={() => runGameRepair('repair', { full: true })}
        onClose={closeGameModal}
      />

      <LocateGameModal
        open={gameModal?.type === 'locate'}
        state={gameModal?.state}
        path={gameModal?.path}
        manual={Boolean(gameModal?.manual)}
        busy={busy}
        onManual={() => locateGame({ manual: true })}
        onAuto={() => locateGame()}
        onRetry={() => locateGame({ manual: Boolean(gameModal?.manual) })}
        onConfirm={() => {
          const located = gameModal?.path;
          setGameModal(null);
          pushToast(`已定位游戏目录：${located || ''}`, 'ok');
        }}
        onClose={closeGameModal}
      />

      <GameInfoModal
        open={gameModal?.type === 'info'}
        title={gameModal?.title}
        content={gameModal?.content}
        onClose={closeGameModal}
      />

      <GameConfirmModal
        open={gameModal?.type === 'confirm'}
        title="提示"
        content={gameModal?.content}
        okText={gameModal?.okText}
        cancelText={gameModal?.cancelText}
        onOk={runGameConfirm}
        onCancel={closeGameModal}
        onClose={closeGameModal}
      />

      <GameAgreementModal
        open={gameModal?.type === 'agreement'}
        gameName={selectedVersion?.name || ''}
        onAccept={acceptGameAgreement}
        onCancel={closeGameModal}
        onClose={closeGameModal}
      />

      <GameErrorModal
        open={gameModal?.type === 'error'}
        title={gameModal?.title || '提示'}
        gameName={gameModal?.gameName || ''}
        codeDesc={gameModal?.codeDesc || ''}
        errorCode={gameModal?.errorCode || ''}
        onOk={closeGameModal}
        onClose={closeGameModal}
        onFeedback={openGameErrorFeedback}
      />

      <GameUpgradeModal
        open={gameModal?.type === 'upgrade'}
        gameName={selectedVersion?.name || ''}
        newVersion={gameModal?.newVersion || ''}
        versionDescription={gameModal?.versionDescription || ''}
        onConfirm={confirmGameUpgrade}
        onCancel={closeGameModal}
        onClose={closeGameModal}
      />

      <AutoUpdateModal
        open={gameModal?.type === 'auto-update'}
        gameName={selectedVersion?.name || ''}
        onEnable={(noRemind) => finishAutoUpdate({ enable: true, noRemind })}
        onLater={(noRemind) => finishAutoUpdate({ enable: false, noRemind })}
        onClose={closeGameModal}
      />

      <AutoPreDownloadModal
        open={gameModal?.type === 'auto-predownload'}
        gameName={selectedVersion?.name || ''}
        onEnable={(noRemind) => finishAutoPreDownload({ enable: true, noRemind })}
        onLater={(noRemind) => finishAutoPreDownload({ enable: false, noRemind })}
        onClose={closeGameModal}
      />

      <DownloadErrGameRunningModal
        open={gameModal?.type === 'download-err'}
        title={gameModal?.title || '游戏更新'}
        content={gameModal?.content || ''}
        actionBtnText={gameModal?.actionBtnText || ''}
        gameName={selectedVersion?.name || ''}
        onAction={quitGameForUpdate}
        onRetry={retryGameUpdate}
        onCancel={closeGameModal}
        onClose={closeGameModal}
      />

      <InstallPathModal
        open={gameModal?.type === 'path'}
        gameName={selectedVersion?.name || '地下城与勇士'}
        versionOptions={gameModal?.versionOptions || []}
        version={gameModal?.version || ''}
        path={gameModal?.path || ''}
        diskType={gameModal?.diskType || 'UNKNOWN'}
        freeSpace={gameModal?.freeSpace || 0}
        packageSize={gameModal?.packageSize || 0}
        extractSize={gameModal?.extractSize || 0}
        invalidReason={gameModal?.invalidReason || ''}
        busy={busy}
        onVersionChange={(version) => patchPathModal({ version })}
        onPathChange={changeInstallPath}
        onPathBlur={refreshInstallDisk}
        onBrowse={browseInstallPath}
        onLocate={locateFromInstallPath}
        onInstall={confirmInstallPath}
        onClose={closeInstallPath}
      />

      <SsdWarningModal
        open={Boolean(ssdWarning)}
        suggestedRoot={ssdWarning?.suggestedRoot || ''}
        onConfirm={confirmSsdSwitch}
        onCancel={cancelSsdSwitch}
        onClose={cancelSsdSwitch}
      />

      <Toast toasts={toasts} />
      {resolutionDialog}
    </div>
  );
}
