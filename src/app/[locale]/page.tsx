import type { Metadata } from 'next';
import { setRequestLocale } from 'next-intl/server';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { Link } from '@/i18n/navigation';
import type { Locale } from '@/i18n/routing';
import { getDictionary, fill } from '@/lib/dictionary';
import { pageMetadata, urlFor } from '@/lib/seo';
import { img, type AssetKey } from '@/content/assets';
import { articles } from '@/content/articles';
import { cardFor } from '@/lib/articles';
import { faqLd, webPageLd } from '@/lib/jsonld';
import { HeroSlider } from '@/components/sections/HeroSlider';
import { Photo } from '@/components/ui/Photo';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Faq } from '@/components/ui/Faq';
import { CtaBand } from '@/components/ui/CtaBand';
import { JsonLd } from '@/components/ui/JsonLd';
import { ArticleCard } from '@/components/blog/ArticleCard';

export async function generateMetadata({ params }: PageProps<'/[locale]'>): Promise<Metadata> {
  const locale = (await params).locale as Locale;
  const t = await getDictionary(locale);
  return pageMetadata({ locale, hrefFor: () => '/', title: t.meta.home.title, description: fill(t.meta.home.description), image: 'hero-products' });
}

const collectionImages: Record<string, { k: AssetKey; pos?: string }> = {
  face: { k: 'hero-products', pos: '60% 60%' },
  body: { k: 'black-soap' },
  hair: { k: 'ghassoul-powder', pos: '50% 60%' },
  oils: { k: 'argan-nuts' },
  hammam: { k: 'ghassoul' },
  powders: { k: 'herbal-powders', pos: '50% 85%' },
};

