import { LanguageCode } from '../../types';

export interface TryOnShowcaseItemLocale {
  title: string;
  category: string;
  location: string;
  beforeDesc: string;
  afterDesc: string;
  fabricDetails: string;
  processingTime: string;
  beforeImage: string;
  afterImage: string;
  tag: string;
}

export interface ModelTypeLocale {
  id: string;
  name: string;
  desc: string;
}

export interface ModelSizeLocale {
  id: string;
  label: string;
  desc: string;
}

export interface LocationLocale {
  id: string;
  name: string;
}

export interface TryOnLocaleData {
  badge: string;
  title: string;
  titleAccent: string;
  subtitle: string;
  btnTryFree: string;
  btnSlider: string;
  sliderTitle: string;
  sliderSubtitle: string;
  sliderBadgeBefore: string;
  sliderBadgeAfter: string;
  sliderInstruction: string;
  showcaseItems: TryOnShowcaseItemLocale[];
  modelTypes: ModelTypeLocale[];
  modelSizes: ModelSizeLocale[];
  locations: LocationLocale[];
  configTitle: string;
  configSubtitle: string;
  configStep1: string;
  configStep2: string;
  configStep3: string;
  configResultBadge: string;
  configResultTitle: string;
  configResultDesc: string;
  configBtn: string;
  whyTitle: string;
  whySubtitle: string;
  whyCards: {
    title: string;
    desc: string;
    metric: string;
  }[];
  calc: {
    badge: string;
    title: string;
    subtitle: string;
    monthlySalesLabel: string;
    avgOrderLabel: string;
    returnRateLabel: string;
    reducedReturnsLabel: string;
    monthlySavingsLabel: string;
    yearlySavingsLabel: string;
    ctaBtn: string;
  };
  faq: {
    badge: string;
    title: string;
    subtitle: string;
    items: { q: string; a: string }[];
  };
  cta: {
    badge: string;
    title: string;
    subtitle: string;
    btn: string;
  };
  modal: {
    title: string;
    subtitle: string;
  };
}

