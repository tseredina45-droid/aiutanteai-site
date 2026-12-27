import React from 'react';
import Link from 'next/link';
import { SolutionIndustry } from '@/data/solutions';

interface RelatedSolutionsProps {
  relatedList: SolutionIndustry[];
}

export function RelatedSolutions({ relatedList }: RelatedSolutionsProps) {
  if (!relatedList || relatedList.length === 0) return null;

  return (
    <section className="py-16 bg-slate-50/60 border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-10">
          <h2 className="text-2xl sm:text-3xl font-black text-[#03103b] tracking-tight">
            Отраслевые решения для смежных ниш
          </h2>
          <p className="mt-3 text-base text-slate-600">
            Узнайте, как Aiutante AI трансформирует продажи и клиентский сервис в других направлениях бизнеса
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {relatedList.map((item) => (
            <Link
              key={item.slug}
              href={`/solutions/${item.slug}`}
              className="group block bg-white rounded-2xl border border-slate-200 p-6 transition-all duration-300 hover:shadow-lg hover:border-[#0171fe] flex flex-col justify-between"
            >
              <div>
                <span className="inline-block text-[11px] font-black uppercase tracking-wider text-[#0171fe] bg-blue-50 px-2.5 py-1 rounded-full mb-3">
                  {item.badge}
                </span>
                <h3 className="text-lg font-bold text-[#03103b] group-hover:text-[#0171fe] transition-colors leading-snug">
                  {item.h1}
                </h3>
                <p className="mt-2 text-xs text-slate-600 line-clamp-3 leading-relaxed">
                  {item.heroSubtitle}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between">
                <span className="text-xs font-black uppercase tracking-wider text-[#0171fe]">
                  ПОДРОБНЕЕ
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
