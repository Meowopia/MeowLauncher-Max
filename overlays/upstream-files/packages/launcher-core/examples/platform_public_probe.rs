//! Read-only public route acceptance: no credentials, registration or mail.
use serde_json::json;
#[tokio::main]async fn main(){
 let result=run().await;
 match result{Ok(rows)=>println!("{}",json!({"passed":true,"routes":rows,"noCredentials":true,"noAccountCreation":true,"noMail":true,"noGame":true})),Err(phase)=>{println!("{}",json!({"passed":false,"phase":phase,"noCredentials":true,"noGame":true}));std::process::exit(1);}}
}
async fn run()->Result<Vec<serde_json::Value>,&'static str>{
 let client=reqwest::Client::builder().user_agent("Mozilla/5.0 (Windows NT 10.0; Win64; x64) MeowLauncherMax/0.7.1").https_only(true).no_proxy().redirect(reqwest::redirect::Policy::none()).timeout(std::time::Duration::from_secs(15)).build().map_err(|_|"client")?;
 let base=meow_launcher_core::max_production::PLATFORM;let mut rows=Vec::new();
 for (path,expected) in [("/api/account/status",200),("/api/account/session",401),("/api/account/login",401)]{
  let request=if path.ends_with("/login"){client.post(format!("{base}{path}")).json(&json!({}))}else{client.get(format!("{base}{path}"))};
  let response=request.send().await.map_err(|_|"network")?;let status=response.status().as_u16();
  rows.push(json!({"path":path,"status":status,"expected":expected}));
  if status!=expected{println!("{}",json!({"passed":false,"routes":rows,"noCredentials":true,"noGame":true}));return Err("status");}
 }
 Ok(rows)
}
