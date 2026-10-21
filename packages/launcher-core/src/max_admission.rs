//! Max-only native orchestration. V2 has no production carrier yet. V1 is intact.
use crate::{account_provider::{AccountProvider,GameAdmissionProvider,NativeFuture,NativeLaunchAdapter},launch_contract::{self,Attempt,Edition,Observation,Phase,Scope,Snapshot},platform_identity::{Client,IdentifierType,Session},error,Result};
use std::{sync::{Arc,Mutex},time::Duration};
use tokio::sync::Mutex as AsyncMutex;
use zeroize::Zeroizing;

pub struct PlatformAccountProvider{client:Client}
impl PlatformAccountProvider{
 pub fn new(client:Client)->Self{Self{client}}
 pub async fn authenticate_as(&self,kind:IdentifierType,id:&str,password:Zeroizing<String>)->Result<Session>{self.client.login(kind,id,password).await}
}
impl AccountProvider for PlatformAccountProvider{
 type Session=Session;
 fn authenticate<'a>(&'a self,id:String,password:Zeroizing<String>)->NativeFuture<'a,Session>{Box::pin(async move{self.client.login(IdentifierType::Auto,&id,password).await})}
 fn register<'a>(&'a self,_:String,_:Zeroizing<String>)->NativeFuture<'a,()>{Box::pin(async{Err(error("registration_email_required","请通过启动器邮箱验证流程注册。"))})}
}
pub fn platform_scope(session:&Session,trusted_target:&str)->Result<Scope>{
 if session.valid_for().as_secs()<=5||!session.game_ready{return Err(error("game_provisioning","账号尚未取得游戏准入资格。"));}
 let scope=Scope{edition:Edition::Max,authority:"https://mrad.meowopia.com".into(),account:session.uid.clone(),target:trusted_target.into()};scope.validate()?;Ok(scope)
}

// Host-owned v2 authority DTOs, not a client/native packet or proof verifier.
#[derive(Clone,PartialEq,Eq,serde::Deserialize)]
#[serde(deny_unknown_fields)]
pub struct HostOperation{pub protocol:String,pub issuer:String,pub request_id:String,pub tuple_digest:String,pub connection_id:String,pub challenge_nonce:String,pub intent_id:String}
#[derive(serde::Deserialize)]
#[serde(deny_unknown_fields)]
pub struct AuthorityResult{pub state:String,pub operation:HostOperation,pub session_id:Option<String>,pub lease_generation:Option<String>,pub binding:Option<serde_json::Value>}
// Deliberately no Deserialize: only a trusted native adapter can construct this.
pub struct HostCheckpoint{pub operation:HostOperation,pub session_id:String,pub generation:String,pub proof_verified:bool,pub active:bool,pub current:bool,pub native_ready:bool}
pub fn map_host_result(expected:&HostOperation,generation:&str,result:&AuthorityResult,checkpoint:Option<&HostCheckpoint>)->Result<Observation>{
 if expected.protocol!=launch_contract::HOST_PROTOCOL||result.operation!=*expected{return Err(error("admission_scope","宿主操作不匹配。"));}
 if result.state=="aborted"{return Ok(Observation::Cancelled);}
 if !matches!(result.state.as_str(),"committed"|"retired"){return Ok(Observation::Pending);}
 if generation.is_empty()||generation.starts_with('0')||!generation.bytes().all(|b|b.is_ascii_digit())||result.lease_generation.as_deref()!=Some(generation)||result.session_id.as_ref().is_none_or(|s|s.is_empty()) {return Err(error("admission_scope","宿主会话代次不匹配。"));}
 if result.state=="retired"{return Ok(Observation::Cancelled);}
 let active=checkpoint.is_some_and(|c|c.operation==*expected&&Some(c.session_id.as_str())==result.session_id.as_deref()&&c.generation==generation&&c.proof_verified&&c.active&&c.current&&c.native_ready);
 Ok(if active{Observation::Bound{host_proof_verified:true,session_active:true,generation_verified:true}}else{Observation::Pending})
}

struct State{attempt:Attempt,issued:bool,binding:bool}
pub struct AdmissionFlow<S:Send+Sync>{
 scope:Scope,request:String,session:Arc<S>,provider:Arc<dyn GameAdmissionProvider<S>>,adapter:Arc<dyn NativeLaunchAdapter>,native_ready:bool,state:Mutex<State>,operation:AsyncMutex<()>,call_budget:Duration,bind_budget:Duration,
}

