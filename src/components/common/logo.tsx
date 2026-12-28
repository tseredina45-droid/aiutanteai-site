import Image from 'next/image';
import Link from 'next/link';

interface LogoProps {
  className?: string;
  signClassName?: string;
  brandClassName?: string;
  href?: string;
  priority?: boolean;
}

export function Logo({
  className = '',
  signClassName = 'h-7 sm:h-9 md:h-10 w-auto object-contain group-hover:scale-105 transition-transform shrink-0',
  brandClassName = 'h-5 sm:h-6 md:h-7 w-auto object-contain group-hover:opacity-90 transition-opacity shrink-0',
  href = '/',
  priority = true,
}: LogoProps) {
  return (
    <Link
      href={href}
      className={`inline-flex items-center gap-2 sm:gap-3 group shrink-0 ${className}`}
      aria-label="Aiutante AI"
    >
      <Image
        src="/alutante-logo-sign.webp"
        alt="Aiutante AI — Логотип"
        width={50}
        height={40}
        priority={priority}
        className={signClassName}
      />
      <Image
        src="/aiutante-logo-brand.webp"
        alt="Aiutante AI"
        width={180}
        height={31}
        priority={priority}
        className={brandClassName}
      />
    </Link>
  );
}
