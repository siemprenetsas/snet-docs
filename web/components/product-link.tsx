import Link from '@/components/no-prefetch-link';
import type { ComponentProps, CSSProperties, ReactNode } from 'react';
import { isExternalHref, opensInNewWindow } from '@/lib/products';

type ProductLinkProps = {
  href: string;
  className?: string;
  children: ReactNode;
  onClick?: ComponentProps<'a'>['onClick'];
  style?: CSSProperties;
};

export function ProductLink({ href, className, children, onClick, style }: ProductLinkProps) {
  const newWindow = opensInNewWindow(href);

  if (isExternalHref(href) || newWindow) {
    return (
      <a
        href={href}
        className={className}
        style={style}
        onClick={onClick}
        {...(newWindow ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      >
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
