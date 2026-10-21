//! Native adapters for the shared Electron renderer. No Electron runtime is used.
use super::*;
use serde_json::{json, Value};
use tauri::{WebviewUrl, WebviewWindowBuilder};

#[tauri::command]
pub fn official_config(state: State<AppState>) -> Result<Value> {
    let s = settings::load(&state.data.join("settings.json"))?;
    Ok(json!({"schema":1,"channel":"snapshot","language":"zh-CN","game":{"root":s.client_directory,"exe":"DFO.exe","args":"","lastVersion":"115us"},"launcher":{"closeToTray":s.close_to_tray,"restoreAfterGame":s.restore_after_game,"startOnBoot":false},"updater":{"manifest":"","autoCheck":s.launcher_auto_update}}))
}

#[tauri::command]
pub fn official_save_config(app: tauri::AppHandle, state: State<AppState>, patch: Value) -> Result<Value> {
    let _lock = state.settings_lock.lock().map_err(|_|error("settings_locked","设置正在保存。"))?;
    let mut s = settings::load(&state.data.join("settings.json"))?;
    if let Some(root) = patch.get("game").and_then(|v|v.get("root")) {
        let directory = root.as_str().ok_or_else(||error("invalid_path","客户端目录无效。"))?;
        if !directory.is_empty() && !std::path::Path::new(directory).is_dir() {return Err(error("invalid_path","请选择已存在的客户端目录。"));}
        s.client_directory=directory.into();
    }
    if let Some(v)=patch.get("launcher").and_then(|v|v.get("closeToTray")) {s.close_to_tray=v.as_bool().ok_or_else(||error("invalid_settings","窗口设置无效。"))?;}
    if let Some(v)=patch.get("launcher").and_then(|v|v.get("restoreAfterGame")) {s.restore_after_game=v.as_bool().ok_or_else(||error("invalid_settings","窗口设置无效。"))?;}
    if let Some(v)=patch.get("updater").and_then(|v|v.get("autoCheck")) {s.launcher_auto_update=v.as_bool().ok_or_else(||error("invalid_settings","更新设置无效。"))?;}
    if patch.get("game").is_some_and(|v|v.get("args").is_some()||v.get("exe").is_some()) {return Err(error("invalid_settings","游戏启动入口由版本适配器管理。"));}
    settings::save(&state.data.join("settings.json"),s)?;
    drop(_lock);
    let config=official_config(state)?;
    let _=app.emit("official-event",json!({"type":"config:changed","payload":config}));
    Ok(config)
}

