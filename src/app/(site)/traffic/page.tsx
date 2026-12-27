'use client';

import * as React from 'react';
import Link from 'next/link';
import {
  Search,
  MapPin,
  Tv,
  Youtube,
  MessageSquare,
  BarChart3,
  Target,
  TrendingUp,
  CheckCircle2,
  Layers,
  Globe,
  Building2,
  Sparkles,
  Sliders,
  DollarSign,
  PhoneCall,
  Check,
  Store,
  UtensilsCrossed,
  Compass,
  Zap,
  Users,
  Share2,
  ShieldCheck,
  Smartphone
} from 'lucide-react';
import { ContactForm } from '@/components/forms/contact-form';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { useI18n } from '@/i18n';
import { trafficTranslations, AdChannelLocale, BusinessPresetLocale } from '@/i18n/locales/pages/traffic';

export default function TrafficLandingPage() {
  const { language } = useI18n();
  const loc = trafficTranslations[language] || trafficTranslations.ru;

  const [isModalOpen, setIsModalOpen] = React.useState(false);
  const [modalTitle, setModalTitle] = React.useState(loc.modal.title);

  // Активный канал в симуляторе
  const [activeChannelId, setActiveChannelId] = React.useState<string>(loc.channels[0].id);

  // Выбранный пресет бизнеса
  const [selectedPresetId, setSelectedPresetId] = React.useState<string>(loc.presets[0].id);

  // Калькулятор окупаемости рекламы
  const [adBudget, setAdBudget] = React.useState(800); // 300 - 5 000 €
  const [avgCheck, setAvgCheck] = React.useState(120); // 20 - 2 000 €

  const activeChannel: AdChannelLocale = loc.channels.find((c) => c.id === activeChannelId) || loc.channels[0];
  const selectedPreset: BusinessPresetLocale = loc.presets.find((p) => p.id === selectedPresetId) || loc.presets[0];

  // Расчет показателей окупаемости
  const estimatedClicks = Math.round(adBudget / 0.65);
  const conversionRate = 0.16; // 16% конверсия скоростного продающего сайта
  const estimatedCalls = Math.round(estimatedClicks * conversionRate);
  const payingClients = Math.round(estimatedCalls * 0.45);
  const projectedRevenue = Math.round(payingClients * avgCheck);
  const roiMultiplier = (projectedRevenue / adBudget).toFixed(1);

  const openOrderModal = (title?: string) => {
    setModalTitle(title || loc.modal.title);
    setIsModalOpen(true);
  };

  return (
    <div className="denim-canvas min-h-screen py-6 sm:py-12 md:py-16 px-3 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto flex flex-col gap-6 sm:gap-12 md:gap-14">
        
        {/* 1. HERO СЕКЦИЯ: ПОДБОР РЕКЛАМЫ ПОД БИЗНЕС И БЮДЖЕТ */}
        <section className="w-full bg-white rounded-2xl sm:rounded-3xl border border-slate-200 p-4 sm:p-8 md:p-12 shadow-sm relative overflow-hidden text-center">
          <div className="container mx-auto flex flex-col items-center text-center px-0 sm:px-6 lg:px-8">
            {/* Бейдж */}
            <div className="inline-flex items-center gap-1.5 sm:gap-2 rounded-full border border-blue-200 bg-blue-50 px-3.5 sm:px-4 py-1.5 text-xs sm:text-xs font-bold uppercase tracking-wider text-accent-blue shadow-sm mb-4 sm:mb-6">
              <Layers className="h-4 w-4 text-[#0171fe]" />
              <span>{loc.badge}</span>
            </div>

            {/* Главный заголовок H1 */}
            <h1 className="max-w-4xl text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-black tracking-tight text-foreground leading-snug sm:leading-tight break-words">
              {loc.title}{' '}
              <span className="text-[#0171fe]">{loc.titleAccent}</span>
            </h1>

            {/* Подзаголовок */}
            <p className="mt-3.5 sm:mt-4 max-w-3xl text-base sm:text-base text-muted-foreground font-medium leading-relaxed">
              {loc.subtitle}
            </p>

            {/* CTA Кнопки без иконок строго UPPERCASE */}
            <div className="mt-6 sm:mt-8 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 sm:gap-4 w-full sm:w-auto">
              <a href="#channels" className="w-full sm:w-auto">
                <button className="shimmer-btn w-full sm:w-auto text-white font-black text-sm uppercase tracking-wider px-8 py-4 rounded-xl shadow-lg cursor-pointer">
                  {loc.btnSelect}
                </button>
              </a>
              <button
                onClick={() => openOrderModal(loc.btnCalculate)}
                className="w-full sm:w-auto rounded-xl border-2 border-slate-300 bg-white px-8 py-4 text-sm font-black uppercase tracking-wider text-foreground hover:bg-slate-50 transition-colors shadow-sm cursor-pointer"
              >
                {loc.btnCalculate}
              </button>
            </div>

            {/* 4 ключевые выгоды */}
            <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 w-full max-w-5xl text-left">
              <div className="glass-card p-4 sm:p-4 flex items-start gap-3.5">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-accent-blue shrink-0">
                  <Sliders className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="text-sm sm:text-sm font-bold text-[#03103b] uppercase tracking-wide">{loc.benefits.budget.title}</h4>
                  <p className="text-sm sm:text-xs text-muted-foreground mt-1 leading-normal">{loc.benefits.budget.desc}</p>
                </div>
              </div>

              <div className="glass-card p-4 sm:p-4 flex items-start gap-3.5">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-accent-blue shrink-0">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="text-sm sm:text-sm font-bold text-[#03103b] uppercase tracking-wide">{loc.benefits.maps.title}</h4>
                  <p className="text-sm sm:text-xs text-muted-foreground mt-1 leading-normal">{loc.benefits.maps.desc}</p>
                </div>
              </div>

              <div className="glass-card p-4 sm:p-4 flex items-start gap-3.5">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-accent-blue shrink-0">
                  <Search className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="text-sm sm:text-sm font-bold text-[#03103b] uppercase tracking-wide">{loc.benefits.search.title}</h4>
                  <p className="text-sm sm:text-xs text-muted-foreground mt-1 leading-normal">{loc.benefits.search.desc}</p>
                </div>
              </div>

              <div className="glass-card p-4 sm:p-4 flex items-start gap-3.5">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-accent-blue shrink-0">
                  <Tv className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="text-sm sm:text-sm font-bold text-[#03103b] uppercase tracking-wide">{loc.benefits.tv.title}</h4>
                  <p className="text-sm sm:text-xs text-muted-foreground mt-1 leading-normal">{loc.benefits.tv.desc}</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 2. КАК МЫ ПОДБИРАЕМ ВИД РЕКЛАМЫ */}
        <section className="w-full bg-white rounded-3xl border border-slate-200 p-4 sm:p-10 md:p-12 shadow-sm">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-5xl">
            <div className="text-center max-w-3xl mx-auto mb-12">
              <span className="text-xs uppercase tracking-[0.2em] text-accent-blue font-bold">
                {language === 'it' ? 'STRATEGIA ED EFFICIENZA' : language === 'en' ? 'STRATEGY & EFFICIENCY' : 'СТРАТЕГИЯ И ЭФФЕКТИВНОСТЬ'}
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-[#03103b] mt-2 tracking-tight">
                {loc.strategyTitle}
              </h2>
              <p className="text-sm sm:text-base text-muted-foreground mt-3">
                {loc.strategySubtitle}
              </p>
            </div>

            {/* Сетка 3 этапов */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="glass-card p-6 sm:p-7 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-black text-accent-blue">01</span>
                  <span className="text-xs font-bold uppercase tracking-wider px-2.5 py-1 rounded bg-blue-50 text-accent-blue border border-blue-200">
                    {language === 'it' ? 'Audit Domanda' : language === 'en' ? 'Demand Audit' : 'Аудит спроса'}
                  </span>
                </div>
                <h3 className="text-base font-bold text-[#03103b]">{language === 'it' ? 'Analisi di nicchia e geolocalizzazione' : language === 'en' ? 'Niche & Geography Analysis' : 'Анализ вашей ниши и локации'}</h3>
                <p className="text-sm sm:text-xs text-muted-foreground leading-relaxed">
                  {language === 'it' ? 'Valutiamo dove il tuo target cerca attivamente: Google Search, Maps o social network.' : language === 'en' ? 'We evaluate where your target buyers search first: Google Search, Maps packs, or social channels.' : 'Оцениваем, где именно ваша аудитория принимает решение: ищет в Яндекс/Google, выбирает на картах по отзывам или в соцсетях.'}
                </p>
              </div>

              <div className="glass-card p-6 sm:p-7 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-black text-accent-blue">02</span>
                  <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded bg-blue-50 text-accent-blue border border-blue-200">
                    {language === 'it' ? 'Test Canali' : language === 'en' ? 'Channel Test' : 'Тест каналов'}
                  </span>
                </div>
                <h3 className="text-base font-bold text-[#03103b]">{language === 'it' ? 'Test rapido con budget controllato' : language === 'en' ? 'Controlled Budget Testing' : 'Тестирование на комфортном бюджете'}</h3>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  {language === 'it' ? 'Attiviamo campagne pilota per misurare il costo reale per contatto (CPL) eliminando i canali a basso rendimento.' : language === 'en' ? 'We deploy test campaigns to measure real Cost Per Lead (CPL) and eliminate low-return channels.' : 'Запускаем тестовые кампании в 2–3 подходящих направлениях, отслеживаем реальную стоимость привлечения лида (CPL).'}
                </p>
              </div>

              <div className="glass-card p-6 sm:p-7 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-black text-accent-blue">03</span>
                  <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded bg-blue-50 text-accent-blue border border-blue-200">
                    {language === 'it' ? 'Scalabilità' : language === 'en' ? 'Scaling' : 'Масштабирование'}
                  </span>
                </div>
                <h3 className="text-base font-bold text-[#03103b]">{language === 'it' ? 'Potenziamo ciò che funziona' : language === 'en' ? 'Scaling what works' : 'Масштабирование лучших связок'}</h3>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  {language === 'it' ? 'Concentriamo il budget sui canali con il massimo ritorno economico, collegando l’assistente venditore AI.' : language === 'en' ? 'We channel the budget into the highest-yield sources while connecting our 24/7 AI seller.' : 'Направляем основной бюджет в самые конверсионные каналы и подключаем AI-продавца для мгновенной обработки лидов.'}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 3. ВСЕ ВИДЫ РЕКЛАМЫ (СИМУЛЯТОР ФОРМАТОВ) */}
        <section id="channels" className="w-full bg-white rounded-3xl border border-slate-200 p-6 sm:p-10 md:p-12 shadow-sm">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-5xl">
            <div className="text-center max-w-3xl mx-auto mb-10">
              <span className="text-xs uppercase tracking-[0.2em] text-accent-blue font-bold">
                {language === 'it' ? 'CATALOGO FORMATI' : language === 'en' ? 'AD FORMATS' : 'КАТАЛОГ ФОРМАТОВ'}
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-[#03103b] mt-2 tracking-tight">
                {loc.channelsTitle}
              </h2>
              <p className="text-sm sm:text-base text-muted-foreground mt-3">
                {loc.channelsSubtitle}
              </p>
            </div>

            {/* Табы каналов */}
            <div className="flex flex-wrap items-center justify-center gap-2 mb-8">
              {loc.channels.map((channel) => {
                const isActive = activeChannel.id === channel.id;
                return (
                  <button
                    key={channel.id}
                    onClick={() => setActiveChannelId(channel.id)}
                    className={
                      isActive
                        ? 'px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold bg-[#0171fe] text-white shadow-md transition-all cursor-pointer'
                        : 'px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold bg-slate-100 text-[#64748b] hover:bg-slate-200 transition-all cursor-pointer'
                    }
                  >
                    {channel.name.split(':')[0]}
                  </button>
                );
              })}
            </div>

            {/* Карточка активного канала */}
            <div className="glass-card p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center border-slate-200 shadow-md">
              <div className="lg:col-span-6 space-y-4">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-accent-blue text-xs font-bold uppercase border border-blue-200">
                  <span>{activeChannel.badge}</span>
                </div>

                <h3 className="text-xl sm:text-2xl font-black text-[#03103b] leading-snug">
                  {activeChannel.name}
                </h3>

                <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                  {activeChannel.shortDesc}
                </p>

                <div className="space-y-2 pt-2">
                  <div className="text-xs font-bold uppercase tracking-wider text-[#03103b]">
                    {language === 'it' ? 'Vantaggi chiave:' : language === 'en' ? 'Key Advantages:' : 'Ключевые преимущества:'}
                  </div>
                  {activeChannel.pros.map((pro, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-xs text-slate-700">
                      <CheckCircle2 className="h-4 w-4 text-[#0171fe] shrink-0 mt-0.5" />
                      <span>{pro}</span>
                    </div>
                  ))}
                </div>

                <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-600">
                  <strong className="text-[#03103b] font-bold">{language === 'it' ? 'Ideale per:' : language === 'en' ? 'Best for:' : 'Идеально для:'}</strong> {activeChannel.forWhom}
                </div>
              </div>

              {/* Правая колонка: интерактивный мокап */}
              <div className="lg:col-span-6 bg-slate-50 p-4 sm:p-6 rounded-2xl border border-slate-200 space-y-4">
                <div className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center justify-between">
                  <span>{language === 'it' ? 'Anteprima annuncio reale' : language === 'en' ? 'Live Ad Preview' : 'Пример показа рекламы'}</span>
                  <span className="text-[10px] text-accent-blue bg-blue-50 px-2 py-0.5 rounded border border-blue-200">LIVE PREVIEW</span>
                </div>

                {/* Мокап Поиска */}
                {activeChannel.mockupType === 'search' && (
                  <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs space-y-2">
                    <div className="flex items-center gap-2 text-xs text-slate-500 bg-slate-100 px-3 py-1.5 rounded-lg border border-slate-200">
                      <Search className="h-3 w-3 text-slate-400" />
                      <span className="font-semibold text-slate-700">{activeChannel.mockupData.query}</span>
                    </div>
                    <div className="pt-2">
                      <span className="text-[10px] font-bold uppercase text-[#03103b]">{activeChannel.mockupData.source}</span>
                      <h4 className="text-sm font-bold text-[#0171fe] hover:underline cursor-pointer mt-0.5">
                        {activeChannel.mockupData.title}
                      </h4>
                      <p className="text-xs text-slate-600 mt-1 leading-snug">
                        {activeChannel.mockupData.desc}
                      </p>
                    </div>
                  </div>
                )}

                {/* Мокап Карт */}
                {activeChannel.mockupType === 'maps' && (
                  <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs space-y-3">
                    <div className="flex items-center gap-2">
                      <div className="h-8 w-8 rounded-lg bg-blue-50 text-[#0171fe] flex items-center justify-center font-bold text-xs shrink-0">
                        <MapPin className="h-4 w-4" />
                      </div>
                      <div>
                        <span className="text-[10px] font-bold uppercase text-accent-blue">{activeChannel.mockupData.source}</span>
                        <h4 className="text-xs sm:text-sm font-bold text-[#03103b]">{activeChannel.mockupData.title}</h4>
                      </div>
                    </div>
                    <p className="text-xs text-slate-600 leading-snug">
                      {activeChannel.mockupData.desc}
                    </p>
                    <div className="flex gap-2 pt-1">
                      <button className="flex-1 py-1.5 rounded-lg bg-blue-50 text-[#0171fe] font-bold text-[11px] uppercase border border-blue-200">
                        {language === 'it' ? 'INDICAZIONI' : language === 'en' ? 'DIRECTIONS' : 'МАРШРУТ'}
                      </button>
                      <button className="flex-1 py-1.5 rounded-lg bg-[#0171fe] text-white font-bold text-[11px] uppercase">
                        {language === 'it' ? 'CHIAMA' : language === 'en' ? 'CALL' : 'ПОЗВОНИТЬ'}
                      </button>
                    </div>
                  </div>
                )}

                {/* Мокап Видео и ТВ */}
                {activeChannel.mockupType === 'video' && (
                  <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs space-y-3">
                    <div className="relative aspect-video rounded-lg bg-slate-900 flex flex-col items-center justify-center text-white p-4 text-center overflow-hidden">
                      <div className="absolute inset-0 bg-gradient-to-tr from-blue-900/80 to-slate-900/90" />
                      <div className="relative z-10 space-y-1">
                        <Tv className="h-6 w-6 text-[#0171fe] mx-auto mb-1" />
                        <span className="text-[10px] font-bold uppercase tracking-widest text-blue-200">Smart TV / YouTube 4K</span>
                        <div className="text-xs font-bold">{activeChannel.mockupData.title}</div>
                      </div>
                      <div className="absolute bottom-2 right-2 bg-white/20 backdrop-blur-md px-2 py-0.5 rounded text-[9px] font-bold">
                        QR CODE DIRECT
                      </div>
                    </div>
                    <p className="text-xs text-slate-600 leading-snug">
                      {activeChannel.mockupData.desc}
                    </p>
                  </div>
                )}

                {/* Мокап Соцсети и Мессенджеры */}
                {activeChannel.mockupType === 'social' && (
                  <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <MessageSquare className="h-4 w-4 text-[#0171fe]" />
                        <span className="text-[10px] font-bold uppercase text-slate-500">{activeChannel.mockupData.source}</span>
                      </div>
                      <span className="text-[10px] font-bold text-accent-blue bg-blue-50 px-2 py-0.5 rounded">WhatsApp / TG</span>
                    </div>
                    <h4 className="text-xs sm:text-sm font-bold text-[#03103b]">{activeChannel.mockupData.title}</h4>
                    <p className="text-xs text-slate-600 leading-snug">{activeChannel.mockupData.desc}</p>
                    <div className="p-2 rounded-lg bg-blue-50/60 border border-blue-200 text-center">
                      <span className="text-[11px] font-bold text-[#0171fe]">⚡ {language === 'it' ? 'Risposta AI venditore in 1 secondo' : language === 'en' ? 'Instant 1-sec AI seller response' : 'Мгновенный ответ AI-продавца в чате'}</span>
                    </div>
                  </div>
                )}

                <div className="pt-2 text-center">
                  <button
                    onClick={() => openOrderModal(`${activeChannel.name}`)}
                    className="shimmer-btn w-full text-white font-bold text-xs uppercase tracking-wider py-3 rounded-xl shadow-md cursor-pointer"
                  >
                    {language === 'it' ? `ATTIVA ${activeChannel.name.split(':')[0]}` : language === 'en' ? `LAUNCH ${activeChannel.name.split(':')[0]}` : `ЗАПУСТИТЬ ${activeChannel.name.split(':')[0]}`}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 5. ФОРМА ЗАХВАТА */}
        <section className="w-full bg-white rounded-3xl border border-slate-200 p-6 sm:p-10 md:p-12 shadow-sm">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-3xl">
            <div className="glass-card p-6 sm:p-10 border-blue-200 shadow-xl text-center space-y-6">
              <span className="text-xs uppercase tracking-[0.2em] text-accent-blue font-bold">
                {loc.cta.badge}
              </span>

              <h2 className="text-2xl sm:text-3xl font-black text-[#03103b] tracking-tight">
                {loc.cta.title}
              </h2>

              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed max-w-xl mx-auto">
                {loc.cta.subtitle}
              </p>

              <div className="max-w-md mx-auto pt-2">
                <ContactForm />
              </div>
            </div>
          </div>
        </section>

        {/* 6. FAQ */}
        <section className="w-full bg-white rounded-3xl border border-slate-200 p-6 sm:p-10 md:p-12 shadow-sm">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
            <div className="text-center max-w-3xl mx-auto mb-10">
              <span className="text-xs uppercase tracking-[0.2em] text-accent-blue font-bold">
                {loc.faq.badge}
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-[#03103b] mt-2 tracking-tight">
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

      </div>

      {/* МОДАЛЬНОЕ ОКНО ЗАЯВКИ */}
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
          <ContactForm
            onSuccess={() => setIsModalOpen(false)}
          />
        </DialogContent>
      </Dialog>
    </div>
  );
}
