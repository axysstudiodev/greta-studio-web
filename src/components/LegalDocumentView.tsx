'use client';

import React, { useEffect } from 'react';
import Link from 'next/link';
import { ArrowLeft, FileText, Mail, ShieldCheck } from 'lucide-react';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { useI18n } from '@/i18n/I18nProvider';

interface LegalDocumentViewProps {
  docType: 'terms' | 'privacy';
}

interface LegalSectionItem {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export const LegalDocumentView: React.FC<LegalDocumentViewProps> = ({ docType }) => {
  const { locale, t } = useI18n();
  const doc = docType === 'terms' ? t.legal.terms : t.legal.privacy;
  const sections = doc.sections as LegalSectionItem[];
  const homeHref = locale === 'es' ? '/es' : '/';
  const termsHref = locale === 'es' ? '/es/terms' : '/terms';
  const privacyHref = locale === 'es' ? '/es/privacy' : '/privacy';

  useEffect(() => {
    document.title = `${doc.title} — Greta Studio`;
  }, [locale, doc.title]);

  return (
    <div className="flex min-h-screen flex-col bg-[#0D0E11] text-[#F3F4F6]">
      <Navbar />

      <main className="flex-1 py-12 sm:py-16">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          {/* Top Navigation Row: Back Home + Legal Switcher */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Link
              href={homeHref}
              className="group inline-flex h-9 items-center gap-2 rounded-lg border border-[#2A2E39] bg-[#15171C] px-3 text-xs font-medium text-[#D1D5DB] shadow-[inset_0_1px_0_0_rgba(255,255,255,0.04)] transition-all duration-150 ease-[cubic-bezier(0.16,1,0.3,1)] hover:border-[#3B4150] hover:bg-[#1E2128] hover:text-[#F3F4F6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500/60 active:scale-[0.97]"
            >
              <ArrowLeft
                className="h-3.5 w-3.5 text-orange-400 transition-transform duration-150 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-x-0.5"
                aria-hidden="true"
              />
              <span>{t.legal.backHome}</span>
            </Link>

            <div className="inline-flex items-center rounded-lg border border-[#2A2E39] bg-[#15171C] p-1">
              <Link
                href={termsHref}
                aria-current={docType === 'terms' ? 'page' : undefined}
                className={`inline-flex h-7 items-center gap-1.5 rounded-md px-2.5 text-xs font-medium transition-all duration-150 ease-[cubic-bezier(0.16,1,0.3,1)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500/60 active:scale-[0.97] ${
                  docType === 'terms'
                    ? 'bg-[#222630] text-[#F3F4F6] shadow-sm'
                    : 'text-[#9CA3AF] hover:text-[#E5E7EB]'
                }`}
              >
                <FileText className="h-3.5 w-3.5 text-orange-400" aria-hidden="true" />
                <span>{t.footer.termsLink}</span>
              </Link>
              <Link
                href={privacyHref}
                aria-current={docType === 'privacy' ? 'page' : undefined}
                className={`inline-flex h-7 items-center gap-1.5 rounded-md px-2.5 text-xs font-medium transition-all duration-150 ease-[cubic-bezier(0.16,1,0.3,1)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500/60 active:scale-[0.97] ${
                  docType === 'privacy'
                    ? 'bg-[#222630] text-[#F3F4F6] shadow-sm'
                    : 'text-[#9CA3AF] hover:text-[#E5E7EB]'
                }`}
              >
                <ShieldCheck className="h-3.5 w-3.5 text-orange-400" aria-hidden="true" />
                <span>{t.footer.privacyLink}</span>
              </Link>
            </div>
          </div>

          {/* Document Header */}
          <header className="mt-8 border-b border-[#2A2E39]/80 pb-8">
            <p className="text-[11px] font-bold tracking-widest text-orange-400">
              {doc.eyebrow}
            </p>
            <h1 className="mt-2.5 text-balance text-2xl font-extrabold tracking-tight text-[#F3F4F6] sm:text-4xl">
              {doc.title}
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-[#D1D5DB] sm:text-base">
              {doc.subtitle}
            </p>
            <p className="mt-4 tabular-nums text-xs text-[#9CA3AF]">
              <span>{t.legal.lastUpdatedLabel}</span>{' '}
              <span className="font-medium text-[#D1D5DB]">{t.legal.lastUpdatedDate}</span>
            </p>
          </header>

          {/* Sections */}
          <div className="mt-8 space-y-6">
            {sections.map((section, idx) => (
              <section
                key={idx}
                className="rounded-2xl border border-[#2A2E39] bg-[#15171C] p-6 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.04)] sm:p-7"
              >
                <h2 className="text-balance text-base font-bold tracking-tight text-[#F3F4F6] sm:text-lg">
                  {section.heading}
                </h2>
                <div className="mt-3 space-y-3 text-sm leading-relaxed text-[#D1D5DB]">
                  {section.paragraphs.map((para, pIdx) => (
                    <p key={pIdx}>{para}</p>
                  ))}
                </div>
                {section.bullets && section.bullets.length > 0 && (
                  <ul className="mt-4 space-y-2.5 border-t border-[#2A2E39]/70 pt-4 text-sm leading-relaxed text-[#D1D5DB]">
                    {section.bullets.map((bullet, bIdx) => (
                      <li key={bIdx} className="flex items-start gap-2.5">
                        <span
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-orange-400"
                          aria-hidden="true"
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </div>

          {/* Support Contact Card */}
          <div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-2xl border border-orange-500/30 bg-[#181B22] p-6 shadow-[inset_0_1px_0_0_rgba(249,115,22,0.14)] sm:flex-row sm:items-center">
            <div>
              <h2 className="text-sm font-bold text-[#F3F4F6]">
                {t.legal.questionsTitle}
              </h2>
              <p className="mt-1 text-xs leading-relaxed text-[#D1D5DB]">
                {t.legal.questionsBody}
              </p>
            </div>
            <a
              href={`mailto:${t.footer.supportEmail}`}
              className="inline-flex h-10 shrink-0 items-center gap-2 rounded-lg bg-gradient-to-b from-orange-500 to-orange-600 px-4 text-xs font-semibold text-white shadow-md shadow-orange-500/20 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.25)] transition-all duration-150 ease-[cubic-bezier(0.16,1,0.3,1)] hover:from-orange-400 hover:to-orange-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-400 active:scale-[0.97]"
            >
              <Mail className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t.footer.supportEmail}</span>
            </a>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};
