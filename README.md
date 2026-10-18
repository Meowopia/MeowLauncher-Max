# MeowLauncher Max

Meowopia 自定义版 Windows 游戏启动器。作者：**zkonikishi**。

官网：https://mrad.meowopia.com

## 分支

- `main`：自定义版维护入口及既有定制层资料。
- `Tauri`：保留自定义版Rust / Tauri实现，含私有定制资料；不用于公开通用发行。
- `tencent`：官方启动器1.0.0.34提取的121项静态文本参考代码；不是腾讯完整原始工程，不含原生源码、游戏客户端及账号缓存。

通用版 **MeowLauncher Beta** 维护于 https://github.com/zkonikishi/MeowLauncher ，该项目也是Beta的官网入口。两版各自的Tauri分支不得混用。

## 开发版本

共同新版目标：**MeowLauncher Max · 26.3-snapshot-1**，尚未发布。

版本顺序：`26.3-snapshot-1` → `26.3-pre-1` → `26.3-rc-1` → `26.3`，正式补丁如`26.3.1`。产品后缀与阶段分开，历史版本记录不改写。

## 保留与构建

Tauri源码及本地完整备份须保留，不得因新框架开发删除。本仓库既有`legacy/`源码归档、`overlays/`定制层和`releases/`历史资料保留。历史overlay必须应用到其匹配的通用版快照；不可直接套用Electron主线。Tauri分支源码导入不包含依赖缓存、编译产物、运行数据库和私钥，大资源以本地完整备份为准。

Beta/Max新框架共用工作尚未完成；官方原生组件ABI、依赖及115US兼容性仍待核验。静态参考不代表已完成运行兼容或再分发授权，多开保持暂停，不自动部署生产。

腾讯相关代码、游戏素材和商标归原权利人；所有解释权归腾讯。此备注不代表官方授权。不得上传玩家账号数据或认证私钥。
