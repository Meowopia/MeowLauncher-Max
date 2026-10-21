import React from 'react';
import closeIcon from '../assets/official/launcher/icon-modal-close-B4zs6XWm.png';
import closeHoverIcon from '../assets/official/launcher/icon-modal-close-hover-OaVfPfMh.png';

// P1 lobby replica of the official 区服选择 dialog (`index-kfNzPbLj.js` @≈283214,
// component `Fh`): `Vo` modal 880x660 titled 区服选择 whose body is a 32px-gap
// column — a centered legend of the four `Lt` status pills (流畅/忙碌/爆满/维护),
// then 「选择大区」 radio grid (4 columns, 60px rows) and 「选择服务器」 grid with
// the same `Lt` status pill per server. The official modal skin is the antd
// `.modalCustom` override from `index-Csj5QYKI.css`: 27px radius, body
// `#131315f7`, 79px header `#0000004d`, 24px/2px title, 32x32 close PNG at
// top22/right20, footer buttons padded 46px from the bottom.
const STATUS_TEXT = { smooth: '流畅', busy: '忙碌', full: '爆满', maintained: '维护' };

function StatusPill({ state, text }) {
  return (
    <span className={`rsm-pill is-${state}`}>
      <span className="rsm-pill-text">{text}</span>
    </span>
  );
}

export default function RegionSelectModal({
  zones = [],
  servers = [],
  zoneKey,
  serverId,
  onZoneChange,
  onServerChange,
  onClose,
  onConfirm,
}) {
  const visible = servers.filter((item) => item.zoneId === zoneKey);
  return (
    <div className="rsm-mask" data-testid="region-select-mask" onClick={onClose}>
      <div
        className="rsm-modal"
        data-testid="region-select-modal"
        role="dialog"
        aria-label="区服选择"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="rsm-head">
          <p className="rsm-title">区服选择</p>
          <button
            type="button"
            className="rsm-close"
            data-testid="region-select-close"
            aria-label="关闭"
            style={{ backgroundImage: `url(${closeIcon})` }}
            onMouseOver={(event) => {
              event.currentTarget.style.backgroundImage = `url(${closeHoverIcon})`;
            }}
            onMouseOut={(event) => {
              event.currentTarget.style.backgroundImage = `url(${closeIcon})`;
            }}
            onClick={onClose}
          />
        </div>
        <div className="rsm-body">
          <div className="rsm-legend" data-testid="region-legend">
            {Object.keys(STATUS_TEXT).map((state) => (
              <div className={`rsm-legend-item is-${state}`} key={state} data-testid={`region-legend-${state}`}>
                <StatusPill state={state} text={STATUS_TEXT[state]} />
              </div>
            ))}
          </div>
          <div className="rsm-section">
            <p className="rsm-section-title">
              <span className="title-text">选择大区</span>
            </p>
            <div className="rsm-grid" data-testid="region-zone-grid">
              {zones.map((zone) => (
                <button
                  type="button"
                  key={zone.key}
                  className={`rsm-item rsm-zone${zone.key === zoneKey ? ' is-checked' : ''}`}
                  data-testid={`region-zone-${zone.key}`}
                  onClick={() => onZoneChange?.(zone.key)}
                >
                  <span className="rsm-zone-text">{zone.label}</span>
                </button>
              ))}
            </div>
          </div>
          <div className="rsm-section">
            <p className="rsm-section-title">
              <span className="title-text">选择服务器</span>
            </p>
            <div className="rsm-grid" data-testid="region-server-grid">
              {visible.map((server) => (
                <button
                  type="button"
                  key={server.id}
                  className={`rsm-item rsm-server${server.id === serverId ? ' is-checked' : ''}`}
                  data-testid={`region-server-${server.id}`}
                  onClick={() => onServerChange?.(server.id)}
                >
                  <StatusPill state={server.state} text={server.name} />
                  {server.tip ? (
                    <span className="rsm-item-tip" data-testid={`region-server-tip-${server.id}`}>
                      {server.tip}
                    </span>
                  ) : null}
                </button>
              ))}
            </div>
          </div>
        </div>
        <div className="rsm-footer">
          <button type="button" className="rsm-btn" data-testid="region-cancel" onClick={onClose}>
            取消
          </button>
          <button type="button" className="rsm-btn is-primary" data-testid="region-confirm" onClick={onConfirm}>
            确认
          </button>
        </div>
      </div>
    </div>
  );
}
