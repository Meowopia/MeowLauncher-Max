import React, { useCallback, useEffect, useRef, useState } from 'react';
import { api } from '../api.js';
import './game-migration.css';
import iconArrow from '../assets/official/launcher/icon-select-custom-arrow-mDcT9VR0.png';
import iconSSD from '../assets/official/launcher/icon-disk-ssd-DO-NXs6A.png';
import iconHDD from '../assets/official/launcher/icon-disk-hdd-DD6brO6i.png';
import iconOther from '../assets/official/launcher/icon-disk-other-DMSyMXO9.png';
import iconLoading from '../assets/official/launcher/icon-light-loading-CSs_1x_F.png';

/**
 * Official "GameMigration" window (720x438, chunk index-A2rE5sfP.js).
 * Title by state: 选择目标磁盘 / 游戏迁移中 / 迁移完成 / 迁移失败.
 * Strings and layout values are taken verbatim from the official chunk + CSS
 * module (gameMigration__k6QFK / index-CmMUR3zD.css).
 */

// The demo game lives on D: (same fake install as the system-settings storage tab).
const CURRENT_DISK = 'D:';
const GAME_SIZE_GB = 24.6;
const GAME_SIZE_BYTES = Math.round(GAME_SIZE_GB * 1024 ** 3);
const TOTAL_FILES = 27;

const DISK_ICONS = { ssd: iconSSD, hdd: iconHDD };

function formatSize(bytes) {
  if (!Number.isFinite(bytes) || bytes <= 0) return '0 GB';
  const gb = bytes / 1024 ** 3;
  if (gb >= 1024) return `${(gb / 1024).toFixed(2)} TB`;
  return `${gb.toFixed(1)} GB`;
}

function diskIcon(diskType) {
  return DISK_ICONS[diskType] || iconOther;
}

function diskLabel(disk) {
  return disk && disk.label ? disk.label : disk ? disk.name : '';
}

