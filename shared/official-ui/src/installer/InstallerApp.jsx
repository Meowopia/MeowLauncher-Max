import { useCallback, useEffect, useMemo, useRef, useState } from 'react';

import { api, unwrap } from '../api.js';

/**
 * Standalone setup window (official Chinese 888x498 DuiLib skin).
 *
 * Flow reproduced from the official NSIS installer (setup_cn.xml):
 *   setup page -> the red "立即安装" button keeps its unchecked skin until the
 *   licence box is ticked, the progress bar runs with the official 808x8 bar,
 *   the finish page shows "立即打开" / "安装完成".
 *
 * Every geometry constant mirrors
 * Beta/_source/official-installer-1.0.0.34/setup-src/NSIS-UI-Plugin-ui/setup_cn.xml
 * and is applied through classes in installer.css. The custom install panel uses
 * the official "launcher only" layout_extend_two variant (498 -> 628 px).
 */

const PAGE_SETUP = 'setup';
const PAGE_INSTALLING = 'installing';
const PAGE_FINISH = 'finish';

const STATUS_HINT = {
  checking: '正在检查更新.',
  downloading: '正在下载游戏文件.',
  verifying: '正在校验文件.',
  installing: '安装中.',
  repairing: '正在修复游戏.',
  extracting: '正在解压文件.',
  paused: '已暂停.',
  cancelled: '已取消.',
  error: '安装失败.',
};
const MAX_PROGRESS = 1000;
const COLLAPSED_HEIGHT = 498;
const EXPANDED_HEIGHT = 628;

