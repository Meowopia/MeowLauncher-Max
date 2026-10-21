import React, { useCallback, useEffect, useRef, useState } from 'react';
import './helper.css';
import { api } from '../api.js';

// Official launcher renderer assets (extracted from
// `dist/main/renderer/assets/`, see docs/16) — used for pixel-faithful cards.
import avatarDefault from '../assets/official/launcher/icon-default-user-avatar-BsxKX3e3.png';
import iconQQ from '../assets/official/launcher/icon-QQ-BXbAy_bC.png';
import iconWechat from '../assets/official/launcher/icon-wechat-DbbxkA0O.png';
import iconSelectArrow from '../assets/official/launcher/icon-select-custom-arrow-mDcT9VR0.png';
import iconWarning from '../assets/official/launcher/icon-modal-warning-mUMSARtG.png';
import mouseLeft from '../assets/official/launcher/mouse-left-Cautkz0y.png';
import mouseRight from '../assets/official/launcher/mouse-right-isY1SeSL.png';
import shotAutoPick from '../assets/official/launcher/else-setting-01-YxSb4sDM.png';
import shotDps from '../assets/official/launcher/else-setting-02-CjB6nguv.png';
import shotFireLeft from '../assets/official/launcher/mouse-setting-01-DHX_Tpnm.png';

/**
 * Official launcher Helper window (小助手 / 辅助设置), 900x680, frameless.
 *
 * Rebuilt from the official launcher chunk
 * `dist/main/renderer/assets/index-kfNzPbLj.js` (329,638 chars):
 * - window config `HelperWindowConfig`: common.html + hash `helper`, 900x680,
 *   resizable false, transparent, hidden titlebar;
 * - root component `<ModalTab items=[双开同步/按键连发/截图设置/技能连招/鼠标辅助/其他设置]>`
 *   with a bottom-left 纯净模式 switch;
 * - per-tab layout, labels and copy strings are reproduced below;
 * - game-side plugin behaviour (injection, hotkeys, screenshot, DPS) is out of
 *   scope for a launcher shell, so switches/inputs keep local demo state and
 *   every action reports a local-only notice.
 */

const STORAGE_KEY = 'meow.helper.settings';

const HELPER_TABS = [
  { key: 'synchronization', label: '双开同步' },
  { key: 'rapidFire', label: '按键连发' },
  { key: 'screenshotSetting', label: '截图设置' },
  { key: 'skillCombo', label: '技能连招' },
  { key: 'mouseAuxiliary', label: '鼠标辅助' },
  { key: 'elseSetting', label: '其他设置' },
];

const PROFESSIONS = [
  '全部',
  '鬼剑士',
  '女格斗',
  '男枪手',
  '魔法师',
  '圣职者',
  '女枪手',
  '暗夜使者',
  '男格斗',
  '男法师',
  '黑暗武士',
  '缔造者',
  '女鬼剑',
  '守护者',
  '魔枪手',
  '女圣职',
  '枪剑士',
  '弓箭手',
  '帝国骑士',
];

const SKILL_SETS = {
  鬼剑士: ['上挑', '崩山击', '十字斩', '噬魂之手', '怒气爆发', '崩山裂地斩', '暴走', '大崩', '血气之刃', '血之狂暴'],
  女格斗: ['崩拳', '碎骨', '寸拳', '闪电之舞', '武神强踢', '升龙拳', '纷影连环踢', '霸体护甲'],
  男枪手: ['膝撞', '浮空弹', '踏射', '爆头一击', '乱射', '移动射击', '疯狂屠戮', '双鹰回旋'],
  魔法师: ['魔法星弹', '杰克爆弹', '冰霜雪人', '空中南瓜', '替身草人', '元素轰炸', '湮灭黑洞', '天雷'],
  default: ['技能1', '技能2', '技能3', '技能4', '技能5', '技能6', '技能7', '技能8'],
};

const RAPID_FIRE_DEFAULT_ROWS = [{ id: 1, keyBind: '', interval: 50, profession: ['全部'] }];

const DPS_COLOR_MODES = [
  { value: 'byProfession', label: '按职业分配颜色' },
  { value: 'byPlayerId', label: '按玩家分配颜色' },
  { value: 'uniform', label: '相同颜色' },
];

const MOUSE_MODES = [
  { value: '1', label: '单击按住开始', preview: 'single' },
  { value: '2', label: '双击按住开始', preview: 'double' },
  { value: '3', label: '左单击/右双击按住开始', preview: 'mixed' },
];

