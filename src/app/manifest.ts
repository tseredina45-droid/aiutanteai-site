import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Aiutante AI — ИИ для бизнеса',
    short_name: 'Aiutante AI',
    description:
      'Искусственный интеллект на службе вашего бизнеса: ИИ-продавцы 24/7, горячий трафик, фото и видео, виртуальная примерка.',
    start_url: '/',
    scope: '/',
    display: 'standalone',
    background_color: '#ffffff',
    theme_color: '#0171fe',
    orientation: 'portrait-primary',
    icons: [
      {
        src: '/favicon.png',
        sizes: '32x32',
        type: 'image/png',
      },
      {
        src: '/icon-192.png',
        sizes: '192x192',
        type: 'image/png',
        purpose: 'any',
      },
      {
        src: '/icon-192.png',
        sizes: '192x192',
        type: 'image/png',
        purpose: 'maskable',
      },
      {
        src: '/icon-512.png',
        sizes: '512x512',
        type: 'image/png',
        purpose: 'any',
      },
      {
        src: '/icon-512.png',
        sizes: '512x512',
        type: 'image/png',
        purpose: 'maskable',
      },
    ],
    shortcuts: [
      {
        name: 'ИИ-продавцы 24/7',
        short_name: 'Продажи',
        description: 'Умный AI-продавец 24/7',
        url: '/seller',
        icons: [{ src: '/icon-192.png', sizes: '192x192' }],
      },
      {
        name: 'Трафик и сайты',
        short_name: 'Трафик',
        description: 'Реклама и скоростные сайты',
        url: '/traffic',
        icons: [{ src: '/icon-192.png', sizes: '192x192' }],
      },
      {
        name: 'Фото и видео',
        short_name: 'Контент',
        description: 'Генерация Reels и визуалов',
        url: '/content',
        icons: [{ src: '/icon-192.png', sizes: '192x192' }],
      },
      {
        name: 'Виртуальная примерка',
        short_name: 'Примерка',
        description: 'Fashion AI для бутиков',
        url: '/try-on',
        icons: [{ src: '/icon-192.png', sizes: '192x192' }],
      },
    ],
    categories: ['business', 'productivity', 'marketing'],
  };
}
