import Image from 'next/image';
import Link from '@/components/no-prefetch-link';
import type { CSSProperties } from 'react';
import { ArrowRight, LifeBuoy } from 'lucide-react';
import { ProductLink } from '@/components/product-link';
import { products } from '@/lib/products';

type ProductCampusProps = {
  productCount?: number;
};

export function ProductCampus({ productCount = products.length }: ProductCampusProps) {
  return (
    <div id="productos" className="snet-stage-picker" aria-labelledby="snet-campus-title">
      <div className="snet-stage-picker-heading">
        <div>
          <p className="snet-eyebrow">Nuestros productos</p>
          <h2 id="snet-campus-title">¿Con qué producto necesita ayuda?</h2>
        </div>
        <span className="snet-stage-picker-badge">{productCount} espacios disponibles</span>
      </div>

      <ul className="snet-product-grid">
        {products.map((product) => (
          <li key={product.slug}>
            <ProductLink
              href={product.href}
              className="snet-product-card"
              style={{ '--product-accent': product.accent } as CSSProperties}
            >
              <span className="snet-product-logo" data-fit={product.logoFit}>
                <Image
                  src={product.logo}
                  alt=""
                  width={120}
                  height={80}
                  unoptimized
                />
              </span>
              <span className="snet-product-copy">
                <strong>{product.name}</strong>
                <small>{product.description}</small>
              </span>
              <ArrowRight className="snet-product-arrow" aria-hidden="true" />
            </ProductLink>
          </li>
        ))}
        <li>
          <Link href="#atencion" className="snet-product-card snet-product-help">
            <span className="snet-help-symbol" aria-hidden="true">
              <LifeBuoy />
            </span>
            <span className="snet-product-copy">
              <strong>¿Necesita orientación?</strong>
              <small>Le ayudamos a encontrar la información que busca.</small>
            </span>
            <ArrowRight className="snet-product-arrow" aria-hidden="true" />
          </Link>
        </li>
      </ul>

      <p className="snet-stage-note">
        Dentro de cada producto encontrará las guías organizadas por proceso.
      </p>
    </div>
  );
}
