import type { Metadata } from 'next';
import { constructMetadata } from '@/lib/seo';
import { getBreadcrumbSchema, getFaqSchema, getServiceSchema } from '@/lib/schema';
import { JsonLd } from '@/components/common/json-ld';
import { contentTranslations } from '@/i18n/locales/pages/content';

export async function generateMetadata(): Promise<Metadata> {
  return constructMetadata({
    title: 'Видео Reels, Shorts и фото без съемок | Aiutante',
    description:
      'Автоматическое производство рекламного медиа-контента для брендов, ресторанов, бутиков и отелей: вирусные Reels, Shorts, видео с AI-аватарами и предметные каталоги без затрат на студии и моделей.',
    path: '/content',
    image: '/images/service_content_factory.webp',
    keywords: [
      'видео и фото нейросетью',
      'генерация Reels нейросетью',
      'создание Shorts ИИ',
      'AI аватары для бизнеса',
      'предметная фотосессия нейросетью',
      'карточки Wildberries Ozon нейросетью',
      'видеоконтент для маркетплейсов',
      'автоматизация видеомаркетинга',
      'производство рилс без съемок',
      'AI контент маркетинг',
    ],
  });
}

export default function ContentLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const breadcrumbSchema = getBreadcrumbSchema([
    { name: 'Главная', path: '/' },
    { name: 'Фото и видео', path: '/content' },
  ]);

  const serviceSchema = getServiceSchema({
    name: 'Создание Reels, Shorts, фотосессий и AI-аватаров',
    description:
      'Автоматизированное производство видео и фотоконтента для брендов и соцсетей без выездных съемок и фотостудий от 24 часов.',
    path: '/content',
    serviceType: 'AI Video & Photo Content Generation Studio',
    image: '/images/service_content_factory.webp',
    offerDescription: 'Бесплатные 3 тестовые генерации и расчет экономии бюджета',
  });

  const faqSchema = getFaqSchema(contentTranslations.ru.faq.items);

  return (
    <>
      <JsonLd id="breadcrumb-content" data={breadcrumbSchema} />
      <JsonLd id="service-content" data={serviceSchema} />
      <JsonLd id="faq-content" data={faqSchema} />
      {children}
    </>
  );
}
