import type { Metadata, Viewport } from 'next';
import { MessengerFloating } from '@/components/common/messenger-links';
import { Assistant } from '@/components/common/assistant';
import { Metrika } from '@/components/common/metrika';
import { Inter, Plus_Jakarta_Sans } from 'next/font/google';
import { GeistSans } from 'geist/font/sans';
import { GeistMono } from 'geist/font/mono';
import '@/styles/globals.css';
import { constructMetadata, SITE_URL } from '@/lib/seo';
import { getRootSchema } from '@/lib/schema';
import { I18nProvider } from '@/i18n';
import { PwaRegister } from '@/components/common/pwa-register';

// Предзагрузка шрифтов Inter и Plus Jakarta Sans с swap-стратегией (устранение FOUT / CLS)
const inter = Inter({
  subsets: ['latin', 'cyrillic'],
  variable: '--font-inter',
  display: 'swap',
  preload: true,
  fallback: ['system-ui', '-apple-system', 'sans-serif'],
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-heading',
  display: 'swap',
  preload: true,
  fallback: ['system-ui', 'sans-serif'],
});

export const viewport: Viewport = {
  themeColor: '#ffffff',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  ...constructMetadata({
    title: 'Aiutante AI — ИИ для бизнеса: продажи, реклама, видео и фото',
    description:
      'Искусственный интеллект на службе вашего бизнеса: внедрение ИИ-продавцов 24/7 для продаж и услуг, фото и видео, виртуальная примерка одежды для бутиков от 24 часов. Под контролем экспертов.',
    path: '/',
    keywords: [
      'Aiutante AI',
      'ИИ агентство',
      'ИИ-продавцы',
      'чат боты для бизнеса',
      'виртуальная примерка одежды',
      'видео и фото нейросетью',
      'автоматизация продаж',
      'AI маркетинг',
    ],
  }),
  title: {
    default: 'Aiutante AI — ИИ для бизнеса: продажи, реклама, видео и фото',
    template: '%s | Aiutante AI',
  },
  applicationName: 'Aiutante AI',
  manifest: '/manifest.webmanifest',
  appleWebApp: {
    capable: true,
    statusBarStyle: 'default',
    title: 'Aiutante AI',
  },
  formatDetection: {
    telephone: false,
  },
  icons: {
    icon: '/favicon.png',
    shortcut: '/favicon.ico',
    apple: '/apple-touch-icon.png',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const rootSchema = getRootSchema();

  return (
    <html
      lang="ru"
      className={`${inter.variable} ${plusJakarta.variable} ${GeistSans.variable} ${GeistMono.variable}`}
    >
      <head>
        {/* Предварительное подключение к критическим доменам шрифтов и виджета */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
      </head>
      <body className="min-h-screen bg-background text-foreground font-sans selection:bg-blue-100 selection:text-accent-blue relative overflow-x-hidden">
        {/* Базовая Schema.org разметка: Organization, WebSite, SoftwareApplication */}
        <script
          id="root-schema-org"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(rootSchema) }}
        />
        <PwaRegister />
        <I18nProvider>
          <div className="relative z-[1] flex min-h-screen flex-col">
            {children}
          </div>
          <MessengerFloating />
          <Assistant />
          <Metrika />
        </I18nProvider>

      </body>
    </html>
  );
}
