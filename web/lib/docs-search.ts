import { source } from '@/lib/source';
import { createFromSource } from 'fumadocs-core/search/server';
import type { SortedResult } from 'fumadocs-core/search';
import { getLLMText } from '@/lib/get-llm-text';
import { products } from '@/lib/products';
import {
  expandSearchQueries,
  meaningfulTokens,
  normalizeSearchQuery,
  scoreTitleAgainstQueries,
  tokenMatchesText,
} from '@/lib/search-query';

export type DocsProduct = (typeof products)[number]['slug'];

export interface GuideDocument {
  title: string;
  description: string;
  url: string;
  content: string;
}

export {
  expandSearchQueries,
  meaningfulTokens,
  normalizeSearchQuery,
  scoreTitleAgainstQueries,
  tokenMatchesText,
} from '@/lib/search-query';

const PRODUCT_SLUGS = new Set(products.map((product) => product.slug));

const PRODUCT_ALIASES: Record<string, DocsProduct> = {
  wordpress: 'paginas-web',
  'paginas-web': 'paginas-web',
  chamilo: 'chamilo',
  morce: 'morce',
  recalh: 'recalh',
  'sistema-electoral': 'sistema-electoral',
  'google-workspace': 'google-workspace',
  sinai: 'sinai',
};

/**
 * Índice Orama compartido por la búsqueda UI y el asistente.
 * Español para morfología básica; el chat añade expansión y ranking por título.
 */
export const docsSearch = createFromSource(source, {
  language: 'spanish',
  async buildIndex(page) {
    const structuredData = await Promise.resolve(page.data.structuredData);
    const product = getProductFromPath(page.url);
    const productTag = product && PRODUCT_SLUGS.has(product) ? product : undefined;

    return {
      id: page.url,
      title: page.data.title,
      description: page.data.description,
      url: page.url,
      structuredData,
      tag: productTag ? ['todos', productTag] : 'todos',
    };
  },
});

const guideCache = createGuideCache();

export function getProductFromPath(path: string): DocsProduct | null {
  const normalized = path.replaceAll('\\', '/').toLowerCase();

  for (const [alias, slug] of Object.entries(PRODUCT_ALIASES)) {
    if (
      normalized.includes(`/${alias}/`) ||
      normalized.endsWith(`/${alias}`) ||
      normalized.includes(`/docs/${alias}`)
    ) {
      return slug;
    }
  }

  return null;
}

/**
 * Recupera guías completas para el asistente:
 * Orama (español) + expansión de paráfrasis + ranking por título/descripción.
 */
export async function retrieveGuidesForChat(options: {
  query: string;
  queries?: string[];
  limit?: number;
  activeProduct?: DocsProduct | null;
}): Promise<{
  query: string;
  queries: string[];
  guides: GuideDocument[];
  matchCount: number;
}> {
  const limit = options.limit ?? 4;
  const activeProduct = options.activeProduct ?? null;
  const allQueries = expandSearchQueries([
    options.query,
    ...(options.queries ?? []),
  ]);

  const oramaQueries = prioritizeQueriesForOrama(allQueries).slice(0, 5);

  const scores = new Map<string, number>();

  for (const page of source.getPages()) {
    if (!('getText' in page.data)) continue;

    let best = scoreTitleAgainstQueries(
      page.data.title,
      page.data.description ?? '',
      page.url,
      allQueries,
    );

    if (best <= 0) continue;

    const product = getProductFromPath(page.url);
    if (activeProduct && product === activeProduct) best += 45;
    else if (!product) best += 25;

    scores.set(page.url, (scores.get(page.url) ?? 0) + best);
  }

  const snippetLimit = Math.max(limit * 5, 20);
  const hits: SortedResult[] = [];

  for (const searchQuery of oramaQueries) {
    if (activeProduct) {
      hits.push(
        ...(await docsSearch.search(searchQuery, {
          tag: activeProduct,
          limit: snippetLimit,
        })),
      );
    }

    hits.push(
      ...(await docsSearch.search(searchQuery, {
        tag: 'todos',
        limit: snippetLimit,
      })),
    );
  }

  for (const [index, result] of hits.entries()) {
    const pageUrl = result.url.split('#')[0] ?? result.url;
    let score = scores.get(pageUrl) ?? 0;

    score += Math.max(snippetLimit - (index % snippetLimit), 1);
    if (result.type === 'page') score += 35;
    if (result.type === 'heading') score += 16;
    if (result.type === 'text') score += 5;

    const product = getProductFromPath(pageUrl);
    if (activeProduct && product === activeProduct) score += 20;
    if (!product) score += 10;

    const content = normalizeSearchQuery(String(result.content ?? ''));
    for (const searchQuery of oramaQueries) {
      const tokens = meaningfulTokens(searchQuery);
      const overlap = tokens.filter((token) => tokenMatchesText(content, token)).length;
      score += overlap * 12;
    }

    scores.set(pageUrl, score);
  }

  const rankedUrls = [...scores.entries()]
    .sort((a, b) => b[1] - a[1])
    .map(([url]) => url)
    .slice(0, limit);

  const guides = (
    await Promise.all(rankedUrls.map((url) => guideCache.get(url)))
  ).filter((guide): guide is GuideDocument => guide !== null);

  return {
    query: options.query,
    queries: allQueries,
    guides,
    matchCount: hits.length + scores.size,
  };
}

function prioritizeQueriesForOrama(queries: string[]): string[] {
  return [...queries].sort((a, b) => {
    const score = (value: string) => {
      const tokens = meaningfulTokens(value);
      return tokens.length * 2 + (value.split(' ').length <= 4 ? 2 : 0);
    };
    return score(b) - score(a);
  });
}

function createGuideCache() {
  const cache = new Map<string, Promise<GuideDocument | null>>();

  return {
    get(url: string): Promise<GuideDocument | null> {
      const cached = cache.get(url);
      if (cached) return cached;

      const promise = (async () => {
        const page = source.getPages().find((item) => item.url === url);
        if (!page || !('getText' in page.data)) return null;

        return {
          title: page.data.title,
          description: page.data.description ?? '',
          url: page.url,
          content: await getLLMText(page),
        } satisfies GuideDocument;
      })();

      cache.set(url, promise);
      return promise;
    },
  };
}
