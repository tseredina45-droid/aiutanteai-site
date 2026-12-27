'use client';

import * as React from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { ContactForm } from '@/components/forms/contact-form';
import {
  Sparkles,
  Bot,
  Shirt,
  Video,
  FileText,
  Download,
  CheckCircle2,
  Gift,
  ArrowRight,
} from 'lucide-react';

export function LeadMagnetsSection() {
  const [activeModalTitle, setActiveModalTitle] = React.useState('');
  const [isModalOpen, setIsModalOpen] = React.useState(false);

  const openFormModal = (title: string) => {
    setActiveModalTitle(title);
    setIsModalOpen(true);
  };

  const productOffers = [
    {
      icon: Bot,
      badge: 'Для сферы услуг & Отелей',
      title: 'Демо-бот под ключ от 24 часов',
      description:
        'Укажите ваш сайт или соцсеть — от 24 часов мы обучим и запустим персонального виртуального ассистента для вашего заведения. Вы лично протестируете диалоги до оплаты.',
      actionText: 'Заказать сборку демо-бота',
      glowBorder: 'border-accent-blue/30 hover:border-accent-blue/60',
      iconBg: 'bg-accent-blue/15 text-[#0171fe] border border-accent-blue/30',
    },
    {
      icon: Shirt,
      badge: 'Для бутиков & Шоурумов',
      title: 'Тест-драйв примерки 3 вещей',
      description:
        'Загрузите фото 3 любых вещей из вашей коллекции на вешалке или манекене — получите готовые кадры на профессиональных моделях в стильных интерьерах и локациях.',
      actionText: 'Получить примерку 3 вещей',
      glowBorder: 'border-accent-green/30 hover:border-accent-green/60',
      iconBg: 'bg-accent-green/15 text-[#0171fe] border border-accent-green/30',
    },
    {
      icon: Video,
      badge: 'Для ресторанов & Брендов',
      title: 'Контент-план на 7 дней + 3 визуала',
      description:
        'Индивидуальный контент-план сценариев для соцсетей с идеями вирусных роликов под вашу специфику плюс 3 готовых сгенерированных кадра.',
      actionText: 'Забрать AI контент-план',
      glowBorder: 'border-blue-500/30 hover:border-blue-500/60',
      iconBg: 'bg-blue-500/15 text-[#0171fe] border border-blue-500/30',
    },
  ];

  const pdfGuides = [
    {
      title: 'Чек-лист: 10 точек потери выручки в сфере услуг, ритейле и HoReCa',
      size: 'PDF • 2.4 MB',
      description:
        'Практическое руководство по ликвидации «дыр» в клиентском сервисе и конверсии входящих сообщений.',
    },
    {
      title: 'Гайд по внедрению AI для владельцев шоурумов и ритейла',
      size: 'PDF • 3.1 MB',
      description:
        'Пошаговый план: как сократить возвраты одежды на 40% и удвоить повторные продажи в мессенджерах.',
    },
  ];

  return (
    <section id="lead-magnets" className="container space-y-20 scroll-mt-24 px-4 sm:px-6">
      {/* 3 Продуктовых тест-драйва */}
      <div className="space-y-12">
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-200 text-[#0171fe] text-xs font-bold uppercase tracking-wider">
            Бесплатный тест-драйв решений
          </div>
          <h2 className="text-3xl font-black tracking-tight text-[#03103b] sm:text-4xl md:text-5xl">
            Попробуйте технологии Aiutante AI до подписания договора
          </h2>
          <p className="text-base text-zinc-600 sm:text-lg leading-relaxed font-medium">
            Мы уверены в эффективности наших систем, поэтому предлагаем бесплатный тест любого направления на ваших реальных данных.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {productOffers.map((offer, idx) => {
            const Icon = offer.icon;
            return (
              <div
                key={idx}
                className={`bg-white/90 rounded-3xl p-7 border border-zinc-200/80 shadow-md ${offer.glowBorder} flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 shadow-xl`}
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className={`flex h-12 w-12 items-center justify-center rounded-2xl ${offer.iconBg}`}>
                      <Icon className="h-6 w-6" />
                    </div>
                    <span className="text-[10px] font-bold text-zinc-600 uppercase tracking-wider bg-zinc-100 border border-zinc-200 px-2.5 py-1 rounded-full text-zinc-600">
                      Бесплатно
                    </span>
                  </div>

                  <span className="block text-[11px] font-bold text-accent-blue">
                    {offer.badge}
                  </span>

                  <h3 className="text-xl font-black text-[#03103b] leading-snug">
                    {offer.title}
                  </h3>

                  <p className="text-xs text-zinc-600 leading-relaxed font-normal">
                    {offer.description}
                  </p>
                </div>

                <div className="pt-6">
                  <button
                    onClick={() => openFormModal(offer.title)}
                    className="shimmer-btn w-full py-3.5 rounded-xl text-white text-xs font-black uppercase tracking-wider flex items-center justify-center cursor-pointer"
                  >
                    <span>{offer.actionText.toUpperCase()}</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* 2 Бесплатных PDF-материала */}
      <div className="bg-white rounded-3xl border border-slate-200 p-8 md:p-12 shadow-lg">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:items-center">
          <div className="md:col-span-5 space-y-3">
            <span className="text-[10px] font-bold text-[#0171fe] uppercase tracking-wider">
              База знаний экспертов
            </span>
            <h3 className="text-2xl font-black text-[#03103b] sm:text-3xl">
              Полезные аналитические гайды для бизнеса
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Скачайте прикладные материалы по автоматизации ресторанного и fashion-бизнеса без рекламы и воды.
            </p>
          </div>

          <div className="md:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {pdfGuides.map((guide, i) => (
              <div
                key={i}
                className="bg-white rounded-2xl p-5 border border-zinc-200/90 shadow-sm hover:shadow-md flex flex-col justify-between hover:border-accent-blue/40 transition-all"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-accent-blue/15 border border-accent-blue/30 text-[#0171fe]">
                      <FileText className="h-5 w-5" />
                    </div>
                    <span className="text-[10px] font-mono text-slate-500">
                      {guide.size}
                    </span>
                  </div>
                  <h4 className="text-xs sm:text-sm font-bold text-[#03103b] leading-snug">
                    {guide.title}
                  </h4>
                  <p className="text-[11px] text-slate-600 leading-relaxed">
                    {guide.description}
                  </p>
                </div>

                <div className="pt-4">
                  <button
                    onClick={() => openFormModal(`Скачать: ${guide.title}`)}
                    className="bg-blue-50 hover:bg-blue-100 w-full py-2.5 rounded-xl text-accent-blue text-xs font-black uppercase tracking-wider border border-blue-200 shadow-sm flex items-center justify-center cursor-pointer"
                  >
                    <span>СКАЧАТЬ ГАЙД</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Единая модалка формы */}
      <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
        <DialogContent className="sm:max-w-md bg-white border border-slate-200 text-[#03103b] shadow-2xl">
          <DialogHeader>
            <DialogTitle className="text-xl font-black text-[#03103b] uppercase tracking-wide">
              {activeModalTitle?.toUpperCase() || 'ПОЛУЧИТЬ ПЕРСОНАЛЬНОЕ РЕШЕНИЕ'}
            </DialogTitle>
          </DialogHeader>
          <div className="pt-2">
            <ContactForm onSuccess={() => setIsModalOpen(false)} />
          </div>
        </DialogContent>
      </Dialog>
    </section>
  );
}
