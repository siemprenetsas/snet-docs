'use client';

import { ContentImageTrigger } from '@/components/content-image';
import { YouTube } from '@/components/youtube';
import { AlertTriangle, ImageOff, Info, VideoOff } from 'lucide-react';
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

/** Agrupa capturas consecutivas para que compartan una fila. */
export function GuideImageRow({ children }: { children: ReactNode }) {
  return <div className="snet-guide-preview-group not-prose">{children}</div>;
}

/** Envuelve una tabla Markdown de campos u opciones. */
export function GuideDataTable({ children }: { children: ReactNode }) {
  return <div className="snet-guide-table">{children}</div>;
}

function PendingBlock({ label, icon, children }: { label: string; icon: ReactNode; children: ReactNode }) {
  return (
    <div className="not-prose my-4 flex items-start gap-3 rounded-xl border border-dashed border-fd-primary/40 bg-fd-primary/5 px-4 py-3 text-sm text-fd-muted-foreground">
      {icon}
      <div>
        <p className="m-0 text-xs font-bold uppercase tracking-[0.08em] text-fd-primary">{label}</p>
        <div className="mt-1 leading-6">{children}</div>
      </div>
    </div>
  );
}

/** Reserva el bloque superior cuando la guía todavía no tiene tutorial. */
export function GuideVideoPending({ children }: { children: ReactNode }) {
  return (
    <PendingBlock label="Tutorial pendiente" icon={<VideoOff className="mt-0.5 size-4 shrink-0 text-fd-primary" aria-hidden="true" />}>
      {children}
    </PendingBlock>
  );
}

/** Marca el lugar de una captura que todavía no existe. */
export function GuideImagePending({ children }: { children: ReactNode }) {
  return (
    <PendingBlock label="Captura pendiente" icon={<ImageOff className="mt-0.5 size-4 shrink-0 text-fd-primary" aria-hidden="true" />}>
      {children}
    </PendingBlock>
  );
}

export function GuideCallout({ children, type = 'info' }: { children: ReactNode; type?: 'info' | 'warning' }) {
  const isWarning = type === 'warning';
  const Icon = isWarning ? AlertTriangle : Info;

  return (
    <aside
      className={[
        'snet-guide-callout not-prose my-4 flex gap-3 rounded-lg border p-3 text-sm leading-6 text-fd-foreground',
        isWarning ? 'border-amber-500/30 bg-amber-500/10' : 'border-fd-primary/25 bg-fd-primary/10',
      ].join(' ')}
    >
      <Icon className={isWarning ? 'mt-0.5 size-5 shrink-0 text-amber-600 dark:text-amber-400' : 'mt-0.5 size-5 shrink-0 text-fd-primary'} />
      <div className="[&>p]:m-0 [&>p+p]:mt-2">{children}</div>
    </aside>
  );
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
