import React, { useCallback, useEffect, useState } from 'react';
import { api } from '../api.js';
import HelperWindow from './HelperWindow.jsx';
import SystemSettingsWindow from './SystemSettingsWindow.jsx';
import GameMigrationWindow from './GameMigrationWindow.jsx';

/**
 * Official launcher "common.html" family windows (frameless):
 * - faq            帮助反馈    900x680
 * - message-center 消息中心    900x680
 * - feedback       问题反馈    720x750
 * Layout and strings follow the official common-window chunks; content is local.
 */

const WINDOW_META = {
  faq: { title: '帮助反馈', width: 900, height: 680 },
  'message-center': { title: '消息中心', width: 900, height: 680 },
  feedback: { title: '问题反馈', width: 720, height: 750 },
  'sub-account': { title: '绑定小号', width: 720, height: 438 },
  'cloud-game-wechat-scan': { title: '云游戏扫码', width: 460, height: 540 },
  helper: { title: '辅助设置', width: 900, height: 680 },
  'system-settings': { title: '系统设置', width: 900, height: 680 },
  'game-migration': { title: '游戏迁移', width: 720, height: 438 },
};

const FAQ_GROUPS = [
  {
    key: 'login',
    label: '账号与登录',
    items: [
      { title: '支持哪些登录方式？', detail: '当前版本提供 QQ 登录与微信登录两种本地演示入口；真实账号体系接入后会沿用官方账号 SDK 的登录流程。' },
      { title: '登录后提示「演示登录成功」是什么意思？', detail: '这是本地演示模式的提示：启动器不会连接腾讯官方服务器，只在本机建立演示会话，方便验证大厅与启动链功能。' },
      { title: '如何切换账号？', detail: '在大厅底部点击「退出登录」即可回到登录页，重新选择登录方式。' },
    ],
  },
  {
    key: 'install',
    label: '安装与更新',
    items: [
      { title: '提示「未配置更新清单地址」怎么办？', detail: '打开「设置 → 下载设置」，填写更新清单（manifest.json）的地址；随后即可在启动器内安装、更新与修复游戏。' },
      { title: '安装路径如何选择？', detail: '点击「设置 → 基础设置 → 游戏目录 → 选择目录」，或在安装窗口展开「自定义安装」更换路径。官方安装器默认目录为 Program Files\\DNF，本启动器为避免 UAC 提权默认放在程序目录旁的 DNF 文件夹。' },
      { title: '更新失败如何重试？', detail: '打开「设置 → 游戏修复」点击「立即修复」，启动器会重新校验并补齐缺失文件。' },
    ],
  },
  {
    key: 'launch',
    label: '启动与游戏',
    items: [
      { title: '点击「开始游戏」没有反应？', detail: '请确认已在设置中选择游戏目录与可执行文件，且版本列表中存在已安装版本；详细原因可查看「日志」。' },
      { title: '游戏中关闭启动器会影响游戏吗？', detail: '不会。启动游戏后关闭启动器，游戏进程会继续运行（与官方启动器行为一致）。' },
      { title: '如何结束游戏？', detail: '大厅右下角按钮进入「游戏中」状态后，点击其下方的「结束游戏」即可正常关闭游戏进程。' },
    ],
  },
  {
    key: 'display',
    label: '界面与显示',
    items: [
      { title: '界面显示不完整或位置偏移？', detail: '启动器按 1600×910 设计，在高 DPI 或小屏幕下会自动缩放并保持最小可用尺寸；如仍异常请尝试在系统中调整缩放比例后重启启动器。' },
      { title: '公告与活动内容从哪里来？', detail: '当前版本使用内置演示公告，不会联网；后续接入官方内容接口后会展示官方公告与活动。' },
    ],
  },
];

const FAQ_TABS = FAQ_GROUPS.map((g) => ({ key: g.key, label: g.label }));

