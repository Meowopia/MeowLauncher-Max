/**
 * LoginPage — replica of the official DNF launcher login screen (P1).
 *
 * Layout / measurements are taken from the unpacked official renderer:
 *   login sidebar 436x560 @ fixed top:175 right:31
 *   QQ/WeChat icons 72x72, chooser buttons 372x72 radius 44
 *   WeChat QR 238x284, age/health box pinned to the sidebar bottom
 *
 * The official build authenticates through Tencent's services; this launcher
 * never touches those endpoints (docs/05 §8), so "logging in" only switches the
 * local shell from the login page to the launcher lobby.
 */
import React, { useEffect, useRef, useState } from 'react';
import { api } from '../api.js';
import { AGREEMENTS } from '../agreements.js';
import WindowBarMenu from './WindowBarMenu.jsx';
import OfficialBackground, { BackgroundMotionButton } from './OfficialBackground.jsx';
import '../official.css';
import bgImg from '../assets/official/seasonal/login-1600x910.jpg';
import BetaBrand from './BetaBrand.jsx';
import MaxLoginPage from './MaxLoginPage.jsx';
import BetaLoginPage from './BetaLoginPage.jsx';

const AGE_TEXT =
  '健康游戏忠告：抵制不良游戏，拒绝盗版游戏。注意自我保护，谨防受骗上当。适度游戏益脑，沉迷游戏伤身。合理安排时间，享受健康生活。';

const STYLE = { '--ol-bg': `url(${bgImg})` };

const readStoredAgreement = () => {
  try {
    return window.localStorage.getItem('meow.agreement-checked') === '1';
  } catch {
    return false;
  }
};

// Official logged-out window bar (`.windowButtonWrapper`): the voice toggle,
// window-bar menu icon + minimize + close. There is no service icon before
// login; the menu carries 启动器修复 / 问题反馈 instead.
//
// The official `.buttonVoice` has an `inLoginPage` variant, i.e. the same 32x32
// voice-on/off png that the lobby uses (see docs/31). Clicking toggles mute and
// shares the flag with the lobby through `meow.voice.muted`.
function VoiceButton() {
  const [muted, setMuted] = useState(() => {
    try {
      return window.localStorage.getItem('meow.voice.muted') === '1';
    } catch {
      return false;
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem('meow.voice.muted', muted ? '1' : '0');
    } catch {
      /* private mode / no localStorage */
    }
  }, [muted]);

  return (
    <button
      type="button"
      className={`win-btn is-voice ${muted ? 'is-off' : 'is-on'}`}
      data-testid="ol-voice"
      title={muted ? '音效已关闭' : '音效'}
      onClick={() => setMuted((value) => !value)}
    />
  );
}

function WindowControls({ onRepair, onOpenFeedback }) {
  return (
    <div className="ol-window-controls">
      <VoiceButton />
      <BackgroundMotionButton />
      <WindowBarMenu
        onSelect={(key) => {
          if (key === 'repair') onRepair();
          else onOpenFeedback();
        }}
      />
      <button type="button" className="win-btn is-min" title="最小化" onClick={() => api.window.minimize()} />
      <button type="button" className="win-btn is-close" title="关闭" onClick={() => api.window.close()} />
    </div>
  );
}

// Official `Rm` (`.ageContentBox`): fixed left 37 / bottom 37, the CADPA 16+
// icon (`ageIcon__NR208`, 34x48) plus the server-provided `gameCopyrightTips`
// column (12px #ffffffb3, whitespace pre-wrap). Clicking the icon opens the
// 720x438 适龄提示 popup in the official build; the demo shows the same tips in
// the local browser page.
const AGE_TIPS_PAGE = `data:text/html;charset=utf-8,${encodeURIComponent(
  [
    '<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><title>适龄提示</title>',
    '<style>body{margin:0;padding:28px 32px;background:#141417;color:#e8e8ea;',
    'font:14px/1.9 "Microsoft YaHei UI","Microsoft YaHei",sans-serif}h1{font-size:18px;margin:0 0 12px}',
    'p{margin:0 0 10px;color:#c9c9cf}</style></head><body>',
    '<h1>适龄提示</h1><p>本游戏适合 16 岁及以上用户。</p>',
    `<p>${AGE_TEXT}</p></body></html>`,
  ].join(''),
)}`;

