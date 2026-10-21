import React, { useEffect, useRef, useState } from 'react';

const ACTIVE = new Set(['checking', 'downloading', 'paused', 'verifying', 'repairing', 'cancelling']);

function fmtBytes(bytes) {
  if (!bytes) return '';
  const gb = bytes / 1024 ** 3;
  if (gb >= 1) return `${gb.toFixed(2)} GB`;
  return `${Math.max(1, Math.round(bytes / 1024 ** 2))} MB`;
}

function fmtSpeed(bps) {
  if (!bps || bps < 1024) return '';
  return ` · ${(bps / 1024 ** 2).toFixed(1)} MB/s`;
}

function statusLabel(install, percent) {
  switch (install?.status) {
    case 'checking':
      return '读取清单…';
    case 'paused':
      return '已暂停';
    case 'verifying':
      return '校验文件…';
    case 'repairing':
      return '修复中…';
    case 'cancelling':
      return '正在取消…';
    case 'downloading':
      return `下载中 ${Math.round(percent)}%`;
    default:
      return `安装中 ${Math.round(percent)}%`;
  }
}

// Official `wr()` main-button progress label: once an install/download is active the
// official button text switches to the per-stage wording below (`下载中` / `更新中` /
// `完整修复中` / `检测游戏资源中` / `校验游戏资源中` / `取消中`; paused keeps the
// resume wording from `pr()`: 继续安装 / 继续更新 / 继续修复).
function progressLabel(install) {
  switch (install?.status) {
    case 'checking':
      return '检测游戏资源中';
    case 'downloading':
      if (install.mode === 'update') return '更新中';
      if (install.mode === 'repair') return '完整修复中';
      return '下载中';
    case 'paused':
      if (install.mode === 'update') return '继续更新';
      if (install.mode === 'repair') return '继续修复';
      return '继续安装';
    case 'verifying':
      return '校验游戏资源中';
    case 'repairing':
      return '修复中';
    case 'cancelling':
      return '取消中';
    default:
      return '加载中';
  }
}

