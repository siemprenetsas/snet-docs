import { source } from '@/lib/source';
import {
  DocsPage,
  DocsBody,
  DocsDescription,
  DocsTitle,
} from 'fumadocs-ui/layouts/docs/page';
import { notFound } from 'next/navigation';
import { getMDXComponents } from '@/mdx-components';
import type { Metadata } from 'next';
import { ProductMark } from '@/components/product-mark';

export default async function Page(props: {
  params: Promise<{ slug?: string[] }>;
}) {
  const params = await props.params;
  const page = source.getPage(params.slug);
  if (!page) notFound();

  const MDXContent = page.data.body;
  const pageMeta = page.data as { guide?: boolean; section?: boolean };
  const isGuide = Boolean(pageMeta.guide);
  const isSection = Boolean(pageMeta.section);

  const pageClassName = [
    isGuide && 'snet-guide-page',
    isSection && 'snet-section-page',
  ]
    .filter(Boolean)
    .join(' ') || undefined;

  const productSlug = params.slug?.[0];

  return (
    <DocsPage
      toc={isSection ? [] : page.data.toc}
      full={page.data.full}
      className={pageClassName}
    >
      <div className={isGuide ? 'snet-guide-heading' : isSection ? 'snet-section-heading' : undefined}>
        {productSlug ? <ProductMark slug={productSlug} placement="page" /> : null}
        <DocsTitle
          className={isGuide ? '!text-4xl !leading-[1.1] sm:!text-5xl' : undefined}
        >
          {page.data.title}
        </DocsTitle>
        <DocsDescription className={isGuide ? 'text-[1.05rem] leading-7' : undefined}>
          {page.data.description}
        </DocsDescription>
      </div>
      <DocsBody>
        <MDXContent components={getMDXComponents()} />
      </DocsBody>
    </DocsPage>
  );
}

export function generateStaticParams() {
  return source.generateParams();
}

export async function generateMetadata(props: {
  params: Promise<{ slug?: string[] }>;
}): Promise<Metadata> {
  const params = await props.params;
  const page = source.getPage(params.slug);
  if (!page) notFound();

  return {
    title: page.data.title,
    description: page.data.description,
  };
}
