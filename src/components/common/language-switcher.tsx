'use client';

import * as React from 'react';
import { ChevronDown, Check } from 'lucide-react';
import { useI18n, LANGUAGES, LanguageCode } from '@/i18n';

interface LanguageSwitcherProps {
  variant?: 'dropdown' | 'inline';
  className?: string;
}

export function LanguageSwitcher({ variant = 'dropdown', className = '' }: LanguageSwitcherProps) {
  const { language, setLanguage } = useI18n();
  const [isOpen, setIsOpen] = React.useState(false);
  const dropdownRef = React.useRef<HTMLDivElement>(null);

  // Закрытие дропдауна при клике вне компонента
  React.useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen]);

  const handleSelect = (code: LanguageCode) => {
    setLanguage(code);
    setIsOpen(false);
  };

  const currentLang = LANGUAGES.find((l) => l.code === language) || LANGUAGES[0];

  // Вариант inline для мобильного меню
  if (variant === 'inline') {
    return (
      <div className={`flex items-center gap-1.5 p-1 bg-slate-100/90 rounded-xl border border-slate-200/80 ${className}`}>
        {LANGUAGES.map((lang) => {
          const isActive = lang.code === language;
          return (
            <button
              key={lang.code}
              type="button"
              onClick={() => handleSelect(lang.code)}
              className={`flex-1 flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg text-xs font-bold transition-all duration-200 cursor-pointer ${
                isActive
                  ? 'bg-white text-[#0171fe] shadow-sm border border-slate-200/60 font-bold'
                  : 'text-[#03103b]/70 hover:text-[#0171fe] hover:bg-white/50'
              }`}
            >
              <span className="text-sm leading-none">{lang.flag}</span>
              <span>{lang.label}</span>
            </button>
          );
        })}
      </div>
    );
  }

  // Десктопный дропдаун
  return (
    <div ref={dropdownRef} className={`relative inline-block text-left shrink-0 ${className}`}>
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        className="flex items-center gap-1 sm:gap-1.5 px-2 sm:px-3 py-1.5 sm:py-2 rounded-xl text-[11px] sm:text-xs font-bold text-[#03103b] bg-slate-50 hover:bg-slate-100 border border-slate-200/80 hover:border-slate-300 transition-all duration-200 shadow-sm cursor-pointer"
        aria-expanded={isOpen}
        aria-haspopup="true"
      >
        <span className="text-sm leading-none">{currentLang.flag}</span>
        <span className="tracking-wide">{currentLang.label}</span>
        <ChevronDown
          className={`h-3 w-3 sm:h-3.5 sm:w-3.5 text-slate-400 transition-transform duration-200 ${
            isOpen ? 'rotate-180 text-[#0171fe]' : ''
          }`}
        />
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-44 rounded-2xl bg-white border border-slate-200 shadow-xl py-1.5 z-50 animate-in fade-in zoom-in-95 duration-150">
          <div className="px-3 py-1.5 text-[10px] font-bold text-slate-400 uppercase tracking-wider border-b border-slate-100 mb-1">
            Язык / Lingua / Language
          </div>
          {LANGUAGES.map((lang) => {
            const isActive = lang.code === language;
            return (
              <button
                key={lang.code}
                type="button"
                onClick={() => handleSelect(lang.code)}
                className={`w-full flex items-center justify-between px-3 py-2 text-xs font-semibold text-left transition-colors duration-150 cursor-pointer ${
                  isActive
                    ? 'bg-blue-50/80 text-[#0171fe] font-bold'
                    : 'text-[#03103b] hover:bg-slate-50'
                }`}
              >
                <div className="flex items-center gap-2">
                  <span className="text-base leading-none">{lang.flag}</span>
                  <div>
                    <span className="font-bold text-[#03103b]">{lang.label}</span>
                    <span className="text-[11px] text-slate-400 ml-1.5 font-normal">({lang.name})</span>
                  </div>
                </div>
                {isActive && <Check className="h-3.5 w-3.5 text-[#0171fe]" />}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
