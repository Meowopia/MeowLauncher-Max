//! Max Tauri has a separate feed: Electron and historical launcher releases cannot cross it.
use crate::{error, Result};
use serde::{Deserialize, Serialize};
use sha2::{Digest, Sha256};
use std::{
    io::Write,
    path::{Path, PathBuf},
    sync::{
        atomic::{AtomicBool, Ordering},
        Mutex,
    },
    time::Duration,
};
pub const CURRENT: &str = "26.3-snapshot-3";
pub const BUILD_MARKER: &str = "MEOW-MAX-TAURI:26.3-snapshot-3";
pub const FEED: &str = "https://mrad.meowopia.com/launcher/max/tauri/snapshot/manifest.json";
const PREFIX: &str = "https://mrad.meowopia.com/launcher/max/tauri/releases/";
const LIMIT: u64 = 134217728;
#[derive(Clone, Serialize, Deserialize)]
#[serde(rename_all = "camelCase", deny_unknown_fields)]
pub struct Manifest {
    pub schema: u32,
    pub product: String,
    pub engine: String,
    pub channel: String,
    pub version: String,
    pub url: String,
    pub sha256: String,
    pub bytes: u64,
    pub notes: String,
}
#[derive(Clone, Serialize)]
#[serde(rename_all = "camelCase")]
pub struct Status {
    pub phase: &'static str,
    pub current: &'static str,
    pub version: String,
    pub available: bool,
    pub received: u64,
    pub total: u64,
    pub notes: String,
    pub error: Option<crate::AppError>,
}
impl Default for Status {
    fn default() -> Self {
        Self {
            phase: "idle",
            current: CURRENT,
            version: CURRENT.into(),
            available: false,
            received: 0,
            total: 0,
            notes: String::new(),
            error: None,
        }
    }
}
fn version(v: &str) -> Option<(u32, u32, u32)> {
    let (line, n) = v.split_once("-snapshot-")?;
    let (a, b) = line.split_once('.')?;
    let number = |s: &str| {
        if s.is_empty()
            || s.len() > 8
            || !s.bytes().all(|b| b.is_ascii_digit())
            || s.len() > 1 && s.starts_with('0')
        {
            None
        } else {
            s.parse().ok()
        }
    };
    Some((number(a)?, number(b)?, number(n)?))
}
impl Manifest {
    pub fn parse(raw: &[u8]) -> Result<Self> {
        let bad = || error("update_invalid", "启动器更新清单无效，现有程序未修改。");
        if raw.len() > 16384 {
            return Err(bad());
        }
        let m: Self = serde_json::from_slice(raw).map_err(|_| bad())?;
        if m.schema != 1
            || m.product != "MeowLauncher Max"
            || m.engine != "tauri"
            || m.channel != "snapshot"
            || version(&m.version).is_none()
            || m.url != format!("{PREFIX}{}/MeowLauncher%20Max.exe", m.version)
            || m.sha256.len() != 64
            || !m.sha256.bytes().all(|b| b.is_ascii_hexdigit())
            || !(1024..=LIMIT).contains(&m.bytes)
            || m.notes.len() > 4096
        {
            return Err(bad());
        }
        Ok(m)
    }
    pub fn newer(&self) -> bool {
        version(&self.version) > version(CURRENT)
    }
    pub fn verify(&self, path: &Path) -> Result<()> {
        let bad = || error("update_integrity", "新版校验失败，现有程序未修改。");
        let meta = std::fs::metadata(path).map_err(|_| bad())?;
        if meta.len() != self.bytes || meta.len() > LIMIT {
            return Err(bad());
        }
        let b = std::fs::read(path).map_err(|_| bad())?;
        if format!("{:x}", Sha256::digest(&b)) != self.sha256.to_lowercase()
            || b.get(..2) != Some(b"MZ")
        {
            return Err(bad());
        }
        let pe = u32::from_le_bytes(
            b.get(60..64)
                .ok_or_else(bad)?
                .try_into()
                .map_err(|_| bad())?,
        ) as usize;
        let key: Vec<u8> = "ProductName\0"
            .encode_utf16()
            .flat_map(u16::to_le_bytes)
            .collect();
        let val: Vec<u8> = "MeowLauncher Max\0"
            .encode_utf16()
            .flat_map(u16::to_le_bytes)
            .collect();
        let product = b.windows(key.len()).enumerate().any(|(o, s)| {
            s == key
                && b.get((o + key.len() + 3) & !3..((o + key.len() + 3) & !3) + val.len())
                    == Some(val.as_slice())
        });
        let marker = format!("MEOW-MAX-TAURI:{}", self.version);
        if b.get(pe..pe + 6) != Some(b"PE\0\0\x64\x86")
            || !product
            || !b.windows(marker.len()).any(|s| s == marker.as_bytes())
        {
            return Err(bad());
        }
        Ok(())
    }
}
fn http() -> Result<reqwest::Client> {
    reqwest::Client::builder()
        .https_only(true)
        .no_proxy()
        .redirect(reqwest::redirect::Policy::none())
        .user_agent("MeowLauncherMax/Tauri")
        .connect_timeout(Duration::from_secs(5))
        .timeout(Duration::from_secs(180))
        .build()
        .map_err(|_| error("update_unavailable", "更新连接初始化失败。"))
}
pub struct Updater {
    status: Mutex<Status>,
    busy: AtomicBool,
    downloaded: Mutex<Option<(PathBuf, Manifest)>>,
}
struct Guard<'a>(&'a AtomicBool);
impl Drop for Guard<'_> {
    fn drop(&mut self) {
        self.0.store(false, Ordering::SeqCst);
    }
}
impl Default for Updater {
    fn default() -> Self {
        Self {
            status: Mutex::new(Status::default()),
            busy: AtomicBool::new(false),
            downloaded: Mutex::new(None),
        }
    }
}
impl Updater {
    pub fn status(&self) -> Status {
        self.status.lock().unwrap().clone()
    }
    fn enter(&self) -> Result<Guard<'_>> {
        self.busy
            .compare_exchange(false, true, Ordering::SeqCst, Ordering::SeqCst)
            .map_err(|_| error("update_busy", "更新任务正在进行。"))?;
        Ok(Guard(&self.busy))
    }
    fn failed<T>(&self, e: crate::AppError) -> Result<T> {
        let mut s = self.status.lock().unwrap();
        s.phase = "error";
        s.error = Some(e.clone());
        Err(e)
    }
    async fn fetch(&self) -> Result<Manifest> {
        let mut r = http()?
            .get(FEED)
            .timeout(Duration::from_secs(12))
            .send()
            .await
            .map_err(|_| error("update_unavailable", "暂时无法连接启动器更新服务。"))?;
        if r.status() != reqwest::StatusCode::OK {
            return Err(error(
                "update_unavailable",
                "启动器更新源尚未发布或暂不可用。",
            ));
        }
        let mut b = Vec::new();
        while let Some(c) = r
            .chunk()
            .await
            .map_err(|_| error("update_unavailable", "更新清单读取失败。"))?
        {
            if b.len() + c.len() > 16384 {
                return Err(error("update_invalid", "更新清单过大。"));
            }
            b.extend(c);
        }
        Manifest::parse(&b)
    }
    pub async fn check(&self) -> Result<Status> {
        let _g = self.enter()?;
        if self.status().phase == "ready" {
            return Ok(self.status());
        }
        self.status.lock().unwrap().phase = "checking";
        match self.fetch().await {
            Ok(m) => {
                let mut s = self.status.lock().unwrap();
                *s = Status {
                    phase: if m.newer() { "available" } else { "current" },
                    version: m.version.clone(),
                    available: m.newer(),
                    total: m.bytes,
                    notes: m.notes.clone(),
                    ..Status::default()
                };
                Ok(s.clone())
            }
            Err(e) => self.failed(e),
        }
    }
    pub async fn download(&self, root: &Path) -> Result<Status> {
        let _g = self.enter()?;
        let result = async {
            let m = self.fetch().await?;
            if !m.newer() {
                return Err(error("no_update", "当前已是最新版本。"));
            }
            std::fs::create_dir_all(root).map_err(|_| error("update_write", "更新目录不可写。"))?;
            let dir = tempfile::Builder::new()
                .prefix("max-update-")
                .tempdir_in(root)
                .map_err(|_| error("update_write", "无法创建更新目录。"))?;
            let file = dir.path().join("new.exe");
            let mut out = std::fs::OpenOptions::new()
                .create_new(true)
                .write(true)
                .open(&file)
                .map_err(|_| error("update_write", "无法保存新版。"))?;
            *self.status.lock().unwrap() = Status {
                phase: "downloading",
                version: m.version.clone(),
                available: true,
                total: m.bytes,
                notes: m.notes.clone(),
                ..Status::default()
            };
            let mut r = http()?
                .get(&m.url)
                .send()
                .await
                .map_err(|_| error("update_unavailable", "新版下载失败。"))?;
            if r.status() != reqwest::StatusCode::OK {
                return Err(error("update_unavailable", "新版下载地址不可用。"));
            }
            let mut size = 0u64;
            while let Some(c) = r
                .chunk()
                .await
                .map_err(|_| error("update_unavailable", "下载中断，请重试。"))?
            {
                size += c.len() as u64;
                if size > m.bytes {
                    return Err(error("update_integrity", "下载大小与清单不一致。"));
                }
                out.write_all(&c)
                    .map_err(|_| error("update_write", "新版写入失败。"))?;
                self.status.lock().unwrap().received = size;
            }
            out.sync_all()
                .map_err(|_| error("update_write", "新版保存失败。"))?;
            drop(out);
            m.verify(&file)?;
            let dir = dir.keep();
            *self.downloaded.lock().unwrap() = Some((dir, m));
            self.status.lock().unwrap().phase = "ready";
            Ok(self.status())
        }
        .await;
        match result {
            Ok(s) => Ok(s),
            Err(e) => self.failed(e),
        }
    }
    pub fn prepare_install(&self, target: &Path) -> Result<PathBuf> {
        let _g = self.enter()?;
        let (dir, m) = self
            .downloaded
            .lock()
            .unwrap()
            .clone()
            .ok_or_else(|| error("update_not_ready", "请先下载并校验新版。"))?;
        m.verify(&dir.join("new.exe"))?;
        let target = target
            .canonicalize()
            .map_err(|_| error("update_write", "无法定位当前启动器。"))?;
        if dir
            .canonicalize()
            .ok()
            .as_ref()
            .and_then(|p| p.parent().map(Path::to_path_buf))
            != Some(
                target
                    .parent()
                    .unwrap()
                    .join("data/updates")
                    .canonicalize()
                    .map_err(|_| error("update_write", "更新目录不匹配。"))?,
            )
        {
            return Err(error("update_write", "更新目录不匹配。"));
        }
        let plan = InstallPlan {
            target: target.clone(),
            old_sha: hash(&target)?,
            manifest: m,
            parent_pid: std::process::id(),
        };
        let path = dir.join("install.json");
        write_json(&path, &plan)?;
        std::fs::copy(&target, dir.join("update-helper.exe"))
            .map_err(|_| error("update_write", "无法准备更新助手。"))?;
        Ok(path)
    }
}
#[derive(Serialize, Deserialize)]
#[serde(deny_unknown_fields)]
pub struct InstallPlan {
    pub target: PathBuf,
    pub old_sha: String,
    pub manifest: Manifest,
    pub parent_pid: u32,
}
fn hash(p: &Path) -> Result<String> {
    std::fs::read(p)
        .map(|b| format!("{:x}", Sha256::digest(b)))
        .map_err(|_| error("update_read", "无法读取启动器文件。"))
}
fn write_json(p: &Path, v: &impl Serialize) -> Result<()> {
    let mut f =
        std::fs::File::create(p).map_err(|_| error("update_write", "无法保存更新状态。"))?;
    f.write_all(&serde_json::to_vec(v).unwrap())
        .and_then(|_| f.sync_all())
        .map_err(|_| error("update_write", "无法保存更新状态。"))
}
pub fn spawn_helper(plan: &Path) -> Result<()> {
    let mut c = std::process::Command::new(plan.parent().unwrap().join("update-helper.exe"));
    c.arg("--apply-max-update").arg(plan);
    #[cfg(windows)]
    {
        use std::os::windows::process::CommandExt;
        c.creation_flags(0x08000000);
    }
    c.spawn()
        .map_err(|_| error("update_apply", "无法启动更新助手，当前版本未修改。"))?;
    Ok(())
}
#[cfg(windows)]
fn wait_parent(pid: u32) -> Result<()> {
    use std::ffi::c_void;
    #[link(name = "kernel32")]
    extern "system" {
        fn OpenProcess(access: u32, inherit: i32, pid: u32) -> *mut c_void;
        fn WaitForSingleObject(h: *mut c_void, ms: u32) -> u32;
        fn CloseHandle(h: *mut c_void) -> i32;
        fn GetLastError() -> u32;
    }
    unsafe {
        let h = OpenProcess(0x00100000, 0, pid);
        if h.is_null() {
            return if GetLastError() == 87 {
                Ok(())
            } else {
                Err(error("update_apply", "无法确认旧启动器退出。"))
            };
        }
        let r = WaitForSingleObject(h, 60000);
        CloseHandle(h);
        if r != 0 {
            return Err(error("update_apply", "旧启动器尚未退出，更新已取消。"));
        }
    }
    Ok(())
}
#[cfg(not(windows))]
fn wait_parent(_: u32) -> Result<()> {
    Err(error("update_apply", "仅支持 Windows 更新。"))
}
/// No shell scripts or caller-supplied commands. Paths are bound to this helper's job directory.
pub fn apply(plan_path: &Path) -> Result<()> {
    let helper = std::env::current_exe()
        .and_then(|p| p.canonicalize())
        .map_err(|_| error("update_apply", "更新助手路径无效。"))?;
    let job = helper.parent().unwrap();
    if helper.file_name().and_then(|s| s.to_str()) != Some("update-helper.exe")
        || plan_path.canonicalize().ok() != Some(job.join("install.json"))
    {
        return Err(error("update_apply", "更新任务路径无效。"));
    }
    let raw = std::fs::read(plan_path).map_err(|_| error("update_apply", "更新任务读取失败。"))?;
    if raw.len() > 32768 {
        return Err(error("update_apply", "更新任务无效。"));
    }
    let plan: InstallPlan =
        serde_json::from_slice(&raw).map_err(|_| error("update_apply", "更新任务无效。"))?;
    Manifest::parse(&serde_json::to_vec(&plan.manifest).unwrap())?;
    if !plan.manifest.newer() || plan.parent_pid == std::process::id() {
        return Err(error("update_apply", "更新版本或进程无效。"));
    }
    let target = plan
        .target
        .canonicalize()
        .map_err(|_| error("update_apply", "当前启动器不存在。"))?;
    if target != plan.target
        || job.parent()
            != Some(
                target
                    .parent()
                    .unwrap()
                    .join("data/updates")
                    .canonicalize()
                    .map_err(|_| error("update_apply", "更新目录无效。"))?
                    .as_path(),
            )
        || hash(&helper)? != plan.old_sha
        || hash(&target)? != plan.old_sha
    {
        return Err(error("update_apply", "启动器已改变，更新取消。"));
    }
    plan.manifest.verify(&job.join("new.exe"))?;
    wait_parent(plan.parent_pid)?;
    if hash(&target)? != plan.old_sha {
        return Err(error("update_apply", "启动器已改变，更新取消。"));
    }
    let receipt = replace_and_restart(
        &target,
        &job.join("new.exe"),
        &job.join("previous.exe"),
        &plan.manifest,
        || restart_and_confirm(&target, job, &plan.manifest.version),
    );
    let _ = write_json(
        &job.join("result.json"),
        &serde_json::json!({"ok":receipt.is_ok(),"version":plan.manifest.version,"error":receipt.as_ref().err()}),
    );
    if receipt.is_err() {
        let _ = std::process::Command::new(&target)
            .current_dir(target.parent().unwrap())
            .spawn();
    }
    receipt
}
fn replace_and_restart(
    target: &Path,
    staged: &Path,
    backup: &Path,
    m: &Manifest,
    restart: impl FnOnce() -> Result<()>,
) -> Result<()> {
    m.verify(staged)?;
    std::fs::rename(target, backup)
        .map_err(|_| error("update_apply", "旧启动器仍被占用，原文件未修改。"))?;
    if std::fs::rename(staged, target).is_err() {
        let _ = std::fs::rename(backup, target);
        return Err(error("update_apply", "新版替换失败，已恢复旧版。"));
    }
    if let Err(e) = m.verify(target).and_then(|_| restart()) {
        let _ = std::fs::rename(target, staged);
        let _ = std::fs::rename(backup, target);
        return Err(e);
    }
    Ok(())
}
#[cfg(test)]
mod tests {
    use super::*;
    fn fixture() -> (Vec<u8>, Manifest) {
        let mut b = vec![0u8; 2048];
        b[..2].copy_from_slice(b"MZ");
        b[60..64].copy_from_slice(&128u32.to_le_bytes());
        b[128..134].copy_from_slice(b"PE\0\0\x64\x86");
        let key: Vec<u8> = "ProductName\0"
            .encode_utf16()
            .flat_map(u16::to_le_bytes)
            .collect();
        let val: Vec<u8> = "MeowLauncher Max\0"
            .encode_utf16()
            .flat_map(u16::to_le_bytes)
            .collect();
        b[768..768 + key.len()].copy_from_slice(&key);
        let i = (768 + key.len() + 3) & !3;
        b[i..i + val.len()].copy_from_slice(&val);
        let marker = b"MEOW-MAX-TAURI:26.3-snapshot-4";
        b[1536..1536 + marker.len()].copy_from_slice(marker);
        let m = Manifest {
            schema: 1,
            product: "MeowLauncher Max".into(),
            engine: "tauri".into(),
            channel: "snapshot".into(),
            version: "26.3-snapshot-4".into(),
            url: format!("{PREFIX}26.3-snapshot-4/MeowLauncher%20Max.exe"),
            sha256: format!("{:x}", Sha256::digest(&b)),
            bytes: b.len() as u64,
            notes: "fixture".into(),
        };
        (b, m)
    }
    #[test]
    fn snapshot_order_and_feed_isolation() {
        assert!(version("26.3-snapshot-10") > version("26.3-snapshot-2"));
        for s in ["26.3-snapshot-02", "26.3.0", "26.3-snapshot-2/../x"] {
            assert!(version(s).is_none());
        }
        let (_, mut m) = fixture();
        assert!(Manifest::parse(&serde_json::to_vec(&m).unwrap())
            .unwrap()
            .newer());
        for field in ["engine", "channel", "url", "product"] {
            let mut v = serde_json::to_value(&m).unwrap();
            v[field] = "electron".into();
            assert!(Manifest::parse(&serde_json::to_vec(&v).unwrap()).is_err());
        }
        m.version = CURRENT.into();
        assert!(!m.newer());
    }
    #[test]
    fn corrupt_download_preserves_installed_file() {
        let d = tempfile::tempdir().unwrap();
        let (mut b, m) = fixture();
        let target = d.path().join("launcher.exe");
        let staged = d.path().join("new.exe");
        std::fs::write(&target, b"original").unwrap();
        b[900] ^= 1;
        std::fs::write(&staged, b).unwrap();
        assert!(replace_and_restart(
            &target,
            &staged,
            &d.path().join("backup.exe"),
            &m,
            || Ok(())
        )
        .is_err());
        assert_eq!(std::fs::read(&target).unwrap(), b"original");
    }
    #[test]
    fn replacement_keeps_backup_and_data() {
        let d = tempfile::tempdir().unwrap();
        let (b, m) = fixture();
        let target = d.path().join("launcher.exe");
        let staged = d.path().join("new.exe");
        let backup = d.path().join("backup.exe");
        std::fs::write(&target, b"original").unwrap();
        std::fs::write(&staged, &b).unwrap();
        std::fs::write(d.path().join("settings.json"), b"settings").unwrap();
        replace_and_restart(&target, &staged, &backup, &m, || Ok(())).unwrap();
        assert_eq!(std::fs::read(target).unwrap(), b);
        assert_eq!(std::fs::read(backup).unwrap(), b"original");
        assert_eq!(
            std::fs::read(d.path().join("settings.json")).unwrap(),
            b"settings"
        );
    }
    #[test]
    fn restart_failure_rolls_back() {
        let d = tempfile::tempdir().unwrap();
        let (b, m) = fixture();
        let target = d.path().join("launcher.exe");
        let staged = d.path().join("new.exe");
        std::fs::write(&target, b"original").unwrap();
        std::fs::write(&staged, b).unwrap();
        assert!(
            replace_and_restart(&target, &staged, &d.path().join("backup.exe"), &m, || Err(
                error("fixture", "fixture")
            ))
            .is_err()
        );
        assert_eq!(std::fs::read(target).unwrap(), b"original");
    }
}

