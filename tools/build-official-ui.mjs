import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath,pathToFileURL} from 'node:url';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const shared=path.resolve(root,'shared/official-ui');
const overrides=path.join(root,'apps/launcher/official-ui');
const privateModules={'virtual:max-exit-diagnostics.mjs':'exit-diagnostics.mjs','virtual:max-exit-notice.jsx':'ExitDiagnosticNotice.jsx'};
const norm=p=>p.replaceAll('\\','/');
const sharedSrc=norm(path.join(shared,'src'));
const replace=(code,from,to)=>{if(!code.includes(from))throw new Error(`Shared UI changed; inspect anchor: ${from.slice(0,60)}`);return code.replace(from,to);};
const {build}=await import(pathToFileURL(path.join(shared,'node_modules/vite/dist/node/index.js')).href);
await build({root:shared,configFile:path.join(shared,'vite.config.mjs'),plugins:[{name:'max-tauri-adapters',enforce:'pre',resolveId(id){if(id==='virtual:max-exit-notice.jsx')return sharedSrc+'/MaxExitDiagnosticNotice.jsx';if(privateModules[id])return '\0'+id;if(id==='virtual:max-polish.css')return '\0max-polish.css';if(id==='virtual:max-canvas')return '\0max-canvas';},transform(code,id){const target=norm(id.split('?')[0]);if(target===`${sharedSrc}/main.jsx`||target===`${sharedSrc}/settings/main.jsx`)return `${code}\nimport 'virtual:max-polish.css';\nimport 'virtual:max-canvas';`;},configResolved(config){config.build.rollupOptions.input={main:path.join(shared,'index.html'),settings:path.join(shared,'settings.html')};},load(id){
 if(id.startsWith('\0')&&privateModules[id.slice(1)])return fs.readFileSync(path.join(overrides,privateModules[id.slice(1)]),'utf8');
 if(id==='\0max-polish.css')return fs.readFileSync(path.join(overrides,'polish.css'),'utf8');
 if(id==='\0max-canvas')return fs.readFileSync(path.join(overrides,'canvas.mjs'),'utf8');
 const target=norm(id.split('?')[0]);
 if(target===`${sharedSrc}/MaxExitDiagnosticNotice.jsx`)return fs.readFileSync(path.join(overrides,'ExitDiagnosticNotice.jsx'),'utf8');
 if(target===`${sharedSrc}/App.jsx`){
   let code=fs.readFileSync(id,'utf8').replaceAll('\r\n','\n');
   code=replace(code,"      if (event.type === 'game:exit') {","      if (event.type === 'game:diagnostic') {\n        pushToast(event.payload.message || '原生退出状态未知', event.payload.level === 'err' ? 'err' : 'info');\n        return;\n      }\n      if (event.type === 'game:exit') {");
   code=replace(code,"        pushToast(event.payload.error ? `游戏启动失败：${event.payload.error}` : '游戏已退出', event.payload.error ? 'err' : 'info');","        if (!event.payload.suppressToast) pushToast(event.payload.message || '游戏已退出，原生退出状态未知', event.payload.level === 'err' ? 'err' : 'info');");
   code=replace(code,'    <div className={`shell edition-${clientEdition}${isMax ? \' max-official-lobby\' : \'\'}`} style={STYLE}>','    <div className={`shell edition-${clientEdition}${isMax ? \' max-official-lobby\' : \'\'}`} style={STYLE}>\n      <MaxExitDiagnosticNotice />');
   return `import MaxExitDiagnosticNotice from 'virtual:max-exit-notice.jsx';\n${code}`;
 }
 if(target===`${sharedSrc}/api.js`)return fs.readFileSync(path.join(overrides,'bridge.mjs'),'utf8');
 if(target===`${sharedSrc}/components/MaxLoginPage.jsx`)return fs.readFileSync(path.join(overrides,'MaxLoginPage.jsx'),'utf8');
 if(target===`${sharedSrc}/components/CollectionRail.jsx`)return fs.readFileSync(path.join(overrides,'CollectionRail.jsx'),'utf8');
 if(target===`${sharedSrc}/settings/SettingsWindow.jsx`)return fs.readFileSync(path.join(overrides,'SettingsWindow.jsx'),'utf8');
 if(target===`${sharedSrc}/components/LaunchBlock.jsx`){
   let code=fs.readFileSync(id,'utf8').replaceAll('\r\n','\n');
   code=replace(code,": '安装游戏';",": '定位游戏';");
   code=replace(code,'const buttonAction = version ? onLaunch : onInstall;','const buttonAction = version ? onLaunch : onOpenSettings;');
   code=replace(code,"root ? '点击按钮开始安装' : '尚未选择游戏目录'","root ? '请选择本地客户端目录' : '尚未选择游戏目录'");
   code=replace(code,'{settingItems.map((item) => (',"{settingItems.filter(item => ['open-folder','locate'].includes(item.key)).map((item) => (");
   const start=code.indexOf('<div className="server-pick-wrap">'),end=code.indexOf('<div className="game-button-wrapper"',start);
   if(start<0||end<0)throw new Error('Server selector anchor changed');code=code.slice(0,start)+code.slice(end);
   code=replace(code,'<button type="button" className="link" onClick={onOpenVersions}>\n          切换版本\n        </button>','');
   return code;
 }
}}],build:{outDir:path.join(root,'apps/launcher/official-dist'),emptyOutDir:true,rollupOptions:{input:{main:path.join(shared,'index.html'),settings:path.join(shared,'settings.html')}}}});
// Shared CSS is extracted after shared chunks. Keep the private finish last.
for(const name of ['index.html','settings.html']){
 const file=path.join(root,'apps/launcher/official-dist',name);let html=fs.readFileSync(file,'utf8');
 const link=[...html.matchAll(/<link rel="stylesheet"[^>]*href="([^"]+)"[^>]*>/g)].find(m=>fs.readFileSync(path.resolve(path.dirname(file),m[1]),'utf8').includes('--max-accent'))?.[0];
 if(!link)throw Error('Max finish stylesheet missing');
 html=html.replace(link,'').replace('</head>',`  ${link.replace('<link ','<link data-max-polish ')}\n  </head>`);fs.writeFileSync(file,html);
}
console.log('Tauri renderer: same React components and assets as Electron; native API bridge, no download or version switch.');