function loadFeedback() {
  try {
    const raw = window.localStorage.getItem('meow.feedback');
    const list = raw ? JSON.parse(raw) : [];
    return Array.isArray(list) ? list : [];
  } catch {
    return [];
  }
}

function saveFeedback(list) {
  try {
    window.localStorage.setItem('meow.feedback', JSON.stringify(list));
  } catch {
    /* storage unavailable: keep in-memory only */
  }
}

const SYSTEM_NOTICES = [
  { id: 'notice-1', title: '欢迎使用 MeowLauncher Beta · 26.3-snapshot-1', time: '2026-10-17 15:00', content: '本版本完成官方登录页、大厅页、设置页、安装器界面复刻，并对齐官方启动链（game:* 事件与 --game-path/--auto-install-game 参数）。', game: 'MeowLauncher' },
  { id: 'notice-2', title: '本地演示模式说明', time: '2026-10-17 15:00', content: '启动器不会连接任何官方服务器，公告、活动与账号均为本地演示数据；请勿在公开环境使用官方素材。', game: 'MeowLauncher' },
];

function formatTime(value) {
  if (!value) return '';
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return value;
  const pad = (n) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

export default function CommonWindow({ type }) {
  const meta = WINDOW_META[type] || WINDOW_META.faq;
  const [toast, setToast] = useState('');
  const notify = useCallback((text) => {
    setToast(text);
    window.clearTimeout(notify.timer);
    notify.timer = window.setTimeout(() => setToast(''), 2400);
  }, []);

  useEffect(() => {
    document.title = `${meta.title} · MeowLauncher`;
  }, [meta.title]);

  const onClose = useCallback(() => api.window.close(), []);
  const onMinimize = useCallback(() => api.window.minimize(), []);
  const openCommon = useCallback(
    (nextType) => {
      api.window.openCommon(nextType).catch(() => notify('窗口打开失败，请稍后重试'));
    },
    [notify],
  );

  return (
    <div className={`cmn-root is-${type}`} style={{ width: meta.width, height: meta.height }}>
      <div className="cmn-bg" aria-hidden />
      <header className="cmn-titlebar">
        <span className="cmn-title">{meta.title}</span>
        <div className="cmn-win-actions">
          <button type="button" className="cmn-win-btn is-min" title="最小化" aria-label="最小化" onClick={onMinimize} />
          <button type="button" className="cmn-win-btn is-close" title="关闭" aria-label="关闭" onClick={onClose} />
        </div>
      </header>
      {type === 'faq' && <FaqPanel onFeedback={() => openCommon('feedback')} />}
      {type === 'message-center' && <MessageCenterPanel notify={notify} />}
      {type === 'feedback' && <FeedbackPanel notify={notify} />}
      {type === 'sub-account' && <SubAccountPanel notify={notify} />}
      {type === 'cloud-game-wechat-scan' && <CloudGameScanPanel />}
      {type === 'helper' && <HelperWindow notify={notify} openCommon={openCommon} />}
      {type === 'system-settings' && <SystemSettingsWindow notify={notify} />}
      {type === 'game-migration' && <GameMigrationWindow notify={notify} />}
      {toast ? <div className="cmn-toast">{toast}</div> : null}
    </div>
  );
}

function FaqPanel({ onFeedback }) {
  const [active, setActive] = useState(FAQ_TABS[0].key);
  const [detail, setDetail] = useState(null);
  const group = FAQ_GROUPS.find((g) => g.key === active) || FAQ_GROUPS[0];

  return (
    <div className="cmn-content faq-body">
      <nav className="cmn-nav">
        {FAQ_TABS.map((tab) => (
          <button
            key={tab.key}
            type="button"
            className={`cmn-nav-btn${tab.key === active ? ' is-active' : ''}`}
            onClick={() => {
              setActive(tab.key);
              setDetail(null);
            }}
          >
            {tab.label}
          </button>
        ))}
      </nav>
      <section className="cmn-panel faq-panel">
        {detail ? (
          <div className="faq-detail">
            <button type="button" className="faq-back" onClick={() => setDetail(null)}>
              返回
            </button>
            <h2 className="faq-detail-title">{detail.title}</h2>
            <div className="faq-detail-content">{detail.detail}</div>
            <div className="faq-detail-footer">
              <span>若问题尚未解决，点击下方「我要反馈」，我们会持续跟进</span>
              <button type="button" className="cmn-primary" onClick={onFeedback}>
                我要反馈
              </button>
            </div>
          </div>
        ) : (
          <>
            <h2 className="cmn-panel-title">{group.label}</h2>
            <ul className="faq-list">
              {group.items.map((item) => (
                <li key={item.title}>
                  <button type="button" className="faq-item" onClick={() => setDetail(item)}>
                    <span>{item.title}</span>
                    <i className="faq-arrow" aria-hidden />
                  </button>
                </li>
              ))}
            </ul>
            <div className="faq-footer">
              <span>没有找到答案？</span>
              <button type="button" className="cmn-ghost" onClick={onFeedback}>
                我要反馈
              </button>
            </div>
          </>
        )}
      </section>
    </div>
  );
}

function MessageCenterPanel({ notify }) {
  const [tab, setTab] = useState('system');
  const [feedbackList, setFeedbackList] = useState(() => loadFeedback());
  const [openId, setOpenId] = useState('');

  useEffect(() => {
    if (tab === 'feedback') setFeedbackList(loadFeedback());
  }, [tab]);

  const clearFeedback = useCallback(() => {
    if (!feedbackList.length) {
      notify('暂无可清空的反馈');
      return;
    }
    saveFeedback([]);
    setFeedbackList([]);
    notify('已清空本地反馈记录');
  }, [feedbackList.length, notify]);

  return (
    <div className="cmn-content mc-body">
      <div className="mc-tabs">
        <button type="button" className={`mc-tab${tab === 'system' ? ' is-active' : ''}`} onClick={() => setTab('system')}>
          系统通知
        </button>
        <button type="button" className={`mc-tab${tab === 'feedback' ? ' is-active' : ''}`} onClick={() => setTab('feedback')}>
          我的反馈
        </button>
        {tab === 'feedback' ? (
          <button type="button" className="mc-clear" onClick={clearFeedback}>
            清空反馈
          </button>
        ) : null}
      </div>
      <section className="cmn-panel mc-panel">
        {tab === 'system' ? (
          SYSTEM_NOTICES.length ? (
            <ul className="mc-list">
              {SYSTEM_NOTICES.map((item) => (
                <li key={item.id} className={`mc-item${openId === item.id ? ' is-open' : ''}`}>
                  <button type="button" className="mc-item-head" onClick={() => setOpenId((v) => (v === item.id ? '' : item.id))}>
                    <span className="mc-dot" aria-hidden />
                    <span className="mc-item-title">{item.title}</span>
                    <span className="mc-item-time">{item.time}</span>
                  </button>
                  <div className="mc-item-body">
                    <div className="mc-game">{item.game}</div>
                    <p>{item.content}</p>
                  </div>
                </li>
              ))}
            </ul>
          ) : (
            <div className="mc-empty">暂无消息</div>
          )
        ) : feedbackList.length ? (
          <ul className="mc-list">
            {feedbackList.map((item) => (
              <li key={item.id} className={`mc-item${openId === item.id ? ' is-open' : ''}`}>
                <button type="button" className="mc-item-head" onClick={() => setOpenId((v) => (v === item.id ? '' : item.id))}>
                  <span className="mc-item-title">{item.module} · {item.summary}</span>
                  <span className="mc-item-time">{formatTime(item.createdAt)}</span>
                </button>
                <div className="mc-item-body">
                  <p>{item.detail}</p>
                  {item.contact ? <div className="mc-contact">联系方式：{item.contact}</div> : null}
                </div>
              </li>
            ))}
          </ul>
        ) : (
          <div className="mc-empty">暂无消息</div>
        )}
      </section>
    </div>
  );
}

const FEEDBACK_MODULES = ['安装 / 更新', '启动 / 游戏', '界面 / 显示', '账号 / 登录', '其他问题'];

function FeedbackPanel({ notify }) {
  const [module, setModule] = useState(FEEDBACK_MODULES[0]);
  const [detail, setDetail] = useState('');
  const [contact, setContact] = useState('');
  const [uploaded, setUploaded] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const submit = useCallback(() => {
    const text = detail.trim();
    if (text.length < 5) {
      setError('请填写至少 5 个字的问题描述');
      return;
    }
    setError('');
    const list = loadFeedback();
    list.unshift({
      id: `fb-${Date.now()}`,
      module,
      summary: text.slice(0, 24),
      detail: text,
      contact: contact.trim(),
      createdAt: new Date().toISOString(),
    });
    saveFeedback(list.slice(0, 50));
    setSubmitted(true);
    notify('反馈已提交（本地记录，未联网）');
  }, [contact, detail, module, notify]);

  return (
    <div className="cmn-content fb-body">
      <section className="cmn-panel fb-panel">
        {submitted ? (
          <div className="fb-done">
            <div className="fb-done-icon" aria-hidden />
            <h2>反馈已提交</h2>
            <p>本次反馈仅保存在本机（未联网）。可在「消息中心 → 我的反馈」查看。</p>
            <div className="fb-done-actions">
              <button type="button" className="cmn-ghost" onClick={() => { setSubmitted(false); setDetail(''); setUploaded(false); }}>
                继续反馈
              </button>
              <button
                type="button"
                className="cmn-primary"
                onClick={() => api.window.openCommon('message-center').catch(() => notify('窗口打开失败'))}
              >
                查看我的反馈
              </button>
            </div>
          </div>
        ) : (
          <>
            <h2 className="cmn-panel-title">问题反馈</h2>
            <p className="fb-tip">请尽量详细描述您遇到的问题，并上传问题现场的截图，有助于问题快速处理</p>
            <label className="fb-field">
              <span className="fb-label">问题模块</span>
              <select className="fb-select" value={module} onChange={(e) => setModule(e.target.value)}>
                {FEEDBACK_MODULES.map((m) => (
                  <option key={m} value={m}>
                    {m}
                  </option>
                ))}
              </select>
            </label>
            <label className="fb-field">
              <span className="fb-label">问题描述</span>
              <textarea
                className="fb-textarea"
                placeholder="请输入问题描述（必填）"
                value={detail}
                maxLength={500}
                onChange={(e) => setDetail(e.target.value)}
              />
            </label>
            <div className="fb-field">
              <span className="fb-label">问题截图</span>
              <button type="button" className={`fb-upload${uploaded ? ' is-done' : ''}`} onClick={() => setUploaded((v) => !v)}>
                {uploaded ? '已选择 1 张截图（占位）' : '点击上传截图'}
              </button>
            </div>
            <label className="fb-field">
              <span className="fb-label">联系方式</span>
              <input
                className="fb-input"
                placeholder="QQ / 微信 / 邮箱（选填）"
                value={contact}
                maxLength={60}
                onChange={(e) => setContact(e.target.value)}
              />
            </label>
            {error ? <div className="fb-error">{error}</div> : null}
            <div className="fb-actions">
              <button type="button" className="cmn-primary" onClick={submit}>
                提交
              </button>
            </div>
          </>
        )}
      </section>
    </div>
  );
}

// ---- Official SubAccount window (720x438, common.html#sub-account) --------------
// Official chunk index-BWieQBKj.js: two tabs (QQ账密绑定 / QQ扫码登录), account +
// password fields, bind/cancel actions, local-only tips. The real flow talks to the
// account SDK; here binding is stored in localStorage for demonstration.
const SA_TABS = [
  { key: 'account', label: 'QQ账密绑定' },
  { key: 'qr', label: 'QQ扫码登录' },
];

function SubAccountPanel({ notify }) {
  const [tab, setTab] = useState('account');
  const [qq, setQq] = useState('');
  const [password, setPassword] = useState('');
  const [binding, setBinding] = useState(false);
  const [error, setError] = useState('');

  const bind = useCallback(() => {
    if (!/^\d{5,11}$/.test(qq.trim())) {
      setError('请输入 5-11 位 QQ 账号');
      return;
    }
    if (!password.trim()) {
      setError('请输入密码');
      return;
    }
    setError('');
    setBinding(true);
    window.setTimeout(() => {
      try {
        const raw = window.localStorage.getItem('meow.subaccounts');
        const list = raw ? JSON.parse(raw) : [];
        list.unshift({ qq: qq.trim(), platform: 'QQ', boundAt: new Date().toISOString() });
        window.localStorage.setItem('meow.subaccounts', JSON.stringify(list.slice(0, 12)));
      } catch {
        /* storage unavailable */
      }
      setBinding(false);
      setQq('');
      setPassword('');
      notify('小号已绑定（本地记录，未联网）');
    }, 420);
  }, [notify, password, qq]);

  return (
    <div className="cmn-content sa-body">
      <section className="cmn-panel sa-panel">
        <div className="sa-tabs" role="tablist">
          {SA_TABS.map((item) => (
            <button
              key={item.key}
              type="button"
              role="tab"
              aria-selected={tab === item.key}
              className={`sa-tab${tab === item.key ? ' is-active' : ''}`}
              onClick={() => {
                setTab(item.key);
                setError('');
              }}
            >
              {item.label}
            </button>
          ))}
        </div>
        {tab === 'account' ? (
          <div className="sa-form">
            <label className="sa-field">
              <span className="sa-label">账号</span>
              <input
                className="sa-input"
                placeholder="请输入QQ账号"
                maxLength={11}
                value={qq}
                onChange={(event) => setQq(event.target.value.replace(/\D/g, ''))}
                onKeyDown={(event) => {
                  if (event.key === 'Enter') bind();
                }}
              />
            </label>
            <label className="sa-field">
              <span className="sa-label">密码</span>
              <input
                className="sa-input"
                type="password"
                placeholder="请输入密码"
                maxLength={24}
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                onKeyDown={(event) => {
                  if (event.key === 'Enter') bind();
                }}
              />
            </label>
            {error ? <div className="sa-error">{error}</div> : null}
            <div className="sa-actions">
              <button type="button" className="cmn-ghost" onClick={() => api.window.close()}>
                取消
              </button>
              <button type="button" className="cmn-primary" disabled={binding} onClick={bind}>
                {binding ? '绑定中…' : '绑定'}
              </button>
            </div>
          </div>
        ) : (
          <div className="sa-qr-pane">
            <div className="sa-qr" aria-hidden />
            <p className="sa-tip">扫码登录仅本次有效，不会保存至小号列表；如需记录账号，请使用账号密码登录。</p>
            <div className="sa-actions">
              <button type="button" className="cmn-ghost" onClick={() => api.window.close()}>
                取消
              </button>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}

// ---- Official CloudGameWechatScan window (460x540) ------------------------------
// Official chunk index-Dy1rd2VB.js: 238x284 WeChat QR panel with cancel/scanned
// states. Network login is out of scope, so the panel renders a local placeholder QR.
function CloudGameScanPanel() {
  return (
    <div className="cmn-content cg-body">
      <section className="cmn-panel cg-panel">
        <h2 className="cmn-panel-title">微信扫码登录</h2>
        <p className="cg-tip">请使用微信扫描下方二维码登录云游戏</p>
        <div className="cg-qr" aria-hidden />
        <div className="cg-status">二维码加载中…（本地演示，未联网）</div>
        <button type="button" className="cmn-ghost cg-cancel" onClick={() => api.window.close()}>
          取消
        </button>
      </section>
    </div>
  );
}
