import React from 'react';
import collectionHeader from '../assets/official/launcher/icon-collection-header-CqPWxZDl.png';
import gameIcon from '../assets/official/launcher/icon-setting-modal-game-logo-vco97LNt.png';
import maxLogo from '../assets/max/max-brush.png';
import dfoIcon from '../assets/max/dfo-logo.png';
export default function CollectionRail({ clientEdition = 'fast', onSwitchEdition, installed = false, switchingDisabled = false, maxEdition = false }) {
  return <aside className={`collection-rail is-expanded edition-${clientEdition}`} data-testid="collection-rail" data-state="expanded" aria-label="游戏版本">
    <div className="collection-content">
      <img className="collection-header-icon" src={maxEdition ? maxLogo : collectionHeader} alt={maxEdition ? 'MAX' : 'DNF'} />
      <div className="collection-items"><div className="collection-game-entry">
        <div className="collection-switch-tip">▼ 点此切换 极速版/完整版</div>
        <button type="button" className="collection-item is-active" data-testid="collection-item-0" aria-label="地下城与勇士：创新世纪，切换游戏版本">
          <span className="collection-item-avatar" role={maxEdition ? 'img' : undefined} aria-label={maxEdition ? 'Dungeon Fighter Online' : undefined} style={{ backgroundImage: `url(${maxEdition ? dfoIcon : gameIcon})` }} />
          {!installed && <span className="collection-download-badge" aria-label="尚未安装">↓</span>}
        </button>
        <div className="collection-edition-menu"><strong>地下城与勇士：创新世纪</strong>
          <button type="button" disabled={switchingDisabled} onClick={onSwitchEdition}>{clientEdition === 'full' ? '完整版' : '极速版'} ⇄</button>
        </div>
      </div></div>
    </div>
  </aside>;
}
