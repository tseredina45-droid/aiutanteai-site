'use client';

import * as React from 'react';
import { submitLeadAction } from '@/server/actions/leads';
import { SITE_CONFIG } from '@/lib/site-config';
import { isShopLink, SHOP_LINK_ERROR } from '@/lib/shop-link';
import { reachGoal } from '@/components/common/metrika';

type FormText = {
  service: string;
  field: string;
  button: string;
  hello: string;
  role: string;
  next: string;
  /** Подпись обязательного поля со ссылкой. Без неё поле не показывается */
  link?: string;
};

const DIRECT: FormText = {
  service: 'Настройка Яндекс Директа. Бизнес',
  field: 'Чем занимается ваш бизнес?',
  button: 'Получить бесплатный аудит',
  hello: 'Здравствуйте! Оставил(а) заявку на настройку Директа. Мой сайт: ',
  role: 'специалист по рекламе Aiutante AI',
  next: 'Чтобы быстрее подготовить аудит, пришлите ссылку на ваш сайт:',
};

/** Форма рекламных страниц. Без параметров работает для Директа */
export function DirectForm({ text = DIRECT }: { text?: FormText }) {
  const [status, setStatus] = React.useState<'idle' | 'sending' | 'ok' | 'error'>('idle');
  const [error, setError] = React.useState('');
  const [name, setName] = React.useState('');
  const hello = encodeURIComponent(text.hello);

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const phone = String(form.get('phone') || '').trim();
    if (phone.replace(/\D/g, '').length < 10 || !/^[\d\s+\-()]+$/.test(phone)) {
      setStatus('error');
      setError('Проверьте номер телефона: нужно не меньше 10 цифр.');
      return;
    }
    const link = String(form.get('link') || '').trim();
    if (text.link && !isShopLink(link)) {
      setStatus('error');
      setError(SHOP_LINK_ERROR);
      return;
    }
    if (!form.get('agree')) {
      setStatus('error');
      setError('Отметьте согласие на обработку данных.');
      return;
    }

    const lead = new FormData();
    lead.append('name', String(form.get('name') || '').trim().slice(0, 100));
    lead.append('phone', phone);
    lead.append('message', `${text.service}: ${String(form.get('business') || '').trim().slice(0, 500) || 'не указан'}${link ? `. Ссылка: ${link}` : ''}`);
    lead.append('agreeToPolicy', 'true');
    lead.append('website', String(form.get('website') || ''));

    setStatus('sending');
    try {
      const res = await submitLeadAction(null, lead);
      if (res.success) {
        setName(String(form.get('name') || '').trim().slice(0, 40));
        setStatus('ok');
        reachGoal('lead_sent');
        window.dispatchEvent(new Event('yd-lead'));
        return;
      }
    } catch (err) {
      console.error('Ошибка отправки заявки:', err);
    }
    setStatus('error');
    setError('Заявка не отправилась. Напишите нам в Telegram.');
  };

  if (status === 'ok') {
    return (
      <div className="yd-form" role="status">
        <h3>{name ? `${name}, спасибо! Заявка у меня` : 'Спасибо! Заявка у меня'}</h3>
        <p className="yd-ok">Это Татьяна, {text.role}. Посмотрю вашу заявку и свяжусь с вами по указанному номеру.</p>
        <p className="yd-ok">{text.next}</p>
        <div className="yd-b">
          <a className="yd-btn" href={`${SITE_CONFIG.messengers.telegram}?text=${hello}`} target="_blank" rel="noopener noreferrer">Telegram</a>
        </div>
      </div>
    );
  }

  return (
    <form className="yd-form" onSubmit={onSubmit} noValidate>
      <input type="text" name="website" tabIndex={-1} autoComplete="off" style={{ display: 'none' }} aria-hidden="true" />
      <div>
        <label className="yd-l" htmlFor="yd-name">Имя</label>
        <input className="yd-i" id="yd-name" name="name" autoComplete="name" />
      </div>
      <div>
        <label className="yd-l" htmlFor="yd-phone">Телефон</label>
        <input className="yd-i" id="yd-phone" name="phone" type="tel" autoComplete="tel" placeholder="+7" required />
      </div>
      <div>
        <label className="yd-l" htmlFor="yd-business">{text.field}</label>
        <input className="yd-i" id="yd-business" name="business" />
      </div>
      {text.link && (
        <div>
          <label className="yd-l" htmlFor="yd-link">{text.link}</label>
          <input className="yd-i" id="yd-link" name="link" inputMode="url" autoCapitalize="none" autoComplete="url" maxLength={300} placeholder="t.me/vash_magazin или site.ru" required />
        </div>
      )}
      <label className="yd-c">
        <input type="checkbox" name="agree" />
        <span>Согласен на обработку данных по <a href="/privacy">политике конфиденциальности</a></span>
      </label>
      {status === 'error' && <p className="yd-err" role="alert">{error}</p>}
      <button type="submit" disabled={status === 'sending'}>
        {status === 'sending' ? 'Отправляем…' : text.button}
      </button>
    </form>
  );
}
