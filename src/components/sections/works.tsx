'use client';

import * as React from 'react';
import Image from 'next/image';
import { useI18n } from '@/i18n';

const TEXT = {
  ru: {
    title: 'Наши работы',
    dress: { title: 'Платье: от фото товара до видео', text: 'Создали модель, надели на неё платье и сделали ролик на набережной. Без студии, съёмки и поездки.' },
    trousers: { title: 'Брюки из каталога в готовом образе', text: 'Взяли обычное фото товара и собрали образ для соцсетей и карточки. Цвет и крой брюк сохранили.' },
    clips: { title: 'Рекламные ролики', text: 'Парфюм, мода и косметика. Сюжет, персонажей, монтаж и звук сделали без съёмок.' },
    avatar: { title: 'Аватар и фотосессия по портрету', text: 'По обычному портрету сделали серию образов и говорящее видео. Ехать в студию и вставать перед камерой не нужно.' },
    cards: { title: 'Карточки и визуалы для товара', text: 'Инфографика для маркетплейса и атмосферные кадры для соцсетей.' },
    site: { title: 'Сайт под заявки', text: 'Лендинг для сервиса по вывозу советских вещей: тексты, дизайн, форма заявки.' },
    cap: { fashion: 'Мода, 20 секунд', portrait: 'Портрет', looks: 'Фотосессия', avatar: 'Говорящий аватар, 44 секунды', card: 'Карточка с инфографикой', scene: 'Кадр для соцсетей', hero: 'Первый экран', items: 'Блок с категориями', dress: '1. Фото товара', sheet: '2. Модель', look: '3. Образ', video: '4. Видео', cosmetics: 'Косметика, 16 секунд', perfume: 'Парфюм, 32 секунды', source: 'Фото товара', result: 'Готовый образ' },
  },
  it: {
    title: 'I nostri lavori',
    dress: { title: 'Abito: dalla foto prodotto al video', text: 'Abbiamo creato la modella, le abbiamo fatto indossare l’abito e realizzato un video sul lungomare. Senza studio, set o viaggi.' },
    trousers: { title: 'Pantaloni da catalogo in un look completo', text: 'Da una semplice foto prodotto a un look per social e scheda prodotto. Colore e taglio restano gli stessi.' },
    clips: { title: 'Video pubblicitari', text: 'Profumo, moda e cosmetica. Storia, personaggi, montaggio e audio senza riprese.' },
    avatar: { title: 'Avatar e servizio fotografico da un ritratto', text: 'Da un semplice ritratto abbiamo creato una serie di look e un video parlante. Niente studio, niente telecamera.' },
    cards: { title: 'Schede e immagini prodotto', text: 'Infografiche per i marketplace e scene d’atmosfera per i social.' },
    site: { title: 'Un sito per ricevere richieste', text: 'Landing page per un servizio di ritiro di oggetti sovietici: testi, design e modulo di contatto.' },
    cap: { fashion: 'Moda, 20 secondi', portrait: 'Ritratto', looks: 'Servizio fotografico', avatar: 'Avatar parlante, 44 secondi', card: 'Scheda con infografica', scene: 'Immagine per i social', hero: 'Prima schermata', items: 'Sezione categorie', dress: '1. Foto prodotto', sheet: '2. Modella', look: '3. Look', video: '4. Video', cosmetics: 'Cosmetici, 16 secondi', perfume: 'Profumo, 32 secondi', source: 'Foto prodotto', result: 'Look finito' },
  },
  en: {
    title: 'Our work',
    dress: { title: 'Dress: from product photo to video', text: 'We created the model, dressed her and made a seafront video. No studio, shoot or travel.' },
    trousers: { title: 'Catalogue trousers in a finished look', text: 'From a plain product photo to a look for social media and product pages. Colour and cut stay the same.' },
    clips: { title: 'Advertising videos', text: 'Perfume, fashion and cosmetics. Story, characters, editing and sound, with no filming.' },
    avatar: { title: 'Avatar and photo shoot from a portrait', text: 'From an ordinary portrait we made a series of looks and a talking video. No studio, no camera.' },
    cards: { title: 'Product cards and visuals', text: 'Infographics for marketplaces and atmospheric shots for social media.' },
    site: { title: 'A website that brings enquiries', text: 'Landing page for a Soviet-era item collection service: copy, design and enquiry form.' },
    cap: { fashion: 'Fashion, 20 seconds', portrait: 'Portrait', looks: 'Photo shoot', avatar: 'Talking avatar, 44 seconds', card: 'Infographic card', scene: 'Social media visual', hero: 'First screen', items: 'Categories section', dress: '1. Product photo', sheet: '2. Model', look: '3. Look', video: '4. Video', cosmetics: 'Cosmetics, 16 seconds', perfume: 'Perfume, 32 seconds', source: 'Product photo', result: 'Finished look' },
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
        <Title {...t.clips} />
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
          <Clip name="perfume-video" w={600} h={1066} caption={t.cap.perfume} />
          <Clip name="fashion-video" w={600} h={1066} caption={t.cap.fashion} />
          <Clip name="cosmetics-video" w={480} h={854} caption={t.cap.cosmetics} />
        </div>
      </div>

      <div className="mt-12 pt-10 border-t border-slate-200 space-y-6">
        <Title {...t.avatar} />
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6 items-start">
          <Shot src="/images/works/avatar-source.webp" w={307} h={474} caption={t.cap.portrait} />
          <Shot src="/images/works/avatar-looks.webp" w={1100} h={1467} caption={t.cap.looks} />
          <div className="col-span-2 md:col-span-1">
            <Clip name="avatar-video" w={600} h={800} caption={t.cap.avatar} />
          </div>
        </div>
      </div>

      <div className="mt-12 pt-10 border-t border-slate-200 space-y-6">
        <Title {...t.cards} />
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 items-start">
          <Shot src="/images/works/card-perfume.webp" w={800} h={1057} caption={t.cap.card} />
          <Shot src="/images/works/card-perfume-scene.webp" w={800} h={1056} caption={t.cap.scene} />
          <Shot src="/images/works/card-tea.webp" w={800} h={800} caption={t.cap.card} />
          <Shot src="/images/works/card-tea-scene.webp" w={800} h={800} caption={t.cap.scene} />
        </div>
      </div>

      <div className="mt-12 pt-10 border-t border-slate-200 space-y-6">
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
        <Title {...t.trousers} />
        <div className="grid gap-4 md:grid-cols-[1.4fr_1fr] md:gap-6 items-start">
          <Shot src="/images/works/trousers-source.webp" w={900} h={718} caption={t.cap.source} />
          <Shot src="/images/works/trousers-look.webp" w={800} h={1190} caption={t.cap.result} />
        </div>
      </div>

      <div className="mt-12 pt-10 border-t border-slate-200 space-y-6">
        <Title {...t.site} />
        <div className="grid md:grid-cols-2 gap-4 md:gap-6 items-start">
          <Shot src="/images/works/site-hero.webp" w={985} h={722} caption={t.cap.hero} />
          <Shot src="/images/works/site-items.webp" w={985} h={680} caption={t.cap.items} />
        </div>
      </div>
    </section>
  );
}
