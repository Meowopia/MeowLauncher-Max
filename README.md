# MeowLauncher Max / Tauri

作者：zkonikishi。此开发线仅归档至 Meowopia 的私有 MeowLauncher-Max 仓库。

当前唯一保留的启动器开发实现为 Tauri。`shared/official-ui/` 保存既有自研 React 外壳，`packages/launcher-core/src/launch_contract.rs` 和 `account_provider.rs` 保存同版本的共享准入合同；不再依赖旁边的 Beta/Electron、Beta/Tauri 开发目录。

先在 `shared/official-ui/` 安装 package-lock.json 对应的 npm 依赖，再执行 `node tools/build-official-ui.mjs` 生成前端。Rust 构建入口为 `apps/launcher/src-tauri`，使用 `MEOW_LAUNCHER_EDITION=meowopia-custom`。现有工作区还保留独立管理器，不代表本次归档修改或发布了管理器。

游戏美术、字体、视频、受保护运行组件和用户数据不随源码上传；编译完整应用仍需提供有权使用、满足固定校验的本地资源。不得为缺失资源关闭校验。此限制与本机已有完整开发资源是两回事。

2026-10-21 候选增量包括整画布分辨率缩放和原生退出诊断。缩放覆盖按实际宽高计算的 1080P 至 16K 及超宽屏；4K 原生窗口已测，其他极端分辨率为计算/隔离渲染验证。退出诊断源码已经 Rust 类型检查、9 项状态回归、43 项隔离界面检查及投影单测验证，尚未生成新的玩家 EXE 或公开更新。现有 snapshot-3 更新源没有替换同版本内容。

普通场景同样存在的客户端 `0xC0000374` 堆损坏尚未解决。本源码归档不等于稳定可玩或完整进服验收。保留既有协议、认证、客户端/宿主固定校验和隔离边界，不在此收尾中增加新功能。

历史共享来源声明保留在 `shared/BETA-SOURCE-NOTICE.txt`；第三方依赖遵循各自许可证。游戏及上游素材的权利不由此归档授予。
