'use client';

import * as React from 'react';
import { submitLeadAction } from '@/server/actions/leads';
import { reachGoal } from '@/components/common/metrika';

export function DirectForm() {
  const [status, setStatus] = React.useState<'idle' | 'sending' | 'ok' | 'error'>('idle');
  const [error, setError] = React.useState('');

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
        <h3>Заявка отправлена</h3>
        <p className="yd-ok">Спасибо! Свяжемся с вами по указанному номеру.</p>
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
        {status === 'sending' ? 'Отправляем…' : 'Оставить заявку'}
      </button>
    </form>
  );
}