function AgeBox() {
  return (
    <div className="ol-age-box" data-testid="ol-age-box">
      <i
        className="ol-age-icon"
        data-testid="ol-age-icon"
        title="适龄提示"
        onClick={() => api.window.openBrowser(AGE_TIPS_PAGE)}
      />
      <p className="ol-age-text">{AGE_TEXT}</p>
    </div>
  );
}

function ChooserPage({ onPick }) {
  return (
    <div className="ol-tab-page ol-fade">
      <div className="ol-tab-logo" />
      <p className="ol-tab-title">请选择登录方式</p>
      <div className="ol-tab-buttons">
        <div className="ol-tab-button" data-testid="ol-tab-qq" onClick={() => onPick('qq')}>
          <span className="is-qq" />
          <p>QQ登录</p>
        </div>
        <div className="ol-tab-button" data-testid="ol-tab-wechat" onClick={() => onPick('wechat')}>
          <span className="is-wechat" />
          <p>微信登录</p>
        </div>
      </div>
    </div>
  );
}

function QqBox({ account, password, remember, auto, agree, busy, onAccount, onPassword, onRemember, onAuto, onAgree, onSubmit }) {
  return (
    <div className="ol-content-box ol-fade">
      <p className="ol-password-title">QQ账号密码登录</p>
      <div className="ol-qq-box">
        <input
          className="ol-input"
          data-testid="ol-qq-account"
          placeholder="QQ号 / 手机号 / 邮箱"
          value={account}
          autoComplete="off"
          spellCheck={false}
          onChange={(e) => onAccount(e.target.value)}
        />
        <input
          className="ol-input"
          data-testid="ol-qq-password"
          type="password"
          placeholder="密码"
          value={password}
          onChange={(e) => onPassword(e.target.value)}
        />
        <div className="ol-form-row">
          <label className="ol-check">
            <input type="checkbox" checked={remember} onChange={(e) => onRemember(e.target.checked)} />
            记住密码
          </label>
          <label className="ol-check">
            <input type="checkbox" checked={auto} onChange={(e) => onAuto(e.target.checked)} />
            自动登录
          </label>
        </div>
      </div>

      <button type="button" className="ol-submit" data-testid="ol-login-submit" disabled={busy} onClick={onSubmit}>
        {busy ? '登录中…' : '登 录'}
      </button>

      <div className="ol-agreement">
        <label className="ol-check">
          <input id="agreement-checkbox" type="checkbox" checked={agree} onChange={(e) => onAgree(e.target.checked)} />
          我已阅读并同意
        </label>
        <span className="ol-link">《用户协议》</span>
        <span className="ol-link">《隐私政策》</span>
        <span className="ol-link">《儿童个人信息保护规则》</span>
      </div>
    </div>
  );
}

function WechatBox({ state, busy, agree, onScan, onAgree, onSubmit }) {
  return (
    <div className="ol-content-box ol-fade">
      <div className="ol-wechat-box">
        <div className="ol-qr" data-testid="ol-wechat-qr" onClick={onScan} role="button" tabIndex={0} onKeyDown={() => {}}>
          {state === 'scanned' ? '扫码成功，请在微信中确认' : state === 'cancelled' ? '你已取消此次登录' : '演示二维码（点击模拟扫码）'}
        </div>
        <p className="ol-wechat-tip">
          {state === 'scanned' ? '在微信中轻触允许即可登录' : state === 'cancelled' ? '登录已取消，请重新扫码' : '使用微信扫一扫登录'}
        </p>
        <div className="ol-wechat-actions">
          <button type="button" className="ol-ghost" onClick={onScan}>
            {state === 'cancelled' ? '重新登录' : '模拟扫码'}
          </button>
          <button type="button" className="ol-submit" data-testid="ol-wechat-submit" style={{ width: 160, height: 40, marginTop: 0, fontSize: 15 }} disabled={busy} onClick={onSubmit}>
            {busy ? '登录中…' : '进入启动器'}
          </button>
        </div>
      </div>

      <div className="ol-agreement">
        <label className="ol-check">
          <input id="agreement-checkbox" type="checkbox" checked={agree} onChange={(e) => onAgree(e.target.checked)} />
          我已阅读并同意
        </label>
        <span className="ol-link">《用户协议》</span>
        <span className="ol-link">《隐私政策》</span>
      </div>
    </div>
  );
}

