'use client';

import * as React from 'react';

/**
 * Попугай летит к форме: по нажатию на любую кнопку с #form или когда человек сам долистал до формы.
 * Экран без нажатия не двигает. Голос звучит один раз и только после нажатия, если человек долистал сам, попугай молчит.
 * При отключённой анимации просто сидит на форме.
 */
let audio: AudioContext | null = null;
let voice: Promise<AudioBuffer> | null = null;
let talk: Promise<Blob> | null = null;

/** Звук разрешён браузером только после нажатия, поэтому включаем его прямо в обработчике */
function prepareVoice() {
  try {
    audio = audio || new AudioContext();
    void audio.resume();
    const ctx = audio;
    voice = voice || fetch('/audio/parrot.mp3').then((r) => r.arrayBuffer()).then((b) => ctx.decodeAudioData(b));
    voice.catch(() => { voice = null; });
    talk = talk || fetch('/images/parrot-talk.webp').then((r) => r.blob());
    talk.catch(() => { talk = null; });
  } catch { /* без звука тоже всё работает */ }
}

/** Голос и движение клюва стартуют вместе. Новая ссылка каждый раз нужна, чтобы анимация шла с начала */
async function speak(show: (src: string | null) => void) {
  const ctx = audio;
  if (!ctx || !voice) return;
  try {
    const [buffer, blob] = await Promise.all([voice, talk]);
    const source = ctx.createBufferSource();
    const gain = ctx.createGain();
    gain.gain.value = 0.5;
    source.buffer = buffer;
    source.connect(gain).connect(ctx.destination);
    if (blob) {
      const url = URL.createObjectURL(blob);
      const image = new Image();
      image.src = url;
      await image.decode().catch(() => {});
      show(url);
      window.setTimeout(() => { show(null); URL.revokeObjectURL(url); }, buffer.duration * 1000 + 250);
    }
    source.start();
  } catch { /* без звука тоже всё работает */ }
}

/** Лёгкое перо, которое отстаёт от попугая и плавно падает */
function dropFeather(x: number, y: number, index: number) {
  const img = document.createElement('img');
  img.src = index % 2 ? '/images/feather-blue.webp' : '/images/feather-red.webp';
  img.alt = '';
  img.className = 'yd-feather';
  document.body.appendChild(img);
  const side = index % 2 ? 1 : -1;
  const at = (dx: number, dy: number, deg: number) => `translate(${x + dx}px, ${y + dy}px) rotate(${deg}deg)`;
  img.animate(
    [
      { transform: at(0, 0, 60 * side), opacity: 0 },
      { transform: at(26 * side, 40, 100 * side), opacity: 0.95, offset: 0.2 },
      { transform: at(-18 * side, 110, 50 * side), opacity: 0.9, offset: 0.55 },
      { transform: at(22 * side, 190, 110 * side), opacity: 0 },
    ],
    { duration: 1900 + index * 120, easing: 'ease-in-out' }
  ).onfinish = () => img.remove();
}

export function FormParrot() {
  const perch = React.useRef<HTMLDivElement>(null);
  const bird = React.useRef<HTMLDivElement>(null);
  const [state, setState] = React.useState<'away' | 'flying' | 'landed'>('away');
  const [sent, setSent] = React.useState(false);
  const [talking, setTalking] = React.useState<string | null>(null);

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
      let feathers = 0;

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
        if (feathers < 6 && t > 0.08 + feathers * 0.13) dropFeather(x + 50, y, feathers++);
        const arrived = Math.abs(r.top + r.height * 0.55 - ty) < 2;
        if (t < 1 || (!arrived && now - begin < 5000)) frame = requestAnimationFrame(step);
        else {
          set('landed');
          if (fromHero && !spoken) { spoken = true; void speak(setTalking); }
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
          {!sent && <button type="button" className="yd-voice" disabled={Boolean(talking)} onClick={() => { prepareVoice(); void speak(setTalking); }}>Послушать</button>}
        </div>
        <div ref={perch} className="yd-perch">
          <picture>
            <source media="(prefers-reduced-motion: reduce)" srcSet="/images/parrot-sit.webp" />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/parrot-sit-anim.webp" width={211} height={295} alt="" loading="lazy" style={{ visibility: talking ? 'hidden' : undefined }} />
          </picture>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          {talking && <img src={talking} width={211} height={295} alt="" className="yd-talk" />}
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