const DEFAULT_SETTINGS = {
  pureModeEnabled: false,
  synchronization: { enabled: false, hotkey: '' },
  rapidFire: { enabled: false, hotkey: '', rows: RAPID_FIRE_DEFAULT_ROWS },
  screenshot: {
    enabled: false,
    triggers: { primordialDrop: true, enhance12: true, amplify10: true },
    manualHotkey: '',
    savePath: 'D:\\MeowLauncher\\Screenshot',
  },
  skillCombo: { enabled: false, hotkey: '', profession: '鬼剑士', plans: [] },
  mouse: {
    enabled: false,
    leftClick: true,
    rightClick: false,
    mode: '1',
    fireLeftEnabled: false,
    fireLeftHotkey: '',
    fireLeftSkillKey: '',
    fireLeftDuration: '300',
  },
  other: { autoPickEnabled: false, autoPickAttackKey: '', dpsEnabled: false, dpsColorMode: 'byProfession' },
};

function mergeSettings(raw) {
  if (!raw || typeof raw !== 'object') return DEFAULT_SETTINGS;
  return {
    ...DEFAULT_SETTINGS,
    ...raw,
    synchronization: { ...DEFAULT_SETTINGS.synchronization, ...(raw.synchronization || {}) },
    rapidFire: { ...DEFAULT_SETTINGS.rapidFire, ...(raw.rapidFire || {}) },
    screenshot: {
      ...DEFAULT_SETTINGS.screenshot,
      ...(raw.screenshot || {}),
      triggers: { ...DEFAULT_SETTINGS.screenshot.triggers, ...((raw.screenshot || {}).triggers || {}) },
    },
    skillCombo: { ...DEFAULT_SETTINGS.skillCombo, ...(raw.skillCombo || {}) },
    mouse: { ...DEFAULT_SETTINGS.mouse, ...(raw.mouse || {}) },
    other: { ...DEFAULT_SETTINGS.other, ...(raw.other || {}) },
  };
}

function loadSettings() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    return mergeSettings(raw ? JSON.parse(raw) : null);
  } catch {
    return DEFAULT_SETTINGS;
  }
}

function loadSubAccounts() {
  try {
    const raw = window.localStorage.getItem('meow.subaccounts');
    const list = raw ? JSON.parse(raw) : [];
    return Array.isArray(list) ? list : [];
  } catch {
    return [];
  }
}

// ---- shared controls -----------------------------------------------------------

function Switch({ checked, onChange, title }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      title={title}
      className={`hl-switch${checked ? ' is-on' : ''}`}
      onClick={() => onChange(!checked)}
    >
      <span className="hl-switch-label is-on">ON</span>
      <span className="hl-switch-label is-off">OFF</span>
      <i className="hl-switch-dot" />
    </button>
  );
}

function Tip({ text, img }) {
  const [open, setOpen] = useState(false);
  return (
    <span className="hl-tip-wrap" onMouseEnter={() => setOpen(true)} onMouseLeave={() => setOpen(false)}>
      <span className="hl-tip" role="img" aria-label="提示">
        ?
      </span>
      {open ? (
        <span className={`hl-tip-panel${img ? ' has-img' : ''}`} role="tooltip">
          <span className="hl-tip-text">{text}</span>
          {img ? <img className="hl-tip-img" src={img} alt="" width={482} height={280} /> : null}
        </span>
      ) : null}
    </span>
  );
}

function Row({ title, tip, tipImage, warning, children, divider = true, stacked = false }) {
  return (
    <div className={`hl-row${divider ? ' is-divider' : ''}${stacked ? ' is-stacked' : ''}`}>
      <div className="hl-row-main">
        <span className="hl-row-title">{title}</span>
        {tip ? <Tip text={tip} img={tipImage} /> : null}
        {warning ? <span className="hl-warn">{warning}</span> : null}
      </div>
      {children ? <div className="hl-row-ctl">{children}</div> : null}
    </div>
  );
}

function CheckChip({ checked, onChange, children }) {
  return (
    <button
      type="button"
      aria-pressed={checked}
      className={`hl-chip${checked ? ' is-checked' : ''}`}
      onClick={() => onChange(!checked)}
    >
      <span className="hl-chip-box">{checked ? '✓' : ''}</span>
      <span className="hl-chip-text">{children}</span>
    </button>
  );
}

function RadioCard({ checked, onSelect, label, children, compact = false }) {
  return (
    <button
      type="button"
      role="radio"
      aria-checked={checked}
      className={`hl-radio-card${checked ? ' is-checked' : ''}${compact ? ' is-compact' : ''}`}
      onClick={onSelect}
    >
      <span className="hl-radio-dot" />
      <span className="hl-radio-label">{label}</span>
      {children ? <span className="hl-radio-body">{children}</span> : null}
    </button>
  );
}

function MouseGraphic({ side }) {
  return <img className={`hl-mouse-img is-${side}`} src={side === 'right' ? mouseRight : mouseLeft} alt="" />;
}