export default function InstallerApp() {
  const [page, setPage] = useState(PAGE_SETUP);
  const [license, setLicense] = useState(false);
  const [shortcut, setShortcut] = useState(true);
  const [gameAuto, setGameAuto] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [tipFlash, setTipFlash] = useState(false);
  const [installDir, setInstallDir] = useState('');
  const [manifestSource, setManifestSource] = useState('');
  const [percent, setPercent] = useState(0);
  const [hint, setHint] = useState('安装中.');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const startedRef = useRef(false);
  const pageRef = useRef(page);
  pageRef.current = page;

  // Initial data: default install dir (next to the launcher, no UAC) + manifest.
  useEffect(() => {
    let alive = true;
    (async () => {
      try {
        const info = await unwrap(await api.info());
        if (!alive) return;
        if (info && info.defaultInstallDir) setInstallDir(info.defaultInstallDir);
      } catch {
        /* preview mode: no bridge data */
      }
      try {
        const cfg = await unwrap(await api.config.get());
        if (!alive) return;
        const source = (cfg && cfg.updater && cfg.updater.manifest) || '';
        setManifestSource(source);
      } catch {
        /* preview mode */
      }
    })();
    return () => {
      alive = false;
    };
  }, []);

  // Main-process installer events: state snapshots + terminal done/error.
  useEffect(() => {
    const off = api.events.on((event) => {
      if (!event || typeof event.type !== 'string') return;
      const payload = event.payload || {};
      if (event.type === 'state') {
        const next = Number(payload.percent);
        if (Number.isFinite(next)) setPercent(Math.max(0, Math.min(100, next)));
        const base = STATUS_HINT[payload.status] || '安装中.';
        const detail = payload.message || payload.currentFile;
        setHint(detail ? `${base} ${detail}` : base);
        return;
      }
      if (event.type === 'install:done' || event.type === 'repair:done') {
        setPercent(100);
        setPage(PAGE_FINISH);
        setBusy(false);
        return;
      }
      if (event.type === 'install:error') {
        setError(String(payload.message || '安装失败，请稍后重试'));
        setPage(PAGE_SETUP);
        setBusy(false);
      }
    });
    return off;
  }, []);

  const toggleExpanded = useCallback(() => {
    setExpanded((current) => {
      const next = !current;
      api.window.setHeight(next ? EXPANDED_HEIGHT : COLLAPSED_HEIGHT);
      return next;
    });
  }, []);

  const chooseDir = useCallback(async () => {
    try {
      const result = unwrap(await api.dialog.pickDir());
      if (result && !result.canceled && result.dir) setInstallDir(result.dir);
    } catch (err) {
      setError(String((err && err.message) || err));
    }
  }, []);

  const startInstall = useCallback(async () => {
    if (busy || startedRef.current) return;
    if (!license) {
      setTipFlash(false);
      window.requestAnimationFrame(() => setTipFlash(true));
      window.setTimeout(() => setTipFlash(false), 520);
      return;
    }
    setError('');
    if (!manifestSource) {
      setError('未配置更新清单地址：请先在启动器的设置中填写更新清单');
      return;
    }
    if (!installDir) {
      setError('请先选择安装路径');
      return;
    }
    startedRef.current = true;
    setBusy(true);
    setPercent(0);
    setHint('正在准备安装.');
    setPage(PAGE_INSTALLING);
    try {
      unwrap(
        await api.installer.start({
          mode: 'install',
          manifestSource,
          targetRoot: installDir,
          createShortcut: shortcut,
        }),
      );
    } catch (err) {
      startedRef.current = false;
      setBusy(false);
      setError(String((err && err.message) || '安装失败'));
      setPage(PAGE_SETUP);
    }
  }, [busy, installDir, license, manifestSource, shortcut]);

  const openLauncher = useCallback(async () => {
    try {
      unwrap(await api.openPath('launcher'));
    } catch {
      /* the launcher may not exist in a portable/dev checkout */
    }
    api.window.close();
  }, []);

  const onClose = useCallback(async () => {
    if (pageRef.current === 'installing') {
      const leave = typeof window !== 'undefined' && typeof window.confirm === 'function'
        ? window.confirm('安装尚未完成，确定要退出安装程序吗？')
        : true;
      if (!leave) return;
      try {
        unwrap(await api.installer.cancel());
      } catch {
        /* ignore */
      }
    }
    api.window.close();
  }, []);

  const links = useMemo(
    () => [
      { label: '《游戏许可及服务协议》', url: 'http://speed.qq.com/service/license.html' },
      { label: '《隐私保护指引》', url: 'http://game.qq.com/privacy_guide.shtml' },
      { label: '《儿童隐私保护指引》', url: 'http://game.qq.com/privacy_guide_children.shtml' },
      { label: '《第三方信息共享清单》', url: 'https://speed.qq.com/home/xinxigongxiang.html' },
    ],
    [],
  );

  const openLink = useCallback((url) => {
    api.openExternal(url).catch(() => {});
  }, []);

  const progressWidth = Math.round((Math.max(0, Math.min(MAX_PROGRESS, percent * 10)) / MAX_PROGRESS) * 808);

  return (
    <div className={`ins-root${expanded && page === PAGE_SETUP ? ' is-expanded' : ''}`}>
      <div className="ins-bg" />
      {expanded && page === PAGE_SETUP && <div className="ins-extend-two-bg" />}

      <div className="ins-titlebar">
        <button type="button" className="ins-min" title="最小化" onClick={() => api.window.minimize()} />
        <button type="button" className="ins-close" title="关闭" onClick={onClose} />
      </div>

      {page === PAGE_SETUP && (
        <>
          <button
            type="button"
            className={`ins-setup${!license || busy ? ' is-unchecked' : ''}`}
            onClick={startInstall}
          >
            <span>立即安装</span>
          </button>

          {!license && (
            <div className={`ins-proto-tip${tipFlash ? ' is-flash' : ''}`}>请阅读并勾选下方协议</div>
          )}

          <label className="ins-license">
            <input
              type="checkbox"
              checked={license}
              onChange={(event) => setLicense(event.target.checked)}
            />
            <span className={`ins-box${license ? ' is-on' : ''}`} />
            <span className="ins-check-label">已阅读并认可</span>
          </label>

          <div className="ins-links">
            {links.map((link, index) => (
              <span key={link.url}>
                {index > 0 && <span className="ins-sep">、</span>}
                <a
                  href={link.url}
                  onClick={(event) => {
                    event.preventDefault();
                    openLink(link.url);
                  }}
                >
                  {link.label}
                </a>
              </span>
            ))}
          </div>

          <label className="ins-shortcut">
            <input
              type="checkbox"
              checked={shortcut}
              onChange={(event) => setShortcut(event.target.checked)}
            />
            <span className={`ins-box${shortcut ? ' is-on' : ''}`} />
            <span className="ins-check-label">创建桌面快捷方式</span>
          </label>

          <label className="ins-game-auto">
            <input
              type="checkbox"
              checked={gameAuto}
              onChange={(event) => setGameAuto(event.target.checked)}
            />
            <span className={`ins-box${gameAuto ? ' is-on' : ''}`} />
            <span className="ins-check-label">安装完自动开始游戏下载</span>
          </label>

          <span className={`ins-arrow${expanded ? ' is-up' : ''}`} />
          <button type="button" className="ins-custom ins-custom-toggle" onClick={toggleExpanded}>
            自定义安装
          </button>

          {error && <div className="ins-error">{error}</div>}

          {expanded && (
            <div className="ins-extend">
              <div className="ins-extend-bg" />
              <div className="ins-path-box" />
              <span className="ins-path-label">启动器安装路径</span>
              <input
                className="ins-path-input"
                value={installDir}
                spellCheck={false}
                onChange={(event) => setInstallDir(event.target.value)}
              />
              <button type="button" className="ins-choose" onClick={chooseDir}>
                <span>修改</span>
              </button>
              <div className="ins-space">
                <span>所需剩余空间：--MB</span>
                <span>可用空间：---GB</span>
              </div>
            </div>
          )}
        </>
      )}

      {page === PAGE_INSTALLING && (
        <>
          <div className="ins-install-hint">{hint}</div>
          <div className="ins-progress">
            <i style={{ width: `${progressWidth}px` }} />
          </div>
        </>
      )}

      {page === PAGE_FINISH && (
        <>
          <button type="button" className="ins-open-now" onClick={openLauncher}>
            <span>立即打开</span>
          </button>
          <span className="ins-finish-icon" />
          <span className="ins-finish-text">安装完成</span>
        </>
      )}
    </div>
  );
}
