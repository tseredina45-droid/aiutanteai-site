'use client';

import * as React from 'react';

// Номер счётчика Яндекс Метрики. Пока пусто, Метрика не загружается.
const METRIKA_ID: string = '';

const CHOICE_KEY = 'aiutante_metrika';

type Ym = ((...args: unknown[]) => void) & { a?: unknown[]; l?: number };
declare global {
  interface Window { ym?: Ym }
}

export function reachGoal(goal: 'lead_sent' | 'messenger_click') {
  if (METRIKA_ID) window.ym?.(Number(METRIKA_ID), 'reachGoal', goal);
}

function load() {
  if (window.ym) return;
  const ym: Ym = (...args) => { (ym.a = ym.a || []).push(args); };
  ym.l = Date.now();
  window.ym = ym;
  const script = document.createElement('script');
  script.async = true;
  script.src = `https://mc.yandex.ru/metrika/tag.js?id=${METRIKA_ID}`;
  document.head.appendChild(script);
  // Вебвизор выключен: на странице форма с телефоном
  ym(Number(METRIKA_ID), 'init', { webvisor: false, clickmap: false, trackLinks: true, accurateTrackBounce: true });
}

const RU_ZONES = /^Europe\/(Moscow|Kaliningrad|Samara|Volgograd|Saratov|Astrakhan|Ulyanovsk|Kirov|Simferopol|Minsk)$/;

/** В Европе Метрика ждёт согласия, в остальных странах работает сразу, но её можно отключить */
export function Metrika() {
  const [bar, setBar] = React.useState<'none' | 'ask' | 'notice'>('none');

  React.useEffect(() => {
    if (!METRIKA_ID) return;
    let choice: string | null = null;
    try { choice = localStorage.getItem(CHOICE_KEY); } catch {}
    const zone = Intl.DateTimeFormat().resolvedOptions().timeZone || '';
    const needsConsent = /^(Europe|Atlantic)\//.test(zone) && !RU_ZONES.test(zone);

    if (choice === 'yes') load();
    else if (choice !== 'no') {
      if (!needsConsent) load();
      setBar(needsConsent ? 'ask' : 'notice');
    }

    const onClick = (e: MouseEvent) => {
      const link = (e.target as Element | null)?.closest?.('a[href*="t.me/"], a[href*="wa.me/"]');
      if (link) reachGoal('messenger_click');
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, []);

  const choose = (value: 'yes' | 'no') => {
    try { localStorage.setItem(CHOICE_KEY, value); } catch {}
    setBar('none');
    if (value === 'yes') load();
    else if (window.ym) window.location.reload();
  };

  if (bar === 'none') return null;
  return (
    <div className="yd-bar" role="region" aria-label="Файлы cookie">
      <p>Используем Яндекс Метрику и cookie, чтобы считать посещения. <a href="/privacy">Подробнее</a></p>
      <div>
        <button type="button" onClick={() => choose('yes')}>{bar === 'ask' ? 'Разрешить' : 'Хорошо'}</button>
        <button type="button" className="yd-no" onClick={() => choose('no')}>Отключить</button>
      </div>
    </div>
  );
}
