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
import { SectionHub } from '@/components/section-hub';

export default async function Page(props: {
  params: Promise<{ slug?: string[] }>;
}) {
  const params = await props.params;
  const page = source.getPage(params.slug);
  if (!page) notFound();

  const MDXContent = page.data.body;
  const pageMeta = page.data as { guide?: boolean; section?: boolean; product?: boolean };
  const isGuide = Boolean(pageMeta.guide);
  const isSection = Boolean(pageMeta.section);
  const productSlug = params.slug?.[0];
  const isProductIntro = pageMeta.product === true && params.slug?.length === 1;
  const isHub = isSection || isProductIntro;
  const sectionKey = params.slug?.join('/') ?? '';

  const pageClassName = [
    isGuide && 'snet-guide-page',
    isSection && 'snet-section-page',
    isProductIntro && 'snet-product-intro-page',
  ]
    .filter(Boolean)
    .join(' ') || undefined;

  return (
    <DocsPage
      toc={isHub ? [] : page.data.toc}
      full={isHub || page.data.full}
      className={pageClassName}
    >
      {isHub ? (
        <DocsBody>
          <SectionHub
            section={sectionKey}
            productSlug={productSlug ?? ''}
            title={page.data.title}
            description={page.data.description}
            productLanding={isProductIntro}
          />
        </DocsBody>
      ) : (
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
      )}
      {!isHub ? <DocsBody><MDXContent components={getMDXComponents()} /></DocsBody> : null}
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