function ShortcutInput({ value, onChange, placeholder = '未使用', maxKeys = 4, disabled = false }) {
  const [recording, setRecording] = useState(false);

  useEffect(() => {
    if (!recording) return undefined;
    const onKeyDown = (event) => {
      event.preventDefault();
      event.stopPropagation();
      if (event.key === 'Escape') {
        setRecording(false);
        return;
      }
      if (event.key === 'Backspace' || event.key === 'Delete') {
        onChange('');
        setRecording(false);
        return;
      }
      const isModifier = event.key === 'Control' || event.key === 'Shift' || event.key === 'Alt' || event.key === 'Meta';
      const mainKey = isModifier ? '' : event.key === ' ' ? 'Space' : event.key.length === 1 ? event.key.toUpperCase() : event.key;
      if (maxKeys === 1) {
        if (!mainKey) return;
        onChange(mainKey);
        setRecording(false);
        return;
      }
      const parts = [];
      if (event.ctrlKey) parts.push('Ctrl');
      if (event.shiftKey) parts.push('Shift');
      if (event.altKey) parts.push('Alt');
      if (mainKey) parts.push(mainKey);
      if (parts.length === 0 || parts.length > maxKeys) return;
      onChange(parts.join('+'));
      setRecording(false);
    };
    window.addEventListener('keydown', onKeyDown, true);
    return () => window.removeEventListener('keydown', onKeyDown, true);
  }, [recording, onChange, maxKeys]);

  return (
    <button
      type="button"
      disabled={disabled}
      className={`hl-shortcut${recording ? ' is-recording' : ''}${value ? ' has-value' : ''}`}
      onClick={() => {
        if (!disabled) setRecording((prev) => !prev);
      }}
    >
      {recording ? '请按下快捷键…' : value || placeholder}
    </button>
  );
}

function NumberInput({ value, min, max, onCommit, width }) {
  const [draft, setDraft] = useState(String(value));
  useEffect(() => {
    setDraft(String(value));
  }, [value]);
  const commit = () => {
    const num = Number(draft);
    if (!Number.isFinite(num) || draft === '') {
      setDraft(String(value));
      return;
    }
    const next = Math.min(max, Math.max(min, Math.round(num)));
    onCommit(next);
    setDraft(String(next));
  };
  return (
    <input
      className="hl-input hl-input-num"
      style={width ? { width } : undefined}
      value={draft}
      onChange={(event) => setDraft(event.target.value.replace(/[^\d.]/g, ''))}
      onBlur={commit}
      onKeyDown={(event) => {
        if (event.key === 'Enter') event.currentTarget.blur();
      }}
    />
  );
}

function ProfessionCell({ selected, onChange }) {
  const [open, setOpen] = useState(false);
  const anchorRef = useRef(null);

  useEffect(() => {
    if (!open) return undefined;
    const onDown = (event) => {
      if (anchorRef.current && !anchorRef.current.contains(event.target)) setOpen(false);
    };
    document.addEventListener('mousedown', onDown);
    return () => document.removeEventListener('mousedown', onDown);
  }, [open]);

  const isAll = selected.includes('全部');
  const names = selected.filter((item) => item !== '全部');
  const summary = isAll ? '全部' : names.join('、');

  const toggle = (profession, next) => {
    if (profession === '全部') {
      onChange(next ? [...PROFESSIONS] : []);
      return;
    }
    let list = [...selected];
    if (next) {
      list = [...list.filter((item) => item !== '全部'), profession];
      if (list.filter((item) => item !== '全部').length >= PROFESSIONS.length - 1) list = [...PROFESSIONS];
    } else {
      list = list.filter((item) => item !== profession && item !== '全部');
    }
    onChange(list);
  };

  return (
    <div className="hl-prof-cell" ref={anchorRef}>
      <button type="button" className="hl-prof-trigger" onClick={() => setOpen((prev) => !prev)}>
        <span className={`hl-prof-text${summary ? '' : ' is-empty'}`}>{summary || '未选择'}</span>
        <img className="hl-caret" src={iconSelectArrow} alt="" />
      </button>
      {open ? (
        <div className="hl-prof-pop">
          <div className="hl-prof-grid">
            {PROFESSIONS.map((profession) => (
              <CheckChip
                key={profession}
                checked={selected.includes(profession)}
                onChange={(next) => toggle(profession, next)}
              >
                {profession}
              </CheckChip>
            ))}
          </div>
        </div>
      ) : null}
    </div>
  );
}

