/**
 * WindowBarMenu — replica of the official window-bar menu (`om` in
 * index-UfOIYXJv.js, offset ≈106200).
 *
 * Official render:
 *   <Tooltip arrow={false} placement="bottom" mouseLeaveDelay={0.24}
 *            title={<ul className={Nn.menuList}>...</ul>}>
 *     <i className={j('c-button-icon-window-bar is-menu',
 *                    o.some(o => 'hasUpdate' in o && o.hasUpdate) || n.some(...) && 'has-update')} />
 *   </Tooltip>
 *
 * Visible on the login screen (not logged in) with two "window bar" items:
 *   启动器修复 (icon-loginfo-menu-repair) / 问题反馈 (icon-loginfo-menu-feedback).
 * The logged-in account dropdown is `AccountMenu`'s `loginfoMenu` — a different
 * component. Both are kept separate, matching the official launcher.
 *
 * Measurements (official CSS modules, index-sfv3_ks8.css / index-CGSyTzBA.css):
 *   .c-button-icon-window-bar  32x32; is-menu uses top-bar-window-icon-menu*.png
 *   .ant-tooltip.is-default    16px radius, 1px rgba(255,255,255,.078) border,
 *                              #131315b3 + blur(8px), drop-shadow(4px 4px 12px rgba(0,0,0,.3))
 *   .menuList                  min-width 168px, padding 10px 4px
 *   .listItem                  36px line-height, 14px font, 0 12px padding,
 *                              color #fff9, hover #ffffff1a radius 12
 *   .listItemIcon              16x16 contain
 */
import React, { useEffect, useRef, useState } from 'react';
import repairIcon from '../assets/official/launcher/icon-loginfo-menu-repair-CLnlzYLi.png';
import feedbackIcon from '../assets/official/launcher/icon-loginfo-menu-feedback-D67q7bjq.png';

const ICONS = {
  repair: repairIcon,
  feedback: feedbackIcon,
};

// Official not-logged menu `n`: [启动器修复(icon repair), 问题反馈(icon feedback)].
export const WINDOW_BAR_ITEMS = [
  { key: 'repair', label: '启动器修复', icon: 'repair' },
  { key: 'feedback', label: '问题反馈', icon: 'feedback' },
];

const CLOSE_DELAY_MS = 240; // official Tooltip mouseLeaveDelay={0.24}

export default function WindowBarMenu({ items = WINDOW_BAR_ITEMS, onSelect }) {
  const [open, setOpen] = useState(false);
  const closeTimer = useRef(null);
  const rootRef = useRef(null);

  const cancelClose = () => {
    if (closeTimer.current) {
      clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
  };

  const scheduleClose = () => {
    cancelClose();
    closeTimer.current = setTimeout(() => setOpen(false), CLOSE_DELAY_MS);
  };

  useEffect(() => () => cancelClose(), []);

  useEffect(() => {
    if (!open) return undefined;
    const onDocMouseDown = (event) => {
      if (rootRef.current && !rootRef.current.contains(event.target)) setOpen(false);
    };
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', onDocMouseDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onDocMouseDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  const choose = (key) => {
    setOpen(false);
    if (onSelect) onSelect(key);
  };

  return (
    <div
      className="window-bar-menu"
      ref={rootRef}
      onMouseEnter={() => {
        cancelClose();
        setOpen(true);
      }}
      onMouseLeave={scheduleClose}
    >
      <button
        type="button"
        className="win-btn is-menu"
        title="菜单"
        aria-haspopup="menu"
        aria-expanded={open}
        onClick={() => setOpen((value) => !value)}
      />
      {open && (
        <div className="window-bar-tooltip" role="menu">
          <ul className="window-bar-list">
            {items.map((item) => (
              <li key={item.key}>
                <button
                  type="button"
                  role="menuitem"
                  className="window-bar-item"
                  data-testid={`window-bar-item-${item.key}`}
                  onClick={() => choose(item.key)}
                >
                  <span className={`window-bar-label ${item.hasUpdate ? 'has-update' : ''}`}>
                    {item.icon && (
                      <i
                        className={`window-bar-icon is-${item.icon}`}
                        style={{ backgroundImage: `url(${ICONS[item.icon]})` }}
                      />
                    )}
                    {item.label}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
