import React, { useCallback, useEffect, useState } from 'react';
import { api } from '../api.js';

// Official "Notify" common window (380x155): frameless bottom-right toast with a
// title / message / icon, auto-dismissed after the requested duration. The main
// process passes the payload through the renderer query string (deterministic,
// no extra IPC round-trip needed).
const ICONS = { ok: '✓', info: 'i', warn: '!', err: '×' };

export default function NotifyWindow() {
  const params = new URLSearchParams(window.location.search);
  const title = params.get('title') || 'MeowLauncher';
  const message = params.get('message') || '';
  const kind = params.get('kind') || 'info';
  const duration = Math.max(1200, Number(params.get('duration')) || 5000);
  const [leaving, setLeaving] = useState(false);

  const dismiss = useCallback(() => {
    setLeaving(true);
    setTimeout(() => {
      api.window.close().catch(() => {});
    }, 160);
  }, []);

  useEffect(() => {
    const timer = setTimeout(dismiss, duration);
    return () => clearTimeout(timer);
  }, [dismiss, duration]);

  return (
    <div className={`notify-root is-${kind}${leaving ? ' is-leaving' : ''}`} role="status" onClick={dismiss}>
      <span className="notify-dot">{ICONS[kind] || ICONS.info}</span>
      <div className="notify-body">
        <div className="notify-title">{title}</div>
        <div className="notify-message">{message}</div>
      </div>
      <button
        type="button"
        className="notify-close"
        aria-label="关闭"
        onClick={(event) => {
          event.stopPropagation();
          dismiss();
        }}
      >
        ×
      </button>
    </div>
  );
}