/// The new process confirms native window/tray creation, not just CreateProcess success.
fn restart_and_confirm(target: &Path, job: &Path, expected: &str) -> Result<()> {
    let ack = job.join("started.json");
    let _ = std::fs::remove_file(&ack);
    let mut child = std::process::Command::new(target)
        .arg("--max-update-confirm")
        .arg(job)
        .current_dir(target.parent().unwrap())
        .spawn()
        .map_err(|_| error("update_restart", "新版启动失败，已恢复旧版。"))?;
    let deadline = std::time::Instant::now() + Duration::from_secs(30);
    while std::time::Instant::now() < deadline {
        if let Ok(raw) = std::fs::read(&ack) {
            if raw.len() < 1024 {
                if let Ok(v) = serde_json::from_slice::<serde_json::Value>(&raw) {
                    if v.get("version").and_then(|s| s.as_str()) == Some(expected)
                        && v.get("pid").and_then(|s| s.as_u64()) == Some(child.id() as u64)
                    {
                        return Ok(());
                    }
                }
            }
        }
        if child.try_wait().ok().flatten().is_some() {
            break;
        }
        std::thread::sleep(Duration::from_millis(100));
    }
    let _ = child.kill();
    let _ = child.wait();
    Err(error(
        "update_restart",
        "新版未能正常创建窗口，已恢复旧版。",
    ))
}
pub fn confirm_startup() -> Result<()> {
    let args: Vec<_> = std::env::args().collect();
    if args.get(1).map(String::as_str) != Some("--max-update-confirm") {
        return Ok(());
    }
    let target = std::env::current_exe()
        .and_then(|p| p.canonicalize())
        .map_err(|_| error("update_apply", "无法确认新版位置。"))?;
    let job = PathBuf::from(
        args.get(2)
            .ok_or_else(|| error("update_apply", "更新确认目录缺失。"))?,
    )
    .canonicalize()
    .map_err(|_| error("update_apply", "更新确认目录无效。"))?;
    if job.parent()
        != Some(
            target
                .parent()
                .unwrap()
                .join("data/updates")
                .canonicalize()
                .map_err(|_| error("update_apply", "更新目录无效。"))?
                .as_path(),
        )
    {
        return Err(error("update_apply", "更新确认目录不匹配。"));
    }
    write_json(
        &job.join("started.json"),
        &serde_json::json!({"version":CURRENT,"pid":std::process::id()}),
    )
}
