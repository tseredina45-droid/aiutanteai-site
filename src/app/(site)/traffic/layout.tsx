import type { Metadata } from 'next';
import { constructMetadata } from '@/lib/seo';
import { getBreadcrumbSchema, getFaqSchema, getServiceSchema } from '@/lib/schema';
import { JsonLd } from '@/components/common/json-ld';
import { trafficTranslations } from '@/i18n/locales/pages/traffic';

export async function generateMetadata(): Promise<Metadata> {
  return constructMetadata({
    title: 'Лидогенерация и контекстная реклама под ключ | Яндекс Директ, Google Ads, Карты | Aiutante',
    description:
      'Привлечение платежеспособных клиентов для бизнеса: контекстная реклама в поиске (Яндекс Директ, Google Ads), продвижение на Яндекс Картах и в Google Business Profile с гарантией окупаемости до 4x.',
    path: '/traffic',
    image: '/images/service_traffic_google.webp',
    keywords: [
      'лидогенерация под ключ',
      'реклама в поиске',
      'Яндекс Директ для бизнеса',
      'Google Ads контекст',
      'продвижение на Яндекс Картах',
      'Google Business Profile SEO',
      'привлечение клиентов',
      'локальное SEO на картах',
      'окупаемость рекламы ROAS',
      'лидогенерация B2B и B2C',
    ],
  });
}

export default function TrafficLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const breadcrumbSchema = getBreadcrumbSchema([
    { name: 'Главная', path: '/' },
    { name: 'Трафик и лидогенерация', path: '/traffic' },
  ]);

  const serviceSchema = getServiceSchema({
    name: 'Лидогенерация и контекстная реклама под ключ (Яндекс, Google, Карты)',
    description:
      'Настройка и ведение рекламных кампаний в поиске и на картах с прозрачной сквозной аналитикой и связкой с CRM.',
    path: '/traffic',
    serviceType: 'Search Engine Advertising & Local Lead Generation Agency',
    image: '/images/service_traffic_google.webp',
    offerDescription: 'Бесплатный аудит текущей рекламы и прогноз окупаемости за 24 часа',
  });

  const faqSchema = getFaqSchema(trafficTranslations.ru.faq.items);

  return (
    <>
      <JsonLd id="breadcrumb-traffic" data={breadcrumbSchema} />
      <JsonLd id="service-traffic" data={serviceSchema} />
      <JsonLd id="faq-traffic" data={faqSchema} />
      {children}
    </>
  );
}
