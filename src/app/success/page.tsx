'use client';

import React, { Suspense, useEffect, useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import {
  ArrowLeft,
  Check,
  CheckCircle2,
  Copy,
  Download,
  KeyRound,
  Laptop,
  Loader2,
  Mail,
  Monitor,
} from 'lucide-react';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { useI18n } from '@/i18n/I18nProvider';

interface LicenseLookupResponse {
  found: boolean;
  licenseKey?: string;
  maxSeats?: number;
}

const SuccessContent: React.FC = () => {
  const { t } = useI18n();
  const searchParams = useSearchParams();
  const checkoutId = searchParams.get('checkout_id') || searchParams.get('order_id') || '';

  const [lookupState, setLookupState] = useState<'idle' | 'loading' | 'found' | 'fallback'>(
    checkoutId ? 'loading' : 'fallback'
  );
  const [licenseKey, setLicenseKey] = useState<string | null>(null);
  const [maxSeats, setMaxSeats] = useState<number>(2);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!checkoutId) {
      setLookupState('fallback');
      return;
    }

    let cancelled = false;
    let attempts = 0;

    const pollKey = async () => {
      attempts += 1;
      try {
        const res = await fetch(
          `/api/license-lookup?checkout_id=${encodeURIComponent(checkoutId)}`
        );
        if (res.ok) {
          const data = (await res.json()) as LicenseLookupResponse;
          if (!cancelled && data.found && data.licenseKey) {
            setLicenseKey(data.licenseKey);
            setMaxSeats(data.maxSeats || 2);
            setLookupState('found');
            return;
          }
        }
      } catch {
        // Retry silently until max attempts
      }

      if (!cancelled) {
        if (attempts < 5) {
          setTimeout(pollKey, 1500);
        } else {
          setLookupState('fallback');
        }
      }
    };

    void pollKey();
    return () => {
      cancelled = true;
    };
  }, [checkoutId]);

  const handleCopyKey = async () => {
    if (!licenseKey) return;
    try {
      await navigator.clipboard.writeText(licenseKey);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore clipboard failure
    }
  };

  return (
    <main className="flex-1 py-12 sm:py-20">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <div className="rounded-2xl border border-orange-500/30 bg-gradient-to-b from-[#181B22] to-[#121419] p-6 shadow-2xl shadow-black/50 shadow-[inset_0_1px_0_0_rgba(249,115,22,0.16)] sm:p-10">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-emerald-500/35 bg-emerald-500/15 text-emerald-400">
              <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
            </div>
            <div>
              <p className="text-[11px] font-bold tracking-widest text-orange-400">
                {t.success.eyebrow}
              </p>
              <h1 className="text-balance text-2xl font-extrabold tracking-tight text-[#F3F4F6] sm:text-3xl">
                {t.success.title}
              </h1>
            </div>
          </div>

          <p className="mt-4 text-sm leading-relaxed text-[#D1D5DB]">
            {t.success.subtitle}
          </p>

          {/* License Key Display Box */}
          <div className="mt-6 rounded-xl border border-[#2A2E39] bg-[#0D0E11] p-5">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#D1D5DB]">
              <KeyRound className="h-4 w-4 text-orange-400" aria-hidden="true" />
              <span>{t.success.licenseCardTitle}</span>
            </div>

            {lookupState === 'loading' && (
              <div className="mt-3 flex items-center gap-2.5 text-xs text-[#9CA3AF]">
                <Loader2 className="h-4 w-4 animate-spin text-orange-400" aria-hidden="true" />
                <span>{t.success.loadingKey}</span>
              </div>
            )}

            {lookupState === 'found' && licenseKey && (
              <div className="mt-3">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <code className="rounded-lg border border-orange-500/30 bg-[#15171C] px-4 py-2.5 font-mono text-base font-bold tracking-wider text-orange-300 select-all sm:text-lg">
                    {licenseKey}
                  </code>
                  <button
                    type="button"
                    onClick={handleCopyKey}
                    className="inline-flex h-10 shrink-0 items-center justify-center gap-2 rounded-lg border border-[#2A2E39] bg-[#1E2128] px-4 text-xs font-semibold text-[#F3F4F6] transition-all duration-150 ease-[cubic-bezier(0.16,1,0.3,1)] hover:border-orange-500/40 hover:bg-[#272B35] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500/60 active:scale-[0.97]"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                        <span className="text-emerald-300">{t.success.copiedBtn}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5 text-orange-400" aria-hidden="true" />
                        <span>{t.success.copyBtn}</span>
                      </>
                    )}
                  </button>
                </div>
                <p className="mt-2.5 tabular-nums text-xs text-[#9CA3AF]">
                  {t.success.seatsLabel.replace('{seats}', String(maxSeats))}
                </p>
              </div>
            )}

            {lookupState === 'fallback' && (
              <div className="mt-3 flex items-start gap-2.5 text-xs leading-relaxed text-[#D1D5DB]">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-orange-400" aria-hidden="true" />
                <span>{t.success.emailFallback}</span>
              </div>
            )}
          </div>

          {/* 3-Step Activation Guide */}
          <div className="mt-6 rounded-xl border border-[#2A2E39] bg-[#15171C] p-5">
            <h2 className="text-xs font-bold tracking-wider text-[#F3F4F6] uppercase">
              {t.success.stepsTitle}
            </h2>
            <ol className="mt-3 space-y-2.5">
              {t.success.steps.map((step, idx) => (
                <li key={idx} className="flex items-start gap-3 text-xs leading-relaxed text-[#D1D5DB]">
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-orange-500/35 bg-orange-500/15 tabular-nums text-[11px] font-bold text-orange-300">
                    {idx + 1}
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </div>

          {/* Direct Download Buttons */}
          <div className="mt-6">
            <h2 className="text-xs font-bold tracking-wider text-[#9CA3AF] uppercase">
              {t.success.downloadTitle}
            </h2>
            <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <a
                href="/api/download?platform=windows"
                className="group flex items-center justify-between rounded-xl border border-[#2A2E39] bg-[#1E2128] p-4 transition-all duration-150 ease-[cubic-bezier(0.16,1,0.3,1)] hover:border-orange-500/40 hover:bg-[#242832] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500/60 active:scale-[0.98]"
              >
                <div className="flex items-center gap-3">
                  <Monitor className="h-5 w-5 text-orange-400" aria-hidden="true" />
                  <div>
                    <div className="text-sm font-semibold text-[#F3F4F6]">
                      {t.download.windowsBtn}
                    </div>
                    <div className="text-[11px] text-[#9CA3AF]">{t.download.windowsMeta}</div>
                  </div>
                </div>
                <Download className="h-4 w-4 text-[#9CA3AF] group-hover:text-orange-400" aria-hidden="true" />
              </a>

              <a
                href="/api/download?platform=mac"
                className="group flex items-center justify-between rounded-xl border border-[#2A2E39] bg-[#1E2128] p-4 transition-all duration-150 ease-[cubic-bezier(0.16,1,0.3,1)] hover:border-orange-500/40 hover:bg-[#242832] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500/60 active:scale-[0.98]"
              >
                <div className="flex items-center gap-3">
                  <Laptop className="h-5 w-5 text-orange-400" aria-hidden="true" />
                  <div>
                    <div className="text-sm font-semibold text-[#F3F4F6]">
                      {t.download.macBtn}
                    </div>
                    <div className="text-[11px] text-[#9CA3AF]">{t.download.macMeta}</div>
                  </div>
                </div>
                <Download className="h-4 w-4 text-[#9CA3AF] group-hover:text-orange-400" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="mt-8 border-t border-[#2A2E39]/70 pt-6">
            <Link
              href="/"
              className="group inline-flex items-center gap-2 text-xs font-medium text-[#9CA3AF] transition-colors hover:text-[#F3F4F6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500/60"
            >
              <ArrowLeft
                className="h-3.5 w-3.5 text-orange-400 transition-transform duration-150 group-hover:-translate-x-0.5"
                aria-hidden="true"
              />
              <span>{t.success.backHome}</span>
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
};

export default function SuccessPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#0D0E11] text-[#F3F4F6]">
      <Navbar />
      <Suspense
        fallback={
          <main className="flex flex-1 items-center justify-center py-20">
            <Loader2 className="h-6 w-6 animate-spin text-orange-400" />
          </main>
        }
      >
        <SuccessContent />
      </Suspense>
      <Footer />
    </div>
  );
}
