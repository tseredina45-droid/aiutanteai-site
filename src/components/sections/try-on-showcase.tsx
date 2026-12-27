'use client';

import * as React from 'react';
import Link from 'next/link';
import { Shirt, Sparkles, ArrowRight, Check, MapPin, Eye, Zap } from 'lucide-react';
import { Button } from '@/components/ui/button';

type SampleItem = {
  category: string;
  beforeDesc: string;
  afterDesc: string;
  location: string;
  speed: string;
  tag: string;
};

const samples: SampleItem[] = [
  {
    category: 'Шелковое платье',
    beforeDesc: 'Каталожный снимок на белом манекене в темном складе',
    afterDesc: 'Топ-модель на залитой солнцем террасе с панорамным видом',
    location: 'Панорамная терраса загородного клуба',
    speed: 'от 24 часов',
    tag: 'Haute Couture',
  },
  {
    category: 'Кашемировое пальто',
    beforeDesc: 'Фото на вешалке на фоне офисной стены шоурума',
    afterDesc: 'Инфлюенсер в динамике в стильном центре города',
    location: 'Центр города (Street-style)',
    speed: 'от 24 часов',
    tag: 'Pre-Fall Collection',
  },
  {
    category: 'Кожаная куртка',
    beforeDesc: 'Любительское селфи в зеркале примерочной кабинки',
    afterDesc: 'Глянцевая fashion-съемка с журнальным светом в премиум студии',
    location: 'Интерьерная фотостудия',
    speed: 'от 24 часов',
    tag: 'Urban Fashion',
  },
];

