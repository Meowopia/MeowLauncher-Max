import React from 'react';
import logo from '../assets/max/mrad-full.png';
export default function MaxBrand({className = ''}) {
  return <div className={`${className} max-brand`} aria-label="MeowLauncher Max"><img className="max-brand-logo" src={logo} alt="MRAD Dungeon & Fighter" /></div>;
}
