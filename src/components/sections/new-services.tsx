'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useI18n } from '@/i18n';
import { SERVICE_PAGES } from '@/lib/ru-pages';

const TEXT = {
  ru: {
    fit: { title: 'Примерка одежды на модели', text: 'Пришлите фото вещи, покажем её на модели. Первая картинка бесплатно и за 24 часа.', button: 'Посмотреть примерку', image: '/images/works/suit-look.webp' },
    cards: { title: 'Карточки товара', text: 'Набор для Wildberries и Ozon за 24 часа. Не шаблон, а в вашем стиле.', button: 'Посмотреть карточки', image: '/images/works/card-cream.webp' },
  },
  it: {
    fit: { title: 'I tuoi abiti sulla modella', text: 'Mandaci la foto di un capo e lo mostriamo indossato. Prima immagine gratis, in 24 ore.', button: 'Guarda gli abiti', image: '/images/works/suit-look.webp' },
    cards: { title: 'Immagini prodotto', text: '4 immagini per Amazon ed eBay in 24 ore a 30 €. Niente modelli pronti: tutto nel tuo stile.', button: 'Guarda le immagini', image: '/images/works/it-card-cream.webp' },
  },
};

/** Ссылки с главной на страницы примерки и карточек. На английском таких страниц пока нет */
export function NewServicesSection() {
  const { language } = useI18n();
  if (language === 'en') return null;
  const t = TEXT[language];
  const pages = SERVICE_PAGES[language];

  return (
    <section className="grid md:grid-cols-2 gap-4 sm:gap-6">
      {[{ ...t.fit, href: pages.fit }, { ...t.cards, href: pages.cards }].map((item) => (
        <Link key={item.href} href={item.href} className="group flex items-stretch overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
          <span className="flex flex-1 flex-col items-start p-5 sm:p-8">
            <span className="text-xl sm:text-2xl font-extrabold leading-tight text-[#03103b]">{item.title}</span>
            <span className="mt-3 text-base leading-snug text-slate-600">{item.text}</span>
            <span className="mt-auto pt-5"><span className="inline-block rounded-xl bg-[#0059c9] px-4 py-3 text-sm font-bold text-white transition-colors group-hover:bg-[#0049a6]">{item.button}</span></span>
          </span>
          <span className="relative w-[38%] shrink-0 min-h-[260px]">
            <Image src={item.image} alt="" fill sizes="(max-width: 768px) 38vw, 220px" className="object-cover object-top" />
          </span>
        </Link>
      ))}
    </section>
  );
}
