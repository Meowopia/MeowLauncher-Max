//! Owner-frozen production routing and independently SSH-verified public CA.
//! These are configuration targets, not a statement the services are ready.
use crate::{controlled::{Endpoint,Scope},controlled_target,error,Result};
// Website routes moved; TLS game identity/issuer below intentionally did not.
pub const PLATFORM:&str="https://mrad.meowopia.com";
pub const EXCHANGE:&str="https://mrad.meowopia.com/v1/exchange";
pub const DESCRIPTOR:&str="https://mrad.meowopia.com/launcher/custom-target.json";
pub const DIRECTORY_PORT:u16=27001;
// Legacy reviewed client plus the current 0.4.1 native-equipment-arrows release.
// Current release provenance: confirmed-native-equipment-arrows-20261014.json,
// SHA256 b624e1445b99e37e6bf5381b76519299426fff59955b8da670ddc112b5788699.
pub const CLIENT_SHA256:&[&str]=&[
 "b8235efe5dbf140ea4c535a026e137c4b34cfaecd7c97c78ed5997c377327c95",
 "f6f060d30c3a97d3940b184198dd1d582b61b3af912e5ef70aac0e84c4828e2d",
];
pub fn endpoint()->Endpoint{Endpoint{host:"43.161.201.231".into(),port:27002,server_name:"arad.meowopia.com".into(),ca_certificate:None,embedded_ca_der:Some(include_bytes!("../fixtures/hk-game-public-cert.der").to_vec())}}
pub fn scope()->Scope{Scope{host_id:"hk-115us-01".into(),issuer:"arad.meowopia.com".into(),audience:"meow115-game".into(),realm_id:"hk".into(),version_id:"115us".into()}}
fn transport_error(e:&reqwest::Error)->crate::AppError{
 if e.is_timeout(){error("target_timeout","服务器连接配置读取超时，请检查网络后重试。")}
 else if e.is_connect(){error("target_connection","无法连接服务器配置服务，请检查网络后重试。")}
 else{error("target_network","服务器连接配置传输中断，请稍后重试。")}
}
fn response_error(status:reqwest::StatusCode)->crate::AppError{
 match status.as_u16(){
  403=>error("target_http_forbidden","服务器配置服务拒绝访问（403），请稍后重试。"),
  404|410=>error("target_not_found","服务器连接配置不存在或已停用，请检查启动器版本。"),
  500..=599=>error("target_service_unavailable","服务器配置服务暂不可用，请稍后重试。"),
  _=>error("target_http_response","服务器配置服务返回异常响应，请稍后重试。")
 }
}
pub async fn descriptor()->Result<Vec<u8>>{
 let client=reqwest::Client::builder().user_agent("Mozilla/5.0 (Windows NT 10.0; Win64; x64) MeowLauncherMax/0.7.1").https_only(true).no_proxy().redirect(reqwest::redirect::Policy::none()).connect_timeout(std::time::Duration::from_secs(6)).timeout(std::time::Duration::from_secs(10)).build().map_err(|_|error("target_client","无法初始化服务器配置连接。"))?;
 // Retry only a transport failure on this read-only GET. Ticket exchanges are never retried here.
 let request=||client.get(DESCRIPTOR);
 let mut response=match request().send().await {Ok(r)=>r,Err(_)=>{tokio::time::sleep(std::time::Duration::from_millis(200)).await;request().send().await.map_err(|e|transport_error(&e))?}};
 if response.status()!=reqwest::StatusCode::OK{return Err(response_error(response.status()));}
 if response.content_length().is_some_and(|n|n>65536){return Err(error("target_invalid","服务器连接配置超过大小限制。"));}
 let mut raw=Vec::new();while let Some(chunk)=response.chunk().await.map_err(|e|transport_error(&e))?{if raw.len()+chunk.len()>65536{return Err(error("target_invalid","服务器连接配置超过大小限制。"));}raw.extend_from_slice(&chunk);}
 let target=endpoint();let mapping=controlled_target::parse(&raw,&scope(),&target.server_name,target.port)?;
 if mapping.directory_port!=DIRECTORY_PORT{return Err(error("target_scope","服务器目录端口与可信目标不一致。"));}Ok(raw)
}
#[cfg(test)]mod tests{
 use super::*;use sha2::{Digest,Sha256};
 #[test]fn reviewed_client_versions_do_not_accept_arbitrary_images(){assert_eq!(CLIENT_SHA256.len(),2);assert!(CLIENT_SHA256.contains(&"f6f060d30c3a97d3940b184198dd1d582b61b3af912e5ef70aac0e84c4828e2d"));assert!(!CLIENT_SHA256.contains(&"0000000000000000000000000000000000000000000000000000000000000000"));}
 #[test]fn configuration_http_failures_are_not_account_provisioning(){for (status,code) in [(403,"target_http_forbidden"),(404,"target_not_found"),(410,"target_not_found"),(503,"target_service_unavailable"),(302,"target_http_response")]{assert_eq!(response_error(reqwest::StatusCode::from_u16(status).unwrap()).code,code);}}
 #[test]fn game_ip_and_tls_name_are_distinct_from_cloudflare_web_routes(){let target=endpoint();assert_eq!(target.host,"43.161.201.231");assert_eq!(target.server_name,"arad.meowopia.com");assert_eq!(format!("{:x}",Sha256::digest(target.embedded_ca_der.unwrap())),"75ff21bc0d53d1d187a502c41ec74a8bf4ccf34e202d7a578d4d2df178567a81");assert_eq!(scope().issuer,"arad.meowopia.com");assert!(DESCRIPTOR.starts_with(PLATFORM));assert!(EXCHANGE.starts_with(PLATFORM));}
}
