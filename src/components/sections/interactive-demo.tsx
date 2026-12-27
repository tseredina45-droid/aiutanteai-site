'use client';

import * as React from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Bot, Send, User, Sparkles, Building2, UtensilsCrossed, Shirt, ArrowRight } from 'lucide-react';

type ScenarioKey = 'hotel' | 'restaurant' | 'boutique';

interface Message {
  sender: 'user' | 'bot';
  text: string;
  time: string;
}

const scenarios: Record<
  ScenarioKey,
  {
    title: string;
    icon: React.ElementType;
    badge: string;
    initialMessages: Message[];
    quickQuestions: string[];
    botResponses: Record<string, string>;
  }
> = {
  hotel: {
    title: 'Отель / Загородный клуб',
    icon: Building2,
    badge: 'Гостиничный бизнес',
    initialMessages: [
      {
        sender: 'bot',
        text: 'Здравствуйте! Я виртуальный администратор загородного отеля. Чем могу помочь? Доступно бронирование коттеджей, спа-программ и банкетов.',
        time: 'только что',
      },
    ],
    quickQuestions: [
      'Есть ли свободный люкс с террасой на эти выходные?',
      'Сколько стоит аренда коттеджа с сауной?',
      'Можно ли с собакой и есть ли парковка?',
    ],
    botResponses: {
      'Есть ли свободный люкс с террасой на эти выходные?':
        'На эти выходные свободен Panorama Suite с панорамным видом и джакузи (180 €/ночь с авторским завтраком). Оформить предварительную бронь для вас?',
      'Сколько стоит аренда коттеджа с сауной?':
        'Просторный коттедж на 6–8 гостей с финской сауной и мангальной зоной — 280 €/сутки. Забронировать на конкретные даты?',
      'Можно ли с собакой и есть ли парковка?':
        'Да, наш комплекс pet-friendly (до 15 кг без доплаты, предоставляем лежанку и миски). Также есть бесплатный охраняемый паркинг.',
    },
  },
  restaurant: {
    title: 'Ресторан / Банкетный зал',
    icon: UtensilsCrossed,
    badge: 'Рестораны & Кафе',
    initialMessages: [
      {
        sender: 'bot',
        text: 'Добрый вечер! Я администратор ресторана. Помогу выбрать столик, ознакомить с меню от шефа или рассчитать банкет.',
        time: 'только что',
      },
    ],
    quickQuestions: [
      'Есть ли столик у окна на завтра в 20:00 на двоих?',
      'Есть ли постное и детское меню?',
      'Какой средний чек и условия бронирования банкета?',
    ],
    botResponses: {
      'Есть ли столик у окна на завтра в 20:00 на двоих?':
        'На завтра в 20:00 столик у панорамного окна свободен! Закрепить его за вашим именем и номером телефона?',
      'Есть ли постное и детское меню?':
        'Да! У нашего шеф-повара разработаны специальное постное меню, детская карта и авторские десерты.',
      'Какой средний чек и условия бронирования банкета?':
        'Средний чек — 45 €. Для банкетов от 10 гостей предлагаем сет-меню от 65 € на персону с индивидуальной рассадкой.',
    },
  },
  boutique: {
    title: 'Fashion-бутик / Шоурум',
    icon: Shirt,
    badge: 'Бутики & Ритейл',
    initialMessages: [
      {
        sender: 'bot',
        text: 'Здравствуйте! Я онлайн-стилист бутика. Помогу подобрать размер, проверить наличие в шоуруме или примерить вещь по фото.',
        time: 'только что',
      },
    ],
    quickQuestions: [
      'Есть ли шелковое платье в изумрудном цвете?',
      'Как работает виртуальная примерка одежды?',
      'Есть ли примерка перед покупкой и доставка курьером?',
    ],
    botResponses: {
      'Есть ли шелковое платье в изумрудном цвете?':
        'Да, платье из 100% натурального шелка (размеры S и M) в наличии в шоуруме (160 €). Отложить для вас?',
      'Как работает виртуальная примерка одежды?':
        'Вы отправляете свое фото в чат, выбираете вещь из каталога — и система формирует реалистичный кадр с точной посадкой по вашей фигуре.',
      'Есть ли примерка перед покупкой и доставка курьером?':
        'Конечно! Доставляем курьером с возможностью примерки перед оплатой в течение 2–3 часов по городу.',
    },
  },
};

