'use client';

import * as React from 'react';
import { submitLeadAction } from '@/server/actions/leads';
import { SITE_CONFIG } from '@/lib/site-config';
import { reachGoal } from '@/components/common/metrika';

export function DirectForm() {
  const [status, setStatus] = React.useState<'idle' | 'sending' | 'ok' | 'error'>('idle');
  const [error, setError] = React.useState('');
  const [name, setName] = React.useState('');
  const hello = encodeURIComponent('Здравствуйте! Оставил(а) заявку на настройку Директа. Мой сайт: ');

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const phone = String(form.get('phone') || '').trim();
    if (phone.replace(/\D/g, '').length < 10 || !/^[\d\s+\-()]+$/.test(phone)) {
      setStatus('error');
      setError('Проверьте номер телефона: нужно не меньше 10 цифр.');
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
    lead.append('message', `Настройка Яндекс Директа. Бизнес: ${String(form.get('business') || '').trim().slice(0, 500) || 'не указан'}`);
    lead.append('agreeToPolicy', 'true');
    lead.append('website', String(form.get('website') || ''));

    setStatus('sending');
    try {
      const res = await submitLeadAction(null, lead);
      if (res.success) {
        setName(String(form.get('name') || '').trim().slice(0, 40));
        setStatus('ok');
        reachGoal('lead_sent');
        return;
      }
    } catch (err) {
      console.error('Ошибка отправки заявки:', err);
    }
    setStatus('error');
    setError('Заявка не отправилась. Напишите нам в Telegram или WhatsApp.');
  };

  if (status === 'ok') {
    return (
      <div className="yd-form" role="status">
        <h3>{name ? `${name}, спасибо! Заявка у меня` : 'Спасибо! Заявка у меня'}</h3>
        <p className="yd-ok">Это Татьяна, специалист по рекламе Aiutante AI. Посмотрю вашу заявку и свяжусь с вами по указанному номеру.</p>
        <p className="yd-ok">Чтобы быстрее подготовить аудит, пришлите ссылку на ваш сайт:</p>
        <div className="yd-b">
          <a className="yd-btn" href={`${SITE_CONFIG.messengers.telegram}?text=${hello}`} target="_blank" rel="noopener noreferrer">Telegram</a>
          <a className="yd-btn yd-alt" href={`${SITE_CONFIG.messengers.whatsapp}?text=${hello}`} target="_blank" rel="noopener noreferrer">WhatsApp</a>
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
        <label className="yd-l" htmlFor="yd-business">Чем занимается ваш бизнес?</label>
        <input className="yd-i" id="yd-business" name="business" />
      </div>
      <label className="yd-c">
        <input type="checkbox" name="agree" />
        <span>Согласен на обработку данных по <a href="/privacy">политике конфиденциальности</a></span>
      </label>
      {status === 'error' && <p className="yd-err" role="alert">{error}</p>}
      <button type="submit" disabled={status === 'sending'}>
        {status === 'sending' ? 'Отправляем…' : 'Получить бесплатный аудит'}
      </button>
    </form>
  );
}
