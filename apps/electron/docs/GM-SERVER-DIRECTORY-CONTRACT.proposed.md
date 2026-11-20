# GM 区服目录客户端契约（PROPOSED，未确认、未部署）

> 状态：**提议稿**。这份文件只描述启动器已经实现的客户端边界，不代表任何端点、部署或 schema 已上线。
> 需要 GM / 服务端负责人（chat `01a1c9d6-743e-73c1-a446-f41c45782ec6`）确认后才能填入源配置并构建。
> 未确认前启动器使用内置目录快照；快照缺失或无效时 fail-closed（`directory_not_configured`）。

## 1. 启动器侧的固定项（不可由玩家修改）

构建期支持两个只读、打包进应用的文件（都不读取用户数据目录）：

- `dist/main/server-directory.source.json`：远程 GM 目录源（优先）。
- `dist/main/server-directory.seed.json`：GM 发布时随启动器打包的目录快照（仅在没有远程源时使用）。

源配置格式（`src/server-directory.source.json`，可选）：

```json
{"schemaVersion":1,"host":"<trusted-host>","path":"/<path>","url":"https://<trusted-host>/<path>"}
```

- 仅 `https`；`host`/`path` 固定，URL 必须严格等于 `https://host+path`（无端口/凭据/query/hash）。
- 请求：`GET`，无 body、无 cookie、无 OO/账号/票据；`Accept: application/json`、`Accept-Encoding: identity`、
  `User-Agent: Mrad-Launcher/server-directory`；超时 8 s；**不跟随重定向**；响应 ≤ 64 KiB。
- 失败 fail-closed；不会回退到 `meow-server.json`、玩家输入或更旧的本地文件。
- 只有配置了远程源时才会请求网络；没有远程源时只使用打包的 seed 快照（不允许玩家覆盖）。

## 2. 目录文档 schema（提议）

```json
{
  "protocol": "mrad-server-directory-v1",
  "schemaVersion": 1,
  "revision": "opaque-1..128",
  "issuedAt": "2026-11-16T00:00:00.000Z",
  "regions": [
    {"id": 1, "name": "喵拉德", "servers": [
      {"id": 1, "name": "格兰之森", "host": "", "port": null, "enabled": false},
      {"id": 5, "name": "西海岸", "host": "127.0.0.1", "port": 7000, "enabled": true},
      {"id": 6, "name": "天空之城", "host": "115.29.228.121", "port": 7000, "enabled": true}
    ]},
    {"id": 2, "name": "天界", "servers": [{"id": 2, "name": "根特", "host": "", "port": null, "enabled": false}]},
    {"id": 3, "name": "魔界", "servers": [{"id": 3, "name": "哈林", "host": "", "port": null, "enabled": false}]},
    {"id": 4, "name": "神界", "servers": [{"id": 4, "name": "雾岚", "host": "", "port": null, "enabled": false}]}
  ]
}
```

校验规则（实现已按此执行）：

- 字段严格白名单；`protocol`/`schemaVersion` 精确匹配；`revision` 为不透明字符串；`issuedAt` 可解析。
- 4 个大区、6 个服务器的 id/name 是客户端协议的一部分，不可改（身份探测依赖 realm/server 名）。
- **host 在每个 server 条目上**（同一大区的服务器可以指向不同主机）。
- `enabled:false` 表示停用：host/port 会被规范化为空并忽略；`enabled:true` 必须同时有合法 host + port，
  否则整份目录判为无效（不会"部分采用"）。
- `host` 只接受域名或 IPv4；`port` 为 1–65535 整数。

## 3. 当前内置快照（2026-11-16，`src/server-directory.seed.json`）

| 大区 | 服务器 | 角色 | host | port | enabled |
|---|---|---|---|---|---|
| 喵拉德 | 格兰之森 | 正式服 | 待提供（正式服地址未给） | 待提供 | false |
| 喵拉德 | 西海岸 | Windows 本地测试 | 127.0.0.1 | 7000 | true |
| 喵拉德 | 天空之城 | Linux 端测试 | 115.29.228.121 | 7000 | true |
| 天界/魔界/神界 | 根特/哈林/雾岚 | 保留占位 | — | — | false |

说明：测试服端口 7000 取自 Max 服务端 `Config/server.json` 的 `httpPort: 7000`（`/api/health` 探测使用该 HTTP 端口）。
正式服（格兰之森）地址与端口尚未提供，保持停用；填入后即可启用。

## 4. 启动器行为

- 打开"服务器状态"、以及"开始游戏"前刷新目录；远程目录内存 TTL 10 分钟；seed 快照不因 TTL 失效。
- 远程刷新失败时保留上次成功目录仅用于展示，标记 stale；stale 时拒绝连接检查与开始游戏。
- 玩家只能选择大区/服务器并检查连接；没有任何地址/端口写入口（`meowServer:save` 固定拒绝）。
- 选中的 Core 启动端点只来自当前目录；停用/未开放服务器无法开始游戏。
- 与官方启动器一致：不可用服务器在服务端列表显示为**维护（灰色，`TnFlagUnavailable`）**；选择时提示
  「当前服务器处于维护状态，请选择其他服务器」；开始游戏返回 `maple_under_maintenance`，只显示普通提示，
  不出现"立即修复"。已配置但连不上的服务器同样返回 `maple_under_maintenance`（文案带具体连接原因），
  不弹启动器修复；目录本身不可用时返回 `get_maple_list_failed`，同样不弹修复。

## 5. 仍需服务端负责人确认

1. **可信 origin**：实际域名 + 路径（以及是否允许非 443 端口——当前实现不接受）。
2. **schema**：第 2 节字段/semantics 是否接受；`revision` 的递增/回滚语义。
3. **交付方式**：远程目录是否启用、缓存/ETag/Last-Modified、限流策略。
4. **鉴权**：建议只读公开、无需凭据；若要求签名，需固定公钥/算法（当前**未**实现签名校验）。
5. **停用表达**：`enabled:false` 与端口关闭哪个是权威；GM 后台如何生成/发布目录。
6. **正式服地址/端口**：格兰之森（正式服）的 host/port 尚未提供。

## 6. 未做（明确边界）

- 未部署任何端点，未臆造 URL。
- 未构建安装器、未安装到 `C:/Game/Mrad/26.1-snapshot-2`、未启动或修改游戏进程。
- 未修改玩家数据。

## 7. 服务端 health 探针的 realm 约束（2026-11-18 定稿）

- 区域显示名已由 `阿拉德` 改为 `喵拉德`（`server-directory.mjs`、seed `seed-20261118-1`、
  `official-oo-main` 的 `zoneName`）。
- 启动器探针 `probeServer` 会把 `/api/health` 返回的 `realm` 与选中的 `zoneName` **严格字符串比对**，
  不一致即判定「服务端身份不匹配」并阻止开始游戏。
- 因此服务端实现 `mrad-service-probe-v1` health 时必须返回 `realm: "喵拉德"`（区域 1），
  不接受"只改显示、服务端仍返回旧名"的双口径方案。
- 当前 S 侧还没有 health 端点，此约束待 S 实现时落实；不影响启动器 GUI 显示。
