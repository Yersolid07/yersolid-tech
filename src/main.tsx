import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { LanguageProvider } from './context/LanguageContext';
import { ProductProvider } from './context/ProductContext';
import { ThemeProvider } from './context/ThemeContext';
import { ViewModeProvider } from './context/ViewModeContext';
import App from './App';
import './app.css';

// A tab opened before a deploy asks for files that no longer exist. Reload once to get the new ones.
window.addEventListener('vite:preloadError', (event) => {
  const key = 'ys-reloaded-at';
  if (Date.now() - Number(sessionStorage.getItem(key) ?? 0) < 30_000) return;
  sessionStorage.setItem(key, String(Date.now()));
  event.preventDefault();
  window.location.reload();
});

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ThemeProvider>
      <LanguageProvider>
        <ViewModeProvider>
          <ProductProvider>
            <App />
          </ProductProvider>
        </ViewModeProvider>
      </LanguageProvider>
    </ThemeProvider>
  </StrictMode>
);
