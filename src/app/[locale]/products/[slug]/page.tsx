import { notFound } from 'next/navigation';
import { setRequestLocale } from 'next-intl/server';
import { ArrowUpRight, CheckCircle2, Package } from 'lucide-react';
import { Link } from '@/i18n/navigation';
import { locales, type Locale } from '@/i18n/routing';
import { getDictionary } from '@/lib/dictionary';
import { PRODUCTS, getProduct } from '@/content/products';
import { pageMetadata } from '@/lib/seo';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { Photo } from '@/components/ui/Photo';
import { CtaBand } from '@/components/ui/CtaBand';
import { BlueNilaSelector } from '@/components/products/BlueNilaSelector';

const DETAIL_COPY: Record<Locale, { packagingLabel: string; benefitsTitle: string; specsTitle: string; requestQuote: string; otherProducts: string }> = {
  en: {
    packagingLabel: 'Packaging options',
    benefitsTitle: 'Your private-label brief',
    specsTitle: 'Technical Specifications',
    requestQuote: 'Request Private Label Quote',
    otherProducts: 'More Private Label Products',
  },
  fr: {
    packagingLabel: 'Options d’emballage',
    benefitsTitle: 'Votre cahier des charges',
    specsTitle: 'Spécifications Techniques',
    requestQuote: 'Demander un devis Marque Privée',
    otherProducts: 'Autres Produits en Marque Privée',
  },
  ar: {
    packagingLabel: 'خيارات التغليف',
    benefitsTitle: 'متطلبات مشروع علامتك',
    specsTitle: 'المواصفات التقنية',
    requestQuote: 'اطلب عرض سعر لعلامتك الخاصة',
    otherProducts: 'منتجات أخرى للعلامة الخاصة',
  },
  es: {
    packagingLabel: 'Opciones de envase',
    benefitsTitle: 'Tu proyecto de marca propia',
    specsTitle: 'Especificaciones Técnicas',
    requestQuote: 'Solicitar Presupuesto',
    otherProducts: 'Más Productos de Marca Propia',
  },
};

export function generateStaticParams() {
  return locales.flatMap((locale) => PRODUCTS.map((p) => ({ locale, slug: p.slug })));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: Locale; slug: string }> }) {
  const { locale, slug } = await params;
  const product = getProduct(slug);
  if (!product) return {};
  const brandSuffix: Record<Locale, string> = {
    en: 'Moroccan Private Label',
    fr: 'Marque Privée Marocaine',
    ar: 'العلامة الخاصة المغربية',
    es: 'Marca Propia Marroquí',
  };
  return pageMetadata({
    locale,
    hrefFor: () => ({ pathname: '/products/[slug]', params: { slug } }),
    title: `${product.name[locale]} | ${brandSuffix[locale]}`,
    image: product.image,
    description: product.shortDesc[locale],
  });
}

export default async function ProductDetailPage({ params }: { params: Promise<{ locale: Locale; slug: string }> }) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const product = getProduct(slug);
  if (!product) notFound();

  const t = await getDictionary(locale);
  const c = DETAIL_COPY[locale];
  const related = PRODUCTS.filter((p) => p.slug !== slug).sort((a, b) => Number(b.collection === product.collection) - Number(a.collection === product.collection)).slice(0, 3);

  return (
    <>
      <section className="pt-36 pb-12 sm:pt-44 sm:pb-16">
        <div className="container-x">
          <Breadcrumbs
            label={t.common.breadcrumb}
            items={[
              { label: t.common.nav.home, href: '/' },
              { label: t.common.nav.products, href: '/products' },
              { label: product.name[locale] },
            ]}
          />

          <div className="mt-8 grid items-start gap-10 lg:grid-cols-2 lg:gap-14">
            <div className="img-frame relative aspect-[4/3] w-full overflow-hidden rounded-3xl">
              <Photo
                k={product.image}
                alt={product.name[locale]}
                sizes="(min-width: 1024px) 50vw, 100vw"
                priority
              />
            </div>

            <div>
              <div className="flex flex-wrap items-center gap-3">
                <span className="eyebrow">{product.category[locale]}</span>
                <span className="rounded-full border border-line bg-surface px-3 py-1 text-xs font-medium text-ink">
                  {product.moq[locale]}
                </span>
              </div>

              <h1 className="h1 mt-4">{product.name[locale]}</h1>
              <p className="lead mt-4">{product.description[locale]}</p>

              <div className="mt-6 flex items-start gap-3 rounded-2xl border border-line bg-surface p-4">
                <Package className="mt-0.5 h-5 w-5 shrink-0 text-brand" aria-hidden />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-muted">{c.packagingLabel}</p>
                  <p className="mt-1 text-sm font-medium text-ink">{product.packaging[locale]}</p>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <Link href={{ pathname: '/contact', query: { product: product.slug } }} className="btn btn-primary">
                  {c.requestQuote}
                  <ArrowUpRight className="h-4 w-4 rtl:-scale-x-100" aria-hidden />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-pad border-t border-line/70 bg-surface/50">
        <div className="container-x">
          {product.slug === 'blue-nila' && <BlueNilaSelector locale={locale} />}
          <div className="grid gap-10 lg:grid-cols-2 lg:gap-14">
            <div className="card p-6 sm:p-8">
              <h2 className="h3">{c.benefitsTitle}</h2>
              <ul className="mt-5 space-y-3.5">
                {product.benefits[locale].map((b) => (
                  <li key={b} className="flex items-start gap-3 text-sm leading-relaxed text-ink/85 sm:text-base">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-brand" aria-hidden />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="card p-6 sm:p-8">
              <h2 className="h3">{c.specsTitle}</h2>
              <dl className="mt-5 divide-y divide-line/70">
                {product.specs[locale].map((spec) => (
                  <div key={spec.label} className="flex items-center justify-between gap-4 py-3.5 text-sm sm:text-base">
                    <dt className="font-medium text-muted">{spec.label}</dt>
                    <dd className="text-end font-semibold text-ink">{spec.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </section>

      <section className="section-pad">
        <div className="container-x">
          <h2 className="h2">{c.otherProducts}</h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((item) => (
              <Link
                key={item.slug}
                href={{ pathname: '/products/[slug]', params: { slug: item.slug } }}
                className="card card-hover group flex flex-col overflow-hidden"
              >
                <div className="img-frame relative aspect-[4/3] w-full overflow-hidden">
                  <Photo
                    k={item.image}
                    alt={item.name[locale]}
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    className="transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-5">
                  <p className="text-xs font-medium uppercase tracking-wider text-brand">{item.category[locale]}</p>
                  <h3 className="mt-1.5 text-lg font-semibold text-ink group-hover:text-brand">{item.name[locale]}</h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CtaBand title={t.home.finalCta.title} text={t.home.finalCta.text} primary={t.common.cta.startBrand} whatsapp={t.common.cta.whatsapp} />
    </>
  );
}