export const tryOnTranslations: Record<LanguageCode, TryOnLocaleData> = {
  ru: {
    badge: 'ВИРТУАЛЬНАЯ ПРИМЕРКА • FASHION AI',
    title: 'Виртуальная примерка одежды AI: из фото на вешалке в глянцевый лукбук с ',
    titleAccent: 'топ-моделью от 24 часов',
    subtitle: 'Пришла новая коллекция? Крупные бренды тратят на создание каталога от 1 500 до 3 500 €. С Aiutante AI вы получаете индивидуальный лукбук уровня премиального глянца прямо со смартфона, подчеркивающий уникальность вашей коллекции и сохраняющий текстуру ткани, крой, пуговицы и цвет.',
    btnTryFree: 'ПРИМЕРИТЬ 1 ВЕЩЬ ИЗ ВАШЕГО БУТИКА БЕСПЛАТНО',
    btnSlider: 'ПОПРОБОВАТЬ ПОЛЗУНОК «ДО / ПОСЛЕ»',
    sliderTitle: 'Попробуйте ползунок: от вешалки до подиума за 1 движение',
    sliderSubtitle: 'Двигайте ползунок влево и вправо, чтобы увидеть разницу между любительским фото на смартфон в зале и глянцевым кадром топ-модели.',
    sliderBadgeBefore: 'ДО: ВЕШАЛКА В ЗАЛЕ',
    sliderBadgeAfter: 'ПОСЛЕ: ГЛЯНЦЕВЫЙ ЛУКБУК AI',
    sliderInstruction: 'Тяните ползунок вправо и влево для сравнения',
    showcaseItems: [
      {
        title: 'Шелковое платье миди',
        category: 'Haute Couture',
        location: 'Загородная терраса спа-отеля',
        beforeDesc: 'Снимок шелкового платья на вешалке в торговом зале при комнатном освещении',
        afterDesc: 'Элегантная модель на залитой солнцем террасе с панорамным видом',
        fabricDetails: '100% натуральный шелк цвета айвори, драпировка и благородный перелив ткани',
        processingTime: 'от 24 часов',
        beforeImage: '/images/try-on/dress1.webp',
        afterImage: '/images/try-on/dress2.webp',
        tag: 'Шелк & Терраса',
      },
      {
        title: 'Кашемировое пальто оверсайз',
        category: 'Премиум верхняя одежда',
        location: 'Стильный центр города (Street-style)',
        beforeDesc: 'Фото пальто на вешалке в магазине с мобильного телефона без профессионального света',
        afterDesc: 'Street-style топ-модель в динамике в атмосфере современного мегаполиса',
        fabricDetails: 'Плотный премиальный кашемир кэмел, широкий воротник, безупречная посадка',
        processingTime: 'от 24 часов',
        beforeImage: '/images/try-on/palto1.webp',
        afterImage: '/images/try-on/palto2.webp',
        tag: 'Кашемир & Street',
      },
      {
        title: 'Костюм-двойка из шерсти super 130s',
        category: 'Деловая коллекция',
        location: 'Интерьерная фотостудия / Палаццо',
        beforeDesc: 'Костюм на стойке в шоуруме при базовом флуоресцентном освещении',
        afterDesc: 'Топ-модель в лучах полуденного солнца у колоннады в интерьере',
        fabricDetails: 'Тончайшая шерсть Super 130s, выверенные лацканы и идеальная геометрия стрелок',
        processingTime: 'от 24 часов',
        beforeImage: '/images/try-on/kostume1.webp',
        afterImage: '/images/try-on/kostume2.webp',
        tag: 'Шерсть & Студия',
      },
    ],
    modelTypes: [
      { id: 'slavic', name: 'Славянский / Восточноевропейский', desc: 'Естественная мягкая красота, выразительные черты лица' },
      { id: 'european', name: 'Классический европейский', desc: 'Универсальный утонченный типаж для глянцевых каталогов' },
      { id: 'scandinavian', name: 'Скандинавский', desc: 'Светлые волосы, благородный холодный минимализм' },
    ],
    modelSizes: [
      { id: 'xs_s', label: 'XS — S (40–42)', desc: 'Подиумный стандарт' },
      { id: 'm', label: 'M (44–46)', desc: 'Классическая фигура' },
      { id: 'plus', label: 'Plus-size L/XL (48–52)', desc: 'Естественные женственные формы' },
    ],
    locations: [
      { id: 'street', name: 'Улицы города (Street-style)' },
      { id: 'nature', name: 'Загородная терраса и природа' },
      { id: 'palazzo', name: 'Интерьерная студия & Палаццо' },
      { id: 'studio', name: 'Стильный подиум (High Fashion)' },
    ],
    configTitle: 'Выберите типаж модели и локацию под ваш бренд',
    configSubtitle: 'Настройте параметры виртуальной фотосессии: от размера и типажа топ-модели до стильных локаций.',
    configStep1: '1. Типаж внешности модели:',
    configStep2: '2. Размер одежды модели:',
    configStep3: '3. Локация и антураж съемки:',
    configResultBadge: 'КОНФИГУРАЦИЯ СЪЕМКИ СФОРМИРОВАНА',
    configResultTitle: 'Готовая концепция виртуальной примерки',
    configResultDesc: 'Мы сгенерируем для ваших вещей именно такой визуальный ряд с сохранением кроя и фактуры ткани.',
    configBtn: 'ПРИМЕНИТЬ НАСТРОЙКИ К ВАШИМ ВЕЩАМ БЕСПЛАТНО',
    whyTitle: 'Как виртуальная примерка окупается в первую же неделю',
    whySubtitle: 'Покупательницы покупают глазами. Когда они видят вещь на красивой фигуре в движении — сомнения исчезают.',
    whyCards: [
      {
        title: 'Рост конверсии в покупку',
        desc: 'Продажи онлайн и в мессенджерах вырастают в среднем на 35–40% за счет наглядности посадки.',
        metric: '+38% к продажам',
      },
      {
        title: 'Не только фото, но и видео в движении',
        desc: 'Надеваем на модель как отдельную вещь, так и полный комплект (total look). Генерируем живое видео, где модель демонстрирует вещь в походке и динамике.',
        metric: 'Фото + Видео в динамике',
      },
      {
        title: 'Снижение процента возвратов',
        desc: 'Покупатель точно видит длину, драпировку и поведение ткани на реальной фигуре как на фото, так и на видео.',
        metric: '-45% возвратов',
      },
      {
        title: 'Экономия на фотосессиях и видеосъемках',
        desc: 'Не нужно оплачивать гонорары моделей (от 300 €), видеооператоров, аренду студий и работу стилистов.',
        metric: 'До 2 500 € экономии',
      },
    ],
    calc: {
      badge: 'КАЛЬКУЛЯТОР СОКРАЩЕНИЯ ВОЗВРАТОВ',
      title: 'Сколько денег сохраняет бутик благодаря наглядной примерке',
      subtitle: 'Рассчитайте сокращение логистических издержек и сохраненную прибыль от снижения возвратов',
      monthlySalesLabel: 'Продаж вещей в месяц:',
      avgOrderLabel: 'Средняя цена одной вещи (€):',
      returnRateLabel: 'Текущий процент возвратов (%):',
      reducedReturnsLabel: 'Сокращение возвратов с примеркой AI:',
      monthlySavingsLabel: 'Сохраненный оборот в месяц:',
      yearlySavingsLabel: 'Сохраненная выручка в год:',
      ctaBtn: 'ПОЛУЧИТЬ БЕСПЛАТНУЮ ПРИМЕРКУ 1 ВЕЩИ',
    },
    faq: {
      badge: 'ВОПРОСЫ И ОТВЕТЫ',
      title: 'Часто задаваемые вопросы о виртуальной примерке',
      subtitle: 'Все о технологии, сохранении кроя и требованиях к исходным фотографиям',
      items: [
        { q: 'Можно ли примерить сразу комплект вещей или только один предмет?', a: 'Да! Вы можете надеть на виртуальную топ-модель как отдельную вещь (платье, пальто, пиджак), так и сформировать полный комплект (total look): верх, низ, обувь и аксессуары.' },
        { q: 'Создаете ли вы видеоролики с демонстрацией одежды в движении?', a: 'Да, помимо статичных журнальных фотоснимков высокого разрешения мы генерируем видеодемонстрацию: топ-модель идет, поворачивается и демонстрирует вещь в естественной динамике ткани.' },
        { q: 'Как гарантируется, что цвет ткани и пуговицы не исказятся?', a: 'Мы сверяем каждый кадр с исходным фото: крой, цвет, рисунок и фурнитуру. Если есть расхождение, переделываем.' },
        { q: 'Какие фото одежды нужно предоставить?', a: 'Достаточно качественного снимка вещи на вешалке или манекене при хорошем дневном свете без сильных теней и заломов.' },
        { q: 'Сколько времени занимает примерка коллекции?', a: 'Тестовая вещь готова в течение 24 часов. Полная коллекция из 20–40 артикулов выдается в течение 48–72 часов.' },
      ],
    },
    cta: {
      badge: 'БЕСПЛАТНЫЙ ТЕСТ',
      title: 'Примерьте 1 вещь из вашей новой коллекции прямо сейчас',
      subtitle: 'Пришлите фото вещи на вешалке в WhatsApp или Telegram — мы бесплатно вернем вам журнальный лукбук с топ-моделью за 24 часа.',
      btn: 'ПРИМЕРИТЬ 1 ВЕЩЬ БЕСПЛАТНО',
    },
    modal: {
      title: 'БЕСПЛАТНАЯ ПРИМЕРКА 1 ВЕЩИ',
      subtitle: 'Оставьте номер телефона — наш арт-директор свяжется с вами, примет фото вещи и подготовит лукбук.',
    },
  },
  it: {
    badge: 'FASHION AI PER BOUTIQUE E SHOWROOM',
    title: 'Fotografa il capo sulla gruccia con il telefono e ottieni uno scatto da rivista con ',
    titleAccent: 'top model in 24 ore',
    subtitle: 'È arrivata la nuova collezione? I grandi brand spendono da 1.500 a 3.500 € per un lookbook. Con Aiutante AI crei lookbook esclusivi direttamente dal tuo smartphone, esaltando la bellezza dei capi e preservando trama del tessuto, taglio, bottoni e colori.',
    btnTryFree: 'PROVA GRATIS 1 CAPO DELLA TUA BOUTIQUE',
    btnSlider: 'PROVA IL CURSORE «PRIMA / DOPO»',
    sliderTitle: 'Trascina il cursore: dalla gruccia alla passerella in 1 secondo',
    sliderSubtitle: 'Muovi il cursore per vedere il confronto tra la foto amatoriale in negozio e il lookbook professionale da rivista.',
    sliderBadgeBefore: 'PRIMA: GRUCCIA IN NEGOZIO',
    sliderBadgeAfter: 'DOPO: LOOKBOOK EDITORIALE AI',
    sliderInstruction: 'Trascina il cursore a destra e sinistra per il confronto',
    showcaseItems: [
      {
        title: 'Abito midi in pura seta',
        category: 'Haute Couture',
        location: 'Terrazza vista lago di un resort spa',
        beforeDesc: 'Foto del capo su gruccia nel punto vendita con illuminazione ambiente standard',
        afterDesc: 'Modella sofisticata su terrazza baciata dal sole con vista panoramica',
        fabricDetails: '100% pura seta avorio naturale, drappeggio fluido e lucentezza naturale del tessuto',
        processingTime: 'da 24 ore',
        beforeImage: '/images/try-on/dress1.webp',
        afterImage: '/images/try-on/dress2.webp',
        tag: 'Seta & Terrazza',
      },
      {
        title: 'Cappotto oversize in cashmere',
        category: 'Capispalla di lusso',
        location: 'Centro città elegante (Street-style)',
        beforeDesc: 'Foto su appendino scattata con cellulare senza luci da studio fotografico',
        afterDesc: 'Top model street-style in movimento nell’atmosfera di una metropoli contemporanea',
        fabricDetails: 'Cashmere pettinato color cammello, revers strutturato e caduta perfetta',
        processingTime: 'da 24 ore',
        beforeImage: '/images/try-on/palto1.webp',
        afterImage: '/images/try-on/palto2.webp',
        tag: 'Cashmere & Street',
      },
      {
        title: 'Tailleur pantalone in lana super 130s',
        category: 'Collezione Business & Cerimonia',
        location: 'Palazzo storico / Studio d’arte',
        beforeDesc: 'Completo su stand in showroom sotto luci fluorescenti di base',
        afterDesc: 'Modella illuminata dalla luce pomeridiana tra le arcate di un palazzo d’epoca',
        fabricDetails: 'Lana finissima Super 130s, finiture sartoriali e perfetta geometria delle pieghe',
        processingTime: 'da 24 ore',
        beforeImage: '/images/try-on/kostume1.webp',
        afterImage: '/images/try-on/kostume2.webp',
        tag: 'Lana & Studio',
      },
    ],
    modelTypes: [
      { id: 'slavic', name: 'Est-europeo / Fisionomia dolce', desc: 'Bellezza naturale e tratti delicati ed espressivi' },
      { id: 'european', name: 'Classico europeo', desc: 'Tipologia raffinata e versatile ideale per cataloghi moda internazionali' },
      { id: 'scandinavian', name: 'Scandinavo / Minimal', desc: 'Tratti nordici, capelli chiari ed eleganza sobria' },
    ],
    modelSizes: [
      { id: 'xs_s', label: 'XS — S (38–40)', desc: 'Standard da passerella' },
      { id: 'm', label: 'M (42–44)', desc: 'Fisicità classica ed equilibrata' },
      { id: 'plus', label: 'Curvy / Plus-size (46–50)', desc: 'Forme femminili armoniose e naturali' },
    ],
    locations: [
      { id: 'street', name: 'Vie del centro (Street-style)' },
      { id: 'nature', name: 'Terrazza panoramica e giardini' },
      { id: 'palazzo', name: 'Palazzo storico & Interior Studio' },
      { id: 'studio', name: 'Passerella High Fashion' },
    ],
    configTitle: 'Scegli la fisionomia della modella e la location per il tuo brand',
    configSubtitle: 'Personalizza i parametri del servizio fotografico: taglia, tipologia di modella e ambientazione (street-style, villa, studio).',
    configStep1: '1. Tipologia di modella:',
    configStep2: '2. Taglia del capo indossato:',
    configStep3: '3. Location e atmosfera:',
    configResultBadge: 'SETUP FOTOGRAFICO CONFIGURATO',
    configResultTitle: 'Concept di prova virtuale pronto',
    configResultDesc: 'Genereremo per i vostri capi esattamente questa resa visiva con preservazione di tessuti e dettagli sartoriali.',
    configBtn: 'APPLICA QUESTA CONFIGURAZIONE GRATIS',
    whyTitle: 'Come la prova virtuale si ripaga già dalla prima settimana',
    whySubtitle: 'I clienti acquistano con gli occhi. Quando vedono il capo indossato da una modella elegante in movimento, ogni dubbio svanisce.',
    whyCards: [
      {
        title: 'Aumento delle conversioni',
        desc: 'Le vendite online e su WhatsApp crescono mediamente del 35–40% grazie alla resa visiva impeccabile.',
        metric: '+38% vendite',
      },
      {
        title: 'Abbattimento dei resi',
        desc: 'La cliente valuta con precisione vestibilità, proporzioni e caduta reale del tessuto prima dell’acquisto.',
        metric: '-45% di resi',
      },
      {
        title: 'Risparmio sui servizi fotografici',
        desc: 'Zero costi per ingaggio modelle (da 300 €), noleggio location, truccatori e post-produzione.',
        metric: 'Fino a 2.500 € risparmiati',
      },
    ],
    calc: {
      badge: 'CALCOLATORE RIDUZIONE RESI',
      title: 'Quanto fatturato preserva la tua boutique con la prova virtuale',
      subtitle: 'Calcola il risparmio sui costi di spedizione e la marginalità recuperata grazie alla riduzione dei resi',
      monthlySalesLabel: 'Capi venduti al mese:',
      avgOrderLabel: 'Prezzo medio per capo (€):',
      returnRateLabel: 'Percentuale attuale di resi (%):',
      reducedReturnsLabel: 'Resi stimati con Prova Virtuale AI:',
      monthlySavingsLabel: 'Fatturato mensile recuperato:',
      yearlySavingsLabel: 'Margine preservato all’anno:',
      ctaBtn: 'RICHIEDI LA PROVA GRATUITA DI 1 CAPO',
    },
    faq: {
      badge: 'DOMANDE E RISPOSTE',
      title: 'Domande frequenti sulla prova virtuale',
      subtitle: 'Tutto sulla fedeltà dei tessuti, bottoni e requisiti delle foto fornite',
      items: [
        { q: 'Come si garantisce che i colori e i bottoni non vengano alterati?', a: 'Confrontiamo ogni immagine con la foto originale: taglio, colore, fantasia e dettagli. Se qualcosa non corrisponde, la rifacciamo.' },
        { q: 'Quali foto dei capi dobbiamo inviare?', a: 'È sufficiente una foto nitida del capo su gruccia o manichino scattata con luce naturale senza ombre marcate o pieghe eccessive.' },
        { q: 'In quanto tempo viene elaborata una collezione?', a: 'Il capo di prova viene consegnato entro 24 ore. Un intero catalogo di 20–40 capi viene completato in 48–72 ore.' },
      ],
    },
    cta: {
      badge: 'PROVA GRATUITA',
      title: 'Prova 1 capo della tua nuova collezione adesso',
      subtitle: 'Invia una foto su gruccia su WhatsApp o Telegram: ti invieremo gratuitamente un lookbook da rivista in 24 ore.',
      btn: 'PROVA 1 CAPO GRATIS',
    },
    modal: {
      title: 'PROVA GRATUITA DI 1 CAPO',
      subtitle: 'Lascia il tuo numero: il nostro art director ti contatterà per ricevere la foto del capo e preparare il lookbook.',
    },
  },
  en: {
    badge: 'FASHION AI FOR BOUTIQUES & SHOWROOMS',
    title: 'Snap a smartphone photo of a dress on a hanger — get a magazine lookbook with ',
    titleAccent: 'top models in 24 hours',
    subtitle: 'New collection arrived? Traditional lookbook shoots cost luxury brands between € 1,500 and € 3,500. With Aiutante AI, transform simple smartphone snaps into magazine-grade editorial fashion assets that preserve fabric weave, cut, buttons, and color accuracy.',
    btnTryFree: 'TRY 1 GARMENT FROM YOUR BOUTIQUE FOR FREE',
    btnSlider: 'TRY «BEFORE / AFTER» SLIDER',
    sliderTitle: 'Experience the slider: from hanger to runway in 1 second',
    sliderSubtitle: 'Drag the slider left and right to witness the transformation from a raw in-store phone snap to a glossy top-model lookbook.',
    sliderBadgeBefore: 'BEFORE: IN-STORE HANGER',
    sliderBadgeAfter: 'AFTER: EDITORIAL AI LOOKBOOK',
    sliderInstruction: 'Drag the slider left and right for direct comparison',
    showcaseItems: [
      {
        title: 'Silk Midi Dress',
        category: 'Haute Couture',
        location: 'Lakeside Resort Spa Terrace',
        beforeDesc: 'Raw photo of silk dress on hanger in retail showroom under basic ambient lighting',
        afterDesc: 'Sophisticated fashion model on a sunlit terrace with panoramic lakeside view',
        fabricDetails: '100% natural ivory silk, fluid drape, and noble fabric sheen',
        processingTime: 'from 24 hours',
        beforeImage: '/images/try-on/dress1.webp',
        afterImage: '/images/try-on/dress2.webp',
        tag: 'Silk & Terrace',
      },
      {
        title: 'Oversized Cashmere Coat',
        category: 'Luxury Outerwear',
        location: 'Downtown Street-style Metropole',
        beforeDesc: 'Hanger snap on smartphone in store without professional studio flashes',
        afterDesc: 'Street-style top model in natural stride amidst modern architectural elegance',
        fabricDetails: 'Dense camel cashmere, structured wide lapels, and tailored silhouette',
        processingTime: 'from 24 hours',
        beforeImage: '/images/try-on/palto1.webp',
        afterImage: '/images/try-on/palto2.webp',
        tag: 'Cashmere & Street',
      },
      {
        title: 'Two-Piece Wool Suit Super 130s',
        category: 'Tailored Business Collection',
        location: 'Historic Palazzo / Architectural Studio',
        beforeDesc: 'Suit hung on boutique rack under standard showroom fluorescent lighting',
        afterDesc: 'Fashion model framed by afternoon sunlight alongside historic colonnades',
        fabricDetails: 'Ultra-fine Super 130s wool, sharp lapels, and crisp trouser creases',
        processingTime: 'from 24 hours',
        beforeImage: '/images/try-on/kostume1.webp',
        afterImage: '/images/try-on/kostume2.webp',
        tag: 'Wool & Studio',
      },
    ],
    modelTypes: [
      { id: 'slavic', name: 'Eastern European / Soft Elegance', desc: 'Natural beauty and delicate, expressive facial features' },
      { id: 'european', name: 'Classic European Editorial', desc: 'Sophisticated versatile aesthetic tailored for international luxury catalogs' },
      { id: 'scandinavian', name: 'Scandinavian Minimalist', desc: 'Blonde, refined Nordic minimalism and cool tones' },
    ],
    modelSizes: [
      { id: 'xs_s', label: 'XS — S (US 2–4 / EU 34–36)', desc: 'Runway model standard' },
      { id: 'm', label: 'M (US 6–8 / EU 38–40)', desc: 'Balanced classic figure' },
      { id: 'plus', label: 'Plus-size L/XL (US 10–14 / EU 42–46)', desc: 'Harmonious feminine curves' },
    ],
    locations: [
      { id: 'street', name: 'Metropolitan Street-style' },
      { id: 'nature', name: 'Countryside Villa & Terrace' },
      { id: 'palazzo', name: 'Historic Palazzo & Interior Studio' },
      { id: 'studio', name: 'High Fashion Runway Stage' },
    ],
    configTitle: 'Select model phenotype and photoshoot environment to fit your brand DNA',
    configSubtitle: 'Customize your virtual photoshoot: from top model body proportions to curated architectural locations.',
    configStep1: '1. Model Phenotype:',
    configStep2: '2. Garment Size on Model:',
    configStep3: '3. Photoshoot Location & Ambience:',
    configResultBadge: 'SHOOT CONCEPT CONFIGURED',
    configResultTitle: 'Tailored Virtual Lookbook Concept',
    configResultDesc: 'We synthesize this exact visual identity for your collection while preserving fabric texture and garment cut.',
    configBtn: 'APPLY CONFIGURATION TO YOUR GARMENTS FREE',
    whyTitle: 'How virtual try-on pays for itself in the first week',
    whySubtitle: 'Fashion buyers shop with their eyes. When they see garments worn gracefully in motion, purchasing hesitation disappears.',
    whyCards: [
      {
        title: 'Conversion Rate Lift',
        desc: 'Online and messenger checkout conversions surge by 35–40% thanks to true-to-life fit visualization.',
        metric: '+38% sales lift',
      },
      {
        title: 'Return Rate Reduction',
        desc: 'Shoppers accurately assess length, drape, and proportion on human body before ordering.',
        metric: '-45% returns',
      },
      {
        title: 'Photoshoot Budget Savings',
        desc: 'Eliminate booking fees for models (from € 300), studio rental, stylists, and post-production delays.',
        metric: 'Up to € 2,500 saved',
      },
    ],
    calc: {
      badge: 'RETURN REDUCTION CALCULATOR',
      title: 'How much revenue your boutique preserves with virtual try-on',
      subtitle: 'Calculate saved logistics shipping costs and retained sales margin from reduced return rates',
      monthlySalesLabel: 'Garments sold per month:',
      avgOrderLabel: 'Average item price (€ / $):',
      returnRateLabel: 'Current return rate (%):',
      reducedReturnsLabel: 'Estimated return rate with AI Try-On:',
      monthlySavingsLabel: 'Preserved monthly turnover:',
      yearlySavingsLabel: 'Annual retained profit:',
      ctaBtn: 'GET FREE TRIAL TRY-ON FOR 1 GARMENT',
    },
    faq: {
      badge: 'QUESTIONS & ANSWERS',
      title: 'Frequently Asked Questions on Virtual Try-On',
      subtitle: 'Fabric texture fidelity, button preservation, and photo requirements',
      items: [
        { q: 'How do you guarantee that fabric colors and buttons remain exact?', a: 'We compare every image with the original photo: cut, color, pattern and details. If something does not match, we redo it.' },
        { q: 'What photo quality is required for input garments?', a: 'A clear smartphone photo of the garment on a hanger or mannequin under natural daylight without harsh deep shadows or heavy creases is ideal.' },
        { q: 'How fast can a full seasonal collection be processed?', a: 'A single test garment is delivered within 24 hours. A full collection of 20–40 SKUs is delivered in 48–72 hours.' },
      ],
    },
    cta: {
      badge: 'FREE TRIAL',
      title: 'Try on 1 garment from your new collection right now',
      subtitle: 'Send a smartphone hanger photo via WhatsApp or Telegram — we will deliver a top-model magazine lookbook in 24 hours.',
      btn: 'TRY 1 GARMENT FOR FREE',
    },
    modal: {
      title: 'FREE TRIAL TRY-ON FOR 1 GARMENT',
      subtitle: 'Leave your phone number — our art director will contact you to receive your garment photo and prepare the lookbook.',
    },
  },
};
