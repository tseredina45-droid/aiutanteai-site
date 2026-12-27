'use client';

import * as React from 'react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { useI18n } from '@/i18n';

export function FaqSection() {
  const { t, language } = useI18n();

  const faqs = React.useMemo(() => {
    if (language === 'it') {
      return [
        {
          question: 'Devo formare i miei collaboratori all’uso dell’AI?',
          answer:
            'No. Il nostro team configura l’intero sistema «chiavi in mano». Per te e i tuoi clienti l’esperienza è immediata: i messaggi arrivano su WhatsApp, Telegram o sito web e i lead vengono sincronizzati con il tuo CRM.',
        },
        {
          question: 'In quali lingue comunica l’assistente AI?',
          answer:
            'L’assistente comunica fluentemente in italiano, inglese, tedesco, francese, spagnolo, russo e oltre 30 lingue mondiali, adattandosi automaticamente alla lingua dell’utente.',
        },
        {
          question: 'Cosa succede se un cliente fa una domanda complessa o fuori standard?',
          answer:
            'Se la domanda supera i parametri della knowledge base, l’assistente avvisa cortesemente il cliente e inoltra istantaneamente la notifica con l’intera cronologia al tuo staff.',
        },
        {
          question: 'Come funziona la prova virtuale per boutique e showroom?',
          answer:
            'Invii le foto dei capi (su gruccia o manichino). La nostra pipeline AI applica taglio e tessuto su top model digitali in ambientazioni di alta moda in risoluzione 4K.',
        },
        {
          question: 'In quanto tempo si ripaga l’investimento in Aiutante AI?',
          answer:
            'Intercettando le richieste notturne, nei weekend e durante le ore di punta, la maggior parte dei nostri clienti recupera l’investimento nei primi 3–14 giorni di attività.',
        },
        {
          question: 'Come posso iniziare e richiedere una prova gratuita?',
          answer:
            'Invia una richiesta sul sito. Ti contatteremo per raccogliere i dati e forniremo un bot dimostrativo o la prova virtuale di 3 capi entro 24 ore.',
        },
      ];
    }
    if (language === 'en') {
      return [
        {
          question: 'Do I or my staff need special technical training to use AI?',
          answer:
            'No. Our engineers deliver a turnkey setup. For you and your guests, everything works naturally: chats arrive via WhatsApp, Telegram, or website, and bookings sync directly with your CRM.',
        },
        {
          question: 'Which languages does the AI sales assistant speak?',
          answer:
            'The assistant speaks fluent English, Italian, German, French, Spanish, Russian, and 30+ other global languages, automatically matching the customer’s language.',
        },
        {
          question: 'What happens if a customer asks an atypical or complex question?',
          answer:
            'If an inquiry is outside the knowledge base, the assistant politely informs the guest that it is confirming details with management and instantly alerts your human team with the chat history.',
        },
        {
          question: 'How does virtual try-on work for boutiques and fashion stores?',
          answer:
            'You send basic photos of garments on hangers or mannequins. Our AI pipeline maps the fabric and cut onto virtual professional fashion models in luxury studio backdrops in 4K resolution.',
        },
        {
          question: 'How quickly does the Aiutante AI investment pay off?',
          answer:
            'By capturing inbound leads outside working hours (evenings, nights, and weekends), most businesses achieve full ROI within their first 3–14 days.',
        },
        {
          question: 'How do I start and get a free trial?',
          answer:
            'Submit an inquiry on our site. We will connect with you, gather initial catalog data, and deliver a working demo bot or 3 virtual try-on photos within 24 hours.',
        },
      ];
    }
    return [
      {
        question: 'Нужно ли мне или моим сотрудникам учиться работать с ИИ?',
        answer:
          'Нет. Наша команда настраивает систему «под ключ». Для вас и ваших гостей всё работает привычно: сообщения приходят в WhatsApp, Telegram, Viber, ВКонтакте или на сайт, а заявки автоматически попадают в вашу CRM.',
      },
      {
        question: 'На каких языках общаются ИИ-продавцы?',
        answer:
          'Основной язык общения — грамотный русский язык. При необходимости бот свободно общается на английском, китайском, немецком, итальянском и еще 30+ языках в зависимости от того, на каком языке пишет клиент.',
      },
      {
        question: 'Что произойдет, если гость задаст сложный или нестандартный вопрос?',
        answer:
          'Если вопрос выходит за рамки базы знаний, нейроассистент вежливо предупреждает гостя, что уточняет детали у старшего администратора, и мгновенно отправляет уведомление с контекстом диалога вашему сотруднику.',
      },
      {
        question: 'Как работает виртуальная примерка для бутиков и шоурумов?',
        answer:
          'Вы присылаете базовые фотографии одежды (на манекене, вешалке или раскладке). Наш AI-пайплайн переносит ткань и крой на виртуальных профессиональных моделей в стильных студийных интерьерах или городских локациях в 4K.',
      },
      {
        question: 'Как быстро окупается внедрение решений Aiutante AI?',
        answer:
          'Благодаря перехвату входящих заявок в нерабочие часы (вечером, ночью и в выходные), большинство компаний окупают стоимость внедрения уже в первые 3–14 дней работы.',
      },
      {
        question: 'Как начать работу и получить бесплатный тест?',
        answer:
          'Оставьте заявку на сайте. Мы свяжемся с вами, соберем первичные данные и в течение 24 часов предоставим работающего демо-бота или примерку 3 вещей из вашего ассортимента бесплатно.',
      },
    ];
  }, [language]);

  return (
    <section id="faq" className="w-full bg-white rounded-2xl sm:rounded-3xl border border-slate-200 p-4 sm:p-8 md:p-12 shadow-sm space-y-6 sm:space-y-8 scroll-mt-24">
      <div className="text-center space-y-2.5 sm:space-y-3">
        <div className="inline-flex items-center gap-1.5 sm:gap-2 px-3.5 sm:px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-200 text-accent-blue text-xs sm:text-xs font-bold uppercase tracking-wider">
          {t.home.faq.badge}
        </div>
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-black tracking-tight text-[#03103b] leading-snug">
          {t.home.faq.title}
        </h2>
        <p className="text-sm sm:text-sm text-zinc-600 font-medium">
          {t.home.faq.subtitle}
        </p>
      </div>

      <Accordion type="single" collapsible className="w-full space-y-2.5 sm:space-y-3">
        {faqs.map((faq, idx) => (
          <AccordionItem
            key={idx}
            value={`item-${idx}`}
            className="bg-white/90 rounded-2xl border border-zinc-200/80 px-4 sm:px-5 py-1 shadow-sm"
          >
            <AccordionTrigger className="text-left text-sm sm:text-base font-bold text-[#03103b] hover:text-[#0171fe] hover:no-underline py-3.5 sm:py-4">
              {faq.question}
            </AccordionTrigger>
            <AccordionContent className="text-sm sm:text-sm text-zinc-600 font-medium leading-relaxed pt-1 pb-3.5 sm:pb-4">
              {faq.answer}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </section>
  );
}
