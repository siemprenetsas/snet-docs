import Image from 'next/image';
import Link from '@/components/no-prefetch-link';
import { cn } from '@/lib/cn';

export function BrandMark({
  compact = false,
  linked = true,
  className,
}: {
  compact?: boolean;
  linked?: boolean;
  className?: string;
}) {
  const classNames = cn('snet-brand', compact && 'is-compact', className);
  const inner = (
    <>
      <Image
        src="/images/brand/siempre-net.png"
        alt="SIEMPRE.NET"
        width={48}
        height={48}
        className="snet-brand-mark"
        priority
        unoptimized
      />
      <span>
        <strong>SIEMPRE.NET</strong>
        <small>Centro de ayuda</small>
      </span>
    </>
  );

  if (!linked) {
    return <span className={classNames}>{inner}</span>;
  }

  return (
    <Link href="/" className={classNames}>
      {inner}
    </Link>
  );
}
