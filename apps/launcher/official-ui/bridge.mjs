// API-compatible bridge for the shared React renderer; all privileged work stays in Rust.
import {exitDiagnostics} from 'virtual:max-exit-diagnostics.mjs';
export const hasBridge=Boolean(globalThis.__TAURI__?.core?.invoke);
export const mock={};
const ok=data=>({ok:true,data});
const fail=message=>({ok:false,error:{code:'feature_unavailable',message}});
const native=async(command,args={})=>{try{return ok(await globalThis.__TAURI__.core.invoke(command,args));}catch(error){return {ok:false,error:typeof error==='object'?error:{code:'native_error',message:String(error)}};}};
export function unwrap(value){if(value?.ok===false){const e=new Error(value.error?.message||'操作失败');e.code=value.error?.code;throw e;}return value?.ok===true?value.data:value;}
const mapped=async(promise,fn)=>{const r=await promise;return r.ok?ok(await fn(r.data)):r;};
const subscription=(event,listener)=>{let off,closed=false;globalThis.__TAURI__?.event.listen(event,e=>{if(!closed)listener(e.payload);}).then(fn=>{if(closed)fn();else off=fn;});return()=>{closed=true;off?.();};};
const idle=()=>Promise.resolve(ok({status:'idle',percent:0,running:false}));
export const api={
  maxAdmission:{status:()=>native('max_admission_status'),resume:()=>native('max_admission_pending'),cancel:()=>native('max_admission_pending')},
  info:async()=>mapped(native('bootstrap'),b=>({app:'MeowLauncher',productName:'MeowLauncher Max',edition:'max',website:'https://mrad.meowopia.com',version:'26.3-snapshot-3',displayName:'MeowLauncher Max · 26.3-snapshot-3',line:'26.3',channel:'snapshot',snapshot:'26.3-snapshot-3',engine:'Tauri / WebView2',dataDir:b.dataDirectory,builtAt:'',log:{dir:b.dataDirectory},capabilities:{gameDownload:false,versionSwitch:false}})),
  versionScheme:async()=>ok({current:'26.3-snapshot-3',line:'26.3',channel:'snapshot',channels:['snapshot','pre','rc','stable']}),
  account:{
    savedCredential:()=>native('max_saved_credential'),forgetCredential:()=>native('clear_credential'),
    login:input=>mapped(native('platform_login',{identifierType:input.identifierType||'auto',identifier:input.identifier,password:input.password,rememberPassword:Boolean(input.rememberPassword)}),r=>({uid:r.uid,username:r.nickname,gameReady:r.gameReady})),
    logout:()=>native('logout_account'),status:()=>native('official_account_status'),
    sendCode:input=>native('request_code',{email:input.email,purpose:input.purpose}),
    register:input=>native('platform_register',{loginId:input.loginId,nickname:input.nickname||null,email:input.email,code:input.code,password:input.password,rememberPassword:Boolean(input.rememberPassword)}),
    resetPassword:input=>native('complete_password_reset',{email:input.email,code:input.code,newPassword:input.password}),
  },
  config:{get:()=>native('official_config'),set:patch=>native('official_save_config',{patch})},
  games:{
    list:async()=>{
      const r=await native('official_config');if(!r.ok)return r;const directory=r.data.game.root;
      if(!directory)return ok({root:'',versions:[]});
      const report=await native('inspect_client',{directory});
      return ok({root:directory,versions:[{name:'115us',version:'115US',dir:directory,exe:'DFO.exe',args:'',source:'local-directory',verified:{ok:report.ok&&report.data.ready,problems:report.ok?report.data.items.filter(i=>!i.ok).map(i=>i.detail):[report.error.message]}}]});
    },
    launch:async()=>{const c=await native('official_config');return c.ok?native('start_authenticated',{directory:c.data.game.root}):c;},
    stop:async()=>fail('请在游戏中退出当前实例。'),status:async()=>{const r=await native('official_game_status');if(r.ok&&r.data.running)exitDiagnostics.start(r.data);return r;},
    instances:async()=>mapped(native('official_game_status'),r=>r.running?[{pid:r.pid,gamePid:r.pid,version:r.version}]:[]),
  },
  dialog:{pickDir:()=>mapped(native('choose_directory'),dir=>({canceled:!dir,dir})),pickExe:async()=>fail('启动入口由本版本适配器管理，请选择客户端目录。')},
  updater:{check:()=>mapped(native('max_update_check'),s=>({...s,configured:true,hasUpdate:s.available})),status:()=>native('max_update_status'),download:()=>native('max_update_download'),install:()=>native('max_update_install')},
  installer:{check:async()=>fail('当前没有游戏直连下载来源。'),start:async()=>fail('当前不提供游戏下载或在线修复。'),pause:async()=>fail('未提供游戏下载。'),resume:async()=>fail('未提供游戏下载。'),cancel:async()=>ok(null),status:idle},
  events:{on:listener=>{
    const a=subscription('official-event',listener),
      b=subscription('game-session-started',p=>exitDiagnostics.start(p)),
      c=subscription('game-exited',p=>{const payload=exitDiagnostics.host(p);if(payload)listener({type:'game:exit',payload});}),
      d=subscription('game-native-exited',p=>{const payload=exitDiagnostics.native(p);if(payload)listener({type:'game:diagnostic',payload});});
    return()=>{a();b();c();d();};
  }},
  screen:{info:async()=>ok({width:screen.availWidth,height:screen.availHeight,scaleFactor:devicePixelRatio,mini:{width:1024,height:576},recommended:{width:screen.availWidth,height:screen.availHeight}}),onSizeTooSmall:()=>()=>{},onResolutionChanged:()=>()=>{}},
  log:{read:()=>native('official_logs')},
  openPath:target=>native('official_open_path',{target}),openExternal:url=>native('official_open_url',{url}),
  storage:{info:async()=>mapped(native('official_config'),c=>({root:c.game.root,versionsDir:'',game:c.game.root?{path:c.game.root}:null,data:{path:'启动器本地 data 目录'}}))},
  app:{
    selfCheck:async()=>{const c=await native('official_config');if(!c.ok)return c;return native('inspect_client',{directory:c.data.game.root});},
    getStartup:async()=>ok({enabled:false}),setStartup:async()=>fail('本版未提供开机自启动。'),
  },
  window:{minimize:()=>native('window_action',{action:'minimize'}),toggleMaximize:()=>native('window_action',{action:'maximize'}),close:()=>native('window_action',{action:'close'}),
    openSettings:tab=>native('official_open_settings',{tab:tab||'general'}),
    openCommon:async()=>fail('此辅助功能尚未接入 Tauri。'),
    openBrowser:url=>native('official_open_url',{url}),notify:async()=>ok(null),crash:async()=>fail('请查看本地诊断目录。'),setHeight:async()=>ok(null),
  },
  system:{disks:async()=>ok({disks:[]}),diskInfo:async()=>fail('此版本不提供游戏安装目录分配。')},
  crash:{getInfo:async()=>ok({}),onErrorInfo:()=>()=>{},action:()=>native('window_action',{action:'quit'})},
};
if(hasBridge){
  document.addEventListener('mousedown',e=>{if(e.button!==0||e.target.closest('button,input,select,a,.voice-control,[role=button]'))return;if(e.target.closest('.ol-topbar,.topbar,.set-titlebar'))globalThis.__TAURI__.window.getCurrentWindow().startDragging().catch(()=>{});});
}

