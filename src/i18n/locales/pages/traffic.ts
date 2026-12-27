import { LanguageCode } from '../../types';

export interface AdChannelLocale {
  id: string;
  name: string;
  shortDesc: string;
  badge: string;
  platforms: string[];
  forWhom: string;
  pros: string[];
  mockupType: 'search' | 'maps' | 'video' | 'social';
  mockupData: {
    query?: string;
    source: string;
    title: string;
    desc: string;
    metrics: { label: string; value: string }[];
  };
}

export interface BusinessPresetLocale {
  id: string;
  name: string;
  recommendedMix: string;
  budgetRange: string;
  expectedEffect: string;
  rationale: string;
}

export interface TrafficLocaleData {
  badge: string;
  title: string;
  titleAccent: string;
  subtitle: string;
  btnSelect: string;
  btnCalculate: string;
  benefits: {
    budget: { title: string; desc: string };
    maps: { title: string; desc: string };
    search: { title: string; desc: string };
    tv: { title: string; desc: string };
  };
  strategyTitle: string;
  strategySubtitle: string;
  channelsTitle: string;
  channelsSubtitle: string;
  channels: AdChannelLocale[];
  presets: BusinessPresetLocale[];
  presetsTitle: string;
  presetsSubtitle: string;
  calc: {
    badge: string;
    title: string;
    subtitle: string;
    budgetLabel: string;
    avgCheckLabel: string;
    clicksLabel: string;
    callsLabel: string;
    clientsLabel: string;
    revenueLabel: string;
    roiLabel: string;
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

export const trafficTranslations: Record<LanguageCode, TrafficLocaleData> = {
  ru: {
    badge: 'РЕКЛАМА: ЯНДЕКС • GOOGLE • КАРТЫ • СОЦСЕТИ',
    title: 'Реклама в поиске, на картах и в соцсетях ',
    titleAccent: 'под ваш бизнес и бюджет',
    subtitle: 'Анализируем вашу нишу, локацию и целевую аудиторию, подбираем подходящий вид рекламы: Яндекс Директ, Google Ads, Яндекс Бизнес, Google Business Profile, Яндекс Карты, Google Maps, баннеры, видео на YouTube, реклама на Smart TV, в мессенджерах и соцсетях.',
    btnSelect: 'ПОДОБРАТЬ ВИД РЕКЛАМЫ',
    btnCalculate: 'ПОЛУЧИТЬ РАСЧЕТ И МЕДИАПЛАН',
    benefits: {
      budget: {
        title: 'Подбор под бюджет',
        desc: 'Выбираем только те площадки, которые подходят вашему бизнесу.',
      },
      maps: {
        title: 'Карты & Гео-бизнес',
        desc: 'Яндекс Бизнес, Google Maps и навигаторы для клиентов поблизости.',
      },
      search: {
        title: 'Поиск: Яндекс & Google',
        desc: 'Показываем рекламу тем, кто уже ищет вашу услугу.',
      },
      tv: {
        title: 'ТВ, YouTube & Соцсети',
        desc: 'Баннеры, видео и реклама в мессенджерах для масштабной узнаваемости бренда.',
      },
    },
    strategyTitle: 'Как мы подбираем рекламу',
    strategySubtitle: 'Каждому бизнесу нужен свой рекламный микс. Универсальных решений нет: то, что идеально для ресторана, не сработает для оптовой компании.',
    channelsTitle: 'Виды рекламы',
    channelsSubtitle: 'Переключайте каналы, чтобы увидеть, как выглядит реклама, для кого она работает лучше всего.',
    channels: [
      {
        id: 'search',
        name: 'Поиск: Яндекс Директ & Google Ads',
        shortDesc: 'Показ рекламы в топ-3 выдачи в момент, когда клиент уже ищет решение',
        badge: 'Горячий спрос',
        platforms: ['Яндекс Директ', 'Google Ads', 'Поисковые партнеры'],
        forWhom: 'Срочные услуги, аренда, рестораны, клиники, B2B с явным спросом',
        pros: [
          'Горячие клиенты с готовым бюджетом и намерением заказать сейчас',
          'Оплата только за реальный переход целевого клиента',
          'Гибкая настройка минус-слов и гео-таргетинга до нужной улицы',
        ],
        mockupType: 'search',
        mockupData: {
          query: 'аренда катера с капитаном бронирование',
          source: 'yandex.ru / google.com • Реклама',
          title: 'Аренда катеров и яхт • От 90 €/час • Бронь онлайн',
          desc: 'Премиальный флот на реке и водохранилище. Удобное бронирование онлайн в 1 клик. Капитан или самостоятельное управление. Топливо включено.',
          metrics: [
            { label: 'Конверсия в звонок', value: '16.8%' },
            { label: 'Окупаемость ROAS', value: '540%' },
            { label: 'Стоимость клика', value: 'от 0.45 €' },
          ],
        },
      },
      {
        id: 'geo-maps',
        name: 'Яндекс Бизнес, Google Business & Карты',
        shortDesc: 'Приоритетное размещение в Яндекс Картах, Google Maps и локальной выдаче',
        badge: 'Локальные продажи',
        platforms: ['Яндекс Бизнес', 'Google Business Profile', 'Яндекс Карты', 'Google Maps'],
        forWhom: 'Рестораны, отели, салоны красоты, клиники, бутики, автосервисы',
        pros: [
          'Зеленая/синяя брендированная метка на карте и приоритет в поиске рядом',
          'Оформление карточки: акции, витрина товаров, бронь, отзывы 5.0★',
          'Маршруты и звонки прямо из навигатора от жителей и гостей поблизости',
        ],
        mockupType: 'maps',
        mockupData: {
          query: 'ресторан традиционной кухни рядом со мной',
          source: 'Яндекс Карты / Google Maps • Премиум профиль',
          title: 'Ресторан «Панорама» ★★★★★ (4.9 • 420 отзывов)',
          desc: 'Авторская кухня, терраса с красивым видом, удобное онлайн-бронирование столиков. Скидка 10% на первый визит.',
          metrics: [
            { label: 'Построение маршрутов', value: '+320 / мес' },
            { label: 'Прямые звонки с карт', value: '185 вызовов' },
            { label: 'Рост охвата района', value: '+240%' },
          ],
        },
      },
      {
        id: 'media-tv',
        name: 'YouTube, Баннеры (РСЯ/КМС) & Smart TV',
        shortDesc: 'Масштабный визуальный охват аудитории на больших экранах и видеохостингах',
        badge: 'Охват & Узнаваемость',
        platforms: ['YouTube Ads', 'Баннеры РСЯ и КМС', 'Smart TV / Connected TV'],
        forWhom: 'Недвижимость, премиум-бренды, туризм, мероприятия, e-commerce',
        pros: [
          'Реклама на экранах ТВ и YouTube',
          'Интерактивные QR-коды и баннеры для мгновенного перехода с экрана ТВ на сайт',
          'Догоняющий ретаргетинг: возвращаем тех, кто посещал ваш сайт',
        ],
        mockupType: 'video',
        mockupData: {
          query: 'Smart TV & YouTube Video Placement',
          source: 'YouTube / Smart TV Interactive Banner',
          title: 'Премиальный загородный отдых • Резиденции & Спа',
          desc: 'Полноэкранный видеоролик в 4K с интерактивным QR-кодом для мгновенного получения каталога в WhatsApp.',
          metrics: [
            { label: 'Досмотры видеоролика', value: '78%' },
            { label: 'Переходы по QR-коду', value: '6.4%' },
            { label: 'Охват аудитории', value: '150k+ зрителей' },
          ],
        },
      },
      {
        id: 'social-messengers',
        name: 'Мессенджеры & Соцсети (Telegram, Meta, VK)',
        shortDesc: 'Таргетинг, реклама в Telegram-каналах и перевод клиентов сразу в диалог',
        badge: 'Прямой контакт',
        platforms: ['Telegram Ads & Каналы', 'WhatsApp Click-to-Chat', 'Instagram / VK'],
        forWhom: 'Экспертные услуги, образование, розница, бутики одежды, сервисы доставки',
        pros: [
          'Мгновенный перевод клика в диалог с AI-продавцом в WhatsApp или Telegram',
          'Точечный таргетинг по интересам, геолокации и подпискам на конкурентов',
          'Автоматический прогрев и дожим лидов до оплаты внутри мессенджера',
        ],
        mockupType: 'social',
        mockupData: {
          query: 'Telegram Ads & Social Traffic Stream',
          source: 'Telegram Channel Post / Click-to-WhatsApp',
          title: 'Новая коллекция со скидкой 20% + Виртуальная примерка',
          desc: 'Оцените примерку одежды прямо в Telegram и оформите экспресс-доставку в ваш город.',
          metrics: [
            { label: 'Цена начатого диалога', value: 'от 0.60 €' },
            { label: 'Конверсия чата в заказ', value: '28.5%' },
            { label: 'Время первого ответа', value: '1–2 сек' },
          ],
        },
      },
    ],
    presetsTitle: 'Готовые стратегии под популярные направления',
    presetsSubtitle: 'Посмотрите, какой набор инструментов дает наивысшую отдачу в вашей отрасли',
    presets: [
      {
        id: 'horeca',
        name: 'Рестораны & Отели',
        recommendedMix: 'Яндекс Бизнес + Google Maps + Поиск по гео-запросам',
        budgetRange: 'от 500 € в мес',
        expectedEffect: '180–350 броней столиков и номеров в месяц',
        rationale: 'Для заведений 70% трафика дают гео-карты и горячий локальный поиск гостей поблизости.',
      },
      {
        id: 'services',
        name: 'Услуги, Клиники & Аренда',
        recommendedMix: 'Яндекс Директ / Google Ads + Telegram + Сверхбыстрый сайт',
        budgetRange: 'от 700 € в мес',
        expectedEffect: '90–160 горячих звонков и записей на прием',
        rationale: 'Срочный коммерческий спрос с высокой конверсией клика в звонок на скоростном сайте.',
      },
      {
        id: 'retail',
        name: 'Бутики & E-commerce',
        recommendedMix: 'Соцсети + Мессенджеры + Баннеры РСЯ/КМС + YouTube',
        budgetRange: 'от 800 € в мес',
        expectedEffect: '150–400 оформленных покупок и примерок',
        rationale: 'Визуальный контакт с товаром, примерка в мессенджере и возврат через умный ретаргетинг.',
      },
      {
        id: 'premium',
        name: 'Премиум & Недвижимость',
        recommendedMix: 'Smart TV + YouTube + Поиск VIP-запросов + Гео-продвижение',
        budgetRange: 'от 1 500 € в мес',
        expectedEffect: '25–50 квалифицированных заявок с высоким чеком',
        rationale: 'Формирование доверия через масштабные экраны ТВ, видеопрезентации и снайперский поиск.',
      },
    ],
    calc: {
      badge: 'РАСЧЕТ ОКУПАЕМОСТИ',
      title: 'Оцените отдачу от рекламы для вашего бюджета',
      subtitle: 'Задайте ежемесячный бюджет и средний чек сделки. Мы рассчитаем ориентировочный объем переходов, звонков и чистую выручку.',
      budgetLabel: 'Рекламный бюджет в месяц (€):',
      avgCheckLabel: 'Средний чек заказа (€):',
      clicksLabel: 'Прогнозируемый объем целевых кликов:',
      callsLabel: 'Прогноз звонков и обращений в чат (16% CR):',
      clientsLabel: 'Ожидаемое количество клиентов (45% закрытие):',
      revenueLabel: 'Прогнозируемая выручка от рекламы:',
      roiLabel: 'Коэффициент возврата на рекламу (ROAS):',
      ctaBtn: 'ЗАФИКСИРОВАТЬ РАСЧЕТ И ЗАПУСТИТЬ ТЕСТ',
    },
    faq: {
      badge: 'ВОПРОСЫ И ОТВЕТЫ',
      title: 'Часто задаваемые вопросы по рекламе',
      subtitle: 'Все, что нужно знать о подборе каналов и запуске рекламных кампаний',
      items: [
        { q: 'Какой минимальный бюджет нужен для старта?', a: 'Для локального бизнеса рекомендуемый тестовый бюджет начинается от 400–600 € в месяц. Это позволяет получить статистически значимый объем заявок за первые 10–14 дней.' },
        { q: 'Как быстро пойдут первые заявки после запуска?', a: 'В поисковой рекламе (Google/Яндекс) и мессенджерах первые обращения начинают поступать в течение 24–48 часов с момента прохождения модерации.' },
        { q: 'Как контролируется качество и стоимость лида (CPL)?', a: 'Мы настраиваем сквозную аналитику, UTM-метки и коллтрекинг. Вы видите точную стоимость каждого звонка и заявки в личном кабинете.' },
        { q: 'Нужен ли мне новый сайт для запуска трафика?', a: 'Мы проводим аудит текущего сайта. При необходимости бесплатно адаптируем скоростной продающий мобильный лендинг с конверсией от 15%.' },
      ],
    },
    cta: {
      badge: 'БЕСПЛАТНЫЙ МЕДИАПЛАН',
      title: 'Получите персональный подбор каналов трафика за 24 часа',
      subtitle: 'Оставьте номер телефона — проведем аудит конкурентов в вашей нише и подготовим расчет прогноза лидов.',
      btn: 'ПОЛУЧИТЬ МЕДИАПЛАН И РАСЧЕТ БЕСПЛАТНО',
    },
    modal: {
      title: 'ПОДБОР РЕКЛАМЫ ПОД ВАШ БЮДЖЕТ',
      subtitle: 'Оставьте номер телефона — эксперт по рекламе свяжется с вами и подготовит индивидуальный медиаплан.',
    },
  },
  it: {
    badge: 'GOOGLE ADS • MAPS • BANNER • YOUTUBE • SMART TV • SOCIAL',
    title: 'Selezioniamo e lanciamo campagne pubblicitarie efficaci ',
    titleAccent: 'su misura per il tuo business e budget',
    subtitle: 'Nessun budget sprecato. Analizziamo nicchia, geolocalizzazione e target per attivare i canali più redditizi: Google Ads, Google Business Profile, Google Maps, YouTube, Smart TV e campagne social direct-to-chat su WhatsApp e Instagram.',
    btnSelect: 'SCEGLI IL CANALE PUBBLICITARIO',
    btnCalculate: 'RICEVI IL MEDIA PLAN',
    benefits: {
      budget: {
        title: 'Ottimizzazione del budget',
        desc: 'Selezioniamo solo i canali con il massimo ritorno sull’investimento.',
      },
      maps: {
        title: 'Maps & Local Business',
        desc: 'TOP su Google Maps e navigatori per attirare clienti nelle vicinanze.',
      },
      search: {
        title: 'Ricerca Google Ads',
        desc: 'Intercettazione immediata della domanda calda con parole chiave commerciali.',
      },
      tv: {
        title: 'Smart TV, YouTube & Social',
        desc: 'Banner, video 4K e annunci direct-to-chat per la massima notorietà.',
      },
    },
    strategyTitle: 'Come identifichiamo la strategia più profittevole per te',
    strategySubtitle: 'Ogni attività richiede il proprio marketing mix: ciò che funziona per un ristorante è diverso da una società B2B.',
    channelsTitle: 'Tutti i canali pubblicitari in un unico sistema gestito',
    channelsSubtitle: 'Esplora i diversi canali per scoprire come appaiono gli annunci, per chi sono ideali e quali metriche di resa generano.',
    channels: [
      {
        id: 'search',
        name: 'Ricerca: Google Ads (Search & Shopping)',
        shortDesc: 'Mostra i tuoi annunci nei primi 3 risultati di ricerca quando il cliente sta già cercando il tuo servizio',
        badge: 'Domanda Calda',
        platforms: ['Google Ads', 'Google Shopping', 'Search Partners'],
        forWhom: 'Servizi urgenti, noleggi, ristoranti, cliniche, B2B ad alta intenzione',
        pros: [
          'Clienti con budget pronto e forte intenzione di prenotare o acquistare',
          'Pagamento solo quando l’utente clicca effettivamente sull’annuncio',
          'Geotargeting iper-preciso impostabile fino alla singola via o quartiere',
        ],
        mockupType: 'search',
        mockupData: {
          query: 'noleggio barca con skipper prenotazione',
          source: 'google.com • Annuncio Sponsorizzato',
          title: 'Noleggio Barche & Yacht • Da 90 €/ora • Prenota Online',
          desc: 'Flotta esclusiva sul lago e mare. Prenotazione online immediata in 1 clic. Skipper dedicato o noleggio libero. Carburante incluso.',
          metrics: [
            { label: 'Conversione in contatto', value: '16.8%' },
            { label: 'Ritorno ROAS', value: '540%' },
            { label: 'Costo per clic medio', value: 'da 0.45 €' },
          ],
        },
      },
      {
        id: 'geo-maps',
        name: 'Google Business Profile & Google Maps',
        shortDesc: 'Posizionamento prioritario su Google Maps e ricerche locali «nelle vicinanze»',
        badge: 'Vendite Locali',
        platforms: ['Google Business Profile', 'Google Maps', 'Apple Maps / Waze'],
        forWhom: 'Ristoranti, hotel, saloni di bellezza, cliniche, boutique, car service',
        pros: [
          'Badge aziendale in evidenza sulla mappa e priorità nei risultati di prossimità',
          'Ottimizzazione scheda: offerte, catalogo prodotti, recensioni 5.0★ e prenotazioni',
          'Navigazione e chiamate dirette generate da residenti e turisti in zona',
        ],
        mockupType: 'maps',
        mockupData: {
          query: 'ristorante cucina tipica vicino a me',
          source: 'Google Maps • Profilo Premium Certificato',
          title: 'Ristorante «Panorama» ★★★★★ (4.9 • 420 recensioni)',
          desc: 'Cucina d’autore, splendida terrazza vista lago, prenotazione tavoli online. 10% di sconto sul primo ordine.',
          metrics: [
            { label: 'Itinerari avviati', value: '+320 / mese' },
            { label: 'Chiamate dirette dalla mappa', value: '185 chiamate' },
            { label: 'Crescita copertura locale', value: '+240%' },
          ],
        },
      },
      {
        id: 'media-tv',
        name: 'YouTube Ads, Display Network & Smart TV',
        shortDesc: 'Grande visibilità video su grandi schermi TV e piattaforme video ad alto impatto',
        badge: 'Notorietà Brand',
        platforms: ['YouTube Ads', 'Google Display Network', 'Smart TV / Connected TV'],
        forWhom: 'Immobiliare, brand di lusso, turismo d’élite, grandi eventi, e-commerce',
        pros: [
          'Attenzione totale del pubblico ad alto reddito su TV 4K e YouTube',
          'QR code interattivi per passare istantaneamente dalla TV alla chat WhatsApp',
          'Retargeting intelligente: reintercetta chi ha già visitato il tuo sito',
        ],
        mockupType: 'video',
        mockupData: {
          query: 'Campagna Video Smart TV & YouTube 4K',
          source: 'YouTube / Smart TV Interactive Banner',
          title: 'Residenze Esclusive di Campagna • Luxury Suites & Spa',
          desc: 'Spot video emozionale in 4K con QR code dinamico per ricevere il catalogo fotografico su WhatsApp.',
          metrics: [
            { label: 'Completamento video', value: '78%' },
            { label: 'Scansioni QR code', value: '6.4%' },
            { label: 'Copertura stimata', value: '150k+ spettatori' },
          ],
        },
      },
      {
        id: 'social-messengers',
        name: 'Messaggistica & Social (WhatsApp, Telegram, Meta)',
        shortDesc: 'Inserzioni sponsorizzate che convertono il click direttamente in conversazione WhatsApp',
        badge: 'Contatto Diretto',
        platforms: ['WhatsApp Click-to-Chat', 'Telegram Ads', 'Instagram / Facebook'],
        forWhom: 'Consulenze, formazione, abbigliamento, retail, food delivery, beauty',
        pros: [
          'Passaggio immediato del visitatore in chat con l’assistente AI venditore',
          'Targeting granulare per interessi, geolocalizzazione e profili dei concorrenti',
          'Nutrimento automatico dei lead fino alla chiusura del pagamento in chat',
        ],
        mockupType: 'social',
        mockupData: {
          query: 'Campagna Social Click-to-WhatsApp',
          source: 'Instagram Post / WhatsApp Direct Link',
          title: 'Nuova Collezione Sconto 20% + Prova Virtuale Capi',
          desc: 'Prova i capi direttamente in chat su WhatsApp e ordina con consegna rapida a domicilio.',
          metrics: [
            { label: 'Costo per chat avviata', value: 'da 0.60 €' },
            { label: 'Conversione chat in ordine', value: '28.5%' },
            { label: 'Tempo di prima risposta', value: '1–2 sec' },
          ],
        },
      },
    ],
    presetsTitle: 'Strategie consigliate per i settori più richiesti',
    presetsSubtitle: 'Scopri il mix di canali che garantisce il massimo rendimento nel tuo campo',
    presets: [
      {
        id: 'horeca',
        name: 'Ristoranti & Hospitality',
        recommendedMix: 'Google Maps + Google Ads Geotarget + Campagne Social',
        budgetRange: 'da 500 € al mese',
        expectedEffect: '180–350 prenotazioni tavoli e soggiorni al mese',
        rationale: 'Nel settore hospitality oltre il 70% delle prenotazioni nasce da ricerche locali su mappa e smartphone.',
      },
      {
        id: 'services',
        name: 'Servizi, Cliniche & Noleggi',
        recommendedMix: 'Google Ads Search + WhatsApp Direct + Sito Ultracelebre',
        budgetRange: 'da 700 € al mese',
        expectedEffect: '90–160 chiamate qualificate e richieste di preventivo',
        rationale: 'Domanda urgente ad alta intenzione d’acquisto che converte immediatamente su un sito performante.',
      },
      {
        id: 'retail',
        name: 'Boutique & E-commerce',
        recommendedMix: 'Instagram Ads + WhatsApp AI + Google Shopping + YouTube',
        budgetRange: 'da 800 € al mese',
        expectedEffect: '150–400 acquisti completati e prove virtuali',
        rationale: 'Impatto visivo sui social, interazione diretta in chat e remarketing dinamico sui visitatori.',
      },
      {
        id: 'premium',
        name: 'Lusso & Real Estate',
        recommendedMix: 'Smart TV + YouTube 4K + Google Search VIP + Geotargeting',
        budgetRange: 'da 1.500 € al mese',
        expectedEffect: '25–50 trattative qualificate ad alto valore',
        rationale: 'Creazione di prestigio e fiducia attraverso formati video d’eccellenza e targeting selettivo.',
      },
    ],
    calc: {
      badge: 'CALCOLO RENDIMENTO',
      title: 'Stima il rendimento pubblicitario per il tuo budget',
      subtitle: 'Imposta il budget mensile e il valore medio dell’ordine: calcoleremo clic stimati, contatti e fatturato generato.',
      budgetLabel: 'Budget pubblicitario mensile (€):',
      avgCheckLabel: 'Scontrino medio per ordine (€):',
      clicksLabel: 'Volume stimato di clic qualificati:',
      callsLabel: 'Stima chiamate e chat avviate (16% CR):',
      clientsLabel: 'Clienti paganti attesi (45% tasso di chiusura):',
      revenueLabel: 'Fatturato mensile stimato generato:',
      roiLabel: 'Moltiplicatore ritorno sull’investimento (ROAS):',
      ctaBtn: 'CONFERMA IL CALCOLO E AVVIA IL TEST',
    },
    faq: {
      badge: 'DOMANDE E RISPOSTE',
      title: 'Domande frequenti sulle campagne pubblicitarie',
      subtitle: 'Tutto quello che c’è da sapere sulla pianificazione e gestione delle sponsorizzazioni',
      items: [
        { q: 'Qual è il budget minimo per iniziare?', a: 'Per un’attività locale consigliamo un budget di test a partire da 400–600 € al mese. Questo consente di raccogliere dati statisticamente rilevanti e generare i primi clienti nei primi 10–14 giorni.' },
        { q: 'Dopo quanto tempo arrivano i primi contatti?', a: 'Con Google Ads Search e campagne direct-to-WhatsApp, i primi contatti arrivano generalmente entro 24–48 ore dall’approvazione degli annunci.' },
        { q: 'Come viene monitorato il costo per contatto (CPL)?', a: 'Installiamo tracciamenti avanzati (Google Tag Manager, UTM, eventi di conversione). Nel vostro cruscotto vedrete esattamente il costo di ogni singola chiamata e messaggio.' },
        { q: 'È necessario rifare il sito web per fare pubblicità?', a: 'Eseguiamo un audit gratuito del sito attuale. Se necessario, forniamo una landing page ottimizzata per smartphone ad altissima velocità e con conversione superiore al 15%.' },
      ],
    },
    cta: {
      badge: 'MEDIA PLAN GRATUITO',
      title: 'Ricevi una proposta di canali su misura entro 24 ore',
      subtitle: 'Lascia il tuo numero: analizzeremo i concorrenti nel tuo territorio e prepareremo una stima precisa dei risultati attesi.',
      btn: 'RICHIEDI IL MEDIA PLAN GRATUITO',
    },
    modal: {
      title: 'PIANO PUBBLICITARIO PERSONALIZZATO',
      subtitle: 'Lascia il tuo recapito telefonico: un media planner analizzerà il tuo settore e preparerà una strategia mirata.',
    },
  },
  en: {
    badge: 'GOOGLE ADS • MAPS • BANNERS • YOUTUBE • SMART TV • SOCIAL',
    title: 'We design and launch high-performing ad campaigns ',
    titleAccent: 'tailored to your business and budget',
    subtitle: 'No wasted ad spend. We analyze your niche, geography, and target audience to deploy the highest ROI channels: Google Ads, Google Business Profile, Google Maps, YouTube, Smart TV, and direct-to-chat social ads across WhatsApp and Instagram.',
    btnSelect: 'CHOOSE AD CHANNELS',
    btnCalculate: 'GET MEDIA PLAN & ESTIMATE',
    benefits: {
      budget: {
        title: 'Budget Optimization',
        desc: 'We select exclusively the platforms that deliver maximum return on investment.',
      },
      maps: {
        title: 'Maps & Local Growth',
        desc: 'Google Maps and navigation apps for nearby customers.',
      },
      search: {
        title: 'Google Search Ads',
        desc: 'Instant capture of high-intent commercial searches in real time.',
      },
      tv: {
        title: 'Smart TV, YouTube & Social',
        desc: 'High-impact 4K video banners and messaging ads for undeniable brand authority.',
      },
    },
    strategyTitle: 'How we engineer the most profitable advertising strategy for you',
    strategySubtitle: 'Every business requires a customized marketing mix. What works for a restaurant won’t fit a wholesale supplier.',
    channelsTitle: 'All advertising channels unified in one managed system',
    channelsSubtitle: 'Toggle between channels to explore ad previews, target demographics, and expected performance benchmarks.',
    channels: [
      {
        id: 'search',
        name: 'Search: Google Ads (Search & Shopping)',
        shortDesc: 'Place your business at the very top when prospective buyers actively search for your service',
        badge: 'High Intent',
        platforms: ['Google Ads', 'Google Shopping', 'Search Partner Network'],
        forWhom: 'Urgent services, rentals, restaurants, medical clinics, high-demand B2B',
        pros: [
          'Capture ready-to-buy customers with allocated budgets and immediate intent',
          'Pay-per-click model: only pay when qualified visitors click through',
          'Precision geo-targeting down to specific streets or zip codes',
        ],
        mockupType: 'search',
        mockupData: {
          query: 'boat rental with captain booking',
          source: 'google.com • Sponsored Ad',
          title: 'Luxury Boat & Yacht Rentals • From 90 €/hr • Book Online',
          desc: 'Premium fleet on rivers and lakes. Fast 1-click online booking. Experienced captain or bareboat. Fuel included.',
          metrics: [
            { label: 'Click-to-lead conversion', value: '16.8%' },
            { label: 'Return on ad spend (ROAS)', value: '540%' },
            { label: 'Average cost per click', value: 'from 0.45 €' },
          ],
        },
      },
      {
        id: 'geo-maps',
        name: 'Google Business Profile & Google Maps',
        shortDesc: 'Priority placement on Google Maps, Apple Maps, and local search packs',
        badge: 'Local Sales',
        platforms: ['Google Business Profile', 'Google Maps', 'Apple Maps / Waze'],
        forWhom: 'Restaurants, hotels, beauty salons, medical centers, boutiques, automotive',
        pros: [
          'Prominent branded map pin and top-3 local search visibility',
          'Optimized profile: special offers, product showcase, 5.0★ reviews, and reservations',
          'Direct navigation directions and phone calls from nearby residents and tourists',
        ],
        mockupType: 'maps',
        mockupData: {
          query: 'fine dining restaurant near me',
          source: 'Google Maps • Verified Premium Profile',
          title: 'Panorama Restaurant ★★★★★ (4.9 • 420 reviews)',
          desc: 'Signature cuisine, scenic terrace views, seamless online table booking. 10% discount on your first visit.',
          metrics: [
            { label: 'Directions requested', value: '+320 / mo' },
            { label: 'Direct map phone calls', value: '185 calls' },
            { label: 'Local radius reach growth', value: '+240%' },
          ],
        },
      },
      {
        id: 'media-tv',
        name: 'YouTube Ads, Display Network & Smart TV',
        shortDesc: 'Cinematic visual reach across connected TV screens and high-engagement video platforms',
        badge: 'Brand Authority',
        platforms: ['YouTube Ads', 'Google Display Network', 'Smart TV / Connected TV'],
        forWhom: 'Real estate, luxury brands, hospitality, events, high-ticket e-commerce',
        pros: [
          'Captive attention of high-income viewers on living room 4K TV screens',
          'Interactive on-screen QR codes for instant mobile-to-WhatsApp handoff',
          'Smart retargeting: re-engage past website visitors with branded video',
        ],
        mockupType: 'video',
        mockupData: {
          query: 'Smart TV & YouTube Video Campaign',
          source: 'YouTube / Smart TV Interactive Placement',
          title: 'Luxury Countryside Retreat • Private Suites & Spa',
          desc: 'Cinematic 4K brand video featuring interactive QR codes to receive private villa catalogs on WhatsApp.',
          metrics: [
            { label: 'Video view-through rate', value: '78%' },
            { label: 'QR scan conversion', value: '6.4%' },
            { label: 'Estimated audience reach', value: '150k+ viewers' },
          ],
        },
      },
      {
        id: 'social-messengers',
        name: 'Messaging & Social Ads (WhatsApp, Telegram, Meta)',
        shortDesc: 'Click-to-chat paid social ads directing targeted prospects straight into AI conversation',
        badge: 'Direct Chat',
        platforms: ['WhatsApp Click-to-Chat', 'Telegram Ads', 'Instagram / Facebook'],
        forWhom: 'Professional services, education, fashion retail, meal delivery, wellness',
        pros: [
          'Instant transition from click to conversation with your 24/7 AI seller',
          'Granular interest, geo-demographic, and competitor audience targeting',
          'Automated nurture and deal closing directly within WhatsApp and Telegram',
        ],
        mockupType: 'social',
        mockupData: {
          query: 'Social Click-to-WhatsApp Stream',
          source: 'Instagram Sponsored Post / WhatsApp Link',
          title: 'New Collection 20% Off + Virtual Fitting Room',
          desc: 'Experience instant virtual garment try-on in WhatsApp and order with express doorstep delivery.',
          metrics: [
            { label: 'Cost per conversation', value: 'from 0.60 €' },
            { label: 'Chat-to-order conversion', value: '28.5%' },
            { label: 'First response latency', value: '1–2 sec' },
          ],
        },
      },
    ],
    presetsTitle: 'Proven Advertising Recipes by Industry',
    presetsSubtitle: 'Explore the channel mix that yields the strongest return on investment for your sector',
    presets: [
      {
        id: 'horeca',
        name: 'Restaurants & Hospitality',
        recommendedMix: 'Google Maps + Local Google Search + Direct Social Ads',
        budgetRange: 'from 500 € / month',
        expectedEffect: '180–350 monthly table & room reservations',
        rationale: 'Over 70% of restaurant bookings originate from proximity-based map searches and local smartphone queries.',
      },
      {
        id: 'services',
        name: 'Professional Services & Clinics',
        recommendedMix: 'Google Search Ads + WhatsApp AI + High-Speed Landing Page',
        budgetRange: 'from 700 € / month',
        expectedEffect: '90–160 qualified booking calls and inquiries',
        rationale: 'High-intent commercial queries that convert rapidly on ultra-fast mobile landing pages.',
      },
      {
        id: 'retail',
        name: 'Boutiques & E-commerce',
        recommendedMix: 'Instagram Ads + WhatsApp AI + Google Shopping + YouTube',
        budgetRange: 'from 800 € / month',
        expectedEffect: '150–400 completed orders and virtual fittings',
        rationale: 'Visual product allure on social channels followed by instant messenger sales assistance and retargeting.',
      },
      {
        id: 'premium',
        name: 'Luxury & Real Estate',
        recommendedMix: 'Smart TV + YouTube 4K + VIP Search + Geo-Branding',
        budgetRange: 'from 1,500 € / month',
        expectedEffect: '25–50 high-ticket qualified client consultations',
        rationale: 'Establishing commanding brand prestige via large-screen video placements and precision search targeting.',
      },
    ],
    calc: {
      badge: 'ROI ESTIMATION',
      title: 'Estimate the advertising return for your target budget',
      subtitle: 'Specify your monthly budget and average transaction value. We calculate expected clicks, incoming leads, and projected revenue.',
      budgetLabel: 'Monthly Advertising Budget (€ / $):',
      avgCheckLabel: 'Average Deal Size (€ / $):',
      clicksLabel: 'Projected qualified click volume:',
      callsLabel: 'Estimated calls & chat leads (16% CR):',
      clientsLabel: 'Expected paying customers (45% close rate):',
      revenueLabel: 'Projected generated revenue:',
      roiLabel: 'Return on Advertising Spend (ROAS):',
      ctaBtn: 'LOCK IN ESTIMATE & LAUNCH TEST CAMPAIGN',
    },
    faq: {
      badge: 'QUESTIONS & ANSWERS',
      title: 'Frequently Asked Questions on Advertising',
      subtitle: 'Key insights on channel selection, budget pacing, and campaign performance',
      items: [
        { q: 'What is the minimum recommended testing budget?', a: 'For local businesses, we suggest a monthly test budget starting at 400–600 €. This delivers statistically significant lead volume over the first 10–14 days.' },
        { q: 'How quickly do we start receiving leads after launch?', a: 'With Google Search and Click-to-WhatsApp social campaigns, the first customer inquiries typically arrive within 24–48 hours of ad approval.' },
        { q: 'How is Cost Per Lead (CPL) tracked and verified?', a: 'We set up end-to-end tracking using Google Tag Manager, UTM parameters, and conversion tracking so you see the exact cost per lead in real time.' },
        { q: 'Do we need a new website before launching ads?', a: 'We audit your current website for free. If needed, we provide a dedicated high-converting mobile landing page with over 15% conversion rate.' },
      ],
    },
    cta: {
      badge: 'FREE MEDIA PLAN',
      title: 'Get your customized channel strategy within 24 hours',
      subtitle: 'Leave your phone number — our team will analyze your local market competitors and deliver a tailored media plan.',
      btn: 'GET FREE MEDIA PLAN & ESTIMATE',
    },
    modal: {
      title: 'TAILORED ADVERTISING PROPOSAL',
      subtitle: 'Leave your phone number — an advertising strategist will review your goals and prepare a custom media plan.',
    },
  },
};
