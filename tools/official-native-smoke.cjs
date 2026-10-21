// Actual Tauri/WebView2 UI and native rejection checks. UI lobby uses an isolated
// in-memory IPC fixture after native checks; no accounts, mail or games are used.
const {chromium}=require('playwright');
const {spawn}=require('node:child_process');
const fs=require('node:fs'),path=require('node:path'),net=require('node:net');
const root=path.resolve(__dirname,'..'),exeSource=path.resolve(process.argv[2]||path.join(root,'target/official-native/release/meow-launcher.exe'));
const qa=path.resolve(process.argv[3]||path.join(root,'docs/qa/official-ui-r1'));fs.mkdirSync(qa,{recursive:true});
const temp=fs.mkdtempSync(path.join(process.env.MAX_TEST_TMP||'D:/Ai/Codex/tmp', 'max-tauri-official-')),exe=path.join(temp,'MeowLauncher Max.exe');fs.copyFileSync(exeSource,exe);
fs.mkdirSync(path.join(temp,'data'),{recursive:true});fs.writeFileSync(path.join(temp,'data','settings.json'),JSON.stringify({version:1,clientDirectory:'',theme:'modern',rememberIdentifier:false,identifier:'',closeToTray:false,restoreAfterGame:true,launcherAutoUpdate:false}));
const delay=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{
 const server=net.createServer();await new Promise(r=>server.listen(0,'127.0.0.1',r));const port=server.address().port;await new Promise(r=>server.close(r));
 const child=spawn(exe,[],{windowsHide:true,stdio:'ignore',env:{...process.env,MEOW_LAUNCHER_QA_INSTANCE:'1',WEBVIEW2_USER_DATA_FOLDER:path.join(temp,'webview'),WEBVIEW2_ADDITIONAL_BROWSER_ARGUMENTS:`--remote-debugging-port=${port}`}});
 let browser;const checks=[],errors=[];const check=(name,ok,detail)=>{checks.push({name,ok:Boolean(ok),...(detail===undefined?{}:{detail})});console.log(`${ok?'PASS':'FAIL'} ${name}`);};
 try{
  for(let i=0;i<160;i++){try{if((await fetch(`http://127.0.0.1:${port}/json/version`)).ok)break;}catch{}if(child.exitCode!==null)throw new Error('Tauri closed before WebView QA');await delay(250);}
  browser=await chromium.connectOverCDP(`http://127.0.0.1:${port}`);
  let page;for(let i=0;i<80;i++){page=browser.contexts().flatMap(c=>c.pages()).find(p=>/tauri\.localhost/.test(p.url())&&!/settings/.test(p.url()));if(page)break;await delay(100);}
  if(!page)throw new Error('Main WebView not found');page.on('pageerror',e=>errors.push(e.message));
  await page.waitForSelector('#max-login-submit',{timeout:20000});await page.evaluate(()=>{localStorage.setItem('meow.background.motion','0');window.dispatchEvent(new Event('meow:background-motion'));});
  await delay(800);await page.screenshot({path:path.join(qa,'login.png'),scale:'css'});
  await page.screenshot({path:path.join(qa,'login-device.png'),scale:'device'});
  check('actual WebView2 loads shared Max React login',await page.locator('.ol-shell .ol-sidebar #max-login-submit').count()===1);
  check('no QQ or WeChat UI',await page.locator('[data-testid="ol-tab-qq"], [data-testid="ol-tab-wechat"], .ol-qr').count()===0);
  const mainSize=await page.evaluate(()=>({width:innerWidth*devicePixelRatio,height:innerHeight*devicePixelRatio,dpi:devicePixelRatio}));
  check('whole design canvas stays 1280x720 independently of display DPI',await page.evaluate(()=>Math.abs(innerWidth-1280)<=2&&Math.abs(innerHeight-720)<=2),mainSize);
  const rectangle=await page.locator('.ol-sidebar').evaluate(el=>{const r=el.getBoundingClientRect();return {top:r.top,right:innerWidth-r.right,width:r.width,height:r.height,viewport:[innerWidth,innerHeight]};});
  const compact=rectangle.viewport[0]<=1300;
  const expectedPanelHeight=Math.min(compact?500:560,rectangle.viewport[1]-(compact?104:112)),expectedPanelTop=compact||rectangle.viewport[1]<=820?(rectangle.viewport[1]-expectedPanelHeight)/2:175;
  check('login panel fits compact responsive native viewport',Math.abs(rectangle.top-expectedPanelTop)<1&&Math.abs(rectangle.right-(compact?24:31))<1&&Math.abs(rectangle.width-(compact?360:436))<1&&Math.abs(rectangle.height-expectedPanelHeight)<1&&rectangle.top>=0&&rectangle.top+rectangle.height<=rectangle.viewport[1]+1,rectangle);
  const invoke=(command,args)=>Promise.race([page.evaluate(async({command,args})=>{try{return {ok:true,data:await window.__TAURI__.core.invoke(command,args)}}catch(e){return {ok:false,error:e}}},{command,args}),new Promise((_,reject)=>setTimeout(()=>reject(new Error(`Native command timed out: ${command}`)),30000))]);
  if(process.env.MAX_REAL_CLIENT_ROOT){
    const inspected=await invoke('inspect_client',{directory:process.env.MAX_REAL_CLIENT_ROOT});
    check('actual installed 115US client passes read-only native version inspection',inspected.ok&&inspected.data.ready,inspected.ok?inspected.data:inspected.error);
  }
  if(process.env.MAX_CHECK_LIVE_TARGET==='1'){
    if(process.env.MAX_TARGET_DELAY_MS)await delay(Number(process.env.MAX_TARGET_DELAY_MS));
    const target=await invoke('refresh_native_target',{});
    check('actual native HTTPS descriptor resolves and validates live 115US scope',target.ok&&target.data===true,target.ok?undefined:target.error);
  }
  const invalid=await invoke('platform_login',{identifierType:'id',identifier:'invalid id',password:'fixture-only'});
  const admission=await invoke('max_admission_status',{});check('v2 capability preserves legacy mode and reports native adapter pending',admission.ok&&admission.data.mode==='legacy-v1'&&admission.data.adapterReady===false&&admission.data.phase==='idle');
  const v2=await invoke('max_admission_pending',{});check('v2 cannot claim start or cancel before native carrier exists',!v2.ok&&v2.error.code==='native_adapter_pending');
  check('native login rejects invalid identity without network',!invalid.ok&&invalid.error.code==='invalid_identifier');
  const gate=await invoke('start_authenticated',{directory:temp});check('native launch retains login gate',!gate.ok&&gate.error.code==='login_required');
  for(const command of ['client_distribution_check','client_distribution_install','open_client_share']){const r=await invoke(command,{directory:temp});check(`${command} disabled natively`,!r.ok&&r.error.code==='download_unavailable');}
  const updateState=await invoke('max_update_status',{});check('native Max updater reports compiled snapshot version',updateState.ok&&updateState.data.current==='26.3-snapshot-3');
  const premature=await invoke('max_update_install',{});check('update cannot replace EXE without verified download',!premature.ok&&premature.error.code==='update_not_ready',premature.error);
  const autoOff=await invoke('official_save_config',{patch:{updater:{autoCheck:false}}});check('automatic launcher update preference persists',autoOff.ok&&autoOff.data.updater.autoCheck===false);
  const fixture=path.join(temp,'client');fs.mkdirSync(fixture);fs.writeFileSync(path.join(fixture,'DFO.exe'),'invalid game fixture, never executed');
  const saved=await invoke('official_save_config',{patch:{game:{root:fixture},launcher:{closeToTray:false}}});check('client path saved natively',saved.ok&&saved.data.game.root===fixture);
  const changed=await invoke('official_save_config',{patch:{game:{args:'untrusted'}}});check('arbitrary launch arguments cannot enter native settings',!changed.ok&&changed.error.code==='invalid_settings');
  const reread=await invoke('official_config',{});check('rejected settings preserve saved client directory',reread.data.game.root===fixture);
  const invalidMail=await invoke('request_code',{email:'invalid-email',purpose:'register'});
  check('invalid registration email rejected before network',!invalidMail.ok&&invalidMail.error.code==='invalid_email');
  const opened=await invoke('official_open_settings',{tab:'general'});check('native settings creation succeeds',opened.ok,opened.ok?undefined:opened.error);
  let settings;for(let i=0;i<50;i++){settings=browser.contexts().flatMap(c=>c.pages()).find(p=>p.url().includes('settings.html'));if(settings)break;await delay(200);}
  if(!settings)throw new Error(`Native settings window not found: ${JSON.stringify(browser.contexts().flatMap(c=>c.pages()).map(p=>p.url()))}`);
  await settings.waitForSelector('#tauri-client-path');
  check('native settings uses same official skin',await settings.locator('.set-shell .set-nav').count()===1);
  const tabs=await settings.locator('.set-nav-btn').allTextContents();check('settings has no download or versions tabs',tabs.join(',')==='基础设置,客户端,关于',tabs);
  check('client directory visible in settings',await settings.locator('#tauri-client-path').textContent()===fixture);
  check('settings and login use the same standard viewport',await settings.evaluate(()=>({width:innerWidth,height:innerHeight})).then(r=>Math.abs(r.width-rectangle.viewport[0])<2&&Math.abs(r.height-rectangle.viewport[1])<2));
  await settings.screenshot({path:path.join(qa,'settings.png'),scale:'css'});
  if(process.env.MAX_HOLD_SETTINGS_MS){console.log('SETTINGS_WINDOW_READY '+exe);await delay(Number(process.env.MAX_HOLD_SETTINGS_MS));}
  await settings.getByRole('button',{name:'客户端',exact:true}).click();await settings.locator('#tauri-inspect-client').click();
  await settings.getByRole('status').filter({hasText:'客户端检查完成'}).waitFor();
  check('client inspection renders actual native result',await settings.locator('.set-row-title').filter({hasText:'○'}).count()>0);
  await settings.getByRole('button',{name:'关于',exact:true}).click();await settings.locator('#tauri-check-update').waitFor();
  check('launcher update controls render in native settings',await settings.locator('#tauri-check-update').count()===1&&await settings.getByRole('switch').count()===1);
  await settings.screenshot({path:path.join(qa,'update-settings.png'),scale:'css'});
  await settings.locator('.set-close').click();await delay(200);
  await page.click('#max-register');await page.waitForSelector('#max-register-id');
  check('shared in-app registration form renders',await page.locator('#max-register-password,#max-flow-email').count()===2);
  await page.screenshot({path:path.join(qa,'register.png'),scale:'css'});await page.click('#max-flow-back');
  await page.click('#max-forgot');await page.waitForSelector('#max-flow-email');
  check('shared password recovery form renders',await page.locator('.max-login-heading h1').textContent()==='找回密码');
  await page.screenshot({path:path.join(qa,'reset.png'),scale:'css'});await page.click('#max-flow-back');
  // Only intercept named IPC fetches in this isolated renderer; Rust session
  // remains empty and all other native commands use the real implementation.
  const wrapped=await page.evaluate(()=>{
    const real=window.fetch;
    let account=null;
    try{window.fetch=async(input,options)=>{
      const url=new URL(typeof input==='string'?input:input.url),command=url.pathname.slice(1);
      if(url.hostname!=='ipc.localhost')return real(input,options);
      let result;
      if(command==='platform_login'){account={uid:'00123456',nickname:'Mrad 界面测试',gameReady:false};result=account;}
      else if(command==='official_account_status')result=account?{uid:account.uid,username:account.nickname,gameReady:account.gameReady}:null;
      else if(command==='logout_account'){account=null;result=null;}
      else return real(input,options);
      return new Response(JSON.stringify(result),{status:200,headers:{'content-type':'application/json','Tauri-Response':'ok'}});
    };return window.fetch!==real;}catch{return false;}
  });
  check('isolated renderer-only session fixture available',wrapped);
  if(!wrapped)throw new Error('Cannot safely isolate UI session fixture');
  await page.fill('#max-identifier','FixtureAccount');await page.fill('#max-password','fixture-password');await page.check('#max-agree');await page.click('#max-login-submit');
  await page.waitForSelector('.max-official-lobby');await delay(900);await page.screenshot({path:path.join(qa,'lobby.png'),scale:'css'});
  check('same MRAD/MAX/DFO lobby branding',await page.locator('.collection-header-icon').getAttribute('alt')==='MAX'&&await page.locator('.collection-item-avatar').getAttribute('aria-label')==='Dungeon Fighter Online');
  check('no game download, server or edition switch UI',await page.locator('.collection-switch-tip,.collection-edition-menu,.collection-download-badge,[data-testid="server-select-btn"]').count()===0);
  check('main action starts local client instead of downloading',(await page.locator('.launch-btn').textContent()).trim()==='开始游戏');
  await page.click('[data-testid="game-setting-btn"]');const items=await page.locator('.game-setting-item').allTextContents();check('game menu has no repair, download or version entries',items.every(s=>!/(下载|修复|更新|版本)/.test(s)),items);
  await page.click('[data-testid="game-setting-btn"]');
  // UI fixture cannot authenticate the Rust side or materialize a host.
  const still=await invoke('start_authenticated',{directory:fixture});check('UI fixture cannot bypass native authentication',!still.ok&&still.error.code==='login_required');
  check('no host or game files materialized',!fs.existsSync(path.join(temp,'data/runtime')));
  check('no renderer errors',errors.length===0,errors);
 }catch(e){check('test execution',false,e.stack);}finally{if(browser)await browser.close().catch(()=>{});if(child.exitCode===null)child.kill();}
 const report={ok:checks.every(c=>c.ok),checks,engine:'Actual Tauri / WebView2',uiReference:'Max Electron official-r8/shared React',fixtureLobbyOnly:true,noMail:true,noPlayerLogin:true,noGame:true,temp,screenshots:qa};fs.writeFileSync(path.join(qa,'report.json'),JSON.stringify(report,null,2));console.log(JSON.stringify(report));if(!report.ok)process.exitCode=1;
})().catch(e=>{console.error(e);process.exitCode=1;});


