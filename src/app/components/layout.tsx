import type { ReactNode } from 'react';
import { Navigation } from './navigation';
import { Footer } from './footer';
import { MobileCallButton } from './mobile-call-button';
import { ScrollToTop } from './scroll-to-top';

interface LayoutProps {
  children: ReactNode;
  /** Mimo úvodní stránku '/', aby položky menu vedly zpět na její sekce. */
  homePath?: string;
}

export function Layout({ children, homePath }: LayoutProps) {
  return (
    <div className="min-h-screen bg-white">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:bg-accent focus:text-accent-foreground focus:rounded-lg focus:shadow-lg"
      >
        Přeskočit na hlavní obsah
      </a>

      <Navigation homePath={homePath} />

      <main id="main-content">{children}</main>

      <Footer />
      <MobileCallButton />
      <ScrollToTop />
    </div>
  );
}
