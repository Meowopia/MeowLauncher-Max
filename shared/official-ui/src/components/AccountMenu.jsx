import React, { useEffect, useRef, useState } from 'react';
import qqIcon from '../assets/official/launcher/icon-login-avatar-platform-qq-Ci6XyS8r.png';
import wechatIcon from '../assets/official/launcher/icon-login-avatar-platform-wechat-By8Vzo9i.png';
import iconSetting from '../assets/official/launcher/icon-loginfo-menu-setting-Cu9NfJ5l.png';
import iconMessage from '../assets/official/launcher/icon-loginfo-menu-message-CHXIw2_B.png';
import iconFeedback from '../assets/official/launcher/icon-loginfo-menu-feedback-D67q7bjq.png';
import iconChange from '../assets/official/launcher/icon-loginfo-menu-change-DbIaQofh.png';
import avatarDefault from '../assets/official/launcher/icon-default-user-avatar-BsxKX3e3.png';

// P1 lobby replica: official top-bar account wrapper + `loginfoMenu`.
// Official structure (`index-UfOIYXJv.js`):
//   topBarUserNameWrapper = topBarUserNameBox (userName + platform icon) + Tooltip(bottom)
//   around loginAvatarBox (40x40 avatar + 14x14 platform badge). Menu = 184px,
//   58px avatar area, rows 36px / 16x16 icons / 152px divider, entries:
//   设置 / 消息中心 / 问题反馈 / divider / 切换帐号. Hover opens the menu (200ms
//   delayed close), same as the official antd tooltip trigger; click still toggles
//   for keyboard / smoke-test access.
export default function AccountMenu({
  name = '演示账号',
  account = '99999999',
  platform = 'qq',
  avatar,
  settingHasUpdate = false,
  messageHasUpdate = false,
  onOpenSettings,
  onOpenMessageCenter,
  onOpenFeedback,
  onLogout,
}) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef(null);
  const closeTimer = useRef(null);

  const cancelClose = () => {
    if (closeTimer.current) {
      clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
  };
  const scheduleClose = () => {
    cancelClose();
    closeTimer.current = setTimeout(() => setOpen(false), 200);
  };
  const openMenu = () => {
    cancelClose();
    setOpen(true);
  };

  useEffect(() => () => cancelClose(), []);

  useEffect(() => {
    if (!open) return undefined;
    const onPointerDown = (event) => {
      if (rootRef.current && !rootRef.current.contains(event.target)) setOpen(false);
    };
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  const choose = (action) => {
    cancelClose();
    setOpen(false);
    if (typeof action === 'function') action();
  };

  const platformIcon = platform === 'meowopia' ? null : platform === 'wechat' ? wechatIcon : qqIcon;
  const avatarSrc = avatar || avatarDefault;
  const items = [
    {
      key: 'setting',
      label: '设置',
      icon: iconSetting,
      hasUpdate: settingHasUpdate,
      action: onOpenSettings ? () => onOpenSettings('general') : null,
    },
    {
      key: 'message',
      label: '消息中心',
      icon: iconMessage,
      hasUpdate: messageHasUpdate,
      action: onOpenMessageCenter || null,
    },
    {
      key: 'feedback',
      label: '问题反馈',
      icon: iconFeedback,
      hasUpdate: false,
      action: onOpenFeedback || null,
    },
  ];

  return (
    <div
      ref={rootRef}
      className={`topbar-account${open ? ' is-open' : ''}`}
      onClick={(event) => event.stopPropagation()}
    >
      <span className="topbar-user-name-wrapper">
        <span className="topbar-user-name-box">
          <span className="topbar-user-name" title={name}>
            {name}
          </span>
          {platformIcon && <i className={`topbar-platform-icon is-${platform}`} style={{ backgroundImage: `url(${platformIcon})` }} />}
        </span>
        <button
          type="button"
          className="login-avatar-box"
          aria-haspopup="menu"
          aria-expanded={open}
          aria-label="账号菜单"
          onMouseEnter={openMenu}
          onMouseLeave={scheduleClose}
          onClick={() => setOpen((value) => !value)}
        >
          <span className="login-avatar">
            <img className="login-avatar-img" src={avatarSrc} alt="" />
            {platformIcon && <i className={`login-avatar-icon is-${platform}`} style={{ backgroundImage: `url(${platformIcon})` }} />}
          </span>
        </button>
      </span>

      {open && (
        <div className="loginfo-menu" role="menu" onMouseEnter={cancelClose} onMouseLeave={scheduleClose}>
          <div className="menu-avatar-area">
            <span className="login-avatar is-small">
              <img className="login-avatar-img" src={avatarSrc} alt="" />
            </span>
            <span className="menu-avatar-name" title={name}>
              {name}
            </span>
          </div>
          <div className="menu-list-area" onClick={() => setOpen(false)}>
            {items.map((item) => (
              <button
                key={item.key}
                type="button"
                className={`menu-icon-text${item.hasUpdate ? ' has-update' : ''}`}
                role="menuitem"
                onClick={() => choose(item.action)}
              >
                <i
                  className={`menu-item-icon is-${item.key}`}
                  style={{ backgroundImage: `url(${item.icon})` }}
                />
                <span className="menu-item-text">{item.label}</span>
              </button>
            ))}
            <div className="menu-divider" />
            <button
              type="button"
              className="menu-icon-text is-change"
              role="menuitem"
              onClick={() => choose(onLogout)}
            >
              <i className="menu-item-icon is-change" style={{ backgroundImage: `url(${iconChange})` }} />
              <span className="menu-item-text">切换帐号</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
