import React from 'react';
import { AGREEMENTS } from '../agreements.js';
import { api } from '../api.js';

// Official lobby game modals (`index-UfOIYXJv.js`):
// - FixModeSelectModal (`Je` title 游戏修复, 720x438, confirmText 快速修复(推荐) / cancelText 完整修复)
// - LocateGameModal  (`Je` title 定位本地游戏, 720x438, contentType info, dynamic states)
// - `_e.info` / `_e.confirm` generic shells (720x438) used by the game setting menu.
// All of them share the 720x438 official modal frame; our shell mirrors the
// measured `Je`/`_e` frames already used by the quit dialog and resolution tip.

function GameModalFrame({ testId, title, titleExtra, onClose, className = '', footer = null, children }) {
  return (
    <div className="overlay" onClick={onClose}>
      <div
        className={`modal game-modal ${className}`}
        data-testid={testId}
        onClick={(event) => event.stopPropagation()}
      >
        <div className="modal-head">
          <h2>
            {title}
            {titleExtra ? <span className="modal-title-extra">{titleExtra}</span> : null}
          </h2>
          <button type="button" className="x" aria-label="关闭" onClick={onClose}>
            ×
          </button>
        </div>
        <div className="modal-body">{children}</div>
        {footer ? <div className="modal-footer">{footer}</div> : null}
      </div>
    </div>
  );
}

// 游戏修复（官方 FixModeSelectModal）：先快速修复、再完整修复是官方推荐路径。
export function FixModeSelectModal({ open, gameName, busy, onQuick, onFull, onClose }) {
  if (!open) return null;
  return (
    <GameModalFrame testId="fix-mode-modal" title="游戏修复" titleExtra={gameName} onClose={onClose}>
      <div className="game-modal-text text-center">
        如果游戏启动遇到问题，建议先尝试快速修复。若快速修复仍无法正常启动，再尝试完整修复。完整修复流程耗费时间更长
      </div>
      <div className="game-modal-actions">
        <button
          type="button"
          className="btn primary"
          data-testid="fix-mode-quick"
          disabled={Boolean(busy)}
          onClick={onQuick}
        >
          快速修复(推荐)
        </button>
        <button
          type="button"
          className="btn ghost"
          data-testid="fix-mode-full"
          disabled={Boolean(busy)}
          onClick={onFull}
        >
          完整修复
        </button>
      </div>
    </GameModalFrame>
  );
}

// 定位本地游戏（官方 LocateGameModal）：default / locating / not-found / located。
const LOCATE_TITLES = {
  default: '定位本地游戏',
  locating: '查找游戏中',
  'not-found': '未找到本地游戏',
  located: '已找到本地游戏',
};

export function LocateGameModal({ open, state = 'default', path = '', manual = false, busy, onManual, onAuto, onRetry, onConfirm, onClose }) {
  if (!open) return null;
  const phase = state;
  const title = LOCATE_TITLES[phase] || LOCATE_TITLES.default;
  return (
    <GameModalFrame testId="locate-modal" title={title} onClose={onClose}>
      {phase === 'locating' ? (
        <div className="game-modal-text text-center locate-locating">
          <i className="locate-loading" aria-hidden />
          正在为您查找本地游戏
        </div>
      ) : phase === 'not-found' ? (
        <div className="game-modal-text text-center max-w-408">
          {manual
            ? '当前路径未能找到您已安装的游戏，建议尝试「自动查找」以快速识别游戏安装路径'
            : '未能找到您已安装的游戏'}
        </div>
      ) : phase === 'located' ? (
        <div className="game-modal-text text-center">
          已为您查找到本地已安装的游戏目录：{path}
        </div>
      ) : (
        <div className="game-modal-text text-center max-w-408">
          请通过自动查找，或手动选择游戏所在目录，定位本地已安装的游戏。
        </div>
      )}

      <div className="game-modal-actions">
        {phase === 'default' && (
          <>
            <button type="button" className="btn primary" data-testid="locate-manual" onClick={onManual}>
              手动定位
            </button>
            <button type="button" className="btn ghost" data-testid="locate-auto" onClick={onAuto}>
              自动查找
            </button>
          </>
        )}
        {phase === 'not-found' && (
          <>
            <button type="button" className="btn primary" data-testid="locate-retry" onClick={onRetry}>
              重新定位
            </button>
            {manual && (
              <button type="button" className="btn ghost" data-testid="locate-auto" onClick={onAuto}>
                自动查找
              </button>
            )}
          </>
        )}
        {phase === 'located' && (
          <button type="button" className="btn primary" data-testid="locate-confirm" disabled={Boolean(busy)} onClick={onConfirm}>
            确认定位
          </button>
        )}
      </div>
    </GameModalFrame>
  );
}