function ConfirmDialog({ text, onCancel, onOk }) {
  return (
    <div className="hl-confirm-mask">
      <div className="hl-confirm" role="dialog" aria-modal="true">
        <div className="hl-confirm-title">
          <img className="hl-confirm-icon" src={iconWarning} alt="" />
          <span>提示</span>
        </div>
        <div className="hl-confirm-text">{text}</div>
        <div className="hl-confirm-actions">
          <button type="button" className="hl-ghost" onClick={onCancel}>
            取消
          </button>
          <button type="button" className="hl-primary" onClick={onOk}>
            确定
          </button>
        </div>
      </div>
    </div>
  );
}

// ---- 双开同步 ------------------------------------------------------------------

function removeSubAccount(qq) {
  try {
    const list = loadSubAccounts().filter((item) => item.qq !== qq);
    window.localStorage.setItem('meow.subaccounts', JSON.stringify(list));
  } catch {
    /* storage unavailable: keep in-memory only */
  }
}

function SyncTab({ state, onPatch, notify, openCommon }) {
  const [, forceRender] = useState(0);
  // Official `gameAccount` (see docs/29): a card whose account is playing shows
  // the 游戏中 footer instead of the hover mask; while any game runs every other
  // card gets the disabled start overlay (`startGameDisable`).
  const [gameStatus, setGameStatus] = useState(null);
  useEffect(() => {
    let alive = true;
    const read = async () => {
      try {
        const res = await api.games.status();
        if (alive) setGameStatus(res?.data || res || null);
      } catch {
        /* window closed or bridge unavailable */
      }
    };
    read();
    const timer = window.setInterval(read, 1500);
    return () => {
      alive = false;
      window.clearInterval(timer);
    };
  }, []);
  const gameRunning = Boolean(gameStatus?.running);
  const accounts = loadSubAccounts();
  const cards = [
    { id: 'demo-main', label: '演示主账号', channel: 'qq', main: true, removable: false, inGame: gameRunning },
    ...accounts.slice(0, 4).map((item, index) => ({
      id: `sub-${item.qq || index}`,
      label: item.qq || `小号${index + 1}`,
      channel: 'wechat',
      main: false,
      removable: true,
      inGame: false,
      disabled: gameRunning,
    })),
  ];

  const removeSub = (qq) => {
    removeSubAccount(qq);
    forceRender((prev) => prev + 1);
    notify('已解除小号绑定（本地记录）');
  };

  return (
    <section className="hl-tab-body">
      <Row title="双开同步" tip="开启后可通过热键同步两个游戏窗口的操作" divider>
        <Switch checked={state.enabled} onChange={(next) => onPatch({ enabled: next })} />
      </Row>
      <Row title="开启/关闭热键（支持组合键）" divider>
        <ShortcutInput value={state.hotkey} onChange={(next) => onPatch({ hotkey: next })} maxKeys={4} />
      </Row>
      <ul className="hl-tips">
        <li>1、通过多账号绑定后，可任意运行绑定的两个账号进行游戏</li>
        <li>2、切换至任意游戏窗口，按下热键即可进行同步</li>
      </ul>
      <h4 className="hl-account-head">点击账号进入游戏</h4>
      <div className="hl-account-grid">
        {cards.map((card) => {
          const removeBtn = card.removable ? (
            <i
              className="hl-account-remove"
              role="button"
              tabIndex={0}
              title="解除绑定"
              onClick={(event) => {
                event.stopPropagation();
                removeSub(card.label);
              }}
              onKeyDown={(event) => event.stopPropagation()}
            />
          ) : null;
          return (
            <div className="hl-account-game" key={card.id}>
              <div
                className={`hl-account${card.disabled ? ' is-disabled' : ''}${card.inGame ? ' is-in-game' : ''}`}
                role="button"
                tabIndex={card.disabled ? -1 : 0}
                onClick={() => {
                  if (card.disabled) {
                    notify('账号正在游戏中，无法启动其他账号');
                    return;
                  }
                  notify(`演示：已选择账号「${card.label}」，游戏启动链需接入账号 SDK（未联网）`);
                }}
                onKeyDown={(event) => {
                  if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault();
                    if (card.disabled) {
                      notify('账号正在游戏中，无法启动其他账号');
                      return;
                    }
                    notify(`演示：已选择账号「${card.label}」，游戏启动链需接入账号 SDK（未联网）`);
                  }
                }}
              >
                <div className="hl-account-box">
                  <img className="hl-account-img" src={avatarDefault} alt={card.label} />
                  {card.inGame ? (
                    <p className="hl-account-text" data-testid="hl-account-ingame">
                      游戏中
                    </p>
                  ) : (
                    <>
                      <span
                        className={`hl-account-channel is-${card.channel}`}
                        style={{ backgroundImage: `url(${card.channel === 'wechat' ? iconWechat : iconQQ})` }}
                      />
                      {card.disabled ? (
                        <div className="hl-account-disabled" data-testid="hl-account-disabled">
                          <span className="hl-account-disabled-icon" />
                          {removeBtn}
                        </div>
                      ) : (
                        <div className="hl-account-mask">
                          <p className="hl-mask-text">进入游戏</p>
                          {removeBtn}
                        </div>
                      )}
                    </>
                  )}
                </div>
              </div>
              <div className="hl-account-id" title={card.label}>
                {card.label}
              </div>
            </div>
          );
        })}
        <div className="hl-account-game">
          <div
            className="hl-add-account"
            role="button"
            tabIndex={0}
            title="绑定小号"
            onClick={() => openCommon('sub-account')}
            onKeyDown={(event) => {
              if (event.key === 'Enter' || event.key === ' ') openCommon('sub-account');
            }}
          />
        </div>
      </div>
      <p className="hl-account-sub">已绑定小号 {accounts.length} 个 · 选择登录账号（本地演示，未联网）</p>
    </section>
  );
}

