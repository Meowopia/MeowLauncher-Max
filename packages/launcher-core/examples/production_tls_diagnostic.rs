//! Public certificate/network diagnostics only. Never supplies player identity.
use meow_launcher_core::max_production;
use serde_json::json;
#[tokio::main]async fn main(){
 let endpoint=max_production::endpoint();let mut roots=rustls::RootCertStore::from_iter(webpki_roots::TLS_SERVER_ROOTS.iter().cloned());roots.add(rustls::pki_types::CertificateDer::from(endpoint.embedded_ca_der.unwrap())).unwrap();
 let config=rustls::ClientConfig::builder_with_provider(std::sync::Arc::new(rustls::crypto::ring::default_provider())).with_protocol_versions(&[&rustls::version::TLS13]).unwrap().with_root_certificates(roots).with_no_client_auth();
 let connector=tokio_rustls::TlsConnector::from(std::sync::Arc::new(config));
 for port in [27002,27001]{let tcp=match tokio::net::TcpStream::connect((endpoint.host.as_str(),port)).await{Ok(s)=>s,Err(e)=>{println!("{}",json!({"port":port,"phase":"tcp","error":e.to_string(),"noCredentials":true}));continue;}};
 let result=connector.connect(rustls::pki_types::ServerName::try_from(endpoint.server_name.clone()).unwrap(),tcp).await;
 match result{Ok(_)=>println!("{}",json!({"port":port,"TLS13":true,"noCredentials":true})),Err(e)=>println!("{}",json!({"port":port,"phase":"TLS","error":e.to_string(),"noCredentials":true}))}
 }
}
