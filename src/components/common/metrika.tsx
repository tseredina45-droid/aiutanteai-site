'use client';

import { isItPage, isRuPage } from '@/lib/ru-pages';
import * as React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useI18n } from '@/i18n';

// Номер счётчика Яндекс Метрики (Aiutante AI)
const METRIKA_ID: string = '116120838';

const CHOICE_KEY = 'aiutante_metrika';

type Ym = ((...args: unknown[]) => void) & { a?: unknown[]; l?: number };
declare global {
  interface Window { ym?: Ym }
}

export function reachGoal(goal: 'lead_sent' | 'messenger_click') {
  if (METRIKA_ID) window.ym?.(Number(METRIKA_ID), 'reachGoal', goal);
}

const TEXT = {
  ru: { label: 'Файлы cookie', text: 'Используем Яндекс Метрику и cookie, чтобы считать посещения.', more: 'Подробнее', allow: 'Разрешить', ok: 'Хорошо', off: 'Отключить' },
  it: { label: 'Cookie', text: 'Usiamo Yandex Metrica e i cookie per contare le visite.', more: 'Dettagli', allow: 'Consenti', ok: 'Va bene', off: 'Disattiva' },
  en: { label: 'Cookies', text: 'We use Yandex Metrica and cookies to count visits.', more: 'Details', allow: 'Allow', ok: 'OK', off: 'Turn off' },
};

function load() {
  if (window.ym) return;
  // Очередь вызовов до загрузки библиотеки, как в официальном коде счётчика
  const ym: Ym = function () {
    // eslint-disable-next-line prefer-rest-params
    (ym.a = ym.a || []).push(arguments);
  };
  ym.l = Date.now();
  window.ym = ym;
  const script = document.createElement('script');
  script.async = true;
  script.src = `https://mc.yandex.ru/metrika/tag.js?id=${METRIKA_ID}`;
  document.head.appendChild(script);
  // Вебвизор выключен: на сайте формы с телефоном.
  // defer: просмотры отправляем сами, потому что переходы внутри сайта идут без перезагрузки
  ym(Number(METRIKA_ID), 'init', { defer: true, webvisor: false, clickmap: false, trackLinks: true, accurateTrackBounce: true });
}

let lastHit = '';
function hit() {
  const url = window.location.href;
  if (!window.ym || url === lastHit) return;
  window.ym(Number(METRIKA_ID), 'hit', url, { referer: lastHit || document.referrer, title: document.title });
  lastHit = url;
}

const RU_ZONES = /^Europe\/(Moscow|Kaliningrad|Samara|Volgograd|Saratov|Astrakhan|Ulyanovsk|Kirov|Simferopol|Minsk)$/;

/** В Европе Метрика ждёт согласия, в остальных странах работает сразу, но её можно отключить */
export function Metrika() {
  const pathname = usePathname();
  const { language } = useI18n();
  const [bar, setBar] = React.useState<'none' | 'ask' | 'notice'>('none');

  React.useEffect(() => {
    if (!METRIKA_ID) return;
    let choice: string | null = null;
    try { choice = localStorage.getItem(CHOICE_KEY); } catch {}
    const zone = Intl.DateTimeFormat().resolvedOptions().timeZone || '';
    const needsConsent = /^(Europe|Atlantic)\//.test(zone) && !RU_ZONES.test(zone);

    if (choice === 'yes') { load(); hit(); }
    else if (choice !== 'no') {
      if (!needsConsent) { load(); hit(); }
      setBar(needsConsent ? 'ask' : 'notice');
    }

    const onClick = (e: MouseEvent) => {
      const link = (e.target as Element | null)?.closest?.('a[href*="t.me/"], a[href*="wa.me/"]');
      if (link) reachGoal('messenger_click');
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, []);

  React.useEffect(() => {
    // Небольшая пауза, чтобы успел обновиться заголовок страницы
    const timer = window.setTimeout(hit, 300);
    return () => window.clearTimeout(timer);
  }, [pathname]);

  const choose = (value: 'yes' | 'no') => {
    try { localStorage.setItem(CHOICE_KEY, value); } catch {}
    setBar('none');
    if (value === 'yes') { load(); hit(); }
    else if (window.ym) window.location.reload();
  };

  if (bar === 'none') return null;
  // Рекламные страницы на одном языке
  const t = TEXT[isRuPage(pathname) ? 'ru' : isItPage(pathname) ? 'it' : language];
  const button = 'h-10 px-4 rounded-lg border text-sm font-bold cursor-pointer';
  return (
    <div
      role="region"
      aria-label={t.label}
      className="fixed left-4 bottom-24 md:bottom-4 z-50 w-[min(400px,calc(100%-96px))] rounded-2xl border border-slate-200 bg-white p-4 text-sm leading-snug text-[#03103b] shadow-xl"
    >
      <p>{t.text} <Link href="/privacy" className="text-[#0059c9] underline">{t.more}</Link></p>
      <div className="mt-3 flex flex-wrap gap-2">
        <button type="button" onClick={() => choose('yes')} className={`${button} border-[#0059c9] bg-[#0059c9] text-white`}>{bar === 'ask' ? t.allow : t.ok}</button>
        <button type="button" onClick={() => choose('no')} className={`${button} border-slate-400 bg-white`}>{t.off}</button>
      </div>
    </div>
  );
}
