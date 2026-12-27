'use client';

import * as React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  Shirt,
  Sparkles,
  Camera,
  CheckCircle2,
  TrendingUp,
  RotateCcw,
  Zap,
  ArrowRight,
  Sliders,
  MapPin,
  Check,
  Eye,
  Store,
  Share2,
  ShieldCheck,
  Search,
  ZoomIn,
  Users,
  Building,
  HelpCircle,
  Clock,
  Euro,
  DollarSign,
  Maximize2,
  Upload,
  Smartphone,
  ChevronRight,
  MessageCircle,
  Heart
} from 'lucide-react';
import { ContactForm } from '@/components/forms/contact-form';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { useI18n } from '@/i18n';
import { tryOnTranslations } from '@/i18n/locales/pages/try-on';

export default function TryOnLandingPage() {
  const { language } = useI18n();
  const loc = tryOnTranslations[language] || tryOnTranslations.ru;

  const [isModalOpen, setIsModalOpen] = React.useState(false);
  const [modalTitle, setModalTitle] = React.useState(loc.modal.title);

  // Выбранный элемент в витрине До / После
  const [activeItemIndex, setActiveItemIndex] = React.useState(0);
  const [sliderPosition, setSliderPosition] = React.useState(50); // 0..100%

  // Конфигуратор модели
  const [selectedModelType, setSelectedModelType] = React.useState('slavic');
  const [selectedSize, setSelectedSize] = React.useState('m');
  const [selectedLocation, setSelectedLocation] = React.useState('nature');

  // Калькулятор окупаемости для бутика
  const [monthlyOrders, setMonthlyOrders] = React.useState(180);
  const [avgCheck, setAvgCheck] = React.useState(180);
  const [returnRate, setReturnRate] = React.useState(32); // % возвратов

  // Расчеты
  const monthlyRevenue = monthlyOrders * avgCheck;
  const currentReturnsLoss = Math.round(monthlyRevenue * (returnRate / 100));
  const savedReturnsProfit = Math.round(currentReturnsLoss * 0.38); // снижение возвратов на 38%
  const extraConversionSales = Math.round(monthlyRevenue * 0.28); // рост конверсии на +28%
  const totalExtraProfit = savedReturnsProfit + extraConversionSales;

  const currentItem = loc.showcaseItems[activeItemIndex] || loc.showcaseItems[0];

  const openOrderModal = (title?: string) => {
    setModalTitle(title || loc.modal.title);
    setIsModalOpen(true);
  };

  const locationIcons: Record<string, React.ComponentType<{ className?: string }>> = {
    street: Building,
    nature: MapPin,
    palazzo: Store,
    studio: Camera,
  };

  return (
    <div className="denim-canvas min-h-screen py-6 sm:py-12 md:py-16 px-3 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto flex flex-col gap-6 sm:gap-12 md:gap-14">
      {/* 1. ГЛАВНЫЙ ЭКРАН (HERO) */}
      <section className="w-full bg-white rounded-2xl sm:rounded-3xl border border-slate-200 p-4 sm:p-8 md:p-12 shadow-sm relative overflow-hidden">
        <div className="container mx-auto flex flex-col items-center text-center px-0 sm:px-8 lg:px-12">
          {/* Пульсирующий статус-бейдж */}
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

          {/* CTA Кнопки */}
          <div className="mt-6 sm:mt-10 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 sm:gap-4 w-full sm:w-auto">
            <button
              onClick={() => openOrderModal(loc.btnTryFree)}
              className="shimmer-btn w-full sm:w-auto text-white font-black text-sm uppercase tracking-wider px-6 sm:px-8 py-4 rounded-xl shadow-lg flex items-center justify-center cursor-pointer"
            >
              <span>{loc.btnTryFree}</span>
            </button>
            <a
              href="#before-after"
              className="glass-card hover:bg-zinc-50 text-foreground font-black px-6 sm:px-7 py-4 text-sm uppercase tracking-wider rounded-xl flex items-center justify-center border border-border transition-all w-full sm:w-auto cursor-pointer"
            >
              <span>{loc.btnSlider}</span>
            </a>
          </div>

          {/* 4 ключевые выгоды */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 mt-8 sm:mt-16 w-full max-w-5xl text-left">
            <div className="glass-card p-4 sm:p-4 flex items-start gap-3.5">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-accent-blue shrink-0">
                <DollarSign className="h-5 w-5" />
              </div>
              <div>
                <div className="text-sm sm:text-sm font-bold text-foreground">{language === 'it' ? 'Stile editoriale unico' : language === 'en' ? 'Bespoke Brand Styling' : 'Индивидуальный стиль'}</div>
                <div className="text-sm sm:text-xs text-muted-foreground mt-0.5 leading-normal">{language === 'it' ? 'Visual esclusivo per il tuo brand' : language === 'en' ? 'Exclusive lookbooks tailored to brand DNA' : 'Эксклюзивный визуал под бренд'}</div>
              </div>
            </div>

            <div className="glass-card p-4 sm:p-4 flex items-start gap-3.5">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 shrink-0">
                <CheckCircle2 className="h-5 w-5" />
              </div>
              <div>
                <div className="text-sm sm:text-sm font-bold text-foreground">{language === 'it' ? 'Fedeltà al tessuto' : language === 'en' ? 'Fabric & Cut Precision' : 'Точность ткани и кроя'}</div>
                <div className="text-sm sm:text-xs text-muted-foreground mt-0.5 leading-normal">{language === 'it' ? 'Nessuna alterazione di bottoni o colori' : language === 'en' ? 'Preserves original seams, texture & buttons' : 'Без искажения швов и цветов'}</div>
              </div>
            </div>

            <div className="glass-card p-4 sm:p-4 flex items-start gap-3.5">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 shrink-0">
                <Users className="h-5 w-5" />
              </div>
              <div>
                <div className="text-sm sm:text-sm font-bold text-foreground">{language === 'it' ? 'Top model e location' : language === 'en' ? 'Top Models & Locations' : 'Топ-модели и локации'}</div>
                <div className="text-sm sm:text-xs text-muted-foreground mt-0.5 leading-normal">{language === 'it' ? 'Studio, street-style o terrazze' : language === 'en' ? 'Palazzos, nature and metropolitan street-style' : 'Интерьерные студии, street-style'}</div>
              </div>
            </div>

            <div className="glass-card p-4 sm:p-4 flex items-start gap-3.5">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-sky-50 text-sky-600 shrink-0">
                <Clock className="h-5 w-5" />
              </div>
              <div>
                <div className="text-sm sm:text-sm font-bold text-foreground">{language === 'it' ? 'Pronto in 24 ore' : language === 'en' ? 'Ready in 24 Hours' : 'Готово от 24 часов'}</div>
                <div className="text-sm sm:text-xs text-muted-foreground mt-0.5 leading-normal">{language === 'it' ? 'Per e-commerce, cataloghi e social' : language === 'en' ? 'For lookbooks, web shop & social media' : 'Для витрины, каталога и соцсетей'}</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. ИНТЕРАКТИВНОЕ СРАВНЕНИЕ «ДО / ПОСЛЕ» */}
      <section id="before-after" className="w-full bg-white rounded-3xl border border-slate-200 p-4 sm:p-10 md:p-12 shadow-sm scroll-mt-24">
        <div className="glass-card p-4 sm:p-8 md:p-12 max-w-5xl mx-auto shadow-xl">
          <div className="max-w-3xl mx-auto text-center space-y-3 mb-8">
            <div className="inline-flex items-center gap-2 rounded-full border border-border bg-muted/50 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-accent-blue">
              <Eye className="h-3.5 w-3.5" />
              <span>{language === 'it' ? 'Before / After Interattivo' : language === 'en' ? 'Interactive Before / After' : 'Интерактивный Before / After'}</span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-black tracking-tight text-foreground">
              {loc.sliderTitle}
            </h2>
            <p className="text-sm sm:text-base text-muted-foreground max-w-2xl mx-auto">
              {loc.sliderSubtitle}
            </p>

            {/* Выбор вещи для теста */}
            <div className="flex flex-wrap justify-center gap-2 pt-3">
              {loc.showcaseItems.map((item, idx) => (
                <button
                  key={idx}
                  onClick={() => {
                    setActiveItemIndex(idx);
                    setSliderPosition(50);
                  }}
                  className={`rounded-xl px-4 py-2.5 text-sm sm:text-xs font-bold transition-all cursor-pointer ${
                    activeItemIndex === idx
                      ? 'bg-accent-blue text-white shadow-md'
                      : 'glass-card text-foreground hover:bg-zinc-50'
                  }`}
                >
                  {item.title}
                </button>
              ))}
            </div>
          </div>

          {/* Интерактивный Before/After холст */}
          <div className="space-y-6">
            <div
              className="relative aspect-[3/2] w-full rounded-2xl overflow-hidden border border-slate-200 shadow-xl bg-slate-900 select-none cursor-ew-resize touch-none"
              onPointerDown={(e) => {
                const rect = e.currentTarget.getBoundingClientRect();
                const x = Math.max(0, Math.min(e.clientX - rect.left, rect.width));
                setSliderPosition(Math.round((x / rect.width) * 100));
                try {
                  (e.currentTarget as HTMLDivElement).setPointerCapture(e.pointerId);
                } catch {}
              }}
              onPointerMove={(e) => {
                if (e.buttons === 1) {
                  const rect = e.currentTarget.getBoundingClientRect();
                  const x = Math.max(0, Math.min(e.clientX - rect.left, rect.width));
                  setSliderPosition(Math.round((x / rect.width) * 100));
                }
              }}
              onPointerUp={(e) => {
                try {
                  (e.currentTarget as HTMLDivElement).releasePointerCapture(e.pointerId);
                } catch {}
              }}
            >
              {loc.showcaseItems.map((item, idx) => {
                const isSelected = activeItemIndex === idx;
                return (
                  <div
                    key={idx}
                    className={`absolute inset-0 w-full h-full transition-opacity duration-200 ${
                      isSelected ? 'opacity-100 z-10 pointer-events-auto' : 'opacity-0 pointer-events-none z-0'
                    }`}
                  >
                    {/* Слой «ПОСЛЕ» */}
                    <div className="absolute inset-0 w-full h-full">
                      <Image
                        src={item.afterImage}
                        alt={item.title}
                        fill
                        priority={idx === 0}
                        className="object-cover pointer-events-none select-none"
                      />
                      <div className="absolute top-4 right-4 bg-[#0171fe]/90 backdrop-blur-md text-white text-xs font-bold uppercase tracking-wider px-3.5 py-1.5 rounded-full shadow-lg border border-white/20">
                        {loc.sliderBadgeAfter}
                      </div>
                    </div>

                    {/* Слой «ДО» с обрезкой по ползунку через clip-path */}
                    <div
                      className="absolute inset-0 w-full h-full pointer-events-none"
                      style={{
                        clipPath: `inset(0 ${100 - sliderPosition}% 0 0)`
                      }}
                    >
                      <Image
                        src={item.beforeImage}
                        alt={item.title}
                        fill
                        priority={idx === 0}
                        className="object-cover pointer-events-none select-none"
                      />
                      <div className="absolute top-4 left-4 bg-black/80 backdrop-blur-md text-white text-xs font-bold uppercase tracking-wider px-3.5 py-1.5 rounded-full shadow-lg border border-white/20">
                        {loc.sliderBadgeBefore}
                      </div>
                    </div>
                  </div>
                );
              })}

              {/* Разделитель ползунка */}
              <div
                className="absolute top-0 bottom-0 w-1 bg-white z-20 pointer-events-none flex items-center justify-center"
                style={{ left: `${sliderPosition}%`, transform: 'translateX(-50%)' }}
              >
                <div className="w-9 h-9 rounded-full bg-white text-[#0171fe] shadow-2xl flex items-center justify-center font-bold text-xs border border-slate-200">
                  ↔
                </div>
              </div>
            </div>

            <p className="text-center text-sm sm:text-xs text-muted-foreground italic">
              {loc.sliderInstruction}
            </p>
          </div>
        </div>
      </section>

      {/* 3. КОНФИГУРАТОР МОДЕЛЕЙ И ЛОКАЦИЙ */}
      <section id="configurator" className="w-full bg-white rounded-3xl border border-slate-200 p-4 sm:p-10 md:p-12 shadow-sm scroll-mt-24">
        <div className="glass-card p-4 sm:p-10 max-w-5xl mx-auto shadow-xl">
          <div className="text-center max-w-3xl mx-auto mb-8 space-y-2">
            <div className="inline-flex items-center gap-2 rounded-full border border-border bg-muted/50 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-accent-blue">
              <Sliders className="h-3.5 w-3.5" />
              <span>{language === 'it' ? 'Configuratore Lookbook' : language === 'en' ? 'Lookbook Configurator' : 'Конфигуратор лукбука'}</span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-black tracking-tight text-foreground">
              {loc.configTitle}
            </h2>
            <p className="text-sm sm:text-base text-muted-foreground">
              {loc.configSubtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 space-y-6">
              {/* 0. Формат демонстрации: Фото / Видео в движении */}
              <div>
                <label className="text-sm sm:text-sm font-bold uppercase tracking-wider text-muted-foreground mb-2.5 block flex items-center justify-between">
                  <span>{language === 'it' ? 'Formato dimostrativo' : language === 'en' ? 'Showcase Format' : 'Формат демонстрации'}</span>
                  <span className="text-emerald-600 text-xs font-bold">{language === 'it' ? 'NOVITÀ AI' : language === 'en' ? 'AI NOVELTY' : 'НОВИНКА AI'}</span>
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <div className="p-3.5 rounded-xl border border-emerald-500 bg-emerald-50/70 text-left transition-all">
                    <div className="text-sm font-bold text-emerald-950 flex items-center gap-1.5">
                      <Sparkles className="h-4 w-4 text-emerald-600 shrink-0" />
                      {language === 'it' ? 'Foto editoriale + Video in movimento' : language === 'en' ? 'Editorial Photo + Dynamic Video' : 'Журнальное фото + Видео в движении'}
                    </div>
                    <div className="text-xs text-emerald-800 mt-1.5 leading-normal">
                      {language === 'it'
                        ? 'La top model sfila su passerella o in strada mostrando il capo e il look in perfetta fluidità'
                        : language === 'en'
                        ? 'Top model walking down the runway or street showcasing the garment and outfit in natural motion'
                        : 'Топ-модель идет по подиуму или улице, демонстрируя вещь и комплект одежды в естественной динамике'}
                    </div>
                  </div>

                  <div className="p-3.5 rounded-xl border border-blue-500 bg-blue-50/70 text-left transition-all">
                    <div className="text-sm font-bold text-[#03103b] flex items-center gap-1.5">
                      <Shirt className="h-4 w-4 text-[#0171fe] shrink-0" />
                      {language === 'it' ? 'Singolo capo o Total Look' : language === 'en' ? 'Single Item or Total Look' : 'Одиночная вещь или Total Look'}
                    </div>
                    <div className="text-xs text-slate-600 mt-1.5 leading-normal">
                      {language === 'it'
                        ? 'Possibilità di indossare un singolo abito/giacca oppure comporre un outfit completo con accessori'
                        : language === 'en'
                        ? 'Ability to fit an individual dress/suit or assemble a complete outfit from multiple pieces'
                        : 'Возможность надеть отдельное платье/костюм или собрать полный образ из нескольких вещей'}
                    </div>
                  </div>
                </div>
              </div>

              {/* 1. Типаж модели */}
              <div>
                <label className="text-sm sm:text-sm font-bold uppercase tracking-wider text-muted-foreground mb-2.5 block">
                  {loc.configStep1}
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  {loc.modelTypes.map((m) => (
                    <button
                      key={m.id}
                      onClick={() => setSelectedModelType(m.id)}
                      className={`p-3.5 rounded-xl border text-left transition-all cursor-pointer ${
                        selectedModelType === m.id
                          ? 'border-accent-blue bg-blue-50/60 shadow-sm'
                          : 'border-border glass-card hover:bg-zinc-50'
                      }`}
                    >
                      <div className="text-sm font-bold text-foreground">{m.name}</div>
                      <div className="text-xs text-muted-foreground mt-1 leading-normal">{m.desc}</div>
                    </button>
                  ))}
                </div>
              </div>

              {/* 2. Комплекция и размер */}
              <div>
                <label className="text-sm sm:text-sm font-bold uppercase tracking-wider text-muted-foreground mb-2.5 block">
                  {loc.configStep2}
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  {loc.modelSizes.map((s) => (
                    <button
                      key={s.id}
                      onClick={() => setSelectedSize(s.id)}
                      className={`p-3.5 rounded-xl border text-left transition-all cursor-pointer ${
                        selectedSize === s.id
                          ? 'border-accent-blue bg-blue-50/60 shadow-sm'
                          : 'border-border glass-card hover:bg-zinc-50'
                      }`}
                    >
                      <div className="text-sm font-bold text-foreground">{s.label}</div>
                      <div className="text-xs text-muted-foreground mt-1 leading-normal">{s.desc}</div>
                    </button>
                  ))}
                </div>
              </div>

              {/* 3. Локация съемки */}
              <div>
                <label className="text-sm sm:text-sm font-bold uppercase tracking-wider text-muted-foreground mb-2.5 block">
                  {loc.configStep3}
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {loc.locations.map((locItem) => {
                    const Icon = locationIcons[locItem.id] || Camera;
                    return (
                      <button
                        key={locItem.id}
                        onClick={() => setSelectedLocation(locItem.id)}
                        className={`p-3.5 rounded-xl border text-left transition-all cursor-pointer flex items-center gap-2.5 ${
                          selectedLocation === locItem.id
                            ? 'border-accent-blue bg-blue-50/60 shadow-sm'
                            : 'border-border glass-card hover:bg-zinc-50'
                        }`}
                      >
                        <Icon className="h-4 w-4 text-accent-blue shrink-0" />
                        <span className="text-sm font-bold text-foreground">{locItem.name}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Карточка превью конфигуратора */}
            <div className="lg:col-span-5 glass-card p-5 sm:p-6 border-accent-blue/30 shadow-md space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-border">
                <span className="text-xs sm:text-sm font-bold uppercase text-accent-blue">{loc.configResultBadge}</span>
                <span className="text-xs font-bold bg-emerald-100 text-emerald-800 px-2.5 py-1 rounded">24h Ready</span>
              </div>

              <div className="space-y-3 text-sm sm:text-sm">
                <div className="flex justify-between py-1 border-b border-border/60">
                  <span className="text-muted-foreground">{language === 'it' ? 'Tipologia:' : language === 'en' ? 'Model:' : 'Типаж модели:'}</span>
                  <span className="font-bold text-foreground">
                    {loc.modelTypes.find((m) => m.id === selectedModelType)?.name}
                  </span>
                </div>
                <div className="flex justify-between py-1 border-b border-border/60">
                  <span className="text-muted-foreground">{language === 'it' ? 'Taglia:' : language === 'en' ? 'Size:' : 'Комплекция:'}</span>
                  <span className="font-bold text-foreground">
                    {loc.modelSizes.find((s) => s.id === selectedSize)?.label}
                  </span>
                </div>
                <div className="flex justify-between py-1 border-b border-border/60">
                  <span className="text-muted-foreground">{language === 'it' ? 'Location:' : language === 'en' ? 'Location:' : 'Локация:'}</span>
                  <span className="font-bold text-foreground">
                    {loc.locations.find((l) => l.id === selectedLocation)?.name}
                  </span>
                </div>
                <div className="flex justify-between py-1 border-b border-border/60">
                  <span className="text-muted-foreground">{language === 'it' ? 'Controllo Qualità:' : language === 'en' ? 'Quality Control:' : 'Контроль качества:'}</span>
                  <span className="font-bold text-emerald-600">{language === 'it' ? 'Controllo umano' : language === 'en' ? 'Human review' : 'Проверка специалистом'}</span>
                </div>
              </div>

              <div className="pt-2">
                <button
                  onClick={() => openOrderModal(`${selectedModelType}, ${selectedSize}, ${selectedLocation}`)}
                  className="shimmer-btn w-full py-4 rounded-xl text-white font-black text-sm uppercase tracking-wider cursor-pointer shadow-md"
                >
                  {loc.configBtn}
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4.1. СРАВНИТЕЛЬНЫЙ АНАЛИЗ (SEO & CONVERSION) */}
      <section className="w-full bg-white rounded-3xl border border-slate-200 p-6 sm:p-10 md:p-12 shadow-xl">
        <div className="max-w-4xl mx-auto space-y-6">
          <div className="text-center space-y-2">
            <span className="text-xs font-bold uppercase tracking-wider text-[#0171fe] bg-blue-50 px-3 py-1 rounded-full border border-blue-200">
              {language === 'it' ? 'Confronto Economico' : language === 'en' ? 'Cost & Speed Comparison' : 'Сравнение затрат и скорости'}
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-[#03103b]">
              {language === 'it'
                ? 'Servizio fotografico tradizionale vs Virtual Fitting Room AI'
                : language === 'en'
                ? 'Traditional Studio Photoshoot vs Aiutante AI Fitting'
                : 'Традиционная съемка в фотостудии против AI-примерки Aiutante'}
            </h2>
            <p className="text-sm sm:text-base text-slate-600 max-w-2xl mx-auto">
              {language === 'it'
                ? 'Come boutique e marchi di moda risparmiano sui costi di catalogo e lanciano le collezioni in 24 ore.'
                : language === 'en'
                ? 'How fashion boutiques and apparel brands save on catalog shoots and launch new drops in 24 hours.'
                : 'Как шоурумы, бутики и бренды одежды экономят на съемке каталога и запускают продажи новых коллекций за 24 часа.'}
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[540px]">
              <thead>
                <tr className="border-b border-slate-200">
                  <th className="py-3.5 px-4 text-xs font-bold uppercase tracking-wider text-slate-500">
                    {language === 'it' ? 'Parametro' : language === 'en' ? 'Factor' : 'Критерий'}
                  </th>
                  <th className="py-3.5 px-4 text-xs font-bold uppercase tracking-wider text-slate-400">
                    {language === 'it' ? 'Studio Tradizionale' : language === 'en' ? 'Studio Photoshoot' : 'Съемка в студии'}
                  </th>
                  <th className="py-3.5 px-4 text-xs font-bold uppercase tracking-wider text-[#0171fe] bg-blue-50/70 rounded-t-xl">
                    Aiutante AI
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
                <tr>
                  <td className="py-4 px-4 font-bold text-[#03103b]">
                    {language === 'it' ? 'Costo per collezione (30 capi)' : language === 'en' ? 'Catalog cost (30 items)' : 'Стоимость каталога (30 артикулов)'}
                  </td>
                  <td className="py-4 px-4 text-slate-500">
                    1 800 – 3 500 € / 150 000+ ₽
                  </td>
                  <td className="py-4 px-4 font-bold text-[#3bd52b] bg-blue-50/40">
                    {language === 'it' ? 'Senza affitto dello studio e troupe' : language === 'en' ? 'No studio rental or crew' : 'Без аренды студии и съемочной группы'}
                  </td>
                </tr>
                <tr>
                  <td className="py-4 px-4 font-bold text-[#03103b]">
                    {language === 'it' ? 'Tempi di consegna' : language === 'en' ? 'Turnaround time' : 'Сроки готовности лукбука'}
                  </td>
                  <td className="py-4 px-4 text-slate-500">
                    7 – 14 дней
                  </td>
                  <td className="py-4 px-4 font-bold text-[#0171fe] bg-blue-50/40">
                    от 24 до 48 часов
                  </td>
                </tr>
                <tr>
                  <td className="py-4 px-4 font-bold text-[#03103b]">
                    {language === 'it' ? 'Logistica e sicurezza dei capi' : language === 'en' ? 'Garment logistics & risk' : 'Доставка и сохранность вещей'}
                  </td>
                  <td className="py-4 px-4 text-slate-500">
                    Доставка в студию, риск испачкать вещь
                  </td>
                  <td className="py-4 px-4 font-bold text-[#03103b] bg-blue-50/40">
                    Вещи не покидают магазин
                  </td>
                </tr>
                <tr>
                  <td className="py-4 px-4 font-bold text-[#03103b]">
                    {language === 'it' ? 'Scelta di modelle e taglie' : language === 'en' ? 'Models & sizing versatility' : 'Типажи моделей и размеры'}
                  </td>
                  <td className="py-4 px-4 text-slate-500">
                    1 модель на весь съемочный день
                  </td>
                  <td className="py-4 px-4 font-bold text-[#03103b] bg-blue-50/40">
                    Любые типажи (XS, M, Plus-size) под ЦА
                  </td>
                </tr>
                <tr>
                  <td className="py-4 px-4 font-bold text-[#03103b]">
                    {language === 'it' ? 'Formato multimediale' : language === 'en' ? 'Media formats' : 'Формат материалов'}
                  </td>
                  <td className="py-4 px-4 text-slate-500">
                    Только статичные фото (видео — доплата)
                  </td>
                  <td className="py-4 px-4 font-bold text-[#0171fe] bg-blue-50/40">
                    Журнальные фото + видео модели в движении
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 4.2. ПЛАТФОРМЫ И СОВМЕСТИМОСТЬ (LSI KEYWORDS & CHANNELS) */}
      <section className="w-full bg-white rounded-3xl border border-slate-200 p-6 sm:p-10 md:p-12 shadow-xl">
        <div className="max-w-4xl mx-auto space-y-6">
          <div className="text-center space-y-2">
            <span className="text-xs font-bold uppercase tracking-wider text-[#0171fe] bg-blue-50 px-3 py-1 rounded-full border border-blue-200">
              {language === 'it' ? 'Canali di Vendita' : language === 'en' ? 'Sales Channels' : 'Каналы продаж'}
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-[#03103b]">
              {language === 'it'
                ? 'Compatibile con tutti i tuoi canali di vendita online'
                : language === 'en'
                ? 'Ready for all your e-commerce platforms and marketplaces'
                : 'Готовые фото и видео для любых площадок и интернет-магазинов'}
            </h2>
            <p className="text-sm sm:text-base text-slate-600 max-w-2xl mx-auto">
              {language === 'it'
                ? 'Generiamo formati nativi conformi agli standard di risoluzione e proporzioni dei marketplace e social media.'
                : language === 'en'
                ? 'We export ready-to-publish assets tailored to the exact aspect ratio and guidelines of marketplaces and social apps.'
                : 'Выдаем готовые материалы с точным соблюдением требований к разрешению, фону и пропорциям для мгновенной загрузки.'}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
            <div className="p-5 rounded-2xl border border-slate-200 bg-white space-y-2">
              <div className="text-xs font-bold uppercase tracking-wider text-[#0171fe]">{language === 'it' ? 'Marketplace' : language === 'en' ? 'Marketplaces' : 'Маркетплейсы'}</div>
              <div className="text-base font-bold text-[#03103b]">Wildberries, Ozon, Lamoda, Amazon</div>
              <p className="text-xs text-slate-600 leading-relaxed">
                {language === 'it' ? 'Sfondo neutro da studio, cuciture nitide e formato 3:4 secondo le regole dei marketplace.' : language === 'en' ? 'Neutral studio background, clear seams and 3:4 format to match marketplace rules.' : 'Соответствие строгим правилам маркетплейсов: нейтральный студийный или премиальный фон, четкие швы, правильное соотношение 3:4.'}
              </p>
            </div>

            <div className="p-5 rounded-2xl border border-slate-200 bg-white space-y-2">
              <div className="text-xs font-bold uppercase tracking-wider text-[#0171fe]">{language === 'it' ? 'Negozi online' : language === 'en' ? 'Online stores' : 'Интернет-магазины'}</div>
              <div className="text-base font-bold text-[#03103b]">Tilda, Shopify, InSales, WooCommerce</div>
              <p className="text-xs text-slate-600 leading-relaxed">
                {language === 'it' ? 'Foto pronte per cataloghi e schede prodotto: le clienti vedono come veste il capo.' : language === 'en' ? 'Photos ready for catalogs and product pages: customers see how the item fits.' : 'Готовые фото для каталогов и карточек товаров. Покупательницы видят реальную посадку одежды на фигуре.'}
              </p>
            </div>

            <div className="p-5 rounded-2xl border border-slate-200 bg-white space-y-2">
              <div className="text-xs font-bold uppercase tracking-wider text-[#0171fe]">{language === 'it' ? 'Social e messenger' : language === 'en' ? 'Social and messengers' : 'Соцсети и мессенджеры'}</div>
              <div className="text-base font-bold text-[#03103b]">WhatsApp, Telegram, VK, Instagram</div>
              <p className="text-xs text-slate-600 leading-relaxed">
                {language === 'it' ? 'Formati 9:16 e 4:5 per post e storie, più video brevi per Reels e Shorts.' : language === 'en' ? '9:16 and 4:5 formats for posts and stories, plus short videos for Reels and Shorts.' : 'Форматы 9:16 и 4:5 для постов и историй. Готовые динамичные видео проходки модели для Reels и Shorts.'}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. FAQ */}
      <section className="w-full bg-white rounded-3xl border border-slate-200 p-4 sm:p-10 md:p-12 shadow-sm">
        <div className="text-center mb-8 sm:mb-10 space-y-2">
          <div className="inline-flex items-center gap-2 rounded-full border border-border bg-muted/50 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-accent-blue">
            <HelpCircle className="h-3.5 w-3.5" />
            <span>{loc.faq.badge}</span>
          </div>
          <h3 className="text-2xl sm:text-3xl font-black text-foreground">
            {loc.faq.title}
          </h3>
        </div>

        <Accordion type="single" collapsible className="w-full space-y-3">
          {loc.faq.items.map((item, idx) => (
            <AccordionItem key={idx} value={`item-${idx}`} className="glass-card px-4 sm:px-5 border border-border">
              <AccordionTrigger className="text-sm sm:text-base font-bold text-foreground text-left py-4">
                {item.q}
              </AccordionTrigger>
              <AccordionContent className="text-sm sm:text-sm text-muted-foreground leading-relaxed pt-1 pb-4">
                {item.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </section>

      {/* 6. ФИНАЛЬНЫЙ CTA */}
      <section className="w-full bg-white rounded-3xl border border-slate-200 p-4 sm:p-10 md:p-12 shadow-sm text-center">
        <div className="max-w-4xl mx-auto rounded-3xl bg-white border border-slate-200 text-[#03103b] p-6 sm:p-8 md:p-14 space-y-6 shadow-xl relative overflow-hidden">
          <div className="relative z-10 max-w-2xl mx-auto">
            <h2 className="text-2xl sm:text-4xl font-black leading-tight text-[#03103b]">
              {loc.cta.title}
            </h2>
            <p className="mt-3 text-base sm:text-lg text-slate-700 leading-relaxed font-medium">
              {loc.cta.subtitle}
            </p>
            <div className="pt-4 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 sm:gap-4">
              <button
                onClick={() => openOrderModal(loc.cta.btn)}
                className="shimmer-btn px-8 py-4 rounded-xl text-white font-black text-sm uppercase tracking-wider cursor-pointer shadow-lg w-full sm:w-auto"
              >
                {loc.cta.btn}
              </button>
              <Link href="/seller" className="w-full sm:w-auto">
                <button className="w-full sm:w-auto bg-slate-100 hover:bg-slate-200 text-[#03103b] font-black px-6 sm:px-8 py-4 rounded-xl text-sm uppercase tracking-wider border border-slate-300 transition-all cursor-pointer">
                  {language === 'it' ? 'VENDITORE AI 24/7' : language === 'en' ? 'SMART 24/7 SELLER' : 'УМНЫЙ ПРОДАВЕЦ 24/7'}
                </button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      </div>

      {/* МОДАЛЬНЫЙ ДИАЛОГ */}
      <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
        <DialogContent className="sm:max-w-md bg-white border border-border text-foreground shadow-2xl">
          <DialogHeader>
            <DialogTitle className="text-lg font-bold text-foreground">
              {modalTitle}
            </DialogTitle>
          </DialogHeader>
          <div className="mt-2 text-sm text-muted-foreground mb-4">
            {loc.modal.subtitle}
          </div>
          <ContactForm onSuccess={() => setIsModalOpen(false)} />
        </DialogContent>
      </Dialog>
    </div>
  );
}
