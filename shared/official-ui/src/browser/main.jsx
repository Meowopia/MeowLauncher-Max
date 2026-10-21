import React from 'react';
import { createRoot } from 'react-dom/client';
import BrowserWindow from './BrowserWindow.jsx';
import './browser.css';

createRoot(document.getElementById('root')).render(<BrowserWindow />);
