'use client';

import * as React from 'react';
import { ShieldCheck, UserCheck, Cpu, Award, CheckCircle2 } from 'lucide-react';
import { useI18n } from '@/i18n';

export function TrustTeamSection() {
  const { t, language } = useI18n();

  return (
    <section id="about" className="w-full bg-white rounded-2xl sm:rounded-3xl border border-slate-200 p-4 sm:p-8 md:p-12 shadow-sm scroll-mt-24">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-10 items-center">
        {/* Левая колонка: Экспертиза */}
        <div className="lg:col-span-7 space-y-4 sm:space-y-6">
          <div className="inline-flex items-center gap-1.5 sm:gap-2 px-3.5 sm:px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-200 text-[#0171fe] text-xs sm:text-xs font-bold uppercase tracking-wider">
            <Award className="h-4 w-4 text-[#0171fe]" />
            <span>{t.home.trustTeam.badge}</span>
          </div>

          <h2 className="text-2xl sm:text-3xl md:text-5xl font-black tracking-tight text-[#03103b] leading-snug sm:leading-tight">
            {t.home.trustTeam.title}
          </h2>

          <p className="text-zinc-600 leading-relaxed text-base sm:text-sm md:text-base font-normal">
            {language === 'it'
              ? 'Comprendiamo le naturali preoccupazioni delle aziende nell’introdurre nuove tecnologie. Con Aiutante AI non devi scrivere codice o creare prompt: configuriamo soluzioni chiavi in mano con supporto continuo dedicato.'
              : language === 'en'
              ? 'We understand common business concerns when adopting new AI technology. With Aiutante AI, you don’t need to write code or prompts: we engineer turnkey solutions with ongoing dedicated maintenance.'
              : 'Мы понимаем естественные опасения бизнеса перед непонятными технологиями. В агентстве Aiutante AI вам не нужно разбираться в коде или писать промпты — мы настраиваем решения под ключ и обеспечиваем регулярную поддержку.'}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 pt-2">
            <div className="rounded-2xl bg-slate-50 p-4 sm:p-5 border border-zinc-200 shadow-sm space-y-2">
              <div className="flex items-center gap-2.5">
                <div className="h-9 w-9 rounded-xl bg-blue-50 border border-blue-200 text-[#0171fe] flex items-center justify-center shrink-0">
                  <UserCheck className="h-4 w-4" />
                </div>
                <h3 className="font-bold text-[#03103b] text-sm sm:text-sm">
                  {t.home.trustTeam.cards[0]?.title || 'Human-in-the-Loop'}
                </h3>
              </div>
              <p className="text-xs sm:text-xs text-slate-600 leading-relaxed font-medium">
                {t.home.trustTeam.cards[0]?.desc || 'Каждый сценарий валидируется профильными специалистами.'}
              </p>
            </div>

            <div className="rounded-2xl bg-slate-50 p-4 sm:p-5 border border-zinc-200 shadow-sm space-y-2">
              <div className="flex items-center gap-2.5">
                <div className="h-9 w-9 rounded-xl bg-blue-50 border border-blue-200 text-[#0171fe] flex items-center justify-center shrink-0">
                  <Cpu className="h-4 w-4" />
                </div>
                <h3 className="font-bold text-[#03103b] text-sm sm:text-sm">
                  {t.home.trustTeam.cards[1]?.title || 'Надежная платформа'}
                </h3>
              </div>
              <p className="text-xs sm:text-xs text-slate-600 leading-relaxed font-medium">
                {t.home.trustTeam.cards[1]?.desc || 'Сквозное шифрование данных и высокая стабильность.'}
              </p>
            </div>
          </div>

          <div className="space-y-2.5 sm:space-y-3 pt-2">
            <div className="flex items-center gap-2.5 text-sm sm:text-sm text-slate-800 font-semibold">
              <CheckCircle2 className="h-4 w-4 text-emerald-700 shrink-0" />
              <span>
                {language === 'it'
                  ? 'Sicurezza giuridica e 100% conformità alle normative GDPR europee'
                  : language === 'en'
                  ? 'Legal security and 100% European GDPR compliance'
                  : 'Юридическая безопасность и 100% соблюдение европейского регламента GDPR'}
              </span>
            </div>
            <div className="flex items-center gap-2.5 text-sm sm:text-sm text-slate-800 font-semibold">
              <CheckCircle2 className="h-4 w-4 text-emerald-700 shrink-0" />
              <span>
                {language === 'it'
                  ? 'Garanzia di continuità operativa con 99.9% uptime'
                  : language === 'en'
                  ? 'High availability infrastructure with 99.9% uptime SLA'
                  : 'Гарантия бесперебойной работы 99.9% аптайма'}
              </span>
            </div>
            <div className="flex items-center gap-2.5 text-sm sm:text-sm text-slate-800 font-semibold">
              <CheckCircle2 className="h-4 w-4 text-emerald-700 shrink-0" />
              <span>
                {language === 'it'
                  ? 'Project manager dedicato sempre raggiungibile su WhatsApp / Telegram'
                  : language === 'en'
                  ? 'Dedicated account manager available on WhatsApp & Telegram'
                  : 'Персональный менеджер на связи в WhatsApp / Telegram / Viber'}
              </span>
            </div>
          </div>
        </div>

        {/* Правая колонка: Сертификаты и безопасность */}
        <div className="lg:col-span-5">
          <div className="bg-white rounded-2xl sm:rounded-3xl p-5 sm:p-8 border border-slate-200 shadow-md space-y-4 sm:space-y-6 text-center">
            <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-emerald-50 border border-emerald-300 text-emerald-700 flex items-center justify-center mx-auto shadow-sm">
              <ShieldCheck className="h-8 w-8 sm:h-9 sm:w-9" />
            </div>

            <div>
              <h3 className="text-lg sm:text-xl font-bold text-[#03103b] mb-1.5 sm:mb-2">
                {language === 'it'
                  ? 'Standard di sicurezza dei dati'
                  : language === 'en'
                  ? 'Data Security Standards'
                  : 'Стандарты безопасности данных'}
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed font-medium">
                {language === 'it'
                  ? 'Tutte le chat, i database clienti e i file multimediali sono crittografati e archiviati in perimetri sicuri.'
                  : language === 'en'
                  ? 'All customer dialogs, databases, and media assets are encrypted and stored in secure infrastructure.'
                  : 'Все диалоги, клиентские базы и медиафайлы шифруются и хранятся в защищенном контуре. Полная конфиденциальность.'}
              </p>
            </div>

            <div className="pt-4 border-t border-slate-200 grid grid-cols-3 gap-2 text-center text-[10px] sm:text-xs text-slate-600 font-semibold">
              <div>
                <p className="font-mono font-bold text-[#03103b] text-sm sm:text-base">GDPR</p>
                <span className="block truncate">Data Compliant</span>
              </div>
              <div className="border-x border-slate-200 px-1">
                <p className="font-mono font-bold text-[#03103b] text-sm sm:text-base">SSL/TLS</p>
                <span className="block truncate">256-bit Encrypted</span>
              </div>
              <div>
                <p className="font-mono font-bold text-emerald-700 text-sm sm:text-base">99.9%</p>
                <span className="block truncate">Uptime 24/7</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