export function TryOnShowcaseSection() {
  const [activeIdx, setActiveIdx] = React.useState(0);
  const [viewMode, setViewMode] = React.useState<'before' | 'after'>('after');

  const current = samples[activeIdx];

  return (
    <section id="tryon-showcase" className="container scroll-mt-24 px-4 sm:px-6">
      <div className="bg-white rounded-3xl border border-slate-200/90 p-6 md:p-12 shadow-sm">
        {/* Заголовок витрины */}
        <div className="max-w-3xl mx-auto text-center space-y-4 mb-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-200 text-[#0171fe] text-xs font-bold uppercase tracking-wider">
            <Shirt className="h-3.5 w-3.5 text-[#0171fe]" />
            <span>Инновация для шоурумов & Fashion-ритейла</span>
          </div>
          <h2 className="text-3xl font-black tracking-tight text-[#03103b] sm:text-4xl">
            Виртуальная примерка: от любительского фото до глянцевого лукбука
          </h2>
          <p className="text-slate-600 text-sm sm:text-base font-medium">
            Забудьте о затратах на аренду студий и кастинги. Создаем гиперреалистичные кадры с топ-моделями в роскошных локациях от 24 часов.
          </p>

          {/* Переключатель примеров */}
          <div className="flex flex-wrap justify-center gap-2.5 pt-2">
            {samples.map((s, idx) => (
              <button
                key={idx}
                onClick={() => {
                  setActiveIdx(idx);
                  setViewMode('after');
                }}
                className={`rounded-xl px-4 py-2 text-xs font-bold transition-all cursor-pointer ${
                  activeIdx === idx
                    ? 'bg-[#0171fe] text-white shadow-md shadow-[#0171fe]/25 border border-[#0171fe]'
                    : 'bg-white text-slate-700 hover:text-[#0171fe] border border-slate-200 shadow-sm hover:bg-slate-50'
                }`}
              >
                {s.category}
              </button>
            ))}
          </div>
        </div>

        {/* Витрина До / После */}
        <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          {/* Чистый белый интерактивный экран витрины в стиле Apple */}
          <div className="md:col-span-7">
            <div className="relative aspect-[4/5] w-full rounded-3xl border border-slate-200 bg-slate-50/70 overflow-hidden flex flex-col justify-between p-6 shadow-sm">
              {/* Верхняя панель режимов */}
              <div className="flex items-center justify-between z-10">
                <div className="flex rounded-xl bg-white p-1 border border-slate-200 shadow-sm">
                  <button
                    onClick={() => setViewMode('before')}
                    className={`rounded-lg px-3.5 py-1.5 text-xs font-bold transition-all cursor-pointer ${
                      viewMode === 'before'
                        ? 'bg-slate-900 text-white shadow-sm'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    Исходное фото
                  </button>
                  <button
                    onClick={() => setViewMode('after')}
                    className={`rounded-lg px-3.5 py-1.5 text-xs font-bold transition-all cursor-pointer ${
                      viewMode === 'after'
                        ? 'bg-[#0171fe] text-white shadow-sm'
                        : 'text-slate-600 hover:text-[#0171fe]'
                    }`}
                  >
                    ✨ Результат AI
                  </button>
                </div>

                <span className="text-xs font-mono font-bold px-3 py-1 rounded-full bg-white border border-slate-200 text-[#03103b] shadow-sm">
                  {current.tag}
                </span>
              </div>

              {/* Центральный визуализатор */}
              <div className="flex flex-col items-center justify-center text-center p-6 my-auto">
                {viewMode === 'before' ? (
                  <div className="space-y-3 animate-fade-in">
                    <div className="w-16 h-16 rounded-2xl bg-white border border-slate-200 shadow-sm flex items-center justify-center mx-auto text-slate-500">
                      <Shirt className="h-8 w-8" />
                    </div>
                    <span className="text-xs font-bold uppercase tracking-wider text-slate-500 block">
                      Было (Каталог поставщика)
                    </span>
                    <p className="text-base font-bold text-[#03103b] max-w-xs">
                      {current.beforeDesc}
                    </p>
                    <span className="text-xs text-slate-500 font-medium block">
                      Обычное плоское фото товара без эмоций
                    </span>
                  </div>
                ) : (
                  <div className="space-y-3 animate-fade-in">
                    <div className="w-16 h-16 rounded-2xl bg-[#0171fe] flex items-center justify-center mx-auto text-white shadow-md">
                      <Sparkles className="h-8 w-8" />
                    </div>
                    <span className="text-xs font-bold uppercase tracking-wider text-[#0171fe] block">
                      Стало (AI Виртуальная примерка)
                    </span>
                    <p className="text-lg sm:text-xl font-black text-[#03103b] max-w-sm leading-snug">
                      {current.afterDesc}
                    </p>
                    <div className="inline-flex items-center gap-1.5 text-xs text-slate-600 font-medium">
                      <MapPin className="h-3.5 w-3.5 text-[#0171fe]" />
                      <span>{current.location}</span>
                    </div>
                  </div>
                )}
              </div>

              {/* Нижняя информационная плашка */}
              <div className="flex items-center justify-between text-xs text-slate-600 font-medium border-t border-slate-200 pt-3 z-10">
                <span>Срок подготовки лукбука:</span>
                <span className="font-mono font-bold text-[#0171fe]">
                  ⚡ {current.speed}
                </span>
              </div>
            </div>
          </div>

          {/* Правая колонка: Преимущества для владельца бутика */}
          <div className="md:col-span-5 space-y-6">
            <h3 className="text-2xl sm:text-3xl font-black text-[#03103b] leading-tight">
              Как это трансформирует продажи вашего шоурума:
            </h3>

            <div className="space-y-3.5">
              <div className="flex items-start gap-3 bg-white p-4 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
                <div className="rounded-lg bg-blue-50 p-1.5 text-[#0171fe] shrink-0 mt-0.5">
                  <Check className="h-4 w-4" />
                </div>
                <div>
                  <strong className="block font-bold text-[#03103b] text-sm sm:text-base mb-0.5">
                    Экономия до € 2 500 на каждой съемке
                  </strong>
                  <span className="text-xs sm:text-sm text-slate-600 font-normal leading-relaxed">
                    Никаких гонораров моделям, визажистам, аренды фотостудий и сложной логистики.
                  </span>
                </div>
              </div>

              <div className="flex items-start gap-3 bg-white p-4 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
                <div className="rounded-lg bg-blue-50 p-1.5 text-[#0171fe] shrink-0 mt-0.5">
                  <Check className="h-4 w-4" />
                </div>
                <div>
                  <strong className="block font-bold text-[#03103b] text-sm sm:text-base mb-0.5">
                    Примерка прямо в переписке WhatsApp
                  </strong>
                  <span className="text-xs sm:text-sm text-slate-600 font-normal leading-relaxed">
                    Покупательница видит себя в наряде до заказа — сомнения отпадают, средний чек растет.
                  </span>
                </div>
              </div>

              <div className="flex items-start gap-3 bg-white p-4 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
                <div className="rounded-lg bg-blue-50 p-1.5 text-[#0171fe] shrink-0 mt-0.5">
                  <Check className="h-4 w-4" />
                </div>
                <div>
                  <strong className="block font-bold text-[#03103b] text-sm sm:text-base mb-0.5">
                    Скорость запуска новой коллекции
                  </strong>
                  <span className="text-xs sm:text-sm text-slate-600 font-normal leading-relaxed">
                    От прибытия партии на склад до публикации полного глянцевого лукбука — от 24 часов.
                  </span>
                </div>
              </div>
            </div>

            <div className="pt-2">
              <Link href="#lead-magnets" className="block">
                <button className="shimmer-btn w-full py-4 rounded-xl text-white text-xs sm:text-sm font-black uppercase tracking-wider flex items-center justify-center cursor-pointer shadow-md">
                  <span>ПРИМЕРИТЬ 3 ВЕЩИ ИЗ КАТАЛОГА БЕСПЛАТНО</span>
                </button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export const TryOnShowcase = TryOnShowcaseSection;
