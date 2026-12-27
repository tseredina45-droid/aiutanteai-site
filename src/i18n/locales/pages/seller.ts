import { LanguageCode } from '../../types';

export interface SellerLocaleData {
  badge: string;
  title: string;
  titleAccent: string;
  subtitle: string;
  btnTryDemo: string;
  bullets: {
    zap: string;
    filter: string;
    globe: string;
    settings: string;
  };
  metrics: {
    dialogsCount: string;
    dialogsLabel: string;
    assistantsCount: string;
    assistantsLabel: string;
    growthCount: string;
    growthLabel: string;
  };
  tabs: {
    pains: string;
    comparison: string;
    niches: string;
    channels: string;
    calculator: string;
  };
  pains: {
    badge: string;
    title: string;
    subtitle: string;
    conclusion: string;
    conclusionAccent: string;
    items: {
      badge: string;
      title: string;
      desc: string;
      tag: string;
    }[];
  };
  comparison: {
    title: string;
    subtitle: string;
    humanCol: string;
    aiCol: string;
    rows: {
      human: string;
      ai: string;
    }[];
  };
  matrix: {
    title: string;
    subtitle: string;
    headers: {
      feature: string;
      ai: string;
      bot: string;
      human: string;
    };
    rows: {
      feat: string;
      ai: string;
      bot: string;
      human: string;
    }[];
  };
  features: {
    badge: string;
    title: string;
    subtitle: string;
    items: {
      title: string;
      desc: string;
    }[];
  };
  dimensions: {
    badge: string;
    title: string;
    subtitle: string;
    items: {
      title: string;
      metric: string;
      humanText: string;
      aiText: string;
    }[];
  };
  simulator: {
    badge: string;
    title: string;
    subtitle: string;
    niches: {
      id: string;
      title: string;
      badge: string;
      description: string;
      chat: { sender: 'client' | 'bot'; text: string }[];
    }[];
    statusOnline: string;
    responseTime: string;
    modalBtn: string;
  };
  channels: {
    badge: string;
    title: string;
    subtitle: string;
    items: {
      name: string;
      desc: string;
      tag: string;
    }[];
  };
  calculator: {
    badge: string;
    title: string;
    subtitle: string;
    inquiriesLabel: string;
    avgCheckLabel: string;
    lostPercentLabel: string;
    lostRevenueLabel: string;
    savedHoursLabel: string;
    currency: string;
    ctaBtn: string;
  };
  faq: {
    badge: string;
    title: string;
    subtitle: string;
    items: {
      q: string;
      a: string;
    }[];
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

export const sellerTranslations: Record<LanguageCode, SellerLocaleData> = {
  ru: {
    badge: 'ИИ-ПРОДАВЦЫ И AI-АВТОМАТИЗАЦИЯ ПРОДАЖ',
    title: 'Умный ИИ-продавец и отдел продаж ',
    titleAccent: '24/7',
    subtitle: 'Электронный продавец и администратор встречает клиентов за 1 секунду в WhatsApp, Telegram, Viber, VK и на сайте. Он знает все ваши товары, цены и услуги, общается на 30 языках без акцента, квалифицирует заявки и доводит до оплаты без участия менеджеров.',
    btnTryDemo: 'ПОПРОБОВАТЬ ДЕМО-ПОМОЩНИКА БЕСПЛАТНО',
    bullets: {
      zap: 'Ответ за 1 сек — клиент не уйдет к конкуренту',
      filter: 'Консультация по всему каталогу и прайсу',
      globe: 'Свободно говорит на 30 языках мира',
      settings: 'Интеграция с вашей CRM и мессенджерами за 48ч',
    },
    metrics: {
      dialogsCount: '1 200 000+',
      dialogsLabel: 'Диалогов с клиентами обработано',
      assistantsCount: '350+',
      assistantsLabel: 'Активно работающих ассистентов',
      growthCount: '+38%',
      growthLabel: 'Средний рост продаж',
    },
    tabs: {
      pains: 'Боли бизнеса',
      comparison: 'Сравнение',
      niches: 'Для вашей ниши',
      channels: 'Каналы связи',
      calculator: 'Калькулятор',
    },
    pains: {
      badge: 'РЕАЛЬНОСТЬ ОТДЕЛА ПРОДАЖ И ОБСЛУЖИВАНИЯ',
      title: 'Почему клиенты уходят без покупки, даже если у вас отличный продукт?',
      subtitle: 'Вы зависите от человеческого фактора. Пока менеджер занят или отдыхает — горячие клиенты уходят к конкурентам.',
      conclusion: 'Люди устают, отвлекаются и ошибаются.',
      conclusionAccent: 'Умная система работает безупречно 24/7!',
      items: [
        {
          badge: 'Задержки',
          title: 'Отвечают с задержкой',
          desc: 'Клиент написал в WhatsApp или на сайт, менеджер занят — через 5 минут клиент уже купил у конкурента.',
          tag: 'Решение готово',
        },
        {
          badge: 'Потеря заявок',
          title: 'Теряются горячие заявки',
          desc: 'Забывают перезвонить, не дожимают сомневающихся, теряют контакт в общей ленте мессенджера.',
          tag: 'Решение готово',
        },
        {
          badge: 'Фоллоуап',
          title: 'Забывают про повторные касания',
          desc: '80% сделок совершаются после 3–5 контакта, но сотрудники бросают клиента после первого «я подумаю».',
          tag: 'Решение готово',
        },
        {
          badge: 'Расходы',
          title: 'Растущий ФОТ и налоги',
          desc: 'Найм каждого нового сотрудника увеличивает постоянные расходы, но не гарантирует стабильного результата в кассе.',
          tag: 'Решение готово',
        },
        {
          badge: 'Языки',
          title: 'Языковой барьер с иностранцами',
          desc: 'Персонал теряется при сложных вопросах туристов на английском, немецком или итальянском языках.',
          tag: 'Решение готово',
        },
        {
          badge: 'Ночь & Выходные',
          title: 'Потери в нерабочее время',
          desc: 'Заявки, оставленные вечером или в выходные дни, остывают к утру понедельника и уходят навсегда.',
          tag: 'Решение готово',
        },
      ],
    },
    comparison: {
      title: 'Как обычно vs С Умным продавцом',
      subtitle: 'Наглядное сравнение эффективности и затрат для владельца бизнеса',
      humanCol: 'Как обычно (персонал)',
      aiCol: 'С Умным продавцом 24/7',
      rows: [
        { human: 'Оплата зарплаты, налогов и больничных независимо от результата', ai: 'Фиксированная доступная стоимость без скрытых платежей' },
        { human: 'Ошибки из-за усталости, невнимательности и спешки', ai: 'Мгновенные, вежливые и точные ответы по выученному регламенту' },
        { human: 'Потеря мотивации, выгорание и регулярная текучка кадров', ai: 'Спокойно держит пиковые нагрузки и сотни диалогов сразу' },
        { human: 'Пропущенные обращения по вечерам, ночью и в праздники', ai: 'На связи 24/7 без перерывов и выходных' },
      ],
    },
    matrix: {
      title: 'Матрица сравнения возможностей',
      subtitle: 'Почему классические боты и линейный персонал уступают умной системе',
      headers: {
        feature: 'Возможность системы',
        ai: 'Умный продавец 24/7',
        bot: 'Кнопочные боты',
        human: 'Обычный персонал',
      },
      rows: [
        { feat: 'Живое понимание сложной речи и опечаток', ai: 'Да ', bot: 'Нет (только кнопки)', human: 'Да' },
        { feat: 'Свободное общение на 30+ языках', ai: 'Да (Мгновенно)', bot: 'Нет', human: 'Редко' },
        { feat: 'Скорость ответа в мессенджере', ai: '1–3 секунды', bot: '1–3 секунды', human: '10–60 минут' },
        { feat: 'Автоматический дожим и напоминания', ai: 'Да (По сценарию)', bot: 'Спам-рассылки', human: 'Часто забывают' },
        { feat: 'Квалификация бюджета и потребностей', ai: 'Да (Экспертно)', bot: 'Нет', human: 'Нестабильно' },
        { feat: 'Работа 24 часа в сутки без выходных', ai: 'Да', bot: 'Да', human: 'Нет' },
        { feat: 'Автоматическая передача в CRM и мессенджеры', ai: 'Да', bot: 'Частично', human: 'Вручную с ошибками' },
      ],
    },
    features: {
      badge: 'ФУНКЦИОНАЛ СИСТЕМЫ',
      title: '8 ключевых возможностей умного продавца',
      subtitle: 'Все необходимые инструменты для приема заявок, консультаций и закрытия сделок в мессенджерах',
      items: [
        { title: 'Мгновенный ответ за 1 секунду', desc: 'Приветствует клиента в WhatsApp, Telegram или на сайте до того, как он закроет вкладку.' },
        { title: 'Консультация по всему каталогу', desc: 'Знает все характеристики, состав, размеры, остатки и цены вашей продукции.' },
        { title: 'Квалификация лида по чек-листу', desc: 'Задает правильные вопросы, выявляет потребность, бюджет и готовность к покупке.' },
        { title: 'Прием оплат и бронирование', desc: 'Генерирует ссылки на онлайн-оплату и фиксирует брони в календаре.' },
        { title: 'Умный дожим и напоминания', desc: 'Мягко напоминает клиенту о брошенной корзине или неоплаченном счете.' },
        { title: 'Поддержка 30 языков мира', desc: 'Автоматически определяет язык клиента и отвечает без акцента и ошибок.' },
        { title: 'Бесшовная передача менеджеру', desc: 'При нестандартном вопросе моментально подключает сотрудника с историей переписки.' },
        { title: 'Синхронизация с CRM и складом', desc: 'Записывает контакты, теги и статусы сделок напрямую в вашу CRM-систему.' },
      ],
    },
    dimensions: {
      badge: '5 ИЗМЕРЕНИЙ ЭФФЕКТИВНОСТИ',
      title: '5 измерений эффективности: Человек vs ИИ',
      subtitle: 'Точные различия в работе сотрудника и автоматизированной системы',
      items: [
        { title: 'Скорость отклика', metric: '1 сек vs 20 мин', humanText: 'В среднем 15-45 минут ожидания, потеря до 40% лидов', aiText: 'Мгновенный ответ за 1-2 секунды 24/7' },
        { title: 'Точность знаний', metric: '100% точность', humanText: 'Забывает акции, путает цены и условия доставки', aiText: 'Строгое знание всех регламентов и каталога без ошибок' },
        { title: 'Пропускная способность', metric: '1000+ диалогов', humanText: 'Максимум 3-5 чатов одновременно в стрессе', aiText: 'Неограниченное число параллельных диалогов без очередей' },
        { title: 'Экономика и ФОТ', metric: 'Экономия до 75%', humanText: 'Оклад, налоги, отпускные, рабочее место и обучение', aiText: 'Фиксированная ежемесячная подписка без скрытых затрат' },
        { title: 'График работы', metric: '365 дней в году', humanText: '8 часов в день, перерывы на обед, выходные и праздники', aiText: 'Непрерывная работа 24/7/365 без сна и усталости' },
      ],
    },
    simulator: {
      badge: 'ИНТЕРАКТИВНЫЙ ТЕСТ-ДРАЙВ',
      title: 'Попробуйте симулятор в вашей нише',
      subtitle: 'Выберите сферу деятельности и посмотрите, как продавец квалифицирует лид, отвечает на вопросы и доводит до оплаты или брони.',
      statusOnline: 'Онлайн • Ответ за 1 секунду',
      responseTime: 'Только что',
      modalBtn: 'ПОЛУЧИТЬ ТАКОГО АССИСТЕНТА ДЛЯ СВОЕГО БИЗНЕСА',
      niches: [
        {
          id: 'retail',
          title: 'Магазины, бутики и шоурумы',
          badge: 'Ритейл & Мода',
          description: 'Отвечает на вопросы по наличию размеров, составу, ценам, резервирует товар и отправляет ссылку на оплату.',
          chat: [
            { sender: 'client', text: 'Добрый вечер! Есть в наличии шелковое платье в цвете изумруд, размер M?' },
            { sender: 'bot', text: 'Добрый день! Да, платье в цвете «Изумруд» (размер M) есть в наличии в шоуруме. Цена 160 €. Могу отложить для вас на примерку или оформить доставку курьером прямо сейчас?' },
            { sender: 'client', text: 'Отложите, пожалуйста! И пришлите адрес шоурума.' },
            { sender: 'bot', text: 'С удовольствием отложили за вами на 24 часа. Шоурум открыт с 10:00 до 21:00 (Via Roma, 45). Ждем вас на примерку!' }
          ]
        },
        {
          id: 'tourism',
          title: 'Туризм, аренда катеров и экскурсии',
          badge: 'Travel & Экскурсии',
          description: 'Мгновенно отвечает клиентам, согласовывает расписание, подбирает маршрут и принимает предоплату.',
          chat: [
            { sender: 'client', text: 'Здравствуйте! Можно забронировать индивидуальную прогулку на катере на завтра на 4 человек?' },
            { sender: 'bot', text: 'Здравствуйте! Да, на завтра на 14:30 и 17:00 (на закате) свободен комфортабельный катер с капитаном. Напитки и легкие закуски включены. Стоимость — 140 € за 2 часа прогулки.' },
            { sender: 'client', text: 'Прогулка на закате в 17:00 отлично подходит! Как забронировать?' },
            { sender: 'bot', text: 'Отличный выбор! Направил вам защищенную ссылку на бронирование. Сразу после подтверждения пришлю точную геолокацию причала и контакты капитана!' }
          ]
        },
        {
          id: 'clinic',
          title: 'Клиники, стоматологии и салоны',
          badge: 'Медицина & Beauty',
          description: 'Записывает на свободные окна врачей и мастеров, синхронизируется с календарем и напоминает о визите.',
          chat: [
            { sender: 'client', text: 'Здравствуйте! Можно записаться на чистку зубов на эту пятницу после 17:00?' },
            { sender: 'bot', text: 'Добрый день! В пятницу у доктора есть свободные слоты: 17:30 и 18:45. Стоимость комплексной гигиены — 80 €. Какое время вам удобнее?' },
            { sender: 'client', text: 'Давайте на 17:30.' },
            { sender: 'bot', text: 'Записали вас на пятницу в 17:30. Накануне пришлем удобное напоминание в WhatsApp / SMS!' }
          ]
        },
        {
          id: 'rental',
          title: 'Прокат авто, спецтехники и трансфер',
          badge: 'Аренда & Трансфер',
          description: 'Квалифицирует запросы, проверяет доступность парка, озвучивает залог и собирает фото документов для договора.',
          chat: [
            { sender: 'client', text: 'Добрый день, нужен премиум-кроссовер на выходные с подачей в аэропорт.' },
            { sender: 'bot', text: 'Здравствуйте! Автомобиль свободен с пятницы 18:00 по воскресенье 20:00. Стоимость 180 €/сутки, полное КАСКО включено. Нужна подача с водителем или без?' },
            { sender: 'client', text: 'Без водителя, сам за рулем. Какие документы нужны?' },
            { sender: 'bot', text: 'Потребуются паспорт и водительское удостоверение со стажем от 2 лет. Можете прислать фото прямо в этот чат — договор подготовим сразу после проверки документов!' }
          ]
        },
        {
          id: 'restaurant',
          title: 'Рестораны, банкетные залы и кафе',
          badge: 'HoReCa & Гастрономия',
          description: 'Бронирует столики, отвечает по меню, аллергенам, дресс-коду и подтверждает резервации без звонков.',
          chat: [
            { sender: 'client', text: 'Добрый вечер! Можно забронировать столик на террасе у воды на 2 персоны на субботу 19:30?' },
            { sender: 'bot', text: 'Добрый вечер! Да, на субботу 19:30 у нас есть отличный столик у панорамного окна. Подскажите, планируется ли особое событие (годовщина, день рождения)?' },
            { sender: 'client', text: 'Да, день рождения супруги!' },
            { sender: 'bot', text: 'Прекрасно! Забронировали за вами лучший столик и подготовим комплимент от шефа. Ждем вас в субботу к 19:30!' }
          ]
        },
        {
          id: 'b2b',
          title: 'Услуги, загородная недвижимость и B2B',
          badge: 'Недвижимость & B2B',
          description: 'Квалифицирует бюджет, собирает критерии объекта, назначает просмотры и передает горячий лид брокеру.',
          chat: [
            { sender: 'client', text: 'Добрый день, ищем коттедж / загородный дом в аренду на праздники, бюджет до 1 200 € на 3 дня.' },
            { sender: 'bot', text: 'Здравствуйте! Есть 3 отличных варианта с панорамными видами, сауной и бассейном. Сколько гостей планируется?' },
            { sender: 'client', text: '6 взрослых и 2 детей.' },
            { sender: 'bot', text: 'Идеально подойдет коттедж «Панорама» (4 спальни, просторная гостиная, зона барбекю). Каталог с фото отправил вам файлом. Соединить вас с менеджером для бронирования дат?' }
          ]
        }
      ]
    },
    channels: {
      badge: 'ОМНИКАНАЛЬНОСТЬ',
      title: 'Все популярные каналы связи в единой системе',
      subtitle: 'Подключаем вашего умного продавца к любым мессенджерам и социальным сетям',
      items: [
        { name: 'WhatsApp Business', desc: 'Самый конверсионный мессенджер для прямых продаж и бронирований.', tag: 'Мессенджер' },
        { name: 'Telegram', desc: 'Мгновенные уведомления, боты, каналы и прямые диалоги с клиентами.', tag: 'Высокий чек' },
        { name: 'Viber & SMS', desc: 'Широкий охват аудитории и гарантированная доставка важных напоминаний.', tag: 'Надежно' },
        { name: 'Instagram Direct & FB', desc: 'Автоматические ответы на комментарии, реакции на Stories и входящие в Direct.', tag: 'Соцсети' },
        { name: 'ВКонтакте (VK)', desc: 'Полная интеграция с сообщениями сообществ и товарами ВКонтакте.', tag: 'Соцсети' },
        { name: 'Виджет на сайте', desc: 'Интерактивный чат на вашем лендинге, удерживающий посетителей от ухода.', tag: 'На сайте' },
      ],
    },
    calculator: {
      badge: 'ЭКОНОМИКА И ОКУПАЕМОСТЬ',
      title: 'Калькулятор упущенной выгоды',
      subtitle: 'Узнайте, сколько денег теряет ваш бизнес из-за задержек ответов и не перезвонивших сотрудников',
      inquiriesLabel: 'Обращений и лидов в день',
      avgCheckLabel: 'Средний чек заказа',
      lostPercentLabel: '% упущенных заявок из-за задержки',
      lostRevenueLabel: 'Упущенная выручка в месяц:',
      savedHoursLabel: 'Сэкономлено рабочих часов команды:',
      currency: '€',
      ctaBtn: 'ОСТАНОВИТЬ ПОТЕРИ И ПОДКЛЮЧИТЬ АССИСТЕНТА',
    },
    faq: {
      badge: 'ВОПРОСЫ И ОТВЕТЫ',
      title: 'Часто задаваемые вопросы',
      subtitle: 'Все, что нужно знать о запуске и интеграции умного продавца',
      items: [
        { q: 'Как быстро можно внедрить систему?', a: 'Базовая настройка и обучение нейросети на ваших материалах занимает 24–48 часов. Мы сами загружаем каталог, настраиваем интеграции и тестируем сценарии.' },
        { q: 'Что происходит, если клиент задает нестандартный вопрос?', a: 'Система вежливо сообщает, что уточнит деталь у специалиста, и мгновенно пересылает диалог живому менеджеру в Telegram или CRM с полной предысторией.' },
        { q: 'С какими CRM-системами работает ассистент?', a: 'Мы интегрируемся с amoCRM, Bitrix24, RetailCRM, YClients, HubSpot, Notion, Google Таблицами и любыми кастомными API.' },
        { q: 'Может ли ассистент общаться голосовыми сообщениями?', a: 'Да, ассистент умеет как распознавать входящие голосовые от клиентов, так и отвечать естественным приятным синтезированным голосом.' },
      ],
    },
    cta: {
      badge: 'ЗАПУСК ЗА 48 ЧАСОВ',
      title: 'Готовы перестать терять клиентов и автоматизировать продажи?',
      subtitle: 'Оставьте заявку — подготовим персональный демо-сценарий под вашу нишу за 24 часа.',
      btn: 'ПОЛУЧИТЬ ПЕРСОНАЛЬНЫЙ РАСЧЕТ И ДЕМО',
    },
    modal: {
      title: 'ПОЛУЧИТЬ ДЕМО-ПОМОЩНИКА 24/7',
      subtitle: 'Оставьте номер телефона — эксперт свяжется с вами в WhatsApp, Telegram или Viber и подготовит персональный расчет.',
    }
  },
  it: {
    badge: 'NUOVA GENERAZIONE DI CUSTOMER SERVICE',
    title: 'Il tuo reparto vendite e assistenza clienti lavora ',
    titleAccent: '24/7',
    subtitle: 'L’assistente e venditore digitale accoglie i clienti in 1 secondo su WhatsApp, Telegram, Instagram Direct e sul sito. Conosce tutti i vostri prodotti, prezzi e servizi, comunica in 30 lingue e chiude le vendite in autonomia.',
    btnTryDemo: 'PROVA L’ASSISTENTE DEMO GRATIS',
    bullets: {
      zap: 'Risposta in 1 sec — nessun cliente perso',
      filter: 'Consulenza completa su listino e catalogo',
      globe: 'Fluente in oltre 30 lingue del mondo',
      settings: 'Integrazione CRM e messaggistica in 48 ore',
    },
    metrics: {
      dialogsCount: '1 200 000+',
      dialogsLabel: 'Conversazioni gestite con successo',
      assistantsCount: '350+',
      assistantsLabel: 'Assistenti AI attivi per le aziende',
      growthCount: '+38%',
      growthLabel: 'Incremento medio delle vendite',
    },
    tabs: {
      pains: 'Problemi del business',
      comparison: 'Confronto',
      niches: 'Per il tuo settore',
      channels: 'Canali di contatto',
      calculator: 'Calcolatore',
    },
    pains: {
      badge: 'REALTÀ DEL REPARTO COMMERCIALE',
      title: 'Perché i clienti se ne vanno senza comprare anche se hai un ottimo prodotto?',
      subtitle: 'Dipendi dal fattore umano. Quando il personale è occupato o fuori orario, i clienti caldi scelgono la concorrenza.',
      conclusion: 'Le persone si stancano, si distraggono e commettono errori.',
      conclusionAccent: 'Il sistema AI lavora in modo impeccabile 24/7!',
      items: [
        {
          badge: 'Ritardi',
          title: 'Tempi di risposta lunghi',
          desc: 'Il cliente scrive su WhatsApp, il personale è occupato: dopo 5 minuti ha già ordinato da un concorrente.',
          tag: 'Soluzione pronta',
        },
        {
          badge: 'Lead persi',
          title: 'Richieste dimenticate',
          desc: 'Dimenticano di ricontattare, non gestiscono le obiezioni, perdono il filo della chat nel flusso di messaggi.',
          tag: 'Soluzione pronta',
        },
        {
          badge: 'Follow-up',
          title: 'Assenza di ricontatto',
          desc: 'L’80% delle vendite si chiude dopo 3–5 contatti, ma i dipendenti abbandonano il cliente al primo «ci penso».',
          tag: 'Soluzione pronta',
        },
        {
          badge: 'Costi',
          title: 'Costi del personale e turnover',
          desc: 'Ogni nuova assunzione aumenta i costi fissi aziendali senza garantire un aumento proporzionale del fatturato.',
          tag: 'Soluzione pronta',
        },
        {
          badge: 'Lingue',
          title: 'Barriera linguistica con i turisti',
          desc: 'Il personale va in difficoltà con richieste complesse di turisti stranieri in inglese, tedesco o francese.',
          tag: 'Soluzione pronta',
        },
        {
          badge: 'Notte & Weekend',
          title: 'Perdite fuori orario lavorativo',
          desc: 'I contatti arrivati la sera o nel fine settimana si raffreddano e sfumano prima del lunedì mattina.',
          tag: 'Soluzione pronta',
        },
      ],
    },
    comparison: {
      title: 'Gestione tradizionale vs Venditore AI 24/7',
      subtitle: 'Un confronto trasparente di costi ed efficienza per l’imprenditore',
      humanCol: 'Personale tradizionale',
      aiCol: 'Venditore AI Intelligente 24/7',
      rows: [
        { human: 'Stipendi, contributi, ferie e malattie indipendentemente dai risultati', ai: 'Canone mensile fisso e trasparente senza costi nascosti' },
        { human: 'Errori dovuti a stanchezza, disattenzione e fretta', ai: 'Risposte istantanee, cortesi e precise secondo le linee guida aziendali' },
        { human: 'Perdita di motivazione, burnout e frequente turnover del personale', ai: 'Gestisce picchi di traffico e centinaia di chat contemporaneamente' },
        { human: 'Richieste perse la sera, di notte, nei weekend e festivi', ai: 'Operativo 24/7 senza pause né ferie' },
      ],
    },
    matrix: {
      title: 'Matrice comparativa delle funzionalità',
      subtitle: 'Perché i vecchi chatbot a pulsanti e lo staff tradizionale sono meno efficienti',
      headers: {
        feature: 'Funzionalità',
        ai: 'Venditore AI 24/7',
        bot: 'Chatbot a pulsanti',
        human: 'Personale tradizionale',
      },
      rows: [
        { feat: 'Comprensione del linguaggio naturale e refusi', ai: 'Sì ', bot: 'No (solo tasti)', human: 'Sì' },
        { feat: 'Conversazione fluida in 30+ lingue', ai: 'Sì (Istantaneo)', bot: 'No', human: 'Raramente' },
        { feat: 'Tempo di risposta nei messaggi', ai: '1–3 secondi', bot: '1–3 secondi', human: '10–60 minuti' },
        { feat: 'Follow-up automatico e promemoria', ai: 'Sì (Personalizzato)', bot: 'Spam broadcast', human: 'Spesso dimenticato' },
        { feat: 'Qualificazione di budget ed esigenze', ai: 'Sì (Esperto)', bot: 'No', human: 'Incostante' },
        { feat: 'Disponibilità 24 ore su 24 e 7 giorni su 7', ai: 'Sì', bot: 'Sì', human: 'No' },
        { feat: 'Sincronizzazione automatica con CRM', ai: 'Sì', bot: 'Parziale', human: 'Manuale con errori' },
      ],
    },
    features: {
      badge: 'FUNZIONALITÀ DEL SISTEMA',
      title: '8 capacità chiave del venditore intelligente',
      subtitle: 'Tutti gli strumenti indispensabili per accogliere lead, fare consulenza e chiudere ordini',
      items: [
        { title: 'Risposta istantanea in 1 secondo', desc: 'Accoglie il cliente su WhatsApp, Telegram o sul sito prima che abbandoni la pagina.' },
        { title: 'Consulenza su tutto il catalogo', desc: 'Conosce caratteristiche tecniche, ingredienti, taglie, giacenze e listini prezzi.' },
        { title: 'Qualificazione automatica del lead', desc: 'Pone le domande giuste, identifica il budget, le necessità e la propensione all’acquisto.' },
        { title: 'Incasso pagamenti e prenotazioni', desc: 'Genera link di pagamento sicuri e inserisce le prenotazioni direttamente nel calendario.' },
        { title: 'Follow-up intelligente e recupero carrelli', desc: 'Ricorda con eleganza ai clienti i preventivi aperti o gli appuntamenti in sospeso.' },
        { title: 'Supporto in 30 lingue internazionali', desc: 'Riconosce la lingua del cliente e risponde con perfetta naturalezza grammaticale.' },
        { title: 'Passaggio fluido all’operatore umano', desc: 'In caso di domande complesse, inoltra subito la conversazione con la cronologia al team.' },
        { title: 'Sincronizzazione CRM in tempo reale', desc: 'Aggiorna anagrafiche, tag e stati di trattativa direttamente nel vostro gestionale.' },
      ],
    },
    dimensions: {
      badge: '5 DIMENSIONI DI EFFICIENZA',
      title: '5 dimensioni di resa: Umano vs AI',
      subtitle: 'Differenze oggettive tra un collaboratore e un sistema automatizzato',
      items: [
        { title: 'Velocità di risposta', metric: '1 sec vs 20 min', humanText: 'In media 15-45 minuti di attesa, perdita fino al 40% dei lead caldi', aiText: 'Risposta immediata in 1-2 secondi 24 ore su 24' },
        { title: 'Precisione delle informazioni', metric: '100% precisione', humanText: 'Dimentica promozioni in corso, sbaglia prezzi o condizioni di consegna', aiText: 'Conoscenza perfetta e costante di tutte le procedure aziendali' },
        { title: 'Capacità di gestione', metric: '1000+ chat', humanText: 'Massimo 3-5 chat in parallelo prima di andare sotto stress', aiText: 'Nessun limite al numero di conversazioni simultanee' },
        { title: 'Costi di gestione', metric: 'Risparmio fino al 75%', humanText: 'Stipendio, contributi, ferie, postazione di lavoro e formazione', aiText: 'Abbonamento mensile chiaro e prevedibile senza costi extra' },
        { title: 'Orario operativo', metric: '365 giorni l’anno', humanText: '8 ore al giorno con pause pranzo, ferie e festività', aiText: 'Servizio continuo 24/7/365 senza interruzioni' },
      ],
    },
    simulator: {
      badge: 'SIMULATORE INTERATTIVO',
      title: 'Prova il simulatore nel tuo settore',
      subtitle: 'Scegli la tua categoria e scopri come l’AI qualifica i lead, risponde alle domande e guida alla prenotazione o acquisto.',
      statusOnline: 'Online • Risposta in 1 secondo',
      responseTime: 'Adesso',
      modalBtn: 'RICHIEDI UN ASSISTENTE AI PER IL TUO BUSINESS',
      niches: [
        {
          id: 'retail',
          title: 'Negozi, boutique e showroom',
          badge: 'Retail & Moda',
          description: 'Risponde su disponibilità taglie, composizione tessuti, prezzi, riserva i capi e invia il link per l’acquisto.',
          chat: [
            { sender: 'client', text: 'Buonasera! È disponibile l’abito in seta verde smeraldo nella taglia M?' },
            { sender: 'bot', text: 'Buonasera! Sì, l’abito in seta «Smeraldo» (taglia M) è attualmente disponibile in showroom al prezzo di 160 €. Desidera che lo metta da parte per una prova o preferisce la spedizione express?' },
            { sender: 'client', text: 'Me lo metta da parte per favore! Mi invia l’indirizzo dello showroom?' },
            { sender: 'bot', text: 'Con piacere! Il capo è riservato per 24 ore a suo nome. Lo showroom è aperto dalle 10:00 alle 20:00 (Via Roma, 45). La aspettiamo per la prova!' }
          ]
        },
        {
          id: 'tourism',
          title: 'Turismo, noleggio barche ed escursioni',
          badge: 'Travel & Esperienze',
          description: 'Risponde immediatamente ai viaggiatori, propone itinerari, concorda gli orari e incassa gli acconti.',
          chat: [
            { sender: 'client', text: 'Salve! È possibile prenotare un tour privato in barca per domani per 4 persone?' },
            { sender: 'bot', text: 'Buongiorno! Sì, per domani abbiamo disponibilità alle 14:30 e alle 17:00 (al tramonto) con skipper dedicato, aperitivo e prosecco inclusi. Costo: 140 € per 2 ore di navigazione.' },
            { sender: 'client', text: 'Il tour al tramonto alle 17:00 è perfetto! Come possiamo confermare?' },
            { sender: 'bot', text: 'Ottima scelta! Le ho inviato il link sicuro per bloccare la data. Riceverà subito la posizione esatta del molo e il contatto diretto del capitano!' }
          ]
        },
        {
          id: 'clinic',
          title: 'Cliniche, studi dentistici e centri estetici',
          badge: 'Salute & Beauty',
          description: 'Fissa gli appuntamenti negli slot liberi dei medici, aggiorna il gestionale e invia promemoria automatici.',
          chat: [
            { sender: 'client', text: 'Buongiorno, vorrei prenotare una seduta di igiene dentale per questo venerdì dopo le 17:00.' },
            { sender: 'bot', text: 'Buongiorno! Venerdì abbiamo due slot disponibili con l’igienista: alle 17:30 e alle 18:45. La seduta completa ha un costo di 80 €. Quale orario preferisce?' },
            { sender: 'client', text: 'Perfetto per le 17:30.' },
            { sender: 'bot', text: 'Appuntamento confermato per venerdì alle 17:30! Il giorno prima le invieremo un comodo promemoria su WhatsApp.' }
          ]
        },
        {
          id: 'rental',
          title: 'Autonoleggio, flotte e transfer',
          badge: 'Noleggio & Transfer',
          description: 'Verifica la disponibilità dei veicoli, calcola il preventivo con cauzione e raccoglie i documenti per il contratto.',
          chat: [
            { sender: 'client', text: 'Salve, avrei bisogno di un SUV premium per il weekend con consegna all’aeroporto.' },
            { sender: 'bot', text: 'Buongiorno! Il SUV è disponibile da venerdì ore 18:00 a domenica ore 20:00. Tariffa: 180 €/giorno con copertura KASKO totale inclusa. Preferisce la guida autonoma o con conducente?' },
            { sender: 'client', text: 'Guida autonoma. Quali documenti servono?' },
            { sender: 'bot', text: 'Bastano patente di guida valida e documento di identità. Può inviare le foto direttamente in questa chat per preparare subito il contratto!' }
          ]
        },
        {
          id: 'restaurant',
          title: 'Ristoranti, banchetti e bistrot',
          badge: 'HoReCa & Food',
          description: 'Prenota tavoli, illustra il menù, gestisce intolleranze e conferma le prenotazioni senza telefonate.',
          chat: [
            { sender: 'client', text: 'Buonasera! Vorrei prenotare un tavolo in terrazza per 2 persone per questo sabato alle 20:00.' },
            { sender: 'bot', text: 'Buonasera! Sì, per sabato alle 20:00 abbiamo un tavolo panoramico fronte terrazza. Festeggiate una ricorrenza speciale (anniversario, compleanno)?' },
            { sender: 'client', text: 'Sì, è il compleanno di mia moglie!' },
            { sender: 'bot', text: 'Meraviglioso! Abbiamo riservato il tavolo migliore e prepareremo una sorpresa dallo chef. Vi aspettiamo sabato alle 20:00!' }
          ]
        },
        {
          id: 'b2b',
          title: 'Servizi, ville e settore B2B',
          badge: 'Real Estate & B2B',
          description: 'Qualifica il budget dei clienti, seleziona gli immobili adatti e inoltra il contatto caldo all’agente.',
          chat: [
            { sender: 'client', text: 'Salve, cerchiamo una villa con piscina per una vacanza di 3 giorni, budget circa 1.200 €.' },
            { sender: 'bot', text: 'Buongiorno! Abbiamo 3 opzioni ideali con vista panoramica, piscina riscaldata e giardino. Quanti ospiti sarete in totale?' },
            { sender: 'client', text: '6 adulti e 2 bambini.' },
            { sender: 'bot', text: 'La soluzione perfetta è Villa Panorama (4 camere da letto, ampio salone e area BBQ). Le ho inviato il catalogo fotografico. Desidera che la metta in contatto con il property manager per le date?' }
          ]
        }
      ]
    },
    channels: {
      badge: 'OMNICANALITÀ',
      title: 'Tutti i canali di comunicazione in un unico sistema',
      subtitle: 'Colleghiamo il tuo assistente AI a tutti i canali usati dai tuoi clienti',
      items: [
        { name: 'WhatsApp Business', desc: 'Il canale con la più alta conversione per vendite dirette e assistenza rapida.', tag: 'Top Europa' },
        { name: 'Telegram', desc: 'Notifiche istantanee, canali e chat dirette con i clienti più tecnologici.', tag: 'Alto valore' },
        { name: 'Instagram Direct & FB', desc: 'Risposte automatiche ai commenti sotto i post, reazioni alle Stories e messaggi Direct.', tag: 'Social Media' },
        { name: 'Widget Web Interattivo', desc: 'Chat live sul tuo sito che accoglie i visitatori e li trasforma in contatti caldi.', tag: 'Sul sito' },
        { name: 'Viber & SMS', desc: 'Ampia copertura e recapito garantito per promemoria e avvisi urgenti.', tag: 'Affidabile' },
        { name: 'Email & Moduli Web', desc: 'Elaborazione automatica delle richieste arrivate dai moduli di contatto del sito.', tag: 'Automazione' },
      ],
    },
    calculator: {
      badge: 'ANALISI COSTI ED EFFICIENZA',
      title: 'Calcolatore delle vendite perse',
      subtitle: 'Scopri quanto fatturato perde la tua azienda a causa di ritardi nelle risposte e follow-up dimenticati',
      inquiriesLabel: 'Richieste e contatti al giorno',
      avgCheckLabel: 'Scontrino medio per ordine (€)',
      lostPercentLabel: '% contatti persi per mancata risposta rapida',
      lostRevenueLabel: 'Fatturato mensile perso stimato:',
      savedHoursLabel: 'Ore di lavoro risparmiate al mese:',
      currency: '€',
      ctaBtn: 'BLOCCA LE PERDITE E ATTIVA L’ASSISTENTE',
    },
    faq: {
      badge: 'DOMANDE E RISPOSTE',
      title: 'Domande frequenti',
      subtitle: 'Tutto quello che c’è da sapere sull’implementazione del venditore AI',
      items: [
        { q: 'In quanto tempo viene attivato il sistema?', a: 'La configurazione iniziale e l’addestramento dell’AI sui materiali aziendali richiedono 24–48 ore. Ci occupiamo noi di caricare catalogo, configurare integrazioni e testare i flussi.' },
        { q: 'Cosa accade se un cliente pone una domanda fuori standard?', a: 'L’assistente comunica cortesemente che verificherà con un consulente e inoltra istantaneamente la chat con tutta la cronologia al vostro staff su WhatsApp o CRM.' },
        { q: 'Con quali CRM si integra l’assistente?', a: 'Ci integriamo con HubSpot, Salesforce, Zoho, Bitrix24, Google Calendar, Notion e qualsiasi gestionale tramite API o Webhook.' },
        { q: 'L’assistente è in grado di gestire i messaggi vocali?', a: 'Sì, trascrive ed elabora i messaggi vocali inviati dai clienti e può rispondere sia via testo che con messaggi audio generati con voce naturale.' },
      ],
    },
    cta: {
      badge: 'ATTIVAZIONE IN 48 ORE',
      title: 'Pronto a smettere di perdere clienti e automatizzare le vendite?',
      subtitle: 'Invia una richiesta: prepareremo una demo su misura per la tua nicchia entro 24 ore.',
      btn: 'RICHIEDI UN PREVENTIVO E LA DEMO GRATUITA',
    },
    modal: {
      title: 'RICHIEDI L’ASSISTENTE AI 24/7',
      subtitle: 'Lascia il tuo numero di telefono: ti ricontatteremo su WhatsApp o Telegram con una proposta personalizzata.',
    }
  },
  en: {
    badge: 'NEXT-GENERATION CUSTOMER SERVICE',
    title: 'Your sales and customer support department works ',
    titleAccent: '24/7',
    subtitle: 'Our digital AI sales assistant engages website and messenger visitors in 1 second on WhatsApp, Telegram, Instagram Direct, and Web. It knows all your products, pricing, and services, speaks 30 languages fluently, qualifies inquiries, and closes deals autonomously.',
    btnTryDemo: 'TRY FREE DEMO ASSISTANT',
    bullets: {
      zap: '1-sec response — zero lost customers',
      filter: 'Full catalog and pricing consulting',
      globe: 'Fluent in 30+ world languages',
      settings: 'CRM and messenger integration in 48 hours',
    },
    metrics: {
      dialogsCount: '1,200,000+',
      dialogsLabel: 'Customer conversations handled',
      assistantsCount: '350+',
      assistantsLabel: 'Active AI sales assistants deployed',
      growthCount: '+38%',
      growthLabel: 'Average conversion growth',
    },
    tabs: {
      pains: 'Business Pains',
      comparison: 'Comparison',
      niches: 'Industry Solutions',
      channels: 'Communication Channels',
      calculator: 'ROI Calculator',
    },
    pains: {
      badge: 'THE SALES & SUPPORT REALITY',
      title: 'Why do high-intent customers leave without buying even with great products?',
      subtitle: 'You are vulnerable to human factors. When staff is busy, offline, or off-duty, hot leads turn to competitors.',
      conclusion: 'Humans get tired, distracted, and overwhelmed.',
      conclusionAccent: 'Our AI sales engine operates flawlessly 24/7!',
      items: [
        {
          badge: 'Delays',
          title: 'Delayed response times',
          desc: 'A prospect texts on WhatsApp or web. The rep is busy — 5 minutes later, they already purchased from your competitor.',
          tag: 'Solved with AI',
        },
        {
          badge: 'Lost Leads',
          title: 'Dropped hot inquiries',
          desc: 'Staff forgets to call back, fails to handle hesitation, and loses track of chats in congested messenger inboxes.',
          tag: 'Solved with AI',
        },
        {
          badge: 'Follow-ups',
          title: 'Neglected follow-ups',
          desc: '80% of sales require 3–5 touches, but reps often give up after the prospect’s first «I will think about it».',
          tag: 'Solved with AI',
        },
        {
          badge: 'Payroll',
          title: 'Rising salaries and overhead',
          desc: 'Hiring additional staff inflates fixed payroll and training costs without guaranteeing sales performance.',
          tag: 'Solved with AI',
        },
        {
          badge: 'Languages',
          title: 'Language barriers with tourists',
          desc: 'Staff struggles when answering complex questions from international clients in English, German, or French.',
          tag: 'Solved with AI',
        },
        {
          badge: 'Off-hours',
          title: 'Revenue loss during nights & weekends',
          desc: 'Inquiries submitted on Friday evening or weekends go cold by Monday morning and are lost forever.',
          tag: 'Solved with AI',
        },
      ],
    },
    comparison: {
      title: 'Traditional Staff vs 24/7 AI Seller',
      subtitle: 'A clear side-by-side comparison of costs and operational efficiency',
      humanCol: 'Traditional Staff',
      aiCol: '24/7 Smart AI Seller',
      rows: [
        { human: 'Salaries, taxes, vacation, and sick leave regardless of results', ai: 'Fixed, affordable monthly subscription with zero hidden fees' },
        { human: 'Human errors caused by fatigue, rush, and inattention', ai: 'Instant, polite, and precise answers strictly aligned with company protocols' },
        { human: 'Loss of motivation, burnout, and frequent employee turnover', ai: 'Easily handles traffic surges and hundreds of concurrent chats' },
        { human: 'Missed calls and unread messages during evenings and weekends', ai: 'Available 24/7 with zero downtime' },
      ],
    },
    matrix: {
      title: 'Capability Comparison Matrix',
      subtitle: 'Why legacy button-based chatbots and traditional staff fall short',
      headers: {
        feature: 'Feature / Capability',
        ai: '24/7 AI Seller',
        bot: 'Legacy Button Bots',
        human: 'Traditional Staff',
      },
      rows: [
        { feat: 'Natural language understanding and typo tolerance', ai: 'Yes ', bot: 'No (Buttons only)', human: 'Yes' },
        { feat: 'Fluent multilingual support in 30+ languages', ai: 'Yes (Instant)', bot: 'No', human: 'Rarely' },
        { feat: 'Messenger response speed', ai: '1–3 seconds', bot: '1–3 seconds', human: '10–60 minutes' },
        { feat: 'Automated follow-ups and cart recovery', ai: 'Yes (Smart script)', bot: 'Spam broadcast', human: 'Often forgotten' },
        { feat: 'Budget & intent lead qualification', ai: 'Yes (Expert)', bot: 'No', human: 'Inconsistent' },
        { feat: '24/7 non-stop availability', ai: 'Yes', bot: 'Yes', human: 'No' },
        { feat: 'Direct CRM and messenger synchronization', ai: 'Yes', bot: 'Partial', human: 'Manual with errors' },
      ],
    },
    features: {
      badge: 'SYSTEM CAPABILITIES',
      title: '8 Key Capabilities of the Smart AI Seller',
      subtitle: 'All necessary tools to capture leads, provide consultations, and close deals in messaging apps',
      items: [
        { title: 'Instant 1-Second Response', desc: 'Welcomes prospective clients on WhatsApp, Telegram, or Web before they bounce.' },
        { title: 'Comprehensive Catalog Consulting', desc: 'Knows full specifications, dimensions, ingredients, availability, and pricing.' },
        { title: 'Lead Qualification Checklist', desc: 'Asks targeted questions to assess intent, budget, and readiness to purchase.' },
        { title: 'Payment Links & Booking Engine', desc: 'Generates secure checkout links and schedules bookings directly in your calendar.' },
        { title: 'Intelligent Follow-ups & Reminders', desc: 'Gently re-engages prospective buyers with abandoned inquiries or pending estimates.' },
        { title: '30+ International Languages', desc: 'Detects the customer’s language automatically and converses with zero accent.' },
        { title: 'Seamless Human Escalation', desc: 'Hands off complex inquiries to your human team with full conversational history.' },
        { title: 'Real-time CRM & Stock Sync', desc: 'Updates deal stages, tags, and contacts directly in your CRM infrastructure.' },
      ],
    },
    dimensions: {
      badge: '5 EFFICIENCY DIMENSIONS',
      title: '5 Dimensions of Performance: Human vs AI',
      subtitle: 'Objective differences between a human employee and an automated AI system',
      items: [
        { title: 'Response Speed', metric: '1 sec vs 20 min', humanText: '15-45 minutes average wait time, losing up to 40% of hot leads', aiText: 'Instant response in 1-2 seconds 24/7' },
        { title: 'Knowledge Accuracy', metric: '100% accuracy', humanText: 'Forgets active promos, mixes up pricing or delivery terms', aiText: 'Flawless recall of catalog specifications and business rules' },
        { title: 'Handling Capacity', metric: '1,000+ chats', humanText: 'Max 3-5 concurrent chats before service quality degrades', aiText: 'Unlimited simultaneous conversations with zero queue' },
        { title: 'Operating Cost', metric: 'Up to 75% savings', humanText: 'Payroll, taxes, benefits, workplace setup, and training', aiText: 'Predictable monthly subscription with no hidden expenses' },
        { title: 'Operating Hours', metric: '365 days a year', humanText: '8 hours/day with lunch breaks, sick leave, and holidays', aiText: 'Continuous 24/7/365 coverage without fatigue or downtime' },
      ],
    },
    simulator: {
      badge: 'INTERACTIVE TEST DRIVE',
      title: 'Test the AI simulator for your industry',
      subtitle: 'Select your sector to see how the AI assistant qualifies leads, answers questions, and drives bookings or sales.',
      statusOnline: 'Online • 1-second response',
      responseTime: 'Just now',
      modalBtn: 'DEPLOY THIS AI ASSISTANT FOR YOUR BUSINESS',
      niches: [
        {
          id: 'retail',
          title: 'Stores, Boutiques & Showrooms',
          badge: 'Retail & Fashion',
          description: 'Answers size, material, and price inquiries, reserves items, and sends payment links directly in chat.',
          chat: [
            { sender: 'client', text: 'Good evening! Do you have the silk emerald midi dress in size M available?' },
            { sender: 'bot', text: 'Good evening! Yes, the silk dress in Emerald (Size M) is in stock at our showroom for 160 €. Would you like me to hold it for a fitting or arrange express courier delivery?' },
            { sender: 'client', text: 'Please hold it for me! Could you also send the showroom address?' },
            { sender: 'bot', text: 'With pleasure! We have reserved it for you for 24 hours. Our showroom is open from 10:00 to 20:00 (Via Roma, 45). We look forward to your visit!' }
          ]
        },
        {
          id: 'tourism',
          title: 'Tourism, Boat Rentals & Tours',
          badge: 'Travel & Tours',
          description: 'Replies instantly, coordinates schedules, customizes itineraries, and collects booking deposits.',
          chat: [
            { sender: 'client', text: 'Hello! Can I book a private boat tour for 4 people tomorrow?' },
            { sender: 'bot', text: 'Hello! Yes, tomorrow at 14:30 and 17:00 (sunset cruise) our premium speed boat with skipper is available. Drinks and snacks are included. Price: 140 € for 2 hours.' },
            { sender: 'client', text: 'The 17:00 sunset tour is perfect! How can I reserve it?' },
            { sender: 'bot', text: 'Great choice! I have sent you a secure booking link. As soon as confirmed, I will send the exact dock GPS coordinates and captain’s direct contact!' }
          ]
        },
        {
          id: 'clinic',
          title: 'Clinics, Dental & Beauty Salons',
          badge: 'Healthcare & Beauty',
          description: 'Schedules open doctor and stylist appointments, syncs with your calendar, and sends visit reminders.',
          chat: [
            { sender: 'client', text: 'Hello, can I schedule a dental hygiene appointment this Friday after 17:00?' },
            { sender: 'bot', text: 'Hello! This Friday the hygienist has two available slots: 17:30 and 18:45. The complete hygiene session is 80 €. Which time works best for you?' },
            { sender: 'client', text: 'Let’s book 17:30.' },
            { sender: 'bot', text: 'You are booked for Friday at 17:30! We will send a convenient reminder via WhatsApp the day before.' }
          ]
        },
        {
          id: 'rental',
          title: 'Car Rentals, Fleet & Transfers',
          badge: 'Rental & Transport',
          description: 'Checks vehicle availability, provides deposit details, and collects ID photos for rapid contract creation.',
          chat: [
            { sender: 'client', text: 'Hi, I need a premium SUV for the weekend with airport delivery.' },
            { sender: 'bot', text: 'Hello! The SUV is available from Friday 18:00 to Sunday 20:00. Rate: 180 €/day with full CASCO insurance included. Do you prefer self-drive or with a chauffeur?' },
            { sender: 'client', text: 'Self-drive. What documents are needed?' },
            { sender: 'bot', text: 'Just a valid passport and driver’s license (2+ years experience). You can send photos right here in this chat to prepare the contract immediately!' }
          ]
        },
        {
          id: 'restaurant',
          title: 'Restaurants, Banquet Halls & Cafes',
          badge: 'HoReCa & Dining',
          description: 'Books tables, explains menus and allergens, confirms reservations without phone tag.',
          chat: [
            { sender: 'client', text: 'Good evening! Can I reserve a terrace table for 2 people this Saturday at 19:30?' },
            { sender: 'bot', text: 'Good evening! Yes, for Saturday at 19:30 we have a wonderful panoramic terrace table. Are you celebrating a special occasion (anniversary, birthday)?' },
            { sender: 'client', text: 'Yes, it’s my wife’s birthday!' },
            { sender: 'bot', text: 'Wonderful! We have reserved our best table for you and will arrange a complimentary treat from the chef. See you Saturday at 19:30!' }
          ]
        },
        {
          id: 'b2b',
          title: 'Professional Services, Villas & B2B',
          badge: 'Real Estate & B2B',
          description: 'Qualifies budget, gathers property requirements, schedules viewings, and transfers warm leads to brokers.',
          chat: [
            { sender: 'client', text: 'Hello, we are looking to rent a luxury countryside villa for a 3-day holiday, budget up to 1,200 €.' },
            { sender: 'bot', text: 'Hello! We have 3 great options featuring panoramic views, heated pool, and private garden. How many guests will be staying?' },
            { sender: 'client', text: '6 adults and 2 children.' },
            { sender: 'bot', text: 'Villa Panorama (4 bedrooms, spacious lounge, and BBQ area) is an ideal fit. I have attached the photo catalog. Would you like me to connect you with our manager to lock the dates?' }
          ]
        }
      ]
    },
    channels: {
      badge: 'OMNICHANNEL',
      title: 'All Popular Communication Channels in One System',
      subtitle: 'Connect your AI seller to the messaging apps your customers already use',
      items: [
        { name: 'WhatsApp Business', desc: 'Highest converting messenger for direct customer sales and rapid support.', tag: 'Messenger' },
        { name: 'Telegram', desc: 'Instant notifications, channels, groups, and direct client conversations.', tag: 'High Value' },
        { name: 'Instagram Direct & FB', desc: 'Automated responses to comments, Story mentions, and incoming Direct inquiries.', tag: 'Social Media' },
        { name: 'Interactive Web Widget', desc: 'Live web chat on your landing page that converts visitors before they leave.', tag: 'On site' },
        { name: 'Viber & SMS', desc: 'Reliable mass reach and guaranteed delivery for critical appointment reminders.', tag: 'Reliable' },
        { name: 'Email & Web Forms', desc: 'Autonomous processing of incoming contact form inquiries.', tag: 'Automation' },
      ],
    },
    calculator: {
      badge: 'ROI & ECONOMICS',
      title: 'Lost Revenue Calculator',
      subtitle: 'Calculate how much revenue your business loses due to delayed responses and missed customer inquiries',
      inquiriesLabel: 'Daily incoming leads and inquiries',
      avgCheckLabel: 'Average transaction value ($ / €)',
      lostPercentLabel: '% lost deals due to delayed response',
      lostRevenueLabel: 'Estimated monthly lost revenue:',
      savedHoursLabel: 'Team hours saved per month:',
      currency: '€',
      ctaBtn: 'STOP REVENUE LOSS & CONNECT AI SELLER',
    },
    faq: {
      badge: 'QUESTIONS & ANSWERS',
      title: 'Frequently Asked Questions',
      subtitle: 'Everything you need to know about launching and integrating your 24/7 AI seller',
      items: [
        { q: 'How fast can the AI seller be deployed?', a: 'Initial setup and neural model training on your business materials takes 24–48 hours. We handle knowledge ingestion, integrations, and dialogue testing.' },
        { q: 'What happens when a customer asks an atypical question?', a: 'The AI politely notes it will check with a specialist and immediately forwards the entire dialogue history to your team via Telegram or CRM.' },
        { q: 'Which CRMs are supported out of the box?', a: 'We integrate with HubSpot, Salesforce, Zoho, Bitrix24, Google Calendar, Notion, and any custom platform via REST API and webhooks.' },
        { q: 'Can the assistant process voice messages?', a: 'Yes, the AI accurately transcribes voice messages from customers and can reply with text or high-quality synthesized voice.' },
      ],
    },
    cta: {
      badge: 'DEPLOY WITHIN 48 HOURS',
      title: 'Ready to stop losing deals and automate your sales?',
      subtitle: 'Submit an inquiry — we will build a tailored demo scenario for your industry in 24 hours.',
      btn: 'GET TAILORED ESTIMATE & DEMO',
    },
    modal: {
      title: 'GET 24/7 AI ASSISTANT DEMO',
      subtitle: 'Leave your phone number — an AI specialist will contact you on WhatsApp or Telegram with a custom plan.',
    }
  }
};
