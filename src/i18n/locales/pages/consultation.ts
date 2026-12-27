import { LanguageCode } from '../../types';

export interface ConsultationLocaleData {
  badge: string;
  title: string;
  titleAccent: string;
  audienceTitle: string;
  audienceRoles: string[];
  intro: string;
  stepsBadge: string;
  stepsTitle: string;
  stepsSubtitle: string;
  steps: {
    num: string;
    title: string;
    badge: string;
    desc: string;
    points: string[];
    example?: string;
  }[];
  checklistBadge: string;
  checklistTitle: string;
  checklistSubtitle: string;
  checklistItems: string[];
  checklistStatusReady: string;
  checklistStatusNotReady: string;
  checklistScoreLabel: string;
  mainTakeawayTitle: string;
  mainTakeawayText: string;
  faqTitle: string;
  faqSubtitle: string;
  faqItems: {
    q: string;
    a: string;
  }[];
}

export const consultationTranslations: Record<LanguageCode, ConsultationLocaleData> = {
  ru: {
    badge: 'ПАМЯТКА КЛИЕНТУ ПЕРЕД ВСТРЕЧЕЙ',
    title: 'Как подготовиться к консультации по',
    titleAccent: 'внедрению ИИ',
    audienceTitle: 'Для кого:',
    audienceRoles: [
      'Собственников бизнеса',
      'Руководителей и топ-менеджеров',
      'Сотрудников, которые участвуют в принятии решений по автоматизации и внедрению ИИ',
    ],
    intro:
      'Чтобы консультация со специалистом была максимально конкретной, предметной и полезной, подготовьте 6 вещей.',
    stepsBadge: '6 ПУНКТОВ ДЛЯ ПОДГОТОВКИ',
    stepsTitle: 'Что подготовить к встрече',
    stepsSubtitle: 'Чем точнее вы опишете процессы и задачи, тем легче подобрать эффективное решение.',
    steps: [
      {
        num: '1',
        title: 'О бизнесе',
        badge: 'Кратко расскажите',
        desc: 'Базовая информация о компании (на 2–3 минуты):',
        points: [
          'Чем занимается компания и что продаёт',
          'Кто ваши клиенты (B2B, B2C, портрет покупателя)',
          'Сколько человек в команде',
        ],
        example: 'Пример: «Продаем мебель на заказ. Клиенты — физлица и дизайнеры. В отделе продаж 4 менеджера».',
      },
      {
        num: '2',
        title: 'О проблемах',
        badge: '3–5 задач',
        desc: 'Назовите 3–5 задач, которые сейчас требуют больше всего времени, денег или ресурсов:',
        points: [
          'Обработка заявок и ночные обращения',
          'Ответы клиентам по каталогу и ценам',
          'Подготовка документов, КП и счетов',
          'Создание контента для соцсетей и сайта',
          'Отчётность и сведение таблиц',
          'Поиск информации и квалификация лидов',
        ],
        example: 'Пример: «Менеджеры тратят по 3 часа в день на ответы на однотипные вопросы в WhatsApp».',
      },
      {
        num: '3',
        title: 'Реальные примеры',
        badge: '2–5 примеров',
        desc: 'Подготовьте 2–5 примеров типовых задач или рабочих материалов:',
        points: [
          'Документы, регламенты и шаблоны',
          'Входящие заявки от клиентов',
          'Реальные переписки менеджеров с клиентами',
          'Таблицы (Excel, Google Sheets)',
          'Типовые отчёты',
        ],
        example: 'Пример: «Скриншоты диалогов в WhatsApp и типовой файл прайс-листа с условиями».',
      },
      {
        num: '4',
        title: 'Используемые системы',
        badge: 'Инструменты',
        desc: 'Перечислите основные инструменты и сервисы команды:',
        points: [
          'CRM-системы (amoCRM, Bitrix24, HubSpot и др.)',
          'Корпоративная и клиентская почта',
          'Мессенджеры (WhatsApp, Telegram, Viber)',
          'Таблицы (Google Таблицы, Excel)',
          'Учётные системы (1С, МойСклад, ERP)',
          'Другие профильные сервисы',
        ],
        example: 'Пример: «amoCRM + WhatsApp Business для продаж, Google Таблицы для учета и 1С для счетов».',
      },
      {
        num: '5',
        title: 'Примерные цифры',
        badge: 'По возможности',
        desc: 'Укажите ориентировочные метрики (точных расчетов не требуется):',
        points: [
          'Объём заявок или документов в день / месяц',
          'Количество задействованных сотрудников',
          'Сколько времени занимает выполнение основных задач',
        ],
        example: 'Пример: «Около 30 заявок в день, 3 менеджера тратят по 4 часа на переписки».',
      },
      {
        num: '6',
        title: 'Желаемый результат',
        badge: 'Цели',
        desc: 'Определите, чего именно вы хотите добиться с помощью ИИ:',
        points: [
          '↓ Сократить затраты',
          '↓ Сэкономить рабочее время',
          '↑ Увеличить продажи и конверсию',
          '↑ Ускорить обслуживание клиентов',
          '⚙ Автоматизировать рутину',
        ],
        example: 'Пример: «Отвечать клиентам за 3 секунды 24/7 и высвободить время менеджеров на крупные сделки».',
      },
    ],
    checklistBadge: 'ЧЕК-ЛИСТ ГОТОВНОСТИ',
    checklistTitle: 'Проверьте себя перед консультацией',
    checklistSubtitle: 'Отметьте пункты, которые вы уже подготовили:',
    checklistItems: [
      '1. Я могу за 2–3 минуты объяснить, чем занимается мой бизнес.',
      '2. Я определил 3–5 основных проблем или рутинных задач.',
      '3. У меня есть реальные примеры этих задач или материалов.',
      '4. Я знаю, какие системы и сервисы использует команда.',
      '5. Я могу назвать хотя бы примерные объёмы и затраты времени.',
      '6. Я понимаю, какого результата хочу добиться с помощью ИИ.',
    ],
    checklistStatusReady: 'Отлично! Вы готовы к консультации.',
    checklistStatusNotReady: 'Отметьте готовые пункты. Даже 3–4 подготовленных вопроса сделают консультацию ценной!',
    checklistScoreLabel: 'Готовность к встрече:',
    mainTakeawayTitle: 'ГЛАВНОЕ',
    mainTakeawayText:
      'Не нужно заранее выбирать ИИ-сервисы или готовить техническое задание. Чем точнее вы опишете бизнес, текущие процессы, проблемы и желаемый результат, тем легче специалисту определить подходящие сценарии применения ИИ и предложить решение, которое действительно имеет практическую ценность для компании.',
    faqTitle: 'Частые вопросы о консультации',
    faqSubtitle: 'Коротко о том, как проходит встреча.',
    faqItems: [
      {
        q: 'Сколько длится консультация?',
        a: 'Обычно экспресс-консультация занимает 30–45 минут. Этого достаточно, чтобы разобрать процессы и составить план внедрения.',
      },
      {
        q: 'В каком формате проходит встреча?',
        a: 'Онлайн через Zoom, Google Meet или Telegram с демонстрацией экрана и показом работающих ИИ-сценариев.',
      },
      {
        q: 'Что будет итогом встречи?',
        a: 'Конкретный список подходящих ИИ-инструментов под ваши задачи, оценка сроков запуска и понимание окупаемости.',
      },
    ],
  },
  it: {
    badge: 'MEMORANDUM CLIENTE PRE-INCONTRO',
    title: 'Come prepararsi alla consulenza di',
    titleAccent: 'integrazione AI',
    audienceTitle: 'A chi è rivolto:',
    audienceRoles: [
      'Titolari d’azienda e imprenditori',
      'Direttori generali e manager',
      'Collaboratori che partecipano alle decisioni di automazione e AI',
    ],
    intro:
      'Affinché la consulenza con il nostro specialista sia concreta, mirata e utile per la tua azienda, ti basta preparare 6 elementi.',
    stepsBadge: '6 PUNTI DI PREPARAZIONE',
    stepsTitle: 'Cosa preparare per l’incontro',
    stepsSubtitle: 'Più descriverai chiaramente i processi, più rapida sarà l’individuazione della soluzione perfetta.',
    steps: [
      {
        num: '1',
        title: 'Il tuo business',
        badge: 'Descrizione sintetica',
        desc: 'Informazioni base sull’azienda (2–3 minuti):',
        points: [
          'Di cosa si occupa l’azienda e quali prodotti o servizi vende',
          'Chi sono i tuoi clienti (B2B, B2C, profilo acquirente)',
          'Quante persone compongono il team',
        ],
        example: 'Esempio: «Arredamento su misura. Clienti: privati e architetti. 4 addetti alle vendite».',
      },
      {
        num: '2',
        title: 'I problemi attuali',
        badge: '3–5 compiti',
        desc: 'Indica 3–5 compiti che richiedono più tempo, risorse o denaro:',
        points: [
          'Gestione richieste in entrata e messaggi notturni',
          'Risposte ripetitive su prezzi e catalogo',
          'Preparazione di preventivi, contratti e fatture',
          'Creazione di contenuti per social e web',
          'Reportistica e gestione fogli di calcolo',
          'Ricerca informazioni e qualifica dei lead',
        ],
        example: 'Esempio: «I commerciali spendono 3 ore al giorno a rispondere alle stesse domande su WhatsApp».',
      },
      {
        num: '3',
        title: 'Esempi reali',
        badge: '2–5 esempi',
        desc: 'Prepara 2–5 esempi concreti di compiti o materiali operativi:',
        points: [
          'Documenti, regolamenti e modelli',
          'Richieste reali ricevute dai clienti',
          'Conversazioni tipo dei venditori con i clienti',
          'Fogli di calcolo (Excel, Google Fogli)',
          'Report periodici',
        ],
        example: 'Esempio: «Screenshot di chat WhatsApp e listino prezzi con condizioni commerciali».',
      },
      {
        num: '4',
        title: 'Sistemi utilizzati',
        badge: 'Strumenti',
        desc: 'Elenca gli strumenti digitali utilizzati dal team:',
        points: [
          'Sistemi CRM (HubSpot, Salesforce, Bitrix24, ecc.)',
          'Email aziendale e piattaforme di posta',
          'App di messaggistica (WhatsApp, Telegram, Viber)',
          'Fogli di calcolo (Google Fogli, Excel)',
          'Sistemi gestionali/ERP',
          'Altri servizi specialistici',
        ],
        example: 'Esempio: «CRM + WhatsApp Business per le vendite, Google Fogli per le scorte e gestionale per le fatture».',
      },
      {
        num: '5',
        title: 'Metriche stimate',
        badge: 'Se possibile',
        desc: 'Indica volumi approssimativi e tempi impiegati:',
        points: [
          'Volume giornaliero o mensile di richieste o documenti',
          'Numero di addetti dedicati a questi processi',
          'Tempo impiegato per svolgere le attività di routine',
        ],
        example: 'Esempio: «Circa 30 richieste al giorno, 3 collaboratori impiegano 4 ore ciascuno».',
      },
      {
        num: '6',
        title: 'Risultato desiderato',
        badge: 'Obiettivi',
        desc: 'Definisci i traguardi principali che intendi raggiungere con l’AI:',
        points: [
          '↓ Ridurre i costi operativi',
          '↓ Risparmiare tempo di lavoro',
          '↑ Aumentare vendite e conversioni',
          '↑ Velocizzare l’assistenza ai clienti',
          '⚙ Automatizzare la routine',
        ],
        example: 'Esempio: «Rispondere ai clienti in 3 secondi 24/7 e liberare tempo per trattative strategiche».',
      },
    ],
    checklistBadge: 'CHECKLIST DI PREPARAZIONE',
    checklistTitle: 'Verifica prima della consulenza',
    checklistSubtitle: 'Spunta gli elementi che hai già a disposizione:',
    checklistItems: [
      '1. Posso spiegare in 2–3 minuti cosa fa la mia azienda.',
      '2. Ho individuato 3–5 problemi principali o compiti ripetitivi.',
      '3. Ho a disposizione esempi reali di compiti o materiali.',
      '4. Conosco i sistemi e i software usati dal team.',
      '5. Posso indicare volumi approssimativi e tempi impiegati.',
      '6. Ho chiaro quale risultato voglio ottenere con l’AI.',
    ],
    checklistStatusReady: 'Perfetto! Sei pronto per la consulenza.',
    checklistStatusNotReady: 'Spunta gli elementi pronti. Anche 3–4 punti renderanno l’incontro di grande valore!',
    checklistScoreLabel: 'Stato di preparazione:',
    mainTakeawayTitle: 'REGOLA PRINCIPALE',
    mainTakeawayText:
      'Non serve scegliere preventivamente i software AI o preparare un capitolato tecnico. Più descriverai con precisione il business, i processi correnti, i problemi e il risultato desiderato, più sarà semplice individuare la soluzione AI più efficace per la tua azienda.',
    faqTitle: 'Domande frequenti',
    faqSubtitle: 'Come si svolge l’incontro.',
    faqItems: [
      {
        q: 'Quanto dura la consulenza?',
        a: 'La sessione dura di norma 30–45 minuti, sufficienti per esaminare i processi e definire la roadmap di attivazione.',
      },
      {
        q: 'In quale modalità si svolge?',
        a: 'Online tramite Zoom, Google Meet o Telegram con condivisione schermo e demo operative.',
      },
      {
        q: 'Cosa riceverò al termine?',
        a: 'Un quadro chiaro degli strumenti AI adatti al tuo caso, tempi di avvio e stima dell’impatto economico.',
      },
    ],
  },
  en: {
    badge: 'CLIENT PRE-MEETING BRIEF',
    title: 'How to Prepare for an AI',
    titleAccent: 'Consultation',
    audienceTitle: 'For whom:',
    audienceRoles: [
      'Business owners & founders',
      'Executives & department leaders',
      'Team members involved in business automation and AI adoption decisions',
    ],
    intro:
      'To make your consultation as actionable, clear, and high-impact as possible, simply prepare 6 key items.',
    stepsBadge: '6 PREPARATION POINTS',
    stepsTitle: 'What to prepare before the meeting',
    stepsSubtitle: 'The clearer you describe your workflows, the faster we determine the optimal solution.',
    steps: [
      {
        num: '1',
        title: 'About Your Business',
        badge: 'Brief overview',
        desc: 'Fundamental company info (2–3 minutes):',
        points: [
          'What the company does and which products or services it sells',
          'Who your customers are (B2B, B2C, buyer persona)',
          'How many team members work in the company',
        ],
        example: 'Example: "Custom furniture manufacturing. Clients: homeowners and designers. 4 sales reps."',
      },
      {
        num: '2',
        title: 'Key Bottlenecks',
        badge: '3–5 tasks',
        desc: 'Name 3–5 tasks that currently consume the most time, money, or staff:',
        points: [
          'Inbound inquiry handling and after-hours messages',
          'Repetitive customer questions on catalogs and pricing',
          'Drafting proposals, contracts, and invoices',
          'Content creation for social media and website',
          'Reporting and spreadsheet updates',
          'Information search and lead qualification',
        ],
        example: 'Example: "Sales reps spend 3 hours daily answering repetitive WhatsApp queries."',
      },
      {
        num: '3',
        title: 'Real-World Samples',
        badge: '2–5 examples',
        desc: 'Gather 2–5 representative samples or operational materials:',
        points: [
          'Documents, guidelines, and templates',
          'Actual customer inquiries',
          'Representative customer chat logs',
          'Spreadsheets (Excel, Google Sheets)',
          'Recurring reports',
        ],
        example: 'Example: "WhatsApp chat screenshots and a standard price list file."',
      },
      {
        num: '4',
        title: 'Current Tech Stack',
        badge: 'Tools',
        desc: 'List the digital software used by your team:',
        points: [
          'CRM platforms (HubSpot, Salesforce, Bitrix24, etc.)',
          'Corporate email and communication tools',
          'Messaging apps (WhatsApp, Telegram, Viber)',
          'Spreadsheets (Google Sheets, Excel)',
          'ERP/accounting systems',
          'Other specialized software',
        ],
        example: 'Example: "CRM + WhatsApp Business for sales, Google Sheets for inventory, and ERP for billing."',
      },
      {
        num: '5',
        title: 'Estimated Metrics',
        badge: 'Rough estimates',
        desc: 'Provide ballpark estimates (exact numbers not required):',
        points: [
          'Daily or monthly volume of inquiries or documents',
          'Number of employees dedicated to these tasks',
          'Hours spent daily on routine workflows',
        ],
        example: 'Example: "Around 30 inquiries daily, 3 reps spend ~4 hours each on chats."',
      },
      {
        num: '6',
        title: 'Desired Outcome',
        badge: 'Goals',
        desc: 'Define what specific results you want to achieve with AI:',
        points: [
          '↓ Reduce operational costs',
          '↓ Save valuable employee time',
          '↑ Increase sales and conversion rates',
          '↑ Accelerate customer service response time',
          '⚙ Automate routine workflows',
        ],
        example: 'Example: "Instant 3-second 24/7 replies and freeing team time for high-value sales."',
      },
    ],
    checklistBadge: 'READINESS CHECKLIST',
    checklistTitle: 'Self-check before the consultation',
    checklistSubtitle: 'Check off the items you have prepared:',
    checklistItems: [
      '1. I can explain in 2–3 minutes what my business does.',
      '2. I have identified 3–5 key problems or routine tasks.',
      '3. I have real-world samples or materials ready.',
      '4. I know which software and tools my team uses.',
      '5. I can share approximate numbers on volume and time spent.',
      '6. I have a clear vision of the results I want to achieve with AI.',
    ],
    checklistStatusReady: 'Outstanding! You are ready for the consultation.',
    checklistStatusNotReady: 'Check off items as you prepare. Even 3–4 points make the session immensely valuable!',
    checklistScoreLabel: 'Meeting Readiness:',
    mainTakeawayTitle: 'CORE PRINCIPLE',
    mainTakeawayText:
      'You do not need to pre-select AI tools or write complex technical specifications. The clearer you describe your real business, workflows, bottlenecks, and desired outcome, the easier it is to identify the most valuable AI solutions for your company.',
    faqTitle: 'Frequently Asked Questions',
    faqSubtitle: 'How the meeting is conducted.',
    faqItems: [
      {
        q: 'How long is the consultation?',
        a: 'The session typically lasts 30–45 minutes, which is ample time to review your processes and outline next steps.',
      },
      {
        q: 'How is the session conducted?',
        a: 'Online via Zoom, Google Meet, or Telegram with live screen sharing.',
      },
      {
        q: 'What do I receive afterwards?',
        a: 'A clear overview of tailored AI tools for your needs, launch timelines, and expected business impact.',
      },
    ],
  },
};
