'use client';

import * as React from 'react';
import Image from 'next/image';
import { Sparkles } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { ContactForm } from '@/components/forms/contact-form';
import { useI18n } from '@/i18n';

export function HeroSection() {
  const [isModalOpen, setIsModalOpen] = React.useState(false);
  const { t } = useI18n();

  return (
    <section className="w-full">
      {/* Главная белая карточка Hero на джинсовом фоне */}
      <div className="bg-white rounded-2xl sm:rounded-3xl p-4 sm:p-8 md:p-12 lg:p-14 shadow-sm border border-slate-200 relative overflow-hidden text-center">
        <div className="max-w-4xl mx-auto flex flex-col items-center text-center space-y-4 sm:space-y-6">
          <div className="inline-flex items-center gap-1.5 sm:gap-2 rounded-full border border-blue-200 bg-blue-50 px-3.5 sm:px-3.5 py-1.5 text-xs sm:text-xs font-bold uppercase tracking-wider text-accent-blue shadow-xs max-w-full text-center">
            <Sparkles className="h-4 w-4 text-[#0171fe] shrink-0" />
            <span className="truncate">{t.home.hero.badge}</span>
          </div>

          <h1 className="text-2xl sm:text-3xl md:text-5xl font-black tracking-tight text-[#03103b] leading-snug sm:leading-tight break-words [text-wrap:balance]">
            {t.home.hero.titleBefore} <br className="hidden sm:inline" />
            <span className="text-[#0171fe]">{t.home.hero.titleAccent}</span>
          </h1>

          <p className="text-base sm:text-sm md:text-base text-slate-600 leading-relaxed font-medium max-w-2xl mx-auto">
            <strong className="text-[#03103b] font-bold">{t.home.hero.descriptionBold}</strong>
            {t.home.hero.descriptionText}
          </p>

          {/* 2 кнопки действий строго по ТЗ */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 pt-2 w-full sm:w-auto">
            <button
              onClick={() => setIsModalOpen(true)}
              className="shimmer-btn text-white font-black text-sm uppercase tracking-wider px-8 py-4 rounded-xl shadow-lg cursor-pointer transition-transform hover:-translate-y-0.5 w-full sm:w-auto"
            >
              {t.home.hero.btnConsultation}
            </button>

            <a href="#niches" className="w-full sm:w-auto">
              <button className="w-full sm:w-auto rounded-xl border-2 border-slate-300 bg-white hover:bg-slate-50 text-[#03103b] font-black text-sm uppercase tracking-wider px-8 py-4 shadow-xs transition-all cursor-pointer">
                {t.home.hero.btnSolutions}
              </button>
            </a>
          </div>

          {/* Иллюстрация */}
          <div className="relative w-full pt-[92px] md:pt-10 lg:pt-14 max-w-4xl mx-auto">
            {/* Фирменный попугай держится лапами за верхний край картинки: линия края на 89% высоты файла */}
            <picture className="pointer-events-none absolute z-10 right-2 top-[92px] w-[84px] md:right-1 md:top-10 md:w-[90px] lg:right-1 lg:top-14 lg:w-[146px] -translate-y-[89%]">
              <source media="(prefers-reduced-motion: reduce)" srcSet="/images/parrot-sit.webp" />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/images/parrot-sit-anim.webp" width={211} height={295} alt="Aiutante AI" className="block h-auto w-full" />
            </picture>
            <div className="relative rounded-xl sm:rounded-2xl md:rounded-3xl overflow-hidden border border-slate-200/80 shadow-2xl bg-slate-50 group">
              <Image
                src="/images/hero_executive_workspace.webp"
                alt="Aiutante AI — ИИ для бизнеса"
                width={1200}
                height={675}
                priority
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 90vw, 1200px"
                className="w-full h-auto object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.01]"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Модальное окно заявки на консультацию */}
      <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
        <DialogContent className="max-w-[92vw] sm:max-w-md bg-white border border-slate-200 shadow-2xl p-5 sm:p-6 rounded-2xl">
          <DialogHeader>
            <DialogTitle className="text-base sm:text-lg font-bold text-[#03103b] text-center uppercase tracking-wide">
              {t.home.hero.modalTitle}
            </DialogTitle>
          </DialogHeader>
          <p className="text-xs text-muted-foreground text-center mb-4">
            {t.home.hero.modalSubtitle}
          </p>
          <ContactForm onSuccess={() => setIsModalOpen(false)} />
        </DialogContent>
      </Dialog>
    </section>
  );
}
