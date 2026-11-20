# MeowLauncher Max

MeowLauncher Max 是当前维护的 Windows Electron 启动器，原名 **Mrad Launcher**。它接替了旧 MeowLauncher 的 Electron 实现，入口位于 [`apps/electron`](apps/electron/README.md)。

## 当前版本

| 项目 | 状态 |
| --- | --- |
| 启动器 | `26.1-snapshot-8`，已在本机完成安装验证 |
| 登录 | 支持 OO 账号和邮箱登录启动器 |
| 游戏资源 | 提供定位已有游戏、检查更新和修复入口，更新时显示进度 |
| 区服 | 支持 GM 目录下发，当前内置目录只显示喵拉德 |
| 进服 | 仍需通过 OO 游戏授权、换票和 Mrad Core 客户端入口的联调验收 |

## 开发

从 [Electron 构建说明](apps/electron/README.md) 开始。该分支保存源码与项目图标。构建所需的第三方运行资源和安装器输入由本机准备。

当前更新沿用现有 Windows 安装路径和共享 `AppData`，账号、选服和游戏目录设置可继续使用。

- 旧 Electron 实现可从[历史提交](https://github.com/Meowopia/MeowLauncher-Max/tree/b7e5e5a944f583d6dedfde657e8b84cb522a8ada)查看。
- Tauri 继续在 [`Tauri` 分支](https://github.com/Meowopia/MeowLauncher-Max/tree/Tauri)维护。
