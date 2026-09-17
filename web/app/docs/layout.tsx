import { source } from '@/lib/source';
import type { ReactNode } from 'react';
import { DocsProductShell } from '@/components/docs-product-shell';

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <DocsProductShell tree={source.pageTree}>
      {children}
    </DocsProductShell>
  );
}
