import Image from 'next/image';
import Link from 'next/link';
import { cn } from '@/lib/cn';

export function BrandMark({
  compact = false,
  className,
}: {
  compact?: boolean;
  className?: string;
}) {
  return (
    <Link href="/" className={cn('snet-brand', compact && 'is-compact', className)}>
      <Image
        src="/images/brand/siempre-net.png"
        alt=""
        width={48}
        height={48}
        className="snet-brand-mark"
        priority
      />
      <span>
        <strong>SIEMPRE.NET</strong>
        <small>Centro de ayuda</small>
      </span>
    </Link>
  );
}