function LegacyLoginPage({ info, onLogin, onOpenFeedback }) {
  const [mode, setMode] = useState('choose'); // choose | qq | wechat
  const [account, setAccount] = useState('');
  const [password, setPassword] = useState('');
  const [remember, setRemember] = useState(false);
  const [auto, setAuto] = useState(false);
  // Official default: agreement unchecked until the user accepts it in the
  // 登录提示 dialog; the choice is persisted (`Gi()` / electronStore) so returning
  // users keep it. Our demo keeps the same flag in localStorage.
  const [agree, setAgree] = useState(readStoredAgreement);
  const [agreementOpen, setAgreementOpen] = useState(false);
  const [pendingMethod, setPendingMethod] = useState('qq');
  const [wechat, setWechat] = useState('qr'); // qr | scanned | cancelled
  const [busy, setBusy] = useState(false);
  // 启动器修复 (`_l` in the official chunk): running games -> 464x256 tip;
  // otherwise 720x438 "正在拉起修复程序" modal while the fixed updater starts.
  const [repairState, setRepairState] = useState('idle'); // idle | starting | game-running
  const repairTimer = useRef(null);

  useEffect(
    () => () => {
      if (repairTimer.current) window.clearTimeout(repairTimer.current);
    },
    [],
  );

  useEffect(() => {
    try {
      window.localStorage.setItem('meow.agreement-checked', agree ? '1' : '0');
    } catch {
      /* private mode / no localStorage */
    }
  }, [agree]);

  const proceed = (method) => {
    setBusy(true);
    // no network: emulate the official SSO round-trip locally so the shell can
    // demonstrate the full login → lobby flow.
    window.setTimeout(() => {
      setBusy(false);
      onLogin({ method, account: method === 'qq' ? account.trim() : '' });
    }, 450);
  };

  // Official flow (`le` in index-UfOIYXJv.js): before logging in search
  // `#agreement-checkbox`; unchecked -> antd confirm(640x400, 登录提示,
  // okText 同意勾选并继续 / 取消) and only continue after OK.
  const finish = (method) => {
    if (busy) return;
    if (!agree) {
      setPendingMethod(method);
      setAgreementOpen(true);
      return;
    }
    proceed(method);
  };

  const cancelAgreement = () => {
    setAgreementOpen(false);
    setAgree(false);
  };

  const acceptAgreement = () => {
    setAgreementOpen(false);
    setAgree(true);
    proceed(pendingMethod);
  };

  // Official `_l`: iterate gameList -> isGameRunning; if any game runs, show
  // `_e.confirm({title:'提示',content:'游戏中，无法进行启动器修复',width:464,height:256})`;
  // otherwise open the 720x438 repair modal while `startFixLauncher()` runs.
  // The local demo has no fixed updater, so the success path closes silently.
  const handleRepair = async () => {
    let running = false;
    try {
      const status = await api.games.status();
      running = Boolean(status && status.ok && status.data && status.data.running);
    } catch {
      running = false;
    }
    if (running) {
      setRepairState('game-running');
      return;
    }
    setRepairState('starting');
    repairTimer.current = window.setTimeout(() => setRepairState('idle'), 1600);
  };

  const closeRepair = () => {
    if (repairTimer.current) {
      window.clearTimeout(repairTimer.current);
      repairTimer.current = null;
    }
    setRepairState('idle');
  };

  return (
    <div className="ol-shell" style={STYLE}>
      <div className="snapshot-preview-notice">{info?.displayName || 'MeowLauncher Beta · 26.3-snapshot-1'} · 界面预览，账号登录尚未接通</div>
      <OfficialBackground login />

      <header className="ol-topbar">
        <BetaBrand className="ol-logo" />
        <WindowControls onRepair={handleRepair} onOpenFeedback={onOpenFeedback} />
      </header>

      <AgeBox />

      <aside className="ol-sidebar">
        <div className="ol-sidebar-scroll">
          {mode === 'choose' ? (
            <ChooserPage onPick={setMode} />
          ) : (
            <>
              <div className="ol-select-box">
                <span
                  className={`ol-select-icon is-qq ${mode === 'qq' ? 'is-active' : ''}`}
                  data-testid="ol-select-qq"
                  onClick={() => setMode('qq')}
                />
                <span
                  className={`ol-select-icon is-wechat ${mode === 'wechat' ? 'is-active' : ''}`}
                  data-testid="ol-select-wechat"
                  onClick={() => setMode('wechat')}
                />
              </div>

              {mode === 'qq' ? (
                <QqBox
                  account={account}
                  password={password}
                  remember={remember}
                  auto={auto}
                  agree={agree}
                  busy={busy}
                  onAccount={setAccount}
                  onPassword={setPassword}
                  onRemember={setRemember}
                  onAuto={setAuto}
                  onAgree={setAgree}
                  onSubmit={() => finish('qq')}
                />
              ) : (
                <WechatBox
                  state={wechat}
                  busy={busy}
                  agree={agree}
                  onScan={() => setWechat('scanned')}
                  onAgree={setAgree}
                  onSubmit={() => finish('wechat')}
                />
              )}
            </>
          )}
        </div>
      </aside>

      {/* The official login window has no demo disclosure chip; the demo mode is
          documented in docs/36 and surfaced through the About/settings windows. */}

      {repairState === 'game-running' && (
        <div className="overlay" onClick={closeRepair}>
          <div
            className="modal repair-tip-modal"
            data-testid="ol-repair-tip"
            role="dialog"
            aria-modal="true"
            aria-label="提示"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="modal-head">
              <h2>提示</h2>
              <button type="button" className="x" onClick={closeRepair}>
                ×
              </button>
            </div>
            <div className="modal-body">
              <p className="quit-text">游戏中，无法进行启动器修复</p>
              <div className="quit-actions">
                <button type="button" className="btn ghost" onClick={closeRepair}>
                  取消
                </button>
                <button type="button" className="btn primary" onClick={closeRepair}>
                  确定
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {repairState === 'starting' && (
        <div className="overlay">
          <div
            className="modal repair-modal"
            data-testid="ol-repair-modal"
            role="dialog"
            aria-modal="true"
            aria-label="启动器修复"
          >
            <div className="modal-head">
              <h2>启动器修复</h2>
              <button type="button" className="x" onClick={closeRepair}>
                ×
              </button>
            </div>
            <div className="modal-body repair-body">
              <p className="repair-start-text">正在拉起修复程序</p>
              <span className="repair-loading" aria-label="加载中" />
            </div>
          </div>
        </div>
      )}

      {agreementOpen && (
        <div className="overlay" onClick={cancelAgreement}>
          <div
            className="modal agreement-modal"
            data-testid="ol-agreement-modal"
            role="dialog"
            aria-modal="true"
            aria-label="登录提示"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="modal-head">
              <h2>登录提示</h2>
              <button type="button" className="x" onClick={cancelAgreement}>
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
                    onKeyDown={(event) => {
                      if (event.key === 'Enter' || event.key === ' ') api.window.openBrowser(item.url);
                    }}
                  >
                    《{item.title}》
                  </span>
                ))}
              </p>
              <div className="agreement-actions">
                <button
                  type="button"
                  className="btn ghost"
                  data-testid="ol-agreement-cancel"
                  onClick={cancelAgreement}
                >
                  取消
                </button>
                <button
                  type="button"
                  className="btn primary"
                  data-testid="ol-agreement-accept"
                  onClick={acceptAgreement}
                >
                  同意勾选并继续
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function LoginPage(props) {
  if (!props.info) return <div className="ol-shell" style={STYLE}><OfficialBackground login /></div>;
  return props.info?.edition === 'max' ? <MaxLoginPage {...props} /> : <BetaLoginPage {...props} />;
}
