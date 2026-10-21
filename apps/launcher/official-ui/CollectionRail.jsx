import React from 'react';
import maxLogo from '../assets/max/max-brush.png';
import dfoIcon from '../assets/max/dfo-logo.png';
import {api} from '../api.js';
export default function CollectionRail(){return <aside className="collection-rail is-expanded" data-testid="collection-rail" data-state="expanded" aria-label="本地客户端"><div className="collection-content"><img className="collection-header-icon" src={maxLogo} alt="MAX"/><div className="collection-items"><div className="collection-game-entry"><button type="button" className="collection-item is-active" data-testid="collection-item-0" aria-label="打开本地客户端设置" onClick={()=>api.window.openSettings('general')}><span className="collection-item-avatar" role="img" aria-label="Dungeon Fighter Online" style={{backgroundImage:`url(${dfoIcon})`}}/></button></div></div></div></aside>;}
