import { LanguageCode } from '../../types';

export interface GalleryItemLocale {
  name: string;
  location: string;
  tag: string;
  description: string;
  gradient: string;
  imageProcessed: string;
  imageRaw: string;
}

export interface GalleryCategoryLocale {
  title: string;
  subtitle: string;
  stats: string;
  items: GalleryItemLocale[];
}

export interface ContentLocaleData {
  badge: string;
  title: string;
  titleAccent: string;
  subtitle: string;
  heroPlaceholder: string;
  btnGetFree: string;
  btnConsultation: string;
  stats: {
    photosCount: string;
    photosLabel: string;
    clientsCount: string;
    clientsLabel: string;
    speed: string;
    speedLabel: string;
    savings: string;
    savingsLabel: string;
  };
  galleryTitle: string;
  gallerySubtitle: string;
  galleryTabs: {
    restaurants: string;
    hotels: string;
    boutiques: string;
    beauty: string;
  };
  galleryData: {
    restaurants: GalleryCategoryLocale;
    hotels: GalleryCategoryLocale;
    boutiques: GalleryCategoryLocale;
    beauty: GalleryCategoryLocale;
  };
  viewMode: {
    processed: string;
    raw: string;
  };
  videoTitle: string;
  videoSubtitle: string;
  videoFormats: {
    avatarTab: string;
    atmosphereTab: string;
    avatarTitle: string;
    avatarDesc: string;
    atmosphereTitle: string;
    atmosphereDesc: string;
  };
  comparisonTitle: string;
  comparisonSubtitle: string;
  comparisonHeaders: {
    param: string;
    traditional: string;
    aiutante: string;
  };
  comparisonRows: {
    param: string;
    traditional: string;
    aiutante: string;
  }[];
  stepsTitle: string;
  stepsSubtitle: string;
  steps: {
    number: string;
    title: string;
    desc: string;
  }[];
  calculator: {
    badge: string;
    title: string;
    subtitle: string;
    postsCountLabel: string;
    currentCostLabel: string;
    agencyCostLabel: string;
    monthlySavingsLabel: string;
    yearlySavingsLabel: string;
    savedHoursLabel: string;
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

export const contentTranslations: Record<LanguageCode, ContentLocaleData> = {
  ru: {
    badge: 'ФОТО И ВИДЕО ДЛЯ СОЦСЕТЕЙ',
    title: 'Фото, Reels и видео для бизнеса — ',
    titleAccent: 'без фотографов и съемок',
    subtitle: 'Получайте профессиональный контент без лишних расходов от 1 500 € на съемочные дни и без долгих самостоятельных попыток. Делаем контент под ваш бизнес: блюда, интерьеры, товары.',
    heroPlaceholder: 'Ссылка на ваш Instagram / сайт...',
    btnGetFree: 'ПОЛУЧИТЬ 3 ФОТО БЕСПЛАТНО',
    btnConsultation: 'КОНСУЛЬТАЦИЯ ПО КОНТЕНТУ',
    stats: {
      photosCount: '30 000+',
      photosLabel: 'Созданных фото и Reels',
      clientsCount: '140+',
      clientsLabel: 'Заведений на подписке',
      speed: '48 часов',
      speedLabel: 'Срок полной выдачи',
      savings: '€ 1 500+',
      savingsLabel: 'Чистая экономия в месяц',
    },
    galleryTitle: 'Посмотрите примеры готовых генераций своими глазами',
    gallerySubtitle: 'Обычное фото на смартфон превращается в журнальную съемку для глянца: свет, сочность ингредиентов и премиальная глубина.',
    galleryTabs: {
      restaurants: 'Рестораны & Кафе',
      hotels: 'Отели & Виллы',
      boutiques: 'Бутики & Одежда',
      beauty: 'Beauty & SPA',
    },
    galleryData: {
      restaurants: {
        title: 'Рестораны и авторская кухня',
        subtitle: 'Фирменные блюда, авторская паста, римская пицца и винная карта',
        stats: '140+ ресторанов и кафе',
        items: [
          {
            name: 'Тальолини с белым трюфелем и пармезаном',
            location: 'Ресторан авторской кухни',
            tag: 'Гастрономия',
            description: 'Идеальный теплый студийный свет, микро-текстура пармезана и глубина резкости как в Michelin Guide.',
            gradient: 'from-amber-700/80 to-amber-950/90',
            imageProcessed: '/images/content/restaurant_tagliolini_studio.webp',
            imageRaw: '/images/content/restaurant_tagliolini_raw.webp',
          },
          {
            name: 'Фирменная римская пицца с прошутто',
            location: 'Городская траттория & пиццерия',
            tag: 'Food Styling',
            description: 'Хрустящий бортик, сочные томаты и свежий базилик без вызова фуд-стилиста.',
            gradient: 'from-rose-800/80 to-stone-950/90',
            imageProcessed: '/images/content/restaurant_pizza_studio.webp',
            imageRaw: '/images/content/restaurant_pizza_raw.webp',
          },
          {
            name: 'Винный погреб и дегустационный зал',
            location: 'Энотека & Винный бар',
            tag: 'Атмосфера',
            description: 'Премиальный полумрак, золотистые блики бокалов и ощущение уюта вечернего ужина.',
            gradient: 'from-purple-900/80 to-slate-950/90',
            imageProcessed: '/images/content/restaurant_wine_studio.webp',
            imageRaw: '/images/content/restaurant_wine_raw.webp',
          },
        ],
      },
      hotels: {
        title: 'Отели, загородные виллы и спа-комплексы',
        subtitle: 'Панорамные террасы, уютные спальни, рассветы над водой и интерьеры',
        stats: '60+ объектов гостеприимства',
        items: [
          {
            name: 'Терраса с панорамным видом на закате',
            location: 'Загородный спа-отель',
            tag: 'Luxury Hospitality',
            description: 'Кристально чистое небо, утреннее солнце, чашка кофе и водная гладь без монтажеров.',
            gradient: 'from-sky-700/80 to-blue-950/90',
            imageProcessed: '/images/content/hotel_terrace_studio.webp',
            imageRaw: '/images/content/hotel_terrace_raw.webp',
          },
          {
            name: 'Люкс с панорамной террасой на закате',
            location: 'Бутик-отель на озере',
            tag: 'Люкс & Интерьеры',
            description: 'Золотой час, естественные мягкие тени и атмосфера уединенного дорогого отдыха без видимого шума.',
            gradient: 'from-amber-800/80 to-stone-950/90',
            imageProcessed: '/images/content/hotel_suite_studio.webp',
            imageRaw: '/images/content/hotel_suite_raw.webp',
          },
          {
            name: 'Инфинити-бассейн с видом на горы',
            location: 'Спа-резорт в предгорьях',
            tag: 'Spa & Wellness',
            description: 'Идеальная гладь воды, блики солнца и премиальная цветокоррекция в стиле Architectural Digest.',
            gradient: 'from-orange-800/80 to-slate-950/90',
            imageProcessed: '/images/content/hotel_pool_studio.webp',
            imageRaw: '/images/content/hotel_pool_raw.webp',
          },
        ],
      },
      boutiques: {
        title: 'Модные бутики, обувь и шоурумы одежды',
        subtitle: 'Каталожные лукбуки, детализация тканей, аксессуары и обувь',
        stats: '90+ брендов одежды',
        items: [
          {
            name: 'Сумка из натуральной фактурной кожи',
            location: 'Шоурум авторских аксессуаров',
            tag: 'Кожгалантерея',
            description: 'Точная текстура кожи, аккуратный шов и мягкий градиентный фон подиума.',
            gradient: 'from-stone-700/80 to-stone-950/90',
            imageProcessed: '/images/content/boutique_bag_studio.webp',
            imageRaw: '/images/content/boutique_bag_raw.webp',
          },
          {
            name: 'Шелковое изумрудное платье на вилле',
            location: 'Итальянский модный дом',
            tag: 'Шелк & High Fashion',
            description: 'Структура шелка, пластика ткани в движении и естественная поза модели.',
            gradient: 'from-emerald-800/80 to-slate-950/90',
            imageProcessed: '/images/content/boutique_dress_studio.webp',
            imageRaw: '/images/content/boutique_dress_raw.webp',
          },
          {
            name: 'Классические мужские лоферы',
            location: 'Бутик мужской обуви',
            tag: 'Обувь & Flatlay',
            description: 'Журнальная раскладка (flatlay) с часами и ремнем для каталога и рекламы.',
            gradient: 'from-blue-900/80 to-slate-950/90',
            imageProcessed: '/images/content/boutique_loafers_studio.webp',
            imageRaw: '/images/content/boutique_loafers_raw.webp',
          },
        ],
      },
      beauty: {
        title: 'Салоны красоты, косметология и SPA',
        subtitle: 'Эстетика процедур, сияющая здоровая кожа и уходовая косметика',
        stats: '50+ премиум-салонов',
        items: [
          {
            name: 'Зона релаксации и SPA-процедур',
            location: 'SPA & Wellness клуб',
            tag: 'SPA & Релакс',
            description: 'Мягкий рассеянный свет, натуральный мрамор, свечи и ощущение премиального покоя.',
            gradient: 'from-teal-800/80 to-slate-950/90',
            imageProcessed: '/images/content/beauty_spa_studio.webp',
            imageRaw: '/images/content/beauty_spa_raw.webp',
          },
          {
            name: 'Уходовая спа-процедура для лица',
            location: 'Клиника эстетической медицины',
            tag: 'Skin Care & Spa',
            description: 'Безупречная естественная текстура кожи без эффекта пластиковой маски, мягкий рассеянный свет.',
            gradient: 'from-rose-800/80 to-rose-950/90',
            imageProcessed: '/images/content/beauty_clinic_studio.webp',
            imageRaw: '/images/content/beauty_clinic_raw.webp',
          },
          {
            name: 'Премиальный уход и укладка волос',
            location: 'Салон красоты & Студия стиля',
            tag: 'Hair Care & Style',
            description: 'Естественный блеск здоровых волос, динамика прядей и безупречная глубина цвета.',
            gradient: 'from-amber-800/80 to-slate-950/90',
            imageProcessed: '/images/content/beauty_hair_studio.webp',
            imageRaw: '/images/content/beauty_hair_raw.webp',
          },
        ],
      },
    },
    viewMode: {
      processed: 'AI Глянец (Готовый)',
      raw: 'Исходник с телефона',
    },
    videoTitle: 'Короткие видео, которые приводят гостей и клиентов из соцсетей',
    videoSubtitle: 'Никаких неловких съемок на камеру. Выбирайте формат: цифровой ведущий на чистом русском или атмосферные кадры вашего бизнеса.',
    videoFormats: {
      avatarTab: 'Цифровой AI-ведущий',
      atmosphereTab: 'Атмосферный 4K B-Roll',
      avatarTitle: 'Цифровой аватар без съемочной группы',
      avatarDesc: 'Идеальная дикция, профессиональный тон, 30+ языков и продающий сценарий без запинок.',
      atmosphereTitle: 'Кинематографичные фуд- и тревел-Reels',
      atmosphereDesc: 'Динамичный монтаж, макро-кадры, трендовая музыка и субтитры на вашем языке.',
    },
    comparisonTitle: 'Съемка, самостоятельно или с нами',
    comparisonSubtitle: 'Сравните сроки, стоимость и ваше участие.',
    comparisonHeaders: {
      param: 'Критерий',
      traditional: 'Съемки / Самостоятельно',
      aiutante: 'Aiutante AI',
    },
    comparisonRows: [
      { param: 'Стоимость месяца контента', traditional: 'От 1 500 € до 3 000 € (фотограф, модели, студия)', aiutante: 'Фиксированный пакет от 390 € без скрытых доплат' },
      { param: 'Сроки выдачи готового материала', traditional: '2–3 недели согласований и цветокоррекции', aiutante: 'Готовый пак за 48 часов прямо в облако' },
      { param: 'Затраты времени владельца бизнеса', traditional: '15–20 часов на организацию, брифы и съемки', aiutante: '0 часов: просто пришлите фото блюд/зала на телефон' },
      { param: 'Стиль', traditional: 'Зависит от настроения и техники фотографа', aiutante: 'Фирменный стиль и цвета вашего бренда' },
    ],
    stepsTitle: 'Как работает производство контента',
    stepsSubtitle: 'Всего 4 простых шага от исходных кадров со смартфона до готового контент-плана',
    steps: [
      { number: '01', title: 'Отправка исходников', desc: 'Вы присылаете фото блюд, интерьера или одежды, снятые на обычный смартфон.' },
      { number: '02', title: 'Генерация и постобработка', desc: 'Нейросети выставляют студийный свет, интерьер и антураж под контролем арт-директора.' },
      { number: '03', title: 'Монтаж видео и Reels', desc: 'Добавляем цифрового ведущего, накладываем субтитры, трендовый звук и хуки.' },
      { number: '04', title: 'Выгрузка готового архива', desc: 'Через 48 часов вы получаете структурированную папку с готовыми постами на месяц.' },
    ],
    calculator: {
      badge: 'КАЛЬКУЛЯТОР ЭКОНОМИИ',
      title: 'Сколько денег и времени вы сэкономите в месяц?',
      subtitle: 'Сравните ваши текущие расходы на контент с решением от Aiutante AI',
      postsCountLabel: 'Необходимое количество постов/Reels в месяц:',
      currentCostLabel: 'Текущие расходы на фотографов и SMM (€):',
      agencyCostLabel: 'Стоимость тарифа Aiutante AI:',
      monthlySavingsLabel: 'Чистая экономия в месяц:',
      yearlySavingsLabel: 'Экономия в год:',
      savedHoursLabel: 'Сэкономлено рабочих часов:',
      ctaBtn: 'ЗАФИКСИРОВАТЬ ТАРИФ И ПОЛУЧИТЬ 3 ТЕСТОВЫХ ФОТО',
    },
    faq: {
      badge: 'ВОПРОСЫ И ОТВЕТЫ',
      title: 'Часто задаваемые вопросы о контенте',
      subtitle: 'Все нюансы генерации, сохранения сходства блюд и прав на материалы',
      items: [
        { q: 'Будут ли блюда и интерьеры похожи на реальные?', a: 'Да. Мы используем технологию сохранения ключевых ориентиров (Product Geometry & Texture Control), поэтому форма подачи, ключевые ингредиенты и сервировка строго соответствуют вашему реальному меню.' },
        { q: 'Кому принадлежат авторские права на полученный контент?', a: 'Все права на созданные изображения и видеоролики полностью передаются вам без ограничений по срокам и площадкам использования.' },
        { q: 'Как быстро я получу первые тестовые примеры?', a: 'После отправки 1–2 фотографий вашего заведения мы бесплатно подготовим первые 3 глянцевых кадра в течение 24 часов.' },
      ],
    },
    cta: {
      badge: 'БЕСПЛАТНЫЙ ТЕСТ-ДРАЙВ',
      title: 'Хотите оценить качество для вашего заведения бесплатно?',
      subtitle: 'Пришлите 1–2 фото с телефона — мы бесплатно сделаем 3 журнальных кадра за 24 часа.',
      btn: 'ПОЛУЧИТЬ 3 ГОТОВЫХ ФОТО БЕСПЛАТНО',
    },
    modal: {
      title: 'ПОЛУЧИТЬ 3 ГОТОВЫХ ФОТО БЕСПЛАТНО',
      subtitle: 'Оставьте номер телефона — наш арт-директор свяжется с вами и примет фото для бесплатной тестовой обработки.',
    },
  },
  it: {
    badge: 'FOTO E VIDEO PER I SOCIAL',
    title: 'Foto professionali e video pronti per i tuoi social per un mese intero — ',
    titleAccent: 'senza fotografi né set di posa',
    subtitle: 'Ottieni contenuti di alta qualità senza spendere migliaia di euro in giornate di shooting e senza perdere ore in tentativi amatoriali. Creiamo contenuti unici per i tuoi obiettivi di vendita: piatti, interni e scenari che attraggono veri clienti.',
    heroPlaceholder: 'Link al tuo Instagram / sito web...',
    btnGetFree: 'RICEVI 3 FOTO GRATUITE',
    btnConsultation: 'CONSULENZA CONTENUTI',
    stats: {
      photosCount: '30 000+',
      photosLabel: 'Foto e Reels creati',
      clientsCount: '140+',
      clientsLabel: 'Brand e locali attivi',
      speed: '48 ore',
      speedLabel: 'Tempo di consegna',
      savings: '€ 1.500+',
      savingsLabel: 'Risparmio netto al mese',
    },
    galleryTitle: 'Guarda gli esempi di contenuti generati con i tuoi occhi',
    gallerySubtitle: 'Una semplice foto scattata con lo smartphone si trasforma in uno scatto da catalogo di moda o rivista patinata.',
    galleryTabs: {
      restaurants: 'Ristoranti & Bistrot',
      hotels: 'Hotel & Ville',
      boutiques: 'Boutique & Moda',
      beauty: 'Beauty & SPA',
    },
    galleryData: {
      restaurants: {
        title: 'Ristoranti e cucina d’autore',
        subtitle: 'Pasta fresca artigianale, pizza romana, cantina e piatti d’autore',
        stats: '140+ ristoranti e bistrot',
        items: [
          {
            name: 'Tagliolini al tartufo bianco e parmigiano',
            location: 'Ristorante di alta cucina',
            tag: 'Gastronomia',
            description: 'Luce calda da studio fotografico, texture del parmigiano e profondità di campo degna della Guida Michelin.',
            gradient: 'from-amber-700/80 to-amber-950/90',
            imageProcessed: '/images/content/restaurant_tagliolini_studio.webp',
            imageRaw: '/images/content/restaurant_tagliolini_raw.webp',
          },
          {
            name: 'Pizza romana alla pala con prosciutto',
            location: 'Trattoria tipica & Pizzeria',
            tag: 'Food Styling',
            description: 'Bordo croccante, pomodoro fresco e basilico naturale senza bisogno di costosi set gastronomici.',
            gradient: 'from-rose-800/80 to-stone-950/90',
            imageProcessed: '/images/content/restaurant_pizza_studio.webp',
            imageRaw: '/images/content/restaurant_pizza_raw.webp',
          },
          {
            name: 'Cantina storica e sala degustazione vini',
            location: 'Enoteca & Wine Bar',
            tag: 'Atmosfera',
            description: 'Penombra ricercata, riflessi dorati dei calici e un’intima atmosfera da cena serale.',
            gradient: 'from-purple-900/80 to-slate-950/90',
            imageProcessed: '/images/content/restaurant_wine_studio.webp',
            imageRaw: '/images/content/restaurant_wine_raw.webp',
          },
        ],
      },
      hotels: {
        title: 'Hotel, resort e dimore storiche',
        subtitle: 'Terrazze panoramiche, camere luminose, albe sull’acqua e ambientazioni ricercate',
        stats: '60+ strutture ricettive',
        items: [
          {
            name: 'Terrazza panoramica vista lago al tramonto',
            location: 'Boutique Hotel & Resort',
            tag: 'Luxury Hospitality',
            description: 'Cielo terso, luce calda del mattino, colazione con vista e atmosfera rilassante.',
            gradient: 'from-sky-700/80 to-blue-950/90',
            imageProcessed: '/images/content/hotel_terrace_studio.webp',
            imageRaw: '/images/content/hotel_terrace_raw.webp',
          },
          {
            name: 'Suite Deluxe con arredi di design',
            location: 'Dimora storica in centro',
            tag: 'Suite & Interior',
            description: 'Luce dorata naturale, ombre morbide e atmosfera di lusso riservato in alta risoluzione.',
            gradient: 'from-amber-800/80 to-stone-950/90',
            imageProcessed: '/images/content/hotel_suite_studio.webp',
            imageRaw: '/images/content/hotel_suite_raw.webp',
          },
          {
            name: 'Piscina a sfioro panoramica tra le colline',
            location: 'Resort & Spa',
            tag: 'Spa & Wellness',
            description: 'Superficie dell’acqua cristallina, riflessi del sole e color grading in stile Architectural Digest.',
            gradient: 'from-orange-800/80 to-slate-950/90',
            imageProcessed: '/images/content/hotel_pool_studio.webp',
            imageRaw: '/images/content/hotel_pool_raw.webp',
          },
        ],
      },
      boutiques: {
        title: 'Boutique di moda, calzature e accessori',
        subtitle: 'Lookbook esclusivi, dettagli sartoriali dei tessuti, borse e calzature',
        stats: '90+ brand di abbigliamento',
        items: [
          {
            name: 'Borsa in vera pelle lavorata a mano',
            location: 'Showroom accessori di lusso',
            tag: 'Pelletteria',
            description: 'Precisione assoluta nella resa della grana della pelle, cuciture perfette e sfondo da passerella.',
            gradient: 'from-stone-700/80 to-stone-950/90',
            imageProcessed: '/images/content/boutique_bag_studio.webp',
            imageRaw: '/images/content/boutique_bag_raw.webp',
          },
          {
            name: 'Abito in seta verde smeraldo in villa',
            location: 'Fashion house italiana',
            tag: 'Seta & Alta Moda',
            description: 'Fedeltà assoluta alla trama della seta, naturalezza della caduta del tessuto e posa elegante.',
            gradient: 'from-emerald-800/80 to-slate-950/90',
            imageProcessed: '/images/content/boutique_dress_studio.webp',
            imageRaw: '/images/content/boutique_dress_raw.webp',
          },
          {
            name: 'Mocassini classici da uomo in pelle',
            location: 'Boutique calzature artigianali',
            tag: 'Calzature & Flatlay',
            description: 'Composizione flatlay editoriale con orologio e cintura per catalogo ed e-commerce.',
            gradient: 'from-blue-900/80 to-slate-950/90',
            imageProcessed: '/images/content/boutique_loafers_studio.webp',
            imageRaw: '/images/content/boutique_loafers_raw.webp',
          },
        ],
      },
      beauty: {
        title: 'Saloni di bellezza, centri estetici e SPA',
        subtitle: 'Estetica dei trattamenti, pelle luminosa e cosmetica professionale',
        stats: '50+ saloni premium',
        items: [
          {
            name: 'Area relax e cabina trattamenti SPA',
            location: 'SPA & Wellness Club',
            tag: 'SPA & Relax',
            description: 'Illuminazione soffusa rilassante, marmo naturale, candele e sensazione di benessere esclusivo.',
            gradient: 'from-teal-800/80 to-slate-950/90',
            imageProcessed: '/images/content/beauty_spa_studio.webp',
            imageRaw: '/images/content/beauty_spa_raw.webp',
          },
          {
            name: 'Trattamento viso rigenerante in cabina SPA',
            location: 'Centro medico estetico',
            tag: 'Skin Care & Spa',
            description: 'Texture naturale della pelle radiosa senza effetto artefatto, illuminazione soffusa da spa di lusso.',
            gradient: 'from-rose-800/80 to-rose-950/90',
            imageProcessed: '/images/content/beauty_clinic_studio.webp',
            imageRaw: '/images/content/beauty_clinic_raw.webp',
          },
          {
            name: 'Piega e cura professionale dei capelli',
            location: 'Hair Salon & Style Studio',
            tag: 'Hair Care & Style',
            description: 'Brillantezza naturale dei capelli sani, movimento delle ciocche e tonalità ricca di riflessi.',
            gradient: 'from-amber-800/80 to-slate-950/90',
            imageProcessed: '/images/content/beauty_hair_studio.webp',
            imageRaw: '/images/content/beauty_hair_raw.webp',
          },
        ],
      },
    },
    viewMode: {
      processed: 'AI Editoriale (Finito)',
      raw: 'Foto da Smartphone',
    },
    videoTitle: 'Video brevi che attirano clienti dai social network',
    videoSubtitle: 'Nessun imbarazzo davanti alla telecamera: scegli tra avatar digitali parlanti o video d’atmosfera cinematici 4K.',
    videoFormats: {
      avatarTab: 'Speaker Digitale AI',
      atmosphereTab: 'B-Roll Cinematico 4K',
      avatarTitle: 'Avatar digitale senza troupe né set',
      avatarDesc: 'Dizione perfetta, tono professionale, oltre 30 lingue e script di vendita persuasivo senza intoppi.',
      atmosphereTitle: 'Reels emozionali per Food & Travel',
      atmosphereDesc: 'Montaggio dinamico, inquadrature macro, musica di tendenza e sottotitoli con conversione elevata.',
    },
    comparisonTitle: 'Perché la produzione tradizionale o amatoriale costa di più',
    comparisonSubtitle: 'Puoi spendere tempo e abbonamenti per ottenere immagini generiche. Noi realizziamo contenuti su misura per la tua identità di marca.',
    comparisonHeaders: {
      param: 'Criterio',
      traditional: 'Shooting tradizionale / Fai-da-te',
      aiutante: 'Aiutante AI',
    },
    comparisonRows: [
      { param: 'Costo mensile dei contenuti', traditional: 'Da 1.500 € a 3.000 € (fotografo, modelli, studio)', aiutante: 'Tariffa fissa da 390 € senza costi imprevisti' },
      { param: 'Tempi di consegna del materiale', traditional: '2–3 settimane tra scatti e post-produzione', aiutante: 'Archivio completo consegnato in 48 ore nel cloud' },
      { param: 'Tempo richiesto all’imprenditore', traditional: '15–20 ore per organizzare e seguire il set', aiutante: '0 ore: basta inviare le foto scattate con lo smartphone' },
      { param: 'Coerenza stilistica con il brand', traditional: 'Variabile in base all’ispirazione del fotografo', aiutante: 'Allineato ai colori e all’identità del tuo marchio' },
    ],
    stepsTitle: 'Come funziona la produzione',
    stepsSubtitle: 'Solo 4 semplici passaggi dalle foto con lo smartphone al piano editoriale completo',
    steps: [
      { number: '01', title: 'Invio degli scatti grezzi', desc: 'Inviate le foto di piatti, camere o capi scattate semplicemente con il cellulare.' },
      { number: '02', title: 'Generazione e post-produzione AI', desc: 'I nostri modelli AI creano luci da studio, ambientazioni e dettagli sotto la guida di art director.' },
      { number: '03', title: 'Editing Video e Reels', desc: 'Aggiungiamo speaker virtuali, sottotitoli accattivanti, musica trend e ganci virali.' },
      { number: '04', title: 'Consegna dell’archivio pronto', desc: 'In 48 ore ricevete una cartella organizzata con tutti i post e video per l’intero mese.' },
    ],
    calculator: {
      badge: 'CALCOLO RISPARMIO',
      title: 'Quanto tempo e denaro risparmierai ogni mese?',
      subtitle: 'Confronta i tuoi costi attuali con l’abbonamento ad Aiutante AI',
      postsCountLabel: 'Numero di post/Reels necessari al mese:',
      currentCostLabel: 'Spesa attuale per fotografi e agenzie SMM (€):',
      agencyCostLabel: 'Costo abbonamento Aiutante AI:',
      monthlySavingsLabel: 'Risparmio netto mensile:',
      yearlySavingsLabel: 'Risparmio annuo stimato:',
      savedHoursLabel: 'Ore di lavoro risparmiate:',
      ctaBtn: 'BLOCCA LA TARIFFA E RICEVI 3 FOTO TEST',
    },
    faq: {
      badge: 'DOMANDE E RISPOSTE',
      title: 'Domande frequenti sulla produzione contenuti',
      subtitle: 'Fedeltà dei piatti, diritti commerciali e tempi di consegna',
      items: [
        { q: 'I piatti generati saranno fedeli a quelli reali serviti?', a: 'Sì. Utilizziamo algoritmi di preservazione della geometria e degli ingredienti per garantire che la presentazione rispecchi fedelmente il vostro menù reale.' },
        { q: 'Di chi sono i diritti d’autore sui contenuti creati?', a: 'Tutti i diritti commerciali e d’uso sulle immagini e sui video vengono trasferiti integralmente alla vostra azienda senza limiti di tempo.' },
        { q: 'In quanto tempo riceverò i primi esempi gratuiti?', a: 'Dopo l’invio di 1–2 foto del vostro locale o dei vostri prodotti, prepariamo 3 scatti editoriali gratuiti entro 24 ore.' },
      ],
    },
    cta: {
      badge: 'PROVA GRATUITA',
      title: 'Vuoi testare la qualità per la tua attività senza impegno?',
      subtitle: 'Inviaci 1–2 foto scattate con il telefono: creeremo gratuitamente 3 immagini da copertina in 24 ore.',
      btn: 'RICEVI 3 FOTO GRATUITE',
    },
    modal: {
      title: 'RICEVI 3 FOTO EDITORIALI GRATIS',
      subtitle: 'Lascia il tuo numero: il nostro art director ti contatterà per ricevere le foto e preparare il test gratuito.',
    },
  },
  en: {
    badge: 'PHOTO AND VIDEO FOR SOCIAL MEDIA',
    title: 'Mouthwatering photos and ready-to-post videos for an entire month — ',
    titleAccent: 'without photo shoots or cameras',
    subtitle: 'Get high-end visual content without spending € 1,500+ on production shoot days or wasting countless hours on generic DIY tools. We engineer bespoke content tailored to your sales goals — authentic dishes, interiors, and scenarios that bring paying guests.',
    heroPlaceholder: 'Your Instagram / Website link...',
    btnGetFree: 'GET 3 FREE PHOTOS',
    btnConsultation: 'CONTENT STRATEGY CONSULTATION',
    stats: {
      photosCount: '30,000+',
      photosLabel: 'Photos & Reels generated',
      clientsCount: '140+',
      clientsLabel: 'Active subscribing brands',
      speed: '48 hours',
      speedLabel: 'Full delivery turnaround',
      savings: '€ 1,500+',
      savingsLabel: 'Net monthly savings',
    },
    galleryTitle: 'See the generated quality with your own eyes',
    gallerySubtitle: 'Ordinary smartphone snaps transform into magazine-worthy editorial assets: cinematic lighting, texture depth, and vibrant colors.',
    galleryTabs: {
      restaurants: 'Restaurants & Dining',
      hotels: 'Hotels & Villas',
      boutiques: 'Boutiques & Fashion',
      beauty: 'Beauty & Wellness',
    },
    galleryData: {
      restaurants: {
        title: 'Fine Dining & Signature Cuisine',
        subtitle: 'Artisan pasta, Roman pizza, wine cellars, and signature dishes',
        stats: '140+ restaurants & cafes',
        items: [
          {
            name: 'White Truffle & Aged Parmesan Tagliolini',
            location: 'Signature Fine Dining Restaurant',
            tag: 'Gastronomy',
            description: 'Warm studio lighting, micro-texture parmesan flakes, and Michelin Guide-level depth of field.',
            gradient: 'from-amber-700/80 to-amber-950/90',
            imageProcessed: '/images/content/restaurant_tagliolini_studio.webp',
            imageRaw: '/images/content/restaurant_tagliolini_raw.webp',
          },
          {
            name: 'Signature Roman Pizza with Prosciutto',
            location: 'Urban Trattoria & Pizzeria',
            tag: 'Food Styling',
            description: 'Crisp crust, juicy san marzano tomatoes, and fresh basil without calling a food stylist.',
            gradient: 'from-rose-800/80 to-stone-950/90',
            imageProcessed: '/images/content/restaurant_pizza_studio.webp',
            imageRaw: '/images/content/restaurant_pizza_raw.webp',
          },
          {
            name: 'Wine Cellar & Tasting Room',
            location: 'Enoteca & Wine Lounge',
            tag: 'Atmosphere',
            description: 'Refined evening ambient light, golden glass glints, and an inviting private dining mood.',
            gradient: 'from-purple-900/80 to-slate-950/90',
            imageProcessed: '/images/content/restaurant_wine_studio.webp',
            imageRaw: '/images/content/restaurant_wine_raw.webp',
          },
        ],
      },
      hotels: {
        title: 'Boutique Hotels, Country Villas & Luxury Resorts',
        subtitle: 'Panoramic terraces, sunlit suites, lakeside sunrises, and architectural details',
        stats: '60+ hospitality venues',
        items: [
          {
            name: 'Sunset Terrace with Panoramic Lake View',
            location: 'Lakeside Country Resort',
            tag: 'Luxury Hospitality',
            description: 'Crystal-clear sky, warm morning sunlight, breakfast with a view, and peaceful waters.',
            gradient: 'from-sky-700/80 to-blue-950/90',
            imageProcessed: '/images/content/hotel_terrace_studio.webp',
            imageRaw: '/images/content/hotel_terrace_raw.webp',
          },
          {
            name: 'Deluxe Suite with Designer Interior',
            location: 'Downtown Boutique Hotel',
            tag: 'Suite & Interior',
            description: 'Golden hour ambient light, soft natural shadows, and an aura of effortless, secluded luxury.',
            gradient: 'from-amber-800/80 to-stone-950/90',
            imageProcessed: '/images/content/hotel_suite_studio.webp',
            imageRaw: '/images/content/hotel_suite_raw.webp',
          },
          {
            name: 'Panoramic Infinity Pool with Mountain View',
            location: 'Alpine Wellness Resort',
            tag: 'Spa & Wellness',
            description: 'Pristine water reflections, crisp sunlight, and color grading inspired by Architectural Digest.',
            gradient: 'from-orange-800/80 to-slate-950/90',
            imageProcessed: '/images/content/hotel_pool_studio.webp',
            imageRaw: '/images/content/hotel_pool_raw.webp',
          },
        ],
      },
      boutiques: {
        title: 'Fashion Boutiques, Footwear & Accessories',
        subtitle: 'Editorial lookbooks, tactile fabric details, leather bags, and designer footwear',
        stats: '90+ fashion brands',
        items: [
          {
            name: 'Handcrafted Textured Leather Handbag',
            location: 'Designer Accessories Showroom',
            tag: 'Leather Goods',
            description: 'Precise leather grain texture, clean seams, and a soft runway gradient background.',
            gradient: 'from-stone-700/80 to-stone-950/90',
            imageProcessed: '/images/content/boutique_bag_studio.webp',
            imageRaw: '/images/content/boutique_bag_raw.webp',
          },
          {
            name: 'Silk Emerald Maxi Dress at Private Villa',
            location: 'Italian Fashion House',
            tag: 'Silk & High Fashion',
            description: '100% genuine silk weave texture, fluid fabric drape in motion, and natural model posture.',
            gradient: 'from-emerald-800/80 to-slate-950/90',
            imageProcessed: '/images/content/boutique_dress_studio.webp',
            imageRaw: '/images/content/boutique_dress_raw.webp',
          },
          {
            name: 'Classic Handcrafted Leather Men’s Loafers',
            location: 'Bespoke Men’s Footwear Boutique',
            tag: 'Footwear & Flatlay',
            description: 'Magazine flatlay styling with watch and belt for catalog and high-converting advertising.',
            gradient: 'from-blue-900/80 to-slate-950/90',
            imageProcessed: '/images/content/boutique_loafers_studio.webp',
            imageRaw: '/images/content/boutique_loafers_raw.webp',
          },
        ],
      },
      beauty: {
        title: 'Beauty Salons, Aesthetic Clinics & Spas',
        subtitle: 'Procedure aesthetics, radiant healthy skin, and luxury cosmetic care',
        stats: '50+ premium aesthetic clinics',
        items: [
          {
            name: 'Relaxation Lounge & Wellness Treatment Room',
            location: 'SPA & Wellness Club',
            tag: 'SPA & Relax',
            description: 'Soft soothing light, natural marble, aromatic candles, and an aura of premium serenity.',
            gradient: 'from-teal-800/80 to-slate-950/90',
            imageProcessed: '/images/content/beauty_spa_studio.webp',
            imageRaw: '/images/content/beauty_spa_raw.webp',
          },
          {
            name: 'Rejuvenating Botanical Facial Spa Treatment',
            location: 'Aesthetic Medicine Clinic',
            tag: 'Skin Care & Spa',
            description: 'Flawless, natural skin micro-texture without plastic artifacts, illuminated by soft spa lighting.',
            gradient: 'from-rose-800/80 to-rose-950/90',
            imageProcessed: '/images/content/beauty_clinic_studio.webp',
            imageRaw: '/images/content/beauty_clinic_raw.webp',
          },
          {
            name: 'Signature Hair Styling & Professional Care',
            location: 'Hair Salon & Style Studio',
            tag: 'Hair Care & Style',
            description: 'Natural radiant hair shine, fluid strand movement, and deep, vibrant color nuances.',
            gradient: 'from-amber-800/80 to-slate-950/90',
            imageProcessed: '/images/content/beauty_hair_studio.webp',
            imageRaw: '/images/content/beauty_hair_raw.webp',
          },
        ],
      },
    },
    viewMode: {
      processed: 'AI Editorial (Finished)',
      raw: 'Raw Smartphone Photo',
    },
    videoTitle: 'Short-form videos that convert social viewers into real customers',
    videoSubtitle: 'No awkward on-camera shoots. Choose your format: an AI talking avatar or cinematic 4K atmospheric b-roll.',
    videoFormats: {
      avatarTab: 'Digital AI Presenter',
      atmosphereTab: 'Atmospheric 4K B-Roll',
      avatarTitle: 'Digital AI Avatar Without Camera Crews',
      avatarDesc: 'Flawless diction, professional delivery in 30+ languages, and high-converting scripts.',
      atmosphereTitle: 'Cinematic Food & Travel Reels',
      atmosphereDesc: 'Dynamic editing, macro camera moves, trending audio, and subtitles driving over 25% follow rates.',
    },
    comparisonTitle: 'Why traditional shoots or DIY generation cost more',
    comparisonSubtitle: 'You can waste dozens of hours and thousands of euros on subscriptions to get generic images. We craft bespoke content strictly aligned with your brand goals.',
    comparisonHeaders: {
      param: 'Criteria',
      traditional: 'Traditional Shoots / DIY Tools',
      aiutante: 'Aiutante AI',
    },
    comparisonRows: [
      { param: 'Monthly content investment', traditional: '€ 1,500 to € 3,000 (photographer, models, studio)', aiutante: 'Fixed tier starting from € 390 with zero surprises' },
      { param: 'Turnaround delivery speed', traditional: '2–3 weeks of back-and-forth color grading', aiutante: 'Complete production batch delivered within 48 hours' },
      { param: 'Founder & manager time investment', traditional: '15–20 hours coordinating shoots and briefs', aiutante: '0 hours: just snap smartphone photos and upload' },
      { param: 'Brand aesthetic consistency', traditional: 'Subject to photographer style and equipment', aiutante: 'Adherence to your brand guidelines and color codes' },
    ],
    stepsTitle: 'How Our Content Production Works',
    stepsSubtitle: 'Just 4 streamlined steps from raw smartphone snaps to a ready monthly content package',
    steps: [
      { number: '01', title: 'Upload Raw Snaps', desc: 'Send simple smartphone photos of your dishes, rooms, or fashion items.' },
      { number: '02', title: 'AI Synthesis & Art Direction', desc: 'Neural engines apply studio lighting, high-end backdrops, and retouching under art director review.' },
      { number: '03', title: 'Video & Reels Editing', desc: 'We render digital avatars, trending audio hooks, captions, and motion typography.' },
      { number: '04', title: 'Download Cloud Bundle', desc: 'Within 48 hours, download an organized cloud folder with 30 days of published-ready assets.' },
    ],
    calculator: {
      badge: 'COST & TIME CALCULATOR',
      title: 'How much money and time will you save each month?',
      subtitle: 'Compare your current monthly content expenditure with Aiutante AI',
      postsCountLabel: 'Monthly Posts & Reels needed:',
      currentCostLabel: 'Current monthly spend on photographers and SMM (€ / $):',
      agencyCostLabel: 'Aiutante AI monthly subscription:',
      monthlySavingsLabel: 'Net monthly savings:',
      yearlySavingsLabel: 'Projected annual savings:',
      savedHoursLabel: 'Management hours saved:',
      ctaBtn: 'LOCK IN PRICING & GET 3 TEST PHOTOS',
    },
    faq: {
      badge: 'QUESTIONS & ANSWERS',
      title: 'Frequently Asked Questions on Content Production',
      subtitle: 'Dishes fidelity, commercial copyrights, and turnaround details',
      items: [
        { q: 'Will the dishes and interiors look identical to our real venue?', a: 'Yes. We employ Product Geometry & Texture Preservation technology so presentation style, ingredients, and garnishes precisely mirror your actual menu.' },
        { q: 'Who owns the commercial copyrights to the generated assets?', a: 'All commercial copyrights and usage licenses are transferred entirely to your company forever with zero restrictions.' },
        { q: 'How fast do we receive the first free test samples?', a: 'Once you upload 1–2 smartphone snaps of your dishes or venue, we deliver 3 free magazine-grade photos within 24 hours.' },
      ],
    },
    cta: {
      badge: 'FREE TEST DRIVE',
      title: 'Want to test the quality for your business for free?',
      subtitle: 'Send us 1–2 smartphone photos — we will craft 3 magazine-grade photos for free in 24 hours.',
      btn: 'GET 3 FREE PHOTOS NOW',
    },
    modal: {
      title: 'GET 3 FREE EDITORIAL PHOTOS',
      subtitle: 'Leave your phone number — our art director will contact you to receive your photos and prepare the free test.',
    },
  },
};