// ---- 按键连发 ------------------------------------------------------------------

function RapidFireTab({ state, onPatch, askConfirm, notify }) {
  const rows = state.rows || [];
  const [nextId, setNextId] = useState(rows.length ? Math.max(...rows.map((row) => row.id)) + 1 : 1);

  const patchRows = (nextRows) => onPatch({ rows: nextRows });

  const addRow = () => {
    patchRows([...rows, { id: nextId, keyBind: '', interval: 50, profession: ['全部'] }]);
    setNextId((prev) => prev + 1);
    notify('已添加连发键位（本地记录）');
  };

  return (
    <section className="hl-tab-body">
      <Row title="按键连发" warning={state.enabled ? '' : '按键连发功能已关闭，游戏内无法连发'} divider>
        <Switch checked={state.enabled} onChange={(next) => onPatch({ enabled: next })} />
      </Row>
      <Row title="开启/关闭热键（支持组合键）" divider>
        <ShortcutInput value={state.hotkey} onChange={(next) => onPatch({ hotkey: next })} maxKeys={4} />
      </Row>
      <p className="hl-block-hint">按键连发功能可以让您将常常使用的连点按钮，设置为按住不放即可发挥连点作用。</p>
      <div className="hl-table-wrap">
        <table className="hl-table">
          <thead>
            <tr>
              <th>连发按键列表</th>
              <th>连发间隔（毫秒）</th>
              <th>适用职业</th>
              <th aria-label="操作" />
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.id}>
                <td>
                  <ShortcutInput
                    value={row.keyBind}
                    maxKeys={1}
                    placeholder="未使用"
                    onChange={(next) => patchRows(rows.map((item) => (item.id === row.id ? { ...item, keyBind: next } : item)))}
                  />
                </td>
                <td>
                  <NumberInput
                    value={row.interval}
                    min={1}
                    max={999}
                    onCommit={(next) => patchRows(rows.map((item) => (item.id === row.id ? { ...item, interval: next } : item)))}
                  />
                </td>
                <td>
                  <ProfessionCell
                    selected={row.profession || ['全部']}
                    onChange={(next) => patchRows(rows.map((item) => (item.id === row.id ? { ...item, profession: next } : item)))}
                  />
                </td>
                <td className="hl-td-action">
                  <button
                    type="button"
                    className="hl-row-del"
                    title="删除"
                    onClick={() => patchRows(rows.filter((item) => item.id !== row.id))}
                  >
                    ✕
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="hl-table-actions">
        <button type="button" className="hl-add" onClick={addRow}>
          + 添加连发键位
        </button>
        <button
          type="button"
          className="hl-ghost"
          onClick={() => askConfirm('你确定要清空所有按键连发设置吗?', () => patchRows([]))}
        >
          清空
        </button>
      </div>
    </section>
  );
}

// ---- 截图设置 ------------------------------------------------------------------

