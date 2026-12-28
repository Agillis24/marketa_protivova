import { type ReactNode, StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import '@fontsource-variable/inter';
import '@fontsource-variable/playfair-display';
import './styles/index.css';

export function mount(page: ReactNode) {
  const container = document.getElementById('root')!;
  const app = <StrictMode>{page}</StrictMode>;

  // V produkci je HTML předrenderované (scripts/prerender.mjs), React ho jen oživí.
  // Při vývoji (npm run dev) je #root prázdný, proto klasický render.
  if (container.hasChildNodes()) {
    hydrateRoot(container, app);
  } else {
    createRoot(container).render(app);
  }
}
