'use client';

import * as React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  CheckCircle2,
} from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { ContactForm } from '@/components/forms/contact-form';
import { useI18n } from '@/i18n';

export function ServicesSection() {
  const { t, language } = useI18n();
  const [isModalOpen, setIsModalOpen] = React.useState(false);
  const [modalTitle, setModalTitle] = React.useState(t.contactForm.title);

  const openConsultModal = (title: string) => {
    setModalTitle(title);
    setIsModalOpen(true);
  };

  const servicesData = React.useMemo(() => {
    if (language === 'it') {
      return [
        {
          num: '01',
          badge: 'Customer Service & Vendite 24/7',
          title: 'Venditore Intelligente e Customer Service 24/7',
          desc: 'L’assistente AI risponde ai clienti in 1 secondo su WhatsApp, Telegram e sul sito web. Conosce tutti i prodotti, servizi e prezzi, parla in 30 lingue e guida all’acquisto o prenotazione 24/7 senza intervento umano.',
          bullets: [
            'Risposta immediata ai clienti in 1–2 secondi anche di notte e nei festivi',
            'Integrazione con calendari, CRM e sistemi di prenotazione',
            'Follow-up automatico e recupero carrelli/chat interrotte',
          ],
          href: '/seller',
          image: '/images/service_smart_seller.webp',
          alt: 'Venditore intelligente 24/7',
        },
        {
          num: '02',
          badge: 'Traffico Mirato & Siti Veloci',
          title: 'Campagne Google Ads & Google Maps + Siti Rapidi',
          desc: 'Configuriamo la pubblicità su ricerca e mappe. Creiamo siti veloci con pulsante di chiamata e statistiche chiare sulle richieste.',
          bullets: [
            'Pubblicità su Google Search e Google Maps',
            'Sito veloce e comodo da smartphone',
            'Parole chiave scelte per il tuo servizio',
          ],
          href: '/traffic',
          image: '/images/service_traffic_google.webp',
          alt: 'Google Ads & Maps Traffic',
        },
        {
          num: '03',
          badge: 'Foto e video per i social',
          title: 'Reels, Shorts e foto senza set',
          desc: 'Contenuti fotografici e video su misura per il tuo brand senza costi di troupe o tentativi amatoriali. Foto di piatti reali, interni e avatar parlanti AI con montaggio virale per un mese intero.',
          bullets: [
            'Contenuti personalizzati per vendere invece di immagini stock astratte',
            'Più formati pronti da un solo set di foto',
            'Avatar fotorealistici con pronuncia madrelingua perfetta (EN, IT, DE, FR)',
          ],
          href: '/content',
          image: '/images/service_content_factory.webp',
          alt: 'Reels',
        },
        {
          num: '04',
          badge: 'Fashion AI per Boutique e Showroom',
          title: 'Prova Virtuale di Abbigliamento per Boutique',
          desc: 'Trasforma le foto dei capi su gruccia in scatti da rivista di alta moda con top model in 24 ore. Su richiesta configuriamo anche la prova online per il tuo negozio: il cliente manda una sua foto e si vede con il capo addosso.',
          bullets: [
            'Fedeltà a tessuto, taglio e colore',
            'Scelta della tipologia di modella, taglie (XS–Plus) e location prestigiose',
            'Prova online da una foto per il tuo negozio, configurata su richiesta',
          ],
          href: '/it/prova-abiti',
          image: '/images/service_virtual_tryon.webp',
          alt: 'Virtual Try-On Fashion AI',
        },
      ];
    }
    if (language === 'en') {
      return [
        {
          num: '01',
          badge: 'Customer Service & 24/7 Sales',
          title: 'Smart 24/7 Seller & Customer Receptionist',
          desc: 'The digital sales assistant welcomes clients in 1 second across WhatsApp, Telegram, and website. It knows your full catalog, speaks 30 languages, qualifies inquiries, and closes bookings or orders 24/7 without staff involvement.',
          bullets: [
            'Instant replies to customers within 1–2 seconds even at night',
            'Direct sync with calendars, CRM, and booking software',
            'Automated gentle follow-ups for abandoned chats and quotes',
          ],
          href: '/seller',
          image: '/images/service_smart_seller.webp',
          alt: 'Smart 24/7 Seller',
        },
        {
          num: '02',
          badge: 'High-Intent Traffic & Fast Sites',
          title: 'Google Ads & Google Maps + High-Speed Websites',
          desc: 'We set up search and maps advertising and build fast websites with a call button and clear lead analytics.',
          bullets: [
            'Advertising on Google Search and Google Maps',
            'Blazing fast 0.8-second load speed even on weak mobile connections',
            'Precision targeting for maximum return on ad spend',
          ],
          href: '/traffic',
          image: '/images/service_traffic_google.webp',
          alt: 'Google Ads & Maps Traffic',
        },
        {
          num: '03',
          badge: 'Viral Videos & Visual Content',
          title: 'Reels, Shorts and photos without a shoot',
          desc: 'Bespoke visual content created for your business goals without expensive camera crews or failed DIY attempts. Studio-grade food photos, interior showcases, and AI talking avatars a month in advance.',
          bullets: [
            'Tailored assets that drive bookings instead of generic stock imagery',
            'Several ready formats from one set of photos',
            'Photorealistic multilingual talking avatars with native pronunciation',
          ],
          href: '/content',
          image: '/images/service_content_factory.webp',
          alt: 'Reels',
        },
        {
          num: '04',
          badge: 'Fashion AI for Boutiques & Showrooms',
          title: 'Virtual Clothing Try-On for Boutiques',
          desc: 'Turn smartphone hanger photos into luxury fashion editorial lookbooks with top models in 24 hours. On request we also set up online try-on for your store: a shopper sends a photo and sees the item on themselves.',
          bullets: [
            'Fabric texture, cut and color preserved',
            'Select model look, size (XS to Plus), and aesthetic backdrops',
            'Online photo try-on for your store, set up on request',
          ],
          href: '/try-on',
          image: '/images/service_virtual_tryon.webp',
          alt: 'Virtual Try-On Fashion AI',
        },
      ];
    }
    return [
      {
        num: '01',
        badge: 'Клиентский сервис & Продажи 24/7',
        title: 'Умный продавец и клиентский сервис 24/7',
        desc: 'Электронный продавец встречает клиентов за 1 секунду в WhatsApp, Telegram, Viber, VK и на сайте. Знает все товары, услуги и цены, общается на 30 языках без акцента, квалифицирует заявки и доводит до бронирования и оплаты 24/7 без участия менеджеров.',
        bullets: [
          'Мгновенный ответ туристам и клиентам за 1–2 секунды даже ночью',
          'Синхронизация с календарями, CRM и системами бронирования',
          'Автоматический мягкий дожим забытых диалогов и броней',
        ],
        href: '/seller',
        image: '/images/service_smart_seller.webp',
        alt: 'Умный продавец и клиентский сервис 24/7',
      },
      {
        num: '02',
        badge: 'Горячий трафик & Конверсионные сайты',
        title: 'Реклама в Поиске, Картах + Быстрые сайты',
        desc: 'Настраиваем рекламу в поиске и на картах. Делаем быстрые сайты с кнопкой звонка и понятной аналитикой заявок.',
        bullets: [
          'Реклама в поиске и на картах',
          'Быстрый сайт, удобный на телефоне',
          'Подбор ключевых фраз под вашу услугу',
        ],
        href: '/traffic',
        image: '/images/service_traffic_google.webp',
        alt: 'Реклама в Поиске и на Картах',
      },
      {
        num: '03',
        badge: 'Вирусное видео & Визуальный контент',
        title: 'Reels, Shorts и фото без съемок',
        desc: 'Индивидуальный контент под конкретные цели вашего бизнеса без фотографов и без слива времени и денег на самостоятельные генерации. Продающие фото реальных блюд и интерьеров, цифровые AI-ведущие и трендовый монтаж на месяц вперед.',
        bullets: [
          'Индивидуальный контент под цели бизнеса вместо абстрактных картинок',
          'Несколько готовых форматов из одного набора фото',
          'Фотореалистичные аватары Talking Heads на RU, EN, IT, DE',
        ],
        href: '/content',
        image: '/images/service_content_factory.webp',
        alt: 'Фото блюд и вирусные Reels',
      },
      {
        num: '04',
        badge: 'Fashion AI для бутиков и шоурумов',
        title: 'Виртуальная примерка одежды для шоурумов',
        desc: 'Превращение фото вещи на вешалке в кадр из глянцевого журнала с топ-моделью от 24 часов. По запросу настроим онлайн-примерку для вашего магазина: клиент присылает своё фото и видит вещь на себе.',
        bullets: [
          'Сохраняем фактуру ткани, крой и цвет',
          'Выбор типажа модели, комплекции (XS–Plus) и стильных локаций',
          'Онлайн-примерка по фото для вашего магазина, настроим по запросу',
        ],
        href: '/primerka',
        image: '/images/service_virtual_tryon.webp',
        alt: 'Виртуальная примерка одежды и лукбук Haute Couture',
      },
    ];
  }, [language]);

  return (
    <section id="solutions" className="w-full space-y-6 sm:space-y-12 scroll-mt-24">
      {servicesData.map((service, idx) => (
        <div
          key={idx}
          className="bg-white rounded-2xl sm:rounded-3xl border border-slate-200 p-4 sm:p-8 md:p-12 shadow-sm relative overflow-hidden transition-all hover:shadow-3xl"
        >
          <div className="grid grid-cols-1 gap-6 sm:gap-10 lg:grid-cols-12 lg:items-center">
            {/* Левая колонка */}
            <div className="space-y-4 sm:space-y-6 lg:col-span-7 text-left">
              <div className="flex items-center gap-2.5 sm:gap-3 flex-wrap">
                <div className="h-9 w-9 sm:h-12 sm:w-12 rounded-xl sm:rounded-2xl bg-blue-50 text-[#0171fe] border border-blue-200 font-black text-sm sm:text-base flex items-center justify-center shadow-xs shrink-0">
                  {service.num}
                </div>
                <span className="text-xs sm:text-xs font-bold uppercase tracking-wider text-[#0171fe] bg-blue-50/70 border border-blue-200 px-3 py-1 sm:py-1.5 rounded-full">
                  {service.badge}
                </span>
              </div>

              <h2 className="text-2xl sm:text-2xl md:text-3xl font-black text-[#03103b] leading-snug tracking-tight">
                {service.title}
              </h2>

              <p className="text-base sm:text-sm md:text-base text-slate-600 leading-relaxed font-normal">
                {service.desc}
              </p>

              <ul className="space-y-2.5 text-sm sm:text-sm text-slate-700 font-medium">
                {service.bullets.map((b, bIdx) => (
                  <li key={bIdx} className="flex items-start gap-2.5">
                    <CheckCircle2 className="h-4 w-4 text-[#0171fe] shrink-0 mt-0.5" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>

              {/* 2 кнопки: Консультация и Подробнее */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2 w-full sm:w-auto">
                <button
                  onClick={() => openConsultModal(`${t.common.consultationBtn}: ${service.title}`)}
                  className="shimmer-btn text-white font-black text-sm uppercase tracking-wider px-8 py-4 rounded-xl shadow-md cursor-pointer transition-transform hover:-translate-y-0.5 w-full sm:w-auto"
                >
                  {t.common.consultationBtn}
                </button>
                <Link
                  href={service.href}
                  className="w-full sm:w-auto inline-flex items-center justify-center rounded-xl border-2 border-slate-300 bg-white hover:bg-slate-50 text-[#03103b] font-black text-sm uppercase tracking-wider px-8 py-4 shadow-xs transition-all cursor-pointer text-center"
                  aria-label={`${t.common.learnMoreBtn}: ${service.title}`}
                >
                  {t.common.learnMoreBtn}
                </Link>
              </div>
            </div>

            {/* Правая колонка: Премиальная визуализация */}
            <div className="lg:col-span-5">
              <div className="relative rounded-xl sm:rounded-2xl overflow-hidden border border-slate-200 shadow-md bg-slate-50 group">
                <Image
                  src={service.image}
                  alt={service.alt}
                  width={600}
                  height={450}
                  className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </div>
      ))}

      {/* Модальное окно записи на консультацию */}
      <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
        <DialogContent className="max-w-[92vw] sm:max-w-md bg-white border border-slate-200 shadow-2xl p-5 sm:p-6 rounded-2xl">
          <DialogHeader>
            <DialogTitle className="text-base sm:text-lg font-bold text-[#03103b] text-center uppercase tracking-wide">
              {modalTitle}
            </DialogTitle>
          </DialogHeader>
          <p className="text-xs text-muted-foreground text-center mb-4">
            {t.contactForm.subtitle}
          </p>
          <ContactForm onSuccess={() => setIsModalOpen(false)} />
        </DialogContent>
      </Dialog>
    </section>
  );
}
