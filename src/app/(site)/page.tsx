import type { Metadata } from 'next';
import { HeroSection } from '@/components/sections/hero';
import { BusinessNichesSection } from '@/components/sections/business-niches';
import { NewServicesSection } from '@/components/sections/new-services';
import { ServicesSection } from '@/components/sections/services';
import { WorksSection } from '@/components/sections/works';
import { VideoProductionSection } from '@/components/sections/video-production-section';
import { FaqSection } from '@/components/sections/faq-section';
import { ContactCtaSection } from '@/components/sections/contact-cta';
import { constructMetadata } from '@/lib/seo';
import { getBreadcrumbSchema } from '@/lib/schema';
import { JsonLd } from '@/components/common/json-ld';

export async function generateMetadata(): Promise<Metadata> {
  return constructMetadata({
    title: 'Aiutante AI — ИИ для бизнеса: продажи, реклама, видео и фото',
    description:
      'Искусственный интеллект на службе вашего бизнеса: внедрение ИИ-продавцов 24/7 для продаж и услуг, фото и видео, виртуальная примерка одежды для бутиков от 24 часов. Под контролем экспертов.',
    path: '/',
    keywords: [
      'Aiutante AI',
      'ИИ-продавцы 24/7',
      'лидогенерация AI',
      'видео и фото нейросетью',
      'виртуальная примерка одежды',
      'чат боты для бизнеса',
      'автоматизация продаж',
    ],
  });
}

export default function HomePage() {
  const homeBreadcrumbs = getBreadcrumbSchema([
    { name: 'Главная', path: '/' },
  ]);

  return (
    <div className="denim-canvas min-h-screen py-6 sm:py-12 md:py-16 overflow-x-hidden">
      <JsonLd id="breadcrumb-home" data={homeBreadcrumbs} />
      <div className="flex flex-col gap-6 sm:gap-12 md:gap-14">
        {/* 1. Главный экран (Hero) */}
        <div className="max-w-6xl mx-auto w-full px-3 sm:px-6 lg:px-8">
          <HeroSection />
        </div>

        {/* 2. Лента с типами бизнесов и нишами (на всю ширину экрана от края до края) */}
        <BusinessNichesSection />

        {/* 3-7. Основные блоки сайта */}
        <div className="max-w-6xl mx-auto w-full px-3 sm:px-6 lg:px-8 flex flex-col gap-6 sm:gap-12 md:gap-14">
          {/* Примерка и карточки товара */}
          <NewServicesSection />

          {/* 3. 4 ключевых решения агентства */}
          <ServicesSection />

          {/* Примеры работ */}
          <WorksSection />

          {/* 4. Создание видео и квиз-калькулятор стоимости */}
          <VideoProductionSection />

          {/* 7. FAQ */}
          <FaqSection />

          {/* 8. Форма захвата (CTA) */}
          <ContactCtaSection />
        </div>
      </div>
    </div>
  );
}
