import { type ReactNode, StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import App from './app/App.tsx';
import { LegalInfo } from './app/components/legal-info.tsx';
import { PrivacyPolicy } from './app/components/privacy-policy.tsx';

/** Soubor v dist a stránka, která do něj patří. */
const pages: Record<string, ReactNode> = {
  'index.html': <App />,
  'pravni-informace/index.html': <LegalInfo />,
  'ochrana-osobnich-udaju/index.html': <PrivacyPolicy />,
};

export function render(): Record<string, string> {
  return Object.fromEntries(
    Object.entries(pages).map(([file, page]) => [file, renderToString(<StrictMode>{page}</StrictMode>)]),
  );
}
