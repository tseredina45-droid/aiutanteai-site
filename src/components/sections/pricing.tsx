import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Check, Sparkles, Zap, Shield, Crown, ArrowRight } from 'lucide-react';

const tiers = [
  {
    name: 'Старт',
    subtitle: 'Быстрый запуск автоматизации',
    badge: 'Для малого бизнеса',
    price: '€ 490',
    period: '/ внедрение',
    monthly: '+ от € 90/мес поддержка',
    features: [
      'Умный продавец для 1 канала (Сайт, WhatsApp или Telegram)',
      'Базовая база знаний о компании и услугах',
      'Контент-пакет: 12 AI-постов + 4 Reels/Shorts',
      'Передача заявок в Telegram / WhatsApp / Viber / CRM',
      'Тестовый период и обучение команды',
    ],
    highlight: false,
    cta: 'Выбрать пакет «Старт»',
    icon: Zap,
  },
  {
    name: 'Бизнес Оптимум',
    subtitle: 'Комплексный рост и захват рынка',
    badge: 'Самый популярный',
    price: '€ 990',
    period: '/ внедрение',
    monthly: '+ от € 190/мес поддержка',
    features: [
      'Умный продавец 24/7 (Сайт, WhatsApp, Telegram, соцсети)',
      'Индивидуальная база знаний со сценариями дожима',
      'Контент-завод: 24 поста + 8 вирусных видео в месяц',
      'Виртуальная примерка до 20 вещей (для шоурумов)',
      'Интеграция с вашей CRM / системой бронирования',
      'Контроль диалогов живым экспертом агентства',
    ],
    highlight: true,
    cta: 'Выбрать пакет «Бизнес»',
    icon: Sparkles,
  },
  {
    name: 'Премиум / Сети',
    subtitle: 'Кастомная цифровая экосистема',
    badge: 'Enterprise',
    price: '€ 1 990',
    period: '/ проект',
    monthly: '+ индивидуальный SLA',
    features: [
      'Неограниченное число каналов и нейроассистентов',
      'Мультиязычность: Русский, Английский, Китайский и др.',
      'Полный безлимитный фото/видео продакшн коллекций',
      'Прямая интеграция с CRM, 1C и ERP-системами',
      'Выделенный менеджер и гарантия окупаемости в договоре',
    ],
    highlight: false,
    cta: 'Запросить расчет',
    icon: Crown,
  },
];

export function PricingSection() {
  return (
    <section id="pricing" className="w-full bg-white rounded-3xl border border-slate-200 p-6 sm:p-10 md:p-12 shadow-sm space-y-12 scroll-mt-24">
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <div className="inline-flex items-center px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-200 text-[#0171fe] text-xs font-bold uppercase tracking-wider">
          Тарифные планы
        </div>
        <h2 className="text-3xl font-black tracking-tight text-[#03103b] sm:text-4xl md:text-5xl">
          Прозрачные инвестиции в автоматизацию бизнеса
        </h2>
        <p className="text-base text-zinc-600 sm:text-lg leading-relaxed font-medium">
          Фиксированная стоимость внедрения под ключ без скрытых платежей. Окупаемость в первые 14–30 дней за счет сохраненных заявок.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-3 lg:items-stretch">
        {tiers.map((tier) => {
          const Icon = tier.icon;
          return (
            <div
              key={tier.name}
              className={`rounded-3xl p-8 flex flex-col justify-between transition-all duration-300 ${
                tier.highlight
                  ? 'bg-white rounded-3xl p-8 border-2 border-accent-blue shadow-xl shadow-accent-blue/10 relative lg:-translate-y-3'
                  : 'bg-white/90 rounded-3xl p-8 border border-zinc-200/90 shadow-sm hover:shadow-md hover:border-accent-blue/30'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-4 mb-4">
                  <div
                    className={`flex h-11 w-11 items-center justify-center rounded-2xl ${
                      tier.highlight
                        ? 'bg-accent-blue text-white shadow-lg shadow-accent-blue/40'
                        : 'bg-blue-50 border border-blue-200 text-accent-blue'
                    }`}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <span
                    className={`rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-wider ${
                      tier.highlight
                        ? 'bg-blue-50 border border-blue-200 text-[#0171fe]'
                        : 'bg-slate-100 text-slate-700 border border-slate-200'
                    }`}
                  >
                    {tier.badge}
                  </span>
                </div>

                <h3 className="text-2xl font-black text-[#03103b]">{tier.name}</h3>
                <p className="mt-1 text-xs text-slate-500 font-semibold">{tier.subtitle}</p>

                <div className="my-6 border-y border-slate-100 py-5">
                  <div className="flex items-baseline gap-1">
                    <span className="text-4xl font-black tracking-tight text-[#03103b]">
                      {tier.price}
                    </span>
                    <span className="text-xs text-slate-500 font-semibold">
                      {tier.period}
                    </span>
                  </div>
                  <p className="mt-1 text-xs font-bold text-[#0171fe]">
                    {tier.monthly}
                  </p>
                </div>

                <ul className="space-y-3.5 text-xs text-slate-800 font-medium">
                  {tier.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <Check
                        className={`h-4 w-4 shrink-0 mt-0.5 ${
                          tier.highlight ? 'text-[#0171fe]' : 'text-slate-500'
                        }`}
                      />
                      <span className="leading-relaxed">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-8">
                <Link href="#contacts">
                  <button
                    className={`w-full py-3.5 rounded-xl text-xs sm:text-sm font-black uppercase tracking-wider flex items-center justify-center cursor-pointer transition-all ${
                      tier.highlight
                        ? 'shimmer-btn text-white shadow-md'
                        : 'bg-blue-50 hover:bg-blue-100 text-[#0171fe] border border-blue-200'
                    }`}
                  >
                    <span>{tier.cta.toUpperCase()}</span>
                  </button>
                </Link>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
