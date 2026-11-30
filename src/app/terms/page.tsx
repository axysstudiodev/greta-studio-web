import type { Metadata } from 'next';
import { LegalDocumentView } from '@/components/LegalDocumentView';

export const metadata: Metadata = {
  title: 'Terms of Service — Greta Studio',
  description:
    'Terms of Service, perpetual desktop software licensing, seat limits, and refund policy for Greta Studio.',
  alternates: {
    canonical: 'https://gretastudio.app/terms',
  },
};

export default function TermsPage() {
  return <LegalDocumentView docType="terms" />;
}