#[tauri::command]
pub fn max_update_status(state:State<AppState>)->meow_launcher_core::max_update::Status{state.max_updater.status()}
#[tauri::command]
pub async fn max_update_check(state:State<'_,AppState>)->Result<meow_launcher_core::max_update::Status>{state.max_updater.check().await}
#[tauri::command]
pub async fn max_update_download(state:State<'_,AppState>)->Result<meow_launcher_core::max_update::Status>{state.max_updater.download(&state.data.join("updates")).await}
#[tauri::command]
pub async fn max_update_install(app:tauri::AppHandle,state:State<'_,AppState>)->Result<()>{
    let _game=state.game_operation.lock().await;
    if state.controlled_running.lock().await.as_ref().is_some_and(|r|r.active()||r.quarantined())||meow_launcher_core::distribution::game_running()?{return Err(error("game_running","请先退出游戏，再重启更新启动器。"));}
    let target=std::env::current_exe().map_err(|_|error("update_apply","无法定位启动器。"))?;
    let plan=state.max_updater.prepare_install(&target)?;
    meow_launcher_core::max_update::spawn_helper(&plan)?;
    app.exit(0);Ok(())
}

#[tauri::command]
pub async fn official_account_status(state: State<'_,AppState>) -> Result<Value> {
    let mut session=state.platform_session.lock().await;
    if session.as_ref().is_some_and(|s|s.valid_for().as_secs()<=5) {session.take();}
    Ok(match session.as_ref(){Some(s)=>json!({"uid":s.uid,"username":s.nickname,"gameReady":s.game_ready}),None=>Value::Null})
}

#[tauri::command]
pub async fn official_game_status(state: State<'_,AppState>) -> Result<Value> {
    let current=state.controlled_running.lock().await;
    let running=current.as_ref().is_some_and(|r|r.active());
    let pid=if running{current.as_ref().map(|r|r.started.process_id)}else{None};
    Ok(json!({"running":running,"starting":false,"pid":pid,"processId":pid,"instanceId":current.as_ref().map(|r|r.started.instance_id.as_str()),"generation":current.as_ref().map(|r|r.started.generation.as_str()),"version":if running{"115us"}else{""}}))
}

#[tauri::command]
pub async fn official_open_settings(app: tauri::AppHandle, tab: String) -> Result<()> {
    if let Some(win)=app.get_webview_window("official-settings") {let _=win.show();let _=win.set_focus();return Ok(());}
    let tab=match tab.as_str(){"storage"=>"storage","about"=>"about",_=>"general"};
    let mut builder=WebviewWindowBuilder::new(&app,"official-settings",WebviewUrl::App(format!("settings.html?tab={tab}").into()))
        .title("MeowLauncher Max · 设置").inner_size(1280.0,720.0).resizable(false).decorations(false).transparent(true).shadow(false).visible(false).center();
    if let Ok(arguments)=std::env::var("WEBVIEW2_ADDITIONAL_BROWSER_ARGUMENTS"){builder=builder.additional_browser_args(&arguments);}
    let window=builder.build().map_err(|e|{let _=std::fs::write(app.state::<AppState>().data.join("window-error.log"),e.to_string());error("settings_window","设置窗口打开失败，请查看诊断日志。")})?;
    window_shape::fit_settings(&window).map_err(|_|error("settings_window","设置窗口尺寸调整失败。"))?;
    window_shape::apply_webview(&window);
    window.show().map_err(|_|error("settings_window","设置窗口显示失败。"))?;
    Ok(())
}

#[tauri::command]
pub fn official_open_path(state: State<AppState>, target: String) -> Result<()> {
    let path=match target.as_str(){"data"|"logs"|"config"=>state.data.clone(),"exe"=>state.package_directory.clone(),"game"=>{
        let settings=settings::load(&state.data.join("settings.json"))?;
        if settings.client_directory.is_empty(){return Err(error("missing_directory","请先选择客户端目录。"));}
        PathBuf::from(settings.client_directory)
    },_=>return Err(error("invalid_target","不支持的目录。"))};
    if !path.is_dir(){return Err(error("invalid_path","目录不存在。"));}
    open::that(path).map_err(|_|error("folder_open","无法打开目录。"))
}

#[tauri::command]
pub async fn official_open_url(app: tauri::AppHandle, url: String) -> Result<()> {
    if url.starts_with("data:text/html;charset=utf-8,") && url.len()<=65536 {
        if let Some(w)=app.get_webview_window("official-news"){let _=w.close();}
        let parsed=url.parse().map_err(|_|error("invalid_url","页面地址无效。"))?;
        let mut builder=WebviewWindowBuilder::new(&app,"official-news",WebviewUrl::External(parsed)).title("MeowLauncher Max").inner_size(1280.0,720.0).visible(false).center();
        if let Ok(arguments)=std::env::var("WEBVIEW2_ADDITIONAL_BROWSER_ARGUMENTS"){builder=builder.additional_browser_args(&arguments);}
        let window=builder.build().map_err(|_|error("browser_open","无法打开页面。"))?;
        window_shape::fit_main(&window).map_err(|_|error("browser_open","页面尺寸调整失败。"))?;
        window.show().map_err(|_|error("browser_open","无法显示页面。"))?;
        return Ok(());
    }
    let parsed=tauri::Url::parse(&url).map_err(|_|error("invalid_url","页面地址无效。"))?;
    if parsed.scheme()!="https"||parsed.host_str()!=Some("mrad.meowopia.com")||!parsed.username().is_empty()||parsed.password().is_some(){return Err(error("invalid_url","仅允许打开自有官网页面。"));}
    open::that(url).map_err(|_|error("browser_open","无法打开浏览器。"))
}

#[tauri::command]
pub fn official_logs(state: State<AppState>) -> Result<Value> {
    let raw=std::fs::read_to_string(state.data.join("launcher.log")).unwrap_or_default();
    let lines:Vec<_>=raw.lines().rev().take(200).collect();
    Ok(json!({"lines":lines.into_iter().rev().collect::<Vec<_>>()}))
}

#[tauri::command]
pub fn max_admission_status()->Value {
    // No v2 request has been issued. Never report fake cancellation or readiness.
    json!({"model":meow_launcher_core::launch_contract::CONTRACT,"phase":"idle","pendingConfirmation":false,"adapterReady":false,"mode":"legacy-v1","code":"native_adapter_pending","authorityCallSeconds":meow_launcher_core::launch_contract::AUTHORITY_CALL_SECONDS,"operationSeconds":meow_launcher_core::launch_contract::WHOLE_OPERATION_SECONDS})
}
#[tauri::command]
pub fn max_admission_pending()->Result<()> {
    Err(error("native_adapter_pending","新准入原生载体尚未接通；当前115US启动仍使用原有认证链路。"))
}

#[tauri::command]
pub fn max_saved_credential(state:State<AppState>)->Option<Value>{
    let saved=credential::load(&state.data)?;let (kind,identifier)=credential::platform_selector(&saved.identifier)?;
    Some(json!({"identifierType":kind,"identifier":identifier,"hasPassword":true}))
}

