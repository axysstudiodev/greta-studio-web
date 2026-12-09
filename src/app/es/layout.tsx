import { I18nProvider } from '@/i18n/I18nProvider';

export default function SpanishLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <I18nProvider initialLocale="es">{children}</I18nProvider>;
}
