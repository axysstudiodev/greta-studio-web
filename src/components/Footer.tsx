'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Mail } from 'lucide-react';
import { useI18n } from '@/i18n/I18nProvider';

export const Footer: React.FC = () => {
  const { locale, t } = useI18n();
  const homeHref = locale === 'es' ? '/es' : '/';
  const termsHref = locale === 'es' ? '/es/terms' : '/terms';
  const privacyHref = locale === 'es' ? '/es/privacy' : '/privacy';

  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-[#2A2E39]/80 bg-[#0D0E11] py-10">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 sm:px-6">
        <div className="flex flex-col items-center justify-between gap-6 text-center sm:flex-row sm:text-left">
          <div className="flex flex-col items-center gap-1.5 sm:items-start">
            <Link
              href={homeHref}
              className="flex items-center gap-2 rounded-md transition-opacity duration-150 hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500/60"
            >
              <Image
                src="/images/gretastudio_app_icon.webp"
                alt="Greta Studio"
                width={24}
                height={24}
                className="h-6 w-6 rounded-md border border-white/10 object-contain"
              />
              <p className="text-xs font-semibold text-[#F3F4F6]">Greta Studio</p>
            </Link>
            <p className="text-[11px] text-[#9CA3AF]">{t.footer.tagline}</p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs font-medium text-[#D1D5DB] sm:justify-end">
            <a
              href={`mailto:${t.footer.supportEmail}`}
              className="inline-flex items-center gap-1.5 rounded-md px-1.5 py-1 text-[#D1D5DB] transition-colors duration-150 hover:text-orange-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500/60"
            >
              <Mail className="h-3.5 w-3.5 text-orange-400" aria-hidden="true" />
              <span className="text-[#9CA3AF]">{t.footer.supportLabel}</span>
              <span className="font-semibold text-[#F3F4F6] underline decoration-white/20 underline-offset-4 hover:decoration-orange-400">
                {t.footer.supportEmail}
              </span>
            </a>

            <span className="hidden h-3.5 w-px bg-[#2A2E39] sm:inline-block" aria-hidden="true" />

            <Link
              href={termsHref}
              className="rounded-md px-1.5 py-1 text-[#9CA3AF] transition-colors duration-150 hover:text-[#F3F4F6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500/60"
            >
              {t.footer.termsLink}
            </Link>

            <Link
              href={privacyHref}
              className="rounded-md px-1.5 py-1 text-[#9CA3AF] transition-colors duration-150 hover:text-[#F3F4F6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500/60"
            >
              {t.footer.privacyLink}
            </Link>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-3 border-t border-[#2A2E39]/60 pt-5 sm:flex-row">
          <span className="text-[11px] text-[#9CA3AF]">{t.footer.rights}</span>
          <button
            type="button"
            onClick={handleScrollToTop}
            className="group inline-flex items-center gap-1.5 rounded-md border border-[#2A2E39] bg-[#1E2128] px-2.5 py-1.5 text-[11px] font-medium text-[#E5E7EB] transition-all duration-150 ease-[cubic-bezier(0.16,1,0.3,1)] hover:border-orange-500/40 hover:text-orange-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500/60 active:scale-[0.97]"
            aria-label={t.footer.backToTop}
          >
            <span>{t.footer.backToTop}</span>
            <svg
              className="h-3 w-3 text-orange-400 transition-transform duration-200 group-hover:-translate-y-0.5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
              aria-hidden="true"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 10l7-7m0 0l7 7m-7-7v18" />
            </svg>
          </button>
        </div>
      </div>
    </footer>
  );
};
