import type { Metadata } from 'next';
import { setRequestLocale } from 'next-intl/server';
import type { Locale } from '@/i18n/routing';
import { getDictionary } from '@/lib/dictionary';
import { pageMetadata, urlFor } from '@/lib/seo';
import { breadcrumbLd, webPageLd } from '@/lib/jsonld';
import { allCards } from '@/lib/articles';
import { ArticleCard } from '@/components/blog/ArticleCard';
import { BlogGrid } from '@/components/blog/BlogGrid';
import { JsonLd } from '@/components/ui/JsonLd';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { CtaBand } from '@/components/ui/CtaBand';

export async function generateMetadata({ params }: PageProps<'/[locale]/blog'>): Promise<Metadata> {
  const locale = (await params).locale as Locale;
  const t = await getDictionary(locale);
  return pageMetadata({ locale, hrefFor: () => '/blog', title: t.meta.blog.title, description: t.meta.blog.description, image: 'brand-packaging-concept' });
}

export default async function BlogPage({ params }: PageProps<'/[locale]/blog'>) {
  const locale = (await params).locale as Locale;
  setRequestLocale(locale);
  const t = await getDictionary(locale);
  const cards = await allCards(locale, t);
  const featured = cards.find((c) => c.meta.featured) ?? cards[0];
  const rest = cards.filter((c) => c !== featured);
  const usedCats = [...new Set(rest.map((c) => c.meta.category))];
  const url = urlFor(locale, '/blog');

  return (
    <>
      <JsonLd data={[
        { ...webPageLd({ url, name: t.meta.blog.title, description: t.meta.blog.description, locale, type: 'CollectionPage' }) },
        breadcrumbLd([{ name: t.common.nav.home, url: urlFor(locale, '/') }, { name: t.common.nav.blog, url }]),
      ]} />
      <section className="container-x pt-36 sm:pt-44">
        <Breadcrumbs label={t.common.breadcrumb} items={[{ label: t.common.nav.home, href: '/' }, { label: t.common.nav.blog }]} />
        <div className="mt-8 max-w-3xl">
          <p className="eyebrow mb-5">{t.blog.hero.eyebrow}</p>
          <h1 className="display !text-[clamp(2.25rem,4.6vw,4rem)] text-balance font-light">{t.blog.hero.h1}</h1>
          <p className="lead mt-6">{t.blog.hero.description}</p>
        </div>
      </section>

      <section className="container-x mt-14" aria-label={t.blog.featured}>
        <div className="border-t border-line pt-10">
          <p className="eyebrow mb-6">{t.blog.featured}</p>
          <div className="lg:w-[66%]"><ArticleCard a={featured.card} headingLevel="h2" large /></div>
        </div>
      </section>

      <section className="container-x section" aria-label={t.blog.all}>
        <div className="border-t border-line pt-10">
          <BlogGrid
            allLabel={t.blog.all}
            filterLabel={t.blog.filterLabel}
            categories={usedCats.map((k) => ({ key: k, label: t.blog.categories[k] }))}
            items={rest.map((c) => ({ category: c.meta.category, node: <ArticleCard a={c.card} headingLevel="h2" /> }))}
          />
        </div>
      </section>

      <CtaBand title={t.blog.ctaBox.title} text={t.blog.ctaBox.text} primary={t.common.cta.startProject} whatsapp={t.common.cta.whatsapp} />
    </>
  );
}
