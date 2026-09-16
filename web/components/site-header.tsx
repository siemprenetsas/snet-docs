'use client';

import Link from 'next/link';
import { ArrowUpRight, ChevronDown, Menu, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { BrandMark } from '@/components/brand-mark';
import { ReadingControls } from '@/components/reading-controls';

import { ProductLink } from '@/components/product-link';
import { products } from '@/lib/products';
import { siteLinks } from '@/lib/site-links';

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const productsMenu = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    function closeProductsMenu(event: PointerEvent) {
      const menu = productsMenu.current;
      if (!menu?.open) return;
      if (menu.contains(event.target as Node)) return;
      menu.open = false;
    }

    document.addEventListener('pointerdown', closeProductsMenu);
    return () => document.removeEventListener('pointerdown', closeProductsMenu);
  }, []);

  return (
    <header className="snet-header">
      <div className="snet-header-inner">
        <BrandMark />
        <button type="button" className="snet-menu-toggle" aria-label={open ? 'Cerrar menú' : 'Abrir menú'} aria-expanded={open} aria-controls="main-navigation" onClick={() => setOpen(!open)}>
          {open ? <X /> : <Menu />}
        </button>
        <nav id="main-navigation" className="snet-header-nav" data-open={open} aria-label="Navegación principal">
          <Link href="/" onClick={() => setOpen(false)}>Inicio</Link>
          <details
            ref={productsMenu}
            className="snet-nav-dropdown"
            onKeyDown={(event) => {
              if (event.key === 'Escape') {
                event.currentTarget.open = false;
                event.currentTarget.querySelector('summary')?.focus();
              }
            }}
          >
            <summary>Productos <ChevronDown aria-hidden="true" /></summary>
            <div className="snet-dropdown-panel">
              <Link href="/#productos" onClick={() => setOpen(false)}>Todos los productos</Link>
              {products.map((product) => (
                <ProductLink key={product.slug} href={product.href} onClick={() => setOpen(false)}>
                  {product.name}
                </ProductLink>
              ))}
            </div>
          </details>
          <a href={siteLinks.webinars} target="_blank" rel="noopener noreferrer">Webinar <ArrowUpRight aria-hidden="true" /></a>
          <a href={siteLinks.about} target="_blank" rel="noopener noreferrer">Nosotros <ArrowUpRight aria-hidden="true" /></a>
          <Link className="snet-nav-contact" href="/#atencion" onClick={() => setOpen(false)}>Contáctenos</Link>
        </nav>
        <ReadingControls />
      </div>
    </header>
  );
}


