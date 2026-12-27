'use client';

import * as React from 'react';
import { LanguageCode, LanguageOption, TranslationSchema } from './types';
import { ru } from './locales/ru';
import { it } from './locales/it';
import { en } from './locales/en';

export const LANGUAGES: readonly LanguageOption[] = [
  { code: 'ru', label: 'RU', name: 'Русский', flag: '🇷🇺' },
  { code: 'it', label: 'IT', name: 'Italiano', flag: '🇮🇹' },
  { code: 'en', label: 'EN', name: 'English', flag: '🇬🇧' },
];

const LOCALES: Record<LanguageCode, TranslationSchema> = {
  ru,
  it,
  en,
};

interface I18nContextValue {
  language: LanguageCode;
  setLanguage: (lang: LanguageCode) => void;
  t: TranslationSchema;
  formatNumber: (val: number) => string;
  formatCurrency: (val: number, customUnit?: string) => string;
  isRTL: boolean;
}

const I18nContext = React.createContext<I18nContextValue | null>(null);

const STORAGE_KEY = 'aiutante_lang';

export function I18nProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = React.useState<LanguageCode>('ru');

  // Инициализация языка из localStorage или cookie при монтировании
  React.useEffect(() => {
    try {
      // 1. Попытка прочитать из localStorage
      const saved = localStorage.getItem(STORAGE_KEY) as LanguageCode | null;
      if (saved && (saved === 'ru' || saved === 'it' || saved === 'en')) {
        setLanguageState(saved);
        document.documentElement.lang = saved;
        return;
      }

      // 2. Попытка определить по языку браузера
      if (typeof navigator !== 'undefined' && navigator.language) {
        const browserLang = navigator.language.toLowerCase();
        if (browserLang.startsWith('ru')) {
          setLanguageState('ru');
          document.documentElement.lang = 'ru';
          return;
        }
        if (browserLang.startsWith('en')) {
          setLanguageState('en');
          document.documentElement.lang = 'en';
          return;
        }
        if (browserLang.startsWith('it')) {
          setLanguageState('it');
          document.documentElement.lang = 'it';
          return;
        }
        // Для остальных языков остается русский (основной рынок)
      }
    } catch {
      // Игнорируем в случае запрета cookie/localStorage
    }
  }, []);

  const setLanguage = React.useCallback((newLang: LanguageCode) => {
    setLanguageState(newLang);
    try {
      localStorage.setItem(STORAGE_KEY, newLang);
      document.cookie = `${STORAGE_KEY}=${newLang}; path=/; max-age=31536000; SameSite=Lax`;
      if (typeof document !== 'undefined') {
        document.documentElement.lang = newLang;
      }
    } catch {
      // Игнорируем ошибки квоты/доступа
    }
  }, []);

  const t = LOCALES[language] || LOCALES.ru;

  const formatNumber = React.useCallback(
    (val: number): string => {
      const localeMap: Record<LanguageCode, string> = {
        ru: 'ru-RU',
        it: 'it-IT',
        en: 'en-US',
      };
      return new Intl.NumberFormat(localeMap[language]).format(val);
    },
    [language]
  );

  const formatCurrency = React.useCallback(
    (val: number, customUnit?: string): string => {
      if (customUnit) {
        return `${formatNumber(val)} ${customUnit}`;
      }
      return `€ ${formatNumber(val)}`;
    },
    [formatNumber]
  );

  const value = React.useMemo<I18nContextValue>(
    () => ({
      language,
      setLanguage,
      t,
      formatNumber,
      formatCurrency,
      isRTL: false,
    }),
    [language, setLanguage, t, formatNumber, formatCurrency]
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n(): I18nContextValue {
  const ctx = React.useContext(I18nContext);
  if (!ctx) {
    // Fallback на случай рендера вне провайдера
    return {
      language: 'ru',
      setLanguage: () => {},
      t: LOCALES.ru,
      formatNumber: (val: number) => new Intl.NumberFormat('ru-RU').format(val),
      formatCurrency: (val: number, customUnit?: string) =>
        `€ ${new Intl.NumberFormat('ru-RU').format(val)}`,
      isRTL: false,
    };
  }
  return ctx;
}

export const useTranslation = useI18n;