// P1 lobby replica of the official `buttonGame` cluster
// (`index-sfv3_ks8.css`: .buttonGameWrapper 280x80 radius44 shadow, .iconFront 32px
// at left24, .text 22px, .iconEnd gear 26x24 at right26, .gameButtonTip 12px #d7c493
// 24px above). The gear opens the official `gameSettingTooltip` (280px popover with
// game name / version + setting list) instead of the launcher settings window.
export default function LaunchBlock({
  version,
  totalVersions,
  root,
  running,
  busy,
  locating = false,
  progress,
  install,
  gameName,
  versionLabel,
  updateStatus,
  settingItems = [],
  onSelectSetting,
  agreementChecked = false,
  showAgreement = false,
  protocols = [],
  onToggleAgreement,
  onOpenProtocol,
  onLaunch,
  onUpdate,
  onStop,
  onInstall,
  onRepair,
  onPause,
  onResume,
  onCancel,
  onOpenVersions,
  onOpenSettings,
  currentServer,
  onOpenServerPicker,
}) {
  const active = Boolean(install && ACTIVE.has(install.status));
  const percent = active ? install.percent || 0 : progress?.percent || 0;
  const paused = install?.status === 'paused';
  const canResume = paused;
  const canPause = install?.status === 'downloading';
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRoot = useRef(null);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const onDocClick = (event) => {
      if (menuRoot.current && !menuRoot.current.contains(event.target)) setMenuOpen(false);
    };
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    document.addEventListener('mousedown', onDocClick);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onDocClick);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [menuOpen]);

  // Official `pr()` main-button wording/priority (index-UfOIYXJv.js @114961):
  //   NotInstalled → locating ? 定位游戏中(disabled) : 安装游戏
  //   NeedFix → 修复游戏; NeedUpdate → 更新游戏; Fixing → 修复中;
  //   Ready → running ? 游戏中 : 开始游戏
  // This replica has a single always-logged-in account, so the official
  // 「登录后…」branches are unreachable and the store status is derived from the
  // local version/install/update state.
  const updateAvailable = updateStatus === 'update';
  const label = locating
    ? '定位游戏中'
    : active
      ? progressLabel(install)
      : running
        ? '游戏中'
        : updateAvailable
          ? '更新游戏'
          : version
            ? '开始游戏'
            : '安装游戏';

  const meta = active
    ? `${install.mode === 'repair' ? '修复' : install.mode === 'update' ? '更新' : '安装'} ${install.version || ''} · ${
        install.filesTotal ? `${Math.min(install.filesDone || 0, install.filesTotal)}/${install.filesTotal} 个文件` : ''
      } · ${fmtBytes(install.bytesReceived)}${install.bytesTotal ? ` / ${fmtBytes(install.bytesTotal)}` : ''}${fmtSpeed(install.bytesPerSecond)}${paused ? ' · 已暂停' : ''}`
    : version
      ? `${version.exe || 'DNF.exe'} · ${version.verified?.ok ? '校验通过' : '未校验'} · 共 ${totalVersions} 个版本`
      : root
        ? `未发现可用版本 · ${root}`
        : '前往设置选择游戏目录';

  const hint = running
    ? `运行中${version ? ` · ${version.version || version.name}` : ''}`
    : active
      ? install.message || statusLabel(install, percent)
      : progress?.text || (version ? `准备就绪 · ${version.dir}` : root ? '点击按钮开始安装' : '尚未选择游戏目录');

  const buttonAction = version ? onLaunch : onInstall;
  const action = locating ? undefined : active ? (canResume ? onResume : canPause ? onPause : undefined) : updateAvailable && !running ? onUpdate : buttonAction;
  const disabled = running || locating || (active ? !(canResume || canPause) : busy);
  // Official 安装游戏 and 开始游戏 share the same leading action icon.
  const showIconFront = true;
  const statusTip = updateStatus === 'update'
    ? '有版本更新'
    : updateStatus === 'no_update'
      ? '已是最新版本'
      : updateStatus === 'update_check'
        ? '检查中'
        : '';

  return (
    <div className="launch-block">
      <div className="version-card">
        <span className="v-name">{version ? version.version || version.name : active ? install.version || '正在准备' : '未配置游戏目录'}</span>
        <span className="v-meta" title={version?.dir || root}>
          {meta}
        </span>
        <button type="button" className="link" onClick={onOpenVersions}>
          切换版本
        </button>
      </div>

      <div className={`launch-state${active ? ' is-installing' : ''}`} title={version?.dir || ''}>
        {running ? (
          <>
            {hint} ·{' '}
            <button type="button" className="link" style={{ padding: 0 }} onClick={onStop}>
              结束游戏
            </button>
          </>
        ) : (
          hint
        )}
      </div>

        <div className="game-btn-row">
          {/* Official bottom row: the 区服选择 pill sits 12px left of the
              280x80 StartGame pill (`.gameButtonContainer` flex row). With a
              maple selected it shows the `Lt` status dot + server name, otherwise
              the default 区服选择 label; clicking opens the official 880x660
              区服选择 dialog (`Fh`). */}
          <div className="server-pick-wrap">
            <button
              type="button"
              className="server-pick"
              data-testid="server-select-btn"
              title={currentServer ? `当前区服：${currentServer.name}` : '选择区服'}
              onClick={(event) => {
                event.stopPropagation();
                onOpenServerPicker?.();
              }}
            >
              {currentServer ? (
                <>
                  <span className={`server-pick-dot is-${currentServer.state}`} aria-hidden />
                  <span>{currentServer.name}</span>
                </>
              ) : (
                <span>区服选择</span>
              )}
            </button>
          </div>
          <div className="game-button-wrapper" ref={menuRoot}>
            <button type="button" className={`launch-btn${active ? ' is-transferring' : ''}${disabled ? ' is-disabled' : ''}`} disabled={disabled} onClick={action}
              title={active ? (canResume ? '继续下载' : canPause ? '暂停下载' : label) : label}>
              {active ? <span className={`game-download-ring${canResume ? ' is-paused' : ''}`} data-testid="download-progress-control"
                role="progressbar" aria-label="下载进度" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(percent || 0)}
                style={{ '--download-percent': `${Math.max(0, Math.min(100, percent || 0))}%` }}>
                <span className="game-download-percent">{Math.round(percent || 0)}%</span>
                {(canPause || canResume) && <i className="game-download-control" aria-hidden />}
              </span> : showIconFront ? <span className="game-icon-front" aria-hidden /> : null}
              <span className="launch-text">{label}</span>
            </button>
            <button
              type="button"
              className="game-setting-btn"
              data-testid="game-setting-btn"
              title="游戏设置"
              aria-label="游戏设置"
              onClick={() => setMenuOpen((v) => !v)}
            />
            {menuOpen && (
              <div className="game-setting-menu" role="menu" data-testid="game-setting-menu">
                <div className="game-info">
                  <div className="game-name">{gameName || version?.name || '地下城与勇士'}</div>
                  <div className="game-version">
                    <span className="version-info">版本号：{versionLabel || version?.version || '—'}</span>
                    {statusTip ? (
                      <span className={`version-update is-${updateStatus}`}>
                        <i className="version-dot" aria-hidden />
                        <span className="version-update-text">{statusTip}</span>
                      </span>
                    ) : null}
                  </div>
                </div>
                <div className="game-setting-list">
                  {settingItems.map((item) => (
                    <button
                      type="button"
                      key={item.key}
                      className={`game-setting-item${item.key === 'open-folder' && settingItems.length > 1 ? ' has-border' : ''}`}
                      data-testid={`gs-item-${item.key}`}
                      role="menuitem"
                      onClick={() => {
                        setMenuOpen(false);
                        onSelectSetting?.(item.key);
                      }}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              </div>
            )}
            {/* Official `Nr` agreement strip: 352px box floating 8px above the
                280x80 pill, only on the StartGame action (Ready + not running). */}
            {showAgreement && !agreementChecked && (
              <div className="game-agreement" data-testid="game-agreement-row">
                <div className="game-agreement-check">
                  <span className="agreement-tooltip" data-testid="game-agreement-tooltip">
                    请阅读并勾选下方协议
                  </span>
                  <input
                    type="checkbox"
                    className="game-agreement-checkbox"
                    data-testid="game-agreement-checkbox"
                    checked={Boolean(agreementChecked)}
                    onChange={(event) => onToggleAgreement?.(event.target.checked)}
                    aria-label="我已阅读并同意游戏协议"
                  />
                </div>
                <p className="agreement-text">
                  <span>我已阅读并同意</span>
                  {protocols.map((item, index) => (
                    <React.Fragment key={item.title}>
                      <span className="agreement-link" role="link" tabIndex={0} onClick={() => onOpenProtocol?.(item.url)}>
                        {item.title}
                      </span>
                      {index < protocols.length - 1 ? '、' : ''}
                    </React.Fragment>
                  ))}
                </p>
              </div>
            )}
          </div>
        </div>

      {active && <div className="client-download-progress" data-testid="client-download-progress">
        <div className="progress" role="progressbar" aria-label="客户端下载进度"
          aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(Math.max(0, Math.min(100, percent || 0)))}>
          <i style={{ width: `${Math.max(0, Math.min(100, percent || 0))}%` }} />
        </div>
        <div className="client-download-details" aria-live="polite">
          <span>{statusLabel(install, percent)}{canPause ? fmtSpeed(install.bytesPerSecond) : ''}</span>
          <span>{fmtBytes(install.bytesReceived) || '0 MB'}{install.bytesTotal ? ` / ${fmtBytes(install.bytesTotal)}` : ''}</span>
        </div>
      </div>}
    </div>
  );
}
