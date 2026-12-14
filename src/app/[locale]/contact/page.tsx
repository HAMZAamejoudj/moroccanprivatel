import type { Metadata } from 'next';
import { setRequestLocale } from 'next-intl/server';
import { ArrowUpRight, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import type { Locale } from '@/i18n/routing';
import { getDictionary } from '@/lib/dictionary';
import { pageMetadata, urlFor } from '@/lib/seo';
import { breadcrumbLd, webPageLd } from '@/lib/jsonld';
import { getProduct } from '@/content/products';
import { business } from '@/content/business-facts';
import { Photo } from '@/components/ui/Photo';
import { JsonLd } from '@/components/ui/JsonLd';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { InquiryBlock } from '@/components/forms/InquiryBlock';

export async function generateMetadata({ params }: PageProps<'/[locale]/contact'>): Promise<Metadata> {
  const locale = (await params).locale as Locale;
  const t = await getDictionary(locale);
  return pageMetadata({ locale, hrefFor: () => '/contact', title: t.meta.contact.title, description: t.meta.contact.description, image: 'hero-products' });
}

export default async function ContactPage({ params, searchParams }: PageProps<'/[locale]/contact'>) {
  const locale = (await params).locale as Locale;
  setRequestLocale(locale);
  const t = await getDictionary(locale);
  const c = t.contact;
  const query = await searchParams;
  const product = typeof query.product === 'string' ? getProduct(query.product) : undefined;
  const briefLabel = { en: 'Product reference', fr: 'Produit souhaité', ar: 'المنتج المطلوب', es: 'Producto solicitado' }[locale];
  const url = urlFor(locale, '/contact');
  const a = business.address;
  const rows = [
    { icon: Mail, label: c.details.email, value: business.email, href: `mailto:${business.email}` },
    { icon: Phone, label: c.details.phone, value: business.phoneDisplay, href: `tel:${business.phoneE164}`, ltr: true },
    { icon: MessageCircle, label: c.details.whatsapp, value: business.phoneDisplay, href: business.whatsappUrl, external: true, ltr: true },
  ];

  return (
    <>
      <JsonLd data={[
        webPageLd({ url, name: t.meta.contact.title, description: t.meta.contact.description, locale, type: 'ContactPage' }),
        breadcrumbLd([{ name: t.common.nav.home, url: urlFor(locale, '/') }, { name: t.common.nav.contact, url }]),
      ]} />
      <section className="container-x pt-36 sm:pt-44">
        <Breadcrumbs label={t.common.breadcrumb} items={[{ label: t.common.nav.home, href: '/' }, { label: t.common.nav.contact }]} />
        <div className="mt-8 max-w-4xl">
          <p className="eyebrow mb-5">{c.hero.eyebrow}</p>
          <h1 className="display !text-[clamp(2.25rem,4.8vw,4.25rem)] text-balance font-light">{c.hero.h1}</h1>
          <p className="lead mt-6 max-w-2xl">{c.hero.description}</p>
        </div>
      </section>

      <section className="container-x section !pt-14">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="order-2 min-w-0 lg:order-1 lg:col-span-4">
            <h2 className="text-xl font-semibold">{c.details.title}</h2>
            <ul className="mt-6 divide-y divide-line border-y border-line">
              {rows.map((r) => (
                <li key={r.label}>
                  <a href={r.href} {...(r.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})} className="group flex items-center gap-4 py-5">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-line text-brand transition-colors group-hover:border-brand"><r.icon className="h-[18px] w-[18px]" strokeWidth={1.6} aria-hidden /></span>
                    <span className="min-w-0">
                      <span className="block text-xs font-semibold uppercase tracking-[0.12em] text-muted rtl:tracking-normal">{r.label}</span>
                      <span className="block truncate font-medium group-hover:text-brand" dir={r.ltr ? 'ltr' : undefined}>{r.value}</span>
                    </span>
                  </a>
                </li>
              ))}
              <li className="flex gap-4 py-5">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-line text-brand"><MapPin className="h-[18px] w-[18px]" strokeWidth={1.6} aria-hidden /></span>
                <div>
                  <span className="block text-xs font-semibold uppercase tracking-[0.12em] text-muted rtl:tracking-normal">{c.details.address}</span>
                  <address className="not-italic font-medium" dir="ltr">{a.street}<br />{a.postalCode} {a.city}, {a.country}<br /><span className="text-sm font-normal text-muted">{a.plusCode}</span></address>
                  <a href={business.mapsUrl} target="_blank" rel="noopener noreferrer" className="btn-link mt-2 text-sm">{c.details.directions}<ArrowUpRight className="h-3.5 w-3.5 rtl:-scale-x-100" aria-hidden /></a>
                </div>
              </li>
            </ul>
            <div className="mt-10">
              <h2 className="text-xl font-semibold">{c.next.title}</h2>
              <ol className="mt-5 space-y-4">
                {c.next.steps.map((s, i) => (
                  <li key={s} className="grid grid-cols-[2rem_1fr] text-[0.9375rem]"><span className="font-medium tabular-nums text-brand">{String(i + 1).padStart(2, '0')}</span><span className="text-ink/85">{s}</span></li>
                ))}
              </ol>
            </div>
            <div className="img-frame mt-10 aspect-[4/3]">
              <Photo k="hero-products" alt={t.home.hero.slides[0].alt} sizes="(min-width:1024px) 30vw, 100vw" position="55% 70%" />
            </div>
          </div>
          <div className="order-1 min-w-0 lg:order-2 lg:col-span-8">
            <div className="rounded-[var(--radius-xl)] border border-line bg-surface p-6 sm:p-10">
              <h2 className="mb-8 text-2xl font-semibold tracking-[-0.02em] rtl:tracking-normal">{c.formTitle}</h2>
              <InquiryBlock t={t} locale={locale} defaultCollection={product?.collection} defaultMessage={product ? `${briefLabel}: ${product.name[locale]}\n\n` : undefined} />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
