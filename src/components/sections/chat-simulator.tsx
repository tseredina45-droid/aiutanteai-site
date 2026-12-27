import React from 'react';
import Link from 'next/link';
import { SolutionIndustry } from '@/data/solutions';

interface ChatSimulatorProps {
  dialog: SolutionIndustry['demoDialog'];
  industryName: string;
}

export function ChatSimulator({ dialog, industryName }: ChatSimulatorProps) {
  return (
    <div className="w-full max-w-2xl mx-auto rounded-3xl border border-slate-200 bg-white shadow-xl overflow-hidden">
      {/* Шапка чата */}
      <div className="bg-[#03103b] px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="relative">
            <div className="w-10 h-10 rounded-full bg-[#0171fe] flex items-center justify-center text-white font-black text-sm">
              AI
            </div>
            <div className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 rounded-full bg-[#3bd52b] border-2 border-[#03103b]" />
          </div>
          <div>
            <div className="text-white font-bold text-sm tracking-wide">
              Aiutante AI • {industryName}
            </div>
            <div className="text-slate-300 text-xs">
              Онлайн • Ответ за 3 секунды
            </div>
          </div>
        </div>
        <div className="text-xs font-semibold px-2.5 py-1 rounded-full bg-white/10 text-slate-200 border border-white/20">
          Живая демонстрация
        </div>
      </div>

      {/* Роль клиента */}
      <div className="bg-slate-50 border-b border-slate-100 px-6 py-2.5 text-center text-xs text-slate-500 font-medium">
        Сценарий: <span className="text-[#03103b] font-bold">{dialog.clientRole}</span>
      </div>

      {/* Окно сообщений */}
      <div className="p-6 space-y-4 bg-slate-50/50 min-h-[380px] flex flex-col justify-center">
        {dialog.messages.map((msg, index) => {
          const isBot = msg.from === 'bot';
          return (
            <div
              key={index}
              className={`flex flex-col ${isBot ? 'items-start' : 'items-end'}`}
            >
              <div
                className={`max-w-[85%] rounded-2xl p-4 shadow-sm text-sm leading-relaxed ${
                  isBot
                    ? 'bg-white border border-slate-200 text-[#0f172a] rounded-tl-sm'
                    : 'bg-[#0171fe] text-white rounded-tr-sm'
                }`}
              >
                <div className="font-normal">{msg.text}</div>
                <div
                  className={`mt-1.5 text-[10px] text-right font-medium ${
                    isBot ? 'text-slate-400' : 'text-blue-100'
                  }`}
                >
                  {msg.time}
                </div>
              </div>

              {/* Аннотация действия AI */}
              {isBot && msg.annotation && (
                <div className="mt-1 ml-1 flex items-center gap-1.5 text-[11px] font-bold text-[#0171fe]">
                  <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#3bd52b]" />
                  <span>{msg.annotation}</span>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Нижняя плашка */}
      <div className="bg-white border-t border-slate-100 px-6 py-3 flex items-center justify-between text-xs text-slate-500">
        <span>Канал: WhatsApp / Telegram</span>
        <span className="text-[#0171fe] font-bold">Синхронизация с CRM в реальном времени</span>
      </div>
    </div>
  );
}
