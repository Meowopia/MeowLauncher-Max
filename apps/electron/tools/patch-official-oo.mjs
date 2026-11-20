import fs from 'node:fs';
import {PRODUCT_NAME,PRODUCT_VERSION,INTERNAL_VERSION} from './product-version.mjs';
import path from 'node:path';
import crypto from 'node:crypto';
import {parse} from './babel-parser.mjs';
import { fileURLToPath } from 'node:url';
const project=fileURLToPath(new URL('..',import.meta.url));
const reference=path.join(project,'vendor/official-1.0.0.36-intake/app');
const target=path.join(project,'vendor/official-direct-1.0.0.36/app');
const manifest=JSON.parse(fs.readFileSync(path.join(project,'vendor/official-1.0.0.36-intake/import-manifest.json'),'utf8'));
const hash=value=>crypto.createHash('sha256').update(value).digest('hex');
const changes=[];
function read(relative){const s=fs.readFileSync(path.join(reference,relative),'utf8');if(hash(s)!==manifest.files.find(f=>f.path==='app/'+relative)?.sha256)throw new Error('Unverified official source: '+relative);return s;}
function write(relative,source,original){parse(source,{sourceType:'module'});fs.writeFileSync(path.join(target,relative),source);changes.push({path:relative,before:hash(original),after:hash(source)});}
function once(source,from,to){if(source.split(from).length!==2)throw new Error('Official login signature changed: '+from);return source.replace(from,to);}
const rendererPath='dist/main/renderer/assets/index-Cpq85O92.js';
const renderer=read(rendererPath);
const ast=parse(renderer,{sourceType:'module'});
const login=ast.program.body.filter(n=>n.type==='VariableDeclaration').flatMap(n=>n.declarations).find(n=>n.id.name==='Dg');
if(!login)throw new Error('Original Dg component missing');
let component=renderer.slice(login.init.start,login.init.end);
component=once(component,'ho({loginResult:A,type:fo.Login})','showMeowOOResult(A,()=>ho({loginResult:A,type:fo.Login}),_e)');
component=once(component,'}=Ng(),','}=useOfficialOOAccount(c,A=>showMeowOOResult(A,()=>ho({loginResult:A,type:fo.Login}),_e)),');
// Both tabs use the original password form and our account bridge. Do not
// instantiate the WeChat hook: it would register QR listeners and requests.
component=once(component,'{initWeChat:h,weChatQRCode:d,isCancel:v,isScanned:x,onWeChatLoginTypeChange:T,onWeChatLogin:M,onCancel:_,onScanned:b,setWeChatLoginType:k,onExpired:P,isExpired:G,refreshQRCode:N}=kl(),','');
component=once(component,'re=async A=>{const J=A;await g({checkAgreementFuc:()=>Se(!0),waitCheckAgreementFunc:async()=>document.querySelector("#agreement-checkbox")?.checked?!0:await xe()}),h(J),J&&await ue(J)}','re=async A=>{await ue(A===ke.WeChat?ke.WeChat:ke.QQPassword)}');
component=once(component,'ue=async A=>{O.current||(O.current=!0,B(A),await r(A),_s(A)&&(await l(!1),T(A,{enableFastLogin:!0})),O.current=!1)}','ue=async A=>{B(A===ke.WeChat?ke.WeChat:ke.QQPassword);n(previous=>({...previous,uin:"",password:""}));}');
// Remove the obsolete WeChat completion callback and QR rendering cases using
// parsed ranges instead of a broad replacement in the compressed bundle.
{
  const prefix='const Dg=';
  const tree=parse(prefix+component,{sourceType:'module'});
  const edits=[];
  function visit(node){
    if(!node||typeof node!=='object')return;
    if(node.type==='VariableDeclarator'&&node.id.name==='Ee')edits.push({start:node.init.start-prefix.length,end:node.init.end-prefix.length,text:'async()=>{}'});
    if(node.type==='SwitchCase'&&node.test?.type==='MemberExpression'&&node.test.object.name==='ke'&&['WeChat','WeChatFast'].includes(node.test.property.name))edits.push({start:node.start-prefix.length,end:node.end-prefix.length,text:''});
    for(const value of Object.values(node))if(Array.isArray(value))value.forEach(visit);else if(value&&typeof value==='object')visit(value);
  }
  visit(tree.program);
  for(const edit of edits.sort((a,b)=>b.start-a.start))component=component.slice(0,edit.start)+edit.text+component.slice(edit.end);
}
// Share the existing title and password layout between OO and email tabs.
component=component.replaceAll('case ke.QQPassword:return','case ke.WeChat:case ke.QQPassword:return');
component=once(component,'title:"QQ账号密码登录"','title:F===ke.WeChat?"邮箱登录":"OO登录"');
component=once(component,'placeholder:"请输入QQ账号"','placeholder:F===ke.WeChat?"请输入邮箱":"请输入OO号"');
component=once(component,'inputType:"number"','inputType:"text"');
component=once(component,'maxLength:11','maxLength:254');
component=once(component,'inputType:"password",placeholder:"",className:j(be.loginQQInputSelect,ua.password),disabled:!0','inputType:"password",placeholder:p.hasSavedPassword?"已记住密码":"请输入密码",className:j(be.loginQQInputSelect,ua.password),inputValue:p.password,onInputChange:A=>n({...p,password:A}),maxLength:128');
// The original password was a Tencent native child window. The input in the same
// original slot now owns OO text; the old Tab-to-native-window callback is removed.
component=once(component,'onKeyDown:Ie,','');
component=component.replaceAll('QQ账号密码登录','OO账号密码登录').replaceAll('请输入QQ账号','请输入邮箱或OO').replaceAll('children:"QQ登录"','children:"OO登录"');
// Keep existing form, spacing and buttons. Unsupported QQ-only persistence and
// QR shortcuts must not promise OO auto-login or send OO credentials to Tencent.
component=once(component,'s.jsx($s,{type:"primary",block:!0,onClick:je,children:"登录"})','s.jsxs("div",{style:{width:"100%"},children:[s.jsx($s,{type:"primary",block:!0,onClick:je,children:"登录"}),meowAccountLinks(s,_e)]})');
component=once(component,'!S&&!L&&dt()','null');
component=once(component,'className:j(be.loginSelectIcon,be.isQQ,zn(F)&&be.isActive),','className:j(be.loginSelectIcon,be.isQQ,F===ke.QQPassword&&be.isActive),style:{backgroundImage:"none",display:"grid",placeItems:"center"},children:meowLoginIcon(s,"oo",F===ke.QQPassword),title:"OO账号登录",role:"button","aria-label":"OO登录","aria-pressed":F===ke.QQPassword,tabIndex:0,onKeyDown:A=>{if(A.key==="Enter"||A.key===" "){A.preventDefault();ue(ke.QQPassword)}},');
component=once(component,'className:j(be.loginSelectIcon,be.isWechat,_s(F)&&be.isActive),','className:j(be.loginSelectIcon,be.isWechat,F===ke.WeChat&&be.isActive),style:{backgroundImage:"none",display:"grid",placeItems:"center"},children:meowLoginIcon(s,"email",F===ke.WeChat),title:"邮箱登录",role:"button","aria-label":"邮箱登录","aria-pressed":F===ke.WeChat,tabIndex:0,onKeyDown:A=>{if(A.key==="Enter"||A.key===" "){A.preventDefault();ue(ke.WeChat)}},');
component=component.replaceAll('children:"微信登录"','children:"邮箱登录"');
// Enter the existing account-password view without initializing QQ history,
// native password controls or fetching QQ's saved last-login method.
const componentAst=parse('const Dg='+component,{sourceType:'module'});
const effects=[];
function walk(node){if(!node||typeof node!=='object')return;if(node.type==='CallExpression'&&node.callee.type==='MemberExpression'&&node.callee.object.name==='c'&&node.callee.property.name==='useEffect'){
  const fragment=('const Dg='+component).slice(node.start,node.end);
  if(fragment.includes('_i().then'))effects.push({start:node.start-9,end:node.end-9});
}for(const value of Object.values(node))if(Array.isArray(value))value.forEach(walk);else if(value&&typeof value==='object')walk(value);}
walk(componentAst.program);
if(effects.length!==1)throw new Error('QQ initialization effect changed');
component=component.slice(0,effects[0].start)+'c.useEffect(()=>{q(!1);B(p.uin.includes("@")?ke.WeChat:ke.QQPassword);},[p.restored])'+component.slice(effects[0].end);
const hook=['official-oo-hook.js.txt','official-server-settings.js.txt','official-releases.js.txt','official-downloads.js.txt','official-game-update.js.txt','official-maintenance.js.txt'].map(file=>fs.readFileSync(path.join(project,'src',file),'utf8')).join('\n');
let patchedRenderer=hook+'\n'+renderer.slice(0,login.init.start)+component+renderer.slice(login.init.end);
patchedRenderer=patchedRenderer.replaceAll('我已阅读并同意','我已阅读项目说明（审阅版）').replaceAll('请阅读并勾选下方协议','请查阅下方项目说明（尚未生效的审阅版）');
patchedRenderer=once(patchedRenderer,'const M=pe(d),_=M?.gameInfo?.name||"";','if(!await window.modules.maple.getCurrentMaple(d)){Ra(!0,!1,!!T);return {result:"cancel",codeDesc:"请先手动选择大区和服务器"};}const M=pe(d),_=M?.gameInfo?.name||"";');
patchedRenderer=once(patchedRenderer,'Bi(ue,q,"Game",re?.gameInfo?.name||"")','Bi(ue,"","","Mrad Max")');
patchedRenderer=once(patchedRenderer,'case Ce.START_GAME_PROCESS_FAILED:case Ce.START_GAME_PROCESS_TIMEOUT:','case "mrad_game_authorization_unavailable":case Ce.START_GAME_PROCESS_FAILED:case Ce.START_GAME_PROCESS_TIMEOUT:');
// The full-client update card uses the existing downloader state and callbacks.
patchedRenderer=once(patchedRenderer,'case ee.DownloadingPaused:case ee.UpgradingPaused:case ee.FixingPaused:T(Qa[N],i);break;case ee.UpgradeGame:_(i);break;','case ee.UpgradingPaused:return T(Qa[N],i);case ee.DownloadingPaused:case ee.FixingPaused:T(Qa[N],i);break;case ee.UpgradeGame:return _(i);');
patchedRenderer=once(patchedRenderer,'f=()=>{a||u||(t?.installStage===Oe.SourceDownloading&&w?g(t.type,o):C&&l(t?.type,o))},S=c.useMemo','f=()=>a||u?undefined:t?.installStage===Oe.SourceDownloading&&w?g(t.type,o):C?l(i===D.UpdatePaused||i===D.UpdateFailed?oe.Upgrade:t?.type,o):undefined,S=c.useMemo');
patchedRenderer=once(patchedRenderer,'percent:i===D.Migrating?r?.percent??0:t?.totalPercent??0,onClick:f,disabled:u});return s.jsx(nt,','percent:i===D.Migrating?r?.percent??0:t?.totalPercent??0,onClick:f,disabled:u});if([D.Updating,D.UpdatePaused,D.UpdateFailed].includes(i))return s.jsx(nt,{title:n.tipContent,children:s.jsx("div",{children:s.jsx(MeowGameUpdateCard,{status:i,progress:t,iconEnd:e,disabled:u,waiting:a,onAction:f})})});return s.jsx(nt,');
patchedRenderer=once(patchedRenderer,'isQueued:x,tipContent:te,isDisabled:P}):s.jsxs("div",{children:[O&&s.jsx(vh','isQueued:x,tipContent:te,isDisabled:P}):!u&&[D.NeedUpdate,D.UpdateFailed,D.UpdatePaused].includes(S)?s.jsx(nt,{title:te,children:s.jsx("div",{children:s.jsx(MeowGameUpdateCard,{status:S,iconEnd:B(ae?"dark":"normal"),disabled:ae,waiting:y,onAction:F})})}):s.jsxs("div",{children:[O&&s.jsx(vh');
patchedRenderer=once(patchedRenderer,'return t.filter(O=>O.isDefault||B.get(de(O.identify))?.installPermission)','return t.filter(O=>meowDownloadEntryVisible(O,B.get(de(O.identify))?.installPermission))');
patchedRenderer=once(patchedRenderer,'label:"启动器修复",icon:"repair",key:"fixUpgrader",onItemClick:async()=>{await e()}','label:"服务器状态",icon:"repair",key:"serverSettings",onItemClick:async()=>{await openMeowServerSettings()}');
// Route feedback from the main UI to the Mrad site; never forward old Tencent
// diagnostic payloads or logs as URL parameters.
{
  const tree=parse(patchedRenderer,{sourceType:'module'}),calls=[];
  function scan(node){if(!node||typeof node!=='object')return;if(node.type==='CallExpression'&&node.callee.type==='Identifier'&&node.callee.name==='tn')calls.push(node);for(const value of Object.values(node))if(Array.isArray(value))value.forEach(scan);else if(value&&typeof value==='object')scan(value);}
  scan(tree.program);
  if(!calls.length)throw new Error('Original feedback entry missing');
  for(const call of calls.sort((a,b)=>b.start-a.start))patchedRenderer=patchedRenderer.slice(0,call.start)+'window.meowOO.feedback()'+patchedRenderer.slice(call.end);
}
write(rendererPath,patchedRenderer,renderer);
// The logged-in menu and header use the same local service actions.
patchedRenderer=once(patchedRenderer,'items:n?o:t','items:[...meowMenuItems(),...(n?o:t).filter(item=>item.key!=="serverSettings")]');
patchedRenderer=once(patchedRenderer,'window.utils.browser.createTab("https://kf.qq.com/newgames/inpc/dnf/app/index.html?hcfrom=WeGame.helper#/app/home/index.html?ADTAG=cop.innercop.wegame&e_code=545702")','window.meowOO.support()');
// Replace the prior record because the complete main renderer is written once.
changes.pop();write(rendererPath,patchedRenderer,renderer);
const regionPath='dist/main/renderer/assets/index-C_cVY4oK.js',region=read(regionPath);
let adaptedRegion=once(region,'switch(e?.flag){','switch(e?.flag){case"MeowUnknown":return"unknown";');
adaptedRegion=once(adaptedRegion,'L=async()=>{let K=x;(!K||W&&K.zoneId!==+W)&&H.length&&(K=H[0]),!(K&&K.id!==l?.id&&!await d(K,S?.identify))&&(r?.(),t())}','L=async()=>{const K=x;if(!W||!K||K.zoneId!==+W){await ht.info({title:"选择区服",content:"请手动选择大区和服务器。"});return}if(K.id!==l?.id&&!await d(K,S?.identify))return;r?.();t()}');
adaptedRegion=once(adaptedRegion,'return T.length?T[0].key:""','return ""');
adaptedRegion=once(adaptedRegion,'H=i.useMemo(()=>W?s.filter(K=>K.zoneId===+W):s,[s,W])','H=i.useMemo(()=>W?s.filter(K=>K.zoneId===+W):[],[s,W])');
adaptedRegion=once(adaptedRegion,'const Z=s.find(V=>V.zoneId===+Y);Z&&C(Z)','C(void 0)');
adaptedRegion=once(adaptedRegion,'s.length>0&&(C(s[0]),$.current=!0)','void 0');
adaptedRegion=once(adaptedRegion,'className:F(xt.btnSltServer,e.type&&xt.hasPoint','style:e.centered?{width:"100%",position:"relative"}:undefined,title:e.type==="unknown"?"状态未检测":undefined,className:F(xt.btnSltServer,e.centered&&"meow-server-centered",e.type==="unknown"&&"meow-server-unknown",e.type&&xt.hasPoint');
adaptedRegion=once(adaptedRegion,'type:Y,text:K?.name,hasShadow:!0','type:Y,text:K?.name,hasShadow:!0,centered:!0');
// The bottom-right selected-server pill only shows a status colour when the
// official ping delay exists. Mrad does not ping yet, so render the official
// 流畅/繁忙/爆满/维护 colour as a dot next to the selected server name.
adaptedRegion=once(adaptedRegion,'m.jsx("span",{className:Gt.buttonMapleText,children:o.name})','m.jsx("span",{className:Gt.buttonMapleText,children:[m.jsx("i",{style:{display:"inline-block",width:"8px",height:"8px",borderRadius:"50%",marginRight:"8px",flex:"0 0 auto",backgroundColor:_==="smooth"?"#50d266":_==="busy"?"#f29039":_==="full"?"#e5404f":"#aaa"}}),o.name]})');
adaptedRegion='const meowRegionStyle=document.createElement("style");meowRegionStyle.textContent=".meow-server-centered::before{position:absolute;left:18px}.meow-server-unknown::before{background-color:#aaa;filter:drop-shadow(0 0 2px #aaaaaa66)}";document.head.appendChild(meowRegionStyle);\n'+adaptedRegion;
write(regionPath,adaptedRegion,region);
const downloadUiPath='dist/main/renderer/assets/mitt-CqKRiR8u.js',downloadUi=read(downloadUiPath);
const defaultDownload='let s=Me(await window.utils.paths.getLauncherInstallPath(),"Game");if((await A()).isCollection()){const o=(await A()).getGameConfig(this.gameIdentify).gameName;s=Me(s,o)}return{path:s,isDefaultPath:!0}';
let adaptedDownload=once(downloadUi,defaultDownload,'return{path:(await window.meowOO.installLayout()).game,isDefaultPath:!0}');
// Use the published project-wide review documents, not Tencent's terms or CDN-provided links.
const legalLinks=[{title:'许可及服务协议（审阅版）',url:'https://game.meowopia.com/legal/terms/'},{title:'隐私保护说明（审阅版）',url:'https://game.meowopia.com/legal/privacy/'},{title:'第三方组件与权利说明（审阅版）',url:'https://game.meowopia.com/legal/rights/'}];
const legalAst=parse(adaptedDownload,{sourceType:'module'}),legalEdits=[];
for(const decl of legalAst.program.body.filter(n=>n.type==='VariableDeclaration').flatMap(n=>n.declarations)){
  if(decl.id.name==='Ue')legalEdits.push({start:decl.init.start,end:decl.init.end,text:JSON.stringify(legalLinks)});
  if(decl.id.name==='Ke')legalEdits.push({start:decl.init.start,end:decl.init.end,text:'()=>Ue'});
  if(decl.id.name==='ye')legalEdits.push({start:decl.init.start,end:decl.init.end,text:JSON.stringify(legalLinks.map(link=>`{a ${link.url}}{c #9AD8FF}{f 2}《${link.title}》{/f}{/c}{/a}`).join('、'))});
}
if(legalEdits.length!==3)throw Error('Official legal link boundary changed');
for(const edit of legalEdits.sort((a,b)=>b.start-a.start))adaptedDownload=adaptedDownload.slice(0,edit.start)+edit.text+adaptedDownload.slice(edit.end);
write(downloadUiPath,adaptedDownload,downloadUi);
const settingsPath='dist/main/renderer/assets/index-saEMnQHk.js',settings=read(settingsPath);
let adaptedSettings=once(settings,'title:"启动器修复"','title:"Mrad核心安装"');
adaptedSettings=once(adaptedSettings,'如启动器功能异常，请尝试进行启动器文件校验','安装 Mrad Core，游戏资源保留官方版本');
adaptedSettings=once(adaptedSettings,'onClick:e.onFixUpgraderClick,disabled:C,children:"立即修复"','onClick:()=>window.meowOpenReleaseDialog("external"),disabled:C,children:"安装核心"');
write(settingsPath,adaptedSettings,settings);
// Game download/update completion notification prefixes the DB product name
// ("体验服12"). The launcher product is Mrad Max, so override only that notify
// window's game-name lookup; do not touch Config.gameName (used to match the
// official download/locate product name).
{
  const notifyPath='dist/main/renderer/assets/index-DYuhygS9.js',notify=read(notifyPath);
  write(notifyPath,once(notify,'C(e?.gameName)','C("Mrad Max")'),notify);
}
const preloadPath='dist/main/preload/preload.mjs';const preload=read(preloadPath);
let corePreload=once(preload,'r.ipcRenderer.invoke("game:start",e,n,t,i)','r.ipcRenderer.invoke("meowCore:start",e)');
for(const [before,after] of [['r.ipcRenderer.send("game:quit",e,n,t)','r.ipcRenderer.send("meowCore:stop",e)'],['r.ipcRenderer.invoke("game:is-game-running",e,n)','r.ipcRenderer.invoke("meowCore:isRunning",e)'],['r.ipcRenderer.invoke("game:is-any-game-instance-running",e)','r.ipcRenderer.invoke("meowCore:isRunning",e)'],['r.ipcRenderer.invoke("game:is-game-starting",e)','r.ipcRenderer.invoke("meowCore:isStarting",e)']])corePreload=once(corePreload,before,after);
write(preloadPath,corePreload+'\nr.contextBridge.exposeInMainWorld("meowOO",{setupStatus:()=>r.ipcRenderer.invoke("meowOO:setupStatus"),locateGame:()=>r.ipcRenderer.invoke("meowOO:locateGame"),exportDiagnostics:()=>r.ipcRenderer.invoke("meowOO:exportDiagnostics"),rollbackList:()=>r.ipcRenderer.invoke("meowOO:rollbackList"),rollback:version=>r.ipcRenderer.invoke("meowOO:rollback",version),updateStatus:()=>r.ipcRenderer.invoke("meowOO:updateStatus"),updateCancel:()=>r.ipcRenderer.invoke("meowOO:updateCancel"),installLayout:()=>r.ipcRenderer.invoke("meowOO:installLayout"),login:input=>r.ipcRenderer.invoke("meowOO:login",input),restore:()=>r.ipcRenderer.invoke("meowOO:restore"),preferences:input=>r.ipcRenderer.invoke("meowOO:preferences",input),forgotPassword:()=>r.ipcRenderer.invoke("meowOO:forgotPassword"),register:()=>r.ipcRenderer.invoke("meowOO:register"),feedback:()=>r.ipcRenderer.invoke("meowOO:feedback"),support:()=>r.ipcRenderer.invoke("meowOO:support"),releaseCheck:component=>r.ipcRenderer.invoke("meowOO:releaseCheck",component),releaseDownload:()=>r.ipcRenderer.invoke("meowOO:releaseDownload"),installExternal:()=>r.ipcRenderer.invoke("meowOO:installExternal"),serverRead:()=>r.ipcRenderer.invoke("meowServer:read"),serverCheck:input=>r.ipcRenderer.invoke("meowServer:check",input)});\n',preload);
const mainPath='dist/main/index-BxlxQYaF.js';const main=read(mainPath);const mainAst=parse(main,{sourceType:'module'});
const launcher=mainAst.program.body.find(n=>n.type==='ClassDeclaration'&&n.id.name==='LauncherLogin');
const edits=[];
function replaceMethod(className,name,body){
  const cls=mainAst.program.body.find(n=>n.type==='ClassDeclaration'&&n.id.name===className);
  const method=cls?.body.body.find(n=>n.type==='ClassMethod'&&n.key?.name===name);
  if(!method)throw new Error('Official method missing: '+className+'.'+name);
  edits.push({at:method.body.start,end:method.body.end,text:body});
}
// Filter the collection before initialization so hidden editions cannot be
// restored from history or recommended as a thin-client alternative. Keep the
// original product name in Config for install discovery and native downloads.
{
  const cls=mainAst.program.body.find(n=>n.type==='ClassDeclaration'&&n.id.name==='Config');
  const method=cls.body.body.find(n=>n.key?.name==='updateGameConfigFromDB');
  edits.push({at:method.body.start+1,text:'if(a){n=n.filter(game=>game.identify.gameId===320817738&&game.identify.channelId===1882944631).map(game=>({...game,isDefault:true}));if(n.length!==1)throw new Error("Mrad 正式版下载配置缺失");}'});
  const games=mainAst.program.body.find(n=>n.type==='ClassDeclaration'&&n.id.name==='GameModule');
  for(const [name,from,to] of [['prepareCurGame','name: a.gameName,','name: "正式版",'],['buildGameInfo','name: o.config.gameName,','name: "正式版",']]){
    const method=games.body.body.find(n=>n.key?.name===name);
    replaceMethod('GameModule',name,once(main.slice(method.body.start,method.body.end),from,to));
  }
}
// OO sessions have no Tencent accountType/openid/token. Disable the Tencent
// push connection at its lifecycle boundary instead of inventing QQ fields.
replaceMethod('WSClient','initialize','{this.disconnect();}');
replaceMethod('WSClient','connect','{this.disconnect();return false;}');
replaceMethod('WSClient','waitForConnection','{return false;}');
replaceMethod('AuthHeadersBuilder','build','{throw new AuthError();}');
// Official download engines continue anonymously; OO identity must never be
// passed to the Tencent downloader as a QQ/WeChat login notification.
replaceMethod('DownloaderExePool','notifyLoginToAll','{this.lastLoginInfo={login:false};await Promise.all([this.longWorker,this.shortWorker,this.preWorker].filter(Boolean).map(worker=>worker.loginNotify(false,null).catch(()=>{})));}');
replaceMethod('DownloaderExePool','sendLoginNotifyToWorker','{await o.loginNotify(false,null);}');
// Keep original region selector and data shape; replace its source with our
// Mrad region directory. Do not touch official CDN or game protocol identifiers.
replaceMethod('MapleModule','getMapleList','{return MeowRegions.flatMap(region=>region.servers.map(server=>meowMaxMaple(server.id)));}');
replaceMethod('MapleModule','getCurrentMaple','{o ||= GameModule.getInstance().getCurrentGame().identify;const id=meowMapleSelections.read(meowOOIdentity.status().oo,o);return id===undefined?undefined:meowMaxMaple(id);}');
replaceMethod('MapleModule','selectMaple','{a ||= GameModule.getInstance().getCurrentGame().identify;const account=meowOOIdentity.status().oo;if(!account)return MapleSelectRet.MapleNotFound;const selected=await this.mapleValid(a,o?.id);if(selected.ret!==MapleSelectRet.Success)return selected.ret;meowMapleSelections.save(account,a,selected.maple.id);await this.setCurrentMaple(a,selected.maple);return MapleSelectRet.Success;}');
replaceMethod('MapleModule','getHistoryMapleList','{return [];}');
replaceMethod('MapleModule','_doInitCurrentMaple','{await this.setCurrentMaple(o,await this.getCurrentMaple(o));}');
replaceMethod('MapleModule','mapleValid','{const maple=meowMaxMaple(a);return maple?{ret:maple.flag==="TnFlagUnavailable"?MapleSelectRet.UnderMaintenance:MapleSelectRet.Success,maple}:{ret:MapleSelectRet.MapleNotFound};}');
// Only remove the launcher's local download precheck for the two requested
// test channels. This does not grant a Tencent login or change Core support.
{
  const cls=mainAst.program.body.find(n=>n.type==='ClassDeclaration'&&n.id.name==='Downloader');
  const method=cls.body.body.find(n=>n.key?.name==='checkInstallPermission');
  if(!method)throw new Error('Download precheck missing');
  edits.push({at:method.body.start+1,text:'if(meowIsOfficialTestGame(this.game))return {code:DownloaderResCode.Success};'});
}
replaceMethod('MapleModule','refreshCurrentMaplePingDelay','{return;}');
{
  const browser=mainAst.program.body.find(n=>n.type==='ClassDeclaration'&&n.id.name==='TabBrowser');
  if(!browser)throw new Error('Original embedded browser missing');
  edits.push({at:browser.start,end:browser.end,text:`class TabBrowser {
    static instance;
    static getInstance(){return this.instance||(this.instance=new TabBrowser());}
    async createTab(url){await openWithDefaultBrowser(url);return "";}
    closeTab(){}
    setupIPC(){
      ipcMain$1.handle("tab-browser:create-tab",(_event,url)=>this.createTab(url));
      ipcMain$1.handle("tab-browser:get-tabs",()=>[]);
      ipcMain$1.handle("tab-browser:get-active-tab",()=>null);
      for(const operation of ["close","minimize","maximize","unmaximize","set-active-tab","close-tab","reload","go-back","go-forward"])ipcMain$1.handle("tab-browser:"+operation,()=>{});
    }
  }`});
}
replaceMethod('UpgraderModule','getCurrentLauncherVersion','{return MeowLauncherVersion;}');
// Keep the original module and IPC lifecycle, but never let Tencent's updater
// reinstall app.asar over this unpacked Meow build.
const updater=mainAst.program.body.find(n=>n.type==='ClassDeclaration'&&n.id.name==='UpgraderModule');
for(const [name,body] of Object.entries({
  initialize:'{this.inited=true;void meowCheckLauncherUpdate();}',
  ensureUpgraderExe:'{return null;}',
  preCheck:'{return {code:0,result:{needUpdate:false}};}',
  checkUpgrade:'{return await meowCheckLauncherUpdate();}',
  bindLauncherVersionCheck:'{return;}',
  startUpgrade:'{const r=await meowStartLauncherUpdate();return {code:r.ok?0:6,codeDesc:r.message};}',
  restartNewVersionLauncher:'{return {code:6,codeDesc:"请使用 MeowLauncher Max 更新包。"};}'
})){
  const method=updater.body.body.find(n=>n.key?.name===name);
  if(!method)throw new Error('Updater boundary missing: '+name);
  edits.push({at:method.body.start,end:method.body.end,text:body});
}
for(const [name,guard] of Object.entries({
  getUserLoginState:'if(this.loginState.loginInfo?.meowOO&&!meowOOIdentity.status().authenticated){this.loginState={isLogin:false};this.emitter.emit("UserLogout");}',
  logout:'if(this.loginState.loginInfo?.meowOO){if(o)meowOOCredentials.preferences({rememberPassword:true,isAutoLogin:false});this.loginState={isLogin:false};this.emitter.emit("UserLogout");await meowOOIdentity.logout();return;}'
})){const method=launcher.body.body.find(n=>n.key?.name===name);if(!method)throw new Error('Launcher login method missing: '+name);edits.push({at:method.body.start+1,text:guard});}
let patchedMain=main;for(const edit of edits.sort((a,b)=>b.at-a.at))patchedMain=patchedMain.slice(0,edit.at)+edit.text+patchedMain.slice(edit.end??edit.at);
patchedMain=once(patchedMain,'disableMainMicroAppResource: o.DisableMainMicroAppResource?.toLocaleLowerCase() === "true" || !1','disableMainMicroAppResource: true');
patchedMain=once(patchedMain,'app$1.on("before-quit", async (l) => {\n  if (isAppQuitting)','app$1.on("before-quit", async (l) => {\n  if(meowCoreSession.running){l.preventDefault();await meowCoreSession.stop();app$1.quit();return;}\n  if (isAppQuitting)');
patchedMain=once(patchedMain,'function buildGameIconPath(l) {','function buildGameIconPath(l) {\n  if(l.gameId===320817738)return filePathToAppUrl(path__default.join(app$1.getAppPath(),"dist/main/renderer/assets/mrad-game-icon.png"));');
patchedMain=once(patchedMain,'app$1.isPackaged && app$1.setPath("userData", path__default.join(process.execPath, "..", "..", "AppData"));','app$1.isPackaged && app$1.setPath("userData", meowInstallLayout(process.execPath).appData);');
patchedMain=once(patchedMain,'ipcMain$1.handle("upgrader:startFixLauncher", async () => l.startFixLauncher())','ipcMain$1.handle("upgrader:startFixLauncher", async event => {const r=await meowInstallExternal(event);return {code:r.ok?0:6,codeDesc:r.message};})');
patchedMain='import {installLayout as meowInstallLayout} from "./meow-install-layout.mjs";\nimport {CoreSession as MeowCoreSession,checkCore as meowCheckCore,findResources as meowFindResources} from "./meow-core-launcher.mjs";\nimport {safeStorage as meowSafeStorage,shell as meowShell,dialog as meowDialog} from "electron";\nimport {ServerDirectory as MeowServerDirectory,REGIONS as MeowRegions} from "./meow-server-directory.mjs";\nimport {probeServer as meowCheckServer} from "./meow-server-settings.mjs";\nimport {westCoastAuthorization as meowWestCoastAuthorization} from "./meow-west-coast-authorization.mjs";\nimport {ReleaseService as MeowReleaseService,LAUNCHER_VERSION as MeowLauncherVersion,extractPackage as meowExtractPackage} from "./meow-github-releases.mjs";\nimport {downloadVerified as meowDownloadVerified} from "./meow-update-download.mjs";\nimport {repairLocal as meowRepairLocal} from "./meow-local-repair.mjs";\nimport {CredentialStore as MeowCredentialStore} from "./meow-credential-store.mjs";\nimport {Identity as MeowOOIdentity} from "./meow-oo-identity.mjs";\n'+patchedMain+'\n'+fs.readFileSync(path.join(project,'src/official-oo-main.js.txt'),'utf8');
patchedMain='import {spawn as meowSpawn} from "node:child_process";\nimport {savedGameDirectory as meowSavedGameDirectory,saveGameDirectory as meowSaveGameDirectory,setupStatus as meowSetupStatus,diagnosticReport as meowDiagnosticReport,rollbackCandidates as meowRollbackCandidates,verifyRollback as meowVerifyRollback} from "./meow-launcher-maintenance.mjs";\nimport {RegionSelections as MeowRegionSelections} from "./meow-region-selections.mjs";\n'+patchedMain;
patchedMain=patchedMain.replaceAll("client启动器",PRODUCT_NAME);
// The legacy Windows startup key is the installed app identity, not its display name.
patchedMain=once(patchedMain,'return `electron.app.${app$1.getName()}`;','return "electron.app.Mrad";');
write(mainPath,patchedMain,main);
const page=path.join(target,"dist/main/renderer/index.html");fs.writeFileSync(page,fs.readFileSync(page,"utf8").replace(/<title>[^<]*<\/title>/,`<title>${PRODUCT_NAME}</title>`));
fs.copyFileSync(path.join(project,'src/client-profiles.mjs'),path.join(target,'dist/main/client-profiles.mjs'));
fs.copyFileSync(path.join(project,'src/identity.mjs'),path.join(target,'dist/main/meow-oo-identity.mjs'));
fs.copyFileSync(path.join(project,'src/credential-store.mjs'),path.join(target,'dist/main/meow-credential-store.mjs'));
fs.copyFileSync(path.join(project,'src/local-repair.mjs'),path.join(target,'dist/main/meow-local-repair.mjs'));
for(const file of ['server-settings.mjs','west-coast-authorization.mjs','server-directory.mjs','github-releases.mjs','package-archive.mjs','core-launcher.mjs','core-authorization.mjs','region-selections.mjs','update-download.mjs','launcher-maintenance.mjs','product-version.mjs','install-layout.mjs'])fs.copyFileSync(path.join(project,'src',file),path.join(target,'dist/main/meow-'+file));
const selectionModule=path.join(target,'dist/main/meow-region-selections.mjs');
fs.writeFileSync(selectionModule,fs.readFileSync(selectionModule,'utf8').replace("'./server-directory.mjs'","'./meow-server-directory.mjs'"));
const coreModule=path.join(target,'dist/main/meow-core-launcher.mjs');fs.writeFileSync(coreModule,fs.readFileSync(coreModule,'utf8').replace("'./core-authorization.mjs'","'./meow-core-authorization.mjs'"));
const releaseModule=path.join(target,'dist/main/meow-github-releases.mjs');
fs.writeFileSync(releaseModule,fs.readFileSync(releaseModule,'utf8').replace("'./update-download.mjs'","'./meow-update-download.mjs'").replace("'./package-archive.mjs'","'./meow-package-archive.mjs'").replace("'./product-version.mjs'","'./meow-product-version.mjs'"));
const maintenanceModule=path.join(target,'dist/main/meow-launcher-maintenance.mjs');fs.writeFileSync(maintenanceModule,fs.readFileSync(maintenanceModule,'utf8').replaceAll("'./product-version.mjs'","'./meow-product-version.mjs'").replaceAll("'./core-launcher.mjs'","'./meow-core-launcher.mjs'"));
const layoutModule=path.join(target,'dist/main/meow-install-layout.mjs');fs.writeFileSync(layoutModule,fs.readFileSync(layoutModule,'utf8').replace("'./product-version.mjs'","'./meow-product-version.mjs'"));
fs.copyFileSync(path.join(project,'src/assets/oo-app-icon.png'),path.join(target,'dist/main/renderer/assets/meow-oo-logo.png'));
fs.copyFileSync(path.join(project,'src/assets/mrad-game-icon.png'),path.join(target,'dist/main/renderer/assets/mrad-game-icon.png'));
fs.copyFileSync(path.join(project,'src/assets/mrad.ico'),path.join(target,'dist/main/renderer/DNF-app-logo.ico'));
for(const kind of ['oo','email'])fs.copyFileSync(path.join(project,`src/assets/${kind}-login.svg`),path.join(target,`dist/main/renderer/assets/meow-login-${kind}.svg`));
// Top-left official CSS points at this asset; replace the bytes with the
// Codex-created MRAD wordmark instead of rewriting the hashed official CSS.
fs.copyFileSync(path.join(project,'src/assets/mrad-wordmark.png'),path.join(target,'dist/main/renderer/assets/app-logo-login-mqasHnSv.png'));
// The GM directory endpoint/host is pinned at build time (never user-writable).
// The seed snapshot is the GM-published fallback used only when no remote source
// is configured. Both are packaged as read-only application files.
const directorySource=path.join(project,'src/server-directory.source.json');
const directorySourceTarget=path.join(target,'dist/main/server-directory.source.json');
if(fs.existsSync(directorySource))fs.copyFileSync(directorySource,directorySourceTarget);
else if(fs.existsSync(directorySourceTarget))fs.rmSync(directorySourceTarget);
const westCoastSource=path.join(project,'src/west-coast-authorization.source.json');
const westCoastTarget=path.join(target,'dist/main/west-coast-authorization.source.json');
if(fs.existsSync(westCoastSource))fs.copyFileSync(westCoastSource,westCoastTarget);
else if(fs.existsSync(westCoastTarget))fs.rmSync(westCoastTarget);
const directorySeed=path.join(project,'src/server-directory.seed.json');
const directorySeedTarget=path.join(target,'dist/main/server-directory.seed.json');
if(fs.existsSync(directorySeed))fs.copyFileSync(directorySeed,directorySeedTarget);
else if(fs.existsSync(directorySeedTarget))fs.rmSync(directorySeedTarget);
// Assert preservation, not just the presence of original names in a replacement host.
const afterAst=parse(patchedMain,{sourceType:'module'});
for(const name of ['AppBootstrap','ModuleRegistry','WindowManager','MicroAppManager','GameModule']){
  const before=mainAst.program.body.find(n=>n.type==='ClassDeclaration'&&n.id.name===name);
  const after=afterAst.program.body.find(n=>n.type==='ClassDeclaration'&&n.id.name===name);
  if(!before||!after)throw new Error('Original class missing: '+name);
  let expected=main.slice(before.start,before.end);
  if(name==='GameModule')expected=once(once(expected,'name: a.gameName,','name: "正式版",'),'name: o.config.gameName,','name: "正式版",');
  if(expected!==patchedMain.slice(after.start,after.end))throw new Error('Original class changed beyond declared presentation edits: '+name);
}
const cssFiles=manifest.files.filter(f=>f.path.startsWith('app/')&&f.path.endsWith('.css'));
for(const file of cssFiles)if(hash(fs.readFileSync(path.join(target,file.path.slice(4))))!==file.sha256)throw new Error('Original CSS changed');
const originalPackage=JSON.parse(fs.readFileSync(path.join(reference,'package.json'),'utf8'));
fs.writeFileSync(path.join(target,'package.json'),JSON.stringify({...originalPackage,name:'mrad-launcher',productName:PRODUCT_NAME,companyName:'Meowopia',version:INTERNAL_VERSION},null,2));
if(JSON.parse(fs.readFileSync(path.join(target,'package.json'),'utf8')).main!==originalPackage.main)throw new Error('Original main entry changed');
const report={strategy:'original-login-only',changes,originalMainEntryPreserved:true,originalLifecycleClassesPreserved:true,originalCssVerified:cssFiles.length,newCssFiles:0,loginVerifiedLive:false,guiVerified:false,installedOfficialDirectoryModified:false};
fs.writeFileSync(path.join(project,'vendor/official-direct-1.0.0.36/oo-patch.json'),JSON.stringify(report,null,2));
console.log(JSON.stringify(report,null,2));
