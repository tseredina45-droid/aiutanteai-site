import type { Metadata } from 'next';
import { constructMetadata } from '@/lib/seo';
import { getBreadcrumbSchema, getFaqSchema, getServiceSchema } from '@/lib/schema';
import { JsonLd } from '@/components/common/json-ld';
import { sellerTranslations } from '@/i18n/locales/pages/seller';

export async function generateMetadata(): Promise<Metadata> {
  return constructMetadata({
    title: 'ИИ-продавец для WhatsApp, Telegram и сайта — ИИ-ассистент продаж 24/7 с интеграцией в CRM',
    description:
      'Внедрение ИИ-продавцов 24/7 под ключ: автоответ за 1 секунду в WhatsApp Business, Telegram, на сайте, квалификация лидов и интеграция с amoCRM и Bitrix24.',
    path: '/seller',
    image: '/images/service_smart_seller.webp',
    keywords: [
      'ИИ-продавец',
      'ИИ продавец для сайта',
      'чат бот для whatsapp business',
      'AI агент продаж',
      'интеграция amocrm нейросеть',
      'умный бот для telegram',
      'автоматизация продаж whatsapp',
      'ИИ ассистент для бизнеса',
      'квалификация лидов AI',
      'нейросеть для отдела продаж',
    ],
  });
}

export default function SellerLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const breadcrumbSchema = getBreadcrumbSchema([
    { name: 'Главная', path: '/' },
    { name: 'ИИ-продавцы 24/7', path: '/seller' },
  ]);

  const serviceSchema = getServiceSchema({
    name: 'ИИ-продавцы 24/7 и ИИ-агенты продаж для бизнеса',
    description:
      'Внедрение ИИ-продавцов 24/7 для WhatsApp, Telegram, сайтов и CRM-систем под ключ от 24 часов.',
    path: '/seller',
    serviceType: 'AI Sales Agents & WhatsApp/Telegram Customer Service Automation',
    image: '/images/service_smart_seller.webp',
    offerDescription: 'Бесплатная консультация и тестовый сценарий продаж за 24 часа',
  });

  const faqSchema = getFaqSchema(sellerTranslations.ru.faq.items);

  return (
    <>
      <JsonLd id="breadcrumb-seller" data={breadcrumbSchema} />
      <JsonLd id="service-seller" data={serviceSchema} />
      <JsonLd id="faq-seller" data={faqSchema} />
      {children}
    </>
  );
}
