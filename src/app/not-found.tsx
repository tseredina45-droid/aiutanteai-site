'use client';

import Link from 'next/link';
import { useI18n } from '@/i18n';

export default function NotFound() {
  const { t } = useI18n();

  return (
    <div className="denim-canvas min-h-screen flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full bg-white rounded-3xl border border-slate-200 p-8 sm:p-12 shadow-sm text-center">
        <div className="inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-50 text-[#0171fe] border border-blue-200 mb-6 font-mono text-2xl font-black">
          404
        </div>
        <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-[#03103b]">
          {t.notFound.title}
        </h1>
        <p className="mt-3 text-slate-600 text-sm leading-relaxed">
          {t.notFound.subtitle}
        </p>
        <div className="mt-8 flex justify-center">
          <Link href="/">
            <button className="shimmer-btn text-white font-bold text-xs uppercase tracking-wider px-8 py-3.5 rounded-xl shadow-md cursor-pointer">
              {t.notFound.backToHome}
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
}