function ScreenshotTab({ state, onPatch, notify }) {
  const toggleTrigger = (key, next) => onPatch({ triggers: { ...state.triggers, [key]: next } });

  return (
    <section className="hl-tab-body">
      <Row title="自动截图" warning={state.enabled ? '' : '自动截图功能已关闭，游戏内无法自动截图'} divider>
        <Switch checked={state.enabled} onChange={(next) => onPatch({ enabled: next })} />
      </Row>
      <div className="hl-subblock">
        <span className="hl-subtitle">自动截取时机：</span>
        <div className="hl-chip-grid">
          <CheckChip checked={state.triggers.primordialDrop} onChange={(next) => toggleTrigger('primordialDrop', next)}>
            地下城掉落太初
          </CheckChip>
          <CheckChip checked={state.triggers.enhance12} onChange={(next) => toggleTrigger('enhance12', next)}>
            强化+13
          </CheckChip>
          <CheckChip checked={state.triggers.amplify10} onChange={(next) => toggleTrigger('amplify10', next)}>
            增幅+12
          </CheckChip>
        </div>
      </div>
      <Row title="手动截图" divider />
      <div className="hl-subblock">
        <div className="hl-line">
          <span className="hl-line-label">
            手动截图热键
            <Tip text="自定义组合键触发手动截图" />
          </span>
          <ShortcutInput
            value={state.manualHotkey}
            onChange={(next) => onPatch({ manualHotkey: next })}
            placeholder="未使用"
            maxKeys={4}
          />
        </div>
      </div>
      <div className="hl-subblock">
        <div className="hl-line">
          <span className="hl-line-label">截图保存路径</span>
          <input
            className="hl-input hl-input-path"
            value={state.savePath}
            placeholder="选择截图保存路径"
            onChange={(event) => onPatch({ savePath: event.target.value })}
          />
          <button type="button" className="hl-primary-sm" onClick={() => notify('演示：截图保存路径已记录到本地设置')}>
            自定义路径
          </button>
        </div>
      </div>
    </section>
  );
}

// ---- 技能连招 ------------------------------------------------------------------

function SkillComboTab({ state, onPatch, notify, askConfirm }) {
  const { profession = '鬼剑士', plans = [] } = state;
  const [planName, setPlanName] = useState('');
  const [steps, setSteps] = useState([]);
  const skillSet = SKILL_SETS[profession] || SKILL_SETS.default;

  const addStep = (name) => {
    if (steps.length >= 8) {
      notify('每个连招方案最多支持 8 个技能');
      return;
    }
    setSteps([...steps, { name, intervalMs: 300 }]);
  };

  const savePlan = () => {
    const name = planName.trim();
    if (!name) {
      notify('请输入连招方案名');
      return;
    }
    if (steps.length === 0) {
      notify('请先添加技能图标到连招方案中');
      return;
    }
    onPatch({ plans: [...plans, { id: Date.now(), name, steps: steps.map((step) => ({ ...step })) }] });
    setPlanName('');
    setSteps([]);
    notify('连招方案已保存（本地记录，未联网）');
  };

  const describe = (plan) =>
    plan.steps.map((step, index) => `连招${index + 1}阶段:${step.name}，${step.intervalMs}ms`).join(' · ');

  return (
    <section className="hl-tab-body">
      <Row title="技能连招" warning={state.enabled ? '' : '技能连招功能已关闭，游戏内无法连招'} divider>
        <Switch checked={state.enabled} onChange={(next) => onPatch({ enabled: next })} />
      </Row>
      <Row title="开启/关闭热键（支持组合键）" divider>
        <ShortcutInput value={state.hotkey} onChange={(next) => onPatch({ hotkey: next })} maxKeys={4} />
      </Row>
      <ol className="hl-tips">
        <li>1、按下快捷键即可依次释放出连招内容</li>
        <li>2、尚未完全使出连招时，再次按下无效</li>
        <li>3、连招方案时间间隔可调整(范围1-9999ms)</li>
      </ol>
      <div className="hl-subblock">
        <div className="hl-skill-head">
          <span className="hl-subtitle">技能池</span>
          <button
            type="button"
            className="hl-primary-sm"
            onClick={() => notify('演示：请先进入游戏并选择角色，方可获取角色技能（未接入游戏插件）')}
          >
            获取技能
          </button>
        </div>
        <div className="hl-prof-tabs">
          {PROFESSIONS.slice(1).map((item) => (
            <CheckChip key={item} checked={profession === item} onChange={() => onPatch({ profession: item })}>
              {item}
            </CheckChip>
          ))}
        </div>
        <div className="hl-skill-grid">
          {skillSet.map((name) => (
            <button key={name} type="button" className="hl-skill-card" onClick={() => addStep(name)}>
              <span className="hl-skill-icon">{name.slice(0, 1)}</span>
              <span className="hl-skill-name">{name}</span>
            </button>
          ))}
        </div>
      </div>
      <div className="hl-subblock">
        <div className="hl-plan-bar">
          <input
            className="hl-input"
            placeholder="请输入连招方案名"
            maxLength={12}
            value={planName}
            onChange={(event) => setPlanName(event.target.value)}
          />
          <button type="button" className="hl-primary-sm" onClick={savePlan}>
            保存
          </button>
          <button
            type="button"
            className="hl-ghost"
            onClick={() => askConfirm('你确定要清空所有技能连招方案吗?', () => onPatch({ plans: [] }))}
          >
            清空
          </button>
        </div>
        <div className="hl-step-list">
          {steps.length === 0 ? (
            <span className="hl-step-empty">尚未添加技能，点击上方技能图标加入连招方案</span>
          ) : (
            steps.map((step, index) => (
              <span className="hl-step" key={`${step.name}-${index}`}>
                <em>连招{index + 1}阶段</em>
                <span className="hl-step-name">{step.name}</span>
                <NumberInput
                  value={step.intervalMs}
                  min={1}
                  max={9999}
                  width="64px"
                  onCommit={(next) =>
                    setSteps(steps.map((item, itemIndex) => (itemIndex === index ? { ...item, intervalMs: next } : item)))
                  }
                />
                <span className="hl-step-unit">ms</span>
                <button
                  type="button"
                  className="hl-row-del"
                  title="移除"
                  onClick={() => setSteps(steps.filter((_, itemIndex) => itemIndex !== index))}
                >
                  ✕
                </button>
              </span>
            ))
          )}
        </div>
        <p className="hl-hint">1 点击“获取技能”，添加当前角色的技能到下方技能池：</p>
        <p className="hl-hint">2 点击上方“技能图标”，添加到连招方案中：</p>
        <div className="hl-plan-list">
          {plans.length === 0 ? (
            <span className="hl-plan-empty">保存的连招方案：暂无</span>
          ) : (
            plans.map((plan) => (
              <div className="hl-plan" key={plan.id}>
                <div className="hl-plan-main">
                  <span className="hl-plan-name">{plan.name}</span>
                  <span className="hl-plan-desc">{describe(plan)}</span>
                </div>
                <button
                  type="button"
                  className="hl-row-del"
                  title="删除方案"
                  onClick={() => onPatch({ plans: plans.filter((item) => item.id !== plan.id) })}
                >
                  ✕
                </button>
              </div>
            ))
          )}
        </div>
      </div>
    </section>
  );
}

