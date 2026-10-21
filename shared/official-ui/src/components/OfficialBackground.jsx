import React, { useEffect, useState } from 'react';
import loginVideo from '../assets/official/seasonal/login.mp4';
import lobbyVideo from '../assets/official/seasonal/lobby.mp4';

const KEY = 'meow.background.motion';
const EVENT = 'meow:background-motion';
function readMotion() {
  try {
    const saved = localStorage.getItem(KEY);
    return saved === null ? !matchMedia('(prefers-reduced-motion: reduce)').matches : saved === '1';
  } catch { return false; }
}
function useMotion() {
  const [enabled, setEnabled] = useState(readMotion);
  useEffect(() => {
    const sync = () => setEnabled(readMotion());
    window.addEventListener(EVENT, sync);
    window.addEventListener('storage', sync);
    return () => { window.removeEventListener(EVENT, sync); window.removeEventListener('storage', sync); };
  }, []);
  return [enabled, () => {
    const next = !enabled;
    try { localStorage.setItem(KEY, next ? '1' : '0'); } catch { return; }
    setEnabled(next);
    window.dispatchEvent(new Event(EVENT));
  }];
}

export function BackgroundMotionButton({ lobby = false }) {
  const [enabled, toggle] = useMotion();
  return <button type="button" className={`background-motion${lobby ? ' in-lobby' : ''}${enabled ? ' is-on' : ' is-off'}`}
    data-testid="background-motion" aria-label={enabled ? '关闭动态背景' : '开启动态背景'}
    title={enabled ? '关闭动态背景' : '开启动态背景'} aria-pressed={enabled} onClick={toggle} />;
}

export default function OfficialBackground({ login = false }) {
  const [enabled] = useMotion();
  const [failed, setFailed] = useState(false);
  return <div className={login ? 'ol-bg' : 'shell-bg'} aria-hidden="true">
    {enabled && !failed && <video className="official-background-video" data-testid="background-video"
      src={login ? loginVideo : lobbyVideo} autoPlay loop muted playsInline preload="auto"
      onError={() => setFailed(true)} />}
  </div>;
}
