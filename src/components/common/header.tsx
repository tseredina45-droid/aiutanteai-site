'use client';

import * as React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, ChevronDown, Film, Camera } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { ContactForm } from '@/components/forms/contact-form';
import { Logo } from '@/components/common/logo';
import { LanguageSwitcher } from '@/components/common/language-switcher';
import { SERVICE_PAGES } from '@/lib/ru-pages';
import { useI18n } from '@/i18n';

export function Header() {
  const [isModalOpen, setIsModalOpen] = React.useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);
  const pathname = usePathname();
  const { t, language } = useI18n();
  const pages = SERVICE_PAGES[language];
  const cardsLabel = language === 'it' ? 'Foto prodotto' : 'Карточки';

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/80 bg-white/90 backdrop-blur-xl transition-all px-3 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto flex h-16 sm:h-20 items-center justify-between gap-2">
        {/* Логотип */}
        <Logo />

        {/* Навигация (Десктоп) */}
        <nav className="hidden xl:flex items-center gap-0.5">
          <Link
            href="/"
            className={`whitespace-nowrap px-2.5 py-2 rounded-xl text-sm font-semibold transition-all duration-200 ${
              pathname === '/'
                ? 'bg-blue-50 text-[#0171fe] border border-blue-200/90 shadow-sm font-bold'
                : 'text-[#03103b]/85 hover:text-[#0171fe] hover:bg-slate-100/80 border border-transparent'
            }`}
          >
            {t.nav.home}
          </Link>

          <Link
            href="/seller"
            className={`whitespace-nowrap px-2.5 py-2 rounded-xl text-sm font-semibold transition-all duration-200 ${
              pathname === '/seller'
                ? 'bg-blue-50 text-[#0171fe] border border-blue-200/90 shadow-sm font-bold'
                : 'text-[#03103b]/85 hover:text-[#0171fe] hover:bg-slate-100/80 border border-transparent'
            }`}
          >
            {t.nav.seller}
          </Link>

          <Link
            href="/traffic"
            className={`whitespace-nowrap px-2.5 py-2 rounded-xl text-sm font-semibold transition-all duration-200 ${
              pathname === '/traffic'
                ? 'bg-blue-50 text-[#0171fe] border border-blue-200/90 shadow-sm font-bold'
                : 'text-[#03103b]/85 hover:text-[#0171fe] hover:bg-slate-100/80 border border-transparent'
            }`}
          >
            {t.nav.traffic}
          </Link>

          <Link
            href="/content"
            className={`whitespace-nowrap px-2.5 py-2 rounded-xl text-sm font-semibold transition-all duration-200 ${
              pathname === '/content' || pathname === '/video'
                ? 'bg-blue-50 text-[#0171fe] border border-blue-200/90 shadow-sm font-bold'
                : 'text-[#03103b]/85 hover:text-[#0171fe] hover:bg-slate-100/80 border border-transparent'
            }`}
          >
            {t.nav.content}
          </Link>

          {pages.cards && (
          <Link
            href={pages.cards}
            className={`whitespace-nowrap px-2.5 py-2 rounded-xl text-sm font-semibold transition-all duration-200 ${
              pathname === pages.cards
                ? 'bg-blue-50 text-[#0171fe] border border-blue-200/90 shadow-sm font-bold'
                : 'text-[#03103b]/85 hover:text-[#0171fe] hover:bg-slate-100/80 border border-transparent'
            }`}
          >
            {cardsLabel}
          </Link>
          )}

          <Link
            href={pages.fit}
            className={`whitespace-nowrap px-2.5 py-2 rounded-xl text-sm font-semibold transition-all duration-200 ${
              pathname === pages.fit
                ? 'bg-blue-50 text-[#0171fe] border border-blue-200/90 shadow-sm font-bold'
                : 'text-[#03103b]/85 hover:text-[#0171fe] hover:bg-slate-100/80 border border-transparent'
            }`}
          >
            {t.nav.tryOn}
          </Link>

          <Link
            href="/solutions"
            className={`whitespace-nowrap px-2.5 py-2 rounded-xl text-sm font-semibold transition-all duration-200 ${
              pathname.startsWith('/solutions')
                ? 'bg-blue-50 text-[#0171fe] border border-blue-200/90 shadow-sm font-bold'
                : 'text-[#03103b]/85 hover:text-[#0171fe] hover:bg-slate-100/80 border border-transparent'
            }`}
          >
            {t.nav.solutions}
          </Link>
        </nav>

        {/* Правый блок: Переключатель языков + Кнопка Получить демо-версию + мобильный бургер */}
        <div className="flex items-center gap-1.5 sm:gap-3 shrink-0">
          {/* Переключатель языков (RU / IT / EN) - отображается только на десктопе */}
          <LanguageSwitcher className="hidden xl:inline-block" />

          {/* Кнопка на экранах от sm и выше */}
          <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
            <DialogTrigger asChild>
              <button className="hidden sm:inline-flex shimmer-btn text-white font-bold text-xs uppercase tracking-wider px-3.5 sm:px-6 py-2 sm:py-2.5 rounded-xl cursor-pointer shadow-md hover:shadow-lg transition-shadow shrink-0">
                {t.common.getDemoBtn}
              </button>
            </DialogTrigger>
            <DialogContent className="max-w-[92vw] sm:max-w-md bg-white border border-slate-200 text-[#03103b] shadow-2xl p-5 sm:p-6 rounded-2xl">
              <DialogHeader>
                <DialogTitle className="text-lg sm:text-xl font-black text-[#03103b] uppercase tracking-wide">
                  {t.nav.modalTitle}
                </DialogTitle>
              </DialogHeader>
              <p className="text-xs text-muted-foreground mb-2">
                {t.nav.modalSubtitle}
              </p>
              <ContactForm onSuccess={() => setIsModalOpen(false)} />
            </DialogContent>
          </Dialog>

          {/* Кнопка мобильного меню */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="xl:hidden flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-xl bg-slate-100 hover:bg-slate-200 text-[#03103b] transition-colors cursor-pointer shrink-0"
            aria-label="Переключить меню"
          >
            {isMobileMenuOpen ? <X className="h-4 w-4 sm:h-5 sm:w-5" /> : <Menu className="h-4 w-4 sm:h-5 sm:w-5" />}
          </button>
        </div>
      </div>

      {/* Выпадающее мобильное меню */}
      {isMobileMenuOpen && (
        <div className="xl:hidden border-b border-border bg-white px-4 py-4 shadow-xl space-y-4 animate-in fade-in slide-in-from-top-2 duration-200">
          {/* Кнопка действия в мобильном меню */}
          <button
            onClick={() => {
              setIsMobileMenuOpen(false);
              setIsModalOpen(true);
            }}
            className="shimmer-btn w-full text-white font-bold text-xs uppercase tracking-wider py-3.5 rounded-xl cursor-pointer shadow-md"
          >
            {t.common.getDemoBtn}
          </button>

          <div className="flex flex-col gap-1.5">
            <Link
              href="/"
              onClick={() => setIsMobileMenuOpen(false)}
              className={`flex items-center justify-between px-4 py-3 rounded-xl text-sm font-semibold transition-colors ${
                pathname === '/' ? 'bg-blue-50 text-[#0171fe] font-bold border border-blue-200' : 'text-[#03103b] hover:bg-slate-50'
              }`}
            >
              <span>{t.nav.home}</span>
              <span className="text-xs text-muted-foreground">→</span>
            </Link>

            <Link
              href="/seller"
              onClick={() => setIsMobileMenuOpen(false)}
              className={`flex items-center justify-between px-4 py-3 rounded-xl text-sm font-semibold transition-colors ${
                pathname === '/seller' ? 'bg-blue-50 text-[#0171fe] font-bold border border-blue-200' : 'text-[#03103b] hover:bg-slate-50'
              }`}
            >
              <span>{t.nav.seller}</span>
              <span className="text-xs text-muted-foreground">→</span>
            </Link>

            <Link
              href="/traffic"
              onClick={() => setIsMobileMenuOpen(false)}
              className={`flex items-center justify-between px-4 py-3 rounded-xl text-sm font-semibold transition-colors ${
                pathname === '/traffic' ? 'bg-blue-50 text-[#0171fe] font-bold border border-blue-200' : 'text-[#03103b] hover:bg-slate-50'
              }`}
            >
              <span>{t.nav.traffic}</span>
              <span className="text-xs text-muted-foreground">→</span>
            </Link>

            <Link
              href="/content"
              onClick={() => setIsMobileMenuOpen(false)}
              className={`flex items-center justify-between px-4 py-3 rounded-xl text-sm font-semibold transition-colors ${
                pathname === '/content' || pathname === '/video' ? 'bg-blue-50 text-[#0171fe] font-bold border border-blue-200' : 'text-[#03103b] hover:bg-slate-50'
              }`}
            >
              <span>{t.nav.content}</span>
              <span className="text-xs text-muted-foreground">→</span>
            </Link>

            {pages.cards && (
            <Link
              href={pages.cards}
              onClick={() => setIsMobileMenuOpen(false)}
              className={`flex items-center justify-between px-4 py-3 rounded-xl text-sm font-semibold transition-colors ${
                pathname === pages.cards ? 'bg-blue-50 text-[#0171fe] font-bold border border-blue-200' : 'text-[#03103b] hover:bg-slate-50'
              }`}
            >
              <span>{cardsLabel}</span>
              <span className="text-xs text-muted-foreground">→</span>
            </Link>
            )}

            <Link
              href={pages.fit}
              onClick={() => setIsMobileMenuOpen(false)}
              className={`flex items-center justify-between px-4 py-3 rounded-xl text-sm font-semibold transition-colors ${
                pathname === pages.fit ? 'bg-blue-50 text-[#0171fe] font-bold border border-blue-200' : 'text-[#03103b] hover:bg-slate-50'
              }`}
            >
              <span>{t.nav.tryOn}</span>
              <span className="text-xs text-muted-foreground">→</span>
            </Link>

            <Link
              href="/solutions"
              onClick={() => setIsMobileMenuOpen(false)}
              className={`flex items-center justify-between px-4 py-3 rounded-xl text-sm font-semibold transition-colors ${
                pathname.startsWith('/solutions') ? 'bg-blue-50 text-[#0171fe] font-bold border border-blue-200' : 'text-[#03103b] hover:bg-slate-50'
              }`}
            >
              <span>{t.nav.solutions}</span>
              <span className="text-xs text-muted-foreground">→</span>
            </Link>
          </div>

          {/* Блок переключения языка в мобильном меню */}
          <div className="pt-3 border-t border-slate-100">
            <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-2 px-1">
              Язык сайта / Lingua / Language
            </p>
            <LanguageSwitcher variant="inline" />
          </div>
        </div>
      )}
    </header>
  );
}
