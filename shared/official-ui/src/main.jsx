import React from 'react';
import { createRoot } from 'react-dom/client';
// styles.css must load before App's component tree: LoginPage/App also import
// official.css (the official-skin layer), which has to win the cascade.
import './styles.css';
import App from './App.jsx';

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
