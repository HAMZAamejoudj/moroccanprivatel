import type { Metadata } from 'next';
import { setRequestLocale } from 'next-intl/server';
import type { Locale } from '@/i18n/routing';
import { getDictionary } from '@/lib/dictionary';
import { pageMetadata } from '@/lib/seo';
import { LegalPage } from '@/components/layout/LegalPage';

export async function generateMetadata({ params }: PageProps<'/[locale]/legal-notice'>): Promise<Metadata> {
  const locale = (await params).locale as Locale;
  const t = await getDictionary(locale);
  return pageMetadata({ locale, hrefFor: () => '/legal-notice', title: t.meta.legal.title, description: t.meta.legal.description });
}

export default async function Page({ params }: PageProps<'/[locale]/legal-notice'>) {
  const locale = (await params).locale as Locale;
  setRequestLocale(locale);
  const t = await getDictionary(locale);
  return <LegalPage t={t} locale={locale} doc={t.legal.notice} />;
}
