import type { Metadata } from 'next';
import { constructMetadata } from '@/lib/seo';
import { getBreadcrumbSchema } from '@/lib/schema';
import { JsonLd } from '@/components/common/json-ld';

export async function generateMetadata(): Promise<Metadata> {
  return constructMetadata({
    title: 'Запись на консультацию и расчет окупаемости AI',
    description:
      'Персональный расчет внедрения искусственного интеллекта в ваш бизнес. Подготовка индивидуального медиаплана и тестовый демо-доступ за 24 часа.',
    path: '/consultation',
    image: '/images/hero_executive_workspace.webp',
    keywords: [
      'консультация по внедрению AI',
      'расчет окупаемости нейросетей',
      'аудит бизнес процессов AI',
      'демо доступ ИИ-продавец',
    ],
  });
}

export default function ConsultationLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const breadcrumbSchema = getBreadcrumbSchema([
    { name: 'Главная', path: '/' },
    { name: 'Запись на консультацию', path: '/consultation' },
  ]);

  return (
    <>
      <JsonLd id="breadcrumb-consultation" data={breadcrumbSchema} />
      {children}
    </>
  );
}
