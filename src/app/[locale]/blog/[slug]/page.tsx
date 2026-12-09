import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { setRequestLocale } from 'next-intl/server';
import { ArrowLeft, ArrowRight, MessageCircle } from 'lucide-react';
import { Link } from '@/i18n/navigation';
import { routing, type Locale } from '@/i18n/routing';
import { getDictionary, fill } from '@/lib/dictionary';
import { pageMetadata, urlFor } from '@/lib/seo';
import { blogPostingLd, breadcrumbLd } from '@/lib/jsonld';
import { articles, articleBySlug, articleByKey, getArticleBody, readingTime } from '@/content/articles';
import { absoluteImage } from '@/content/assets';
import { business } from '@/content/business-facts';
import { cardFor, formatDate } from '@/lib/articles';
import { renderArticle } from '@/lib/markdown';
import { SITE_URL } from '@/lib/site';
import { Photo } from '@/components/ui/Photo';
import { JsonLd } from '@/components/ui/JsonLd';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { ArticleCard } from '@/components/blog/ArticleCard';

type Props = PageProps<'/[locale]/blog/[slug]'>;

export const dynamicParams = false;

export function generateStaticParams() {
  return routing.locales.flatMap((locale) => articles.map((a) => ({ locale, slug: a.slugs[locale] })));
}

async function load(params: Props['params']) {
  const { locale: l, slug } = await params;
  const locale = l as Locale;
  const meta = articleBySlug(locale, decodeURIComponent(slug));
  if (!meta) notFound();
  return { locale, meta, body: await getArticleBody(locale, meta.key) };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, meta, body } = await load(params);
  return pageMetadata({
    locale,
    hrefFor: (l) => ({ pathname: '/blog/[slug]', params: { slug: meta.slugs[l] } }),
    title: body.seoTitle,
    description: body.description,
    image: meta.image,
    type: 'article',
    publishedTime: meta.published,
    modifiedTime: meta.updated,
  });
}

export default async function ArticlePage({ params }: Props) {
  const { locale, meta, body } = await load(params);
  setRequestLocale(locale);
  const t = await getDictionary(locale);
  const { html, toc } = renderArticle(body.body, locale);
  const minutes = fill(t.common.minRead, { n: readingTime(body.body, locale) });
  const related = await Promise.all(meta.related.map((k) => articleByKey(k)!).map((m) => cardFor(m, locale, t)));
  const url = urlFor(locale, { pathname: '/blog/[slug]', params: { slug: meta.slugs[locale] } });

  return (
    <>
      <JsonLd data={[
        blogPostingLd({ url, title: body.title, description: body.description, image: absoluteImage(meta.image, SITE_URL), published: meta.published, modified: meta.updated, locale }),
        breadcrumbLd([{ name: t.common.nav.home, url: urlFor(locale, '/') }, { name: t.common.nav.blog, url: urlFor(locale, '/blog') }, { name: body.title, url }]),
      ]} />

      <article>
        <header className="container-x pt-36 sm:pt-44">
          <Breadcrumbs label={t.common.breadcrumb} items={[{ label: t.common.nav.home, href: '/' }, { label: t.common.nav.blog, href: '/blog' }, { label: body.title }]} />
          <div className="mx-auto mt-10 max-w-4xl text-center">
            <p className="eyebrow">{t.blog.categories[meta.category]}</p>
            <h1 className="mt-5 text-balance text-[clamp(2rem,4.2vw,3.5rem)] font-light leading-[1.08] tracking-[-0.03em] rtl:leading-[1.3] rtl:tracking-normal">{body.title}</h1>
            <p className="lead mx-auto mt-6 max-w-2xl">{body.excerpt}</p>
            <p className="mt-6 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-sm text-muted">
              <span>{t.blog.author}</span>
              <span aria-hidden className="h-3 w-px bg-line" />
              <span>{t.blog.published} <time dateTime={meta.published}>{formatDate(meta.published, locale)}</time></span>
              <span aria-hidden className="h-3 w-px bg-line" />
              <span>{minutes}</span>
            </p>
          </div>
          <div className="img-frame mx-auto mt-12 aspect-video max-w-6xl">
            <Photo k={meta.image} alt={body.imageAlt} sizes="(min-width:1280px) 72rem, 100vw" priority />
          </div>
        </header>

        <div className="container-x section !pt-16">
          <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[15rem_1fr] lg:gap-16">
            <aside className="lg:order-none">
              <nav aria-label={t.blog.toc} className="lg:sticky lg:top-28">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted rtl:tracking-normal">{t.blog.toc}</p>
                <ol className="mt-4 space-y-2.5 border-s border-line text-sm">
                  {toc.map((x) => (
                    <li key={x.id}><a href={`#${x.id}`} className="-ms-px block border-s border-transparent ps-4 text-ink/75 transition-colors hover:border-brand hover:text-brand">{x.text}</a></li>
                  ))}
                </ol>
              </nav>
            </aside>
            <div className="min-w-0 max-w-[44rem]">
              <div className="prose-article" dangerouslySetInnerHTML={{ __html: html }} />
              <p className="mt-12 border-t border-line pt-6 text-sm text-muted">{t.blog.disclaimer}</p>

              <aside className="mt-10 rounded-[var(--radius-xl)] bg-brand-deep p-8 text-white sm:p-10">
                <p className="text-2xl font-light tracking-[-0.02em] rtl:tracking-normal">{t.blog.ctaBox.title}</p>
                <p className="mt-3 text-white/80">{t.blog.ctaBox.text}</p>
                <div className="mt-7 flex flex-wrap gap-3">
                  <Link href="/contact" className="btn bg-white text-brand-deep hover:bg-canvas">{t.common.cta.startProject}<ArrowRight className="h-4 w-4 rtl:-scale-x-100" aria-hidden /></Link>
                  <a href={business.whatsappUrl} target="_blank" rel="noopener noreferrer" className="btn glass-dark"><MessageCircle className="h-4 w-4" aria-hidden />{t.common.cta.whatsapp}</a>
                </div>
              </aside>
              <Link href="/blog" className="btn-link mt-10"><ArrowLeft className="h-4 w-4 rtl:-scale-x-100" aria-hidden />{t.blog.backToBlog}</Link>
            </div>
          </div>
        </div>
      </article>

      <section className="rule" aria-labelledby="related-title">
        <div className="container-x section">
          <h2 id="related-title" className="h2">{t.blog.related}</h2>
          <div className="mt-12 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((a) => <ArticleCard key={a.slug} a={a} />)}
          </div>
        </div>
      </section>
    </>
  );
}
