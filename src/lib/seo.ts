import type { Metadata } from 'next';

export const SITE_URL = 'https://aiutanteai.com';
export const SITE_NAME = 'Aiutante AI';
export const DEFAULT_OG_IMAGE = `${SITE_URL}/alutante-logo-brand.png`;

export interface MetadataOptions {
  title: string;
  description: string;
  path: string;
  image?: string;
  noIndex?: boolean;
  keywords?: string[];
  type?: 'website' | 'article';
}

/**
 * Единый генератор валидных мета-тегов, OpenGraph и Twitter Card для Next.js
 */
export function constructMetadata({
  title,
  description,
  path,
  image = DEFAULT_OG_IMAGE,
  noIndex = false,
  keywords,
  type = 'website',
}: MetadataOptions): Metadata {
  const cleanPath = path.startsWith('/') ? path : `/${path}`;
  const canonicalUrl = cleanPath === '/' ? SITE_URL : `${SITE_URL}${cleanPath}`;
  const imageUrl = image.startsWith('http') ? image : `${SITE_URL}${image.startsWith('/') ? image : `/${image}`}`;

  return {
    title,
    description,
    metadataBase: new URL(SITE_URL),
    alternates: {
      canonical: canonicalUrl,
      languages: {
        'ru-RU': canonicalUrl,
        'en-US': `${canonicalUrl}?lang=en`,
        'it-IT': `${canonicalUrl}?lang=it`,
        'x-default': canonicalUrl,
      },
    },
    openGraph: {
      title: `${title} | ${SITE_NAME}`,
      description,
      url: canonicalUrl,
      siteName: SITE_NAME,
      locale: 'ru_RU',
      alternateLocale: ['en_US', 'it_IT'],
      images: [
        {
          url: imageUrl,
          width: 1200,
          height: 630,
          alt: `${title} — ${SITE_NAME}`,
        },
      ],
      type,
    },
    twitter: {
      card: 'summary_large_image',
      title: `${title} | ${SITE_NAME}`,
      description,
      images: [imageUrl],
      creator: '@AiutanteAI',
    },
    robots: noIndex
      ? {
          index: false,
          follow: false,
        }
      : {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            'max-video-preview': -1,
            'max-image-preview': 'large',
            'max-snippet': -1,
          },
        },
    ...(keywords && keywords.length > 0 ? { keywords } : {}),
  };
}
