//! No player session or native assertion; validates only configuration and TLS.
use meow_launcher_core::{max_production,controlled_target};
use serde_json::json;
use sha2::{Digest,Sha256};
#[tokio::main]async fn main(){let result=run().await;match result{Ok(report)=>println!("{report}"),Err(phase)=>{println!("{}",json!({"passed":false,"phase":phase,"noCredentials":true,"noGame":true}));std::process::exit(1);}}}
async fn run()->Result<serde_json::Value,&'static str>{
 let raw=max_production::descriptor().await.map_err(|_|"descriptor")?;let endpoint=max_production::endpoint();let mapping=controlled_target::parse(&raw,&max_production::scope(),&endpoint.server_name,endpoint.port).map_err(|_|"descriptor-scope")?;let mut streams=Vec::new();
 for (label,port)in [("game",endpoint.port),("directory",max_production::DIRECTORY_PORT)]{let mut target=endpoint.clone();target.port=port;let stream=target.connect().await.map_err(|_|"tls")?;let tls=stream.get_ref().1.protocol_version();if tls!=Some(rustls::ProtocolVersion::TLSv1_3){return Err("tls-version");}let peer=stream.get_ref().1.peer_certificates().and_then(|c|c.first()).ok_or("peer-certificate")?;let hash=format!("{:x}",Sha256::digest(peer.as_ref()));streams.push(json!({"route":label,"remoteHost":target.host,"port":port,"serverName":target.server_name,"TLS":"1.3","certificateSha256":hash}));drop(stream);}
 Ok(json!({"passed":true,"descriptorSha256":format!("{:x}",Sha256::digest(&raw)),"routes":mapping.routes.len(),"directoryPort":mapping.directory_port,"scopeMatched":true,"streams":streams,"scope":"Production public descriptor and independently trusted TLS only; not assertion exchange or native game login","noCredentials":true,"noAccountCreation":true,"noGame":true}))
}
