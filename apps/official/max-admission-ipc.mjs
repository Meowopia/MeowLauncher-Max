// Installed only into a staged private Max build; Beta source stays untouched.
import {MaxAdmission} from './max-admission.mjs';
const ok=data=>({ok:true,data});
const fail=code=>({ok:false,error:{code,message:code==='login_required'?'请先登录 Meowopia 账号。':code==='game_adapter_pending'?'该版本的游戏接入正在联调，暂未开放启动。':'游戏准入尚未完成，请查看状态后重试。'}});
export function registerMaxAdmissionIpc({ipcMain,account,windows,provider,adapter,getTarget=()=>null,operationTimeoutMs}) {
  const machine=Promise.resolve(account).then(client=>new MaxAdmission({account:client,provider,adapter,operationTimeoutMs}));
  const allowed=event=>Boolean(windows.window&&!windows.window.isDestroyed?.()&&event.sender===windows.window.webContents&&event.senderFrame===windows.window.webContents.mainFrame);
  const handler=operation=>async event=>{
    if(!allowed(event))return fail('admission_unavailable');
    try{return ok(await operation(await machine));}catch(error){return fail(['login_required','game_adapter_pending','game_provisioning','game_running','attempt_in_progress'].includes(error.code)?error.code:'admission_failed');}
  };
  ipcMain.removeHandler('ml:game:launch');
  ipcMain.handle('ml:game:launch',handler(async admission=>{
    if(!(await account).view())throw Object.assign(new Error(),{code:'login_required'});
    // Target and adapter are trusted main-process configuration, never opts.
    const target=getTarget();if(!target)throw Object.assign(new Error(),{code:'game_adapter_pending'});
    return admission.start(target);
  }));
  for(const [name,operation]of [['status',m=>m.view()],['resume',m=>m.resume()],['cancel',m=>m.cancel()]])ipcMain.handle(`ml:max-admission:${name}`,handler(operation));
  ipcMain.removeHandler('ml:account:logout');
  ipcMain.handle('ml:account:logout',handler(async admission=>{
    if(admission.view().phase==='ready')throw Object.assign(new Error(),{code:'game_running'});
    await admission.cancel();return (await account).logout();
  }));
  return machine;
}
