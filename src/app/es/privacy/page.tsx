import type { Metadata } from 'next';
import { LegalDocumentView } from '@/components/LegalDocumentView';
import { buildEsAlternates } from '@/lib/seo';

export const metadata: Metadata = {
  title: 'Política de Privacidad — Greta Studio',
  description:
    'Política de Privacidad de Greta Studio: marca de agua por lotes 100% local y offline sin subir tus fotografías a la nube.',
  alternates: buildEsAlternates('/privacy', '/es/privacy'),
};

export default function SpanishPrivacyPage() {
  return <LegalDocumentView docType="privacy" />;
}
