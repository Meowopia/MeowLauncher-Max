import React from 'react';
import { createRoot } from 'react-dom/client';

import './installer.css';
import InstallerApp from './InstallerApp.jsx';

// Standalone setup window entry (window 888x498, optional 668 when the custom
// install panel is expanded). The lobby bundle (src/main.jsx) never imports it.
createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <InstallerApp />
  </React.StrictMode>,
);
