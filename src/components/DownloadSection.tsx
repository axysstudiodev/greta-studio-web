'use client';

import React, { useEffect, useRef, useState } from 'react';
import {
  CheckCircle2,
  ChevronDown,
  Download,
  Laptop,
  Monitor,
  ShieldCheck,
} from 'lucide-react';
import { useI18n } from '@/i18n/I18nProvider';
import { trackEvent } from '@/lib/analytics';

type DetectedOS = 'windows' | 'mac' | null;

export const DownloadSection: React.FC = () => {
  const { locale, t } = useI18n();
  const [detectedOS, setDetectedOS] = useState<DetectedOS>(null);
  const [isInstallGuideOpen, setIsInstallGuideOpen] = useState(false);
  const [downloadingOS, setDownloadingOS] = useState<'windows' | 'mac' | null>(null);
  const resetTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const ua = navigator.userAgent.toLowerCase();
    if (ua.includes('win')) {
      setDetectedOS('windows');
    } else if (ua.includes('mac')) {
      setDetectedOS('mac');
    }
    return () => {
      if (resetTimerRef.current) {
        window.clearTimeout(resetTimerRef.current);
      }
    };
  }, []);

  const handleDownloadClick = (os: 'windows' | 'mac') => {
    trackEvent('download_installer', { platform: os, locale });
    setDownloadingOS(os);
    setIsInstallGuideOpen(true);
    if (resetTimerRef.current) {
      window.clearTimeout(resetTimerRef.current);
    }
    resetTimerRef.current = window.setTimeout(() => {
      setDownloadingOS(null);
    }, 4000);
  };

  return (
    <section
      id="download"
      className="scroll-mt-16 border-t border-[#2A2E39]/70 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <div className="rounded-2xl border border-[#2A2E39] bg-gradient-to-b from-[#181B22] to-[#121419] p-8 text-center shadow-2xl shadow-black/50 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.06)] sm:p-12">
          <p className="text-[11px] font-bold tracking-widest text-orange-400">
            {t.download.eyebrow}
          </p>
          <h2 className="mt-2.5 text-balance text-2xl font-bold tracking-tight text-[#F3F4F6] sm:text-3xl">
            {t.download.title}
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-[#9CA3AF]">
            {t.download.subtitle}
          </p>

          <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
            <a
              href="/api/download?platform=windows"
              onClick={() => handleDownloadClick('windows')}
              className={`group relative flex items-center justify-between rounded-xl border p-4 text-left shadow-[inset_0_1px_0_0_rgba(255,255,255,0.06)] transition-all duration-150 ease-[cubic-bezier(0.16,1,0.3,1)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500/60 active:scale-[0.98] ${
                downloadingOS === 'windows'
                  ? 'border-emerald-500/50 bg-[#1E2524]'
                  : detectedOS === 'windows'
                    ? 'border-orange-500/50 bg-[#222630] hover:border-orange-400'
                    : 'border-[#2A2E39] bg-[#1E2128] hover:border-orange-500/40 hover:bg-[#242832]'
              }`}
            >
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-orange-500/25 bg-orange-500/10 text-orange-400">
                  <Monitor className="h-5 w-5" />
                </div>
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-sm font-semibold text-[#F3F4F6]">
                      {downloadingOS === 'windows'
                        ? t.download.startingDownload
                        : t.download.windowsBtn}
                    </span>
                    {detectedOS === 'windows' && downloadingOS !== 'windows' && (
                      <span className="rounded-full border border-orange-500/35 bg-orange-500/15 px-2 py-0.5 text-[9px] font-bold tracking-wide text-orange-300">
                        {t.download.recommendedBadge}
                      </span>
                    )}
                  </div>
                  <div className="text-[11px] text-[#9CA3AF]">
                    {t.download.windowsMeta}
                  </div>
                </div>
              </div>
              {downloadingOS === 'windows' ? (
                <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" aria-hidden="true" />
              ) : (
                <Download className="h-4 w-4 shrink-0 text-[#9CA3AF] transition-colors group-hover:text-orange-400" />
              )}
            </a>

            <a
              href="/api/download?platform=mac"
              onClick={() => handleDownloadClick('mac')}
              className={`group relative flex items-center justify-between rounded-xl border p-4 text-left shadow-[inset_0_1px_0_0_rgba(255,255,255,0.06)] transition-all duration-150 ease-[cubic-bezier(0.16,1,0.3,1)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500/60 active:scale-[0.98] ${
                downloadingOS === 'mac'
                  ? 'border-emerald-500/50 bg-[#1E2524]'
                  : detectedOS === 'mac'
                    ? 'border-orange-500/50 bg-[#222630] hover:border-orange-400'
                    : 'border-[#2A2E39] bg-[#1E2128] hover:border-orange-500/40 hover:bg-[#242832]'
              }`}
            >
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-orange-500/25 bg-orange-500/10 text-orange-400">
                  <Laptop className="h-5 w-5" />
                </div>
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-sm font-semibold text-[#F3F4F6]">
                      {downloadingOS === 'mac'
                        ? t.download.startingDownload
                        : t.download.macBtn}
                    </span>
                    {detectedOS === 'mac' && downloadingOS !== 'mac' && (
                      <span className="rounded-full border border-orange-500/35 bg-orange-500/15 px-2 py-0.5 text-[9px] font-bold tracking-wide text-orange-300">
                        {t.download.recommendedBadge}
                      </span>
                    )}
                  </div>
                  <div className="text-[11px] text-[#9CA3AF]">
                    {t.download.macMeta}
                  </div>
                </div>
              </div>
              {downloadingOS === 'mac' ? (
                <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" aria-hidden="true" />
              ) : (
                <Download className="h-4 w-4 shrink-0 text-[#9CA3AF] transition-colors group-hover:text-orange-400" />
              )}
            </a>
          </div>

          {/* First-Time Installation Helper (SmartScreen & Gatekeeper) */}
          <div className="mt-5 rounded-xl border border-[#2A2E39]/80 bg-[#15171C]/90 text-left">
            <button
              type="button"
              aria-expanded={isInstallGuideOpen}
              onClick={() => setIsInstallGuideOpen((prev) => !prev)}
              className="flex w-full items-center justify-between gap-3 rounded-xl px-4 py-3 text-left transition-colors duration-150 hover:bg-[#1A1D24] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500/60"
            >
              <span className="inline-flex items-center gap-2 text-xs font-medium text-[#D1D5DB]">
                <ShieldCheck className="h-4 w-4 shrink-0 text-orange-400" aria-hidden="true" />
                <span>{t.download.installGuideToggle}</span>
              </span>
              <ChevronDown
                className={`h-4 w-4 shrink-0 text-[#9CA3AF] transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                  isInstallGuideOpen ? 'rotate-180 text-orange-400' : ''
                }`}
                aria-hidden="true"
              />
            </button>

            <div
              className={`grid transition-[grid-template-rows,opacity] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                isInstallGuideOpen
                  ? 'grid-rows-[1fr] opacity-100'
                  : 'grid-rows-[0fr] opacity-0'
              }`}
            >
              <div className="overflow-hidden">
                <div className="border-t border-[#2A2E39]/70 px-4 pt-3 pb-4">
                  <p className="text-xs leading-relaxed text-[#9CA3AF]">
                    {t.download.installGuideIntro}
                  </p>
                  <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    <div
                      className={`rounded-lg border p-3 ${
                        detectedOS === 'windows'
                          ? 'border-orange-500/35 bg-[#1C2029]'
                          : 'border-[#2A2E39] bg-[#1A1D24]'
                      }`}
                    >
                      <div className="flex items-center gap-1.5 text-xs font-semibold text-[#F3F4F6]">
                        <Monitor className="h-3.5 w-3.5 text-orange-400" aria-hidden="true" />
                        <span>{t.download.installGuideWinTitle}</span>
                      </div>
                      <p className="mt-1 text-[11px] leading-relaxed text-[#D1D5DB]">
                        {t.download.installGuideWinSteps}
                      </p>
                    </div>

                    <div
                      className={`rounded-lg border p-3 ${
                        detectedOS === 'mac'
                          ? 'border-orange-500/35 bg-[#1C2029]'
                          : 'border-[#2A2E39] bg-[#1A1D24]'
                      }`}
                    >
                      <div className="flex items-center gap-1.5 text-xs font-semibold text-[#F3F4F6]">
                        <Laptop className="h-3.5 w-3.5 text-orange-400" aria-hidden="true" />
                        <span>{t.download.installGuideMacTitle}</span>
                      </div>
                      <p className="mt-1 text-[11px] leading-relaxed text-[#D1D5DB]">
                        {t.download.installGuideMacSteps}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
