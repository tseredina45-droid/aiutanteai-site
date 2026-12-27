import { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  getSolutionBySlug,
  getAllSolutionSlugs,
  solutionsData,
  SolutionIndustry,
} from '@/data/solutions';
import { SITE_URL } from '@/lib/seo';
import { ChatSimulator } from '@/components/sections/chat-simulator';
import { RelatedSolutions } from '@/components/sections/related-solutions';
import { ContactForm } from '@/components/forms/contact-form';

interface SolutionPageProps {
  params: Promise<{ industry: string }>;
}

export async function generateStaticParams() {
  return getAllSolutionSlugs().map((slug) => ({
    industry: slug,
  }));
}

export async function generateMetadata({
  params,
}: SolutionPageProps): Promise<Metadata> {
  const { industry } = await params;
  const solution = getSolutionBySlug(industry);

  if (!solution) {
    return {
      title: 'Отраслевое решение не найдено | Aiutante AI',
    };
  }

  const canonicalUrl = `${SITE_URL}/solutions/${solution.slug}`;

  return {
    title: solution.metaTitle,
    description: solution.metaDescription,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: solution.metaTitle,
      description: solution.metaDescription,
      url: canonicalUrl,
      siteName: 'Aiutante AI',
      type: 'website',
      images: [
        {
          url: `${SITE_URL}/alutante-logo-brand.png`,
          width: 1200,
          height: 630,
          alt: solution.h1,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: solution.metaTitle,
      description: solution.metaDescription,
      images: [`${SITE_URL}/alutante-logo-brand.png`],
    },
  };
}

export default async function SolutionDetailPage({
  params,
}: SolutionPageProps) {
  const { industry } = await params;
  const solution = getSolutionBySlug(industry);

  if (!solution) {
    notFound();
  }

  const related = solution.relatedSolutions
    .map((slug) => getSolutionBySlug(slug))
    .filter((item): item is SolutionIndustry => Boolean(item));

  // JSON-LD разметка (BreadcrumbList + SoftwareApplication + FAQPage)
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Главная',
            item: `${SITE_URL}/`,
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Решения для бизнеса',
            item: `${SITE_URL}/solutions`,
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: solution.badge,
            item: `${SITE_URL}/solutions/${solution.slug}`,
          },
        ],
      },
      {
        '@type': 'SoftwareApplication',
        name: `Aiutante AI — ${solution.badge}`,
        applicationCategory: 'BusinessApplication',
        operatingSystem: 'Cloud, Web',
        url: `${SITE_URL}/solutions/${solution.slug}`,
        description: solution.metaDescription,
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'EUR',
          description: 'Бесплатный аудит и демо-доступ',
        },
      },
      {
        '@type': 'FAQPage',
        mainEntity: solution.faq.map((item) => ({
          '@type': 'Question',
          name: item.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: item.answer,
          },
        })),
      },
    ],
  };

  return (
    <div className="bg-white text-[#0f172a]">
      {/* Schema.org JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Хлебные крошки */}
      <nav
        aria-label="Навигация"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-4"
      >
        <ol className="flex items-center gap-2 text-xs font-semibold text-slate-500">
          <li>
            <Link href="/" className="hover:text-[#0171fe] transition-colors">
              Главная
            </Link>
          </li>
          <li className="text-slate-300">/</li>
          <li>
            <Link
              href="/solutions"
              className="hover:text-[#0171fe] transition-colors"
            >
              Решения
            </Link>
          </li>
          <li className="text-slate-300">/</li>
          <li className="text-[#03103b] font-bold" aria-current="page">
            {solution.badge}
          </li>
        </ol>
      </nav>

      {/* Hero-секция */}
      <section className="relative pt-6 pb-20 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto">
            <span className="inline-block px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-wider text-[#0171fe] bg-blue-50 border border-blue-100 mb-6">
              {solution.badge}
            </span>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#03103b] tracking-tight leading-tight">
              {solution.h1}
            </h1>

            <p className="mt-6 text-lg sm:text-xl text-[#334155] leading-relaxed font-medium">
              {solution.heroSubtitle}
            </p>

            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href="#demo-form"
                className="w-full sm:w-auto px-8 h-14 rounded-2xl bg-[#0171fe] text-white font-black text-sm uppercase tracking-wider flex items-center justify-center hover:bg-[#015dd5] transition-all shadow-lg hover:shadow-xl cursor-pointer"
              >
                ПОЛУЧИТЬ ДЕМО ДЛЯ ВАШЕГО БИЗНЕСА
              </a>
              <a
                href="#live-dialog"
                className="w-full sm:w-auto px-8 h-14 rounded-2xl bg-white border-2 border-slate-200 text-[#03103b] font-black text-sm uppercase tracking-wider flex items-center justify-center hover:border-[#0171fe] hover:text-[#0171fe] transition-all cursor-pointer"
              >
                СМОТРЕТЬ ДИАЛОГ В ДЕЙСТВИИ
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Для кого подходит */}
      <section className="py-16 bg-slate-50/70 border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center mb-10">
            <h2 className="text-2xl sm:text-3xl font-black text-[#03103b]">
              Сегменты бизнеса, в которых решение дает максимальную отдачу
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 max-w-5xl mx-auto">
            {solution.targetAudience.map((item, idx) => (
              <div
                key={idx}
                className="bg-white rounded-2xl border border-slate-200 p-5 font-bold text-sm text-[#03103b] flex items-center gap-3 shadow-sm"
              >
                <span className="w-2.5 h-2.5 rounded-full bg-[#3bd52b] shrink-0" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Отраслевые боли (The Leak) */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <span className="text-xs font-black uppercase tracking-wider text-[#0171fe] bg-blue-50 px-3 py-1 rounded-full">
              Точки потерь выручки
            </span>
            <h2 className="mt-3 text-3xl sm:text-4xl font-black text-[#03103b] tracking-tight">
              Где ваш бизнес теряет до 40% продаж прямо сейчас
            </h2>
            <p className="mt-4 text-base text-slate-600">
              Типовые проблемы человеческого фактора и медленной реакции на входящий поток клиентов
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {solution.painPoints.map((pain, idx) => (
              <div
                key={idx}
                className="bg-white rounded-3xl border border-slate-200 p-8 flex flex-col justify-between hover:shadow-lg transition-all"
              >
                <div>
                  <div className="w-10 h-10 rounded-2xl bg-blue-50 text-[#0171fe] font-black text-lg flex items-center justify-center mb-6">
                    0{idx + 1}
                  </div>
                  <h3 className="text-xl font-bold text-[#03103b] leading-snug">
                    {pain.title}
                  </h3>
                  <p className="mt-3 text-sm text-slate-600 leading-relaxed font-normal">
                    {pain.description}
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-slate-100">
                  <span className="text-xs font-black uppercase tracking-wider text-red-600 block">
                    Ущерб бизнесу:
                  </span>
                  <span className="text-xs font-bold text-slate-700 mt-1 block">
                    {pain.financialLoss}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Живая демонстрация диалога */}
      <section
        id="live-dialog"
        className="py-20 bg-slate-50/60 border-y border-slate-200"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <span className="text-xs font-black uppercase tracking-wider text-[#0171fe] bg-blue-50 px-3 py-1 rounded-full">
              Интерактивный сценарий
            </span>
            <h2 className="mt-3 text-3xl sm:text-4xl font-black text-[#03103b] tracking-tight">
              Как AI общается с вашим реальным клиентом
            </h2>
            <p className="mt-4 text-base text-slate-600">
              Полноценная квалификация, снятие возражений и запись на целевое действие за 2 минуты
            </p>
          </div>

          <ChatSimulator dialog={solution.demoDialog} industryName={solution.badge} />
        </div>
      </section>

      {/* Возможности системы */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-black text-[#03103b] tracking-tight">
              Что умеет AI-продавец в вашей отрасли
            </h2>
            <p className="mt-4 text-base text-slate-600">
              Глубокая адаптация под отраслевые регламенты и логику продаж
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {solution.aiCapabilities.map((cap, idx) => (
              <div
                key={idx}
                className="bg-white rounded-3xl border border-slate-200 p-8 shadow-sm flex items-start gap-4 hover:border-[#0171fe] transition-colors"
              >
                <div className="w-8 h-8 rounded-xl bg-blue-50 text-[#0171fe] font-black text-sm flex items-center justify-center shrink-0 mt-1">
                  ✓
                </div>
                <div>
                  <h3 className="text-lg font-bold text-[#03103b]">
                    {cap.title}
                  </h3>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed font-normal">
                    {cap.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Мессенджеры и CRM */}
      <section className="py-16 bg-slate-50/70 border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10">
            <div>
              <h3 className="text-lg font-black text-[#03103b] mb-4">
                Поддерживаемые каналы связи:
              </h3>
              <div className="flex flex-wrap gap-2">
                {solution.supportedChannels.map((channel, idx) => (
                  <span
                    key={idx}
                    className="px-3.5 py-1.5 rounded-xl bg-white border border-slate-200 text-xs font-bold text-[#03103b] shadow-sm"
                  >
                    {channel}
                  </span>
                ))}
              </div>
            </div>
            <div>
              <h3 className="text-lg font-black text-[#03103b] mb-4">
                Интеграции с CRM и системами учета:
              </h3>
              <div className="flex flex-wrap gap-2">
                {solution.crmIntegrations.map((crm, idx) => (
                  <span
                    key={idx}
                    className="px-3.5 py-1.5 rounded-xl bg-white border border-slate-200 text-xs font-bold text-[#03103b] shadow-sm"
                  >
                    {crm}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-black text-[#03103b] tracking-tight">
              Часто задаваемые вопросы
            </h2>
            <p className="mt-3 text-base text-slate-600">
              Всё, что важно знать о подключении и обучении ИИ-продавца
            </p>
          </div>

          <div className="space-y-4">
            {solution.faq.map((item, idx) => (
              <details
                key={idx}
                className="group bg-white rounded-2xl border border-slate-200 p-6 [&_summary::-webkit-details-marker]:hidden cursor-pointer"
              >
                <summary className="flex items-center justify-between text-base font-bold text-[#03103b]">
                  <span>{item.question}</span>
                  <span className="ml-4 text-[#0171fe] text-xl font-bold transition-transform group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="mt-4 text-sm text-slate-600 leading-relaxed font-normal">
                  {item.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Форма захвата контактов */}
      <section
        id="demo-form"
        className="py-20 bg-white border-t border-slate-200"
      >
        <div className="max-w-xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-xs font-black uppercase tracking-wider text-[#0171fe] bg-blue-50 px-3 py-1 rounded-full">
            Быстрый старт
          </span>
          <h2 className="mt-3 text-3xl font-black text-[#03103b] tracking-tight">
            Подключите AI-продавца для {solution.badge}
          </h2>
          <p className="mt-3 text-sm text-slate-600 mb-8">
            Оставьте номер телефона. Мы пришлем живое демо работы бота под вашу нишу в мессенджер в течение 10 минут.
          </p>

          <div className="bg-white rounded-3xl border-2 border-slate-200 p-8 shadow-xl text-left">
            <ContactForm />
          </div>
        </div>
      </section>

      {/* Перелинковка со смежными нишами */}
      <RelatedSolutions relatedList={related} />
    </div>
  );
}
