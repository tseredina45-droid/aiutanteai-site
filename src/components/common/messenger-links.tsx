'use client';

import { usePathname } from 'next/navigation';
import { isRuPage } from '@/lib/ru-pages';
import { SITE_CONFIG } from '@/lib/site-config';

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M3 21l1.65-4.8A9 9 0 1 1 8 19.5L3 21z" />
      <path d="M9 8.5c0 3.6 2.9 6.5 6.5 6.5l1-1.8-2.2-1.2-1 1a5 5 0 0 1-2.3-2.3l1-1L10.800 7.500 9 8.500z" fill="currentColor" stroke="none" />
    </svg>
  );
}

function TelegramIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M21 4L3 11l6 2.500L18 7l-6.500 8 6 4.500L21 4z" />
      <path d="M9 13.500V20l2.800-3.400" />
    </svg>
  );
}

const LINKS = [
  { label: 'WhatsApp', href: SITE_CONFIG.messengers.whatsapp, Icon: WhatsAppIcon, color: 'bg-[#0f7a3d] hover:bg-[#0b6331]' },
  { label: 'Telegram', href: SITE_CONFIG.messengers.telegram, Icon: TelegramIcon, color: 'bg-[#0f6cab] hover:bg-[#0b588c]' },
];

/** Кнопки с подписями для подвала */
export function MessengerLinks() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3 mb-6">
      {LINKS.map(({ label, href, Icon, color }) => (
        <a key={label} href={href} target="_blank" rel="noopener noreferrer" className={`inline-flex items-center gap-2 h-11 px-5 rounded-xl text-white text-sm font-bold transition-colors ${color}`}>
          <Icon className="h-5 w-5" />
          {label}
        </a>
      ))}
    </div>
  );
}

/** Круглые кнопки справа на всех страницах. Подняты, потому что нижний правый угол занимает значок Netlify */
export function MessengerFloating() {
  // На рекламных страницах для России оставляем только Telegram
  const ruPage = isRuPage(usePathname());
  const links = ruPage ? LINKS.filter((l) => l.label === 'Telegram') : LINKS;
  return (
    <div className="fixed bottom-24 right-4 z-40 flex flex-col gap-3">
      {links.map(({ label, href, Icon, color }) => (
        <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label} title={label} className={`flex h-12 w-12 items-center justify-center rounded-full text-white shadow-lg transition-colors ${color}`}>
          <Icon className="h-6 w-6" />
        </a>
      ))}
    </div>
  );
}