// `_e.info` shell: title（默认 提示）+ 正文 + 单个确认按钮（官方 info 的 okText/确定）。
export function GameInfoModal({ open, title = '提示', content, okText = '确定', onClose }) {
  if (!open) return null;
  return (
    <GameModalFrame testId="game-info-modal" title={title} onClose={onClose}>
      <div className="game-modal-text text-center">{content}</div>
      <div className="game-modal-actions">
        <button type="button" className="btn primary" data-testid="game-info-ok" onClick={onClose}>
          {okText}
        </button>
      </div>
    </GameModalFrame>
  );
}

// `_e.confirm` shell (720x438): used by 取消下载 / 退出游戏 in the game setting menu.
export function GameConfirmModal({ open, title = '提示', content, okText = '确定', cancelText = '取消', onOk, onCancel, onClose }) {
  if (!open) return null;
  return (
    <GameModalFrame testId="game-confirm-modal" title={title} onClose={onClose}>
      <div className="game-modal-text text-center">{content}</div>
      <div className="game-modal-actions">
        <button type="button" className="btn ghost" data-testid="game-confirm-cancel" onClick={onCancel || onClose}>
          {cancelText}
        </button>
        <button type="button" className="btn primary" data-testid="game-confirm-ok" onClick={onOk}>
          {okText}
        </button>
      </div>
    </GameModalFrame>
  );
}

// 游戏修复确认（官方 gameFixModal）: before the fix-mode dialog the official client
// asks 检测到本地游戏资源异常，请确认是否修复？; 重新定位 boots the locate dialog.
export function FixConfirmModal({ open, gameName, onConfirm, onRelocate, onClose }) {
  if (!open) return null;
  return (
    <GameModalFrame testId="game-fix-confirm-modal" title="游戏修复" titleExtra={gameName} onClose={onClose}>
      <div className="game-modal-text text-center">检测到本地游戏资源异常，请确认是否修复？</div>
      <div className="game-modal-actions">
        <button type="button" className="btn ghost" data-testid="fix-confirm-relocate" onClick={onRelocate}>
          重新定位
        </button>
        <button type="button" className="btn primary" data-testid="fix-confirm-ok" onClick={onConfirm}>
          修复游戏
        </button>
      </div>
    </GameModalFrame>
  );
}

