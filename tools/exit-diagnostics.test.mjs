import test from 'node:test';
import assert from 'node:assert/strict';
import {createExitDiagnostics} from '../apps/launcher/official-ui/exit-diagnostics.mjs';
const id={instanceId:'instance-36852-1792551076066437000',processId:24020,generation:'134370246762120114'};
const host=(extra={})=>({...id,hostExitCode:0,exitCode:0,exitCodeKind:'host',diagnosticSaved:true,...extra});
const native=(code=0xC0000374,extra={})=>({...id,nativeExitCode:code,observationStatus:'observed',diagnosticSaved:true,...extra});
test('native heap failure remains abnormal after host zero and cleanup',()=>{
 const s=createExitDiagnostics();s.start(id);
 const first=s.native(native());assert.equal(first.level,'err');assert.match(first.message,/游戏异常退出（0xC0000374，堆损坏），诊断已保存/);
 const later=s.host(host());assert.equal(later.suppressToast,true);assert.equal(later.nativeExitCode,3221226356);assert.equal(later.hostExitCode,0);assert.equal(later.level,'err');
});
test('late native receipt upgrades unknown host zero without using legacy exitCode',()=>{
 const s=createExitDiagnostics();s.start(id);const h=s.host(host());assert.equal(h.nativeStatus,'unknown');assert.match(h.message,/原生退出状态未知/);assert.equal(h.nativeExitCode,null);
 assert.equal(s.native(native()).level,'err');assert.equal(s.view().hostExitCode,0);
});
test('native zero is neutral and does not claim gameplay success',()=>{
 const s=createExitDiagnostics();s.start(id);s.host(host());const n=s.native(native(0));assert.equal(n.level,'info');assert.equal(n.nativeStatus,'zero');assert.doesNotMatch(n.message,/异常|崩溃|成功/);
});
test('missing or failed observer does not borrow host exit status',()=>{
 const s=createExitDiagnostics();s.start(id);s.host(host({hostExitCode:13,cleanupFailed:true}));
 const n=s.native(native(0,{observationStatus:'unknown',diagnosticSaved:false}));assert.equal(n.nativeExitCode,null);assert.equal(n.hostExitCode,13);assert.equal(n.cleanupFailed,true);assert.match(n.message,/状态未知/);assert.doesNotMatch(n.message,/0x00000000|已保存/);
});
test('late old instance and reused PID generation cannot alter a newer game',()=>{
 const s=createExitDiagnostics();s.start(id);const next={...id,instanceId:'instance-36852-1792552000000000000',generation:'134370256000000000'};s.start(next);
 assert.equal(s.native(native()),null);assert.equal(s.host(host()),null);assert.equal(s.start(id),false);assert.equal(s.get().native,null);
 assert.equal(s.native({...native(),instanceId:next.instanceId}),null);assert.equal(s.native({...native(),...next,processId:24021}),null);
 assert.equal(s.native({...native(0),...next}).nativeExitCode,0);
});
test('requested cancellation is shown separately from a native fault',()=>{
 const s=createExitDiagnostics();s.start(id);s.host(host({launcherCancelRequested:true}));const n=s.native(native(1,{launcherCancelRequested:true}));
 assert.equal(n.level,'info');assert.match(n.message,/已请求取消/);assert.equal(n.nativeExitCode,1);assert.doesNotMatch(n.message,/游戏异常退出/);
});
test('late host cancellation cannot erase an already observed native fault',()=>{
 const s=createExitDiagnostics();s.start(id);s.native(native());const h=s.host(host({launcherCancelRequested:true}));assert.equal(h.level,'err');assert.equal(h.suppressToast,true);assert.match(h.message,/堆损坏/);
});
test('projection drops private payloads and rejects invalid numeric codes',()=>{
 const s=createExitDiagnostics();s.start({...id,password:'do not copy'});const n=s.native(native(2**40,{payload:'do not copy',path:'private'}));
 assert.equal(n.nativeExitCode,null);assert.doesNotMatch(JSON.stringify(s.get()),/do not copy|private|password/);assert.equal(s.start({...id,processId:0}),false);
});
test('duplicate and dismissed receipts do not reopen the notice',()=>{
 const s=createExitDiagnostics();s.start(id);s.native(native());s.dismiss();assert.equal(s.native(native()),null);s.host(host());assert.equal(s.get().dismissed,true);
});
