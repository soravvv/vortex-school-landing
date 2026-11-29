import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './app/App';

// Global styles: tokens first, then element defaults.
import './styles/tokens.css';
import './styles/global.css';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
