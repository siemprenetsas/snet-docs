'use client';

import { DocsLayout } from 'fumadocs-ui/layouts/docs';
import { usePathname } from 'next/navigation';
import type { ReactNode } from 'react';
import { ProductSelector } from '@/components/product-selector';
import { SidebarMenuDecoration } from '@/components/sidebar-navigation';
import { FontSizeCollapsedPanel } from '@/components/font-size-switch';
import { SiteFooter } from '@/components/site-footer';
import { productSlugFromPathname } from '@/components/product-mark';
import { baseOptions } from '@/lib/layout.shared';
import { productFrameClass, treeForProduct } from '@/lib/product-tree';
import { hydrateTreeIcons } from '@/lib/docs-icons';

export function DocsProductShell({
  tree,
  children,
}: {
  tree: Parameters<typeof treeForProduct>[0];
  children: ReactNode;
}) {
  const pathname = usePathname();
  const productSlug = productSlugFromPathname(pathname);
  const productTree = hydrateTreeIcons(
    productSlug ? treeForProduct(tree, productSlug) : tree,
  );

  return (
    <div className={['snet-docs-frame', productFrameClass(productSlug)].filter(Boolean).join(' ')}>
      <DocsLayout
        key={productSlug ?? 'docs'}
        {...baseOptions()}
        tree={productTree as never}
        sidebar={{
          defaultOpenLevel: 0,
          banner: productSlug ? (
            <>
              <ProductSelector currentSlug={productSlug} />
              <SidebarMenuDecoration />
            </>
          ) : undefined,
        }}
      >
        {children}
      </DocsLayout>
      <FontSizeCollapsedPanel />
      <SiteFooter />
    </div>
  );
}
