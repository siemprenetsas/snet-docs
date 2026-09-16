import { DocsLayout } from 'fumadocs-ui/layouts/docs';
import { baseOptions } from '@/lib/layout.shared';
import { source, treeForProduct } from '@/lib/source';
import type { ReactNode } from 'react';
import { SiteFooter } from '@/components/site-footer';
import { SidebarMenuDecoration } from '@/components/sidebar-navigation';
import { FontSizeCollapsedPanel } from '@/components/font-size-switch';
import { headers } from 'next/headers';
import { ProductMark, productSlugFromPathname } from '@/components/product-mark';

export default async function Layout({ children }: { children: ReactNode }) {
  const pathname = (await headers()).get('x-pathname') ?? '';
  const productSlug = productSlugFromPathname(pathname);
  const tree = productSlug
    ? treeForProduct(source.pageTree as never, productSlug)
    : source.pageTree;
  const productClass = productSlug
    ? ['snet-product-wordpress', productSlug !== 'paginas-web' ? `snet-product-${productSlug}` : '']
        .filter(Boolean)
        .join(' ')
    : '';

  return (
    <div className={['snet-docs-frame', productClass].filter(Boolean).join(' ')}>
      <DocsLayout
        {...baseOptions()}
        tree={tree as typeof source.pageTree}
        sidebar={{
          defaultOpenLevel: 0,
          banner: productSlug ? (
            <>
              {productSlug ? <ProductMark slug={productSlug} placement="sidebar" /> : null}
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