#[cfg(test)]
mod tests{
 use super::*;
 use crate::launch_contract::AdmissionTicket;
 use std::sync::atomic::{AtomicBool,AtomicUsize,Ordering};
 struct Fake{issue:AtomicUsize,bind:AtomicUsize,query:AtomicUsize,cancel:AtomicUsize,lost_issue:AtomicBool,lost_bind:AtomicBool,hold_bind:AtomicBool,cancel_pending:AtomicBool,release:tokio::sync::Notify,ids:Mutex<Vec<String>>}
 impl Fake{fn new()->Arc<Self>{Arc::new(Self{issue:AtomicUsize::new(0),bind:AtomicUsize::new(0),query:AtomicUsize::new(0),cancel:AtomicUsize::new(0),lost_issue:AtomicBool::new(false),lost_bind:AtomicBool::new(false),hold_bind:AtomicBool::new(false),cancel_pending:AtomicBool::new(false),release:tokio::sync::Notify::new(),ids:Mutex::new(vec![])})}}
 fn scope()->Scope{Scope{edition:Edition::Max,authority:"issuer".into(),account:"trusted-account".into(),target:"115us".into()}}
 fn snapshot(id:&str,phase:Phase)->Snapshot{Snapshot{contract:launch_contract::CONTRACT,request_id:id.into(),phase,revision:1,pending_confirmation:false,code:None}}
 impl GameAdmissionProvider<()> for Fake{
  fn issue<'a>(&'a self,_:&'a (),s:&'a Scope,id:&'a str)->NativeFuture<'a,AdmissionTicket>{Box::pin(async move{self.issue.fetch_add(1,Ordering::SeqCst);self.ids.lock().unwrap().push(id.into());if self.lost_issue.load(Ordering::SeqCst){return Err(error("fixture_lost","fixture"));}let now=crate::unix_now();AdmissionTicket::received(Zeroizing::new("Ab9".repeat(10)+"X7"),s.clone(),id.into(),now,now+300,now)})}
  fn query<'a>(&'a self,_:&'a (),_:&'a Scope,id:&'a str)->NativeFuture<'a,Snapshot>{Box::pin(async move{self.query.fetch_add(1,Ordering::SeqCst);self.ids.lock().unwrap().push(id.into());Ok(snapshot(id,Phase::Ready))})}
  fn cancel<'a>(&'a self,_:&'a (),_:&'a Scope,id:&'a str)->NativeFuture<'a,Snapshot>{Box::pin(async move{self.cancel.fetch_add(1,Ordering::SeqCst);Ok(snapshot(id,Phase::Cancelled))})}
 }
 impl NativeLaunchAdapter for Fake{
  fn bind<'a>(&'a self,s:&'a Scope,id:&'a str,ticket:&'a AdmissionTicket)->NativeFuture<'a,Snapshot>{Box::pin(async move{assert_eq!(ticket.borrow_for_binding(s,id,crate::unix_now())?.len(),32);self.bind.fetch_add(1,Ordering::SeqCst);self.ids.lock().unwrap().push(id.into());if self.hold_bind.load(Ordering::SeqCst){self.release.notified().await;}if self.lost_bind.load(Ordering::SeqCst){return Err(error("fixture_lost","fixture"));}Ok(snapshot(id,Phase::Ready))})}
  fn query<'a>(&'a self,_:&'a Scope,id:&'a str)->NativeFuture<'a,Snapshot>{Box::pin(async move{self.query.fetch_add(1,Ordering::SeqCst);self.ids.lock().unwrap().push(id.into());Ok(snapshot(id,Phase::Ready))})}
  fn cancel<'a>(&'a self,_:&'a Scope,id:&'a str)->NativeFuture<'a,Snapshot>{Box::pin(async move{self.cancel.fetch_add(1,Ordering::SeqCst);Ok(snapshot(id,if self.cancel_pending.load(Ordering::SeqCst){Phase::Ready}else{Phase::Cancelled}))})}
 }
 fn flow(fake:&Arc<Fake>,ready:bool)->Arc<AdmissionFlow<()>>{Arc::new(AdmissionFlow::new(scope(),"issuer-request-1".into(),Arc::new(()),fake.clone(),fake.clone(),ready).unwrap())}
 #[tokio::test]async fn real_adapter_absent_never_issues(){let fake=Fake::new();let f=flow(&fake,false);for result in [f.start().await,f.resume().await,f.cancel().await]{assert_eq!(result.err().unwrap().code,"native_adapter_pending");}assert_eq!(fake.issue.load(Ordering::SeqCst),0);assert_eq!(fake.query.load(Ordering::SeqCst),0);assert_eq!(fake.cancel.load(Ordering::SeqCst),0);}
 #[tokio::test]async fn normal_and_duplicate_start_bind_once(){let fake=Fake::new();let f=flow(&fake,true);assert_eq!(f.start().await.unwrap().phase,Phase::Ready);assert_eq!(f.start().await.unwrap().phase,Phase::Ready);assert_eq!(fake.issue.load(Ordering::SeqCst),1);assert_eq!(fake.bind.load(Ordering::SeqCst),1);assert!(!serde_json::to_string(&f.snapshot()).unwrap().contains("Ab9Ab9"));}
 #[tokio::test]async fn lost_issue_queries_same_request_but_database_ready_cannot_authorize_host(){let fake=Fake::new();fake.lost_issue.store(true,Ordering::SeqCst);let f=flow(&fake,true);assert!(f.start().await.unwrap().pending_confirmation);assert!(f.resume().await.unwrap().pending_confirmation);assert_eq!(fake.issue.load(Ordering::SeqCst),1);assert_eq!(fake.bind.load(Ordering::SeqCst),0);assert!(fake.ids.lock().unwrap().iter().all(|id|id=="issuer-request-1"));}
 #[tokio::test]async fn lost_bound_reply_queries_no_second_bind(){let fake=Fake::new();fake.lost_bind.store(true,Ordering::SeqCst);let f=flow(&fake,true);assert_eq!(f.start().await.unwrap().phase,Phase::Ready);assert_eq!(fake.bind.load(Ordering::SeqCst),1);assert_eq!(fake.query.load(Ordering::SeqCst),1);}
 #[tokio::test]async fn cancellation_blocks_late_bound_until_exact_retirement(){let fake=Fake::new();fake.hold_bind.store(true,Ordering::SeqCst);fake.cancel_pending.store(true,Ordering::SeqCst);let f=flow(&fake,true);let run={let f=f.clone();tokio::spawn(async move{f.start().await})};while fake.bind.load(Ordering::SeqCst)==0{tokio::task::yield_now().await;}let stop={let f=f.clone();tokio::spawn(async move{f.cancel().await})};while f.snapshot().phase!=Phase::Cancelling{tokio::task::yield_now().await;}fake.release.notify_one();assert_eq!(run.await.unwrap().unwrap().phase,Phase::Cancelling);assert_eq!(stop.await.unwrap().unwrap().phase,Phase::Cancelling);fake.cancel_pending.store(false,Ordering::SeqCst);assert_eq!(f.resume().await.unwrap().phase,Phase::Cancelled);assert_eq!(fake.bind.load(Ordering::SeqCst),1);}
 #[tokio::test]async fn post_ready_cancel_is_not_game_stop(){let fake=Fake::new();let f=flow(&fake,true);f.start().await.unwrap();assert_eq!(f.cancel().await.unwrap().phase,Phase::Ready);assert_eq!(fake.cancel.load(Ordering::SeqCst),0);}
 #[test]fn beta_scope_not_accepted_by_platform_flow(){let fake=Fake::new();let mut s=scope();s.edition=Edition::Beta;assert!(AdmissionFlow::new(s,"issuer-request".into(),Arc::new(()),fake.clone(),fake,true).is_err());}
 #[tokio::test]async fn bounded_bind_timeout_queries_host_without_second_bind(){
  let fake=Fake::new();fake.hold_bind.store(true,Ordering::SeqCst);let mut f=AdmissionFlow::new(scope(),"issuer-request-1".into(),Arc::new(()),fake.clone(),fake.clone(),true).unwrap();f.bind_budget=Duration::from_millis(10);f.call_budget=Duration::from_millis(10);
  assert_eq!(f.start().await.unwrap().phase,Phase::Ready);assert_eq!(fake.bind.load(Ordering::SeqCst),1);assert_eq!(fake.query.load(Ordering::SeqCst),1);
 }
 #[test]fn different_request_cannot_inject_host_ready(){let fake=Fake::new();let f=flow(&fake,true);assert!(f.validate(&snapshot("other-request",Phase::Ready)).is_err());}
 #[test]fn authority_commit_is_not_active_native_session(){
  let operation=HostOperation{protocol:"meow-admission-v2".into(),issuer:"issuer".into(),request_id:"issuer-request".into(),tuple_digest:"a".repeat(64),connection_id:"socket".into(),challenge_nonce:"b".repeat(64),intent_id:"intent".into()};
  let mut result=AuthorityResult{state:"committed".into(),operation:operation.clone(),session_id:Some("session".into()),lease_generation:Some("7".into()),binding:None};
  assert!(matches!(map_host_result(&operation,"7",&result,None).unwrap(),Observation::Pending));
  let mut checkpoint=HostCheckpoint{operation:operation.clone(),session_id:"session".into(),generation:"7".into(),proof_verified:true,active:true,current:true,native_ready:true};assert!(matches!(map_host_result(&operation,"7",&result,Some(&checkpoint)).unwrap(),Observation::Bound{..}));checkpoint.current=false;assert!(matches!(map_host_result(&operation,"7",&result,Some(&checkpoint)).unwrap(),Observation::Pending));result.state="retired".into();assert!(matches!(map_host_result(&operation,"7",&result,Some(&checkpoint)).unwrap(),Observation::Cancelled));assert!(map_host_result(&operation,"8",&result,None).is_err());
 }
}
impl<S:Send+Sync> AdmissionFlow<S>{
 /// request is issuer-authenticated, NOT a renderer ID. Scope/session and the
 /// native readiness proof are constructed by trusted native provider code.
 pub fn new(scope:Scope,request:String,session:Arc<S>,provider:Arc<dyn GameAdmissionProvider<S>>,adapter:Arc<dyn NativeLaunchAdapter>,native_ready:bool)->Result<Self>{
  if scope.edition!=Edition::Max{return Err(error("admission_scope","不能混用通用与平台准入。"));}
  Ok(Self{state:Mutex::new(State{attempt:Attempt::new(request.clone(),scope.clone())?,issued:false,binding:false}),scope,request,session,provider,adapter,native_ready,operation:AsyncMutex::new(()),call_budget:Duration::from_secs(launch_contract::AUTHORITY_CALL_SECONDS),bind_budget:Duration::from_secs(launch_contract::WHOLE_OPERATION_SECONDS)})
 }
 pub fn snapshot(&self)->Snapshot{self.state.lock().expect("admission state").attempt.snapshot()}
 fn terminal(&self)->bool{matches!(self.snapshot().phase,Phase::Ready|Phase::Cancelled|Phase::Failed)}
 fn pending(&self)->Snapshot{let mut state=self.state.lock().expect("admission state");state.attempt.timeout();state.attempt.snapshot()}
 fn cancelling(&self)->bool{self.snapshot().phase==Phase::Cancelling}
 fn validate(&self,s:&Snapshot)->Result<()>{if s.contract!=launch_contract::CONTRACT||s.request_id!=self.request{return Err(error("admission_scope","宿主结果不属于当前准入请求。"));}Ok(())}
 fn observe(&self,s:Snapshot,kind:Observation)->Result<Snapshot>{self.validate(&s)?;let mut state=self.state.lock().expect("admission state");state.attempt.observe(&self.scope,&self.request,s.revision,kind)?;Ok(state.attempt.snapshot())}
 async fn host_result(&self,result:Snapshot)->Result<Snapshot>{
  self.validate(&result)?;
  if self.cancelling(){return self.cancel_host().await;}
  match result.phase{
   // Only NativeLaunchAdapter may prove host activation/fence/readiness. A
   // provider/authority Ready snapshot is deliberately never processed here.
   Phase::Ready=>self.observe(result,Observation::Bound{host_proof_verified:true,session_active:true,generation_verified:true}),
   Phase::Cancelled=>self.observe(result,Observation::Cancelled),
   Phase::Failed=>self.observe(result,Observation::Rejected),
   _=>Ok(self.pending()),
  }
 }
 async fn cancel_host(&self)->Result<Snapshot>{
  match tokio::time::timeout(self.call_budget,self.adapter.cancel(&self.scope,&self.request)).await{
   Ok(Ok(result))=>{self.validate(&result)?;if result.phase==Phase::Cancelled{self.observe(result,Observation::Cancelled)}else{Ok(self.pending())}},
   _=>Ok(self.pending()),
  }
 }
 async fn query_host(&self)->Result<Snapshot>{
  match tokio::time::timeout(self.call_budget,self.adapter.query(&self.scope,&self.request)).await{Ok(Ok(s))=>self.host_result(s).await,_=>Ok(self.pending())}
 }
 pub async fn start(&self)->Result<Snapshot>{
  if !self.native_ready{return Err(error("native_adapter_pending","新准入原生载体尚未接通，原有启动链保持不变。"));}
  let Ok(_operation)=self.operation.try_lock()else{return Ok(self.snapshot());};
  if self.terminal(){return Ok(self.snapshot());}
  if self.cancelling(){return self.cancel_issuance().await;}
  {let mut state=self.state.lock().expect("admission state");if state.issued{return Ok(state.attempt.snapshot());}state.issued=true;}
  let started=tokio::time::Instant::now();
  let ticket=match tokio::time::timeout(self.call_budget,self.provider.issue(&self.session,&self.scope,&self.request)).await{
   Ok(Ok(ticket))=>ticket,
   _=>{return self.query_issuance().await;}
  };
  if self.cancelling(){return self.cancel_issuance().await;}
  ticket.borrow_for_binding(&self.scope,&self.request,crate::unix_now())?;
  {let mut state=self.state.lock().expect("admission state");state.attempt.advance(Phase::Connecting)?;state.attempt.advance(Phase::Binding)?;state.binding=true;}
  let Some(remaining)=self.bind_budget.checked_sub(started.elapsed()).filter(|d|!d.is_zero())else{return self.query_host().await;};
  match tokio::time::timeout(remaining,self.adapter.bind(&self.scope,&self.request,&ticket)).await{Ok(Ok(result))=>self.host_result(result).await,_=>self.query_host().await}
 }
 async fn query_issuance(&self)->Result<Snapshot>{
  if self.cancelling(){return self.cancel_issuance().await;}
  // Lost raw ticket cannot be recovered from a hash-only ledger. Query same
  // request, remain pending; never issue a second request or trust DB Ready.
  if let Ok(Ok(s))=tokio::time::timeout(self.call_budget,self.provider.query(&self.session,&self.scope,&self.request)).await{self.validate(&s)?;}
  Ok(self.pending())
 }
 async fn cancel_issuance(&self)->Result<Snapshot>{
  match tokio::time::timeout(self.call_budget,self.provider.cancel(&self.session,&self.scope,&self.request)).await{
   Ok(Ok(s))=>{self.validate(&s)?;if s.phase==Phase::Cancelled{
    let mut state=self.state.lock().expect("admission state");if state.attempt.snapshot().phase==Phase::Cancelling{state.attempt.observe(&self.scope,&self.request,s.revision,Observation::Cancelled)?;}Ok(state.attempt.snapshot())
   }else{Ok(self.pending())}},_=>Ok(self.pending())
  }
 }
 pub async fn resume(&self)->Result<Snapshot>{
  if !self.native_ready{return Err(error("native_adapter_pending","新准入原生载体尚未接通。"));}
  let Ok(_operation)=self.operation.try_lock()else{return Ok(self.snapshot());};
  if self.terminal(){return Ok(self.snapshot());}
  let binding=self.state.lock().expect("admission state").binding;
  if self.cancelling(){if binding{self.cancel_host().await}else{self.cancel_issuance().await}}
  else if binding{self.query_host().await}else{self.query_issuance().await}
 }
 pub async fn cancel(&self)->Result<Snapshot>{
  if !self.native_ready{return Err(error("native_adapter_pending","新准入原生载体尚未接通。"));}
  {let mut state=self.state.lock().expect("admission state");state.attempt.cancel();}
  let _operation=self.operation.lock().await;
  if self.terminal(){return Ok(self.snapshot());}
  let binding=self.state.lock().expect("admission state").binding;
  if binding{self.cancel_host().await}else{self.cancel_issuance().await}
 }
}
