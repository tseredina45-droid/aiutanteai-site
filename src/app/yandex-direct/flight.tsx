'use client';

import * as React from 'react';

/**
 * Попугай летит к форме: по нажатию на любую кнопку с #form или когда человек сам долистал до формы.
 * Экран без нажатия не двигает. Голос звучит один раз и только после нажатия, если человек долистал сам, попугай молчит.
 * При отключённой анимации просто сидит на форме.
 */
let audio: AudioContext | null = null;
let voice: Promise<AudioBuffer> | null = null;

/** Звук разрешён браузером только после нажатия, поэтому включаем его прямо в обработчике */
function prepareVoice() {
  try {
    audio = audio || new AudioContext();
    void audio.resume();
    const ctx = audio;
    voice = voice || fetch('/audio/parrot.mp3').then((r) => r.arrayBuffer()).then((b) => ctx.decodeAudioData(b));
    voice.catch(() => { voice = null; });
  } catch { /* без звука тоже всё работает */ }
}

function speak() {
  const ctx = audio;
  if (!ctx || !voice) return;
  voice.then((buffer) => {
    const source = ctx.createBufferSource();
    const gain = ctx.createGain();
    gain.gain.value = 0.5;
    source.buffer = buffer;
    source.connect(gain).connect(ctx.destination);
    source.start();
  }).catch(() => {});
}

export function FormParrot() {
  const perch = React.useRef<HTMLDivElement>(null);
  const bird = React.useRef<HTMLDivElement>(null);
  const [state, setState] = React.useState<'away' | 'flying' | 'landed'>('away');
  const [sent, setSent] = React.useState(false);

  React.useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let phase: 'away' | 'flying' | 'landed' = 'away';
    let frame = 0;
    let spoken = false;
    const set = (next: typeof phase) => { phase = next; setState(next); };
    const onSent = () => setSent(true);
    window.addEventListener('yd-lead', onSent);
    if (reduced) {
      set('landed');
      return () => window.removeEventListener('yd-lead', onSent);
    }

    new Image().src = '/images/parrot-fly.webp';
    const hero = document.querySelector<HTMLElement>('.yd-parrot');

    const fly = (fromHero: boolean) => {
      const spot = perch.current;
      if (!spot || phase !== 'away') return;
      set('flying');
      const width = window.innerWidth;
      const height = window.innerHeight;
      const h = hero?.getBoundingClientRect();
      const visible = fromHero && h && h.bottom > 60 && h.top < height;
      const x0 = visible ? h.left + h.width / 2 : width + 120;
      const y0 = visible ? h.top + h.height * 0.3 : -80;
      if (visible) hero!.style.visibility = 'hidden';
      const begin = performance.now();
      const time = fromHero ? 2000 : 1300;
      let x = x0;
      let y = y0;

      const step = (now: number) => {
        const t = Math.min(1, (now - begin) / time);
        const e = t * t * (3 - 2 * t);
        const r = spot.getBoundingClientRect();
        // Пока форма ниже экрана, держимся в видимой части
        const tx = r.left + r.width / 2;
        const ty = Math.min(Math.max(r.top + r.height * 0.55, -100), height * 0.72);
        const nx = x0 + (tx - x0) * e - Math.sin(t * Math.PI) * Math.min(160, width * 0.22);
        const ny = y0 + (ty - y0) * e + Math.sin(t * Math.PI * 2) * 26;
        const dive = -34 * Math.sin(Math.min(1, t * 1.15) * Math.PI) + 24 * Math.max(0, (t - 0.8) / 0.2);
        x = nx; y = ny;
        if (bird.current) bird.current.style.transform = `translate(${x}px, ${y}px) translate(-50%, -50%) rotate(${dive}deg)`;
        const arrived = Math.abs(r.top + r.height * 0.55 - ty) < 2;
        if (t < 1 || (!arrived && now - begin < 5000)) frame = requestAnimationFrame(step);
        else {
          set('landed');
          if (fromHero && !spoken) { spoken = true; speak(); }
          if (hero) hero.style.visibility = '';
        }
      };
      frame = requestAnimationFrame(step);
    };

    const onClick = (e: MouseEvent) => {
      const link = (e.target as Element | null)?.closest?.('a[href="#form"]');
      if (!link || e.ctrlKey || e.metaKey || e.shiftKey) return;
      e.preventDefault();
      if (phase === 'away') prepareVoice();
      fly(true);
      const card = document.querySelector('.yd-formcol');
      card?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      history.replaceState(null, '', '#form');
    };
    document.addEventListener('click', onClick);

    const seen = new IntersectionObserver((entries) => {
      if (entries.some((i) => i.isIntersecting)) fly(false);
    }, { threshold: 0.6 });
    if (perch.current) seen.observe(perch.current);

    return () => {
      cancelAnimationFrame(frame);
      seen.disconnect();
      document.removeEventListener('click', onClick);
      window.removeEventListener('yd-lead', onSent);
      if (hero) hero.style.visibility = '';
    };
  }, []);

  return (
    <>
      <div className={`yd-land yd-${state}`}>
        <div className="yd-say">
          {sent ? 'Заявка принята!' : 'Оставляйте заявку! Аудит бесплатно'}
          {!sent && <button type="button" className="yd-voice" onClick={() => { prepareVoice(); speak(); }}>Послушать</button>}
        </div>
        <div ref={perch} className="yd-perch">
          <picture>
            <source media="(prefers-reduced-motion: reduce)" srcSet="/images/parrot-sit.webp" />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/parrot-sit-anim.webp" width={211} height={295} alt="" loading="lazy" />
          </picture>
        </div>
      </div>
      {state === 'flying' && (
        <div ref={bird} className="yd-bird" aria-hidden="true">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/parrot-fly.webp" alt="" />
        </div>
      )}
    </>
  );
}