// Only the main window schedules a check; settings share the same native updater state.
if(hasBridge&&!location.pathname.includes('settings')){
 setTimeout(async()=>{try{const c=unwrap(await api.config.get());if(!c.updater.autoCheck)return;const s=unwrap(await api.updater.check());if(!s.available)return;
 const box=document.createElement('aside');box.setAttribute('aria-label','启动器更新');box.style.cssText='position:fixed;right:24px;bottom:24px;z-index:9999;max-width:360px;padding:18px;background:#17191f;color:#fff;border:1px solid #535967;border-radius:10px;box-shadow:0 8px 30px #0008;font:14px sans-serif';
 const text=document.createElement('p');text.textContent='发现启动器新版本 '+s.version;box.append(text);
 const update=document.createElement('button');update.textContent='更新并重启';update.style.cssText='padding:8px 14px;cursor:pointer';box.append(update);
 const later=document.createElement('button');later.textContent='稍后';later.style.cssText='margin-left:10px;padding:8px;cursor:pointer';later.onclick=()=>box.remove();box.append(later);
 update.onclick=async()=>{update.disabled=true;later.disabled=true;const timer=setInterval(async()=>{const r=await api.updater.status();if(r.ok&&r.data.phase==='downloading')text.textContent='正在下载启动器 '+Math.floor(r.data.received/Math.max(1,r.data.total)*100)+'%';},600);try{unwrap(await api.updater.download());text.textContent='已校验，正在重启…';unwrap(await api.updater.install());}catch(e){text.textContent=e.message;update.disabled=false;later.disabled=false;}finally{clearInterval(timer);}};
 document.body.append(box);
 }catch{/* Offline checks never block login. */}},2500);
}
