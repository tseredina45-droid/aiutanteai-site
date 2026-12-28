'use client';

import * as React from 'react';
import Link from 'next/link';
import { ArrowLeft, ShieldCheck, Lock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useI18n } from '@/i18n';

export default function PrivacyPage() {
  const { t, language } = useI18n();

  return (
    <div className="denim-canvas min-h-screen py-6 sm:py-12 md:py-16 px-3 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto bg-white rounded-2xl sm:rounded-3xl border border-slate-200 p-4 sm:p-10 md:p-14 shadow-sm">
        {/* Кнопка возврата */}
        <Button asChild variant="ghost" size="sm" className="mb-4 sm:mb-6 gap-2 text-[#0171fe] hover:text-[#0171fe] hover:bg-blue-50 font-semibold cursor-pointer">
          <Link href="/">
            <ArrowLeft className="h-4 w-4" />
            <span>{t.privacy.backBtn}</span>
          </Link>
        </Button>

        {/* Бейдж соответствия */}
        <div className="flex flex-wrap items-center gap-2 sm:gap-2.5 mb-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-[#0171fe] text-[10px] sm:text-xs font-bold uppercase tracking-wider">
            <ShieldCheck className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-[#0171fe]" />
            <span>{t.privacy.badge}</span>
          </div>
          <span className="text-xs text-slate-500 font-medium">{t.privacy.revision}</span>
        </div>

        {/* Заголовок */}
        <h1 className="text-2xl sm:text-4xl font-black tracking-tight text-[#03103b] leading-tight break-words">
          {t.privacy.title}
        </h1>
        <p className="mt-2 sm:mt-3 text-xs sm:text-base text-slate-600 font-medium leading-relaxed">
          {t.privacy.intro}
        </p>

        <div className="mt-10 space-y-10 text-sm sm:text-base text-slate-700 leading-relaxed">
          {/* Раздел 1: Оператор данных */}
          <section className="space-y-3 border-t border-slate-100 pt-6">
            <h2 className="text-xl font-black text-[#03103b] flex items-center gap-2">
              {t.privacy.operatorTitle}
            </h2>
            <div className="bg-slate-50 rounded-2xl border border-slate-200 p-4 sm:p-5 space-y-2 text-sm text-[#03103b]">
              <p><strong>{language === 'it' ? 'Denominazione:' : language === 'en' ? 'Entity:' : 'Наименование:'}</strong> Aiutante AI Project</p>
              <p><strong>Web:</strong> <a href="https://aiutanteai.com" className="text-[#0171fe] font-bold underline">https://aiutanteai.com</a></p>
            </div>
          </section>

          {/* Раздел 2: Категории собираемых данных */}
          <section className="space-y-4 border-t border-slate-100 pt-6">
            <h2 className="text-xl font-black text-[#03103b] flex items-center gap-2">
              {t.privacy.categoriesTitle}
            </h2>
            <ul className="space-y-2.5 list-disc pl-5">
              <li>
                <strong>{language === 'it' ? 'Dati di contatto:' : language === 'en' ? 'Contact Details:' : 'Контактные данные связи:'}</strong>{' '}
                {language === 'it'
                  ? 'numero di telefono (WhatsApp / Telegram) fornito volontariamente per ricevere demo o preventivi.'
                  : language === 'en'
                  ? 'phone number (WhatsApp / Telegram) provided voluntarily via contact forms for demo requests.'
                  : 'номер телефона (WhatsApp / Telegram / Viber), предоставляемый вами добровольно при заполнении форм.'}
              </li>
              <li>
                <strong>{language === 'it' ? 'Dati di navigazione e tecnici:' : language === 'en' ? 'Technical metadata:' : 'Технические данные:'}</strong>{' '}
                {language === 'it'
                  ? 'indirizzo IP mascherato, versione browser e timestamp delle richieste per garantire la sicurezza del servizio.'
                  : language === 'en'
                  ? 'masked IP address, browser type, and interaction timestamps for cybersecurity monitoring.'
                  : 'IP-адрес с маскированием, тип браузера, отметки времени для обеспечения безопасности.'}
              </li>
            </ul>
          </section>

          {/* Раздел 3: Безопасность и хранение данных */}
          <section className="space-y-4 border-t border-slate-100 pt-6">
            <h2 className="text-xl font-black text-[#03103b] flex items-center gap-2">
              {t.privacy.securityTitle}
            </h2>
            <div className="bg-blue-50/60 p-4 sm:p-5 rounded-2xl border border-blue-200 space-y-2 text-xs sm:text-sm text-[#03103b]">
              <p className="flex items-center gap-2 font-bold text-[#0171fe]">
                <Lock className="h-4 w-4 shrink-0" />
                <span>{language === 'it' ? 'Misure di sicurezza:' : language === 'en' ? 'Security measures:' : 'Меры безопасности:'}</span>
              </p>
              <ul className="list-disc pl-5 space-y-1 text-slate-700">
                <li>{language === 'it' ? 'Crittografia end-to-end HTTPS/SSL e TLS 1.3.' : language === 'en' ? 'End-to-end encryption via HTTPS/SSL and TLS 1.3.' : 'Сквозное шифрование соединений (HTTPS/SSL).'}</li>
                <li>{language === 'it' ? 'Database isolati con accesso ristretto.' : language === 'en' ? 'Isolated database clusters with role-based access control.' : 'Изолированные базы данных с разграничением ролей доступа.'}</li>
                <li>{language === 'it' ? 'Piena conformità alle normative GDPR.' : language === 'en' ? 'Strict compliance with European GDPR standards.' : 'Соответствие требованиям информационной безопасности.'}</li>
              </ul>
            </div>
          </section>

          {/* Раздел 4: Права субъектов данных */}
          <section className="space-y-4 border-t border-slate-100 pt-6">
            <h2 className="text-xl font-black text-[#03103b] flex items-center gap-2">
              {t.privacy.rightsTitle}
            </h2>
            <p className="text-xs text-slate-600 pt-2">
              {t.privacy.rightsContactText}
            </p>
          </section>

          {/* Файлы cookie и Яндекс Метрика */}
          <section className="space-y-4 border-t border-slate-100 pt-6">
            <h2 className="text-xl font-black text-[#03103b] flex items-center gap-2">
              {t.privacy.cookiesTitle}
            </h2>
            <p>
              {language === 'it'
                ? 'Il sito salva la lingua scelta. La pagina sulla pubblicità Yandex usa Yandex Metrica (OOO Yandex, Russia), che con i cookie raccoglie dati su visite, dispositivo e invio del modulo. Non inviamo a Metrica nome, telefono o testo della richiesta. Nei paesi europei Metrica si attiva solo dopo il consenso; negli altri si può disattivare nell’avviso sulla pagina.'
                : language === 'en'
                ? 'The site saves your chosen language. The Yandex advertising page uses Yandex Metrica (Yandex LLC, Russia), which uses cookies to collect data on visits, device and form submission. We do not send your name, phone number or message to Metrica. In European countries Metrica starts only after consent; elsewhere you can turn it off in the notice on the page.'
                : 'Сайт запоминает выбранный язык. На странице о рекламе в Яндексе работает Яндекс Метрика (ООО «Яндекс», Россия): с помощью cookie она собирает данные о посещении, устройстве и факте отправки формы. Имя, телефон и текст заявки мы в Метрику не передаём. В европейских странах Метрика включается только после согласия, в остальных её можно отключить в уведомлении на странице.'}
            </p>
          </section>
        </div>

        {/* Футер карточки */}
        <div className="mt-12 pt-8 border-t border-slate-200 flex flex-wrap items-center justify-between gap-4">
          <span className="text-xs text-slate-500 font-medium">
            © {new Date().getFullYear()} {t.footer.allRightsReserved}
          </span>
          <Button asChild variant="outline" size="sm" className="border-slate-300 text-[#03103b] hover:bg-slate-50 font-bold uppercase tracking-wider text-xs cursor-pointer">
            <Link href="/">
              {t.privacy.backToHome}
            </Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
