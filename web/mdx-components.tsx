import defaultMdxComponents from 'fumadocs-ui/mdx';
import type { MDXComponents } from 'mdx/types';
import { GuideFAQ, GuideFAQItem, GuideImageGroup, GuideImageTrigger, GuideVideos } from '@/components/guide';
import { YouTube } from '@/components/youtube';
import { ContentImage } from '@/components/content-image';

export function getMDXComponents(components?: MDXComponents): MDXComponents {
  return {
    ...defaultMdxComponents,
    YouTube,
    GuideVideos,
    GuideImageTrigger,
    GuideImageGroup,
    GuideFAQ,
    GuideFAQItem,
    img: ContentImage,
    ...components,
  };
}
