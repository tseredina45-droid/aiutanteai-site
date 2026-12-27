import { Metadata } from 'next';
import Link from 'next/link';
import { solutionsData } from '@/data/solutions';
import { SITE_URL } from '@/lib/seo';
import { ContactForm } from '@/components/forms/contact-form';

export const metadata: Metadata = {
  title: 'Отраслевые решения Aiutante AI для бизнеса | Ниши и кейсы',
  description:
    'Каталог готовых сценариев AI-продавцов и автоматизации продаж для недвижимости, e-commerce, автодилеров, клиник, EdTech и B2B.',
  alternates: {
    canonical: `${SITE_URL}/solutions`,
  },
  openGraph: {
    title: 'Отраслевые решения Aiutante AI для бизнеса | Ниши и кейсы',
    description:
      'Каталог готовых сценариев AI-продавцов и автоматизации продаж для недвижимости, e-commerce, автодилеров, клиник, EdTech и B2B.',
    url: `${SITE_URL}/solutions`,
    siteName: 'Aiutante AI',
  },
};

export default function SolutionsHubPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'Отраслевые решения Aiutante AI',
    description:
      'Каталог готовых отраслевых решений и сценариев внедрения AI-продавцов для бизнеса.',
    url: `${SITE_URL}/solutions`,
    hasPart: solutionsData.map((item) => ({
      '@type': 'WebPage',
      name: item.badge,
      url: `${SITE_URL}/solutions/${item.slug}`,
      description: item.metaDescription,
    })),
  };

  return (
    <div className="bg-white text-[#0f172a]">
      {/* Schema.org JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Hero */}
      <section className="pt-16 pb-16 bg-slate-50/60 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-block px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-wider text-[#0171fe] bg-blue-50 border border-blue-100 mb-6">
            Отраслевая экспертиза
          </span>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#03103b] tracking-tight max-w-4xl mx-auto leading-tight">
            Готовые отраслевые AI-решения для роста продаж
          </h1>

          <p className="mt-6 text-lg sm:text-xl text-[#334155] max-w-3xl mx-auto font-medium leading-relaxed">
            Выберите вашу отрасль, чтобы увидеть реальные сценарии диалогов, расчет окупаемости и связки с профильными CRM-системами.
          </p>
        </div>
      </section>

      {/* Каталог решений */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {solutionsData.map((item) => (
              <Link
                key={item.slug}
                href={`/solutions/${item.slug}`}
                className="group bg-white rounded-3xl border-2 border-slate-200 p-8 transition-all duration-300 hover:shadow-xl hover:border-[#0171fe] flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xs font-black uppercase tracking-wider text-[#0171fe] bg-blue-50 px-3 py-1 rounded-full">
                      {item.badge}
                    </span>
                  </div>

                  <h2 className="text-xl font-bold text-[#03103b] group-hover:text-[#0171fe] transition-colors leading-snug">
                    {item.h1}
                  </h2>

                  <p className="mt-3 text-sm text-slate-600 line-clamp-3 leading-relaxed">
                    {item.heroSubtitle}
                  </p>

                  <div className="mt-6 pt-4 border-t border-slate-100 space-y-2">
                    <div className="text-xs font-semibold text-slate-500">
                      Для кого:
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {item.targetAudience.slice(0, 2).map((aud, idx) => (
                        <span
                          key={idx}
                          className="text-[11px] font-medium bg-slate-100 text-slate-700 px-2 py-0.5 rounded-md"
                        >
                          {aud}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="mt-8 pt-4 border-t border-slate-100 flex items-center justify-between">
                  <span className="text-xs font-black uppercase tracking-wider text-[#0171fe]">
                    СМОТРЕТЬ РЕШЕНИЕ
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Форма захвата */}
      <section className="py-20 bg-slate-50/70 border-t border-slate-200">
        <div className="max-w-xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-black text-[#03103b] tracking-tight">
            Не нашли свою отрасль?
          </h2>
          <p className="mt-3 text-sm text-slate-600 mb-8">
            Оставьте номер телефона. Наша команда адаптирует сценарий диалога и базу знаний нейросети под любую специфику вашего бизнеса.
          </p>

          <div className="bg-white rounded-3xl border-2 border-slate-200 p-8 shadow-xl text-left">
            <ContactForm />
          </div>
        </div>
      </section>
    </div>
  );
}
