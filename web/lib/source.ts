import { docs } from '@/.source/server';
import { loader } from 'fumadocs-core/source';
import { createElement } from 'react';
import { chamiloSectionByName, chamiloSectionHrefs } from '@/lib/chamilo-nav';
import { googleWorkspaceSectionByName, googleWorkspaceSectionHrefs } from '@/lib/google-workspace-nav';
import { morceSectionByName, morceSectionHrefs } from '@/lib/morce-nav';
import { recalhSectionByName, recalhSectionHrefs } from '@/lib/recalh-nav';
import { wordpressSectionByName, wordpressSectionHrefs } from '@/lib/wordpress-nav';
import {
  BookOpen,
  BookOpenCheck,
  Building2,
  CalendarDays,
  CircleHelp,
  ClipboardList,
  FileText,
  FolderKanban,
  FolderOpen,
  Globe,
  GraduationCap,
  HardDrive,
  HeartHandshake,
  History,
  Images,
  Info,
  LayoutDashboard,
  LayoutTemplate,
  Link2,
  ListChecks,
  LogIn,
  Mail,
  MessagesSquare,
  Monitor,
  Presentation,
  Settings,
  Shield,
  Users,
  UsersRound,
  Vote,
  WandSparkles,
  type LucideIcon,
} from 'lucide-react';

const menuIcons: Record<string, LucideIcon> = {
  BookOpen,
  BookOpenCheck,
  Building2,
  CalendarDays,
  CircleHelp,
  ClipboardList,
  FileText,
  FolderKanban,
  FolderOpen,
  Globe,
  GraduationCap,
  HardDrive,
  HeartHandshake,
  History,
  Images,
  Info,
  LayoutDashboard,
  LayoutTemplate,
  Link2,
  ListChecks,
  LogIn,
  Mail,
  MessagesSquare,
  Monitor,
  Presentation,
  Settings,
  Shield,
  Users,
  UsersRound,
  Vote,
  WandSparkles,
};

const SECTION_BY_NAME = {
  ...wordpressSectionByName,
  ...chamiloSectionByName,
  ...morceSectionByName,
  ...recalhSectionByName,
  ...googleWorkspaceSectionByName,
};
const SECTION_LANDINGS = new Set<string>([
  ...wordpressSectionHrefs,
  ...chamiloSectionHrefs,
  ...morceSectionHrefs,
  ...recalhSectionHrefs,
  ...googleWorkspaceSectionHrefs,
]);

export const source = loader({
  baseUrl: '/docs',
  source: docs.toFumadocsSource(),
  pageTree: {
    transformers: [
      {
        separator(node) {
          const label = typeof node.name === 'string' ? node.name : '';
          const url = SECTION_BY_NAME[label];
          if (!url) return node;

          return {
            type: 'page' as const,
            name: node.name,
            url,
            $id: node.$id,
          };
        },
        folder(node, folderPath) {
          const normalized = folderPath.replaceAll('\\', '/');
          const productRoots = ['paginas-web', 'chamilo', 'morce', 'recalh', 'google-workspace'];
          const isProductRoot = productRoots.some(
            (product) => normalized.endsWith(`/${product}`) || folderPath === product,
          );

          if (!isProductRoot) return node;

          const seenLandings = new Set<string>();

          return {
            ...node,
            children: node.children.filter((child) => {
              const url = 'url' in child && child.url ? String(child.url) : '';
              if (child.type === 'page' && SECTION_LANDINGS.has(url)) {
                if (seenLandings.has(url)) return false;
                seenLandings.add(url);
              }
              return true;
            }),
          };
        },
      },
    ],
  },
  icon(icon) {
    if (!icon) return;

    const Icon = menuIcons[icon] ?? BookOpenCheck;
    return createElement(Icon, {
      className: 'snet-menu-icon',
      'aria-hidden': true,
    });
  },
});

type TreeNode = {
  type?: string;
  name?: unknown;
  url?: string;
  index?: { url?: string };
  children?: TreeNode[];
};

function nodeTouchesProduct(node: TreeNode, product: string): boolean {
  const haystack = `${node.url ?? ''} ${node.index?.url ?? ''} ${String(node.name ?? '')}`;
  if (haystack.includes(`/docs/${product}`) || haystack.includes(`/${product}`)) {
    return true;
  }
  return (node.children ?? []).some((child) => nodeTouchesProduct(child, product));
}

export function treeForProduct(tree: TreeNode, product: string) {
  const match = (tree.children ?? []).find((child) => nodeTouchesProduct(child, product));

  if (!match?.children) return tree;

  return {
    ...tree,
    children: match.children,
  };
}