// 开始游戏前协议（官方 gameAgreementModal `Tp`）：640x400, title 登录提示,
// confirmText 同意勾选并继续 / cancelText 取消. Links open the browser window.
export function GameAgreementModal({ open, gameName, onAccept, onCancel, onClose }) {
  if (!open) return null;
  return (
    <div className="overlay" onClick={onClose}>
      <div
        className="modal agreement-modal"
        data-testid="game-agreement-modal"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="modal-head">
          <h2>
            登录提示
            {gameName ? <span className="modal-title-extra">{gameName}</span> : null}
          </h2>
          <button type="button" className="x" aria-label="关闭" onClick={onClose}>
            ×
          </button>
        </div>
        <div className="modal-body">
          <p className="agreement-text">
            <span>为更好的保护你的合法权益，请阅读并同意</span>
            {AGREEMENTS.map((item) => (
              <span
                key={item.title}
                className="agreement-link"
                role="link"
                tabIndex={0}
                onClick={() => api.window.openBrowser(item.url)}
              >
                《{item.title}》
              </span>
            ))}
          </p>
          <div className="agreement-actions">
            <button type="button" className="btn ghost" data-testid="game-agreement-cancel" onClick={onCancel}>
              取消
            </button>
            <button type="button" className="btn primary" data-testid="game-agreement-accept" onClick={onAccept}>
              同意勾选并继续
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// 游戏错误弹窗（官方 gameErrorModal `sp`）：title 提示, confirmText 确定,
// 720x438, titleExtraText 游戏名, 正文 【解决方案】+ 报错内容 + （错误码：…）,
// 官方在 moduleKey 存在时追加「问题反馈」入口（打开问题反馈窗口）。
export function GameErrorModal({
  open,
  title = '提示',
  gameName,
  solution = '',
  codeDesc = '',
  errorCode = '',
  okText = '确定',
  onOk,
  onFeedback,
  onClose,
}) {
  if (!open) return null;
  return (
    <GameModalFrame testId="game-error-modal" title={title} titleExtra={gameName} onClose={onClose}>
      <div className="game-error-content">
        {solution ? <div className="game-error-solution">【解决方案】{solution}</div> : null}
        {codeDesc ? <div className="game-error-codeDesc">{codeDesc}</div> : null}
        {errorCode ? <div className="game-error-code">（错误码：{errorCode}）</div> : null}
      </div>
      <div className="game-modal-actions">
        {onFeedback ? (
          <button type="button" className="btn ghost" data-testid="game-error-feedback" onClick={onFeedback}>
            问题反馈
          </button>
        ) : null}
        <button type="button" className="btn primary" data-testid="game-error-ok" onClick={onOk || onClose}>
          {okText}
        </button>
      </div>
    </GameModalFrame>
  );
}

// 游戏更新（官方 gameUpgradeModal `up`，`index-UfOIYXJv.js` @193572）：720x438,
// title 游戏更新, confirmText 确定 / cancelText 取消, titleExtraText 游戏名,
// 正文 contentWrapper = 版本号 + 更新内容（官方 `.gameUpgradeModal .content{max-height:104px}`.
export function GameUpgradeModal({
  open,
  gameName,
  newVersion = '',
  versionDescription = '',
  confirmText = '确定',
  cancelText = '取消',
  onConfirm,
  onCancel,
  onClose,
}) {
  if (!open) return null;
  return (
    <GameModalFrame
      testId="game-upgrade-modal"
      className="game-upgrade-modal"
      title="游戏更新"
      titleExtra={gameName}
      onClose={onClose}
    >
      <div className="upgrade-content">
        <div className="upgrade-field">
          <div className="upgrade-title">版本号</div>
          <div className="upgrade-value">{newVersion}</div>
        </div>
        <div className="upgrade-field">
          <div className="upgrade-title">更新内容</div>
          <div className="upgrade-value upgrade-desc">{versionDescription}</div>
        </div>
      </div>
      <div className="game-modal-actions">
        <button type="button" className="btn ghost" data-testid="game-upgrade-cancel" onClick={onCancel}>
          {cancelText}
        </button>
        <button type="button" className="btn primary" data-testid="game-upgrade-confirm" onClick={onConfirm}>
          {confirmText}
        </button>
      </div>
    </GameModalFrame>
  );
}

// 建议开启自动更新（官方 autoUpgradeModal `hp` @195380）：720x438,
// title 建议保持您游戏为最新版本, 自定义 footer [开启自动更新][下次再说] + 「不再提醒」.
export function AutoUpdateModal({ open, gameName, defaultChecked = false, onEnable, onLater, onClose }) {
  const [noRemind, setNoRemind] = React.useState(defaultChecked);
  if (!open) return null;
  return (
    <GameModalFrame
      testId="auto-update-modal"
      className="auto-update-modal"
      title="建议保持您游戏为最新版本"
      titleExtra={gameName}
      onClose={onClose}
      footer={
        <div className="auto-modal-footer">
          <button type="button" className="btn primary" data-testid="auto-update-enable" onClick={() => onEnable?.(noRemind)}>
            开启自动更新
          </button>
          <button type="button" className="btn ghost" data-testid="auto-update-later" onClick={() => onLater?.(noRemind)}>
            下次再说
          </button>
        </div>
      }
    >
      <div className="auto-modal-content">
        <div className="auto-modal-text">
          <div>我们提供了自动更新功能，启动器运行时将自动更新游戏，</div>
          <div>时刻保持您的游戏版本最新。</div>
        </div>
        <label className="do-not-remind">
          <input
            type="checkbox"
            data-testid="auto-update-noremind"
            checked={noRemind}
            onChange={(event) => setNoRemind(event.target.checked)}
          />
          <span>不再提醒</span>
        </label>
      </div>
    </GameModalFrame>
  );
}

// 版本预下载开启提醒（官方 autoPreDownloadModal `Sp` @196528）：720x438,
// title 版本预下载开启提醒, footer [开启自动预下载(宽200)][下次再说] + 「不再提醒」.
export function AutoPreDownloadModal({ open, gameName, defaultChecked = false, onEnable, onLater, onClose }) {
  const [noRemind, setNoRemind] = React.useState(defaultChecked);
  if (!open) return null;
  return (
    <GameModalFrame
      testId="auto-predownload-modal"
      className="auto-predownload-modal"
      title="版本预下载开启提醒"
      titleExtra={gameName}
      onClose={onClose}
      footer={
        <div className="auto-modal-footer">
          <button type="button" className="btn primary wide" data-testid="auto-predownload-enable" onClick={() => onEnable?.(noRemind)}>
            开启自动预下载
          </button>
          <button type="button" className="btn ghost" data-testid="auto-predownload-later" onClick={() => onLater?.(noRemind)}>
            下次再说
          </button>
        </div>
      }
    >
      <div className="auto-modal-content">
        <div className="auto-modal-text">
          <div>游戏新版本预下载即将开放，启用自动预下载功能，</div>
          <div>将自动为您开始新版本预下载。</div>
        </div>
        <label className="do-not-remind">
          <input
            type="checkbox"
            data-testid="auto-predownload-noremind"
            checked={noRemind}
            onChange={(event) => setNoRemind(event.target.checked)}
          />
          <span>不再提醒</span>
        </label>
      </div>
    </GameModalFrame>
  );
}

// Official byte formatter used by `gamePathModal` (`Jt` in index-UfOIYXJv.js; the
// helper itself lives in an imported util chunk). Sizes are shown with two decimals
// and binary units, e.g. 4.00 GB / 384.00 KB.
export function fmtSize(bytes) {
  const value = Number(bytes) || 0;
  if (value <= 0) return '0 B';
  if (value >= 1024 ** 3) return `${(value / 1024 ** 3).toFixed(2)} GB`;
  if (value >= 1024 ** 2) return `${(value / 1024 ** 2).toFixed(2)} MB`;
  if (value >= 1024) return `${(value / 1024).toFixed(2)} KB`;
  return `${value.toFixed(0)} B`;
}

// 安装位置（官方 gamePathModal `ip()` @192350）：720x438, 底部按钮
// [已安装，定位路径][立即安装], 正文 = 游戏版本下拉 + 资源包/解压空间 +
// 安装路径输入（修改路径 + SSD 标签）+ 可用空间 + 路径无效提示.
export function InstallPathModal({
  open,
  gameName,
  versionOptions = [],
  version = '',
  path: installPath = '',
  diskType = 'UNKNOWN',
  freeSpace = 0,
  packageSize = 0,
  extractSize = 0,
  invalidReason = '',
  busy = false,
  onVersionChange,
  onPathChange,
  onPathBlur,
  onBrowse,
  onLocate,
  onInstall,
  onClose,
}) {
  if (!open) return null;
  const isSsd = String(diskType).toLowerCase() === 'ssd';
  const invalid = Boolean(invalidReason || !installPath);
  const options = Array.isArray(versionOptions) ? versionOptions : [];
  return (
    <GameModalFrame
      testId="game-path-modal"
      className="game-path-modal"
      title="安装位置"
      titleExtra={gameName}
      onClose={onClose}
    >
      <div className="path-content">
        <div className="path-version">
          <span className="path-label">游戏版本</span>
          <select
            className="path-select"
            data-testid="game-path-version"
            value={version}
            disabled={busy || options.length === 0}
            onChange={(event) => onVersionChange?.(event.target.value)}
          >
            {options.length === 0 ? <option value="">请选择游戏版本</option> : null}
            {options.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>
        <div className="disk-space">
          <div className="base-package-info">
            <span>资源包大小：{fmtSize(packageSize)}</span>
            <span>解压所需空间：{fmtSize(extractSize)}</span>
          </div>
        </div>
        <div className="path-info">
          <span className="path-label">安装路径</span>
          <input
            className="path-input"
            data-testid="game-path-input"
            value={installPath}
            placeholder="请选择安装路径"
            disabled={busy}
            onChange={(event) => onPathChange?.(event.target.value)}
            onBlur={() => onPathBlur?.()}
          />
          {isSsd ? (
            <span className="ssd-tag" title="当前安装在固态硬盘上，会获得更流畅的游戏安装及启动体验">
              SSD
            </span>
          ) : null}
          <button type="button" className="btn ghost path-browse" data-testid="game-path-browse" disabled={busy} onClick={onBrowse}>
            修改路径
          </button>
        </div>
        {invalidReason ? <div className="error-message">{invalidReason}</div> : null}
        <div className="disk-space disk-content">
          <span>可用空间：{fmtSize(freeSpace)}</span>
        </div>
      </div>
      <div className="game-modal-actions">
        <button type="button" className="btn ghost" data-testid="game-path-locate" disabled={busy} onClick={onLocate}>
          已安装，定位路径
        </button>
        <button
          type="button"
          className="btn primary"
          data-testid="game-path-install"
          disabled={Boolean(busy) || invalid}
          onClick={onInstall}
        >
          立即安装
        </button>
      </div>
    </GameModalFrame>
  );
}

// SSD 切换提醒（官方 ssdWarningModal @192350 附近）：600x323, title 提示,
// 正文「使用固态硬盘能有效提升游戏安装速度，建议保持固态硬盘（X:\）为安装路径，
// 确认要切换至新路径吗？」按钮 [取消][确认].
export function SsdWarningModal({ open, suggestedRoot = '', onConfirm, onCancel, onClose }) {
  if (!open) return null;
  return (
    <GameModalFrame
      testId="ssd-warning-modal"
      className="ssd-warning-modal"
      title="提示"
      onClose={onClose || onCancel}
    >
      <div className="ssd-warning">
        使用固态硬盘能有效提升游戏安装速度，建议保持固态硬盘
        <span className="ssd-root-path">（{suggestedRoot || 'C:\\'}）</span>
        为安装路径，确认要切换至新路径吗？
      </div>
      <div className="game-modal-actions">
        <button type="button" className="btn ghost" data-testid="ssd-warning-cancel" onClick={onCancel}>
          取消
        </button>
        <button type="button" className="btn primary" data-testid="ssd-warning-confirm" onClick={onConfirm}>
          确认
        </button>
      </div>
    </GameModalFrame>
  );
}

// 游戏运行中更新下载错误（官方 downloadErrGameRunningModal `Pp` @202133）：720x438,
// title / content / actionBtnText 由更新流程下发；confirmText 重试 / cancelText 取消；
// 正文 update-content + 常显 tooltip「本操作会强制关闭所有游戏进程，请谨慎选择」+
// 可点击的 action（官方 quitAllGameInstances）.
export function DownloadErrGameRunningModal({
  open,
  title = '游戏更新',
  content = '',
  actionBtnText = '',
  confirmText = '重试',
  gameName,
  onAction,
  onRetry,
  onCancel,
  onClose,
}) {
  if (!open) return null;
  return (
    <GameModalFrame
      testId="download-err-modal"
      className="download-err-modal"
      title={title}
      titleExtra={gameName}
      onClose={onClose}
    >
      <div className="download-err-content">
        <div className="update-content">{content}</div>
        <div className="update-tooltip">本操作会强制关闭所有游戏进程，请谨慎选择</div>
        {actionBtnText ? (
          <button type="button" className="update-btn" data-testid="download-err-action" onClick={onAction}>
            {actionBtnText}
          </button>
        ) : null}
      </div>
      <div className="game-modal-actions">
        <button type="button" className="btn ghost" data-testid="download-err-cancel" onClick={onCancel}>
          取消
        </button>
        <button type="button" className="btn primary" data-testid="download-err-retry" onClick={onRetry}>
          {confirmText}
        </button>
      </div>
    </GameModalFrame>
  );
}
