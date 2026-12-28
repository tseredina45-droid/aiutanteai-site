'use server';

import { headers } from 'next/headers';
import { leadFormSchema, LeadFormData } from '@/lib/validators/lead';
import { createLead } from '@/db/queries/leads';

export type ActionResponse = {
  success: boolean;
  message: string;
  errors?: Record<string, string[]>;
};

/**
 * Server Action для безопасной обработки формы заявки
 */
export async function submitLeadAction(
  prevState: ActionResponse | null,
  formData: FormData
): Promise<ActionResponse> {
  try {
    const rawData: Record<string, unknown> = {
      name: formData.get('name') || undefined,
      phone: formData.get('phone'),
      email: formData.get('email') || undefined,
      message: formData.get('message') || undefined,
      agreeToPolicy: formData.get('agreeToPolicy') === 'true' || formData.get('agreeToPolicy') === 'on',
      website: formData.get('website') || undefined, // Honeypot
    };

    // Валидация Zod
    const validated = leadFormSchema.safeParse(rawData);

    if (!validated.success) {
      const fieldErrors = validated.error.flatten().fieldErrors;
      return {
        success: false,
        message: 'Пожалуйста, проверьте правильность заполнения полей',
        errors: fieldErrors,
      };
    }

    const data = validated.data;

    // Защита от ботов: если honeypot поле заполнено — фиктивный успех
    if (data.website && data.website.trim().length > 0) {
      console.warn('Bot detected via honeypot field');
      return {
        success: true,
        message: 'Спасибо! Ваша заявка успешно принята.',
      };
    }

    // Сбор метаданных запроса
    const headersList = headers();
    const ipAddress =
      headersList.get('x-forwarded-for')?.split(',')[0].trim() ||
      headersList.get('x-real-ip') ||
      'unknown';
    const userAgent = headersList.get('user-agent') || 'unknown';
    const referer = headersList.get('referer') || '';

    // Сохранение в базу (если она подключена). Ошибка базы не должна терять заявку
    let saved = false;
    try {
      saved = Boolean(
        await createLead({
          name: data.name,
          phone: data.phone,
          email: data.email || null,
          message: data.message || null,
          source_url: referer,
          ip_address: ipAddress,
          user_agent: userAgent,
        })
      );
    } catch (dbError) {
      console.error('Ошибка сохранения заявки в базу:', dbError);
    }

    // Уведомление в Telegram
    const notified = await sendTelegramNotification({
      name: data.name,
      phone: data.phone,
      email: data.email,
      message: data.message,
      sourceUrl: referer,
    });

    // Не показываем посетителю успех, если заявка никуда не дошла
    if (!saved && !notified) {
      console.error('Заявка не доставлена: проверьте TELEGRAM_BOT_TOKEN, TELEGRAM_CHAT_ID или DATABASE_URL');
      return { success: false, message: '' };
    }

    return {
      success: true,
      message: 'Спасибо! Ваша заявка успешно отправлена. Мы свяжемся с вами в ближайшее время.',
    };
  } catch (error) {
    console.error('Ошибка в submitLeadAction:', error);
    return {
      success: false,
      message: 'Произошла непредвиденная ошибка при отправке заявки. Попробуйте снова чуть позже.',
    };
  }
}

/**
 * Отправка сообщения в Telegram чат администратора
 */
async function sendTelegramNotification(payload: {
  name: string;
  phone: string;
  email?: string;
  message?: string;
  sourceUrl?: string;
}): Promise<boolean> {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;

  if (!token || !chatId) {
    return false;
  }

  const text = [
    `🌿 Новая заявка с сайта Aiutante AI`,
    ``,
    `👤 Имя: ${payload.name}`,
    `📞 Телефон: ${payload.phone}`,
    payload.email ? `✉️ Email: ${payload.email}` : null,
    payload.message ? `💬 Сообщение: ${payload.message}` : null,
    payload.sourceUrl ? `🔗 Страница: ${payload.sourceUrl}` : null,
  ]
    .filter(Boolean)
    .join('\n');

  // Кнопки под заявкой: открывают чат с клиентом, в WhatsApp ответ уже вписан
  const phone = toInternational(payload.phone);
  const hello = payload.name && !/^(клиент|не указан.*)$/i.test(payload.name) ? `Здравствуйте, ${payload.name}!` : 'Здравствуйте!';
  const reply = `${hello} Это Татьяна, Aiutante AI. Получила вашу заявку с сайта. Пришлите, пожалуйста, ссылку на ваш сайт или соцсети. Посмотрю и расскажу, что можно сделать.`;
  const buttons = phone && {
    inline_keyboard: [
      [{ text: 'Ответить в WhatsApp', url: `https://wa.me/${phone}?text=${encodeURIComponent(reply)}` }],
      [{ text: 'Найти в Telegram', url: `https://t.me/+${phone}` }],
    ],
  };

  const send = async (extra: Record<string, unknown>) => {
    try {
      const res = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ chat_id: chatId, text, ...extra }),
      });
      if (!res.ok) console.error('Telegram не принял уведомление:', res.status, await res.text());
      return res.ok;
    } catch (err) {
      console.error('Ошибка отправки уведомления в Telegram:', err);
      return false;
    }
  };

  // Если Telegram не примет кнопки, заявка всё равно должна дойти обычным текстом
  if (buttons && (await send({ reply_markup: buttons }))) return true;
  return send({});
}

/** Номер в международном виде без плюса. null, если страна непонятна */
function toInternational(raw: string): string | null {
  const digits = raw.replace(/\D/g, '');
  if (raw.trim().startsWith('+')) return digits.length >= 10 ? digits.replace(/^8(?=9\d{9}$)/, '7') : null;
  if (/^[78]\d{10}$/.test(digits)) return `7${digits.slice(1)}`;
  if (/^9\d{9}$/.test(digits)) return `7${digits}`;
  if (/^3\d{9}$/.test(digits)) return `39${digits}`;
  return null;
}
