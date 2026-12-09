import type { Metadata } from 'next';
import { LandingPageContent } from '@/components/LandingPageContent';
import {
  buildEsAlternates,
  buildStructuredData,
  ES_KEYWORDS,
  SITE_URL,
} from '@/lib/seo';
import es from '@/i18n/es.json';

export const metadata: Metadata = {
  title: es.meta.title,
  description: es.meta.description,
  keywords: ES_KEYWORDS,
  alternates: buildEsAlternates('/', '/es'),
  openGraph: {
    title: es.meta.title,
    description: es.meta.description,
    url: `${SITE_URL}/es`,
    locale: 'es_LA',
    alternateLocale: ['en_US'],
    type: 'website',
    images: [
      {
        url: '/images/og-image.jpg',
        width: 1200,
        height: 630,
        alt: es.meta.title,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: es.meta.title,
    description: es.meta.description,
    images: ['/images/og-image.jpg'],
  },
};

const ES_JSON_LD = buildStructuredData('es');

export default function SpanishHomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(ES_JSON_LD) }}
      />
      <LandingPageContent />
    </>
  );
}
