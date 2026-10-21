//! Whitelist projection of independent native observation, never host status.
use serde::Serialize;
#[derive(Clone,Serialize)]
#[serde(rename_all="camelCase")]
pub struct Identity {pub instance_id:String,pub process_id:u32,pub generation:String}

#[derive(Clone,Serialize)]
#[serde(rename_all="camelCase")]
pub struct NativeExit {
    #[serde(flatten)] pub identity:Identity,
    pub native_exit_code:Option<u32>,
    pub observation_status:&'static str,
    pub launcher_cancel_requested:bool,
    pub diagnostic_saved:bool,
}
pub fn project(identity:&Identity,record:&serde_json::Value,saved:bool)->NativeExit {
    let matches=record["pid"].as_u64()==Some(u64::from(identity.process_id))
        &&record["processCreatedFileTimeUtc"].as_str()==Some(identity.generation.as_str());
    let code=if matches{record["exitCodeUnsigned"].as_u64().and_then(|n|u32::try_from(n).ok())}else{None};
    NativeExit{identity:identity.clone(),native_exit_code:code,observation_status:if code.is_some(){"observed"}else{"unknown"},launcher_cancel_requested:record["launcherCancelRequested"].as_bool().unwrap_or(false),diagnostic_saved:saved}
}

#[cfg(test)]mod tests{
 use super::*;use serde_json::json;
 #[test]fn independent_code_and_exact_process_generation(){
  let identity=Identity{instance_id:"instance-1-2".into(),process_id:7,generation:"123".into()};
  let raw=json!({"pid":7,"processCreatedFileTimeUtc":"123","exitCodeUnsigned":3221226356u32,"hostExitCode":0,"private":"must not project"});
  let p=serde_json::to_value(project(&identity,&raw,true)).unwrap();
  assert_eq!(p["nativeExitCode"],3221226356u32);assert!(p.get("private").is_none());assert!(p.get("hostExitCode").is_none());
  let mut wrong=raw.clone();wrong["pid"]=json!(8);assert!(project(&identity,&wrong,true).native_exit_code.is_none());
  wrong=raw.clone();wrong["processCreatedFileTimeUtc"]=json!("122");assert!(project(&identity,&wrong,true).native_exit_code.is_none());
  wrong=raw;wrong["exitCodeUnsigned"]=json!(0);assert_eq!(project(&identity,&wrong,false).native_exit_code,Some(0));
 }
}
