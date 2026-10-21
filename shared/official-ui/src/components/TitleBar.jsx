import React, { useEffect, useState } from 'react';
import { api } from '../api.js';
import AccountMenu from './AccountMenu.jsx';
import { BackgroundMotionButton } from './OfficialBackground.jsx';
import BetaBrand from './BetaBrand.jsx';
import MaxBrand from './MaxBrand.jsx';

// Official lobby top bar: the 218×88 DNF logo sits at (32,46) and shifts to
// left 160 while the collection rail is expanded (`.topBarLogo.showCollection`);
// the right side carries the voice control (`buttonVoice` 32×32 + 148px
// `voiceSlider` popover), the account wrapper, and the service /
// minimize / close controls at top 28 / right 38 with 24px gaps.
const VOICE_KEY = 'meow.voice.volume';
const VOICE_MUTED_KEY = 'meow.voice.muted';

function readVolume() {
  try {
    const raw = window.localStorage.getItem(VOICE_KEY);
    if (raw === null || raw === '') return 70;
    const value = Number(raw);
    return Number.isFinite(value) && value >= 0 && value <= 100 ? value : 70;
  } catch {
    return 70;
  }
}

export default function TitleBar({
  info,
  collectionExpanded = false,
  onAbout,
  onService,
  account,
  onClose,
  onOpenSettings,
  onOpenCommon,
  onLogout,
}) {
  const [muted, setMuted] = useState(() => {
    try {
      return window.localStorage.getItem(VOICE_MUTED_KEY) === '1';
    } catch {
      return false;
    }
  });
  const [volume, setVolume] = useState(readVolume);
  const [voiceOpen, setVoiceOpen] = useState(false);

  useEffect(() => {
    try {
      window.localStorage.setItem(VOICE_MUTED_KEY, muted ? '1' : '0');
      window.localStorage.setItem(VOICE_KEY, String(volume));
    } catch {
      /* localStorage is optional in this demo */
    }
  }, [muted, volume]);

  return (
    <header className="topbar">
      <div className={`brand${collectionExpanded ? ' is-shifted' : ''}`}>
        {info?.edition === 'max' ? <MaxBrand className="brand-logo" /> : <BetaBrand className="brand-logo" />}
      </div>

      {/* The official top bar has no Beta/version chip (docs/36). */}

      <div className="topbar-spacer" />
      <div className="snapshot-product-label">{info?.displayName || 'MeowLauncher Beta · 26.3-snapshot-1'}</div>

      <div className="lobby-top-controls">
      <div className="lobby-background-controls">
      <div
        className="voice-control"
        data-testid="voice-control"
        onMouseEnter={() => setVoiceOpen(true)}
        onMouseLeave={(event) => { if (!event.buttons && !event.currentTarget.contains(document.activeElement)) setVoiceOpen(false); }}
        onFocus={() => setVoiceOpen(true)}
        onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setVoiceOpen(false); }}
      >
        <button
          type="button"
          className={`button-voice${muted ? ' is-off' : ' is-on'}${voiceOpen ? ' is-open' : ''}`}
          data-testid="voice-toggle"
          title={muted ? '当前静音，点击恢复音效' : '游戏音效已开启'}
          aria-label={muted ? '恢复音效' : '静音'}
          onClick={() => { if (muted && volume === 0) setVolume(70); setMuted((v) => !v); }}
        />
        {voiceOpen && (
          <div className="voice-slider" data-testid="voice-slider">
            <input
              type="range"
              min="0"
              max="100"
              value={muted ? 0 : volume}
              style={{ background: `linear-gradient(to right, #22b5d3 0%, #22b5d3 ${muted ? 0 : volume}%, #a7a1ab4d ${muted ? 0 : volume}%, #a7a1ab4d 100%)` }}
              data-testid="voice-volume"
              aria-label="游戏音效音量"
              onChange={(event) => {
                const next = Number(event.target.value);
                setVolume(next);
                setMuted(next === 0);
              }}
            />
            <span className="voice-volume-value">{muted ? 0 : volume}%</span>
          </div>
        )}
      </div>

      <BackgroundMotionButton lobby />
      </div>
      <div className="topbar-user">
        <AccountMenu
          name={account?.name}
          account={account?.account}
          platform={account?.platform}
          avatar={account?.avatar}
          onOpenSettings={onOpenSettings}
          onOpenMessageCenter={() => onOpenCommon && onOpenCommon('message-center')}
          onOpenFeedback={() => onOpenCommon && onOpenCommon('feedback')}
          onLogout={onLogout}
        />
      </div>

      <div className="win-controls">
        <span className="topbar-line" aria-hidden="true" />
        <button type="button" className="win-btn is-service" title="官网" onClick={onService || onAbout}>
          官网
        </button>
        <button type="button" className="win-btn is-min" title="最小化" onClick={() => api.window.minimize()}>
          最小化
        </button>
        <button type="button" className="win-btn is-close" title="关闭" onClick={onClose || (() => api.window.close())}>
          关闭
        </button>
      </div>
      </div>
    </header>
  );
}
