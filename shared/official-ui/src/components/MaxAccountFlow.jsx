import React, {useEffect, useRef, useState} from 'react';
import {api, unwrap} from '../api.js';

export default function MaxAccountFlow({mode, onBack, onRegistered, onReset}) {
  const [step, setStep] = useState('details'), [loginId, setLoginId] = useState(''), [email, setEmail] = useState('');
  const [password, setPassword] = useState(''), [confirm, setConfirm] = useState(''), [code, setCode] = useState('');
  const [agree, setAgree] = useState(false), [busy, setBusy] = useState(false), [error, setError] = useState(''), [retryAt, setRetryAt] = useState(0), [tick, setTick] = useState(Date.now());
  const lock = useRef(false), mounted = useRef(true);
  const registering = mode === 'register';
  useEffect(() => {mounted.current = true; const t=setInterval(() => setTick(Date.now()), 1000); return () => {mounted.current=false; clearInterval(t);};}, []);
  const remaining = Math.max(0, Math.ceil((retryAt - tick)/1000));
  const run = async operation => {
    if (lock.current) return; lock.current=true; setBusy(true); setError('');
    try {await operation();} catch (e) {if (mounted.current) {setError(e.message || '操作未完成，请重试。'); if (step==='code' && !registering) {setPassword(''); setConfirm('');}}}
    finally {lock.current=false; if (mounted.current) setBusy(false);}
  };
  const send = async () => {
    const r = unwrap(await api.account.sendCode({email: email.trim(), purpose: registering ? 'register' : 'reset'}));
    if (mounted.current) {setRetryAt(Date.now() + r.retryAfter*1000); setTick(Date.now()); setStep('code');}
  };
  const submit = event => {event.preventDefault(); run(async () => {
    if (step === 'details') {
      if (registering && !/^[a-z0-9]{4,32}$/i.test(loginId.trim())) throw new Error('登录 ID 须为 4–32 位英文字母或数字。');
      if (registering && !agree) throw new Error('请先确认账号使用说明。');
      await send(); return;
    }
    if (registering) {
      const r=unwrap(await api.account.register({loginId: loginId.trim(), email, code, password}));
      if (mounted.current) {setPassword(''); onRegistered({loginId: loginId.trim(), uid: r.uid});}
    } else {
      if (password !== confirm) throw new Error('两次输入的密码不一致。');
      unwrap(await api.account.resetPassword({email, code, password}));
      if (mounted.current) {setPassword(''); setConfirm(''); onReset();}
    }
  });};
  const input = (id, label, value, setter, options = {}) => <div className="max-flow-field"><label className="max-label" htmlFor={id}>{label}</label><input id={id} className="ol-input" value={value} onChange={e => setter(e.target.value)} required disabled={busy} {...options} /></div>;
  return <form className="ol-content-box max-account-form max-account-flow" onSubmit={submit}>
    <button id="max-flow-back" className="ol-link max-flow-back" type="button" disabled={busy} onClick={onBack}>‹ 返回登录</button>
    <div className="max-login-heading"><span>MEOWOPIA</span><h1>{registering ? '注册账号' : '找回密码'}</h1></div>
    <div className="max-account-fields">
      {step==='details' ? <>
        {registering && input('max-register-id', '登录 ID', loginId, setLoginId, {placeholder: '4–32 位英文字母或数字', maxLength:32, autoComplete:'username', pattern:'[A-Za-z0-9]{4,32}'})}
        {input('max-flow-email', '验证邮箱', email, setEmail, {type:'email', placeholder:'用于验证及找回账号', maxLength:254, autoComplete:'email'})}
        {registering && input('max-register-password', '密码', password, setPassword, {type:'password', placeholder:'6–128 位密码', minLength:6, maxLength:128, autoComplete:'new-password'})}
        {registering ? <label className="ol-check max-flow-consent"><input id="max-register-agree" type="checkbox" checked={agree} disabled={busy} onChange={e => setAgree(e.target.checked)} />我确认将注册信息发送到自有官网账号服务；密码不会保存在本机。</label> : <p className="max-flow-note">我们会向账号绑定的邮箱发送验证码。完成验证后即可设置新密码。</p>}
      </> : <>
        <p className="max-flow-note">验证码已提交发送，请查看邮箱：<strong>{email}</strong></p>
        {input('max-flow-code', '邮箱验证码', code, setCode, {placeholder:'请输入 6 位验证码', inputMode:'numeric', pattern:'[0-9]{6}', minLength:6, maxLength:6, autoComplete:'one-time-code'})}
        {!registering && <>{input('max-reset-password','新密码',password,setPassword,{type:'password',minLength:6,maxLength:128,autoComplete:'new-password'})}{input('max-reset-confirm','确认新密码',confirm,setConfirm,{type:'password',minLength:6,maxLength:128,autoComplete:'new-password'})}</>}
        <button id="max-code-resend" className="ol-link max-resend" type="button" disabled={busy || remaining>0} onClick={() => run(send)}>{remaining ? `${remaining} 秒后重新获取` : '重新获取验证码'}</button>
      </>}
    </div>
    <p id="max-flow-error" className="max-login-error" role="alert">{error}</p>
    <button id="max-flow-submit" className="ol-submit" type="submit" disabled={busy}>{busy ? '处理中…' : step==='details' ? '获取验证码' : registering ? '完成注册' : '重设密码'}</button>
  </form>;
}
