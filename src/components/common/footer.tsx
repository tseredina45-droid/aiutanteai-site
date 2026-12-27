'use client';

import * as React from 'react';
import Link from 'next/link';
import { MapPin } from 'lucide-react';
import { Logo } from '@/components/common/logo';
import { MessengerLinks } from '@/components/common/messenger-links';
import { useI18n } from '@/i18n';

export function Footer() {
  const currentYear = new Date().getFullYear();
  const { t } = useI18n();

  return (
    <footer className="border-t border-border/80 bg-white text-foreground relative z-10 pt-10 pb-36 sm:py-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Единый логотип по центру */}
        <div className="mb-4">
          <Logo />
        </div>

        {/* Описание и бейдж соответствия */}
        <p className="text-sm sm:text-sm text-muted-foreground max-w-xl mx-auto mb-4 sm:mb-5 leading-relaxed">
          {t.footer.tagline}
        </p>

        {/* Онлайн режим */}
        <div className="flex flex-wrap items-center justify-center gap-3.5 sm:gap-6 text-sm sm:text-sm text-muted-foreground mb-6">
          <div className="flex items-center gap-1.5 sm:gap-2">
            <MapPin className="w-4 h-4 sm:w-4 sm:h-4 text-accent-blue flex-shrink-0" />
            <span>{t.footer.onlineNote}</span>
          </div>
        </div>

        <MessengerLinks />

        {/* Дополнительные ссылки: Памятка к консультации и Политика конфиденциальности */}
        <div className="pt-4 border-t border-border/60 flex flex-wrap items-center justify-center gap-4 sm:gap-6">
          <Link href="/consultation" className="text-sm sm:text-xs text-[#0171fe] hover:underline font-semibold transition-colors">
            {t.nav.consultation}
          </Link>
          <span className="text-slate-300 text-xs hidden sm:inline">•</span>
          <Link href="/privacy" className="text-sm sm:text-xs text-muted-foreground hover:text-foreground transition-colors">
            {t.nav.privacy}
          </Link>
        </div>

        {/* Копирайт */}
        <p className="text-xs sm:text-xs text-muted-foreground/70 mt-4 sm:mt-6">
          © {currentYear} {t.footer.allRightsReserved}
        </p>
      </div>
    </footer>
  );
}
