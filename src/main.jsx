import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource/libre-caslon-text/latin-400.css';
import '@fontsource/libre-caslon-text/latin-400-italic.css';
import '@fontsource/libre-caslon-text/latin-700.css';
import '@fontsource-variable/manrope';
import '@fontsource/cormorant-garamond/latin-500-italic.css';
import './index.css';
import App from './App.jsx';
import { openWhatsAppInNewTab } from './lib/links.js';

openWhatsAppInNewTab();

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
