'use client';

import * as React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  Camera,
  Video,
  Sparkles,
  CheckCircle2,
  ArrowRight,
  Clock,
  Globe,
  FileText,
  Play,
  Layers,
  ShieldCheck,
  TrendingUp,
  Zap,
  Check,
  Store,
  UtensilsCrossed,
  Building2,
  Maximize2,
  Eye,
  HelpCircle,
  Send,
  Star,
  Flame,
  Volume2,
  Sliders,
  DollarSign,
  UserCheck,
  Smartphone,
  ExternalLink,
  ChevronRight,
  Share2,
  Heart,
  MessageCircle,
  Bookmark,
  Film
} from 'lucide-react';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { ContactForm } from '@/components/forms/contact-form';
import { VideoProductionSection } from '@/components/sections/video-production-section';
import { useI18n } from '@/i18n';
import { contentTranslations } from '@/i18n/locales/pages/content';

const RU_PACKAGES = [
  { name: 'Старт', volume: '12 постов', price: '25 000 ₽' },
  { name: 'Стандарт', volume: '25 постов', price: '45 000 ₽' },
  { name: 'Стандарт + видео', volume: '25 постов и 4 рилса', price: '65 000 ₽' },
];

export default function ContentFactoryLandingPage() {
  const { language } = useI18n();
  const loc = contentTranslations[language] || contentTranslations.ru;

  const [isModalOpen, setIsModalOpen] = React.useState(false);
  const [modalTitle, setModalTitle] = React.useState(loc.modal.title);

  // Интерактивная строка Hero
  const [heroUrl, setHeroUrl] = React.useState('');

  // Выбранная ниша в галерее
  const [selectedNiche, setSelectedNiche] = React.useState<'restaurants' | 'hotels' | 'boutiques' | 'beauty'>('restaurants');

  // Режим просмотра фото (Оригинал с телефона vs AI-обработка)
  const [photoMode, setPhotoMode] = React.useState<'processed' | 'raw'>('processed');

  // Выбранный формат видео в витрине
  const [videoFormat, setVideoFormat] = React.useState<'talking_head' | 'atmosphere'>('talking_head');

  // Интерактивный калькулятор экономии
  const [postsCount, setPostsCount] = React.useState(25);
  const [currentCost, setCurrentCost] = React.useState(1400);

  // Расчет экономии
  const agencyCost = postsCount <= 15 ? 390 : postsCount <= 30 ? 690 : 1190;
  const monthlySavings = Math.max(0, currentCost - agencyCost);
  const yearlySavings = monthlySavings * 12;
  const savedHours = Math.round(postsCount * 0.8);

  const openOrderModal = (title?: string) => {
    setModalTitle(title || loc.modal.title);
    setIsModalOpen(true);
  };

  const handleHeroSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    openOrderModal(heroUrl ? `${loc.btnGetFree}: ${heroUrl}` : loc.modal.title);
  };

  const currentGallery = loc.galleryData[selectedNiche] || loc.galleryData.restaurants;

  return (
    <div className="denim-canvas min-h-screen py-6 sm:py-12 md:py-16 px-3 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto flex flex-col gap-6 sm:gap-12 md:gap-14">
      {/* 1. ГЛАВНЫЙ ЭКРАН (HERO) */}
      <section className="w-full bg-white rounded-2xl sm:rounded-3xl border border-slate-200 p-4 sm:p-8 md:p-12 shadow-sm relative overflow-hidden">
        <div className="container mx-auto flex flex-col items-center text-center px-0 sm:px-8 lg:px-12">
          {/* Пульсирующий бейдж */}
          <div className="inline-flex items-center gap-1.5 sm:gap-2 rounded-full border border-blue-200 bg-blue-50 px-3.5 sm:px-4 py-1.5 text-xs sm:text-xs font-bold uppercase tracking-wider text-accent-blue shadow-sm mb-4 sm:mb-6">
            <Sparkles className="h-4 w-4 animate-spin text-accent-blue shrink-0" style={{ animationDuration: '4s' }} />
            <span>{loc.badge}</span>
          </div>

          {/* Главный заголовок H1 */}
          <h1 className="max-w-4xl text-2xl sm:text-3xl md:text-4xl font-black tracking-tight text-foreground leading-snug sm:leading-snug md:leading-tight break-words">
            {loc.title}{' '}
            <span className="text-[#0171fe]">
              {loc.titleAccent}
            </span>
          </h1>

          {/* Подзаголовок */}
          <p className="mt-3.5 sm:mt-4 max-w-2xl text-base sm:text-base text-muted-foreground font-medium leading-relaxed">
            {loc.subtitle}
          </p>

          {/* Интерактивная форма Hero */}
          <form onSubmit={handleHeroSubmit} className="mt-6 sm:mt-8 flex flex-col sm:flex-row gap-3 w-full max-w-xl">
            <input
              type="text"
              value={heroUrl}
              onChange={(e) => setHeroUrl(e.target.value)}
              placeholder={loc.heroPlaceholder}
              className="flex-1 rounded-xl border border-slate-300 bg-white px-4 py-3.5 text-sm sm:text-sm text-foreground placeholder:text-slate-400 focus:border-accent-blue focus:outline-none shadow-sm w-full font-medium"
            />
            <button
              type="submit"
              className="shimmer-btn px-6 py-4 rounded-xl text-white font-black text-sm uppercase tracking-wider cursor-pointer shadow-md w-full sm:w-auto shrink-0"
            >
              {loc.btnGetFree}
            </button>
          </form>

        </div>
      </section>

      {/* 2. ИНТЕРАКТИВНАЯ ФОТО-ГАЛЕРЕЯ */}
      <section id="gallery" className="w-full bg-white rounded-3xl border border-slate-200 p-6 sm:p-10 md:p-12 shadow-sm scroll-mt-24">
        <div className="text-center max-w-3xl mx-auto mb-10">
          <span className="text-xs uppercase tracking-[0.2em] text-accent-blue font-bold">
            {language === 'it' ? 'PORTFOLIO RISULTATI' : language === 'en' ? 'PORTFOLIO' : 'ПРИМЕРЫ ГЕНЕРАЦИЙ'}
          </span>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-[#03103b] mt-2 tracking-tight">
            {loc.galleryTitle}
          </h2>
          <p className="text-sm sm:text-base text-muted-foreground mt-3">
            {loc.gallerySubtitle}
          </p>

          {/* Табы ниш */}
          <div className="flex flex-wrap items-center justify-center gap-2 mt-6">
            {(['restaurants', 'hotels', 'boutiques', 'beauty'] as const).map((niche) => (
              <button
                key={niche}
                onClick={() => setSelectedNiche(niche)}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                  selectedNiche === niche
                    ? 'bg-[#0171fe] text-white shadow-md'
                    : 'bg-slate-100 text-[#64748b] hover:bg-slate-200'
                }`}
              >
                {loc.galleryTabs[niche]}
              </button>
            ))}
          </div>

          {/* Переключатель До / После */}
          <div className="mt-4 inline-flex p-1 rounded-xl bg-slate-100 border border-slate-200 text-xs font-bold">
            <button
              onClick={() => setPhotoMode('processed')}
              className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
                photoMode === 'processed' ? 'bg-[#0171fe] text-white shadow-xs' : 'text-[#64748b]'
              }`}
            >
              {loc.viewMode.processed}
            </button>
            <button
              onClick={() => setPhotoMode('raw')}
              className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
                photoMode === 'raw' ? 'bg-[#0171fe] text-white shadow-xs' : 'text-[#64748b]'
              }`}
            >
              {loc.viewMode.raw}
            </button>
          </div>
        </div>

        {/* Сетка фото */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {currentGallery.items.map((item, idx) => (
            <div key={idx} className="glass-card rounded-2xl overflow-hidden border-slate-200 shadow-sm flex flex-col bg-white">
              <div className="relative aspect-[4/3] w-full bg-slate-100 overflow-hidden">
                <Image
                  src={photoMode === 'processed' ? item.imageProcessed : item.imageRaw}
                  alt={item.name}
                  fill
                  className="object-cover transition-transform duration-500 hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
                <div className="absolute top-3 left-3 bg-black/60 backdrop-blur-md px-2.5 py-1 rounded-full text-white text-[10px] font-bold">
                  {item.tag}
                </div>
              </div>
              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-base font-bold text-[#03103b]">{item.name}</h3>
                  <p className="text-xs text-muted-foreground mt-0.5">{item.location}</p>
                  <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                    {photoMode === 'processed' ? item.description : (language === 'it' ? 'Scatto amatoriale con cellulare sotto luce d’ambiente.' : language === 'en' ? 'Ordinary smartphone snap without studio lighting.' : 'Обычный любительский снимок при комнатном свете.')}
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between">
                  <span className="text-xs font-bold text-[#0171fe]">
                    {photoMode === 'processed' ? (language === 'it' ? 'Qualità Editoriale' : language === 'en' ? 'Magazine Quality' : 'Журнальное качество') : 'iPhone Raw'}
                  </span>
                  <button
                    onClick={() => openOrderModal(`${item.name}`)}
                    className="text-xs font-bold text-[#03103b] hover:text-[#0171fe] transition-colors"
                  >
                    {language === 'it' ? 'Voglio questo →' : language === 'en' ? 'Get this style →' : 'Хочу так же →'}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. КОММЕРЧЕСКОЕ ВИДЕО И РЕКЛАМА (ШОУРИЛ + 5-ШАГОВЫЙ КВИЗ) */}
      <VideoProductionSection />

      {/* 4. ФОРМАТЫ ВИДЕО ДЛЯ БИЗНЕСА */}
      <section className="w-full bg-white rounded-2xl sm:rounded-3xl p-5 sm:p-8 md:p-12 shadow-sm border border-slate-200">
        <div className="max-w-3xl mx-auto text-center space-y-3 mb-8">
          <div className="inline-flex items-center gap-1.5 sm:gap-2 rounded-full border border-blue-200 bg-blue-50 px-3 sm:px-3.5 py-1 text-[10px] sm:text-xs font-bold uppercase tracking-wider text-[#0171fe]">
            <Film className="h-3.5 w-3.5 text-[#0171fe]" />
            <span>{language === 'it' ? 'FORMATI VIDEO' : language === 'en' ? 'VIDEO FORMATS' : 'ФОРМАТЫ ВИДЕО'}</span>
          </div>
          <h3 className="text-xl sm:text-3xl font-black text-[#03103b]">
            {language === 'it' ? 'Formati video per qualsiasi obiettivo di business' : language === 'en' ? 'Video formats for any business goals' : 'Форматы видео для любых бизнес-задач'}
          </h3>
          <p className="text-xs sm:text-sm text-slate-600">
            {language === 'it' ? 'Dai brevi Reels virali a presentazioni aziendali complete e spot pubblicitari' : language === 'en' ? 'From viral 10s Reels to full promo films and interactive video presentations' : 'От 10-секундных вирусных Reels до масштабных обучающих презентаций и рекламных кампаний'}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <div className="p-5 rounded-2xl border border-slate-200 bg-slate-50/70 space-y-2.5">
            <div className="h-10 w-10 rounded-xl bg-blue-50 text-[#0171fe] flex items-center justify-center font-bold">
              <Zap className="h-5 w-5" />
            </div>
            <h4 className="font-bold text-[#03103b] text-base">Reels, Shorts & TikTok</h4>
            <p className="text-xs text-slate-600 leading-relaxed">
              {language === 'it'
                ? 'Montaggio dinamico, sottotitoli automatici, sound design e hook che catturano l’attenzione nei primi 2 secondi.'
                : language === 'en'
                ? 'Dynamic clip editing, kinetic subtitles, sound design and strong hooks capturing attention from the first 2 seconds.'
                : 'Динамичный клиповый монтаж, субтитры, саунд-дизайн и хуки, удерживающие внимание зрителя с первых 2 секунд.'}
            </p>
          </div>

          <div className="p-5 rounded-2xl border border-slate-200 bg-slate-50/70 space-y-2.5">
            <div className="h-10 w-10 rounded-xl bg-emerald-50 text-[#3bd52b] flex items-center justify-center font-bold">
              <Film className="h-5 w-5 text-emerald-600" />
            </div>
            <h4 className="font-bold text-[#03103b] text-base">
              {language === 'it' ? 'Pubblicità & Promo' : language === 'en' ? 'Ads & Commercials' : 'Реклама & Промо'}
            </h4>
            <p className="text-xs text-slate-600 leading-relaxed">
              {language === 'it'
                ? 'Spot mirati per Instagram, Facebook, YouTube e siti web con chiara call-to-action (CTA).'
                : language === 'en'
                ? 'High-converting targeted video ads for Instagram, Facebook, YouTube and landing pages with clear CTA.'
                : 'Таргетированная реклама для Instagram, Facebook, YouTube и сайтов с четким призывом к действию (CTA).'}
            </p>
          </div>

          <div className="p-5 rounded-2xl border border-slate-200 bg-slate-50/70 space-y-2.5">
            <div className="h-10 w-10 rounded-xl bg-blue-50 text-[#0171fe] flex items-center justify-center font-bold">
              <Sparkles className="h-5 w-5" />
            </div>
            <h4 className="font-bold text-[#03103b] text-base">
              {language === 'it' ? 'Avatar AI & Formazione' : language === 'en' ? 'AI Avatars & Training' : 'AI-аватары & Обучение'}
            </h4>
            <p className="text-xs text-slate-600 leading-relaxed">
              {language === 'it'
                ? 'Generazione di presentatori virtuali fotorealistici in oltre 30 lingue per spiegazioni e presentazioni.'
                : language === 'en'
                ? 'Photorealistic virtual AI presenters across 30+ languages for explainers, onboarding and product guides.'
                : 'Генерация фотореалистичных виртуальных ведущих на 30+ языках для эксплейнеров, обучающих роликов и презентаций.'}
            </p>
          </div>
        </div>
      </section>

      {/* 5. НАГЛЯДНОЕ СРАВНЕНИЕ */}
      <section id="comparison" className="w-full bg-white rounded-3xl border border-slate-200 p-6 sm:p-10 md:p-12 shadow-sm scroll-mt-24">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-10">
            <span className="text-xs uppercase tracking-[0.2em] text-accent-blue font-bold">
              {language === 'it' ? 'ANALISI COSTI' : language === 'en' ? 'COST ANALYSIS' : 'СРАВНЕНИЕ ЗАТРАТ'}
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-[#03103b] mt-2 tracking-tight">
              {loc.comparisonTitle}
            </h2>
            <p className="text-sm sm:text-base text-muted-foreground mt-3">
              {loc.comparisonSubtitle}
            </p>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="bg-slate-50 border-b border-slate-200 text-[#03103b]">
                <tr>
                  <th className="p-4 font-bold">{loc.comparisonHeaders.param}</th>
                  <th className="p-4 font-semibold text-slate-600 text-center">{loc.comparisonHeaders.traditional}</th>
                  <th className="p-4 font-bold text-[#0171fe] bg-blue-50/70 text-center">{loc.comparisonHeaders.aiutante}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-[#03103b]/90">
                {loc.comparisonRows.map((row, idx) => (
                  <tr key={idx} className="hover:bg-slate-50/60 transition-colors">
                    <td className="p-4 font-semibold text-[#03103b]">{row.param}</td>
                    <td className="p-4 text-center text-slate-500">{row.traditional}</td>
                    <td className="p-4 font-bold text-[#0171fe] bg-blue-50/40 text-center">{row.aiutante}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 4. ШАГИ РАБОТЫ */}
      <section className="w-full bg-white rounded-3xl border border-slate-200 p-6 sm:p-10 md:p-12 shadow-sm">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-2xl sm:text-3xl font-black text-[#03103b]">
              {loc.stepsTitle}
            </h2>
            <p className="text-sm sm:text-base text-muted-foreground mt-2">
              {loc.stepsSubtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {loc.steps.map((step, idx) => (
              <div key={idx} className="glass-card p-6 rounded-2xl bg-white border border-slate-200 shadow-sm flex flex-col justify-between">
                <div>
                  <div className="text-2xl font-black text-[#0171fe] mb-3">{step.number}</div>
                  <h3 className="text-base font-bold text-[#03103b] mb-2">{step.title}</h3>
                  <p className="text-xs text-muted-foreground leading-relaxed">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. ПАКЕТЫ (русская версия) / КАЛЬКУЛЯТОР (остальные языки) */}
      {language === 'ru' ? (
        <section id="calculator" className="w-full bg-white rounded-3xl border border-slate-200 p-6 sm:p-10 md:p-12 shadow-sm scroll-mt-24">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-10">
              <h2 className="text-2xl sm:text-3xl font-black text-[#03103b]">Пакеты и цены</h2>
              <p className="text-sm sm:text-base text-muted-foreground mt-2">
                В каждый пакет входят тексты, картинки и один круг правок.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {RU_PACKAGES.map((pack) => (
                <div key={pack.name} className="flex flex-col p-6 rounded-2xl border border-slate-200 bg-white">
                  <h3 className="text-lg font-black text-[#03103b]">{pack.name}</h3>
                  <p className="text-sm text-slate-600 mt-1">{pack.volume}</p>
                  <p className="text-3xl font-black text-[#0158c7] mt-5 whitespace-nowrap">{pack.price}</p>
                  <p className="text-sm text-slate-600 mt-1 mb-6">в месяц</p>
                  <button
                    onClick={() => openOrderModal(`Пакет «${pack.name}»`)}
                    className="mt-auto w-full min-h-[48px] rounded-xl bg-[#0158c7] hover:bg-[#03103b] text-white font-bold text-sm transition-colors cursor-pointer"
                  >
                    Выбрать пакет
                  </button>
                </div>
              ))}
            </div>
            <p className="text-sm text-slate-600 text-center mt-6">
              Съемка, рекламный бюджет и ответы на комментарии оплачиваются отдельно.
            </p>
          </div>
        </section>
      ) : (
      <section id="calculator" className="w-full bg-white rounded-3xl border border-slate-200 p-6 sm:p-10 md:p-12 shadow-sm scroll-mt-24">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-10">
            <span className="text-xs uppercase tracking-[0.2em] text-accent-blue font-bold">
              {loc.calculator.badge}
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-[#03103b] mt-2">
              {loc.calculator.title}
            </h2>
            <p className="text-sm sm:text-base text-muted-foreground mt-2">
              {loc.calculator.subtitle}
            </p>
          </div>

          <div className="glass-card p-6 sm:p-10 border-slate-200 shadow-lg rounded-3xl space-y-6">
            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="text-xs sm:text-sm font-bold text-[#03103b]">
                  {loc.calculator.postsCountLabel}
                </label>
                <span className="text-base font-black text-[#0171fe] bg-blue-50 px-3 py-1 rounded-lg">
                  {postsCount} {language === 'it' ? 'post' : 'posts'}
                </span>
              </div>
              <input
                type="range"
                min="10"
                max="60"
                step="5"
                value={postsCount}
                onChange={(e) => setPostsCount(Number(e.target.value))}
                className="calculator-slider w-full h-2 rounded-lg cursor-pointer appearance-none bg-slate-200"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-slate-200 text-center">
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                <div className="text-xs text-muted-foreground">{loc.calculator.agencyCostLabel}</div>
                <div className="text-xl font-black text-[#0171fe] mt-1">€ {agencyCost} / {language === 'it' ? 'mese' : 'mo'}</div>
              </div>
              <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200">
                <div className="text-xs text-emerald-800">{loc.calculator.monthlySavingsLabel}</div>
                <div className="text-xl font-black text-emerald-600 mt-1">€ {monthlySavings}</div>
              </div>
              <div className="p-4 rounded-xl bg-blue-50 border border-blue-200">
                <div className="text-xs text-accent-blue">{loc.calculator.savedHoursLabel}</div>
                <div className="text-xl font-black text-[#0171fe] mt-1">{savedHours} {language === 'it' ? 'ore' : 'hours'}</div>
              </div>
            </div>

            <button
              onClick={() => openOrderModal(loc.calculator.ctaBtn)}
              className="shimmer-btn w-full text-white font-bold text-xs uppercase tracking-wider py-4 rounded-xl shadow-md cursor-pointer"
            >
              {loc.calculator.ctaBtn}
            </button>
          </div>
        </div>
      </section>
      )}

      {/* 6. FAQ */}
      <section className="w-full bg-white rounded-3xl border border-slate-200 p-6 sm:p-10 md:p-12 shadow-sm">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-10">
            <span className="text-xs uppercase tracking-[0.2em] text-accent-blue font-bold">
              {loc.faq.badge}
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-[#03103b] mt-2">
              {loc.faq.title}
            </h2>
          </div>

          <Accordion type="single" collapsible className="w-full space-y-3">
            {loc.faq.items.map((item, idx) => (
              <AccordionItem key={idx} value={`item-${idx}`} className="glass-card px-5 border-slate-200 rounded-xl">
                <AccordionTrigger className="text-sm font-bold text-[#03103b] hover:no-underline text-left">
                  {item.q}
                </AccordionTrigger>
                <AccordionContent className="text-xs text-muted-foreground leading-relaxed pb-4">
                  {item.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* 7. ФОРМА ЗАХВАТА */}
      <section id="cta" className="w-full bg-white rounded-3xl border border-slate-200 p-6 sm:p-10 md:p-12 shadow-sm">
        <div className="max-w-2xl mx-auto text-center space-y-6">
          <span className="text-xs uppercase tracking-[0.2em] text-accent-blue font-bold">
            {loc.cta.badge}
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-[#03103b]">
            {loc.cta.title}
          </h2>
          <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
            {loc.cta.subtitle}
          </p>
          <div className="pt-2">
            <ContactForm />
          </div>
        </div>
      </section>

      </div>

      {/* Модалка */}
      <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
        <DialogContent className="sm:max-w-md bg-white border border-slate-200 shadow-2xl p-6 rounded-2xl">
          <DialogHeader>
            <DialogTitle className="text-lg font-bold text-[#03103b] text-center">
              {modalTitle}
            </DialogTitle>
          </DialogHeader>
          <p className="text-xs text-muted-foreground text-center mb-4">
            {loc.modal.subtitle}
          </p>
          <ContactForm topic={modalTitle} onSuccess={() => setIsModalOpen(false)} />
        </DialogContent>
      </Dialog>
    </div>
  );
}
