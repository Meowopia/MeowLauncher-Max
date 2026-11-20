# MeowLauncher Max

当前 Electron 启动器接替旧 MeowLauncher 的 Electron 实现。此目录是新的 Electron 构建入口。`apps/launcher` 下的 Tauri 构建属于独立开发线。

在本目录运行 `npm ci` 安装构建依赖。在新检出中，从有权使用的本机 1.0.0.36 安装目录导入并生成构建基线：

```powershell
node tools/import-official.mjs "E:/Game/Tencent Game/DNF/1.0.0.36" vendor/official-1.0.0.36-intake
node tools/stage-official-direct.mjs
```

准备本机 NSIS 和安装器资源后，构建完整安装包：

```powershell
node tools/patch-official-oo.mjs
$env:MRAD_BUILD_POWERSHELL=(Get-Process -Id $PID).Path
node tools/build-official-direct.mjs --next
node tools/build-repair-package.mjs vendor/next-delivery/26.1-snapshot-8 releases/next/MeowLauncher-Max-26.1-snapshot-8-Repair.zip
node tools/build-installer.mjs --next
```

构建使用本机已有的合法运行资源。`vendor/`、安装包、运行数据与私人诊断输出保留在本机。Windows 安装目录与旧版安装记录兼容，账户、选服和游戏设置继续使用共享 `AppData`。