export default function GameMigrationWindow({ notify }) {
  const [status, setStatus] = useState('select'); // select | migrating | completed | error
  const [disks, setDisks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [selected, setSelected] = useState(null);
  const [open, setOpen] = useState(false);
  const [error, setError] = useState('');
  const [progress, setProgress] = useState({ nowBytes: 0, totalBytes: GAME_SIZE_BYTES, nowFiles: 0, totalFiles: TOTAL_FILES, stage: 'prepare' });
  const timerRef = useRef(null);
  const startedAtRef = useRef(0);

  const loadDisks = useCallback(
    async (isRefresh = false) => {
      if (isRefresh) setRefreshing(true);
      try {
        const res = await api.system.disks();
        const list = res && res.ok && res.data && Array.isArray(res.data.disks) ? res.data.disks : [];
        // Official flow excludes the disk the game is currently installed on and
        // defaults to the largest-space SSD (falling back to the largest disk).
        const candidates = list.filter((disk) => disk && disk.name !== CURRENT_DISK && disk.size > 0);
        setDisks(candidates);
        const ssd = candidates.filter((disk) => disk.diskType === 'ssd');
        const pool = ssd.length ? ssd : candidates;
        const best = pool.slice().sort((a, b) => b.free - a.free)[0] || null;
        setSelected((prev) => {
          if (prev && candidates.some((disk) => disk.name === prev.name)) {
            return candidates.find((disk) => disk.name === prev.name) || best;
          }
          return best;
        });
        if (!candidates.length) setError('没有可用的磁盘');
      } catch {
        setError('初始化失败，请重试');
        setStatus('error');
      } finally {
        setLoading(false);
        setRefreshing(false);
      }
    },
    [],
  );

  useEffect(() => {
    loadDisks(false);
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [loadDisks]);

  const clearTimer = () => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
  };

  const resetToSelect = () => {
    clearTimer();
    setStatus('select');
    setProgress({ nowBytes: 0, totalBytes: GAME_SIZE_BYTES, nowFiles: 0, totalFiles: TOTAL_FILES, stage: 'prepare' });
    loadDisks(true);
  };

  const closeWindow = () => {
    clearTimer();
    api.window.close();
  };

  const diskTooSmall = (disk) => Boolean(disk) && disk.free < GAME_SIZE_BYTES;
  const sameDisk = Boolean(selected) && selected.name === CURRENT_DISK;
  const confirmDisabled = !selected || sameDisk || diskTooSmall(selected) || loading || refreshing;

  const startMigration = () => {
    if (confirmDisabled) return;
    setOpen(false);
    setStatus('migrating');
    startedAtRef.current = Date.now();
    setProgress({ nowBytes: 0, totalBytes: GAME_SIZE_BYTES, nowFiles: 0, totalFiles: TOTAL_FILES, stage: 'prepare' });
    // UI demo: the official window receives progress events from the migration
    // service. Offline we replay a deterministic timeline with the same texts.
    timerRef.current = setInterval(() => {
      const elapsed = Date.now() - startedAtRef.current;
      const ratio = Math.min(1, elapsed / 4200);
      const nowBytes = Math.round(GAME_SIZE_BYTES * ratio);
      const nowFiles = Math.min(TOTAL_FILES, Math.floor(TOTAL_FILES * ratio));
      let stage = 'copying';
      if (ratio < 0.08) stage = 'prepare';
      else if (ratio > 0.92 && ratio < 1) stage = 'cleaning';
      if (ratio >= 1) {
        clearTimer();
        setProgress({ nowBytes: GAME_SIZE_BYTES, totalBytes: GAME_SIZE_BYTES, nowFiles: TOTAL_FILES, totalFiles: TOTAL_FILES, stage: 'done' });
        setStatus('completed');
        return;
      }
      setProgress({ nowBytes, totalBytes: GAME_SIZE_BYTES, nowFiles, totalFiles: TOTAL_FILES, stage });
    }, 90);
  };

  const cancelMigration = () => {
    clearTimer();
    // Official cancel path returns to the disk list and re-fetches it.
    resetToSelect();
  };

  const renderSelect = () => (
    <>
      <p className="gm-heading">请选择迁移的目标磁盘</p>
      <div className="gm-select">
        <button
          type="button"
          className={`gm-select-box${open ? ' is-open' : ''}`}
          onClick={() => setOpen((value) => !value)}
          aria-haspopup="listbox"
        >
          {loading ? (
            <span className="gm-refreshing">
              <img className="gm-loading" src={iconLoading} alt="" />
              加载中
            </span>
          ) : selected ? (
            <span className="gm-disk-inline">
              <i className="gm-disk-icon" style={{ backgroundImage: `url(${diskIcon(selected.diskType)})` }} aria-hidden />
              <span className="gm-disk-inline-info">
                <span className="gm-disk-name">{diskLabel(selected)}</span>
                <span className={`gm-disk-meta${diskTooSmall(selected) ? ' is-error' : ''}`}>
                  {diskTooSmall(selected) ? '空间不足' : '剩余空间'} {formatSize(selected.free)} / {formatSize(selected.size)}
                </span>
              </span>
            </span>
          ) : (
            <span className="gm-placeholder">{refreshing ? '加载中' : '请选择磁盘'}</span>
          )}
          <img className="gm-arrow" src={iconArrow} alt="" />
        </button>
        {open && !loading ? (
          <div className="gm-dropdown" role="listbox">
            {disks.map((disk) => {
              const disabled = diskTooSmall(disk);
              return (
                <button
                  key={disk.name}
                  type="button"
                  role="option"
                  aria-selected={Boolean(selected) && selected.name === disk.name}
                  className={`gm-disk-item${disabled ? ' is-disabled' : ''}`}
                  disabled={disabled}
                  onClick={() => {
                    setSelected(disk);
                    setOpen(false);
                  }}
                >
                  <i className="gm-disk-icon" style={{ backgroundImage: `url(${diskIcon(disk.diskType)})` }} aria-hidden />
                  <span className="gm-disk-info">
                    <span className="gm-disk-name">{diskLabel(disk)}</span>
                    <span className={`gm-disk-meta${disabled ? ' is-error' : ''}`}>
                      {disabled ? '空间不足' : '剩余空间'} {formatSize(disk.free)} / {formatSize(disk.size)}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>
        ) : null}
      </div>
      <p className="gm-hint">
        待迁移的游戏文件共 <span className="gm-size">{GAME_SIZE_GB} GB</span>
      </p>
    </>
  );

  const renderMigrating = () => {
    const percent = Math.min(100, Math.round((progress.nowBytes / progress.totalBytes) * 100));
    const statusText =
      progress.stage === 'prepare'
        ? '迁移准备中'
        : progress.stage === 'cleaning'
          ? '即将完成，源文件清理中'
          : `正在迁移文件（${formatSize(progress.nowBytes)} / ${formatSize(progress.totalBytes)}）`;
    return (
      <>
        <p className="gm-heading">
          迁移文件至 <span className="gm-heading-disk">{diskLabel(selected)}</span>
        </p>
        <div className="gm-progress" role="progressbar" aria-valuenow={percent} aria-valuemin={0} aria-valuemax={100}>
          <div className="gm-progress-fill" style={{ width: `${percent}%` }} />
        </div>
        <div className="gm-status">
          <span>{statusText}</span>
          <span>
            剩余文件个数: {progress.totalFiles - progress.nowFiles} / {progress.totalFiles}
          </span>
        </div>
      </>
    );
  };

  const renderCompleted = () => <p className="gm-done">已成功迁移至 {diskLabel(selected)}</p>;

  const renderError = () => (
    <div className="gm-error">
      <p>迁移失败，请重试</p>
      <p>错误原因：{error || '迁移服务不可用'}</p>
    </div>
  );

  return (
    <div className="cmn-content gm-root">
      <div className="gm-body">
        {status === 'select' ? renderSelect() : null}
        {status === 'migrating' ? renderMigrating() : null}
        {status === 'completed' ? renderCompleted() : null}
        {status === 'error' ? renderError() : null}
      </div>
      <div className="gm-footer">
        {status === 'select' ? (
          <>
            <button type="button" className="gm-btn" onClick={closeWindow}>
              取消
            </button>
            <button type="button" className={`gm-btn is-primary${confirmDisabled ? ' is-disabled' : ''}`} disabled={confirmDisabled} onClick={startMigration}>
              开始迁移
            </button>
          </>
        ) : null}
        {status === 'migrating' ? (
          <button type="button" className="gm-btn" onClick={cancelMigration}>
            取消迁移
          </button>
        ) : null}
        {status === 'completed' || status === 'error' ? (
          <button type="button" className="gm-btn is-primary" onClick={closeWindow}>
            确定
          </button>
        ) : null}
      </div>
    </div>
  );
}
