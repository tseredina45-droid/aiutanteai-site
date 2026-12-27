'use client';

import * as React from 'react';
import Image from 'next/image';
import { useI18n } from '@/i18n';

const TEXT = {
  ru: {
    title: 'Наши работы',
    dress: { title: 'Платье: от фото товара до видео', text: 'Создали модель, надели на неё платье и сделали ролик на набережной. Без студии, съёмки и поездки.' },
    trousers: { title: 'Брюки из каталога в готовом образе', text: 'Взяли обычное фото товара и собрали образ для соцсетей и карточки. Цвет и крой брюк сохранили.' },
    clips: { title: 'Концепт-ролики для брендов', text: 'Для румян на входе было одно фото товара. Для парфюма придумали героя, пустыню и золотого льва. Сюжет, персонажи, монтаж и звук сделали без съёмок.' },
    cap: { dress: '1. Фото товара', sheet: '2. Модель', look: '3. Образ', video: '4. Видео', cosmetics: 'Косметика, 16 секунд', perfume: 'Парфюм, 32 секунды', source: 'Фото товара', result: 'Готовый образ' },
  },
  it: {
    title: 'I nostri lavori',
    dress: { title: 'Abito: dalla foto prodotto al video', text: 'Abbiamo creato la modella, le abbiamo fatto indossare l’abito e realizzato un video sul lungomare. Senza studio, set o viaggi.' },
    trousers: { title: 'Pantaloni da catalogo in un look completo', text: 'Da una semplice foto prodotto a un look per social e scheda prodotto. Colore e taglio restano gli stessi.' },
    clips: { title: 'Video concept per brand', text: 'Per il blush siamo partiti da una sola foto. Per il profumo abbiamo ideato il protagonista, il deserto e il leone d’oro. Storia, personaggi, montaggio e audio senza riprese.' },
    cap: { dress: '1. Foto prodotto', sheet: '2. Modella', look: '3. Look', video: '4. Video', cosmetics: 'Cosmetici, 16 secondi', perfume: 'Profumo, 32 secondi', source: 'Foto prodotto', result: 'Look finito' },
  },
  en: {
    title: 'Our work',
    dress: { title: 'Dress: from product photo to video', text: 'We created the model, dressed her and made a seafront video. No studio, shoot or travel.' },
    trousers: { title: 'Catalogue trousers in a finished look', text: 'From a plain product photo to a look for social media and product pages. Colour and cut stay the same.' },
    clips: { title: 'Concept videos for brands', text: 'For the blush we started with a single photo. For the perfume we invented the hero, the desert and the golden lion. Story, characters, editing and sound, with no filming.' },
    cap: { dress: '1. Product photo', sheet: '2. Model', look: '3. Look', video: '4. Video', cosmetics: 'Cosmetics, 16 seconds', perfume: 'Perfume, 32 seconds', source: 'Product photo', result: 'Finished look' },
  },
};

function Title({ title, text }: { title: string; text: string }) {
  return (
    <div>
      <h3 className="text-xl sm:text-2xl font-extrabold text-[#03103b]">{title}</h3>
      <p className="mt-2 text-base text-slate-600 max-w-2xl">{text}</p>
    </div>
  );
}

const captionClass = 'mt-2 text-sm font-semibold text-[#03103b]';

function Shot({ src, w, h, caption }: { src: string; w: number; h: number; caption: string }) {
  return (
    <figure>
      <Image src={src} width={w} height={h} alt={caption} sizes="(max-width: 768px) 50vw, 420px" className="w-full h-auto rounded-xl" />
      <figcaption className={captionClass}>{caption}</figcaption>
    </figure>
  );
}

function Clip({ name, w, h, caption }: { name: string; w: number; h: number; caption: string }) {
  return (
    <figure>
      <video controls playsInline preload="none" poster={`/images/works/${name}.webp`} width={w} height={h} className="w-full h-auto rounded-xl bg-slate-100" aria-label={caption}>
        <source src={`/images/works/${name}.mp4`} type="video/mp4" />
      </video>
      <figcaption className={captionClass}>{caption}</figcaption>
    </figure>
  );
}

/** Примеры работ на главной */
export function WorksSection() {
  const { language } = useI18n();
  const t = TEXT[language];

  return (
    <section id="works" className="w-full bg-white rounded-3xl border border-slate-200 p-5 sm:p-10 md:p-12 shadow-sm scroll-mt-24">
      <h2 className="text-2xl sm:text-4xl font-black text-[#03103b]">{t.title}</h2>

      <div className="mt-8 space-y-6">
        <Title {...t.dress} />
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
          <Shot src="/images/works/dress-source.webp" w={640} h={960} caption={t.cap.dress} />
          <Shot src="/images/works/model.webp" w={640} h={960} caption={t.cap.sheet} />
          <div className="col-span-2 md:col-span-1">
            <Shot src="/images/works/dress-look.webp" w={800} h={1200} caption={t.cap.look} />
          </div>
        </div>
        <Clip name="dress-video" w={1280} h={720} caption={t.cap.video} />
      </div>

      <div className="mt-12 pt-10 border-t border-slate-200 space-y-6">
        <Title {...t.clips} />
        <div className="grid gap-6 sm:grid-cols-2 max-w-3xl">
          <Clip name="perfume-video" w={600} h={1066} caption={t.cap.perfume} />
          <Clip name="cosmetics-video" w={480} h={854} caption={t.cap.cosmetics} />
        </div>
      </div>

      <div className="mt-12 pt-10 border-t border-slate-200 space-y-6">
        <Title {...t.trousers} />
        <div className="grid gap-4 md:grid-cols-[1.4fr_1fr] md:gap-6 items-start">
          <Shot src="/images/works/trousers-source.webp" w={900} h={718} caption={t.cap.source} />
          <Shot src="/images/works/trousers-look.webp" w={800} h={1190} caption={t.cap.result} />
        </div>
      </div>
    </section>
  );
}
