import type { Metadata } from 'next';
import { constructMetadata } from '@/lib/seo';
import { getBreadcrumbSchema, getFaqSchema, getServiceSchema } from '@/lib/schema';
import { JsonLd } from '@/components/common/json-ld';
import { tryOnTranslations } from '@/i18n/locales/pages/try-on';

export async function generateMetadata(): Promise<Metadata> {
  return constructMetadata({
    title: 'Виртуальная примерка одежды AI для интернет-магазинов, Wildberries и шоурумов',
    description:
      'Интерактивная виртуальная примерка одежды на базе нейросетей для бутиков, каталогов и маркетплейсов. Фотосессии одежды с топ-моделями без студий от 24 часов. Рост конверсии до 2.5x.',
    path: '/try-on',
    image: '/images/service_virtual_tryon.webp',
    keywords: [
      'виртуальная примерка одежды',
      'AI примерка одежды',
      'генерация моделей для каталога',
      'фотосессия одежды нейросетью',
      'виджет примерки для интернет магазина',
      'примерка одежды Wildberries Ozon',
      'каталожная съемка одежды нейросетью',
      'AI fashion model generator',
      'лукбук одежды нейросетью',
      'снижение возвратов одежды',
    ],
  });
}

export default function TryOnLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const breadcrumbSchema = getBreadcrumbSchema([
    { name: 'Главная', path: '/' },
    { name: 'Виртуальная примерка', path: '/try-on' },
  ]);

  const serviceSchema = getServiceSchema({
    name: 'Виртуальная примерка одежды AI и генерация лукбуков',
    description:
      'Генерация каталожных фотосессий и виртуальная примерка одежды на базе нейросетей для бутиков, интернет-магазинов и маркетплейсов от 24 часов.',
    path: '/try-on',
    serviceType: 'Virtual Fitting Room & AI Fashion Lookbook Generator',
    image: '/images/service_virtual_tryon.webp',
    offerDescription: 'Бесплатная примерка 1 вещи и расчет окупаемости',
  });

  const faqSchema = getFaqSchema(tryOnTranslations.ru.faq.items);

  return (
    <>
      <JsonLd id="breadcrumb-try-on" data={breadcrumbSchema} />
      <JsonLd id="service-try-on" data={serviceSchema} />
      <JsonLd id="faq-try-on" data={faqSchema} />
      {children}
    </>
  );
}
