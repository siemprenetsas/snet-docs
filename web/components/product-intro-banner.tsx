import Image from 'next/image';
import { ProductMark } from '@/components/product-mark';
import { products } from '@/lib/products';

const PRODUCT_INTRO_HERO: Record<string, string> = {
  chamilo: '/images/chamilo/hero.webp',
  morce: '/images/morce/hero.webp',
  recalh: '/images/recalh/hero.webp',
  'paginas-web': '/images/paginas-web/hero.webp',
  'google-workspace': '/images/google-workspace/hero.webp',
  'sistema-electoral': '/images/sistema-electoral/hero.webp',
};

export function ProductIntroBanner({
  slug,
  title,
  description,
}: {
  slug: string;
  title: string;
  description?: string;
}) {
  const product = products.find((item) => item.slug === slug);
  const heroSrc = PRODUCT_INTRO_HERO[slug];
  if (!product) return null;

  return (
    <header className="snet-product-intro">
      {heroSrc ? (
        <div className="snet-product-intro-media" aria-hidden="true">
          <Image
            src={heroSrc}
            alt=""
            fill
            priority
            sizes="(min-width: 1024px) 52rem, 100vw"
            unoptimized
          />
        </div>
      ) : null}
      <div className="snet-product-intro-content">
        <p className="snet-product-intro-kicker">
          <ProductMark slug={slug} placement="hero" />
          <span>{product.description}</span>
        </p>
        <h1 className="snet-product-intro-title">{title}</h1>
        {description ? (
          <p className="snet-product-intro-description">{description}</p>
        ) : null}
      </div>
    </header>
  );
}
