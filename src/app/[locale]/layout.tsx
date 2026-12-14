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
import { business } from '@/content/business-facts';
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
          <a
            href={business.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="WhatsApp"
            className="fixed bottom-5 end-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition-transform hover:scale-105"
          >
            <svg viewBox="0 0 24 24" fill="currentColor" className="h-7 w-7" aria-hidden>
              <path d="M12.03 2a9.97 9.97 0 0 0-8.44 15.27L2.5 22l4.86-1.27A9.97 9.97 0 1 0 12.03 2Zm5.82 14.12c-.25.7-1.45 1.34-2.01 1.42-.52.08-1.18.11-1.91-.12-.44-.14-1-.33-1.72-.64-3.03-1.31-5-4.36-5.15-4.56-.15-.2-1.23-1.64-1.23-3.12 0-1.49.78-2.22 1.05-2.52.28-.3.6-.38.8-.38h.58c.18 0 .43-.07.67.51.25.6.85 2.07.92 2.22.08.15.13.33.03.53-.1.2-.15.33-.3.5-.15.18-.31.4-.45.54-.15.15-.3.31-.13.61.18.3.78 1.29 1.67 2.09 1.15 1.02 2.12 1.34 2.42 1.49.3.15.48.13.66-.08.18-.2.75-.87.95-1.17.2-.3.4-.25.67-.15.28.1 1.75.83 2.05.98.3.15.5.23.58.35.07.13.07.73-.18 1.43Z" />
            </svg>
          </a>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
