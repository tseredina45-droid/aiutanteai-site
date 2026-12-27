import type { Metadata } from 'next';
import { constructMetadata } from '@/lib/seo';
import { getBreadcrumbSchema } from '@/lib/schema';
import { JsonLd } from '@/components/common/json-ld';

export async function generateMetadata(): Promise<Metadata> {
  return constructMetadata({
    title: 'Политика конфиденциальности и защита данных',
    description:
      'Политика конфиденциальности Aiutante AI: соблюдение европейского регламента GDPR.',
    path: '/privacy',
    keywords: [
      'политика конфиденциальности',
      'защита персональных данных',
      'GDPR compliance',
      'безопасность данных Aiutante AI',
    ],
  });
}

export default function PrivacyLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const breadcrumbSchema = getBreadcrumbSchema([
    { name: 'Главная', path: '/' },
    { name: 'Политика конфиденциальности', path: '/privacy' },
  ]);

  return (
    <>
      <JsonLd id="breadcrumb-privacy" data={breadcrumbSchema} />
      {children}
    </>
  );
}