export default async function HomePage({ params }: PageProps<'/[locale]'>) {
  const locale = (await params).locale as Locale;
  setRequestLocale(locale);
  const t = await getDictionary(locale);
  const h = t.home;
  const slideKeys: { k: AssetKey; pos?: string }[] = [{ k: 'hero-products', pos: '55% 70%' }, { k: 'argan-nuts' }, { k: 'packaging-argan', pos: '50% 40%' }];
  const slides = h.hero.slides.map((s, i) => ({ ...s, src: img(slideKeys[i].k).src, illustrative: img(slideKeys[i].k).illustrative, position: slideKeys[i].pos }));
  const latest = await Promise.all(articles.slice(0, 3).map((a) => cardFor(a, locale, t)));
  const faqItems = h.faq.items.map((i) => ({ q: i.q, a: fill(i.a) }));
  const url = urlFor(locale, '/');

  return (
    <>
      <JsonLd data={[webPageLd({ url, name: t.meta.home.title, description: fill(t.meta.home.description), locale }), faqLd(faqItems)]} />

      {/* Hero */}
      <section className="container-x pt-36 sm:pt-40">
        <div className="grid gap-10 lg:min-h-[min(86vh,52rem)] lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col justify-center py-6 lg:col-span-5 lg:py-16">
            <p className="eyebrow mb-6">Moroccan Private Label</p>
            <h1 className="display text-balance">
              <span className="block">{h.hero.h1Light}</span>
              <strong className="block text-brand">{h.hero.h1Bold}</strong>
            </h1>
            <p className="mt-7 max-w-md text-lg font-medium leading-snug text-ink">{h.hero.kicker}</p>
            <p className="lead mt-4 max-w-md">{h.hero.description}</p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link href="/contact" className="btn btn-primary">{t.common.cta.startPrivateLabel}<ArrowRight className="h-4 w-4 rtl:-scale-x-100" aria-hidden /></Link>
              <Link href="/private-label" className="btn btn-ghost">{t.common.cta.explore}</Link>
            </div>
          </div>
          <div className="lg:col-span-7 lg:py-4">
            <HeroSlider slides={slides} labels={t.common.slider} />
          </div>
        </div>
      </section>

      {/* Trust strip */}
      <section aria-label={t.common.footer.tagline} className="container-x mt-14 sm:mt-20">
        <ul className="grid grid-cols-2 gap-y-6 border-y border-line py-7 sm:grid-cols-3 lg:grid-cols-5 lg:divide-x lg:divide-line rtl:lg:divide-x-reverse">
          {h.trust.map((item) => (
            <li key={item.title} className="px-1 lg:px-6 lg:first:ps-0">
              <p className="text-[0.9375rem] font-semibold">{fill(item.title)}</p>
              <p className="mt-0.5 text-sm text-muted">{item.text}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* Intro */}
      <section className="container-x section" aria-labelledby="intro-title">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-20">
          <div className="img-frame aspect-[4/5] lg:col-span-5">
            <Photo k="brand-packaging-concept" alt={h.intro.imageAlt} sizes="(min-width:1024px) 38vw, 100vw" position="50% 45%" />
          </div>
          <div className="lg:col-span-7">
            <p className="eyebrow mb-4">{h.intro.eyebrow}</p>
            <h2 id="intro-title" className="h2 text-balance">{h.intro.title}</h2>
            <div className="mt-8 space-y-5 text-[1.0625rem] text-ink/85">
              {h.intro.paragraphs.map((p) => <p key={p.slice(0, 24)} className="max-w-2xl">{p}</p>)}
            </div>
            <div className="mt-10 border-t border-line pt-8">
              <p className="text-sm font-semibold uppercase tracking-[0.14em] text-muted rtl:tracking-normal">{h.intro.forTitle}</p>
              <ul className="mt-4 grid gap-x-8 gap-y-3 sm:grid-cols-2">
                {h.intro.forList.map((f) => (
                  <li key={f} className="flex items-center gap-3 text-[1.0625rem]"><span aria-hidden className="h-1.5 w-1.5 rounded-full bg-gold" />{f}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Collections */}
      <section className="rule" aria-labelledby="collections-title">
        <div className="container-x section">
          <SectionHeading id="collections-title" eyebrow={h.collections.eyebrow} title={h.collections.title} description={h.collections.description}
            action={<Link href="/private-label" className="btn-link shrink-0">{t.common.cta.seeHowItWorks}<ArrowRight className="h-4 w-4 rtl:-scale-x-100" aria-hidden /></Link>} />
          <ul className="mt-14 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-12">
            {h.collections.items.map((c, i) => (
              <li key={c.key} className={`group relative ${i < 2 ? 'lg:col-span-6' : 'lg:col-span-3'}`}>
                <div className={`img-frame ${i < 2 ? 'aspect-[16/10]' : 'aspect-[4/3]'}`}>
                  <Photo k={collectionImages[c.key].k} alt="" sizes={i < 2 ? '(min-width:1024px) 45vw, 100vw' : '(min-width:1024px) 22vw, 50vw'} position={collectionImages[c.key].pos}
                    className="transition-transform duration-700 ease-[var(--ease-out-soft)] group-hover:scale-[1.03]" />
                </div>
                <div className="mt-5 flex items-start justify-between gap-4">
                  <div>
                    <h3 className="h3">
                      <Link href={{ pathname: '/private-label', hash: `collection-${c.key}` }} className="after:absolute after:inset-0">{c.title}</Link>
                    </h3>
                    <p className="mt-1.5 max-w-md text-[0.9375rem] text-muted">{c.text}</p>
                  </div>
                  <ArrowUpRight aria-hidden className="mt-1 h-5 w-5 shrink-0 text-muted transition-colors group-hover:text-brand rtl:-scale-x-100" strokeWidth={1.5} />
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Process */}
      <section className="rule" aria-labelledby="process-title">
        <div className="container-x section">
          <SectionHeading id="process-title" eyebrow={h.process.eyebrow} title={h.process.title} />
          <ol className="mt-14 grid gap-px overflow-hidden rounded-[var(--radius-lg)] border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
            {h.process.steps.map((s, i) => (
              <li key={s.title} className="flex flex-col bg-canvas p-7 sm:p-9">
                <span className="text-[2.75rem] font-extralight leading-none tabular-nums text-brand" aria-hidden>{String(i + 1).padStart(2, '0')}</span>
                <h3 className="h3 mt-8">{s.title}</h3>
                <p className="mt-2 text-[0.9375rem] text-muted">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Video Showcase */}
      <section className="rule" aria-labelledby="video-title">
        <div className="container-x section grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-16">
          <div className="lg:col-span-5">
            <div className="img-frame mx-auto aspect-[4/5] max-w-md overflow-hidden rounded-2xl bg-black">
              <video
                src="/videos/moroccan-process.mp4"
                autoPlay
                muted
                loop
                playsInline
                preload="metadata"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
          <div className="flex flex-col justify-center lg:col-span-7">
            <p className="eyebrow mb-4">Moroccan origin</p>
            <h2 id="video-title" className="h2 text-balance">From Moroccan orchards to your private label line</h2>
            <p className="lead mt-5">
              Every batch starts at the harvest. Our prickly pear fruit is sourced directly from Moroccan groves, cold-pressed for purity, and prepared for private label skincare formulations with full batch traceability.
            </p>
            <dl className="mt-8 grid gap-6 border-t border-line pt-6 sm:grid-cols-2">
              <div>
                <dt className="h3">Cold-pressed extraction</dt>
                <dd className="mt-1.5 text-[0.9375rem] text-muted">First cold press preserves vitamin E, essential fatty acids and natural antioxidants.</dd>
              </div>
              <div>
                <dt className="h3">Batch traceability</dt>
                <dd className="mt-1.5 text-[0.9375rem] text-muted">COA and SDS documentation prepared per production batch for export and retail.</dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      {/* Packaging */}
      <section className="rule" aria-labelledby="packaging-title">
        <div className="container-x section grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="img-frame aspect-square lg:col-span-6 lg:aspect-auto lg:min-h-[38rem]">
            <Photo k="packaging-argan" alt={h.packaging.imageAlt} sizes="(min-width:1024px) 48vw, 100vw" />
            <p className="glass absolute top-5 start-5 max-w-[16rem] rounded-2xl px-4 py-3 text-sm font-medium">{h.packaging.note}</p>
          </div>
          <div className="flex flex-col justify-center lg:col-span-6">
            <p className="eyebrow mb-4">{h.packaging.eyebrow}</p>
            <h2 id="packaging-title" className="h2 text-balance">{h.packaging.title}</h2>
            <p className="lead mt-5">{h.packaging.description}</p>
            <dl className="mt-10 grid gap-x-10 gap-y-8 sm:grid-cols-2">
              {h.packaging.points.map((p) => (
                <div key={p.title} className="border-t border-line pt-5">
                  <dt className="h3">{p.title}</dt>
                  <dd className="mt-2 text-[0.9375rem] text-muted">{p.text}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* Ingredients */}
      <section className="rule" aria-labelledby="ingredients-title">
        <div className="container-x section grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <p className="eyebrow mb-4">{h.ingredients.eyebrow}</p>
              <h2 id="ingredients-title" className="h2 text-balance">{h.ingredients.title}</h2>
              <div className="img-frame mt-10 aspect-[4/3]">
                <Photo k="rose-petals" alt={t.benefits.hero.imageAlt} sizes="(min-width:1024px) 38vw, 100vw" />
              </div>
              <Link href="/benefits" className="btn btn-ghost mt-8">{h.ingredients.cta}<ArrowRight className="h-4 w-4 rtl:-scale-x-100" aria-hidden /></Link>
            </div>
          </div>
          <ol className="lg:col-span-7">
            {h.ingredients.items.map((ing, i) => (
              <li key={ing.key} className="grid grid-cols-[3rem_1fr] gap-4 border-b border-line py-8 first:pt-0 sm:grid-cols-[4rem_1fr]">
                <span className="pt-1 text-sm font-medium tabular-nums text-muted" aria-hidden>{String(i + 1).padStart(2, '0')}</span>
                <div>
                  <h3 className="text-[1.5rem] font-light tracking-[-0.02em] rtl:tracking-normal">{ing.name}</h3>
                  <p className="mt-2 max-w-xl text-muted">{ing.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Audiences */}
      <section className="rule" aria-labelledby="audiences-title">
        <div className="container-x section">
          <SectionHeading id="audiences-title" eyebrow={h.audiences.eyebrow} title={h.audiences.title} />
          <ul className="mt-14 grid gap-x-10 sm:grid-cols-2 lg:grid-cols-4">
            {h.audiences.items.map((a) => (
              <li key={a.title} className="border-t border-line py-7">
                <h3 className="h3">{a.title}</h3>
                <p className="mt-2 text-[0.9375rem] text-muted">{a.text}</p>
              </li>
            ))}
            <li className="flex items-center border-t border-line py-7">
              <Link href="/contact" className="btn-link">{t.common.cta.startProject}<ArrowRight className="h-4 w-4 rtl:-scale-x-100" aria-hidden /></Link>
            </li>
          </ul>
        </div>
      </section>

      {/* Quality */}
      <section className="rule" aria-labelledby="quality-title">
        <div className="container-x section">
          <SectionHeading id="quality-title" eyebrow={h.quality.eyebrow} title={h.quality.title} description={h.quality.description} />
          <dl className="mt-10 divide-y divide-line rounded-[var(--radius-lg)] border border-line bg-surface md:hidden">
            {h.quality.rows.map((r) => (
              <div key={r.doc} className="p-5">
                <dt className="font-semibold">{r.doc}</dt>
                <dd className="mt-2 text-[0.9375rem] text-ink/85">{r.what}</dd>
                <dd className="mt-2 text-sm text-muted"><span className="font-semibold">{h.quality.cols.not}: </span>{r.not}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-12 hidden overflow-x-auto rounded-[var(--radius-lg)] border border-line bg-surface md:block">
            <table className="w-full min-w-[44rem] text-start text-[0.9375rem]">
              <thead>
                <tr className="border-b border-line text-xs uppercase tracking-[0.1em] text-muted rtl:tracking-normal">
                  <th scope="col" className="w-[28%] px-6 py-4 text-start font-semibold">{h.quality.cols.doc}</th>
                  <th scope="col" className="px-6 py-4 text-start font-semibold">{h.quality.cols.what}</th>
                  <th scope="col" className="px-6 py-4 text-start font-semibold">{h.quality.cols.not}</th>
                </tr>
              </thead>
              <tbody>
                {h.quality.rows.map((r) => (
                  <tr key={r.doc} className="border-b border-line last:border-0">
                    <th scope="row" className="px-6 py-5 text-start align-top font-semibold">{r.doc}</th>
                    <td className="px-6 py-5 align-top text-ink/85">{r.what}</td>
                    <td className="px-6 py-5 align-top text-muted">{r.not}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <Link href={{ pathname: '/blog/[slug]', params: { slug: articles.find((a) => a.key === 'documents')!.slugs[locale] } }} className="btn-link mt-8">
            {h.quality.cta}<ArrowRight className="h-4 w-4 rtl:-scale-x-100" aria-hidden />
          </Link>
        </div>
      </section>

      {/* Insights */}
      <section className="rule" aria-labelledby="insights-title">
        <div className="container-x section">
          <SectionHeading id="insights-title" eyebrow={h.insights.eyebrow} title={h.insights.title}
            action={<Link href="/blog" className="btn-link shrink-0">{t.common.cta.allArticles}<ArrowRight className="h-4 w-4 rtl:-scale-x-100" aria-hidden /></Link>} />
          <div className="mt-12 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {latest.map((a) => <ArticleCard key={a.slug} a={a} />)}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="rule" aria-labelledby="faq-title">
        <div className="container-x section grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="eyebrow mb-4">{h.faq.eyebrow}</p>
            <h2 id="faq-title" className="h2 text-balance">{h.faq.title}</h2>
          </div>
          <div className="lg:col-span-8"><Faq items={faqItems} /></div>
        </div>
      </section>

      <CtaBand title={h.finalCta.title} text={h.finalCta.text} primary={t.common.cta.startProject} whatsapp={t.common.cta.whatsapp} />
    </>
  );
}
