'use client';

import { ContentImageTrigger } from '@/components/content-image';
import { YouTube } from '@/components/youtube';
import type { ReactNode } from 'react';

export { YouTube };

export function GuideVideos({ children, compact = false }: { children: ReactNode; compact?: boolean }) {
  return (
    <section
      id="video-tutorial"
      className={compact ? 'not-prose -mt-3 mb-7 scroll-mt-24' : 'not-prose my-7 scroll-mt-24'}
    >
      {!compact && <div className="mb-3 flex items-baseline justify-between gap-4" />}
      <div className="space-y-5 [&_section]:my-0">{children}</div>
    </section>
  );
}

export function GuideImageGroup({ children }: { children: ReactNode }) {
  return <div className="snet-guide-preview-group not-prose">{children}</div>;
}

export function GuideImageTrigger({
  src,
  alt,
  children,
}: {
  src: string;
  alt: string;
  children?: ReactNode;
}) {
  return <ContentImageTrigger src={src} alt={alt}>{children}</ContentImageTrigger>;
}

export function GuideFAQ({ children }: { children: ReactNode }) {
  return (
    <section className="not-prose my-8 overflow-hidden rounded-2xl border bg-fd-card" aria-labelledby="guide-faq-title">
      <header className="border-b px-5 py-5">
        <p className="m-0 text-[0.6875rem] font-bold uppercase tracking-[0.12em] text-fd-primary">Centro de ayuda</p>
        <h2 id="guide-faq-title" className="mt-1 text-xl font-semibold">Preguntas frecuentes</h2>
      </header>
      <div className="divide-y">{children}</div>
    </section>
  );
}

export function GuideFAQItem({
  index,
  question,
  children,
}: {
  index: string;
  question: string;
  children: ReactNode;
}) {
  return (
    <details className="group bg-fd-card">
      <summary className="flex cursor-pointer list-none items-center gap-3 px-5 py-4 [&::-webkit-details-marker]:hidden">
        <span className="font-mono text-xs font-bold text-fd-primary">{index}</span>
        <span className="flex-1 font-semibold">{question}</span>
      </summary>
      <div className="px-5 pb-5 text-[0.95rem] leading-7 text-fd-muted-foreground">{children}</div>
    </details>
  );
}
