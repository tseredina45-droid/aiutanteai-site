'use client';

import * as React from 'react';
import Link from 'next/link';
import { 
  Bot, 
  MessageSquare, 
  Clock, 
  TrendingUp, 
  ShieldCheck, 
  Zap, 
  Globe, 
  DollarSign, 
  CheckCircle2, 
  XCircle, 
  ArrowRight, 
  Smartphone, 
  Sparkles, 
  Store, 
  Compass, 
  Stethoscope, 
  Car, 
  UtensilsCrossed, 
  Briefcase,
  PhoneCall,
  Sliders,
  Check,
  Send,
  Lock,
  Headphones,
  Calendar,
  AlertTriangle,
  UserX,
  CreditCard,
  MessageCircle,
  Shield,
  HelpCircle,
  X,
  Target,
  Megaphone,
  LayoutGrid,
  Inbox,
  ArrowUpRight,
  Filter,
  Settings,
  BellOff,
  Eye,
  TrendingDown
} from 'lucide-react';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { ContactForm } from '@/components/forms/contact-form';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { useI18n } from '@/i18n';
import { sellerTranslations } from '@/i18n/locales/pages/seller';

export default function SmartSellerLandingPage() {
  const { language, t } = useI18n();
  const loc = sellerTranslations[language] || sellerTranslations.ru;
  const [isModalOpen, setIsModalOpen] = React.useState(false);

  // Калькулятор потерь
  const [inquiriesPerDay, setInquiriesPerDay] = React.useState(25);
  const [avgCheck, setAvgCheck] = React.useState(150);
  const [lostPercent, setLostPercent] = React.useState(35);

  // Активная секция в табах
  const [activeTab, setActiveTab] = React.useState('agents');

  // Ниши для демо-чата
  const [activeNicheId, setActiveNicheId] = React.useState('retail');

  // Расчеты
  const monthlyInquiries = inquiriesPerDay * 30;
  const lostInquiries = Math.round(monthlyInquiries * (lostPercent / 100));
  const lostRevenue = Math.round(lostInquiries * (avgCheck * 0.22));
  const savedHours = Math.round(inquiriesPerDay * 0.15 * 30);

  const nicheIcons: Record<string, React.ComponentType<{ className?: string }>> = {
    retail: Store,
    tourism: Compass,
    clinic: Stethoscope,
    rental: Car,
    restaurant: UtensilsCrossed,
    b2b: Briefcase,
  };

  const currentNiche = loc.simulator.niches.find((n) => n.id === activeNicheId) || loc.simulator.niches[0];

  return (
    <div className="denim-canvas min-h-screen py-6 sm:py-12 md:py-16 px-3 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto flex flex-col gap-6 sm:gap-12 md:gap-14 text-[#03103b]">
      
      {/* 1. HERO СЕКЦИЯ */}
      <section className="w-full bg-white rounded-2xl sm:rounded-3xl border border-slate-200 p-4 sm:p-8 md:p-12 shadow-sm scroll-mt-24">
        <div className="relative z-10 flex flex-col items-center justify-center">
          
          <div className="max-w-6xl text-center">
            {/* Верхний бейдж */}
            <div className="flex items-center justify-center gap-2 sm:gap-3 mb-4 sm:mb-6">
              <div className="w-2.5 h-2.5 rounded-full animate-pulse shrink-0" style={{ background: '#0171fe' }} />
              <span className="text-xs sm:text-xs uppercase tracking-[0.2em] sm:tracking-[0.3em] text-[#64748b] font-bold">
                {loc.badge}
              </span>
            </div>

            {/* Главный заголовок H1 */}
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-black leading-snug sm:leading-snug md:leading-tight text-[#03103b] mb-3 sm:mb-4 max-w-4xl mx-auto tracking-tight break-words">
              {loc.title}
              <span className="text-[#0171fe]">
                {' '}{loc.titleAccent}{' '}
              </span>
              {language === 'ru' ? '— прием заявок и продажи без менеджеров' : language === 'it' ? 'senza chiedere stipendio' : 'with zero payroll overhead'}
            </h1>

            {/* Подзаголовок */}
            <p className="text-base sm:text-base text-[#64748b] leading-relaxed max-w-2xl mx-auto mb-6 sm:mb-8 font-medium">
              {loc.subtitle}
            </p>
          </div>

          {/* 4 буллета карточки */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 max-w-5xl w-full mb-8 sm:mb-10">
            <div className="glass-card rounded-2xl p-4 sm:p-4 flex items-center gap-3.5 hover:scale-[1.02] gentle-animation bg-white/80 border border-slate-200/80 shadow-sm">
              <div className="w-10 h-10 sm:w-10 sm:h-10 rounded-xl flex items-center justify-center flex-shrink-0 bg-blue-50 text-[#0171fe]">
                <Zap className="w-5 h-5" />
              </div>
              <span className="text-sm sm:text-sm text-[#03103b] font-bold text-left">{loc.bullets.zap}</span>
            </div>

            <div className="glass-card rounded-2xl p-4 sm:p-4 flex items-center gap-3.5 hover:scale-[1.02] gentle-animation bg-white/80 border border-slate-200/80 shadow-sm">
              <div className="w-10 h-10 sm:w-10 sm:h-10 rounded-xl flex items-center justify-center flex-shrink-0 bg-sky-50 text-[#019ffe]">
                <Filter className="w-5 h-5" />
              </div>
              <span className="text-sm sm:text-sm text-[#03103b] font-bold text-left">{loc.bullets.filter}</span>
            </div>

            <div className="glass-card rounded-2xl p-4 sm:p-4 flex items-center gap-3.5 hover:scale-[1.02] gentle-animation bg-white/80 border border-slate-200/80 shadow-sm">
              <div className="w-10 h-10 sm:w-10 sm:h-10 rounded-xl flex items-center justify-center flex-shrink-0 bg-emerald-50 text-[#22c55e]">
                <Globe className="w-5 h-5" />
              </div>
              <span className="text-sm sm:text-sm text-[#03103b] font-bold text-left">{loc.bullets.globe}</span>
            </div>

            <div className="glass-card rounded-2xl p-4 sm:p-4 flex items-center gap-3.5 hover:scale-[1.02] gentle-animation bg-white/80 border border-slate-200/80 shadow-sm">
              <div className="w-10 h-10 sm:w-10 sm:h-10 rounded-xl flex items-center justify-center flex-shrink-0 bg-teal-50 text-[#059669]">
                <Settings className="w-5 h-5" />
              </div>
              <span className="text-sm sm:text-sm text-[#03103b] font-bold text-left">{loc.bullets.settings}</span>
            </div>
          </div>

          {/* Главная кнопка CTA */}
          <div className="mb-8 sm:mb-12 w-full sm:w-auto">
            <button
              onClick={() => setIsModalOpen(true)}
              className="shimmer-btn w-full sm:w-auto text-white font-black text-sm sm:text-base px-8 sm:px-10 py-4 rounded-xl gentle-animation cursor-pointer shadow-xl uppercase tracking-wider hover:scale-105 transition"
            >
              {loc.btnTryDemo}
            </button>
          </div>

          {/* Нижняя навигационная панель табов */}
          <div className="flex items-center gap-1 sm:gap-2 p-1.5 rounded-full glass-card bg-white/90 backdrop-blur-xl border border-slate-200/90 shadow-lg max-w-full overflow-x-auto">
            <a
              href="#agents"
              onClick={() => setActiveTab('agents')}
              className={
                activeTab === 'agents'
                  ? 'flex items-center gap-2 px-3.5 sm:px-4 py-2 rounded-full text-xs sm:text-sm font-semibold text-white shadow-md transition-all whitespace-nowrap'
                  : 'flex items-center gap-2 px-3.5 sm:px-4 py-2 rounded-full text-xs sm:text-sm font-semibold text-[#64748b] hover:text-[#0171fe] hover:bg-slate-100/60 transition-all whitespace-nowrap'
              }
              style={activeTab === 'agents' ? { background: 'linear-gradient(135deg, #019ffe 0%, #0171fe 60%, #3bd52b 100%)', boxShadow: '0 0 15px rgba(1, 113, 254, 0.35)' } : undefined}
            >
              <Bot className="w-3.5 h-3.5 sm:w-4 sm:h-4 flex-shrink-0" />
              <span>{loc.tabs.pains}</span>
            </a>

            <a
              href="#comparison"
              onClick={() => setActiveTab('comparison')}
              className={
                activeTab === 'comparison'
                  ? 'flex items-center gap-2 px-3.5 sm:px-4 py-2 rounded-full text-xs sm:text-sm font-semibold text-white shadow-md transition-all whitespace-nowrap'
                  : 'flex items-center gap-2 px-3.5 sm:px-4 py-2 rounded-full text-xs sm:text-sm font-semibold text-[#64748b] hover:text-[#0171fe] hover:bg-slate-100/60 transition-all whitespace-nowrap'
              }
              style={activeTab === 'comparison' ? { background: 'linear-gradient(135deg, #019ffe 0%, #0171fe 60%, #3bd52b 100%)', boxShadow: '0 0 15px rgba(1, 113, 254, 0.35)' } : undefined}
            >
              <CheckCircle2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 flex-shrink-0" />
              <span>{loc.tabs.comparison}</span>
            </a>

            <a
              href="#niches-demo"
              onClick={() => setActiveTab('niches')}
              className={
                activeTab === 'niches'
                  ? 'flex items-center gap-2 px-3.5 sm:px-4 py-2 rounded-full text-xs sm:text-sm font-semibold text-white shadow-md transition-all whitespace-nowrap'
                  : 'flex items-center gap-2 px-3.5 sm:px-4 py-2 rounded-full text-xs sm:text-sm font-semibold text-[#64748b] hover:text-[#0171fe] hover:bg-slate-100/60 transition-all whitespace-nowrap'
              }
              style={activeTab === 'niches' ? { background: 'linear-gradient(135deg, #019ffe 0%, #0171fe 60%, #3bd52b 100%)', boxShadow: '0 0 15px rgba(1, 113, 254, 0.35)' } : undefined}
            >
              <LayoutGrid className="w-3.5 h-3.5 sm:w-4 sm:h-4 flex-shrink-0" />
              <span>{loc.tabs.niches}</span>
            </a>

            <a
              href="#channels"
              onClick={() => setActiveTab('channels')}
              className={
                activeTab === 'channels'
                  ? 'flex items-center gap-2 px-3.5 sm:px-4 py-2 rounded-full text-xs sm:text-sm font-semibold text-white shadow-md transition-all whitespace-nowrap'
                  : 'flex items-center gap-2 px-3.5 sm:px-4 py-2 rounded-full text-xs sm:text-sm font-semibold text-[#64748b] hover:text-[#0171fe] hover:bg-slate-100/60 transition-all whitespace-nowrap'
              }
              style={activeTab === 'channels' ? { background: 'linear-gradient(135deg, #019ffe 0%, #0171fe 60%, #3bd52b 100%)', boxShadow: '0 0 15px rgba(1, 113, 254, 0.35)' } : undefined}
            >
              <MessageSquare className="w-3.5 h-3.5 sm:w-4 sm:h-4 flex-shrink-0" />
              <span>{loc.tabs.channels}</span>
            </a>

            <a
              href="#calculator"
              onClick={() => setActiveTab('calculator')}
              className={
                activeTab === 'calculator'
                  ? 'flex items-center gap-2 px-3.5 sm:px-4 py-2 rounded-full text-xs sm:text-sm font-semibold text-white shadow-md transition-all whitespace-nowrap'
                  : 'flex items-center gap-2 px-3.5 sm:px-4 py-2 rounded-full text-xs sm:text-sm font-semibold text-[#64748b] hover:text-[#0171fe] hover:bg-slate-100/60 transition-all whitespace-nowrap'
              }
              style={activeTab === 'calculator' ? { background: 'linear-gradient(135deg, #019ffe 0%, #0171fe 60%, #3bd52b 100%)', boxShadow: '0 0 15px rgba(1, 113, 254, 0.35)' } : undefined}
            >
              <Sliders className="w-3.5 h-3.5 sm:w-4 sm:h-4 flex-shrink-0" />
              <span>{loc.tabs.calculator}</span>
            </a>
          </div>

        </div>
      </section>

      {/* 2. СЕКЦИЯ ВОЗМОЖНОСТЕЙ И БОЛЕЙ */}
      <section id="agents" className="w-full bg-white rounded-3xl border border-slate-200 p-6 sm:p-10 md:p-12 shadow-sm scroll-mt-24">
        <div className="container mx-auto px-6 sm:px-8 lg:px-12 relative z-10">
          <div className="text-center mb-16">
            <div className="flex items-center justify-center gap-3 mb-6">
              <div className="w-2.5 h-2.5 rounded-full animate-pulse" style={{ background: '#0171fe' }} />
              <span className="text-xs uppercase tracking-[0.3em] text-[#64748b] font-bold">
                {loc.pains.badge}
              </span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#03103b] text-shadow-medium mb-4">
              {loc.pains.title}
            </h2>

            <p className="text-base sm:text-lg text-[#64748b] max-w-2xl mx-auto font-normal">
              {loc.pains.subtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {loc.pains.items.map((item, i) => {
              const icons = [Clock, UserX, BellOff, DollarSign, Globe, TrendingDown];
              const colors = ['#0171fe', '#019ffe', '#0284c7', '#10b981', '#3bd52b', '#ef4444'];
              const Icon = icons[i % icons.length];
              const accentColor = colors[i % colors.length];

              return (
                <div
                  key={i}
                  className="glass-card p-6 sm:p-7 flex flex-col justify-between group hover:scale-[1.02] gentle-animation relative overflow-hidden bg-white/80 border border-slate-200/80 shadow-sm"
                >
                  <div
                    className="absolute top-0 right-0 w-32 h-32 rounded-full blur-3xl -mr-10 -mt-10 pointer-events-none opacity-20 transition-opacity group-hover:opacity-40"
                    style={{ background: accentColor }}
                  />

                  <div>
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <div
                        className="w-12 h-12 rounded-xl flex items-center justify-center transition-transform group-hover:scale-110 gentle-animation"
                        style={{ background: `linear-gradient(135deg, ${accentColor}20, ${accentColor}10)` }}
                      >
                        <Icon className="w-6 h-6" style={{ color: accentColor }} />
                      </div>
                      <span
                        className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full border border-slate-200 glass-card"
                        style={{ color: accentColor }}
                      >
                        {item.badge}
                      </span>
                    </div>

                    <h3 className="text-lg sm:text-xl font-bold text-[#03103b] mb-3 leading-snug">
                      {item.title}
                    </h3>

                    <p className="text-sm text-[#64748b] leading-relaxed">
                      {item.desc}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-slate-200 flex items-center justify-between text-xs text-[#64748b]">
                    <span className="flex items-center gap-1.5 font-medium">
                      <span className="w-1.5 h-1.5 rounded-full" style={{ background: accentColor }} />
                      {item.tag}
                    </span>
                    <button
                      onClick={() => setIsModalOpen(true)}
                      className="hover:underline font-bold gentle-animation cursor-pointer"
                      style={{ color: accentColor }}
                    >
                      {language === 'it' ? 'Test →' : language === 'en' ? 'Test →' : 'Тест →'}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Плашка-вывод */}
          <div className="mt-8 max-w-4xl mx-auto p-6 sm:p-7 rounded-2xl bg-blue-50/70 border border-blue-200 text-center shadow-sm">
            <p className="text-base sm:text-lg font-bold text-[#03103b] leading-relaxed">
              {loc.pains.conclusion}{' '}
              <span className="text-[#0171fe]">{loc.pains.conclusionAccent}</span>
            </p>
          </div>
        </div>
      </section>

      {/* 3. ТАБЛИЦА СРАВНЕНИЯ: Человек vs Умный продавец 24/7 */}
      <section id="comparison" className="w-full bg-white rounded-3xl border border-slate-200 p-6 sm:p-10 md:p-12 shadow-sm scroll-mt-24">
        <div className="container px-6 sm:px-8 max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-[#03103b] mb-4">
              {loc.comparison.title}
            </h2>
            <p className="text-[#64748b] text-base sm:text-lg">
              {loc.comparison.subtitle}
            </p>
          </div>

          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-3 sm:gap-6">
              <div className="p-4 rounded-xl text-center font-bold text-sm sm:text-base bg-red-50 border border-red-200 text-red-700">
                {loc.comparison.humanCol}
              </div>
              <div className="p-4 rounded-xl text-center font-bold text-sm sm:text-base bg-blue-50 border border-blue-200 text-[#0171fe]">
                {loc.comparison.aiCol}
              </div>
            </div>

            {loc.comparison.rows.map((row, idx) => (
              <div key={idx} className="grid grid-cols-2 gap-3 sm:gap-6">
                <div className="glass-card rounded-xl p-4 flex items-start gap-3 text-xs sm:text-sm text-[#03103b]/80 bg-white/70 border border-slate-200/70">
                  <XCircle className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
                  <span>{row.human}</span>
                </div>
                <div className="glass-card rounded-xl p-4 flex items-start gap-3 text-xs sm:text-sm text-[#03103b] font-medium border-blue-200 bg-blue-50/50">
                  <CheckCircle2 className="w-4 h-4 text-[#0171fe] shrink-0 mt-0.5" />
                  <span>{row.ai}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. 8 ВОЗМОЖНОСТЕЙ СИСТЕМЫ */}
      <section id="features" className="w-full bg-white rounded-3xl border border-slate-200 p-6 sm:p-10 md:p-12 shadow-sm scroll-mt-24">
        <div className="container px-6 sm:px-8 max-w-5xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="text-xs uppercase tracking-[0.3em] text-[#0171fe] font-bold">{loc.features.badge}</span>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-[#03103b] mt-3 mb-4">
              {loc.features.title}
            </h2>
            <p className="text-[#64748b] text-base">
              {loc.features.subtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {loc.features.items.map((f, i) => (
              <div key={i} className="glass-card rounded-2xl p-5 bg-white border border-slate-200/80 shadow-sm flex flex-col justify-between hover:scale-[1.02] transition-all">
                <div>
                  <div className="w-8 h-8 rounded-xl bg-blue-50 text-[#0171fe] font-black text-sm flex items-center justify-center mb-3">
                    0{i + 1}
                  </div>
                  <h3 className="text-base font-bold text-[#03103b] mb-2">{f.title}</h3>
                  <p className="text-xs text-[#64748b] leading-relaxed">{f.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. ИНТЕРАКТИВНЫЙ СИМУЛЯТОР ДИАЛОГОВ ПО НИШАМ */}
      <section id="niches-demo" className="w-full bg-white rounded-3xl border border-slate-200 p-6 sm:p-10 md:p-12 shadow-sm scroll-mt-24">
        <div className="container px-6 sm:px-8 max-w-5xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-[#0171fe] text-xs font-bold uppercase tracking-wider mb-4">
              <Sparkles className="w-3.5 h-3.5 text-[#0171fe]" />
              {loc.simulator.badge}
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-[#03103b] mb-4">
              {loc.simulator.title}
            </h2>
            <p className="text-[#64748b] text-base sm:text-lg">
              {loc.simulator.subtitle}
            </p>
          </div>

          {/* Переключатель ниш */}
          <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-8">
            {loc.simulator.niches.map((niche) => {
              const Icon = nicheIcons[niche.id] || Store;
              const isActive = activeNicheId === niche.id;
              return (
                <button
                  key={niche.id}
                  onClick={() => setActiveNicheId(niche.id)}
                  className={
                    isActive
                      ? 'flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer bg-[#0171fe] text-white shadow-lg shadow-blue-500/25 scale-105'
                      : 'flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer glass-card text-[#64748b] hover:text-[#0171fe] hover:bg-white bg-white/70 border border-slate-200'
                  }
                >
                  <Icon className="w-4 h-4" />
                  <span>{niche.badge}</span>
                </button>
              );
            })}
          </div>

          {/* Контейнер симулятора чата */}
          <div className="glass-card rounded-3xl border border-slate-200/90 overflow-hidden shadow-xl max-w-3xl mx-auto bg-white">
            {/* Шапка чата */}
            <div className="p-4 sm:p-5 bg-slate-50/90 border-b border-slate-200/80 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <div className="w-11 h-11 rounded-2xl bg-[#0171fe] flex items-center justify-center text-white shadow-md">
                    <Bot className="w-6 h-6" />
                  </div>
                  <span className="absolute bottom-0 right-0 w-3 h-3 rounded-full bg-[#3bd52b] ring-2 ring-white" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <p className="text-sm sm:text-base font-bold text-[#03103b]">Aiutante Seller Pro</p>
                    <span className="text-[10px] px-2 py-0.5 rounded-full bg-blue-100 text-[#0171fe] font-bold">
                      AI 24/7
                    </span>
                  </div>
                  <p className="text-xs text-emerald-600 font-medium flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#3bd52b] animate-ping" />
                    {loc.simulator.statusOnline}
                  </p>
                </div>
              </div>
              <div className="text-right hidden sm:block">
                <span className="text-xs font-semibold text-[#64748b]">{currentNiche.title}</span>
              </div>
            </div>

            {/* Описание сценария */}
            <div className="px-5 py-3 bg-blue-50/70 border-b border-blue-100 text-xs text-[#0171fe]">
              ⚡ <strong>{language === 'it' ? 'Scenario:' : language === 'en' ? 'Scenario:' : 'Сценарий:'}</strong> {currentNiche.description}
            </div>

            {/* Тело диалога */}
            <div className="p-5 sm:p-6 space-y-4 min-h-[320px] bg-slate-50/50">
              {currentNiche.chat.map((msg, i) => {
                const isClient = msg.sender === 'client';
                return (
                  <div
                    key={i}
                    className={isClient ? 'flex justify-end' : 'flex justify-start'}
                  >
                    <div
                      className={
                        isClient
                          ? 'max-w-[85%] sm:max-w-[75%] rounded-2xl px-4 py-3 text-xs sm:text-sm leading-relaxed shadow-sm bg-slate-200/90 text-[#03103b]'
                          : 'max-w-[85%] sm:max-w-[75%] rounded-2xl px-4 py-3 text-xs sm:text-sm leading-relaxed shadow-sm bg-gradient-to-br from-[#0171fe] to-[#015dd5] text-white'
                      }
                    >
                      <p className="font-semibold text-[10px] mb-1 opacity-80">
                        {isClient
                          ? (language === 'it' ? 'Cliente' : language === 'en' ? 'Customer' : 'Клиент')
                          : (language === 'it' ? 'Venditore AI 24/7' : language === 'en' ? 'Smart 24/7 Seller' : 'Умный продавец 24/7')}
                      </p>
                      <p>{msg.text}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Инпут симулятора */}
            <div className="p-3.5 sm:p-4 bg-white border-t border-slate-200/80 flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 sm:gap-3">
              <input
                type="text"
                disabled
                placeholder={language === 'it' ? 'Simulatore attivo. Seleziona una categoria o richiedi la demo...' : language === 'en' ? 'Simulator active. Choose industry above or request demo...' : 'Симулятор активен. Выберите нишу выше или оставьте заявку...'}
                className="flex-1 bg-slate-50 border border-slate-200 rounded-xl px-3.5 sm:px-4 py-2.5 text-xs text-[#64748b] focus:outline-none w-full"
              />
              <button
                onClick={() => setIsModalOpen(true)}
                className="shimmer-btn px-6 py-2.5 rounded-xl text-white text-xs font-black uppercase tracking-wider flex items-center justify-center cursor-pointer shadow-sm w-full sm:w-auto shrink-0"
              >
                <span>{language === 'it' ? 'ATTIVA' : language === 'en' ? 'DEPLOY' : 'ВНЕДРИТЬ'}</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 8. КАНАЛЫ ПОДКЛЮЧЕНИЯ */}
      <section id="channels" className="w-full bg-white rounded-3xl border border-slate-200 p-6 sm:p-10 md:p-12 shadow-sm scroll-mt-24">
        <div className="container px-6 sm:px-8 max-w-5xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-[#03103b] mb-4">
              {loc.channels.title}
            </h2>
            <p className="text-[#64748b] text-base sm:text-lg">
              {loc.channels.subtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">
            {loc.channels.items.map((ch, idx) => (
              <div key={idx} className="glass-card rounded-2xl p-6 border border-slate-200/80 hover:border-blue-500/50 transition-all flex flex-col justify-between shadow-sm bg-white">
                <div>
                  <div className="w-11 h-11 rounded-xl bg-blue-50 flex items-center justify-center text-[#0171fe] mb-4">
                    <MessageSquare className="w-6 h-6" />
                  </div>
                  <h3 className="text-base font-bold text-[#03103b] mb-1">{ch.name}</h3>
                  <p className="text-xs text-[#64748b] leading-relaxed">
                    {ch.desc}
                  </p>
                </div>
                <span className="mt-4 inline-block text-[11px] font-bold text-[#0171fe]">● {ch.tag}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. КАЛЬКУЛЯТОР УПУЩЕННОЙ ПРИБЫЛИ */}
      <section id="calculator" className="w-full bg-white rounded-3xl border border-slate-200 p-6 sm:p-10 md:p-12 shadow-sm scroll-mt-24">
        <div className="container px-6 sm:px-8 max-w-4xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-[#0171fe] text-xs font-bold uppercase tracking-wider mb-4">
              <Sliders className="w-3.5 h-3.5 text-[#0171fe]" />
              <span>{loc.calculator.badge}</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-[#03103b] mb-3">
              {loc.calculator.title}
            </h2>
            <p className="text-[#64748b] text-base">
              {loc.calculator.subtitle}
            </p>
          </div>

          <div className="glass-card rounded-3xl p-6 sm:p-10 border border-slate-200/90 shadow-xl space-y-8 bg-white">
            {/* Слайдер 1 */}
            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="text-sm sm:text-base font-semibold text-[#03103b]">
                  {loc.calculator.inquiriesLabel}:
                </label>
                <span className="text-xl sm:text-2xl font-black text-[#0171fe]">
                  {inquiriesPerDay}
                </span>
              </div>
              <input
                type="range"
                min="5"
                max="200"
                step="5"
                value={inquiriesPerDay}
                onChange={(e) => setInquiriesPerDay(Number(e.target.value))}
                className="calculator-slider w-full"
              />
              <div className="flex justify-between text-xs text-[#64748b] mt-1 font-medium">
                <span>5 / {language === 'ru' ? 'день' : language === 'it' ? 'giorno' : 'day'}</span>
                <span>200 / {language === 'ru' ? 'день' : language === 'it' ? 'giorno' : 'day'}</span>
              </div>
            </div>

            {/* Слайдер 2 */}
            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="text-sm sm:text-base font-semibold text-[#03103b]">
                  {loc.calculator.avgCheckLabel} ({loc.calculator.currency}):
                </label>
                <span className="text-xl sm:text-2xl font-black text-[#3bd52b]">
                  {loc.calculator.currency} {avgCheck.toLocaleString('ru-RU')}
                </span>
              </div>
              <input
                type="range"
                min="20"
                max="1000"
                step="10"
                value={avgCheck}
                onChange={(e) => setAvgCheck(Number(e.target.value))}
                className="calculator-slider w-full"
              />
              <div className="flex justify-between text-xs text-[#64748b] mt-1 font-medium">
                <span>{loc.calculator.currency} 20</span>
                <span>{loc.calculator.currency} 1 000</span>
              </div>
            </div>

            {/* Слайдер 3 */}
            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="text-sm sm:text-base font-semibold text-[#03103b]">
                  {loc.calculator.lostPercentLabel}:
                </label>
                <span className="text-xl sm:text-2xl font-black text-[#019ffe]">
                  {lostPercent} %
                </span>
              </div>
              <input
                type="range"
                min="10"
                max="70"
                step="5"
                value={lostPercent}
                onChange={(e) => setLostPercent(Number(e.target.value))}
                className="calculator-slider w-full"
              />
              <div className="flex justify-between text-xs text-[#64748b] mt-1 font-medium">
                <span>10% (min)</span>
                <span>70% (night + weekend)</span>
              </div>
            </div>

            {/* Результаты расчета */}
            <div className="pt-6 border-t border-slate-200 grid grid-cols-1 sm:grid-cols-3 gap-4 text-center">
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200">
                <p className="text-xs text-[#64748b] mb-1 font-medium">{language === 'ru' ? 'Упущенных клиентов в месяц' : language === 'it' ? 'Lead persi al mese' : 'Lost leads per month'}</p>
                <p className="text-2xl sm:text-3xl font-black text-[#03103b]">{lostInquiries}</p>
              </div>
              <div className="p-4 rounded-2xl bg-blue-50 border border-blue-200">
                <p className="text-xs text-[#0171fe] mb-1 font-medium">{loc.calculator.savedHoursLabel}</p>
                <p className="text-2xl sm:text-3xl font-black text-[#0171fe]">{savedHours} {language === 'ru' ? 'часов' : language === 'it' ? 'ore' : 'hours'}</p>
              </div>
              <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200">
                <p className="text-xs text-emerald-700 mb-1 font-medium">{loc.calculator.lostRevenueLabel}</p>
                <p className="text-2xl sm:text-3xl font-black text-[#22c55e]">~{loc.calculator.currency} {lostRevenue.toLocaleString('ru-RU')}</p>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-blue-50/70 border border-blue-200 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="text-center sm:text-left">
                <p className="text-sm font-bold text-[#03103b]">
                  {language === 'it' ? 'L’assistente AI risponde anche quando il team non è disponibile' : language === 'en' ? 'The AI seller replies even when your team is unavailable' : 'Умный продавец отвечает, даже когда команда занята'}
                </p>
                <p className="text-xs text-[#64748b]">
                  {language === 'it' ? 'Basta recuperare 2–3 ordini notturni al mese per coprire completamente il costo.' : language === 'en' ? 'Recovering just 2–3 nighttime inquiries per month covers the complete system.' : 'Достаточно спасти всего 2–3 ночные заявки в месяц, чтобы полностью покрыть систему.'}
                </p>
              </div>
              <button
                onClick={() => setIsModalOpen(true)}
                className="shimmer-btn shrink-0 w-full sm:w-auto px-6 py-3 rounded-xl text-white text-xs font-black cursor-pointer uppercase tracking-wider shadow-md"
              >
                {loc.calculator.ctaBtn}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 11. ЧАСТЫЕ ВОПРОСЫ (FAQ) */}
      <section id="faq" className="w-full bg-white rounded-3xl border border-slate-200 p-6 sm:p-10 md:p-12 shadow-sm scroll-mt-24">
        <div className="container px-6 sm:px-8 max-w-3xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-[#03103b] mb-3">
              {loc.faq.title}
            </h2>
            <p className="text-[#64748b] text-base">
              {loc.faq.subtitle}
            </p>
          </div>

          <Accordion type="single" collapsible className="w-full space-y-3">
            {loc.faq.items.map((item, idx) => (
              <AccordionItem key={idx} value={`item-${idx}`} className="glass-card rounded-2xl border border-slate-200 px-5 py-1 bg-white shadow-sm">
                <AccordionTrigger className="text-left font-bold text-sm sm:text-base text-[#03103b] hover:no-underline">
                  {item.q}
                </AccordionTrigger>
                <AccordionContent className="text-xs sm:text-sm text-[#64748b] leading-relaxed pt-1">
                  {item.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* 11.2. СОВМЕСТИМОСТЬ С CRM И МЕССЕНДЖЕРАМИ (LSI INTEGRATIONS) */}
      <section className="w-full bg-white rounded-3xl border border-slate-200 p-6 sm:p-10 md:p-12 shadow-xl">
        <div className="max-w-4xl mx-auto space-y-6">
          <div className="text-center space-y-2">
            <span className="text-xs font-bold uppercase tracking-wider text-[#0171fe] bg-blue-50 px-3 py-1 rounded-full border border-blue-200">
              {language === 'it' ? 'Integrazioni' : language === 'en' ? 'Integrations' : 'Интеграции'}
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-[#03103b]">
              {language === 'it'
                ? 'Connessione istantanea con i tuoi canali di contatto e CRM'
                : language === 'en'
                ? 'Plug-and-play integrations with your messaging apps and CRM'
                : 'Готовые интеграции с вашими мессенджерами и CRM-системами'}
            </h2>
            <p className="text-sm sm:text-base text-slate-600 max-w-2xl mx-auto">
              {language === 'it'
                ? 'L’assistente si collega alla tua infrastruttura esistente in meno di 48 ore senza modificare il flusso di lavoro del team.'
                : language === 'en'
                ? 'The AI seller connects to your existing sales stack in 24–48 hours without disrupting ongoing operations.'
                : 'Подключаем ИИ-продавца к вашей текущей инфраструктуре за 24–48 часов без перестройки рабочих процессов команды.'}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
            <div className="p-5 rounded-2xl border border-slate-200 bg-white space-y-2">
              <div className="text-xs font-bold uppercase tracking-wider text-[#0171fe]">{language === 'it' ? 'Messenger' : language === 'en' ? 'Messengers' : 'Мессенджеры'}</div>
              <div className="text-base font-bold text-[#03103b]">WhatsApp Business API, Telegram, Viber, VK</div>
              <p className="text-xs text-slate-600 leading-relaxed">
                {language === 'it' ? 'Risposte nelle chat, con invio di foto, messaggi vocali e documenti.' : language === 'en' ? 'Replies in chats, with photos, voice messages and documents.' : 'Мгновенные ответы в личных и групповых чатах, поддержка отправки фото, голосовых сообщений и файлов счетов.'}
              </p>
            </div>

            <div className="p-5 rounded-2xl border border-slate-200 bg-white space-y-2">
              <div className="text-xs font-bold uppercase tracking-wider text-[#0171fe]">{language === 'it' ? 'CRM' : language === 'en' ? 'CRM' : 'CRM-системы'}</div>
              <div className="text-base font-bold text-[#03103b]">amoCRM, Bitrix24, YClients, RetailCRM</div>
              <p className="text-xs text-slate-600 leading-relaxed">
                {language === 'it' ? 'Nuovi contatti, dati della richiesta e testo della chat registrati automaticamente.' : language === 'en' ? 'New contacts, request details and chat transcripts recorded automatically.' : 'Автоматическое заведение контактов, заполнение полей квалификации, прикрепление транскрипта и смена статусов воронки.'}
              </p>
            </div>

            <div className="p-5 rounded-2xl border border-slate-200 bg-white space-y-2">
              <div className="text-xs font-bold uppercase tracking-wider text-[#0171fe]">{language === 'it' ? 'Siti e widget' : language === 'en' ? 'Websites and widgets' : 'Сайты и виджеты'}</div>
              <div className="text-base font-bold text-[#03103b]">Tilda, 1C-Битрикс, WordPress, Custom API</div>
              <p className="text-xs text-slate-600 leading-relaxed">
                {language === 'it' ? 'Chat sul sito che risponde ai visitatori e raccoglie i contatti.' : language === 'en' ? 'Website chat that answers visitors and collects contact details.' : 'Легкий скрипт онлайн-консультанта на сайт: всплывает в нужный момент, удерживает посетителей и забирает телефон.'}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 12. ФОРМА ЗАЯВКИ (CTA) */}
      <section id="contact-form" className="w-full bg-white rounded-3xl border border-slate-200 p-6 sm:p-10 md:p-12 shadow-sm scroll-mt-24">
        <div className="container px-6 sm:px-8 max-w-2xl mx-auto">
          <div className="glass-card rounded-3xl p-8 sm:p-12 border border-blue-200 shadow-2xl bg-white">
            <div className="text-center mb-8">
              <div className="inline-flex items-center px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-[#0171fe] text-xs font-bold uppercase tracking-wider mb-4">
                {loc.cta.badge}
              </div>
              <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-[#03103b] mb-3">
                {loc.cta.title}
              </h2>
              <p className="text-xs sm:text-sm text-slate-700 font-medium">
                {loc.cta.subtitle}
              </p>
            </div>

            <ContactForm />
          </div>
        </div>
      </section>

      </div>

      {/* Единая модалка по кнопкам */}
      <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
        <DialogContent className="sm:max-w-md bg-white border border-slate-200 text-[#03103b] shadow-2xl">
          <DialogHeader>
            <DialogTitle className="text-xl font-black text-[#03103b] uppercase tracking-wide">
              {loc.modal.title}
            </DialogTitle>
          </DialogHeader>
          <div className="pt-2">
            <ContactForm onSuccess={() => setIsModalOpen(false)} />
          </div>
        </DialogContent>
      </Dialog>

    </div>
  );
}