// ---- 鼠标辅助 ------------------------------------------------------------------

function MouseTab({ state, onPatch }) {
  return (
    <section className="hl-tab-body">
      <Row title="开启鼠标连点" tip="鼠标连点可以使缔造者的技能大大提高攻击力。仅缔造者在地下城有效。" divider>
        <Switch checked={state.enabled} onChange={(next) => onPatch({ enabled: next })} />
      </Row>
      <div className="hl-subblock">
        <span className="hl-subtitle">开启设置：</span>
        <div className="hl-inline-gap">
          <CheckChip checked={state.leftClick} onChange={(next) => onPatch({ leftClick: next })}>
            鼠标左键连点
          </CheckChip>
          <CheckChip checked={state.rightClick} onChange={(next) => onPatch({ rightClick: next })}>
            鼠标右键连点
          </CheckChip>
        </div>
      </div>
      <div className="hl-subblock">
        <span className="hl-subtitle">操作设置：</span>
        <div className="hl-mode-grid">
          {MOUSE_MODES.map((mode) => (
            <RadioCard
              key={mode.value}
              checked={state.mode === mode.value}
              onSelect={() => onPatch({ mode: mode.value })}
              label={mode.label}
            >
              <span className="hl-mouse-preview">
                <MouseGraphic side={mode.preview === 'double' || mode.preview === 'mixed' ? 'right' : 'left'} />
                <span className="hl-mouse-text">
                  {mode.preview === 'single' ? '按住' : mode.preview === 'double' ? '双击按住' : '左单击 / 右双击'}
                </span>
              </span>
            </RadioCard>
          ))}
        </div>
      </div>
      <Row
        title="开启秒出“火左”"
        tip="按下快捷键时，在鼠标处秒出火左技能，并刚好将一个能量槽的能量耗 尽，大大提升“火左”技能的攻击力。"
        tipImage={shotFireLeft}
        divider
      >
        <Switch checked={state.fireLeftEnabled} onChange={(next) => onPatch({ fireLeftEnabled: next })} />
      </Row>
      <Row title="快捷键 (不支持组合键）" divider>
        <ShortcutInput value={state.fireLeftHotkey} onChange={(next) => onPatch({ fireLeftHotkey: next })} maxKeys={1} />
      </Row>
      <Row title="游戏中的火左技能键" tip="请说明火左技能在游戏中的技能快捷键位，此设置是秒出“火左”技能释放的重要依据。" divider>
        <ShortcutInput
          value={state.fireLeftSkillKey}
          onChange={(next) => onPatch({ fireLeftSkillKey: next })}
          maxKeys={1}
        />
      </Row>
      <Row
        title="火左释放时间（毫秒）"
        tip="设置范围300毫秒-1000毫秒。能量未放完，可以设置秒出时间长一点。"
        divider
      >
        <NumberInput
          value={Number(state.fireLeftDuration) || 300}
          min={300}
          max={1000}
          onCommit={(next) => onPatch({ fireLeftDuration: String(next) })}
        />
      </Row>
    </section>
  );
}

