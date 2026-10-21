// Official lobby agreement links. The installed official client keeps the exact
// titles/URLs in `%APPDATA%\client(1.0.0.34)\confs.db` → `params.SetupProtocol`
// (verified round 27 on the live 1.0.0.34 client):
//   游戏许可及服务协议   http://speed.qq.com/service/license.html
//   隐私保护指引         http://game.qq.com/privacy_guide.shtml
//   儿童隐私保护指引     http://game.qq.com/privacy_guide_children.shtml
//   第三方信息共享清单   https://speed.qq.com/home/xinxigongxiang.html
// The official `Nr` row renders `我已阅读并同意` + each title (no 《》), separated
// by `、`; clicking a title opens the browser window. This demo build never
// touches the network, so every link opens a local data: page with the same
// title and a placeholder body (documented deviation, no official text copied).
export const agreementPage = (title, body) =>
  `data:text/html;charset=utf-8,${encodeURIComponent(
    `<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><title>${title}</title><style>body{background:#141414;color:#e6e6e6;font-family:'Microsoft YaHei','PingFang SC',sans-serif;padding:48px;line-height:1.9}h1{font-size:22px;color:#ffb84d}p{font-size:14px;color:#c9c9cf}</style></head><body><h1>${title}</h1><p>${body}</p><p>本页面为本地演示占位内容，不包含任何官方协议原文。</p></body></html>`,
  )}`;

export const AGREEMENTS = [
  {
    title: '游戏许可及服务协议',
    officialUrl: 'http://speed.qq.com/service/license.html',
    url: agreementPage('游戏许可及服务协议', '本启动器为界面复刻演示项目，不加载、不执行任何官方客户端代码或服务。'),
  },
  {
    title: '隐私保护指引',
    officialUrl: 'http://game.qq.com/privacy_guide.shtml',
    url: agreementPage('隐私保护指引', '本项目仅在本地保存界面设置（协议勾选、工具箱排序等），不上传任何个人数据。'),
  },
  {
    title: '儿童隐私保护指引',
    officialUrl: 'http://game.qq.com/privacy_guide_children.shtml',
    url: agreementPage('儿童隐私保护指引', '本项目不面向未成年人提供服务，也不收集任何个人信息。'),
  },
  {
    title: '第三方信息共享清单',
    officialUrl: 'https://speed.qq.com/home/xinxigongxiang.html',
    url: agreementPage('第三方信息共享清单', '本项目不接入任何第三方 SDK，不与第三方共享任何信息。'),
  },
];
