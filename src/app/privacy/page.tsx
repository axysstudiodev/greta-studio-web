import type { Metadata } from 'next';
import { LegalDocumentView } from '@/components/LegalDocumentView';

export const metadata: Metadata = {
  title: 'Privacy Policy — Greta Studio',
  description:
    'Privacy Policy for Greta Studio: 100% local, offline-first photo watermarking with zero cloud photo uploads.',
  alternates: {
    canonical: 'https://gretastudio.app/privacy',
  },
};

export default function PrivacyPage() {
  return <LegalDocumentView docType="privacy" />;
}
