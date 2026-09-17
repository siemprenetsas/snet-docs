'use client';

import { Check, ChevronsUpDown, SquareArrowOutUpRight } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { ProductLink } from '@/components/product-link';
import { products } from '@/lib/products';
import { ProductMark } from '@/components/product-mark';

export function ProductSelector({ currentSlug }: { currentSlug: string }) {
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const current = products.find((product) => product.slug === currentSlug);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!open) return;

    const onPointer = (event: MouseEvent) => {
      const target = event.target as Node;
      if (triggerRef.current?.contains(target) || menuRef.current?.contains(target)) return;
      setOpen(false);
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    const onReposition = () => setOpen(false);

    document.addEventListener('mousedown', onPointer);
    document.addEventListener('keydown', onKey);
    window.addEventListener('resize', onReposition);
    window.addEventListener('scroll', onReposition, true);

    return () => {
      document.removeEventListener('mousedown', onPointer);
      document.removeEventListener('keydown', onKey);
      window.removeEventListener('resize', onReposition);
      window.removeEventListener('scroll', onReposition, true);
    };
  }, [open]);

  if (!current) return null;

  const rect = open ? triggerRef.current?.getBoundingClientRect() : null;

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        className="snet-product-selector-trigger"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={`Producto actual: ${current.name}. Cambiar de producto`}
        onClick={() => setOpen((value) => !value)}
      >
        <ProductMark slug={current.slug} placement="sidebar" />
        <ChevronsUpDown className="snet-product-selector-chevron" aria-hidden="true" />
      </button>
      {mounted && open && rect
        ? createPortal(
            <div
              ref={menuRef}
              className="snet-product-selector-menu"
              role="listbox"
              aria-label="Productos"
              style={{
                top: rect.bottom + 6,
                left: rect.left,
                width: Math.max(rect.width, 264),
              }}
            >
              <p className="snet-product-selector-label">Productos</p>
              <ul>
                {products.map((product) => {
                  const selected = product.slug === current.slug;

                  return (
                    <li key={product.slug}>
                      <ProductLink
                        href={product.href}
                        className="snet-product-selector-option"
                        onClick={() => setOpen(false)}
                      >
                        <span className="snet-product-selector-option-icon" data-fit={product.logoFit}>
                          <img src={product.logo} alt="" width={20} height={20} />
                        </span>
                        <span className="snet-product-selector-option-copy">
                          <strong>{product.name}</strong>
                          <small>{product.description}</small>
                        </span>
                        {product.external ? (
                          <SquareArrowOutUpRight
                            className="snet-product-selector-external"
                            aria-hidden="true"
                          />
                        ) : null}
                        <Check
                          className="snet-product-selector-check"
                          data-selected={selected || undefined}
                          aria-hidden="true"
                        />
                      </ProductLink>
                    </li>
                  );
                })}
              </ul>
            </div>,
            document.body,
          )
        : null}
    </>
  );
}