export function InteractiveDemo() {
  const [activeScenario, setActiveScenario] = React.useState<ScenarioKey>('hotel');
  const [messages, setMessages] = React.useState<Message[]>(
    scenarios.hotel.initialMessages
  );
  const [inputText, setInputText] = React.useState('');
  const [isTyping, setIsTyping] = React.useState(false);

  const currentScenario = scenarios[activeScenario];

  const handleScenarioChange = (key: ScenarioKey) => {
    setActiveScenario(key);
    setMessages(scenarios[key].initialMessages);
    setInputText('');
  };

  const handleSendMessage = (textToSend?: string) => {
    const text = textToSend || inputText;
    if (!text.trim()) return;

    const userMsg: Message = {
      sender: 'user',
      text,
      time: 'сейчас',
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputText('');
    setIsTyping(true);

    setTimeout(() => {
      const predefined = currentScenario.botResponses[text];
      const botMsg: Message = {
        sender: 'bot',
        text:
          predefined ||
          `Благодарю за вопрос! Как виртуальный помощник Aiutante AI, я обучен по полной базе знаний вашего заведения. Я мгновенно зафиксирую контакт и передам детали менеджеру.`,
        time: 'сейчас',
      };
      setMessages((prev) => [...prev, botMsg]);
      setIsTyping(false);
    }, 700);
  };

  return (
    <section id="demo-simulator" className="container scroll-mt-24 px-4 sm:px-6">
      <div className="glass-card rounded-3xl border border-zinc-200/90 p-6 md:p-12 shadow-xl bg-white/90">
        <div className="max-w-3xl mx-auto text-center space-y-4 mb-10">
          <div className="inline-flex items-center px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-200 text-[#0171fe] text-xs font-bold uppercase tracking-wider">
            <span>Интерактивный симулятор диалога</span>
          </div>
          <h2 className="text-3xl font-black tracking-tight text-[#03103b] sm:text-4xl">
            Протестируйте работу ИИ-продавца прямо сейчас
          </h2>
          <p className="text-zinc-600 text-sm sm:text-base font-medium">
            Выберите сферу бизнеса и задайте реальный вопрос. Посмотрите, как естественно и точно отвечает обученный AI-ассистент.
          </p>

          {/* Переключатель сфер бизнеса */}
          <div className="flex flex-wrap justify-center gap-2.5 pt-2">
            {(Object.keys(scenarios) as ScenarioKey[]).map((key) => {
              const item = scenarios[key];
              const Icon = item.icon;
              const isActive = activeScenario === key;
              return (
                <button
                  key={key}
                  onClick={() => handleScenarioChange(key)}
                  className={`flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold transition-all cursor-pointer ${
                    isActive
                      ? 'bg-accent-blue text-white shadow-md shadow-accent-blue/30 border border-accent-blue'
                      : 'bg-white text-zinc-700 hover:text-accent-blue border border-zinc-200 hover:border-accent-blue/40 shadow-sm hover:bg-zinc-50'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  <span>{item.title}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Окно симулятора чата */}
        <div className="max-w-3xl mx-auto rounded-2xl border border-zinc-200 bg-white overflow-hidden shadow-xl flex flex-col h-[480px]">
          {/* Верхняя панель чата */}
          <div className="flex items-center justify-between bg-slate-50 border-b border-zinc-200 px-5 py-3.5 text-[#03103b]">
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-accent-blue text-white shadow-sm">
                <Bot className="h-5 w-5" />
              </div>
              <div>
                <h4 className="text-xs font-bold leading-none text-[#03103b]">{currentScenario.title}</h4>
                <span className="text-[10px] text-emerald-600 font-semibold flex items-center gap-1.5 mt-1">
                  <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                  ИИ-продавец активен 24/7
                </span>
              </div>
            </div>
            <span className="text-[10px] font-mono px-2.5 py-1 rounded-full bg-blue-50 border border-blue-200 text-[#0171fe] font-bold">
              Ответ за 0.7 сек
            </span>
          </div>

          {/* Лента сообщений */}
          <div className="flex-1 overflow-y-auto p-4 md:p-6 space-y-3.5 bg-slate-50/50">
            {messages.map((msg, i) => (
              <div
                key={i}
                className={`flex gap-2.5 ${
                  msg.sender === 'user' ? 'justify-end' : 'justify-start'
                }`}
              >
                {msg.sender === 'bot' && (
                  <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-accent-blue text-white text-[10px] font-bold mt-1">
                    AI
                  </div>
                )}
                <div
                  className={`max-w-[80%] rounded-2xl px-4 py-3 text-xs sm:text-sm leading-relaxed ${
                    msg.sender === 'user'
                      ? 'bg-white text-zinc-900 border border-zinc-200 shadow-sm'
                      : 'bg-accent-blue text-white shadow-sm'
                  }`}
                >
                  <p>{msg.text}</p>
                  <span className={`mt-1 block text-[10px] text-right font-medium ${msg.sender === 'user' ? 'text-slate-500' : 'text-white/80'}`}>
                    {msg.time}
                  </span>
                </div>
              </div>
            ))}

            {isTyping && (
              <div className="flex items-center gap-2 text-xs text-accent-blue font-semibold">
                <div className="flex gap-1">
                  <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-accent-blue" />
                  <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-accent-blue [animation-delay:0.2s]" />
                  <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-accent-blue [animation-delay:0.4s]" />
                </div>
                <span>ИИ-продавец печатает ответ...</span>
              </div>
            )}
          </div>

          {/* Быстрые подсказки */}
          <div className="border-t border-zinc-200 bg-slate-50 p-3">
            <p className="text-[11px] font-semibold text-zinc-600 mb-2">
              Нажмите готовый вопрос клиента:
            </p>
            <div className="flex flex-wrap gap-2">
              {currentScenario.quickQuestions.map((q, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSendMessage(q)}
                  className="rounded-lg border border-zinc-200 bg-white px-2.5 py-1 text-left text-[11px] font-medium text-zinc-700 hover:border-accent-blue hover:text-accent-blue transition-all cursor-pointer shadow-sm"
                >
                  «{q}»
                </button>
              ))}
            </div>
          </div>

          {/* Инпут */}
          <div className="border-t border-zinc-200 bg-white p-3 flex gap-2">
            <input
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
              placeholder="Напишите сообщение ИИ-продавцу..."
              className="flex-1 rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#0171fe] transition-all"
            />
            <button
              onClick={() => handleSendMessage()}
              className="shimmer-btn px-5 py-2.5 rounded-xl text-white text-xs font-black uppercase tracking-wider flex items-center justify-center cursor-pointer shadow-sm"
            >
              <span>ОТПРАВИТЬ</span>
            </button>
          </div>
        </div>

        <div className="mt-6 text-center">
          <Link href="/seller" className="inline-flex items-center gap-2 text-xs font-bold text-accent-blue hover:underline">
            <span>Узнать все подробности об AI-продавце 24/7 для вашей ниши</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
