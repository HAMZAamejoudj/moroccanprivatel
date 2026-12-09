import type { Metadata } from 'next';
import { setRequestLocale } from 'next-intl/server';
import { AlertTriangle, ArrowRight, Check, Minus } from 'lucide-react';
import { Link } from '@/i18n/navigation';
import type { Locale } from '@/i18n/routing';
import { getDictionary } from '@/lib/dictionary';
import { pageMetadata, urlFor } from '@/lib/seo';
import { breadcrumbLd, webPageLd } from '@/lib/jsonld';
import type { AssetKey } from '@/content/assets';
import { Photo } from '@/components/ui/Photo';
import { JsonLd } from '@/components/ui/JsonLd';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { CtaBand } from '@/components/ui/CtaBand';

export async function generateMetadata({ params }: PageProps<'/[locale]/benefits'>): Promise<Metadata> {
  const locale = (await params).locale as Locale;
  const t = await getDictionary(locale);
  return pageMetadata({ locale, hrefFor: () => '/benefits', title: t.meta.benefits.title, description: t.meta.benefits.description, image: 'rose-petals' });
}

const imagePos: Record<string, string> = { 'herbal-powders': '50% 85%' };

export default async function BenefitsPage({ params }: PageProps<'/[locale]/benefits'>) {
  const locale = (await params).locale as Locale;
  setRequestLocale(locale);
  const t = await getDictionary(locale);
  const b = t.benefits;
  const L = b.labels;
  const url = urlFor(locale, '/benefits');

  return (
    <>
      <JsonLd data={[
        webPageLd({ url, name: t.meta.benefits.title, description: t.meta.benefits.description, locale }),
        breadcrumbLd([{ name: t.common.nav.home, url: urlFor(locale, '/') }, { name: t.common.nav.benefits, url }]),
      ]} />

      {/* Hero */}
      <section className="container-x pt-36 sm:pt-44">
        <Breadcrumbs label={t.common.breadcrumb} items={[{ label: t.common.nav.home, href: '/' }, { label: t.common.nav.benefits }]} />
        <div className="mt-8 grid gap-12 lg:grid-cols-12 lg:items-end lg:gap-16">
          <div className="lg:col-span-7">
            <p className="eyebrow mb-5">{b.hero.eyebrow}</p>
            <h1 className="display !text-[clamp(2.25rem,4.6vw,4rem)] text-balance">
              <strong className="block text-brand">{b.hero.h1}</strong>
              <span className="font-light">{b.hero.h1Sub}</span>
            </h1>
            <p className="lead mt-7 max-w-2xl">{b.hero.description}</p>
          </div>
          <div className="lg:col-span-5">
            <div className="rounded-[var(--radius-lg)] border border-line bg-surface p-7">
              <p className="font-semibold">{b.evidenceNote.title}</p>
              <p className="mt-2 text-[0.9375rem] text-muted">{b.evidenceNote.text}</p>
            </div>
          </div>
        </div>
        <div className="img-frame mt-12 aspect-[16/9] sm:aspect-[21/8]">
          <Photo k="rose-petals" alt={b.hero.imageAlt} sizes="100vw" priority />
        </div>
      </section>

      {/* Index */}
      <nav aria-label={b.hero.eyebrow} className="container-x mt-12">
        <ul className="flex flex-wrap gap-2">
          {b.ingredients.map((ing) => (
            <li key={ing.key}><a href={`#${ing.key}`} className="block rounded-full border border-line bg-white px-4 py-2 text-sm font-medium transition-colors hover:border-brand hover:text-brand">{ing.name}</a></li>
          ))}
        </ul>
      </nav>

      {/* Ingredient profiles */}
      <div className="container-x">
        {b.ingredients.map((ing, i) => {
          const flip = i % 2 === 1;
          return (
            <article key={ing.key} id={ing.key} className="section grid scroll-mt-24 gap-10 border-b border-line lg:grid-cols-12 lg:gap-16" aria-labelledby={`${ing.key}-title`}>
              <div className={`lg:col-span-5 ${flip ? 'lg:order-2' : ''}`}>
                <div className="lg:sticky lg:top-28">
                  {ing.image ? (
                    <div className="img-frame aspect-[4/3]">
                      <Photo k={ing.image as AssetKey} alt={ing.name} sizes="(min-width:1024px) 38vw, 100vw" position={imagePos[ing.image]} />
                    </div>
                  ) : (
                    <div className="flex aspect-[4/3] flex-col justify-end rounded-[var(--radius-lg)] border border-line bg-sand p-8">
                      <p className="text-5xl font-extralight tracking-[-0.03em] text-brand rtl:tracking-normal">{ing.name}</p>
                      <p className="mt-3 text-sm text-muted" dir="ltr">{ing.inci}</p>
                    </div>
                  )}
                  <dl className="mt-6 grid grid-cols-[auto_1fr] gap-x-4 gap-y-2 text-sm">
                    <dt className="font-semibold text-muted">{L.inci}</dt><dd dir="ltr" className="rtl:text-right">{ing.inci}</dd>
                  </dl>
                </div>
              </div>
              <div className={`lg:col-span-7 ${flip ? 'lg:order-1' : ''}`}>
                <p className="eyebrow mb-3">{String(i + 1).padStart(2, '0')}</p>
                <h2 id={`${ing.key}-title`} className="h2">{ing.name}</h2>
                <p className="lead mt-5">{ing.whatItIs}</p>
                <div className="mt-10 space-y-8">
                  <div><h3 className="h3">{L.origin}</h3><div className="mt-2 text-ink/85">{ing.origin}</div></div>
                  <div className="grid gap-6 sm:grid-cols-2">
                    <div className="rounded-[var(--radius-md)] border border-line p-6">
                      <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-muted rtl:tracking-normal">{L.traditional}</h3>
                      <div className="mt-3 text-[0.9375rem]">{ing.traditional}</div>
                    </div>
                    <div className="rounded-[var(--radius-md)] border border-brand/25 bg-brand-soft/50 p-6">
                      <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-brand rtl:tracking-normal">{L.evidence}</h3>
                      <div className="mt-3 text-[0.9375rem]">{ing.evidence}</div>
                    </div>
                  </div>
                  <div>
                    <h3 className="h3">{L.applications}</h3>
                    <div className="mt-3">
                      <ul className="flex flex-wrap gap-2">{ing.applications.map((a) => <li key={a} className="rounded-full border border-line bg-white px-3.5 py-1.5 text-sm">{a}</li>)}</ul>
                    </div>
                  </div>
                  <div><h3 className="h3">{L.forBrands}</h3><div className="mt-2 text-ink/85">{ing.forBrands}</div></div>
                  <div className="flex gap-4 border-s-2 border-gold ps-5">
                    <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-gold" strokeWidth={1.6} aria-hidden />
                    <div><h3 className="font-semibold">{L.precautions}</h3><div className="mt-1 text-[0.9375rem] text-muted">{ing.precautions}</div></div>
                  </div>
                  <div>
                    <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-muted rtl:tracking-normal">{L.concepts}</h3>
                    <div className="mt-3 flex flex-wrap items-center gap-x-6 gap-y-2">
                      {ing.concepts.map((c) => <span key={c} className="text-lg font-light">{c}</span>)}
                      <Link href="/contact" className="btn-link text-sm">{t.common.cta.requestQuote}<ArrowRight className="h-4 w-4 rtl:-scale-x-100" aria-hidden /></Link>
                    </div>
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* Pairings */}
      <section className="container-x section" aria-labelledby="pairings-title">
        <div className="max-w-3xl">
          <h2 id="pairings-title" className="h2 text-balance">{b.pairings.title}</h2>
          <p className="lead mt-5">{b.pairings.intro}</p>
        </div>
        <ul className="mt-12 grid gap-px overflow-hidden rounded-[var(--radius-lg)] border border-line bg-line sm:grid-cols-2">
          {b.pairings.items.map((p) => (
            <li key={p.combo} className="bg-canvas p-8">
              <p className="text-xl font-semibold tracking-[-0.015em] text-brand rtl:tracking-normal">{p.combo}</p>
              <p className="mt-2 text-muted">{p.why}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* Selection guide */}
      <section className="rule" aria-labelledby="selection-title">
        <div className="container-x section">
          <h2 id="selection-title" className="h2 max-w-3xl text-balance">{b.selection.title}</h2>
          <ol className="mt-12 grid gap-x-8 sm:grid-cols-2 lg:grid-cols-4">
            {b.selection.items.map((s, i) => (
              <li key={s.title} className="border-t border-line py-7">
                <span className="text-sm font-medium tabular-nums text-muted" aria-hidden>{String(i + 1).padStart(2, '0')}</span>
                <h3 className="h3 mt-3">{s.title}</h3>
                <p className="mt-2 text-[0.9375rem] text-muted">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Trade-offs + before launch */}
      <section className="rule" aria-labelledby="tradeoffs-title">
        <div className="container-x section grid gap-16 lg:grid-cols-2">
          <div>
            <h2 id="tradeoffs-title" className="h2 text-balance">{b.tradeoffs.title}</h2>
            <div className="mt-10 grid gap-8 sm:grid-cols-2">
              <div>
                <h3 className="h3">{b.tradeoffs.advantagesTitle}</h3>
                <ul className="mt-4 space-y-3 text-[0.9375rem]">{b.tradeoffs.advantages.map((a) => <li key={a} className="flex gap-3"><Check className="mt-1 h-4 w-4 shrink-0 text-brand" aria-hidden />{a}</li>)}</ul>
              </div>
              <div>
                <h3 className="h3">{b.tradeoffs.limitationsTitle}</h3>
                <ul className="mt-4 space-y-3 text-[0.9375rem]">{b.tradeoffs.limitations.map((a) => <li key={a} className="flex gap-3 text-ink/85"><Minus className="mt-1 h-4 w-4 shrink-0 text-muted" aria-hidden />{a}</li>)}</ul>
              </div>
            </div>
          </div>
          <div className="rounded-[var(--radius-xl)] border border-line bg-surface p-8 sm:p-10">
            <h2 className="text-2xl font-semibold tracking-[-0.02em] rtl:tracking-normal">{b.beforeLaunch.title}</h2>
            <ol className="mt-6 space-y-4">
              {b.beforeLaunch.items.map((x, i) => (
                <li key={x} className="grid grid-cols-[2rem_1fr] gap-2 border-b border-line pb-4 last:border-0 last:pb-0">
                  <span className="text-sm font-medium tabular-nums text-brand">{String(i + 1).padStart(2, '0')}</span>
                  <span>{x}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <CtaBand title={b.cta.title} text={b.cta.text} primary={t.common.cta.startProject} whatsapp={t.common.cta.whatsapp} image="argan-nuts" />
    </>
  );
}
