//! Owner-frozen production routing and independently SSH-verified public CA.
//! These are configuration targets, not a statement the services are ready.
use crate::{controlled::{Endpoint,Scope},controlled_target,error,Result};
pub const PLATFORM:&str="https://arad.meowopia.com";
pub const EXCHANGE:&str="https://arad.meowopia.com/v1/exchange";
pub const DESCRIPTOR:&str="https://arad.meowopia.com/launcher/custom-target.json";
pub const DIRECTORY_PORT:u16=27001;
pub fn endpoint()->Endpoint{Endpoint{host:"43.161.201.231".into(),port:27002,server_name:"arad.meowopia.com".into(),ca_certificate:None,embedded_ca_der:Some(include_bytes!("../fixtures/hk-game-public-cert.der").to_vec())}}
pub fn scope()->Scope{Scope{host_id:"hk-115us-01".into(),issuer:"arad.meowopia.com".into(),audience:"meow115-game".into(),realm_id:"hk".into(),version_id:"115us".into()}}
fn failed()->crate::AppError{error("game_provisioning","服务器连接准备中，请稍后重试。")}
pub async fn descriptor()->Result<Vec<u8>>{
 let client=reqwest::Client::builder().user_agent("Mozilla/5.0 (Windows NT 10.0; Win64; x64) MeowLauncherMax/0.7.1").https_only(true).no_proxy().redirect(reqwest::redirect::Policy::none()).timeout(std::time::Duration::from_secs(12)).build().map_err(|_|failed())?;
 let mut response=client.get(DESCRIPTOR).send().await.map_err(|_|failed())?;
 if response.status()!=reqwest::StatusCode::OK||response.content_length().is_some_and(|n|n>65536){return Err(failed());}
 let mut raw=Vec::new();while let Some(chunk)=response.chunk().await.map_err(|_|failed())?{if raw.len()+chunk.len()>65536{return Err(failed());}raw.extend_from_slice(&chunk);}
 let target=endpoint();let mapping=controlled_target::parse(&raw,&scope(),&target.server_name,target.port)?;
 if mapping.directory_port!=DIRECTORY_PORT{return Err(failed());}Ok(raw)
}
#[cfg(test)]mod tests{
 use super::*;use sha2::{Digest,Sha256};
 #[test]fn game_ip_and_tls_name_are_distinct_from_cloudflare_web_routes(){let target=endpoint();assert_eq!(target.host,"43.161.201.231");assert_eq!(target.server_name,"arad.meowopia.com");assert_eq!(format!("{:x}",Sha256::digest(target.embedded_ca_der.unwrap())),"75ff21bc0d53d1d187a502c41ec74a8bf4ccf34e202d7a578d4d2df178567a81");assert_eq!(scope().issuer,"arad.meowopia.com");assert!(DESCRIPTOR.starts_with(PLATFORM));assert!(EXCHANGE.starts_with(PLATFORM));}
}
