/** Рекламные страницы для России: только русский язык и только Telegram */
const RU_PAGES = ['/yandex-direct', '/cards', '/primerka'];

export const isRuPage = (pathname: string | null) => RU_PAGES.includes(pathname ?? '');

/** Итальянские страницы услуг: всегда на итальянском, WhatsApp и Telegram */
export const isItPage = (pathname: string | null) => (pathname ?? '').startsWith('/it/');

/** Страницы карточек и примерки на языке сайта. На английском страницы карточек нет */
export const SERVICE_PAGES = {
  ru: { cards: '/cards', fit: '/primerka' },
  it: { cards: '/it/schede-prodotto', fit: '/it/prova-abiti' },
  en: { cards: null, fit: '/try-on' },
} as const;
