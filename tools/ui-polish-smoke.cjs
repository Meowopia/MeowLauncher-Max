// Frontend-only fixtures. Never load player data, call a server, or launch a game.
const {chromium}=require('playwright');
const fs=require('node:fs'),path=require('node:path'),http=require('node:http'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'../apps/launcher/official-dist'),qa=path.resolve(process.argv[2]);
fs.mkdirSync(qa,{recursive:true});
const mime={'.html':'text/html','.js':'text/javascript','.css':'text/css','.png':'image/png','.jpg':'image/jpeg','.woff2':'font/woff2','.mp4':'video/mp4'};
(async()=>{
 const server=http.createServer((req,res)=>{const file=path.resolve(root,'.'+decodeURIComponent(new URL(req.url,'http://localhost').pathname==='/'?'/index.html':new URL(req.url,'http://localhost').pathname));if(!file.startsWith(root+path.sep)){res.writeHead(403).end();return;}if(!fs.existsSync(file)){res.writeHead(404).end();return;}res.setHeader('content-type',mime[path.extname(file)]||'application/octet-stream');fs.createReadStream(file).pipe(res);});
 await new Promise(r=>server.listen(0,'127.0.0.1',r));const base=`http://127.0.0.1:${server.address().port}`;
 const browser=await chromium.launch({channel:'msedge',headless:true});const context=await browser.newContext({viewport:{width:1280,height:720},deviceScaleFactor:Number(process.env.MAX_UI_SCALE||1),reducedMotion:'reduce'});const checks=[];
 await context.route('**/*',r=>new URL(r.request().url()).origin===base?r.continue():r.abort());
 await context.addInitScript(()=>{
  let account=null;const config={game:{root:'E:\\115US_客户端\\一个很长的目录名称用于检查换行\\DFO'},launcher:{closeToTray:false,restoreAfterGame:true},updater:{autoCheck:false}};
  const events=new Map();window.__maxQaEmit=(name,payload)=>{for(const fn of events.get(name)||[])fn({payload});};
  window.__TAURI__={event:{listen:async(name,fn)=>{if(!events.has(name))events.set(name,new Set());events.get(name).add(fn);return()=>events.get(name).delete(fn);}},window:{getCurrentWindow:()=>({startDragging:async()=>{}})},core:{invoke:async(command,args={})=>{
   switch(command){case 'start_authenticated':throw {code:'preview_connection_error',message:'这是隔离界面测试错误，用于检查长错误说明的排版和按钮；没有连接账号或启动游戏。'};case 'bootstrap':return {dataDirectory:'isolated-ui-fixture'};case 'official_config':return config;case 'official_save_config':Object.assign(config.launcher,args.patch?.launcher||{});return config;case 'max_saved_credential':return null;case 'official_account_status':return account;case 'official_game_status':return {running:false};case 'inspect_client':return {ready:true,items:[]};case 'platform_login':account={uid:'00000001',nickname:'界面预览',username:'界面预览',gameReady:true};return account;case 'max_update_status':return {phase:'current',current:'26.3-snapshot-3',version:'26.3-snapshot-3',available:false};case 'logout_account':account=null;return null;default:return null;}
  }}};localStorage.setItem('meow.background.motion','0');
 });
 const page=await context.newPage();const errors=[];page.on('pageerror',e=>errors.push(e.message));
 const check=(name,ok)=>{checks.push({name,ok});assert.ok(ok,name);};
 try{
  await page.goto(base);await page.locator('#max-login-submit').waitFor();await page.evaluate(()=>document.fonts.ready);
  check('private finish stylesheet loads last',await page.evaluate(()=>[...document.querySelectorAll('link[rel=stylesheet]')].at(-1).hasAttribute('data-max-polish')));
  check('login action has readable white text',await page.locator('#max-login-submit').evaluate(e=>getComputedStyle(e).color==='rgb(255, 255, 255)'));
  await page.locator('#max-register').click();await page.locator('#max-register-id').waitFor();await page.locator('.max-account-flow .ol-submit').scrollIntoViewIfNeeded();check('registration submit remains reachable',await page.locator('.max-account-flow .ol-submit').isVisible());await page.screenshot({path:path.join(qa,'register.png')});await page.locator('#max-flow-back').click();await page.locator('#max-forgot').click();await page.locator('#max-flow-email').waitFor();check('password recovery retains visible controls',await page.locator('.max-account-flow .ol-submit').isVisible());await page.screenshot({path:path.join(qa,'reset.png')});await page.locator('#max-flow-back').click();await page.locator('#max-identifier').fill('PreviewOnly');await page.locator('#max-password').fill('fixture-only');await page.locator('#max-agree').check();
  await page.screenshot({path:path.join(qa,'login.png')});
  for(const [width,height] of [[1280,720],[1024,576],[853,480],[2048,1152],[512,288]]){
   await page.setViewportSize({width,height});await page.waitForFunction(()=>Math.abs(document.getElementById('root').getBoundingClientRect().width-Math.min(innerWidth,innerHeight*1280/720))<1);
   check(`1080p login fits at CSS ${width}x${height}`,await page.locator('.ol-sidebar').evaluate(e=>{const r=e.getBoundingClientRect();return r.left>=0&&r.top>=0&&r.right<=innerWidth&&r.bottom<=innerHeight}));
   await page.locator('#max-agree').scrollIntoViewIfNeeded();
   check(`1080p agreement reachable at CSS ${width}x${height}`,await page.locator('#max-agree').evaluate(e=>{const r=e.getBoundingClientRect();return r.top>=0&&r.bottom<=innerHeight}));
   await page.screenshot({path:path.join(qa,`login-${width}.png`)});
   await page.locator('#max-register').click();await page.locator('#max-register-id').waitFor();await page.locator('#max-flow-back').click();
   await page.locator('#max-forgot').click();await page.locator('#max-flow-email').waitFor();await page.locator('#max-flow-back').click();
   check(`account flows remain clickable below native drag bar at ${width}`,await page.locator('#max-login-submit').isVisible());
  }
  await page.setViewportSize({width:1280,height:720});
  check('720p login panel stays inside viewport',await page.locator('.ol-sidebar').evaluate(e=>{const r=e.getBoundingClientRect();return r.top>=0&&r.bottom<=innerHeight}));
  await page.screenshot({path:path.join(qa,'login-720p.png')});
  await page.setViewportSize({width:1024,height:576});await page.locator('#max-agree').scrollIntoViewIfNeeded();check('short viewport keeps agreement reachable by scrolling',await page.locator('#max-agree').evaluate(e=>e.getBoundingClientRect().bottom<=innerHeight));await page.screenshot({path:path.join(qa,'login-576p.png')});await page.setViewportSize({width:1280,height:720});await page.locator('#max-password').fill('fixture-only');await page.locator('#max-login-submit').click();await page.locator('.max-official-lobby').waitFor();
  check('official lobby retains MRAD MAX and local start',await page.locator('.collection-header-icon').getAttribute('alt')==='MAX'&&(await page.locator('.launch-btn').textContent()).includes('开始游戏'));
  await page.screenshot({path:path.join(qa,'lobby.png')});await page.locator('.game-agreement-checkbox').click({noWaitAfter:true});await page.locator('.game-agreement-checkbox').waitFor({state:'hidden'});await page.locator('.launch-btn').click({noWaitAfter:true});await page.locator('[data-testid=game-error-modal]').waitFor();check('error popup uses bounded compact frame',await page.locator('[data-testid=game-error-modal]').evaluate(e=>{const r=e.getBoundingClientRect();return r.width<=640&&r.height<438}));check('error popup primary action has white text',await page.locator('[data-testid=game-error-ok]').evaluate(e=>getComputedStyle(e).color==='rgb(255, 255, 255)'));await page.screenshot({path:path.join(qa,'error.png')});
  await page.locator('[data-testid=game-error-ok]').click();
  for(const [width,height] of [[1280,720],[1024,576],[853,480],[2048,1152],[512,288]]){
   await page.setViewportSize({width,height});await page.waitForFunction(()=>Math.abs(document.getElementById('root').getBoundingClientRect().width-Math.min(innerWidth,innerHeight*1280/720))<1);
   check(`1080p lobby news and launch do not overlap at ${width}`,await page.evaluate(()=>{const n=document.querySelector('.news-operations').getBoundingClientRect(),b=document.querySelector('.launch-btn').getBoundingClientRect();return n.right+8<=b.left&&b.right<=innerWidth&&b.bottom<=innerHeight&&n.top>=80}));
   check(`toolbox does not cover game settings at ${width}`,await page.evaluate(()=>{const a=document.querySelector('.game-setting-btn').getBoundingClientRect(),b=document.querySelector('.toolbox-button').getBoundingClientRect();return a.right<=b.left||b.right<=a.left||a.bottom<=b.top||b.bottom<=a.top}));
   await page.screenshot({path:path.join(qa,`lobby-${width}.png`)});
  }
  await page.setViewportSize({width:1280,height:720});
  await page.evaluate(()=>{const id={instanceId:'instance-1-100',processId:7,generation:'100'};window.__maxQaEmit('game-session-started',id);window.__maxQaEmit('game-native-exited',{...id,nativeExitCode:3221226356,observationStatus:'observed',diagnosticSaved:true});window.__maxQaEmit('game-exited',{...id,hostExitCode:0,exitCode:0,diagnosticSaved:true});});
  const diagnostic=page.getByRole('status',{name:'游戏退出诊断'});await diagnostic.waitFor();
  check('native heap failure is shown independently of host zero',await diagnostic.textContent().then(t=>t.includes('0xC0000374')&&t.includes('堆损坏')&&t.includes('连接组件')&&t.includes('诊断已保存')));
  await page.screenshot({path:path.join(qa,'native-heap-exit-host-zero.png')});
  await page.evaluate(()=>{window.__maxQaEmit('game-session-started',{instanceId:'instance-1-200',processId:7,generation:'200'});window.__maxQaEmit('game-native-exited',{instanceId:'instance-1-100',processId:7,generation:'100',nativeExitCode:3221226356,observationStatus:'observed'});});
  check('late old native exit does not appear in new session',await diagnostic.count()===0);
  await page.evaluate(()=>window.__maxQaEmit('game-exited',{instanceId:'instance-1-200',processId:7,generation:'200',hostExitCode:0,diagnosticSaved:true}));await diagnostic.waitFor();
  check('missing native receipt remains visibly unknown',await diagnostic.textContent().then(t=>t.includes('原生退出状态未知')&&!t.includes('0x00000000')));
  await page.evaluate(()=>window.__maxQaEmit('game-native-exited',{instanceId:'instance-1-200',processId:7,generation:'200',nativeExitCode:0,observationStatus:'observed',diagnosticSaved:true,password:'QA-SECRET-MUST-NOT-RENDER'}));
  check('late native zero does not report a crash',await diagnostic.textContent().then(t=>t.includes('0x00000000')&&!t.includes('堆损坏')&&!t.includes('异常退出')));
  check('private metadata is not rendered',!(await page.locator('body').textContent()).includes('QA-SECRET-MUST-NOT-RENDER'));
  await page.setViewportSize({width:853,height:480});await page.goto(base+'/settings.html');await page.getByText('基础设置',{exact:true}).last().waitFor();
  check('settings removes inset margin',await page.locator('.set-root').evaluate(e=>getComputedStyle(e).padding==='0px'));
  check('settings uses opaque surface',await page.locator('.set-shell').evaluate(e=>getComputedStyle(e).backgroundColor==='rgb(23, 26, 33)'));
  check('long client path does not overflow the visible settings canvas',await page.evaluate(()=>{const r=document.querySelector('.set-shell').getBoundingClientRect(),c=document.querySelector('.set-content');return r.right<=innerWidth+1&&r.bottom<=innerHeight+1&&c.scrollWidth<=c.clientWidth}));
  await page.screenshot({path:path.join(qa,'settings.png')});await page.getByRole('button',{name:'关于',exact:true}).click();await page.screenshot({path:path.join(qa,'about.png')});
  check('no renderer exceptions',errors.length===0);
 }catch(e){await page.screenshot({path:path.join(qa,'failure.png')}).catch(()=>{});throw e;}finally{fs.writeFileSync(path.join(qa,'report.json'),JSON.stringify({ok:checks.length===43&&checks.every(c=>c.ok),checks,errors,frontendOnly:true,fixtureOnly:true,noPlayerLogin:true,noGame:true,productionExeChanged:false},null,2));await browser.close();server.close();}
 console.log(JSON.stringify({ok:true,checks:checks.length,qa}));
})().catch(e=>{console.error(e);process.exitCode=1;});





