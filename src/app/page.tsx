import type { Metadata } from 'next';
import { LandingPageContent } from '@/components/LandingPageContent';
import {
  buildAlternates,
  buildStructuredData,
  EN_KEYWORDS,
  SITE_URL,
} from '@/lib/seo';
import en from '@/i18n/en.json';

export const metadata: Metadata = {
  title: en.meta.title,
  description: en.meta.description,
  keywords: EN_KEYWORDS,
  alternates: buildAlternates('/', '/es'),
  openGraph: {
    title: en.meta.title,
    description: en.meta.description,
    url: SITE_URL,
    locale: 'en_US',
    alternateLocale: ['es_LA', 'es_ES'],
    type: 'website',
    images: [
      {
        url: '/images/og-image.jpg',
        width: 1200,
        height: 630,
        alt: en.meta.title,
      },
    ],
  },
};

const EN_JSON_LD = buildStructuredData('en');

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(EN_JSON_LD) }}
      />
      <LandingPageContent />
    </>
  );
}
