import { LanguageCode } from '../../types';

export interface VideoProductionLocaleData {
  badge: string;
  titleBefore: string;
  titleAccent: string;
  subtitle: string;
  showreelTitle: string;
  showreelSubtitle: string;
  btnCalculateShort: string;
  scenariosTitle: string;
  scenarios: {
    strong: string;
    text: string;
  }[];
  btnCalculate: string;
  modalTitle: string;
  modalTitleSubmitted: string;
  stepLabel: (step: number) => string;
  stepCompleted: (pct: number) => string;
  step1: {
    title: string;
    options: string[];
  };
  step2: {
    title: string;
    options: string[];
  };
  step3: {
    title: string;
    options: string[];
  };
  step4: {
    title: string;
    options: string[];
  };
  step5: {
    summaryTitle: string;
    summaryPurpose: string;
    summaryDuration: string;
    summaryDeadline: string;
    phoneLabel: string;
    phonePlaceholder: string;
    privacyAgree: string;
    submitBtn: string;
    submitting: string;
  };
  nav: {
    prev: string;
    next: string;
  };
  success: {
    title: string;
    desc: string;
    closeBtn: string;
  };
}

export const videoProductionTranslations: Record<LanguageCode, VideoProductionLocaleData> = {
  ru: {
    badge: 'AI & КОММЕРЧЕСКИЙ ВИДЕО-ПРОДАКШН',
    titleBefore: 'Создаем видео для рекламы',
    titleAccent: 'и коммерческого использования',
    subtitle: 'Точно попадем в ваш стиль и Tone of Voice бренда. Создаем ролики любой длительности: от вирусных Reels/Shorts до промо-фильмов и видеопрезентаций.',
    showreelTitle: 'Коммерческий шоурил Aiutante AI',
    showreelSubtitle: 'Монтаж • Графика • Звук • AI-аватары',
    btnCalculateShort: 'РАССЧИТАТЬ',
    scenariosTitle: 'Смонтируем красивое видео:',
    scenarios: [
      {
        strong: 'Если у вас есть примеры и референсы',
        text: ' — повторим стилистику и улучшим визуал.',
      },
      {
        strong: 'Если у вас есть снятые материалы',
        text: ' — сделаем динамичный рекламный монтаж со звуком.',
      },
      {
        strong: 'Если есть только фото и сценарий',
        text: ' — оживим кадры, добавим эффекты и AI-дикторов.',
      },
      {
        strong: 'Или создадим видео с 0 под ключ',
        text: ' — от идеи и сценария до финального рендера.',
      },
    ],
    btnCalculate: 'РАССЧИТАТЬ СТОИМОСТЬ',
    modalTitle: 'РАСЧЕТ СОЗДАНИЯ ВИДЕО',
    modalTitleSubmitted: 'ЗАЯВКА ПРИНЯТА',
    stepLabel: (step: number) => `Шаг ${step} из 5`,
    stepCompleted: (pct: number) => `${pct}% заполнено`,
    step1: {
      title: '1. Для чего предназначается видео?',
      options: [
        'Реклама и привлечение клиентов',
        'Набирать просмотры в Reels, Shorts и TikTok',
        'Повышение узнаваемости бренда и доверия',
        'Привлечение кадров и HR-бренд',
        'Обучение и онбординг сотрудников',
      ],
    },
    step2: {
      title: '2. Какая предполагаемая длительность видео?',
      options: [
        '10–15 секунд (микро-Reels)',
        '30 секунд (стандартная реклама)',
        '1–3 минуты (промо-обзор)',
        '3+ минут (презентация/обучение)',
        'Пока не знаю (нужен совет)',
      ],
    },
    step3: {
      title: '3. В какие сроки необходимо готовое видео?',
      options: [
        'Срочно (в течение 1–3 дней)',
        'В ближайшую неделю',
        'В этом месяце',
        'Планирую на будущее / узнаю цену',
      ],
    },
    step4: {
      title: '4. Что для вас самое важное при создании видео?',
      options: [
        'Минимальный срок сдачи',
        'Оптимальный бюджет и экономия',
        'Максимальное качество и кинематографичность',
        'Все вышеперечисленное в балансе',
      ],
    },
    step5: {
      summaryTitle: 'Ваш выбор:',
      summaryPurpose: 'Цель:',
      summaryDuration: 'Длительность:',
      summaryDeadline: 'Срок:',
      phoneLabel: '5. Ваш номер телефона (WhatsApp / Telegram / Viber)',
      phonePlaceholder: '+39 / +44 / +7 / +1 ...',
      privacyAgree: 'Согласен с политикой конфиденциальности и обработкой данных',
      submitBtn: 'ОТПРАВИТЬ И ПОЛУЧИТЬ РАСЧЕТ',
      submitting: 'ОТПРАВКА ДАННЫХ...',
    },
    nav: {
      prev: 'НАЗАД',
      next: 'ДАЛЕЕ',
    },
    success: {
      title: 'Спасибо! Заявка успешно отправлена',
      desc: 'Готовим расчет и в ближайшее время свяжемся с вами в WhatsApp, Telegram или Viber.',
      closeBtn: 'ЗАКРЫТЬ',
    },
  },
  it: {
    badge: 'AI & PRODUZIONE VIDEO COMMERCIALE',
    titleBefore: 'Creiamo video per la pubblicità',
    titleAccent: 'e l’uso commerciale',
    subtitle: 'Perfettamente allineati allo stile e al Tone of Voice del tuo marchio. Produciamo video di qualsiasi durata: dai Reels/Shorts virali a spot promozionali e presentazioni aziendali.',
    showreelTitle: 'Showreel commerciale Aiutante AI',
    showreelSubtitle: 'Montaggio • Grafica • Audio • Avatar AI',
    btnCalculateShort: 'CALCOLA',
    scenariosTitle: 'Realizziamo video impeccabili:',
    scenarios: [
      {
        strong: 'Se hai esempi e referenze',
        text: ' — replicheremo lo stile migliorando l’impatto visivo.',
      },
      {
        strong: 'Se possiedi filmati già registrati',
        text: ' — realizzeremo un montaggio dinamico con sound design.',
      },
      {
        strong: 'Se hai solo foto e un’idea',
        text: ' — daremo vita alle immagini con effetti e speaker AI.',
      },
      {
        strong: 'Oppure creiamo video da zero chiavi in mano',
        text: ' — dall’idea e sceneggiatura fino al rendering finale.',
      },
    ],
    btnCalculate: 'CALCOLA IL PREVENTIVO',
    modalTitle: 'CALCOLO PRODUZIONE VIDEO',
    modalTitleSubmitted: 'RICHIESTA RICEVUTA',
    stepLabel: (step: number) => `Passo ${step} di 5`,
    stepCompleted: (pct: number) => `${pct}% completato`,
    step1: {
      title: '1. Qual è l’obiettivo principale del video?',
      options: [
        'Pubblicità e acquisizione nuovi clienti',
        'Ottenere visualizzazioni su Reels, Shorts e TikTok',
        'Aumentare la notorietà e la fiducia del brand',
        'Recruiting e reputazione aziendale (HR)',
        'Formazione e onboarding del personale',
      ],
    },
    step2: {
      title: '2. Qual è la durata stimata del video?',
      options: [
        '10–15 secondi (micro-Reels)',
        '30 secondi (spot pubblicitario standard)',
        '1–3 minuti (video promozionale / presentazione)',
        '3+ minuti (presentazione aziendale / formazione)',
        'Non so ancora (richiedo consiglio)',
      ],
    },
    step3: {
      title: '3. Entro quando è necessario il video finito?',
      options: [
        'Urgente (entro 1–3 giorni)',
        'Entro la prossima settimana',
        'Durante questo mese',
        'Pianificazione futura / richiesta preventivo',
      ],
    },
    step4: {
      title: '4. Qual è l’aspetto più importante per te?',
      options: [
        'Tempi di consegna rapidissimi',
        'Miglior rapporto qualità/prezzo e risparmio',
        'Massima qualità cinematografica e grafica',
        'Equilibrio perfetto tra tutte le voci',
      ],
    },
    step5: {
      summaryTitle: 'Il tuo riepilogo:',
      summaryPurpose: 'Obiettivo:',
      summaryDuration: 'Durata:',
      summaryDeadline: 'Tempistiche:',
      phoneLabel: '5. Il tuo numero di telefono (WhatsApp / Telegram / Viber)',
      phonePlaceholder: '+39 / +44 / +1 / +7 ...',
      privacyAgree: 'Accetto l’informativa sulla privacy e il trattamento dei dati personali',
      submitBtn: 'INVIA E RICEVI IL PREVENTIVO',
      submitting: 'INVIO IN CORSO...',
    },
    nav: {
      prev: 'INDIETRO',
      next: 'AVANTI',
    },
    success: {
      title: 'Grazie! Richiesta inviata con successo',
      desc: 'Stiamo preparando il preventivo e ti contatteremo a breve su WhatsApp, Telegram o Viber.',
      closeBtn: 'CHIUDI',
    },
  },
  en: {
    badge: 'AI & COMMERCIAL VIDEO PRODUCTION',
    titleBefore: 'Crafting high-impact video ads',
    titleAccent: 'and commercial growth',
    subtitle: 'Strictly tailored to your brand style and Tone of Voice. We produce videos of any length: from viral Reels/Shorts to full promo films and company presentations.',
    showreelTitle: 'Aiutante AI Commercial Showreel',
    showreelSubtitle: 'Editing • Motion Graphics • Sound • AI Avatars',
    btnCalculateShort: 'CALCULATE',
    scenariosTitle: 'We craft stunning videos for you:',
    scenarios: [
      {
        strong: 'If you have references or examples',
        text: ' — we will match the style and elevate visual quality.',
      },
      {
        strong: 'If you have raw footage',
        text: ' — we’ll create high-energy commercial edits with sound.',
      },
      {
        strong: 'If you only have photos and a script',
        text: ' — we animate stills with effects and AI presenters.',
      },
      {
        strong: 'Or we create videos from scratch',
        text: ' — from concept and copywriting to the final 4K render.',
      },
    ],
    btnCalculate: 'CALCULATE COST',
    modalTitle: 'VIDEO PRODUCTION ESTIMATE',
    modalTitleSubmitted: 'REQUEST RECEIVED',
    stepLabel: (step: number) => `Step ${step} of 5`,
    stepCompleted: (pct: number) => `${pct}% completed`,
    step1: {
      title: '1. What is the primary purpose of the video?',
      options: [
        'Advertising and customer acquisition',
        'Maximize views on Reels, Shorts, and TikTok',
        'Brand awareness and customer trust',
        'Talent recruitment and employer branding',
        'Staff onboarding and video tutorials',
      ],
    },
    step2: {
      title: '2. What is the expected video duration?',
      options: [
        '10–15 seconds (micro-Reels)',
        '30 seconds (standard commercial)',
        '1–3 minutes (promo overview)',
        '3+ minutes (in-depth showcase / tutorial)',
        'Not sure yet (need advice)',
      ],
    },
    step3: {
      title: '3. What is your turnaround timeline?',
      options: [
        'Urgent (within 1–3 days)',
        'Within the next week',
        'This month',
        'Planning ahead / checking pricing',
      ],
    },
    step4: {
      title: '4. What is your highest priority for this video?',
      options: [
        'Fastest possible turnaround',
        'Optimal budget and maximum cost efficiency',
        'Highest cinematic quality and visual polish',
        'A balanced mix of all the above',
      ],
    },
    step5: {
      summaryTitle: 'Your selection:',
      summaryPurpose: 'Purpose:',
      summaryDuration: 'Duration:',
      summaryDeadline: 'Deadline:',
      phoneLabel: '5. Your phone number (WhatsApp / Telegram / Viber)',
      phonePlaceholder: '+1 / +44 / +39 / +7 ...',
      privacyAgree: 'I agree to the privacy policy and data processing',
      submitBtn: 'SUBMIT AND GET ESTIMATE',
      submitting: 'SUBMITTING...',
    },
    nav: {
      prev: 'BACK',
      next: 'NEXT',
    },
    success: {
      title: 'Thank you! Your request has been sent',
      desc: 'We are preparing your estimate and will reach out shortly via WhatsApp, Telegram, or Viber.',
      closeBtn: 'CLOSE',
    },
  },
};