// ---- 其他设置 ------------------------------------------------------------------

function ElseTab({ state, onPatch }) {
  return (
    <section className="hl-tab-body">
      <Row
        title="开启自动捡物"
        tip="开启自动捡物后，经过物品时，将自动按下普攻键，捡起身边物品(当角色在快速跑动时，将不会捡起经过物品)"
        tipImage={shotAutoPick}
        divider
      >
        <Switch checked={state.autoPickEnabled} onChange={(next) => onPatch({ autoPickEnabled: next })} />
      </Row>
      <Row title="游戏普通攻击按键" tip="设置游戏中的普通攻击按键，自动捡物时将按下此键。" divider>
        <ShortcutInput
          value={state.autoPickAttackKey}
          onChange={(next) => onPatch({ autoPickAttackKey: next })}
          maxKeys={1}
        />
      </Row>
      <Row title="开启DPS统计" tip="DPS统计的数值表现为平均伤害输出，百分比表示在总伤害量总占比。" tipImage={shotDps} divider>
        <Switch checked={state.dpsEnabled} onChange={(next) => onPatch({ dpsEnabled: next })} />
      </Row>
      <div className="hl-subblock">
        <div className="hl-radio-row">
          {DPS_COLOR_MODES.map((mode) => (
            <RadioCard
              key={mode.value}
              compact
              checked={state.dpsColorMode === mode.value}
              onSelect={() => onPatch({ dpsColorMode: mode.value })}
              label={mode.label}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

// ---- window shell --------------------------------------------------------------

export default function HelperWindow({ notify, openCommon }) {
  const [tab, setTab] = useState('synchronization');
  const [settings, setSettings] = useState(loadSettings);
  const [confirmState, setConfirmState] = useState(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
    } catch {
      /* storage unavailable: keep in-memory only */
    }
  }, [settings]);

  const update = useCallback((patch) => {
    setSettings((prev) => ({ ...prev, ...patch }));
  }, []);

  const askConfirm = useCallback((text, onOk) => {
    setConfirmState({ text, onOk });
  }, []);

  const patchOf = useCallback(
    (key) => (patch) => setSettings((prev) => ({ ...prev, [key]: { ...prev[key], ...patch } })),
    [],
  );

  return (
    <div className={`hl-body${settings.pureModeEnabled ? ' is-pure' : ''}`}>
      <nav className="hl-side" role="tablist" aria-label="辅助设置">
        {HELPER_TABS.map((item) => (
          <button
            key={item.key}
            type="button"
            role="tab"
            aria-selected={tab === item.key}
            className={`hl-tab${tab === item.key ? ' is-active' : ''}`}
            onClick={() => setTab(item.key)}
          >
            {item.label}
          </button>
        ))}
      </nav>
      <main className="hl-main">
        {settings.pureModeEnabled ? (
          <div className="hl-pure-banner">纯净模式已开启，所有助手功能已关闭（设置记录保留）</div>
        ) : null}
        {tab === 'synchronization' && (
          <SyncTab
            state={settings.synchronization}
            onPatch={patchOf('synchronization')}
            notify={notify}
            openCommon={openCommon}
          />
        )}
        {tab === 'rapidFire' && (
          <RapidFireTab state={settings.rapidFire} onPatch={patchOf('rapidFire')} askConfirm={askConfirm} notify={notify} />
        )}
        {tab === 'screenshotSetting' && (
          <ScreenshotTab state={settings.screenshot} onPatch={patchOf('screenshot')} notify={notify} />
        )}
        {tab === 'skillCombo' && (
          <SkillComboTab state={settings.skillCombo} onPatch={patchOf('skillCombo')} notify={notify} askConfirm={askConfirm} />
        )}
        {tab === 'mouseAuxiliary' && <MouseTab state={settings.mouse} onPatch={patchOf('mouse')} />}
        {tab === 'elseSetting' && <ElseTab state={settings.other} onPatch={patchOf('other')} />}
      </main>
      <div className="hl-pure">
        <Switch
          checked={settings.pureModeEnabled}
          onChange={(next) => update({ pureModeEnabled: next })}
          title="纯净模式"
        />
        <span className="hl-pure-label">纯净模式</span>
        <Tip text="勾选纯净模式后，将关闭所有助手功能，设置记录保留" />
      </div>
      {confirmState ? (
        <ConfirmDialog
          text={confirmState.text}
          onCancel={() => setConfirmState(null)}
          onOk={() => {
            if (confirmState.onOk) confirmState.onOk();
            setConfirmState(null);
          }}
        />
      ) : null}
    </div>
  );
}
