import { docs } from '@/.source/server';
import { loader } from 'fumadocs-core/source';
import { chamiloSectionByName, chamiloSectionHrefs } from '@/lib/chamilo-nav';
import { iconNameForHref } from '@/lib/docs-icons';
import { googleWorkspaceSectionByName, googleWorkspaceSectionHrefs } from '@/lib/google-workspace-nav';
import { morceSectionByName, morceSectionHrefs } from '@/lib/morce-nav';
import { recalhSectionByName, recalhSectionHrefs } from '@/lib/recalh-nav';
import { sistemaElectoralSectionByName, sistemaElectoralSectionHrefs } from '@/lib/sistema-electoral-nav';
import { wordpressSectionByName, wordpressSectionHrefs } from '@/lib/wordpress-nav';

const SECTION_BY_NAME = {
  ...wordpressSectionByName,
  ...chamiloSectionByName,
  ...morceSectionByName,
  ...recalhSectionByName,
  ...googleWorkspaceSectionByName,
  ...sistemaElectoralSectionByName,
};
const SECTION_LANDINGS = new Set<string>([
  ...wordpressSectionHrefs,
  ...chamiloSectionHrefs,
  ...morceSectionHrefs,
  ...recalhSectionHrefs,
  ...googleWorkspaceSectionHrefs,
  ...sistemaElectoralSectionHrefs,
]);

type TreeNode = {
  type?: string;
  name?: unknown;
  url?: string;
  icon?: unknown;
  $id?: string;
  children?: TreeNode[];
};

function withMenuIcon(node: TreeNode): TreeNode {
  if (node.type === 'separator') {
    const label = typeof node.name === 'string' ? node.name : '';
    const url = SECTION_BY_NAME[label];
    if (!url) return node;
    return {
      type: 'page',
      name: node.name,
      url,
      $id: node.$id,
      icon: iconNameForHref(url),
    };
  }

  if (node.type === 'page' && node.url) {
    return {
      ...node,
      icon: typeof node.icon === 'string' ? node.icon : iconNameForHref(node.url),
    };
  }

  if (node.type === 'folder' && node.children) {
    return {
      ...node,
      children: node.children.map(withMenuIcon),
    };
  }

  return node;
}

export const source = loader({
  baseUrl: '/docs',
  source: docs.toFumadocsSource(),
  pageTree: {
    transformers: [
      {
        separator(node) {
          return withMenuIcon(node) as typeof node;
        },
        folder(node, folderPath) {
          const stamped = withMenuIcon(node);
          const normalized = folderPath.replaceAll('\\', '/');
          const productRoots = ['paginas-web', 'chamilo', 'morce', 'recalh', 'google-workspace', 'sistema-electoral'];
          const isProductRoot = productRoots.some(
            (product) => normalized.endsWith(`/${product}`) || folderPath === product,
          );

          if (!isProductRoot) return stamped as typeof node;

          const product = productRoots.find(
            (slug) => normalized.endsWith(`/${slug}`) || folderPath === slug,
          );
          const productIndexUrl = product ? `/docs/${product}` : '';
          const seenLandings = new Set<string>();

          return {
            ...stamped,
            children: (stamped.children ?? []).filter((child) => {
              const url = 'url' in child && child.url ? String(child.url) : '';
              if (productIndexUrl && child.type === 'page' && url === productIndexUrl) {
                return false;
              }
              if (child.type === 'page' && SECTION_LANDINGS.has(url)) {
                if (seenLandings.has(url)) return false;
                seenLandings.add(url);
              }
              return true;
            }),
          } as typeof node;
        },
      },
    ],
  },
  icon(icon) {
    return icon;
  },
});

export { treeForProduct } from '@/lib/product-tree';
