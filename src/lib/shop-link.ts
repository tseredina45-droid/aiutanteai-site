const SOCIAL = /^(www\.|m\.)?(instagram|vk|ok|facebook|tiktok|youtube|pinterest|threads)\.(com|ru|net)$|^(t\.me|telegram\.me|wildberries\.ru|www\.wildberries\.ru|ozon\.ru|www\.ozon\.ru|(www\.)?(amazon|ebay)\.(it|com)|(www\.)?etsy\.com)$/i;

/** Похоже ли на ссылку на магазин: сайт, страница в соцсети или @имя. Голый адрес соцсети без страницы не подходит */
export function isShopLink(value: string) {
  const link = value.trim();
  if (!link || link.length > 300) return false;
  if (/^@[\w.]{3,}$/.test(link)) return true;
  const match = link.match(/^(?:https?:\/\/)?((?:[a-zа-яё0-9-]+\.)+[a-zа-яё]{2,})([/?#]\S*)?$/i);
  if (!match) return false;
  const path = (match[2] || '').replace(/^\/+/, '');
  return !SOCIAL.test(match[1]) || path.length > 0;
}

export const SHOP_LINK_ERROR = 'Добавьте ссылку на ваш сайт, магазин или страницу в соцсети.';
