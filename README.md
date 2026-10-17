# MeowLauncher Max（Meowopia 定制版，私有）

本仓库只放 **MeowLauncher Max 定制层**：定制版文档、发布验证记录，以及脱敏前源码归档与端点覆盖集。
启动器本身不再在本仓开发：公开主线已迁到 [`zkonikishi/MeowLauncher`](https://github.com/zkonikishi/MeowLauncher)（26.X 主线，Electron + React，115 版本启动器）。

| 线路 | 状态 | 源码位置 |
| --- | --- | --- |
| **26.X 主线**（Electron + React，26.1.0 Beta） | 开发中 | 公开仓 `zkonikishi/MeowLauncher` |
| **0.7.x 历史线**（Rust + Tauri，Max 定制版基于此） | 归档，仅维护既有构建 | 本仓 `legacy/meowlauncher-0.7.1-src.zip` |

GM 管理工具套件（MeowGM 管理器 / 管理后台 / 网关服务）在独立公开项目
[`zkonikishi/MeowGM`](https://github.com/zkonikishi/MeowGM)，本仓不再包含 GM 组件。

## 构建 Max 定制版（0.7.x 历史线）

前置：Windows 10/11 x64、Rust stable（MSVC 工具链）、Node.js ≥ 20、WebView2 Runtime。

```powershell
Expand-Archive legacy\meowlauncher-0.7.1-src.zip -DestinationPath .\build-0.7.1
pwsh -File overlays\apply-overlay.ps1 -Target .\build-0.7.1
cd build-0.7.1
pwsh -File tools\build.ps1 -Edition meowopia-custom -ReleaseName 0.7.1-max-online
```

归档源码是脱敏版本（真实端点已替换为 `launcher.invalid` / `203.0.113.10` 占位符）。
`overlays/upstream-files/` 保存脱敏前的 18 个源文件（真实端点、真实证书 fixture、内部探针示例），
`overlays/apply-overlay.ps1` 用它们**字节级覆盖**目标目录中的同名文件，不依赖补丁上下文，因此不受
行尾（CRLF/LF）影响；运行后会做一次 sanity check（`max_production.rs` 必须含真实端点）。

- `overlays/upstream-files/`、`legacy/` 与 `docs/` 属于私有定制层，**绝不可提交到公开仓或以任何形式公开**。
- 归档源码变更后需重新生成覆盖集：解压归档 → 用脱敏前源码覆盖同名路径（仅 `packages`、`apps/launcher`、`adapters`）
  → `git diff --name-status` 取实际差异文件，复制到 `overlays/upstream-files/` 对应相对路径。
- 生成 Max 发行包前，可把本仓 `docs/使用说明.txt` 复制到源码目录的 `docs/` 下
  （`tools/build.ps1` 的定制版分支会尝试复制该说明；缺失时跳过）。

产物：`releases\<ReleaseName>\MeowLauncher Max.exe`（约 70 MB），不提交到本仓库。
发布时把 EXE 与 `verification.json` 一起上传到本仓 Releases（私有仓库的 Release 资产仅成员可见）。

## 目录

```
legacy/meowlauncher-0.7.1-src.zip  0.7.x（Rust + Tauri）脱敏源码归档（195 文件）
overlays/upstream-files/           脱敏前源码覆盖集（真实端点/证书 fixture/探针示例；私有，勿外传）
overlays/apply-overlay.ps1         把覆盖集应用到归档解压目录的脚本（-Target / -DryRun）
docs/                              定制版文档
  使用说明.txt             玩家使用说明（Max 定制版）
  品牌素材.txt             图标与品牌素材来源
  115CN环回桥.txt          115CN 环回桥方案（--cn115-bridge）
  多开实例合同候选.txt      同机多开实例合同
  通用多人预览启动候选.txt   通用多人预览启动候选
  通用版账号扩展设计.txt     账号体系扩展设计（历史设计稿）
  花枝6系网关与管理器核对.txt 花枝 6 系网关/管理器核对
  cn115-bridge.example.json 环回桥配置示例
releases/<版本>/                   已发布版本的 verification.json、测试日志与玩家使用说明（不含 EXE 本体）
```

## 版本记录

| 版本 | 日期 | 说明 |
| --- | --- | --- |
| 0.7.1-max-online-r9 | 2026-10-16 | 线上 115US 通道定制构建 |
| 0.7.1-max-cn115-r1 | 2026-10-17 | 115CN 环回桥定制构建 |

## 注意

- 本仓库包含 Meowopia 定制端点（`arad.meowopia.com`、115US 香港服务器）与内部设计文档，**保持私有**。
- 不要把这些内容同步进公开仓。
- Max 构建依赖：Rust stable（MSVC）、Node.js ≥ 20（测试）、WebView2 Runtime（运行期）。