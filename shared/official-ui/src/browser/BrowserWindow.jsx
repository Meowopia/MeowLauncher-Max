import React, { useCallback, useEffect, useRef, useState } from 'react';

// Official Browser window (1601x910) — replica of renderer chunk
// index-d-GImDr3.js: 60px toolbar (back / forward / reload, editable tabs,
// open-in-browser / copy-link, minimize / maximize / close) and the
// loading / load-error content states. Tab contents themselves are native
// WebContentsViews managed by the main process (window.mjs), exactly like the
// official electron-browser preload architecture.
const bridge = typeof window !== 'undefined' ? window.api : null;

async function call(method, ...args) {
  if (!bridge || typeof bridge[method] !== 'function') return null;
  try {
    const result = await bridge[method](...args);
    return result && result.ok ? result.data : null;
  } catch {
    return null;
  }
}

function TabFavicon({ src, alt }) {
  const [failed, setFailed] = useState(false);
  if (!src || failed) return null;
  return (
    <span className="brw-tab-icon">
      <img src={src} alt={alt || ''} onError={() => setFailed(true)} />
    </span>
  );
}

export default function BrowserWindow() {
  const [tabs, setTabs] = useState([]);
  const [activeId, setActiveId] = useState('');
  const [maximized, setMaximized] = useState(false);
  const [toast, setToast] = useState('');
  const toastTimer = useRef(null);

  const activeTab = tabs.find((tab) => tab.id === activeId) || null;

  const refresh = useCallback(async () => {
    const data = await call('getTabs');
    if (!data) return;
    const nextTabs = Array.isArray(data.tabs) ? data.tabs : [];
    setTabs(nextTabs);
    if (data.activeId) setActiveId(data.activeId);
    else setActiveId((prev) => (nextTabs.some((tab) => tab.id === prev) ? prev : (nextTabs[0] && nextTabs[0].id) || ''));
  }, []);

  const showToast = useCallback((message) => {
    setToast(message);
    if (toastTimer.current) clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(''), 1600);
  }, []);

  useEffect(() => {
    if (!bridge) return undefined;
    const offs = [];
    refresh();
    offs.push(bridge.onTabActivated((payload) => {
      setActiveId((payload && payload.id) || '');
      refresh();
    }));
    offs.push(bridge.onTabClosed(() => refresh()));
    offs.push(bridge.onTabNavigationUpdated(() => refresh()));
    offs.push(bridge.onTabTitleUpdated((payload) => {
      if (!payload) return;
      setTabs((prev) => prev.map((tab) => (tab.id === payload.id ? { ...tab, title: payload.title } : tab)));
    }));
    offs.push(bridge.onTabStartLoading((payload) => {
      if (!payload) return;
      setTabs((prev) => prev.map((tab) => (tab.id === payload.id ? { ...tab, loading: true, error: null } : tab)));
    }));
    offs.push(bridge.onTabFinishedLoading((payload) => {
      if (!payload) return;
      setTabs((prev) => prev.map((tab) => (tab.id === payload.id ? { ...tab, loading: false } : tab)));
    }));
    offs.push(bridge.onTabLoadError((payload) => {
      if (!payload) return;
      setTabs((prev) => prev.map((tab) => (tab.id === payload.id ? { ...tab, loading: false, error: payload.error || null } : tab)));
    }));
    offs.push(bridge.onTabFaviconUpdated((payload) => {
      if (!payload) return;
      setTabs((prev) => prev.map((tab) => (tab.id === payload.id ? { ...tab, favicon: payload.favicon || '' } : tab)));
    }));
    return () => {
      for (const off of offs) {
        if (typeof off === 'function') off();
      }
      if (toastTimer.current) clearTimeout(toastTimer.current);
    };
  }, [refresh]);

  const selectTab = (id) => {
    setActiveId(id);
    call('setActiveTab', id);
  };

  const closeTab = (event, id) => {
    if (event) event.stopPropagation();
    call('closeTab', id);
  };

  const reload = () => call('reload');
  const goBack = () => {
    if (activeTab && activeTab.canGoBack) call('goBack');
  };
  const goForward = () => {
    if (activeTab && activeTab.canGoForward) call('goForward');
  };
  const openDefault = () => {
    if (activeTab && activeTab.url) call('openWithDefaultBrowser', activeTab.url);
  };
  const copyLink = async () => {
    const url = (activeTab && activeTab.url) || '';
    try {
      await navigator.clipboard.writeText(url);
      showToast('复制成功');
    } catch {
      showToast('复制失败');
    }
  };
  const minimize = () => call('minimize');
  const toggleMaximize = () => {
    if (maximized) {
      call('unmaximize');
      setMaximized(false);
    } else {
      call('maximize');
      setMaximized(true);
    }
  };
  const closeWindow = () => call('close');

  const btn = (name, onClick, options) => {
    const opts = options || {};
    const className = `brw-btn is-${name}${opts.disabled ? ' is-disabled' : ''}`;
    return (
      <i
        className={className}
        role="button"
        tabIndex={-1}
        aria-label={opts.label || name}
        title={opts.title || ''}
        onClick={opts.disabled ? undefined : onClick}
      />
    );
  };

  return (
    <div className="brw-container">
      <div className="brw-toolbar">
        <div className="brw-group">
          {btn('back', goBack, { disabled: !(activeTab && activeTab.canGoBack), label: '后退' })}
          {btn('forward', goForward, { disabled: !(activeTab && activeTab.canGoForward), label: '前进' })}
          {btn('reload', reload, { label: '刷新' })}
        </div>

        <div className="brw-tabs" role="tablist">
          {tabs.map((tab) => (
            <div
              key={tab.id}
              className={`brw-tab${tab.id === activeId ? ' is-active' : ''}`}
              role="tab"
              aria-selected={tab.id === activeId}
              title={tab.title}
              onClick={() => selectTab(tab.id)}
            >
              <TabFavicon src={tab.favicon} alt={tab.title} />
              <div className="brw-tab-label">
                <span>{tab.title}</span>
              </div>
              <i className="brw-tab-close" role="button" tabIndex={-1} aria-label="关闭标签页" onClick={(event) => closeTab(event, tab.id)} />
            </div>
          ))}
        </div>

        <div className="brw-group">
          {btn('open-browser', openDefault, { label: '在浏览器中打开', title: '在浏览器中打开' })}
          {btn('copy-link', copyLink, { label: '复制链接', title: '复制链接' })}
        </div>

        <div className="brw-group">
          {btn('minimize', minimize, { label: '最小化' })}
          {maximized
            ? btn('restore', toggleMaximize, { label: '还原' })
            : btn('maximize', toggleMaximize, { label: '最大化' })}
          {btn('close', closeWindow, { label: '关闭' })}
        </div>
      </div>

      <div className="brw-content">
        {activeTab && activeTab.loading ? (
          <div className="brw-state is-loading">
            <i className="brw-loading-icon" />
            <span className="brw-message-text">页面加载中...</span>
          </div>
        ) : null}
        {activeTab && activeTab.error ? (
          <div className="brw-state is-error">
            <i className="brw-error-icon" />
            <div className="brw-error-body">
              <h3 className="brw-error-title">页面加载失败，请重试</h3>
              <p className="brw-message-text">{activeTab.error.description}</p>
            </div>
            <button type="button" className="brw-primary-btn" onClick={reload}>
              重新加载
            </button>
          </div>
        ) : null}
      </div>

      {toast ? <div className="brw-toast">{toast}</div> : null}
    </div>
  );
}
