'use client';

import * as React from 'react';
import {
  CheckCircle2,
  Building,
  AlertCircle,
  FileText,
  Cpu,
  BarChart3,
  Target,
  Sparkles,
  Check,
  Lightbulb,
  HelpCircle,
  UserCheck,
} from 'lucide-react';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { useI18n } from '@/i18n';
import { consultationTranslations } from '@/i18n/locales/pages/consultation';

export default function ConsultationPreparationPage() {
  const { language } = useI18n();
  const loc = consultationTranslations[language] || consultationTranslations.ru;

  // Состояние интерактивного чек-листа
  const [checkedItems, setCheckedItems] = React.useState<Record<number, boolean>>({});

  const toggleCheck = (idx: number) => {
    setCheckedItems((prev) => ({
      ...prev,
      [idx]: !prev[idx],
    }));
  };

  const checkedCount = Object.values(checkedItems).filter(Boolean).length;
  const totalCount = loc.checklistItems.length;
  const progressPercent = Math.round((checkedCount / totalCount) * 100);

  const stepIcons = [Building, AlertCircle, FileText, Cpu, BarChart3, Target];

  return (
    <div className="denim-canvas min-h-screen py-6 sm:py-12 md:py-16 px-3 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto flex flex-col gap-6 sm:gap-10 text-[#03103b]">
        
        {/* 1. HERO СЕКЦИЯ: ЧИСТАЯ, СТРУКТУРИРОВАННАЯ И СПОКОЙНАЯ */}
        <section className="w-full bg-white rounded-2xl sm:rounded-3xl border border-slate-200 p-6 sm:p-10 md:p-12 shadow-lg">
          <div>
            {/* Верхний бейдж в мягких зеленых тонах */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold uppercase tracking-wider mb-4 sm:mb-6">
              <span className="w-2 h-2 rounded-full bg-[#3bd52b]" />
              <span>{loc.badge}</span>
            </div>

            {/* Главный заголовок H1 */}
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-black leading-tight text-[#03103b] mb-6 tracking-tight">
              {loc.title}{' '}
              <span className="text-emerald-700 underline decoration-emerald-300 decoration-4 underline-offset-4">
                {loc.titleAccent}
              </span>
            </h1>

            {/* Блок «Для кого» — список должностей в столбик */}
            <div className="mb-6 p-5 sm:p-6 rounded-2xl bg-emerald-50/60 border border-emerald-200/80">
              <div className="flex items-center gap-2 mb-3 text-xs sm:text-sm font-black uppercase tracking-wider text-emerald-900">
                <UserCheck className="w-4 h-4 text-emerald-600" />
                <span>{loc.audienceTitle}</span>
              </div>
              <ul className="space-y-2 text-xs sm:text-sm text-[#0f172a] font-medium">
                {loc.audienceRoles.map((role, rIdx) => (
                  <li key={rIdx} className="flex items-start gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#3bd52b] mt-2 shrink-0" />
                    <span className="leading-snug">{role}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Вводный текст */}
            <p className="text-sm sm:text-base text-[#334155] leading-relaxed font-normal">
              {loc.intro}
            </p>
          </div>
        </section>

        {/* 2. 6 ПУНКТОВ ПОДГОТОВКИ: СВЕТЛО-ЗЕЛЕНЫЕ АКЦЕНТЫ */}
        <section className="w-full bg-white rounded-2xl sm:rounded-3xl border border-slate-200 p-6 sm:p-10 md:p-12 shadow-lg">
          <div className="mb-8 sm:mb-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold uppercase tracking-wider mb-2">
              <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
              <span>{loc.stepsBadge}</span>
            </div>
            <h2 className="text-xl sm:text-2xl md:text-3xl font-black text-[#03103b] tracking-tight">
              {loc.stepsTitle}
            </h2>
            <p className="text-xs sm:text-sm text-[#64748b] mt-1">
              {loc.stepsSubtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
            {loc.steps.map((step, idx) => {
              const Icon = stepIcons[idx] || Building;
              return (
                <div
                  key={idx}
                  className="rounded-2xl border border-emerald-200/80 bg-emerald-50/20 hover:bg-emerald-50/40 hover:border-emerald-300 transition-all p-5 sm:p-6 flex flex-col justify-between shadow-xs"
                >
                  <div>
                    {/* Шапка карточки */}
                    <div className="flex items-center justify-between gap-3 mb-3 pb-3 border-b border-emerald-100">
                      <div className="flex items-center gap-2.5">
                        <div className="w-8 h-8 rounded-lg bg-emerald-100 text-emerald-900 font-black text-sm flex items-center justify-center shrink-0">
                          {step.num}
                        </div>
                        <h3 className="text-base sm:text-lg font-black text-[#03103b]">
                          {step.title}
                        </h3>
                      </div>
                      <span className="text-[10px] sm:text-xs font-bold px-2.5 py-0.5 rounded-full bg-white text-emerald-800 border border-emerald-200 shrink-0">
                        {step.badge}
                      </span>
                    </div>

                    {/* Описание */}
                    <p className="text-xs sm:text-sm text-[#334155] font-medium mb-3">
                      {step.desc}
                    </p>

                    {/* Список пунктов */}
                    <ul className="space-y-1.5 mb-4">
                      {step.points.map((pt, pIdx) => (
                        <li key={pIdx} className="flex items-start gap-2 text-xs sm:text-sm text-[#0f172a]">
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                          <span className="leading-snug">{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Пример */}
                  {step.example && (
                    <div className="mt-2 pt-2.5 border-t border-emerald-100 bg-white/80 p-2.5 rounded-xl text-xs text-[#64748b] italic">
                      {step.example}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* 3. ИНТЕРАКТИВНЫЙ ЧЕК-ЛИСТ ГОТОВНОСТИ */}
        <section className="w-full bg-white rounded-2xl sm:rounded-3xl border border-slate-200 p-6 sm:p-10 md:p-12 shadow-lg">
          <div className="max-w-2xl mx-auto">
            
            <div className="text-center mb-6 sm:mb-8">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold uppercase tracking-wider mb-2">
                <Check className="w-3.5 h-3.5 text-emerald-600" />
                <span>{loc.checklistBadge}</span>
              </div>
              <h2 className="text-xl sm:text-2xl md:text-3xl font-black text-[#03103b] tracking-tight mb-2">
                {loc.checklistTitle}
              </h2>
              <p className="text-xs sm:text-sm text-[#64748b]">
                {loc.checklistSubtitle}
              </p>
            </div>

            {/* Прогресс-бар */}
            <div className="bg-emerald-50/50 border border-emerald-200 rounded-2xl p-4 sm:p-5 mb-5">
              <div className="flex items-center justify-between text-xs sm:text-sm font-bold text-[#03103b] mb-2">
                <span>{loc.checklistScoreLabel}</span>
                <span className="text-emerald-700 font-black">{checkedCount} / {totalCount} ({progressPercent}%)</span>
              </div>
              <div className="w-full h-2.5 bg-emerald-100 rounded-full overflow-hidden">
                <div
                  className="h-full bg-emerald-500 transition-all duration-500 rounded-full"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
              <p className="mt-2.5 text-xs font-medium text-emerald-900">
                {progressPercent === 100 ? loc.checklistStatusReady : loc.checklistStatusNotReady}
              </p>
            </div>

            {/* Список интерактивных пунктов */}
            <div className="space-y-2.5">
              {loc.checklistItems.map((item, idx) => {
                const isChecked = !!checkedItems[idx];
                return (
                  <div
                    key={idx}
                    onClick={() => toggleCheck(idx)}
                    className={`p-3.5 sm:p-4 rounded-xl border transition-all cursor-pointer flex items-start gap-3 select-none ${
                      isChecked
                        ? 'bg-emerald-50/80 border-emerald-300 text-emerald-950'
                        : 'bg-white border-slate-200 hover:border-emerald-300 text-[#334155]'
                    }`}
                  >
                    <div
                      className={`w-5 h-5 rounded-md border-2 flex items-center justify-center shrink-0 mt-0.5 transition-colors ${
                        isChecked
                          ? 'bg-emerald-600 border-emerald-600 text-white'
                          : 'border-slate-300 bg-white'
                      }`}
                    >
                      {isChecked && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                    </div>
                    <span className={`text-xs sm:text-sm font-medium leading-relaxed ${isChecked ? 'line-through opacity-80' : ''}`}>
                      {item}
                    </span>
                  </div>
                );
              })}
            </div>

          </div>
        </section>

        {/* 4. БЛОК "ГЛАВНОЕ" (ВЫДЕЛЕННЫЙ АКЦЕНТ) */}
        <section className="w-full bg-emerald-50/70 rounded-2xl sm:rounded-3xl border border-emerald-200 p-6 sm:p-8 md:p-10 shadow-sm">
          <div className="flex flex-col sm:flex-row items-start gap-4 sm:gap-5">
            <div className="w-12 h-12 rounded-xl bg-emerald-600 flex items-center justify-center text-white shrink-0 shadow-sm">
              <Lightbulb className="w-6 h-6" />
            </div>
            <div>
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-900 text-[10px] font-black uppercase tracking-wider mb-2">
                {loc.mainTakeawayTitle}
              </div>
              <h3 className="text-base sm:text-xl font-black text-[#03103b] mb-2 leading-snug">
                {language === 'ru'
                  ? 'Не нужно заранее выбирать ИИ-сервисы или готовить ТЗ'
                  : language === 'it'
                  ? 'Non serve scegliere i tool AI o preparare capitolati tecnici'
                  : 'No need to pre-select AI tools or write complex specs'}
              </h3>
              <p className="text-xs sm:text-sm text-[#334155] font-normal leading-relaxed">
                {loc.mainTakeawayText}
              </p>
            </div>
          </div>
        </section>

        {/* 5. ЧАСТЫЕ ВОПРОСЫ О КОНСУЛЬТАЦИИ */}
        <section className="w-full bg-white rounded-2xl sm:rounded-3xl border border-slate-200 p-6 sm:p-10 shadow-lg">
          <div className="max-w-2xl mx-auto">
            <div className="text-center mb-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-100 border border-slate-200 text-slate-700 text-xs font-bold uppercase tracking-wider mb-2">
                <HelpCircle className="w-3.5 h-3.5 text-slate-600" />
                <span>FAQ</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-black text-[#03103b] tracking-tight">
                {loc.faqTitle}
              </h2>
              <p className="text-xs text-[#64748b] mt-1">
                {loc.faqSubtitle}
              </p>
            </div>

            <Accordion type="single" collapsible className="w-full space-y-2.5">
              {loc.faqItems.map((item, idx) => (
                <AccordionItem
                  key={idx}
                  value={`faq-${idx}`}
                  className="rounded-xl border border-slate-200 bg-white px-4 shadow-xs"
                >
                  <AccordionTrigger className="text-left font-bold text-xs sm:text-sm text-[#03103b] hover:no-underline py-3.5">
                    {item.q}
                  </AccordionTrigger>
                  <AccordionContent className="text-xs sm:text-sm text-[#64748b] leading-relaxed pb-3.5 pt-1">
                    {item.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </section>

      </div>
    </div>
  );
}
