import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { App } from './App';
import { ErrorBoundary } from './components/ErrorBoundary';
import './index.css';

declare global {
  interface Window {
    __PORTFOLIO_MOUNTED__?: boolean;
    __PORTFOLIO_BOOT_FAIL__?: (reason: unknown) => void;
  }
}

try {
  const rootEl = document.getElementById('root');
  if (!rootEl) {
    throw new Error('Root mount element #root was not found.');
  }

  createRoot(rootEl).render(
    <StrictMode>
      <ErrorBoundary>
        <App />
      </ErrorBoundary>
    </StrictMode>,
  );
  window.__PORTFOLIO_MOUNTED__ = true;
} catch (error) {
  window.__PORTFOLIO_BOOT_FAIL__?.(
    error instanceof Error ? error.message : String(error),
  );
}
