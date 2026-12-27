'use client';

import * as React from 'react';
import {
  Building2,
  HeartHandshake,
  Car,
  UtensilsCrossed,
  Shirt,
  Scissors,
  Hotel,
  Stethoscope,
  Dumbbell,
  Compass,
  Wrench,
  Briefcase,
  GraduationCap,
  Sparkles,
  Armchair,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';
import { useI18n } from '@/i18n';

interface NicheItem {
  title: string;
  category: string;
  description: string;
  icon: React.ElementType;
}

export function BusinessNichesSection() {
  const { t, language } = useI18n();

  const row1Niches: NicheItem[] = React.useMemo(() => {
    if (language === 'it') {
      return [
        {
          title: 'Agenzie immobiliari',
          category: 'Real Estate & Ville',
          description: 'Selezione appartamenti, qualificazione budget e appuntamenti visite 24/7',
          icon: Building2,
        },
        {
          title: 'Eventi & Wedding planner',
          category: 'Matrimoni & Eventi',
          description: 'Consulenza per sposi, verifica disponibilità location e preventivi stimati',
          icon: HeartHandshake,
        },
        {
          title: 'Noleggio auto & transfer',
          category: 'Autonoleggio & Lusso',
          description: 'Prenotazione auto, verifica patenti e contratti di noleggio digitali',
          icon: Car,
        },
        {
          title: 'Ristoranti, bar & caffè',
          category: 'HoReCa & Food',
          description: 'Prenotazione tavoli, allergeni, menù degustazione e conferme su WhatsApp',
          icon: UtensilsCrossed,
        },
        {
          title: 'Boutique di moda & showroom',
          category: 'Fashion & Retail',
          description: 'Prova virtuale dei look, verifica taglie e assistenza all’acquisto 24/7',
          icon: Shirt,
        },
        {
          title: 'Saloni di bellezza & SPA',
          category: 'Beauty & Wellness',
          description: 'Prenotazione appuntamenti istantanea su WhatsApp e promemoria automatici',
          icon: Scissors,
        },
        {
          title: 'Hotel & boutique villa',
          category: 'Hospitality & Turismo',
          description: 'Accoglienza ospiti internazionali in 30 lingue e prenotazione servizi extra',
          icon: Hotel,
        },
      ];
    }
    if (language === 'en') {
      return [
        {
          title: 'Real Estate Agencies',
          category: 'Real Estate & Villas',
          description: 'Property matching, budget qualification, and 24/7 tour scheduling',
          icon: Building2,
        },
        {
          title: 'Wedding & Event Planning',
          category: 'Weddings & Events',
          description: 'Client consultation, venue availability checks, and preliminary cost estimates',
          icon: HeartHandshake,
        },
        {
          title: 'Car Rentals & Transfers',
          category: 'Car Rental & Luxury',
          description: 'Car bookings, license verification, and fast online rental contracts',
          icon: Car,
        },
        {
          title: 'Restaurants, Cafes & Bars',
          category: 'HoReCa & Dining',
          description: 'Table reservations, menu consultation, allergens, and automated confirmations',
          icon: UtensilsCrossed,
        },
        {
          title: 'Clothing Stores & Boutiques',
          category: 'Fashion & Showrooms',
          description: 'Virtual try-on lookbooks, size recommendations, and purchase closing',
          icon: Shirt,
        },
        {
          title: 'Hair Salons & Spas',
          category: 'Beauty & Wellness',
          description: 'Instant WhatsApp appointment booking, service pricing, and visit reminders',
          icon: Scissors,
        },
        {
          title: 'Hotels & Boutique Resorts',
          category: 'Hospitality & Travel',
          description: 'Welcoming global guests in 30 languages, early check-in, and tour bookings',
          icon: Hotel,
        },
      ];
    }
    return [
      {
        title: 'Агентство недвижимости',
        category: 'Недвижимость & Виллы',
        description: 'Подбор апартаментов, квалификация бюджета и назначение просмотров 24/7',
        icon: Building2,
      },
      {
        title: 'Организация свадеб & Event',
        category: 'Праздники & Свадьбы',
        description: 'Консультация молодоженов, бронь дат площадок и расчет ориентировочной сметы',
        icon: HeartHandshake,
      },
      {
        title: 'Прокат авто & трансфер',
        category: 'Автопрокат & Люкс',
        description: 'Бронь кабриолетов, проверка водительских прав и быстрое онлайн-оформление аренды',
        icon: Car,
      },
      {
        title: 'Рестораны, кафе & бары',
        category: 'HoReCa & Гастрономия',
        description: 'Резерв лучших столиков, консультация по меню, аллергенам и подтверждение броней',
        icon: UtensilsCrossed,
      },
      {
        title: 'Магазины одежды & бутики',
        category: 'Fashion & Шоурумы',
        description: 'Виртуальная примерка луков на фото клиента, подбор размеров и дожим к покупке',
        icon: Shirt,
      },
      {
        title: 'Парикмахерские & салоны',
        category: 'Beauty & Спа',
        description: 'Моментальная запись к мастерам в WhatsApp, расчет стоимости услуг и напоминания',
        icon: Scissors,
      },
      {
        title: 'Отели & бутик-виллы',
        category: 'Гостиничный бизнес',
        description: 'Встреча иностранных гостей на 30 языках, раннее заселение и бронь сервисов',
        icon: Hotel,
      },
    ];
  }, [language]);

  const row2Niches: NicheItem[] = React.useMemo(() => {
    if (language === 'it') {
      return [
        {
          title: 'Studi dentistici & cliniche',
          category: 'Medicina & Salute',
          description: 'Consulto preliminare, prenotazione slot liberi dei medici e invio promemoria',
          icon: Stethoscope,
        },
        {
          title: 'Palestre & fitness club',
          category: 'Sport & Fitness',
          description: 'Presentazione abbonamenti, iscrizione prove gratuite e recupero iscritti',
          icon: Dumbbell,
        },
        {
          title: 'Tour operator & guide',
          category: 'Turismo & Escursioni',
          description: 'Presentazione itinerari esclusivi, selezione date e preventivo immediato',
          icon: Compass,
        },
        {
          title: 'Autofficine & detailing',
          category: 'Automotive & Tuning',
          description: 'Preventivi da listino ricambi, prenotazione tagliandi e trattamenti carrozzeria',
          icon: Wrench,
        },
        {
          title: 'Studi legali & servizi B2B',
          category: 'Consulenza & B2B',
          description: 'Raccolta dati iniziali, qualificazione budget e fissazione appuntamento',
          icon: Briefcase,
        },
        {
          title: 'Scuole online & academy',
          category: 'EdTech & Formazione',
          description: 'Riscaldamento lead pre-webinar, risposte sui corsi e vendita percorsi',
          icon: GraduationCap,
        },
        {
          title: 'Interior design & arredo',
          category: 'Design & Arredamento',
          description: 'Raccolta referenze dai clienti, stima preliminare e inoltro all’architetto',
          icon: Armchair,
        },
      ];
    }
    if (language === 'en') {
      return [
        {
          title: 'Dental Clinics & Healthcare',
          category: 'Medicine & Health',
          description: 'Initial triage, booking doctor calendar slots, and sending visit guidelines',
          icon: Stethoscope,
        },
        {
          title: 'Fitness Clubs & Gyms',
          category: 'Fitness & Wellness',
          description: 'Membership presentations, trial workout bookings, and lead reactivation',
          icon: Dumbbell,
        },
        {
          title: 'Travel Agencies & Guides',
          category: 'Tourism & Tours',
          description: 'Curated tour presentations, date selection, and instant trip pricing',
          icon: Compass,
        },
        {
          title: 'Auto Repair & Detailing',
          category: 'Automotive & Service',
          description: 'Fixed-price repair estimates, scheduling diagnostics, and detailing bookings',
          icon: Wrench,
        },
        {
          title: 'Legal & B2B Consulting',
          category: 'Consulting & B2B',
          description: 'Collecting project intake, qualifying budget, and scheduling consultations',
          icon: Briefcase,
        },
        {
          title: 'Online Academies & Courses',
          category: 'EdTech & Education',
          description: 'Pre-webinar nurturing, answering curriculum questions, and course enrollment',
          icon: GraduationCap,
        },
        {
          title: 'Interior Design & Furniture',
          category: 'Design & Architecture',
          description: 'Collecting client visual references, preliminary quotes, and designer routing',
          icon: Armchair,
        },
      ];
    }
    return [
      {
        title: 'Стоматологии & клиники',
        category: 'Медицина & Здоровье',
        description: 'Первичная консультация, запись на свободные слоты врачей и отправка памяток',
        icon: Stethoscope,
      },
      {
        title: 'Фитнес-клубы & студии',
        category: 'Спорт & Здоровье',
        description: 'Презентация клубных карт, запись на пробные тренировки и реактивация базы',
        icon: Dumbbell,
      },
      {
        title: 'Турагентства & гиды',
        category: 'Туризм & Экскурсии',
        description: 'Презентация авторских туров, подбор дат и моментальный расчет поездок',
        icon: Compass,
      },
      {
        title: 'Автосервисы & детейлинг',
        category: 'Автосервис & Тюнинг',
        description: 'Расчет стоимости работ по прайсу, запись на диагностику и полировку',
        icon: Wrench,
      },
      {
        title: 'Юридические & B2B услуги',
        category: 'Консалтинг & Услуги',
        description: 'Сбор вводных данных, квалификация платежеспособности и назначение встречи',
        icon: Briefcase,
      },
      {
        title: 'Онлайн-школы & курсы',
        category: 'EdTech & Образование',
        description: 'Прогрев лидов перед вебинарами, ответы на вопросы о программе и продажа курсов',
        icon: GraduationCap,
      },
      {
        title: 'Дизайн интерьеров & мебель',
        category: 'Дизайн & Мебель',
        description: 'Сбор референсов от заказчиков, предварительный расчет и передача дизайнеру',
        icon: Armchair,
      },
    ];
  }, [language]);

  const scrollRef = React.useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = React.useState(0);
  const totalColumns = row1Niches.length;

  const getColStep = (container: HTMLDivElement) => {
    const firstChild = container.firstElementChild as HTMLElement | null;
    const gap = 16;
    return firstChild ? firstChild.offsetWidth + gap : 340;
  };

  const scrollToColumn = React.useCallback((index: number) => {
    const container = scrollRef.current;
    if (!container) return;
    const normalized = ((index % totalColumns) + totalColumns) % totalColumns;
    const colWidth = getColStep(container);
    container.scrollTo({
      left: normalized * colWidth,
      behavior: 'smooth',
    });
    setActiveIndex(normalized);
  }, [totalColumns]);

  const handlePrev = () => {
    const container = scrollRef.current;
    if (!container) return;
    if (container.scrollLeft <= 16) {
      const maxLeft = container.scrollWidth - container.clientWidth;
      container.scrollTo({ left: maxLeft, behavior: 'smooth' });
      const colWidth = getColStep(container);
      setActiveIndex(Math.min(totalColumns - 1, Math.round(maxLeft / colWidth)));
    } else {
      const colWidth = getColStep(container);
      const prevIdx = Math.max(0, Math.round(container.scrollLeft / colWidth) - 1);
      scrollToColumn(prevIdx);
    }
  };

  const handleNext = () => {
    const container = scrollRef.current;
    if (!container) return;
    if (container.scrollLeft + container.clientWidth >= container.scrollWidth - 16) {
      scrollToColumn(0);
    } else {
      const colWidth = getColStep(container);
      const nextIdx = Math.min(totalColumns - 1, Math.round(container.scrollLeft / colWidth) + 1);
      scrollToColumn(nextIdx);
    }
  };

  const handleScroll = () => {
    const container = scrollRef.current;
    if (!container) return;
    const colWidth = getColStep(container);
    const newIndex = Math.round(container.scrollLeft / colWidth);
    if (newIndex >= 0 && newIndex < totalColumns && newIndex !== activeIndex) {
      setActiveIndex(newIndex);
    }
  };

  function NicheCard({ item }: { item: NicheItem }) {
    const Icon = item.icon;
    return (
      <div className="w-full bg-white rounded-2xl p-4 sm:p-5 border border-slate-200 shadow-md hover:shadow-lg hover:border-[#0171fe]/40 transition-all text-left group">
        <div className="flex items-center gap-2.5 sm:gap-3 mb-2.5">
          <div className="h-10 w-10 rounded-xl bg-blue-50/80 text-[#0171fe] border border-slate-200 flex items-center justify-center shrink-0 transition-colors">
            <Icon className="h-5 w-5" />
          </div>
          <div className="min-w-0 flex-1">
            <span className="text-xs font-bold uppercase tracking-wider text-[#0158c7] block truncate">
              {item.category}
            </span>
            <h3 className="text-sm font-bold text-[#03103b] truncate">
              {item.title}
            </h3>
          </div>
        </div>
        <p className="text-xs text-[#334155] leading-relaxed font-medium line-clamp-2">
          {item.description}
        </p>
      </div>
    );
  }

  return (
    <section id="niches" className="w-full py-4 sm:py-6">
      <div className="max-w-6xl mx-auto w-full px-3 sm:px-6 lg:px-8">
        {/* Заголовок секции на джинсовом фоне */}
        <div className="max-w-3xl mx-auto text-center space-y-3 sm:space-y-4 mb-6 sm:mb-8">
          <div className="inline-flex items-center gap-1.5 sm:gap-2 rounded-full border border-blue-200 bg-blue-50 px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-[#0171fe]">
            <Sparkles className="h-4 w-4 text-[#0171fe]" />
            <span>{t.home.niches.badge}</span>
          </div>

          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-black tracking-tight text-[#03103b] leading-tight">
            {t.home.niches.title}
          </h2>

          <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-medium max-w-2xl mx-auto">
            {t.home.niches.subtitle}
          </p>
        </div>

        {/* Статичная карусель карточек с переключением по стрелкам */}
        <div className="relative">
          {/* Левая стрелка (на десктопе и планшете по бокам) */}
          <button
            type="button"
            onClick={handlePrev}
            aria-label={language === 'it' ? 'Precedente' : language === 'en' ? 'Previous' : 'Предыдущие сферы'}
            className="hidden sm:flex absolute -left-3 md:-left-5 top-1/2 -translate-y-1/2 z-20 h-11 w-11 md:h-12 md:w-12 rounded-full bg-[#0171fe] text-white border-2 border-white shadow-xl hover:bg-[#03103b] active:scale-95 transition-all items-center justify-center cursor-pointer"
          >
            <ChevronLeft className="h-6 w-6" />
          </button>

          {/* Правая стрелка (на десктопе и планшете по бокам) */}
          <button
            type="button"
            onClick={handleNext}
            aria-label={language === 'it' ? 'Successivo' : language === 'en' ? 'Next' : 'Следующие сферы'}
            className="hidden sm:flex absolute -right-3 md:-right-5 top-1/2 -translate-y-1/2 z-20 h-11 w-11 md:h-12 md:w-12 rounded-full bg-[#0171fe] text-white border-2 border-white shadow-xl hover:bg-[#03103b] active:scale-95 transition-all items-center justify-center cursor-pointer"
          >
            <ChevronRight className="h-6 w-6" />
          </button>

          {/* Контейнер со слайдами (2 ряда карточек в каждой колонке) */}
          <div
            ref={scrollRef}
            onScroll={handleScroll}
            className="flex gap-4 overflow-x-auto scroll-smooth snap-x snap-mandatory py-2 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
          >
            {row1Niches.map((item1, idx) => {
              const item2 = row2Niches[idx];
              return (
                <div
                  key={`col-${idx}`}
                  className="snap-start shrink-0 w-full sm:w-[calc(50%-8px)] lg:w-[calc(33.333%-10.67px)] space-y-3 sm:space-y-4"
                >
                  <NicheCard item={item1} />
                  {item2 && <NicheCard item={item2} />}
                </div>
              );
            })}
          </div>

          {/* Панель управления стрелками и индикаторами снизу (удобно на мобильных и ПК) */}
          <div className="mt-5 flex items-center justify-center gap-4">
            <button
              type="button"
              onClick={handlePrev}
              aria-label={language === 'it' ? 'Precedente' : language === 'en' ? 'Previous' : 'Назад'}
              className="flex h-10 w-10 rounded-full bg-[#0171fe] text-white border-2 border-white shadow-md hover:bg-[#03103b] active:scale-95 transition-all items-center justify-center cursor-pointer"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            <div className="flex items-center gap-1.5">
              {row1Niches.map((_, idx) => (
                <button
                  key={`dot-${idx}`}
                  type="button"
                  onClick={() => scrollToColumn(idx)}
                  aria-label={language === 'it' ? `Diapositiva ${idx + 1}` : language === 'en' ? `Slide ${idx + 1}` : `Слайд ${idx + 1}`}
                  className="p-2 -m-1 inline-flex items-center justify-center cursor-pointer focus:outline-none"
                >
                  <span
                    className={`h-2.5 rounded-full transition-all block ${
                      activeIndex === idx
                        ? 'w-7 bg-[#3bd52b]'
                        : 'w-2.5 bg-slate-300 hover:bg-slate-400'
                    }`}
                  />
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={handleNext}
              aria-label={language === 'it' ? 'Successivo' : language === 'en' ? 'Next' : 'Вперед'}
              className="flex h-10 w-10 rounded-full bg-[#0171fe] text-white border-2 border-white shadow-md hover:bg-[#03103b] active:scale-95 transition-all items-center justify-center cursor-pointer"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Нижний акцентный бейдж на джинсовом фоне */}
        <div className="mt-6 sm:mt-8 pt-4 sm:pt-6 flex flex-wrap items-center justify-center gap-2 sm:gap-3 text-center text-xs sm:text-sm text-slate-600 font-medium px-4 sm:px-6">
          <span className="inline-block w-2.5 h-2.5 rounded-full bg-[#3bd52b] shrink-0 shadow-sm" />
          <span>
            {language === 'it'
              ? 'Non trovi il tuo settore? Configuriamo un assistente AI su misura per i tuoi processi aziendali in 48 ore.'
              : language === 'en'
              ? 'Can’t find your industry? We deploy custom AI sales assistants for your unique business workflows in 48 hours.'
              : 'Не нашли свою сферу? Настроим персонального AI-ассистента под любые индивидуальные бизнес-процессы за 48 часов.'}
          </span>
        </div>
      </div>
    </section>
  );
}
