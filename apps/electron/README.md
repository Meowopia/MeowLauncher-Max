# MeowLauncher Max / Electron

这是 MeowLauncher Max 的维护入口，接替旧 MeowLauncher Electron。当前开发版本为 `26.1-snapshot-8`。

## 准备构建

在 `apps/electron` 目录使用 Node.js 和 npm。以下导入和初始化命令只需在新检出或缺少构建基线时执行：

```powershell
npm ci
node tools/import-official.mjs "E:/Game/Tencent Game/DNF/1.0.0.36" vendor/official-1.0.0.36-intake
node tools/stage-official-direct.mjs
```

导入路径指向本机有权使用的 `1.0.0.36` 安装。打包时也会检查这个运行库来源。

## 构建并验证

准备本机 NSIS 工具和安装器资源后执行：

```powershell
node tools/patch-official-oo.mjs
npm test
$env:MRAD_BUILD_POWERSHELL=(Get-Process -Id $PID).Path
node tools/build-official-direct.mjs --next
node tools/build-repair-package.mjs vendor/next-delivery/26.1-snapshot-8 releases/next/MeowLauncher-Max-26.1-snapshot-8-Repair.zip
node tools/build-installer.mjs --next
```

安装包、修复包和更新清单生成在 `releases/next`。版本来源为 [`src/product-version.mjs`](src/product-version.mjs)。

Windows 默认使用 `C:\Game\Mrad\Mrad Launcher` 作为程序目录，保留旧路径是为了让升级、回退和快捷方式继续可用。共享设置位于 `C:\Game\Mrad\AppData`，Mrad Client 和 Mrad Core 分别使用各自的目录。第三方资源、安装包、账号数据与日志留在本机。
