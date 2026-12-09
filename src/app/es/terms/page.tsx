import type { Metadata } from 'next';
import { LegalDocumentView } from '@/components/LegalDocumentView';
import { buildEsAlternates } from '@/lib/seo';

export const metadata: Metadata = {
  title: 'Términos de Servicio — Greta Studio',
  description:
    'Términos de Servicio, licencia perpetua de software de escritorio, límites de equipos y política de reembolsos de Greta Studio.',
  alternates: buildEsAlternates('/terms', '/es/terms'),
};

export default function SpanishTermsPage() {
  return <LegalDocumentView docType="terms" />;
}
