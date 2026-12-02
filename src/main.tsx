import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

// Self-hosted fonts (EN: Titan One + Poppins | AR: Lalezar + Cairo)
import '@fontsource/titan-one/400.css';
import '@fontsource/poppins/400.css';
import '@fontsource/poppins/600.css';
import '@fontsource/poppins/700.css';
import '@fontsource/poppins/800.css';
import '@fontsource/lalezar/400.css';
import '@fontsource/cairo/400.css';
import '@fontsource/cairo/600.css';
import '@fontsource/cairo/700.css';
import '@fontsource/cairo/800.css';

import './styles/tokens.css';
import './styles/global.css';
import { applyDocumentLanguage, useAppStore } from './stores/useAppStore';
import { App } from './App';

applyDocumentLanguage(useAppStore.getState().lang);

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
