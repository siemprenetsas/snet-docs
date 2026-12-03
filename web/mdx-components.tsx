import defaultMdxComponents from 'fumadocs-ui/mdx';
import type { MDXComponents } from 'mdx/types';
import type { ComponentProps } from 'react';
import type { CardProps } from 'fumadocs-ui/components/card';
import { GuideCallout, GuideDataTable, GuideFAQ, GuideFAQItem, GuideImageGroup, GuideImagePending, GuideImageRow, GuideImageTrigger, GuideVideoPending, GuideVideos } from '@/components/guide';
import { YouTube } from '@/components/youtube';
import { ContentImage } from '@/components/content-image';
import { iconNameForHref, menuIcons } from '@/lib/docs-icons';
import { opensInNewWindow } from '@/lib/products';

function DocsLink(props: ComponentProps<'a'>) {
  const href = props.href ?? '';
  const DefaultLink = defaultMdxComponents.a ?? 'a';

  if (opensInNewWindow(href)) {
    return <a {...props} target="_blank" rel="noopener noreferrer" />;
  }

  return <DefaultLink {...props} />;
}

function DocsCard(props: CardProps) {
  const DefaultCard = defaultMdxComponents.Card;
  const href = typeof props.href === 'string' ? props.href : '';
  const iconName = iconNameForHref(href);
  const Icon = iconName ? menuIcons[iconName] : undefined;

  if (!DefaultCard) return null;

  return (
    <DefaultCard
      {...props}
      icon={props.icon ?? (Icon ? <Icon className="snet-card-icon" /> : undefined)}
      external={Boolean(props.external) || opensInNewWindow(href)}
    />
  );
}

export function getMDXComponents(components?: MDXComponents): MDXComponents {
  return {
    ...defaultMdxComponents,
    a: DocsLink,
    Card: DocsCard,
    YouTube,
    GuideVideos,
    GuideImageTrigger,
    GuideImageGroup,
    GuideImageRow,
    GuideImagePending,
    GuideVideoPending,
    GuideCallout,
    GuideDataTable,
    GuideFAQ,
    GuideFAQItem,
    img: ContentImage,
    ...components,
  };
}
