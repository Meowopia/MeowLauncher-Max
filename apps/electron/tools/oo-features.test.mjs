import {test} from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import crypto from 'node:crypto';
import vm from 'node:vm';
import {parse} from './babel-parser.mjs';
import {CredentialStore} from '../src/credential-store.mjs';
import {repairLocal} from '../src/local-repair.mjs';
function temporary(t){const dir=fs.mkdtempSync(path.join(os.tmpdir(),'meow-oo-test-'));t.after(()=>fs.rmSync(dir,{recursive:true,force:true}));return dir;}
test('account bridge accepts the original BrowserWindow main frame only',()=>{
  const source=fs.readFileSync(new URL('../src/official-oo-main.js.txt',import.meta.url),'utf8');
  const fn=parse(source,{sourceType:'module'}).program.body.find(n=>n.type==='FunctionDeclaration'&&n.id.name==='meowOOAssertSender');
  const main={webContents:{mainFrame:{}}};
  const context={WindowManager:{getInstance:()=>({getMainWindow:()=>main})}};
  vm.createContext(context);vm.runInContext(source.slice(fn.start,fn.end),context);
  assert.doesNotThrow(()=>context.meowOOAssertSender({sender:main.webContents,senderFrame:main.webContents.mainFrame}));
  assert.throws(()=>context.meowOOAssertSender({sender:main.webContents,senderFrame:{}}),/Untrusted/);
  assert.throws(()=>context.meowOOAssertSender({sender:{},senderFrame:{}}),/Untrusted/);
});
test('credential persistence encrypts secrets, isolates authority and forgets credentials',t=>{
  const dir=temporary(t),key=crypto.randomBytes(32);
  // Test adapter exercises storage semantics, not Windows DPAPI itself.
  const secure={isEncryptionAvailable:()=>true,encryptString:text=>{const iv=crypto.randomBytes(16),c=crypto.createCipheriv('aes-256-cbc',key,iv);return Buffer.concat([iv,c.update(text),c.final()]);},decryptString:bytes=>{const c=crypto.createDecipheriv('aes-256-cbc',key,bytes.subarray(0,16));return Buffer.concat([c.update(bytes.subarray(16)),c.final()]).toString();}};
  const file=path.join(dir,'saved.json'),store=new CredentialStore(file,secure,'https://identity.example.test');
  store.save({identifier:'member@example.test',password:'private-test-password',isAutoLogin:true});
  assert.doesNotMatch(fs.readFileSync(file,'utf8'),/private-test-password|member@example/);
  assert.equal(store.publicView().isAutoLogin,true);assert.equal(store.read().password,'private-test-password');
  assert.equal(new CredentialStore(file,secure,'https://other.example.test').read(),null);
  store.preferences({rememberPassword:true,isAutoLogin:false});assert.equal(store.publicView().isAutoLogin,false);
  store.preferences({rememberPassword:false,isAutoLogin:true});assert.equal(fs.existsSync(file),false);
  assert.throws(()=>new CredentialStore(file,{isEncryptionAvailable:()=>false},'x').save({}),/加密不可用/);
});
test('repair restores changed code, leaves account data intact and refuses damaged backup',async t=>{
  const dir=temporary(t),relative='resources/app/main.mjs',backup=path.join(dir,'meow-repair',relative);
  fs.mkdirSync(path.dirname(backup),{recursive:true});fs.mkdirSync(path.join(dir,'resources/app'),{recursive:true});
  const bytes=Buffer.from('original Meow code'),sha256=crypto.createHash('sha256').update(bytes).digest('hex');
  fs.writeFileSync(backup,bytes);fs.writeFileSync(path.join(dir,relative),'damaged');fs.writeFileSync(path.join(dir,'account.json'),'preserve');
  const manifest={product:'MeowLauncher Max Electron',version:1,files:[{path:relative,sha256}]};
  fs.writeFileSync(path.join(dir,'meow-repair/manifest.json'),JSON.stringify(manifest));
  assert.equal((await repairLocal(dir)).repaired,1);assert.equal((await repairLocal(dir)).repaired,0);
  assert.equal(fs.readFileSync(path.join(dir,'account.json'),'utf8'),'preserve');
  fs.writeFileSync(backup,'tampered');await assert.rejects(repairLocal(dir),/damaged/);
  manifest.files[0].path='../account.json';fs.writeFileSync(path.join(dir,'meow-repair/manifest.json'),JSON.stringify(manifest));await assert.rejects(repairLocal(dir),/Invalid repair entry/);
});
test('original component switches to email password form without WeChat and submits both identifiers',async()=>{
  const source=fs.readFileSync(new URL('../vendor/official-direct-1.0.0.36/app/dist/main/renderer/assets/index-Cpq85O92.js',import.meta.url),'utf8');
  const ast=parse(source,{sourceType:'module'}),declaration=ast.program.body.filter(n=>n.type==='VariableDeclaration').flatMap(n=>n.declarations).find(n=>n.id.name==='Dg');
  const states=[];let index=0;const calls=[],effects=[];
  const c={useState(initial){const i=index++;if(!(i in states))states[i]=initial;return [states[i],value=>{states[i]=typeof value==='function'?value(states[i]):value;}];},useRef(value){const i=index++;return states[i]??=( {current:value});},useEffect(effect){effects.push(effect);},useCallback:f=>f};
  const jsx=(type,props)=>({type,props});
  const context={c,s:{jsx,jsxs:jsx,Fragment:'fragment'},be:new Proxy({},{get:(_,key)=>key}),ua:{account:'account',password:'password'},j:(...values)=>values.filter(Boolean).join(' '),ke:{QQPassword:'oo',WeChat:'email'},ss:{debounce:f=>f},ao:null,Tn:'title',We:'layout',ca:'input',Ln:'checkbox',$s:'button',ho:()=>{},_e:{error:()=>{}},fo:{Login:'login'},window:{meowOO:{login:async input=>{calls.push(input);return {code:1,msg:'test'};},preferences:async()=>({}),forgotPassword:async()=>{}}}};
  vm.createContext(context);vm.runInContext(fs.readFileSync(new URL('../src/official-oo-hook.js.txt',import.meta.url),'utf8')+'\nvar component='+source.slice(declaration.init.start,declaration.init.end),context);
  function render(){index=0;const result=context.component();const nodes=[];function walk(n){if(!n||typeof n!=='object')return;if(n.type)nodes.push(n);const children=n.props?.children;if(Array.isArray(children))children.forEach(walk);else walk(children);}walk(result);return nodes;}
  let nodes=render();await nodes.find(n=>n.props?.title==='邮箱登录').props.onClick();nodes=render();
  assert.ok(nodes.some(n=>n.type==='title'&&n.props.title==='邮箱登录'));
  assert.ok(nodes.some(n=>n.type==='button'&&n.props.children==='忘记密码'));
  assert.ok(nodes.filter(n=>n.type==='checkbox').every(n=>n.props.disabled!==true));
  for(const [title,identifier,placeholder] of [['邮箱登录','member@example.test','请输入邮箱'],['OO账号登录','123456','请输入OO号']]){
    await render().find(n=>n.props?.title===title&&n.type==='span').props.onClick();nodes=render();
    nodes.find(n=>n.type==='input'&&n.props.placeholder===placeholder).props.onInputChange(identifier);
    nodes=render();nodes.find(n=>n.type==='input'&&n.props.inputType==='password').props.onInputChange('test-password');
    nodes=render();await nodes.find(n=>n.type==='button'&&n.props.children==='登录').props.onClick();
    assert.equal(calls.at(-1).identifier,identifier);assert.equal(calls.at(-1).password,'test-password');
  }
  // Regression: a missing or stale preload must show an error, not throw during
  // React's effect phase and take down the entire login screen.
  context.window.meowOO=undefined;
  assert.doesNotThrow(()=>effects[0]());
});
