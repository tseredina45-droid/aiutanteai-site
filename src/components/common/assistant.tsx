'use client';

import * as React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useI18n } from '@/i18n';
import { submitLeadAction } from '@/server/actions/leads';
import { isShopLink, SHOP_LINK_ERROR } from '@/lib/shop-link';
import { reachGoal } from '@/components/common/metrika';
import { isItPage, isRuPage } from '@/lib/ru-pages';
import { START_CARDS, START_DIRECT, START_FIT, START_SITE, TOPICS, TopicId } from '@/lib/assistant';

type Message = { from: 'bot' | 'client'; lines: string[]; link?: { href: string; label: string } };

const FACE = '/images/parrot-face.webp';
const input = 'w-full rounded-lg border border-slate-400 bg-white px-3 text-base text-[#03103b] placeholder:text-slate-500';

/** Попугай-помощник: отвечает готовыми ответами из lib/assistant.ts и передаёт заявку в Telegram-бот */
export function Assistant() {
  const pathname = usePathname();
  const { language } = useI18n();
  const isDirect = pathname === '/yandex-direct';
  const ruPage = isRuPage(pathname);
  // За бесплатной картинкой без ссылки на магазин не записываем
  const needLink = pathname === '/primerka';
  const start = isDirect ? START_DIRECT : pathname === '/cards' ? START_CARDS : pathname === '/primerka' ? START_FIT : START_SITE;

  const [open, setOpen] = React.useState(false);
  const [messages, setMessages] = React.useState<Message[]>([]);
  const [options, setOptions] = React.useState<TopicId[]>(start);
  const [asked, setAsked] = React.useState<TopicId[]>([]);
  const [mode, setMode] = React.useState<'chat' | 'form' | 'sent'>('chat');
  const [sending, setSending] = React.useState(false);
  const [error, setError] = React.useState('');
  const log = React.useRef<HTMLDivElement>(null);
  const panel = React.useRef<HTMLDivElement>(null);
  const launcher = React.useRef<HTMLButtonElement>(null);

  React.useEffect(() => { if (messages.length === 0) setOptions(start); }, [start, messages.length]);

  React.useEffect(() => {
    // Показываем последний вопрос вместе с ответом, форму показываем с начала
    const box = log.current;
    if (!box || !open) return;
    const items = box.querySelectorAll<HTMLElement>('[data-anchor]');
    const last = items[items.length - 1];
    if (last) box.scrollTo({ top: last.offsetTop - 12, behavior: 'auto' });
  }, [messages, mode, open]);

  React.useEffect(() => {
    if (!open) return;
    panel.current?.focus();
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') close(); };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  function close() {
    setOpen(false);
    window.setTimeout(() => launcher.current?.focus(), 0);
  }

  // Ответы пока только на русском
  if (isItPage(pathname) || (language !== 'ru' && !ruPage)) return null;

  const ask = (id: TopicId) => {
    const topic = TOPICS[id];
    const seen = asked.includes(id) ? asked : [...asked, id];
    setAsked(seen);
    setMessages((m) => [...m, { from: 'client', lines: [topic.question] }, { from: 'bot', lines: topic.answer(), link: topic.link }]);
    const fresh = [...topic.next, ...start].filter((t, i, all) => all.indexOf(t) === i && !seen.includes(t));
    setOptions(fresh.slice(0, 3));
  };

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const phone = String(form.get('phone') || '').trim();
    if (phone.replace(/\D/g, '').length < 10 || !/^[\d\s+\-()]+$/.test(phone)) return setError('Проверьте номер телефона: нужно не меньше 10 цифр.');
    const link = String(form.get('link') || '').trim();
    if (needLink && !isShopLink(link)) return setError(SHOP_LINK_ERROR);
    if (!form.get('agree')) return setError('Отметьте согласие на обработку данных.');
    const lead = new FormData();
    lead.append('name', String(form.get('name') || '').trim().slice(0, 100));
    lead.append('phone', phone);
    const task = String(form.get('task') || '').trim().slice(0, 500) || 'не описана';
    const read = asked.map((id) => TOPICS[id].question).join(' / ').slice(0, 400);
    lead.append('message', `Из чата с попугаем Аютанте Эй-Ай. Задача: ${task}${link ? `. Ссылка: ${link}` : ''}${read ? `. Спрашивал: ${read}` : ''}`);
    lead.append('agreeToPolicy', 'true');
    lead.append('website', String(form.get('website') || ''));
    setError('');
    setSending(true);
    try {
      const res = await submitLeadAction(null, lead);
      if (res.success) {
        reachGoal('lead_sent');
        setMode('sent');
        return;
      }
      setError(ruPage ? 'Заявка не отправилась. Напишите нам в Telegram.' : 'Заявка не отправилась. Напишите нам в Telegram или WhatsApp.');
    } catch (err) {
      console.error('Ошибка отправки заявки из чата:', err);
      setError(ruPage ? 'Заявка не отправилась. Напишите нам в Telegram.' : 'Заявка не отправилась. Напишите нам в Telegram или WhatsApp.');
    } finally {
      setSending(false);
    }
  };

  const bot = 'max-w-[88%] rounded-2xl rounded-tl-md bg-[#eef4fc] px-4 py-3 text-[15px] leading-snug text-[#03103b] space-y-2';
  const primary = 'min-h-[48px] w-full rounded-xl bg-[#0059c9] px-4 text-[15px] font-bold text-white hover:bg-[#03103b] disabled:opacity-60';

  return (
    <>
      {!open && (
        <button
          ref={launcher}
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Задать вопрос помощнику"
          title="Задать вопрос помощнику"
          className={`fixed right-3 z-40 ${ruPage ? 'bottom-[156px]' : 'bottom-[216px]'} h-14 w-14 overflow-hidden rounded-full border-2 border-[#0f7a3d] bg-[#e2f0ff] shadow-lg`}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={FACE} alt="" width={56} height={56} className="h-full w-full object-cover" />
        </button>
      )}

      {open && (
        <div
          ref={panel}
          tabIndex={-1}
          role="dialog"
          aria-label="Аютанте Эй-Ай, помощник Aiutante AI"
          className="fixed inset-x-3 bottom-[84px] top-[72px] z-[60] mx-auto flex max-w-[400px] flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl outline-none sm:left-auto sm:right-4 sm:top-auto sm:mx-0 sm:h-[min(600px,calc(100dvh-110px))] sm:w-[400px]"
        >
          <div className="flex items-center gap-3 border-b border-slate-200 px-4 py-3">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={FACE} alt="" width={44} height={44} className="h-11 w-11 rounded-full" />
            <div className="min-w-0 flex-1">
              <p className="font-bold leading-tight text-[#03103b]">Аютанте Эй-Ай</p>
              <p className="text-sm text-slate-600">Автоматический помощник</p>
            </div>
            <button type="button" onClick={close} aria-label="Закрыть" className="h-11 w-11 rounded-lg text-2xl leading-none text-slate-600 hover:bg-slate-100">×</button>
          </div>

          <div ref={log} className="relative flex-1 space-y-3 overflow-y-auto overscroll-contain px-4 py-4" aria-live="polite">
            <div className={bot} data-anchor>
              <p>Здравствуйте! Меня зовут Аютанте Эй-Ай, я попугай-помощник. Выберите вопрос, и я расскажу о ценах, сроках и работах.</p>
            </div>
            {messages.map((m, i) => m.from === 'client' ? (
              <p key={i} data-anchor className="ml-auto w-fit max-w-[88%] rounded-2xl rounded-tr-md bg-[#0f7a3d] px-4 py-2.5 text-[15px] leading-snug text-white">{m.lines[0]}</p>
            ) : (
              <div key={i} className={bot}>
                {m.lines.map((line) => <p key={line}>{line}</p>)}
                {m.link && <Link href={m.link.href} onClick={close} className="inline-block font-bold text-[#0059c9] underline">{m.link.label}</Link>}
              </div>
            ))}

            {mode === 'chat' && (
              <div className="flex flex-col items-start gap-2 pt-1">
                {options.map((id) => (
                  <button key={id} type="button" onClick={() => ask(id)} className="min-h-[44px] rounded-xl border border-[#0059c9] bg-white px-4 py-2 text-left text-[15px] font-bold leading-snug text-[#0059c9] hover:bg-[#eef4fc]">
                    {TOPICS[id].question}
                  </button>
                ))}
              </div>
            )}

            {mode === 'form' && (
              <form data-anchor onSubmit={onSubmit} noValidate className="space-y-3 rounded-2xl border border-slate-200 p-4">
                <p className="text-[15px] font-bold text-[#03103b]">Передам нашему специалисту по рекламе Татьяне, она ответит лично</p>
                <label className="block text-sm font-bold text-[#03103b]">Ваш вопрос или задача
                  <textarea name="task" rows={3} maxLength={500} className={`${input} mt-1 py-2 font-normal`} />
                </label>
                <label className="block text-sm font-bold text-[#03103b]">Имя
                  <input name="name" autoComplete="name" maxLength={100} className={`${input} mt-1 h-12 font-normal`} />
                </label>
                <label className="block text-sm font-bold text-[#03103b]">Телефон
                  <input name="phone" type="tel" autoComplete="tel" maxLength={25} placeholder="+7 900 000-00-00" className={`${input} mt-1 h-12 font-normal`} />
                </label>
                {needLink && (
                  <label className="block text-sm font-bold text-[#03103b]">Ссылка на сайт или соцсеть магазина
                    <input name="link" inputMode="url" autoCapitalize="none" maxLength={300} placeholder="t.me/vash_magazin или site.ru" className={`${input} mt-1 h-12 font-normal`} />
                  </label>
                )}
                <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="absolute left-[-9999px]" />
                <label className="flex gap-2 text-sm leading-snug text-slate-700">
                  <input name="agree" type="checkbox" className="mt-0.5 h-5 w-5 flex-none" />
                  <span>Согласие на обработку данных по <Link href="/privacy" target="_blank" className="text-[#0059c9] underline">политике конфиденциальности</Link></span>
                </label>
                {error && <p role="alert" className="text-sm text-[#b42318]">{error}</p>}
                <button type="submit" disabled={sending} className={primary}>{sending ? 'Отправляем' : 'Отправить заявку'}</button>
                <button type="button" onClick={() => { setError(''); setMode('chat'); }} className="min-h-[44px] w-full text-[15px] font-bold text-[#0059c9]">Вернуться к вопросам</button>
              </form>
            )}

            {mode === 'sent' && (
              <div className={bot} data-anchor>
                <p className="font-bold">Спасибо! Заявку получила наш специалист по рекламе Татьяна.</p>
                <p>Она посмотрит её и свяжется с вами по указанному номеру.</p>
                <button type="button" onClick={() => setMode('chat')} className="font-bold text-[#0059c9] underline">Спросить ещё</button>
              </div>
            )}
          </div>

          {mode === 'chat' && (
            <div className="border-t border-slate-200 p-3">
              <button type="button" onClick={() => setMode('form')} className={primary}>Свой вопрос или заявка</button>
            </div>
          )}
        </div>
      )}
    </>
  );
}
