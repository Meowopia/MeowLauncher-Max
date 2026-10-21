import React from 'react';
import { createRoot } from 'react-dom/client';
import './settings.css';
import SettingsWindow from './SettingsWindow.jsx';

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <SettingsWindow />
  </React.StrictMode>,
);
