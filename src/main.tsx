/**
 * ECOFLOW AI – Smart Water Monitoring Dashboard
 * main.tsx – Application entry point.
 * Renders the root React app with StrictMode.
 */
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import './index.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
