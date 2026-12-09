import type { Metadata, Viewport } from 'next';
import { preload } from 'react-dom';
import { notFound } from 'next/navigation';
import { hasLocale, NextIntlClientProvider } from 'next-intl';
import { setRequestLocale } from 'next-intl/server';
import { routing, isRtl, type Locale } from '@/i18n/routing';
import { manrope, arabicPreloads } from '@/lib/fonts';
import { getDictionary } from '@/lib/dictionary';
import { SITE_URL } from '@/lib/site';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { JsonLd } from '@/components/ui/JsonLd';
import { organizationLd, websiteLd } from '@/lib/jsonld';
import '../globals.css';

export const viewport: Viewport = { themeColor: '#f8f7f4', width: 'device-width', initialScale: 1 };

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  applicationName: 'Moroccan Private Label',
  formatDetection: { telephone: false },
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({ children, params }: LayoutProps<'/[locale]'>) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  const t = await getDictionary(locale as Locale);
  const rtl = isRtl(locale);
  if (rtl) for (const href of arabicPreloads) preload(href, { as: 'font', type: 'font/woff2', crossOrigin: 'anonymous' });
  return (
    <html lang={locale} dir={rtl ? 'rtl' : 'ltr'} className={manrope.variable}>

      <body className="flex min-h-dvh flex-col">
        <JsonLd data={[organizationLd(), websiteLd(locale as Locale)]} />
        <NextIntlClientProvider locale={locale} messages={{}}>
          <Header locale={locale as Locale} t={t} />
          <main id="main" className="flex-1">{children}</main>
          <Footer t={t} />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
