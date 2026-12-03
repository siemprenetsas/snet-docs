'use client';

import { usePathname } from 'next/navigation';
import { useEffect } from 'react';
import { chamiloSectionHrefs } from '@/lib/chamilo-nav';
import { googleWorkspaceSectionHrefs } from '@/lib/google-workspace-nav';
import { morceSectionHrefs } from '@/lib/morce-nav';
import { recalhSectionHrefs } from '@/lib/recalh-nav';
import { sistemaElectoralSectionHrefs } from '@/lib/sistema-electoral-nav';
import { wordpressSectionHrefs } from '@/lib/wordpress-nav';

/** Marca el título de agrupación activo, como en sinai-docs. */
export function SidebarMenuDecoration() {
  const pathname = usePathname();

  useEffect(() => {
    const sidebars = [
      document.getElementById('nd-sidebar'),
      document.getElementById('nd-sidebar-mobile'),
    ].filter(Boolean) as HTMLElement[];

    const sectionHrefs = new Set([
      ...wordpressSectionHrefs,
      ...chamiloSectionHrefs,
      ...morceSectionHrefs,
      ...recalhSectionHrefs,
      ...googleWorkspaceSectionHrefs,
      ...sistemaElectoralSectionHrefs,
    ]);

    const markSectionTitles = (sidebar: HTMLElement) => {
      sidebar.querySelectorAll<HTMLAnchorElement>('a[href]').forEach((link) => {
        const href = link.getAttribute('href') ?? '';
        const isSection = sectionHrefs.has(href);
        if (!isSection) {
          link.removeAttribute('data-snet-section-title');
          link.removeAttribute('data-snet-active-branch');
          return;
        }

        link.setAttribute('data-snet-section-title', '');
        const active = pathname === href || pathname.startsWith(`${href}/`);
        if (active) link.setAttribute('data-snet-active-branch', '');
        else link.removeAttribute('data-snet-active-branch');
      });
    };

    sidebars.forEach(markSectionTitles);
    const observers = sidebars.map((sidebar) => {
      const observer = new MutationObserver(() => markSectionTitles(sidebar));
      observer.observe(sidebar, { childList: true, subtree: true });
      return observer;
    });

    return () => observers.forEach((observer) => observer.disconnect());
  }, [pathname]);

  return null;
}
