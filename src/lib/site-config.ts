/**
 * Глобальная конфигурация сайта и домена
 */
export const SITE_CONFIG = {
  name: 'Aiutante AI',
  shortName: 'Aiutante AI',
  domain: 'aiutanteai.com',
  url: 'https://aiutanteai.com',
  description:
    'Искусственный интеллект на службе вашего бизнеса: ИИ-продавцы 24/7, реклама, фото и видео для бизнеса.',
  phone: '+39 334 312 5173',
  messengers: {
    whatsapp: 'https://wa.me/393343125173',
    telegram: 'https://t.me/tatyDos',
  },
  links: {
    seller: 'https://aiutanteai.com/seller',
    traffic: 'https://aiutanteai.com/traffic',
    content: 'https://aiutanteai.com/content',
    tryOn: 'https://aiutanteai.com/try-on',
    consultation: 'https://aiutanteai.com/consultation',
    home: 'https://aiutanteai.com',
    privacy: 'https://aiutanteai.com/privacy',
  },
} as const;

export interface NavItem {
  label: string;
  href: string;
  footerLabel?: string;
}

export interface FooterExtraLink {
  label: string;
  href: string;
}

/**
 * Единый список пунктов меню для шапки (десктоп + мобайл) и подвала
 */
export const NAV_LINKS: readonly NavItem[] = [
  { label: 'Главная', href: '/', footerLabel: 'Главная' },
  { label: 'Продажи', href: '/seller', footerLabel: 'Продажи (Умный продавец 24/7)' },
  { label: 'Трафик', href: '/traffic', footerLabel: 'Трафик' },
  { label: 'Контент', href: '/content', footerLabel: 'Контент' },
  { label: 'Примерка', href: '/try-on', footerLabel: 'Примерка' },
];

/**
 * Дополнительные ссылки для подвала сайта
 */
export const FOOTER_EXTRA_LINKS: readonly FooterExtraLink[] = [
  { label: 'Подготовка к консультации', href: '/consultation' },
  { label: 'Калькулятор', href: '/#calculator' },
  { label: 'Политика конфиденциальности', href: '/privacy' },
];
