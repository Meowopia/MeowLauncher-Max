import React from 'react';
import mrad from '../assets/brand/mrad-wordmark.png';
import beta from '../assets/brand/beta-wordmark-v1.png';

export default function BetaBrand({className = ''}) {
  return <div className={`${className} beta-brand`} aria-label="MeowLauncher Beta">
    <img className="beta-brand-main" src={mrad} alt="Mrad" />
    <img className="beta-brand-label" src={beta} alt="Beta" />
  </div>;
}
