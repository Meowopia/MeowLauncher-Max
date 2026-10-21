import React,{useEffect,useState} from 'react';
import {exitDiagnostics} from 'virtual:max-exit-diagnostics.mjs';
export default function ExitDiagnosticNotice(){
 const [state,setState]=useState(()=>exitDiagnostics.get());
 useEffect(()=>exitDiagnostics.subscribe(setState),[]);
 const view=exitDiagnostics.view();
 if(!state||state.dismissed||!view)return null;
 return <aside className="max-exit-diagnostic" role="status" aria-label="游戏退出诊断">
  <button type="button" aria-label="关闭退出诊断" onClick={()=>exitDiagnostics.dismiss()}>×</button>
  <p>{view.message}</p>
  <dl><dt>游戏进程</dt><dd>{view.nativeExitCodeHex??'退出状态未知'}</dd>
   <dt>连接组件</dt><dd>{view.hostExitCode===null?'等待退出回执':String(view.hostExitCode)}</dd>
   <dt>清理状态</dt><dd>{state.host?(view.cleanupFailed?'组件报告清理异常':'组件已退出'):'等待组件清理'}</dd></dl>
 </aside>;
}
