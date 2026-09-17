import Image from 'next/image';
import { products } from '@/lib/products';

type ProductMarkProps = {
  slug: string;
  placement?: 'hero' | 'page' | 'sidebar';
};

export function ProductMark({ slug, placement = 'page' }: ProductMarkProps) {
  const product = products.find((item) => item.slug === slug);
  if (!product) return null;

  const wide = product.logoFit === 'wide';

  return (
    <span className={`snet-product-mark snet-product-mark--${placement}`} data-fit={product.logoFit}>
      <span className="snet-product-mark-icon">
        <Image
          src={product.logo}
          alt=""
          aria-hidden="true"
          width={wide ? 36 : 24}
          height={24}
          unoptimized
        />
      </span>
      {placement !== 'hero' ? (
        <span className="snet-product-mark-name">{product.name}</span>
      ) : null}
    </span>
  );
}

export function productSlugFromPathname(pathname: string) {
  if (pathname.includes('paginas-web')) return 'paginas-web';
  if (pathname.includes('google-workspace')) return 'google-workspace';
  if (pathname.includes('sistema-electoral')) return 'sistema-electoral';
  if (pathname.includes('chamilo')) return 'chamilo';
  if (pathname.includes('morce')) return 'morce';
  if (pathname.includes('recalh')) return 'recalh';
  return undefined;
}
