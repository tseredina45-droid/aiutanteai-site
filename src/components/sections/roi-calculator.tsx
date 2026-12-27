'use client';

import * as React from 'react';
import Link from 'next/link';
import { TrendingUp, Clock, Sliders } from 'lucide-react';
import { useI18n } from '@/i18n';

export function RoiCalculator() {
  const { t, formatCurrency, formatNumber, language } = useI18n();

  const defaultAvgCheck = 120;
  const [dailyInquiries, setDailyInquiries] = React.useState(25);
  const [avgCheck, setAvgCheck] = React.useState(defaultAvgCheck);
  const [missedPercent, setMissedPercent] = React.useState(35);

  const missedInquiriesMonth = Math.round(dailyInquiries * 30 * (missedPercent / 100));
  const lostDealsMonth = Math.round(missedInquiriesMonth * 0.22);
  const lostRevenueMonth = lostDealsMonth * avgCheck;
  const savedHoursMonth = Math.round(dailyInquiries * 4.5);

  return (
    <section id="calculator" className="w-full bg-white rounded-2xl sm:rounded-3xl border border-slate-200 p-4 sm:p-8 md:p-12 shadow-sm relative overflow-hidden scroll-mt-24">
      <div className="max-w-3xl mx-auto text-center space-y-3 sm:space-y-4 mb-6 sm:mb-10">
        <div className="inline-flex items-center gap-1.5 sm:gap-2 px-3.5 sm:px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-200 text-accent-blue text-xs sm:text-xs font-bold uppercase tracking-wider">
          <Sliders className="h-4 w-4 text-[#0171fe]" />
          <span>{t.home.calculator.badge}</span>
        </div>
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-black tracking-tight text-[#03103b] leading-snug">
          {t.home.calculator.title}
        </h2>
        <p className="text-zinc-600 text-sm sm:text-sm md:text-base font-medium">
          {t.home.calculator.subtitle}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-center max-w-5xl mx-auto">
        {/* Ползунки настройки */}
        <div className="lg:col-span-6 space-y-4 sm:space-y-6 bg-slate-50 p-4 sm:p-6 rounded-2xl border border-zinc-200 shadow-sm">
          {/* Параметр 1 */}
          <div>
            <div className="flex justify-between items-center text-sm sm:text-sm font-semibold mb-2">
              <span className="text-zinc-700 font-semibold">{t.home.calculator.inquiriesLabel}:</span>
              <span className="text-[#03103b] font-mono text-base font-bold">
                {dailyInquiries}
              </span>
            </div>
            <input
              type="range"
              min="3"
              max="100"
              value={dailyInquiries}
              onChange={(e) => setDailyInquiries(Number(e.target.value))}
              aria-label={t.home.calculator.inquiriesLabel}
              className="calculator-slider w-full"
            />
            <div className="flex justify-between text-xs text-zinc-500 mt-1 font-mono">
              <span>3</span>
              <span>50</span>
              <span>100+</span>
            </div>
          </div>

          {/* Параметр 2 */}
          <div>
            <div className="flex justify-between items-center text-sm sm:text-sm font-semibold mb-2">
              <span className="text-zinc-700 font-semibold">{t.home.calculator.avgCheckLabel}:</span>
              <span className="text-accent-blue font-mono text-base font-bold">
                {formatCurrency(avgCheck)}
              </span>
            </div>
            <input
              type="range"
              min={20}
              max={1000}
              step={10}
              value={avgCheck}
              onChange={(e) => setAvgCheck(Number(e.target.value))}
              aria-label={t.home.calculator.avgCheckLabel}
              className="calculator-slider w-full"
            />
            <div className="flex justify-between text-xs text-zinc-500 mt-1 font-mono">
              <span>{formatCurrency(20)}</span>
              <span>{formatCurrency(500)}</span>
              <span>{formatCurrency(1000)}</span>
            </div>
          </div>

          {/* Параметр 3 */}
          <div>
            <div className="flex justify-between items-center text-sm sm:text-sm font-semibold mb-2">
              <span className="text-zinc-700 font-semibold">{t.home.calculator.lostPercentLabel}:</span>
              <span className="text-[#03103b] font-mono text-base font-bold">
                {missedPercent} %
              </span>
            </div>
            <input
              type="range"
              min="10"
              max="70"
              step="5"
              value={missedPercent}
              onChange={(e) => setMissedPercent(Number(e.target.value))}
              aria-label={t.home.calculator.lostPercentLabel}
              className="calculator-slider w-full"
            />
            <div className="flex justify-between text-xs text-zinc-500 mt-1 font-mono">
              <span>10%</span>
              <span>35%</span>
              <span>70%</span>
            </div>
          </div>
        </div>

        {/* Результаты расчета */}
        <div className="lg:col-span-6 space-y-4 sm:space-y-5 bg-white p-5 sm:p-8 rounded-2xl border border-zinc-200/90 shadow-md">
          <div className="border-b border-zinc-100 pb-4">
            <span className="text-xs sm:text-xs uppercase tracking-wider text-slate-700 font-bold">
              {t.home.calculator.lostRevenueLabel}
            </span>
            <div className="mt-2 flex flex-wrap items-baseline gap-2">
              <span className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-[#03103b] break-words">
                ≈ {formatCurrency(lostRevenueMonth)}
              </span>
              <span className="text-sm sm:text-xs text-zinc-600 font-medium">/ {language === 'it' ? 'mese' : language === 'en' ? 'month' : 'месяц'}</span>
            </div>
            <p className="mt-1 text-sm sm:text-xs text-slate-600 font-medium">
              ≈ {formatCurrency(lostRevenueMonth * 12)} {language === 'it' ? 'all’anno' : language === 'en' ? 'per year' : 'упущенной прибыли в год'}.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 text-left">
            <div className="rounded-xl bg-slate-50 border border-zinc-200 p-3.5 shadow-sm">
              <div className="flex items-center gap-1.5 text-xs sm:text-xs text-slate-700 font-semibold mb-1">
                <TrendingUp className="h-4 w-4 text-[#0171fe]" />
                <span>{language === 'it' ? 'Vendite perse' : language === 'en' ? 'Missed deals' : 'Упущенных сделок'}</span>
              </div>
              <p className="text-xl sm:text-xl font-bold text-[#03103b]">
                {lostDealsMonth} {language === 'it' ? 'ordini/mese' : language === 'en' ? 'deals/mo' : 'заказов/мес'}
              </p>
            </div>

            <div className="rounded-xl bg-slate-50 border border-zinc-200 p-3.5 shadow-sm">
              <div className="flex items-center gap-1.5 text-xs sm:text-xs text-slate-700 font-semibold mb-1">
                <Clock className="h-4 w-4 text-[#0171fe]" />
                <span>{language === 'it' ? 'Tempo risparmiato' : language === 'en' ? 'Time saved' : 'Спасенное время'}</span>
              </div>
              <p className="text-xl sm:text-xl font-bold text-[#03103b]">
                ~{savedHoursMonth} {language === 'it' ? 'ore/mese' : language === 'en' ? 'hrs/mo' : 'ч/мес'}
              </p>
            </div>
          </div>

          <div className="pt-2">
            <Link href="/seller" className="block w-full">
              <button className="shimmer-btn w-full py-4 rounded-xl text-white text-sm font-black uppercase tracking-wider flex items-center justify-center cursor-pointer shadow-md">
                <span>{t.home.calculator.ctaBtn}</span>
              </button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
