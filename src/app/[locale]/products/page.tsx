import { setRequestLocale } from 'next-intl/server';
import { ArrowUpRight } from 'lucide-react';
import { Link } from '@/i18n/navigation';
import type { Locale } from '@/i18n/routing';
import { getDictionary } from '@/lib/dictionary';
import { PRODUCTS } from '@/content/products';
import { pageMetadata } from '@/lib/seo';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { Photo } from '@/components/ui/Photo';
import { CtaBand } from '@/components/ui/CtaBand';

const COPY: Record<Locale, { eyebrow: string; title: string; subtitle: string; viewDetails: string; metaTitle: string; metaDesc: string }> = {
  en: {
    eyebrow: 'Private Label Catalog',
    title: 'Moroccan Skincare & Haircare Products',
    subtitle: 'Ready-to-brand formulations sourced from Moroccan cooperatives, supplied with custom packaging, COA, and SDS.',
    viewDetails: 'View details',
    metaTitle: 'Private Label Products | Moroccan Private Label',
    metaDesc: 'Explore our private label Moroccan skincare, argan oil, prickly pear seed oil, black soap, ghassoul clay, and rose water.',
  },
  fr: {
    eyebrow: 'Catalogue Marque Privée',
    title: 'Soins Marocains Visage, Corps & Cheveux',
    subtitle: 'Formulations prêtes pour votre marque, sourcées au Maroc avec emballage personnalisé, COA et FDS.',
    viewDetails: 'Voir les détails',
    metaTitle: 'Produits Marque Privée | Moroccan Private Label',
    metaDesc: 'Découvrez notre catalogue en marque privée : huile d’argan, figue de Barbarie, savon noir, ghassoul et eau de rose.',
  },
  ar: {
    eyebrow: 'كتالوج العلامة الخاصة',
    title: 'منتجات العناية بالبشرة والشعر المغربية',
    subtitle: 'تركيبات جاهزة لعلامتك التجارية من مصادر مغربية موثوقة، مع تغليف مخصص وشهادات التحليل والسلامة.',
    viewDetails: 'عرض التفاصيل',
    metaTitle: 'المنتجات | Moroccan Private Label',
    metaDesc: 'اكتشف منتجات العلامة الخاصة المغربية: زيت الأركان، زيت التين الشوكي، الصابون البلدي، الغاسول، وماء الورد.',
  },
  es: {
    eyebrow: 'Catálogo Marca Propia',
    title: 'Productos Marroquíes de Cuidado Facial y Capilar',
    subtitle: 'Fórmulas listas para tu marca, con envases personalizados, COA y FDS incluidos.',
    viewDetails: 'Ver detalles',
    metaTitle: 'Productos | Moroccan Private Label',
    metaDesc: 'Explora nuestro catálogo de marca propia: aceite de argán, higo chumbo, jabón negro, ghassoul y agua de rosas.',
  },
};

export async function generateMetadata({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  const c = COPY[locale];
  return pageMetadata({ locale, hrefFor: () => '/products', title: c.metaTitle, description: c.metaDesc });
}

export default async function ProductsPage({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getDictionary(locale);
  const c = COPY[locale];

  return (
    <>
      <section className="pt-36 pb-10 sm:pt-44 sm:pb-14">
        <div className="container-x">
          <Breadcrumbs label={t.common.breadcrumb} items={[{ label: t.common.nav.home, href: '/' }, { label: t.common.nav.products }]} />
          <div className="mt-6 max-w-2xl">
            <p className="eyebrow">{c.eyebrow}</p>
            <h1 className="h1 mt-3">{c.title}</h1>
            <p className="lead mt-4">{c.subtitle}</p>
          </div>
        </div>
      </section>

      <section className="section-pad pt-4">
        <div className="container-x">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {PRODUCTS.map((product) => (
              <Link
                key={product.slug}
                href={{ pathname: '/products/[slug]', params: { slug: product.slug } }}
                className="card card-hover group flex flex-col overflow-hidden"
              >
                <div className="img-frame relative aspect-[4/3] w-full overflow-hidden">
                  <Photo
                    k={product.image}
                    alt={product.name[locale]}
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    className="transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-center justify-between gap-2 text-xs font-medium uppercase tracking-wider text-brand">
                    <span>{product.category[locale]}</span>
                    <span className="text-muted">{product.moq[locale]}</span>
                  </div>
                  <h2 className="mt-2.5 text-xl font-semibold leading-snug text-ink group-hover:text-brand">
                    {product.name[locale]}
                  </h2>
                  <p className="mt-2.5 flex-1 text-sm leading-relaxed text-muted">
                    {product.shortDesc[locale]}
                  </p>
                  <div className="mt-5 flex items-center gap-1.5 text-sm font-medium text-brand">
                    <span>{c.viewDetails}</span>
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 rtl:-scale-x-100" aria-hidden />
                  </div>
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
