// Only bounded lifecycle metadata crosses into this store. No paths or payloads.
const identity=p=>p&&typeof p.instanceId==='string'&&/^instance-\d{1,10}-\d{1,20}$/.test(p.instanceId)&&Number.isInteger(p.processId)&&p.processId>0&&p.processId<=0xffffffff&&typeof p.generation==='string'&&/^(\d{1,20}|unobserved-instance-\d{1,10}-\d{1,20})$/.test(p.generation)?{instanceId:p.instanceId,processId:p.processId,generation:p.generation}:null;
const same=(a,b)=>a&&b&&a.instanceId===b.instanceId&&a.processId===b.processId&&a.generation===b.generation;
const uint=n=>Number.isInteger(n)&&n>=0&&n<=0xffffffff;
const hex=n=>`0x${n.toString(16).toUpperCase().padStart(8,'0')}`;
const kinds=new Map([[0xC0000374,'堆损坏'],[0xC0000005,'访问冲突'],[0xC0000409,'故障快速终止'],[0xC0000017,'内存不足']]);
export function createExitDiagnostics(){
 let state=null;const listeners=new Set();
 const publish=()=>{for(const fn of listeners)fn(state?structuredClone(state):null);};
 const message=()=>{
  const n=state.native, saved=n?n.saved:state.host?.saved;
  const suffix=saved?'，诊断已保存':'，诊断保存未确认';
  if(n?.code!==null&&n?.code!==undefined){
   const code=hex(n.code),kind=kinds.get(n.code)||'非零退出码';
   if(n.cancel)return `游戏已结束（已请求取消；原生退出码 ${code}${n.code===0?'':`，${kind}`}）${suffix}`;
   return n.code===0?`游戏已退出（原生退出码 ${code}）${suffix}`:`游戏异常退出（${code}，${kind}）${suffix}`;
  }
  return `${state.host?.cancel?'游戏已结束（已请求取消）':'游戏已退出'}，原生退出状态未知${suffix}`;
 };
 const result=(suppressToast=false)=>({instanceId:state.instanceId,processId:state.processId,generation:state.generation,
  hostExitCode:state.host?.code??null,nativeExitCode:state.native?.code??null,
  nativeExitCodeHex:state.native?.code==null?null:hex(state.native.code),
  nativeStatus:state.native?.code==null?'unknown':state.native.code===0?'zero':'nonzero',
  launcherCancelRequested:Boolean(state.native?state.native.cancel:state.host?.cancel),cleanupFailed:Boolean(state.host?.cleanupFailed),
  diagnosticSaved:Boolean(state.native?state.native.saved:state.host?.saved),
  message:message(),level:state.native?.code&&!state.native.cancel?'err':'info',suppressToast});
 return {
  get:()=>state?structuredClone(state):null,
  subscribe(fn){listeners.add(fn);fn(state?structuredClone(state):null);return()=>listeners.delete(fn);},
  dismiss(){if(state){state.dismissed=true;publish();}},
  start(raw){const id=identity(raw);if(!id)return false;if(same(state,id))return true;
   // The instance timestamp is the native launch generation, compared as a string integer.
   if(state&&BigInt(id.instanceId.split('-').at(-1))<=BigInt(state.instanceId.split('-').at(-1)))return false;
   state={...id,host:null,native:null,dismissed:false};publish();return true;},
  host(raw){const id=identity(raw);if(!same(state,id)||state.host)return null;
   state.host={code:Number.isInteger(raw.hostExitCode)&&raw.hostExitCode>=-2147483648&&raw.hostExitCode<=0xffffffff?raw.hostExitCode:null,cancel:raw.launcherCancelRequested===true,cleanupFailed:raw.cleanupFailed===true,saved:raw.diagnosticSaved===true};
   publish();return result(Boolean(state.native));},
  native(raw){const id=identity(raw);if(!same(state,id)||state.native)return null;
   state.native={code:raw.observationStatus==='observed'&&uint(raw.nativeExitCode)?raw.nativeExitCode:null,cancel:raw.launcherCancelRequested===true,saved:raw.diagnosticSaved===true};
   publish();return result();},
  view(){return state&&(state.native||state.host)?result():null;},
 };
}
export const exitDiagnostics=createExitDiagnostics();
