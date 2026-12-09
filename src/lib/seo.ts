import type { Metadata } from 'next';
import en from '@/i18n/en.json';
import es from '@/i18n/es.json';

export const SITE_URL = 'https://gretastudio.app';

export const EN_KEYWORDS = [
  'batch watermark photos',
  'photo watermarking software',
  'watermark app for photographers',
  'bulk watermark Windows Mac',
  'event photography watermark',
  'sports photography sponsor ribbon',
  'auto contrast photography signature',
  'offline photo watermark tool',
  'Greta Studio',
];

export const ES_KEYWORDS = [
  'marca de agua por lotes',
  'poner marca de agua a muchas fotos',
  'programa marca de agua fotógrafos',
  'firmar fotos por lote Windows Mac',
  'marca de agua fotografía deportiva',
  'marca de agua bodas y eventos',
  'cintillo de patrocinadores fotos',
  'firma automática contraste fotos',
  'Greta Studio',
];

export function buildAlternates(enPath: string, esPath: string): Metadata['alternates'] {
  const enUrl = `${SITE_URL}${enPath === '/' ? '' : enPath}`;
  const esUrl = `${SITE_URL}${esPath}`;
  return {
    canonical: enUrl,
    languages: {
      en: enUrl,
      es: esUrl,
      'x-default': enUrl,
    },
  };
}

export function buildEsAlternates(enPath: string, esPath: string): Metadata['alternates'] {
  const enUrl = `${SITE_URL}${enPath === '/' ? '' : enPath}`;
  const esUrl = `${SITE_URL}${esPath}`;
  return {
    canonical: esUrl,
    languages: {
      en: enUrl,
      es: esUrl,
      'x-default': enUrl,
    },
  };
}

export function buildStructuredData(locale: 'en' | 'es') {
  const dict = locale === 'es' ? es : en;
  const pageUrl = locale === 'es' ? `${SITE_URL}/es` : SITE_URL;

  const softwareApp = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'Greta Studio',
    operatingSystem: 'Windows 10, Windows 11, macOS 12+',
    applicationCategory: 'PhotographyApplication',
    url: pageUrl,
    image: `${SITE_URL}/images/og-image.jpg`,
    screenshot: `${SITE_URL}/images/og-image.jpg`,
    inLanguage: locale,
    description: dict.meta.description,
    publisher: {
      '@type': 'Organization',
      name: 'Covado Labs',
      url: SITE_URL,
      logo: `${SITE_URL}/images/gretastudio_app_icon.png`,
      contactPoint: {
        '@type': 'ContactPoint',
        email: 'support@gretastudio.app',
        contactType: 'customer support',
        availableLanguage: ['English', 'Spanish'],
      },
    },
    offers: [
      {
        '@type': 'Offer',
        name: dict.pricing.tiers.trial.name,
        price: '0',
        priceCurrency: 'USD',
        availability: 'https://schema.org/InStock',
      },
      {
        '@type': 'Offer',
        name: dict.pricing.tiers.pro.name,
        price: '29',
        priceCurrency: 'USD',
        availability: 'https://schema.org/InStock',
      },
      {
        '@type': 'Offer',
        name: dict.pricing.tiers.studio.name,
        price: '69',
        priceCurrency: 'USD',
        availability: 'https://schema.org/InStock',
      },
    ],
  };

  const faqPage = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    inLanguage: locale,
    mainEntity: dict.faq.items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };

  return [softwareApp, faqPage];
}
