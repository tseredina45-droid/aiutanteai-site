/** Рекламные страницы для России: только русский язык и только Telegram */
const RU_PAGES = ['/yandex-direct', '/cards', '/primerka'];

export const isRuPage = (pathname: string | null) => RU_PAGES.includes(pathname ?? '');
