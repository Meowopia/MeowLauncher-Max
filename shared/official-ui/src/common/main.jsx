import React from 'react';
import { createRoot } from 'react-dom/client';
import CommonWindow from './CommonWindow.jsx';
import './common.css';

const type = new URLSearchParams(window.location.search).get('type') || 'faq';
createRoot(document.getElementById('root')).render(<CommonWindow type={type} />);
