# MeowLauncher Max（Meowopia 定制版，私有）

本仓库只放 **MeowLauncher Max 定制层**：定制版文档、发布验证记录、构建说明与脱敏前源码覆盖集。

启动器完整源码与普通版（通用版）在公开仓 [`zkonikishi/MeowLauncher`](https://github.com/zkonikishi/MeowLauncher)。
两个版本是**同一份源码**，在编译期通过 `MEOW_LAUNCHER_EDITION` 区分，运行时不可切换：

| 产品 | 编译开关 | 仓库 |
| --- | --- | --- |
| MeowLauncher 普通版（通用版） | `-Edition sponsor` | 公开仓 |
| **MeowLauncher Max（本仓）** | `-Edition meowopia-custom` | 本私有仓（源码同公开仓） |

GM 管理工具套件（MeowGM 管理器 / 管理后台 / 网关服务）已拆分为独立公开项目
[`zkonikishi/MeowGM`](https://github.com/zkonikishi/MeowGM)，本仓不再包含 GM 组件。

## 构建 Max 定制版

```powershell
git clone https://github.com/zkonikishi/MeowLauncher.git
cd MeowLauncher
pwsh -File <path-to-this-repo>\overlays\apply-overlay.ps1 -Target .
pwsh -File tools\build.ps1 -Edition meowopia-custom -ReleaseName 0.7.1-max-online
```

公开仓是脱敏版本（真实端点已替换为 `launcher.invalid` / `203.0.113.10` 占位符）。
`overlays/upstream-files/` 保存脱敏前的 18 个源文件（真实端点、真实证书 fixture、内部探针示例），
`overlays/apply-overlay.ps1` 用它们**字节级覆盖**克隆中的同名文件，不依赖补丁上下文，因此不受
行尾（CRLF/LF）影响。

- `overlays/upstream-files/` 与 `overlays/apply-overlay.ps1` 属于私有定制层，**绝不可提交到公开仓或以任何形式公开**。
- 公开仓对应文件变更后需重新生成覆盖集：克隆公开仓 → 用脱敏前源码覆盖同名路径（仅 `packages`、`apps/launcher`、`adapters`）
  → `git diff --name-status` 取实际差异文件，复制到 `overlays/upstream-files/` 对应相对路径。
- 生成 Max 发行包前，可把本仓 `docs/使用说明.txt` 复制到克隆的 `docs/` 下
  （`tools/build.ps1` 的定制版分支会尝试复制该说明；缺失时跳过）。

产物：`releases\<ReleaseName>\MeowLauncher Max.exe`（约 70 MB），不提交到本仓库。
发布时把 EXE 与 `verification.json` 一起上传到本仓 Releases（私有仓库的 Release 资产仅成员可见）。

## 目录

```
docs/             定制版文档
  使用说明.txt             玩家使用说明（Max 定制版）
  品牌素材.txt             现代版/复古版图标与品牌素材来源
  115CN环回桥.txt          115CN 环回桥方案（--cn115-bridge）
  多开实例合同候选.txt      同机多开实例合同
  通用多人预览启动候选.txt   通用多人预览启动候选
  通用版账号扩展设计.txt     通用版账号体系扩展设计
  花枝6系网关与管理器核对.txt 花枝 6 系网关/管理器核对
  S4A21适配基准.txt        86s4a21 客户端适配基准
  cn115-bridge.example.json 环回桥配置示例
releases/<版本>/  已发布版本的 verification.json、测试日志与玩家使用说明（不含 EXE 本体）
overlays/upstream-files/   脱敏前源码覆盖集（真实端点/证书 fixture/探针示例；私有，勿外传）
overlays/apply-overlay.ps1 把覆盖集应用到公开仓克隆的脚本
```

## 版本记录

| 版本 | 日期 | 说明 |
| --- | --- | --- |
| 0.7.1-max-online-r9 | 2026-10-16 | 线上 115US 通道定制构建 |
| 0.7.1-max-cn115-r1 | 2026-10-17 | 115CN 环回桥定制构建 |

## 注意

- 本仓库包含 Meowopia 定制端点（arad.meowopia.com、115US 香港服务器）与内部设计文档，**保持私有**。
- 不要把这些内容同步进公开仓；公开仓按“普通版/通用版”定位维护。
- Max 构建依赖：Rust stable（MSVC）、Node.js ≥ 20（测试）、WebView2 Runtime（运行期）。
