import React, { useEffect, useState } from 'react';
import { api } from '../api.js';
import iconWarn from '../assets/official/launcher/icon-crash-warn-CK5MAisg.png';

/**
 * Official Crash window (1601x910, chunk index-Di5eJ1ev.js).
 * - renderer crash: 返回首页 / 重启应用
 * - main-process crash: 退出并重启 / 退出
 * Copy/layout values follow the official tailwind classes written in the chunk.
 */

const initialType = new URLSearchParams(window.location.search).get('type') === 'main' ? 'main' : 'renderer';

export default function CrashWindow() {
  const [type] = useState(initialType);
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    let alive = true;
    api.crash
      .getInfo()
      .then((res) => {
        if (!alive) return;
        const data = res && res.ok ? res.data : null;
        if (data && data.error) setError(String(data.error));
      })
      .catch(() => {});
    const off = api.crash.onErrorInfo((payload) => {
      if (payload && payload.error) setError(String(payload.error));
    });
    return () => {
      alive = false;
      if (typeof off === 'function') off();
    };
  }, []);

  const runAction = (name) => {
    api.crash.action(name).catch(() => {});
  };

  const copyDetail = () => {
    const text = error || 'unknown error';
    navigator.clipboard
      .writeText(text)
      .then(() => {
        setCopied(true);
        setTimeout(() => setCopied(false), 1600);
      })
      .catch(() => {});
  };

  return (
    <div className="crash-page">
      <div className="crash-center">
        <div className="crash-head">
          <i className="crash-icon" style={{ backgroundImage: `url(${iconWarn})` }} aria-hidden />
          <p className="crash-title">喔唷，应用崩溃啦～</p>
          <p className="crash-sub">应用发生错误导致崩溃，您可以尝试重启应用或者联系开发者反馈错误信息</p>
        </div>
        <div className="crash-actions">
          {type === 'renderer' ? (
            <>
              <button type="button" className="crash-btn" onClick={() => runAction('reload-main')}>
                返回首页
              </button>
              <button type="button" className="crash-btn is-solid" onClick={() => runAction('relaunch')}>
                重启应用
              </button>
            </>
          ) : (
            <>
              <button type="button" className="crash-btn" onClick={() => runAction('relaunch')}>
                退出并重启
              </button>
              <button type="button" className="crash-btn is-solid" onClick={() => runAction('exit')}>
                退出
              </button>
            </>
          )}
        </div>
        <div className="crash-detail">
          <p className="crash-detail-title">
            错误详情
            <button type="button" className="crash-copy" onClick={copyDetail}>
              {copied ? '已复制' : '复制'}
            </button>
          </p>
          <div className="crash-stack">{error || 'unknown error'}</div>
        </div>
      </div>
    </div>
  );
}
