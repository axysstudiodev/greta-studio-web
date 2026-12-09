import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { I18nProvider } from '@/i18n/I18nProvider';
import { UmamiAnalytics } from '@/components/UmamiAnalytics';
import { SITE_URL } from '@/lib/seo';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: 'Greta Studio — Fast Batch Watermarking & Branding for Photographers',
  description:
    'Protect, sign, and brand thousands of photos in seconds. 100% offline desktop batch watermarking app for Windows and macOS photographers.',
  applicationName: 'Greta Studio',
  authors: [{ name: 'Covado Labs', url: SITE_URL }],
  creator: 'Covado Labs',
  publisher: 'Covado Labs',
  icons: {
    icon: '/images/gretastudio_app_icon.png',
    apple: '/images/gretastudio_app_icon.png',
  },
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || undefined,
  },
  openGraph: {
    siteName: 'Greta Studio',
    title: 'Greta Studio — Batch Watermarking & Branding for Photographers',
    description:
      'Protect, sign, and brand thousands of photos in seconds. 100% offline desktop app for Windows and macOS.',
    type: 'website',
    url: SITE_URL,
    locale: 'en_US',
    alternateLocale: ['es_LA', 'es_ES'],
    images: [
      {
        url: '/images/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Greta Studio — Fast Batch Watermarking & Branding for Photographers',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Greta Studio — Batch Watermarking & Branding for Photographers',
    description:
      'Protect, sign, and brand thousands of photos in seconds. Built for Windows and macOS photographers.',
    images: ['/images/og-image.jpg'],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="min-h-screen bg-[#0D0E11] text-[#F3F4F6] selection:bg-orange-500/30 selection:text-orange-100">
        <I18nProvider initialLocale="en">{children}</I18nProvider>
        <UmamiAnalytics />
      </body>
    </html>
  );
}
