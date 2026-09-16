import Link from 'next/link';
import type { ComponentProps, CSSProperties, ReactNode } from 'react';
import { isExternalHref } from '@/lib/products';

type ProductLinkProps = {
  href: string;
  className?: string;
  children: ReactNode;
  onClick?: ComponentProps<'a'>['onClick'];
  style?: CSSProperties;
};

export function ProductLink({ href, className, children, onClick, style }: ProductLinkProps) {
  if (isExternalHref(href)) {
    return (
      <a href={href} className={className} style={style} onClick={onClick}>
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={className} style={style} onClick={onClick}>
      {children}
    </Link>
  );
}
