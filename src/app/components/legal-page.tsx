import type { ReactNode } from 'react';
import { Layout } from './layout';

export function LegalPage({ title, children }: { title: string; children: ReactNode }) {
  return (
    <Layout homePath="/">
      <article className="max-w-3xl mx-auto px-4 pt-32 md:pt-36 pb-12 md:pb-20">
        <h1 className="font-display text-3xl md:text-4xl lg:text-5xl text-primary text-balance">{title}</h1>
        <div className="w-20 h-1 bg-accent rounded-full mt-4 mb-8 md:mb-12" />
        <div className="space-y-8 text-base text-foreground/80 leading-relaxed">{children}</div>
      </article>
    </Layout>
  );
}
