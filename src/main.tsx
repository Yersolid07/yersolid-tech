import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { MotionConfig } from 'motion/react';
import { LanguageProvider } from './context/LanguageContext';
import { ViewModeProvider } from './context/ViewModeContext';
import App from './App';
import './index.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <MotionConfig reducedMotion="user">
      <LanguageProvider>
        <ViewModeProvider>
          <App />
        </ViewModeProvider>
      </LanguageProvider>
    </MotionConfig>
  </StrictMode>
);
