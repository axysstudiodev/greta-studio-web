import type { Metadata } from 'next';
import { LegalDocumentView } from '@/components/LegalDocumentView';
import { buildAlternates } from '@/lib/seo';

export const metadata: Metadata = {
  title: 'Privacy Policy — Greta Studio',
  description:
    'Privacy Policy for Greta Studio: 100% local, offline-first photo watermarking with zero cloud photo uploads.',
  alternates: buildAlternates('/privacy', '/es/privacy'),
};

export default function PrivacyPage() {
  return <LegalDocumentView docType="privacy" />;
}
