import React, {useEffect, useRef, useState} from 'react';
import {api, unwrap} from '../api.js';
import OfficialBackground, {BackgroundMotionButton} from './OfficialBackground.jsx';
import WindowBarMenu from './WindowBarMenu.jsx';
import MaxBrand from './MaxBrand.jsx';
import MaxAccountFlow from './MaxAccountFlow.jsx';
import bg from '../assets/official/seasonal/login-1600x910.jpg';
import '../official.css';
import '../max.css';

function storedAccount() {try {return localStorage.getItem('meow.max.account') || '';} catch {return '';}}
export default function MaxLoginPage({onLogin, onOpenFeedback}) {
  const [identifier, setIdentifier] = useState(storedAccount);
  const [password, setPassword] = useState('');
  const [identifierType, setIdentifierType] = useState('auto');
  const [remember, setRemember] = useState(false);
  const [savedPassword,setSavedPassword]=useState(false);
  const edited=useRef(false);
  const [flow, setFlow] = useState('login'), [message, setMessage] = useState('');
  const [agree, setAgree] = useState(false), [busy, setBusy] = useState(false), [error, setError] = useState(''), [noticeOpen, setNoticeOpen] = useState(false);
  const mounted = useRef(true), submitting = useRef(false);
  useEffect(() => {mounted.current = true; return () => {mounted.current = false;};}, []);
  useEffect(()=>{let live=true;api.account.savedCredential().then(unwrap).then(saved=>{if(live&&saved&&!edited.current){setIdentifier(saved.identifier);setIdentifierType(saved.identifierType);setRemember(true);setSavedPassword(true);}}).catch(()=>{});return()=>{live=false;};},[]);
  const changeIdentifier=value=>{edited.current=true;setIdentifier(value);setPassword('');setSavedPassword(false);};
  const changeType=value=>{edited.current=true;setIdentifierType(value);setPassword('');setSavedPassword(false);};
  const changeRemember=async checked=>{edited.current=true;if(!checked){try{unwrap(await api.account.forgetCredential());setSavedPassword(false);try{localStorage.removeItem('meow.max.account');}catch{}}catch(e){setError(e.message);return;}}setRemember(checked);};
  const submit = async event => {
    event.preventDefault(); if (submitting.current) return;
    if (!agree) {setError('请先阅读并确认账号使用与隐私说明。'); return;}
    setError(''); submitting.current = true; setBusy(true);
    try {
      const account = unwrap(await api.account.login({identifier: identifier.trim(), identifierType, password,rememberPassword:remember}));
      if (!mounted.current) return;
      try {if (remember) localStorage.setItem('meow.max.account', identifier.trim()); else localStorage.removeItem('meow.max.account');} catch {}
      setPassword(''); onLogin({method: 'platform', account});
    } catch (e) {if (mounted.current) {setPassword(''); if(e.code==='auth_failed'||e.code==='credential_mismatch'){setSavedPassword(false);}setError(e.message || '登录失败，请稍后重试。');}}
    finally {submitting.current = false; if (mounted.current) setBusy(false);}
  };
  return <div className="ol-shell max-official-login" style={{'--ol-bg': `url(${bg})`}}>
    <OfficialBackground login />
    <header className="ol-topbar"><MaxBrand className="ol-logo" /><div className="ol-window-controls">
      <BackgroundMotionButton />
      <WindowBarMenu onSelect={key => key === 'repair' ? api.window.openSettings('about') : onOpenFeedback()} />
      <button className="win-btn is-min" type="button" title="最小化" onClick={() => api.window.minimize()} />
      <button className="win-btn is-close" type="button" title="关闭" onClick={() => api.window.close()} />
    </div></header>
    <div className="ol-age-box"><i className="ol-age-icon" /><p className="ol-age-text">健康游戏忠告：抵制不良游戏，拒绝盗版游戏。注意自我保护，谨防受骗上当。适度游戏益脑，沉迷游戏伤身。合理安排时间，享受健康生活。</p></div>
    <aside className="ol-sidebar"><div className="ol-sidebar-scroll">{flow !== 'login' ? <MaxAccountFlow mode={flow} onBack={() => {setFlow('login'); setPassword('');}} onRegistered={r => {setSavedPassword(false);setIdentifierType('id');setIdentifier(r.loginId); setPassword(''); setError(''); setMessage(`注册成功，UID：${r.uid}。请登录账号。`); setFlow('login');}} onReset={() => {setSavedPassword(false);setPassword(''); setError(''); setMessage('密码已重设，请使用新密码登录。'); setFlow('login');}} /> : <form className="ol-content-box max-account-form" onSubmit={submit}>
      <div className="max-login-heading"><span>MEOWOPIA</span><h1>账号登录</h1></div>
      <div className="max-account-fields">
        <label className="max-label" htmlFor="max-identifier">登录账号</label>
        <div className="max-identifier-row"><select id="max-identifier-type" aria-label="账号类型" value={identifierType} disabled={busy} onChange={e => changeType(e.target.value)}><option value="auto">自动识别</option><option value="id">登录 ID</option><option value="uid">UID</option><option value="email">邮箱</option></select><input id="max-identifier" className="ol-input" placeholder="登录 ID / UID / 邮箱" value={identifier} maxLength={254} autoComplete="username" spellCheck={false} required disabled={busy} onChange={e => changeIdentifier(e.target.value)} /></div>
        <label className="max-label" htmlFor="max-password">密码</label><input id="max-password" className="ol-input" type="password" placeholder={savedPassword?'密码已加密保存，直接登录':'请输入密码'} value={password} minLength={6} maxLength={128} autoComplete="off" required={!savedPassword} disabled={busy} onChange={e => {edited.current=true;setPassword(e.target.value);setSavedPassword(false);}} />
        <div className="ol-form-row max-form-row"><label className="ol-check"><input id="max-remember" type="checkbox" checked={remember} disabled={busy} onChange={e => changeRemember(e.target.checked)} />记住密码</label><button id="max-forgot" type="button" className="ol-link" disabled={busy} onClick={() => {setSavedPassword(false);setPassword(''); setFlow('reset'); setMessage('');}}>忘记密码</button></div>
      </div>
      <p className={`max-login-error${!error && message ? ' is-success' : ''}`} id="max-login-error" role="alert">{error || message}</p>
      <button className="ol-submit" id="max-login-submit" type="submit" disabled={busy}>{busy ? '登录中…' : '登 录'}</button>
      <div className="max-login-links"><span>还没有账号？</span><button id="max-register" type="button" className="ol-link" disabled={busy} onClick={() => {setPassword(''); setFlow('register'); setMessage('');}}>注册账号</button></div>
      <div className="max-agreement"><label className="ol-check"><input id="max-agree" type="checkbox" checked={agree} disabled={busy} onChange={e => setAgree(e.target.checked)} />我已阅读并确认</label><button type="button" className="ol-link" onClick={() => setNoticeOpen(true)}>《账号使用与隐私说明》</button></div>
    </form>}</div></aside>
    {noticeOpen && <div className="overlay" onClick={() => setNoticeOpen(false)}><div className="modal" role="dialog" aria-modal="true" aria-label="账号使用与隐私说明" onClick={e => e.stopPropagation()}><div className="modal-head"><h2>账号使用与隐私说明</h2><button className="x" onClick={() => setNoticeOpen(false)}>×</button></div><div className="modal-body"><p>登录账号和密码仅通过 HTTPS 发送到 mrad.meowopia.com 的自有账号服务。</p><p>勾选记住密码后，密码会绑定当前 Windows 用户加密保存在本机，取消勾选即可清除。会话票据仅保留在启动器主进程内存，退出登录或到期后清除。</p><p>平台账号登录成功不代表游戏账号已就绪。各模拟端的游戏入场由相应服务端校验。</p><button type="button" className="btn primary" onClick={() => setNoticeOpen(false)}>我知道了</button></div></div></div>}
  </div>;
}
