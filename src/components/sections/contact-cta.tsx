'use client';

import * as React from 'react';
import { ContactForm } from '@/components/forms/contact-form';
import { MapPin, Clock, ShieldCheck } from 'lucide-react';
import { useI18n } from '@/i18n';

export function ContactCtaSection() {
  const { t, language } = useI18n();

  return (
    <section id="contacts" className="w-full bg-white rounded-2xl sm:rounded-3xl border border-slate-200 p-4 sm:p-8 md:p-14 shadow-sm scroll-mt-24">
      <div className="grid grid-cols-1 gap-6 sm:gap-10 lg:grid-cols-12 items-center">
        {/* Левая колонка */}
        <div className="lg:col-span-6 space-y-4 sm:space-y-6">
          <div className="inline-flex items-center gap-1.5 sm:gap-2 px-3.5 sm:px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-200 text-accent-blue text-xs sm:text-xs font-bold uppercase tracking-wider">
            <span>{t.home.cta.badge}</span>
          </div>

          <h2 className="text-2xl sm:text-3xl md:text-4xl font-black tracking-tight text-[#03103b] leading-snug">
            {t.home.cta.title}
          </h2>

          <p className="text-slate-800 leading-relaxed text-base sm:text-sm md:text-base font-medium">
            {t.home.cta.subtitle}
          </p>

          <div className="space-y-3 sm:space-y-4 pt-1 sm:pt-2 text-sm sm:text-sm text-[#03103b]">
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 sm:h-9 sm:w-9 items-center justify-center rounded-xl bg-blue-50 border border-blue-200 text-[#0171fe] shrink-0">
                <MapPin className="h-4 w-4" />
              </div>
              <div>
                <span className="font-bold block text-[#03103b] text-sm sm:text-sm">
                  {language === 'it'
                    ? 'Connessione e supporto online'
                    : language === 'en'
                    ? 'Online setup and support'
                    : 'Подключение и поддержка онлайн'}
                </span>
                <span className="text-xs sm:text-xs text-slate-700 font-medium">
                  {language === 'it'
                    ? 'Integrazione rapida in 24–48 ore senza interventi in sede'
                    : language === 'en'
                    ? 'Fast integration within 24–48 hours with zero on-site hassle'
                    : 'Быстрая интеграция за 24–48 часов без выезда'}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 sm:h-9 sm:w-9 items-center justify-center rounded-xl bg-blue-50 border border-blue-200 text-[#0171fe] shrink-0">
                <Clock className="h-4 w-4" />
              </div>
              <div>
                <span className="font-bold block text-[#03103b] text-sm sm:text-sm">
                  {language === 'it' ? 'Riscontro rapido' : language === 'en' ? 'Rapid Response' : 'Быстрая обратная связь'}
                </span>
                <span className="text-xs sm:text-xs text-slate-700 font-medium">
                  {language === 'it'
                    ? 'Analizzeremo il progetto e ti ricontatteremo in tempi brevi'
                    : language === 'en'
                    ? 'We analyze your inquiry and reach out at your convenience'
                    : 'Внимательно изучим проект и свяжемся в удобное время'}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 sm:h-9 sm:w-9 items-center justify-center rounded-xl bg-blue-50 border border-blue-200 text-[#0171fe] shrink-0">
                <ShieldCheck className="h-4 w-4" />
              </div>
              <div>
                <span className="font-bold block text-[#03103b] text-sm sm:text-sm">
                  {language === 'it' ? 'Massimo standard di sicurezza' : language === 'en' ? 'Enterprise Security Standard' : 'Высокий стандарт безопасности'}
                </span>
                <span className="text-xs sm:text-xs text-slate-700 font-medium">
                  {language === 'it' ? 'Protezione dei dati' : language === 'en' ? 'Data protection' : 'Защищенное хранение данных и соблюдение стандартов GDPR'}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Правая колонка: Форма */}
        <div className="lg:col-span-6">
          <div className="rounded-2xl bg-slate-50 p-4 sm:p-6 md:p-8 border border-slate-200 shadow-md">
            <h3 className="text-lg sm:text-lg font-bold text-[#03103b] mb-1.5 sm:mb-2">
              {t.contactForm.title}
            </h3>
            <p className="text-sm sm:text-xs text-slate-700 font-semibold mb-4 sm:mb-6">
              {t.contactForm.subtitle}
            </p>
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
}
