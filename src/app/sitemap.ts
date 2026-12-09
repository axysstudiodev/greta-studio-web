import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/seo';

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    {
      url: SITE_URL,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 1,
      alternates: {
        languages: {
          en: SITE_URL,
          es: `${SITE_URL}/es`,
        },
      },
    },
    {
      url: `${SITE_URL}/es`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 1,
      alternates: {
        languages: {
          en: SITE_URL,
          es: `${SITE_URL}/es`,
        },
      },
    },
    {
      url: `${SITE_URL}/terms`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.5,
      alternates: {
        languages: {
          en: `${SITE_URL}/terms`,
          es: `${SITE_URL}/es/terms`,
        },
      },
    },
    {
      url: `${SITE_URL}/es/terms`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.5,
      alternates: {
        languages: {
          en: `${SITE_URL}/terms`,
          es: `${SITE_URL}/es/terms`,
        },
      },
    },
    {
      url: `${SITE_URL}/privacy`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.5,
      alternates: {
        languages: {
          en: `${SITE_URL}/privacy`,
          es: `${SITE_URL}/es/privacy`,
        },
      },
    },
    {
      url: `${SITE_URL}/es/privacy`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.5,
      alternates: {
        languages: {
          en: `${SITE_URL}/privacy`,
          es: `${SITE_URL}/es/privacy`,
        },
      },
    },
  ];
}
