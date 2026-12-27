import { SITE_URL, SITE_NAME } from './seo';

export interface BreadcrumbItem {
  name: string;
  path: string;
}

/**
 * Базовые схемы Schema.org для сайта: Organization, WebSite, SoftwareApplication
 */
export function getRootSchema() {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      // 1. Organization
      {
        '@type': 'Organization',
        '@id': `${SITE_URL}/#organization`,
        name: SITE_NAME,
        url: SITE_URL,
        logo: `${SITE_URL}/alutante-logo-brand.png`,
        image: `${SITE_URL}/alutante-logo-brand.png`,
        description:
          'Внедряем искусственный интеллект в бизнес: ИИ-продавцы 24/7, контекстный трафик, фото и видео, виртуальная примерка одежды.',
        telephone: '+39 334 312 5173',
        sameAs: [
          'https://t.me/tatyDos',
        ],
        contactPoint: [
          {
            '@type': 'ContactPoint',
            telephone: '+39 334 312 5173',
            contactType: 'customer support',
            availableLanguage: ['Russian', 'English', 'Italian'],
          },
          {
            '@type': 'ContactPoint',
            telephone: '+39 334 312 5173',
            contactType: 'sales',
            availableLanguage: ['Russian', 'English', 'Italian'],
          },
        ],
      },

      // 2. WebSite
      {
        '@type': 'WebSite',
        '@id': `${SITE_URL}/#website`,
        url: SITE_URL,
        name: SITE_NAME,
        description:
          'ИИ для бизнеса: ИИ-продавцы 24/7, трафик, фото и видео, виртуальная примерка',
        publisher: {
          '@id': `${SITE_URL}/#organization`,
        },
        inLanguage: ['ru-RU', 'en-US', 'it-IT'],
      },

      // 3. SoftwareApplication
      {
        '@type': 'SoftwareApplication',
        '@id': `${SITE_URL}/#software`,
        name: 'Aiutante AI',
        applicationCategory: 'BusinessApplication',
        operatingSystem: 'All (Cloud, Web, Telegram, WhatsApp, CRM)',
        url: SITE_URL,
        publisher: {
          '@id': `${SITE_URL}/#organization`,
        },
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'EUR',
          availability: 'https://schema.org/InStock',
          description: 'Бесплатная консультация, расчет окупаемости и 24-часовой демо-доступ',
        },
        featureList: [
          'ИИ-продавцы 24/7 для WhatsApp, Telegram, сайтов и CRM',
          'Контекстный трафик и лидогенерация в Поиске и Картах',
          'Видео Reels, Shorts и фото для каталогов',
          'Виртуальная примерка одежды для бутиков и интернет-магазинов',
        ],
      },
    ],
  };
}

/**
 * Генерация Schema.org BreadcrumbList для внутренних страниц
 */
export function getBreadcrumbSchema(items: BreadcrumbItem[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => {
      const fullUrl = item.path.startsWith('http')
        ? item.path
        : `${SITE_URL}${item.path.startsWith('/') ? item.path : `/${item.path}`}`;

      return {
        '@type': 'ListItem',
        position: index + 1,
        name: item.name,
        item: fullUrl,
      };
    }),
  };
}

export interface FaqItem {
  q: string;
  a: string;
}

/**
 * Генерация Schema.org FAQPage для расширенных сниппетов в поиске Google (Rich Results)
 */
export function getFaqSchema(items: FaqItem[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.a,
      },
    })),
  };
}

export interface ServiceSchemaOptions {
  name: string;
  description: string;
  path: string;
  serviceType: string;
  image?: string;
  offerDescription?: string;
}

/**
 * Генерация Schema.org Service с валидными полями и предложением
 */
export function getServiceSchema({
  name,
  description,
  path,
  serviceType,
  image,
  offerDescription = 'Бесплатная консультация и расчет окупаемости',
}: ServiceSchemaOptions) {
  const fullUrl = `${SITE_URL}${path.startsWith('/') ? path : `/${path}`}`;
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${fullUrl}#service`,
    name,
    serviceType,
    description,
    url: fullUrl,
    provider: {
      '@type': 'Organization',
      name: SITE_NAME,
      url: SITE_URL,
    },
    ...(image ? { image: `${SITE_URL}${image.startsWith('/') ? image : `/${image}`}` } : {}),
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'EUR',
      availability: 'https://schema.org/InStock',
      description: offerDescription,
    },
  };
}

