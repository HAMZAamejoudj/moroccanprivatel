import type { Metadata } from 'next';
import Image from 'next/image';
import { setRequestLocale } from 'next-intl/server';
import { ArrowRight, Check, FileCheck2, FlaskConical, Leaf, ScanLine } from 'lucide-react';
import { Link } from '@/i18n/navigation';
import type { Locale } from '@/i18n/routing';
import { getDictionary, fill } from '@/lib/dictionary';
import { pageMetadata, urlFor } from '@/lib/seo';
import { breadcrumbLd, faqLd, serviceLd, webPageLd } from '@/lib/jsonld';
import { business } from '@/content/business-facts';
import { img, type AssetKey } from '@/content/assets';
import { articles } from '@/content/articles';
import { Photo } from '@/components/ui/Photo';
import { Faq } from '@/components/ui/Faq';
import { JsonLd } from '@/components/ui/JsonLd';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { InquiryBlock } from '@/components/forms/InquiryBlock';

export async function generateMetadata({ params }: PageProps<'/[locale]/private-label'>): Promise<Metadata> {
  const locale = (await params).locale as Locale;
  const t = await getDictionary(locale);
  return pageMetadata({ locale, hrefFor: () => '/private-label', title: t.meta.privateLabel.title, description: t.meta.privateLabel.description, image: 'packaging-argan' });
}

const collectionImages: Record<string, { k: AssetKey; pos?: string }> = {
  face: { k: 'hero-products', pos: '60% 60%' },
  body: { k: 'black-soap' },
  hair: { k: 'ghassoul-powder', pos: '50% 60%' },
  oils: { k: 'argan-nuts' },
  hammam: { k: 'ghassoul' },
  powders: { k: 'herbal-powders', pos: '50% 85%' },
};
const qualityIcons = [FileCheck2, ScanLine, Leaf, FlaskConical];

export default async function PrivateLabelPage({ params }: PageProps<'/[locale]/private-label'>) {
  const locale = (await params).locale as Locale;
  setRequestLocale(locale);
  const t = await getDictionary(locale);
  const p = t.privateLabel;
  const url = urlFor(locale, '/private-label');
  const faqItems = p.faq.items.map((i) => ({ q: i.q, a: fill(i.a) }));
  const docsSlug = articles.find((a) => a.key === 'documents')!.slugs[locale];
  const toc = p.toc.items;

  return (
    <>
      <JsonLd data={[
        webPageLd({ url, name: t.meta.privateLabel.title, description: t.meta.privateLabel.description, locale }),
        serviceLd({ url, name: `${p.hero.h1} — ${p.hero.h1Sub}`, description: t.meta.privateLabel.description, locale, categories: p.collections.items.map((c) => c.title) }),
        breadcrumbLd([{ name: t.common.nav.home, url: urlFor(locale, '/') }, { name: t.common.nav.privateLabel, url }]),
        faqLd(faqItems),
      ]} />

      {/* Hero */}
      <section className="container-x pt-36 sm:pt-44">
        <div className="mt-8 grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="min-w-0 lg:col-span-6 lg:py-8">
            <p className="eyebrow mb-5">{p.hero.eyebrow}</p>
            <h1 className="display !text-[clamp(2.25rem,4.6vw,4rem)] text-balance">
              <span className="font-light">{p.hero.h1}</span> <strong className="block text-brand">{p.hero.h1Sub}</strong>
            </h1>
            <p className="lead mt-7 max-w-xl">{p.hero.description}</p>
            <div className="mt-9 flex flex-wrap gap-3">
              <a href="#inquiry" className="btn btn-primary">{t.common.cta.requestQuote}<ArrowRight className="h-4 w-4 rtl:-scale-x-100" aria-hidden /></a>
              <a href="#models" className="btn btn-ghost">{toc.models}</a>
            </div>
            <dl className="mt-12 grid grid-cols-1 gap-6 border-t border-line pt-8 sm:grid-cols-3">
              {p.hero.facts.map((f) => (
                <div key={f.label}>
                  <dt className="text-xs font-semibold uppercase tracking-[0.12em] text-muted rtl:tracking-normal">{f.label}</dt>
                  <dd className="mt-1.5 font-semibold">{fill(f.value)}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="img-frame aspect-[4/3] lg:col-span-6 lg:aspect-auto lg:min-h-[34rem]">
            <Photo k="packaging-argan" alt={p.hero.imageAlt} sizes="(min-width:1024px) 48vw, 100vw" priority />
          </div>
        </div>
      </section>

      {/* On-page navigation */}
      <nav aria-label={p.toc.title} className="container-x mt-16">
        <ul className="flex gap-2 overflow-x-auto border-y border-line py-4 [scrollbar-width:none]">
          {(['what', 'models', 'collections', 'packaging', 'process', 'quality', 'faq', 'inquiry'] as const).map((k) => (
            <li key={k} className="shrink-0"><a href={`#${k}`} className="block rounded-full px-4 py-2 text-sm font-medium text-ink/80 transition-colors hover:bg-white hover:text-brand">{toc[k]}</a></li>
          ))}
        </ul>
      </nav>

      {/* What */}
      <section id="what" className="container-x section grid gap-10 lg:grid-cols-12" aria-labelledby="what-title">
        <h2 id="what-title" className="h2 text-balance lg:col-span-5">{p.what.title}</h2>
        <div className="space-y-5 text-lg text-ink/85 lg:col-span-7">{p.what.paragraphs.map((x) => <p key={x.slice(0, 20)}>{x}</p>)}</div>
      </section>

      {/* Models comparison */}
      <section id="models" className="rule" aria-labelledby="models-title">
        <div className="container-x section">
          <div className="max-w-3xl">
            <h2 id="models-title" className="h2 text-balance">{p.models.title}</h2>
            <p className="lead mt-5">{p.models.intro}</p>
          </div>
          <div className="mt-12 overflow-x-auto rounded-[var(--radius-lg)] border border-line bg-surface">
            <table className="w-full min-w-[48rem] text-[0.9375rem]">
              <thead>
                <tr className="border-b border-line">
                  <td className="w-[19%] px-6 py-5" />
                  <th scope="col" className="px-6 py-5 text-start text-base font-semibold">{p.models.cols.white}</th>
                  <th scope="col" className="bg-brand-soft/60 px-6 py-5 text-start text-base font-semibold text-brand">{p.models.cols.private}</th>
                  <th scope="col" className="px-6 py-5 text-start text-base font-semibold">{p.models.cols.custom}</th>
                </tr>
              </thead>
              <tbody>
                {p.models.rows.map((r) => (
                  <tr key={r.criterion} className="border-b border-line last:border-0">
                    <th scope="row" className="px-6 py-4 text-start align-top text-xs font-semibold uppercase tracking-[0.1em] text-muted rtl:tracking-normal">{r.criterion}</th>
                    <td className="px-6 py-4 align-top">{fill(r.white)}</td>
                    <td className="bg-brand-soft/60 px-6 py-4 align-top font-medium">{fill(r.private)}</td>
                    <td className="px-6 py-4 align-top">{fill(r.custom)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Collections */}
      <section id="collections" className="rule" aria-labelledby="collections-title">
        <div className="container-x section">
          <div className="max-w-3xl">
            <h2 id="collections-title" className="h2 text-balance">{p.collections.title}</h2>
            <p className="lead mt-5">{p.collections.intro}</p>
          </div>
          <ul className="mt-12 divide-y divide-line border-y border-line">
            {p.collections.items.map((c) => (
              <li key={c.key} id={`collection-${c.key}`} className="grid scroll-mt-28 gap-6 py-8 sm:grid-cols-[10rem_1fr] lg:grid-cols-[14rem_1fr_auto] lg:items-center lg:gap-10">
                <div className="img-frame aspect-[4/3] !rounded-[var(--radius-md)]">
                  <Photo k={collectionImages[c.key].k} alt="" sizes="(min-width:1024px) 14rem, 10rem" position={collectionImages[c.key].pos} />
                </div>
                <div>
                  <h3 className="text-[1.5rem] font-light tracking-[-0.02em] rtl:tracking-normal">{c.title}</h3>
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {c.products.map((x) => <li key={x} className="rounded-full border border-line bg-white px-3.5 py-1.5 text-sm">{x}</li>)}
                  </ul>
                </div>
                <a href="#inquiry" className="btn-link sm:col-start-2 lg:col-start-auto">{t.home.collections.cta}<ArrowRight className="h-4 w-4 rtl:-scale-x-100" aria-hidden /></a>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-sm text-muted">{p.collections.note}</p>
        </div>
      </section>

      {/* Packaging */}
      <section id="packaging" className="rule" aria-labelledby="packaging-title">
        <div className="container-x section grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <h2 id="packaging-title" className="h2 text-balance">{p.packaging.title}</h2>
            <p className="lead mt-5">{p.packaging.intro}</p>
            <div className="img-frame mt-10 aspect-[4/5]">
              <Photo k="brand-packaging-concept" alt={t.home.intro.imageAlt} sizes="(min-width:1024px) 38vw, 100vw" />
            </div>
          </div>
          <div className="grid content-start gap-x-10 lg:col-span-7 lg:pt-28">
            {p.packaging.blocks.map((b, i) => (
              <div key={b.title} className="grid grid-cols-[3rem_1fr] border-t border-line py-8">
                <span className="text-sm font-medium tabular-nums text-muted" aria-hidden>{String(i + 1).padStart(2, '0')}</span>
                <div>
                  <h3 className="text-[1.375rem] font-normal tracking-[-0.015em] rtl:tracking-normal">{b.title}</h3>
                  <p className="mt-2 text-muted">{b.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section id="process" className="rule" aria-labelledby="process-title">
        <div className="container-x section">
          <h2 id="process-title" className="h2 max-w-3xl text-balance">{p.process.title}</h2>
          <ol className="relative mt-14 grid gap-10 lg:grid-cols-6 lg:gap-6">
            <span aria-hidden className="absolute inset-x-0 top-[0.6875rem] hidden h-px bg-line lg:block" />
            {p.process.steps.map((s, i) => (
              <li key={s.title} className="relative grid grid-cols-[2rem_1fr] gap-4 lg:block">
                <span aria-hidden className="relative z-10 flex h-[1.375rem] w-[1.375rem] items-center justify-center rounded-full border border-brand bg-canvas">
                  <span className="h-2 w-2 rounded-full bg-brand" />
                </span>
                <div className="lg:mt-6">
                  <p className="text-xs font-semibold tabular-nums text-muted">{String(i + 1).padStart(2, '0')}</p>
                  <h3 className="h3 mt-1">{s.title}</h3>
                  <p className="mt-2 text-[0.9375rem] text-muted">{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
          <div className="mt-20 grid gap-px overflow-hidden rounded-[var(--radius-lg)] border border-line bg-line lg:grid-cols-3">
            {[
              { title: p.process.moqTitle, text: fill(p.process.moqText), big: fill('{moq}') },
              { title: p.process.samplesTitle, text: p.process.samplesText },
              { title: p.process.manufacturingTitle, text: p.process.manufacturingText },
            ].map((b) => (
              <div key={b.title} className="bg-canvas p-8 sm:p-10">
                {b.big && <p className="mb-4 text-6xl font-extralight tracking-[-0.04em] text-brand">{b.big}</p>}
                <h3 className="h3">{b.title}</h3>
                <p className="mt-3 text-[0.9375rem] text-muted">{b.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Quality */}
      <section id="quality" className="rule" aria-labelledby="quality-title">
        <div className="container-x section grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <h2 id="quality-title" className="h2 text-balance">{p.quality.title}</h2>
            <p className="lead mt-5">{p.quality.intro}</p>
            <div className="img-frame mt-10 aspect-[4/3]">
              <Photo k="cooperative" alt={p.packaging.imageAlt} sizes="(min-width:1024px) 38vw, 100vw" />
            </div>
          </div>
          <div className="lg:col-span-7">
            <ul className="grid gap-x-10 sm:grid-cols-2">
              {p.quality.items.map((q, i) => {
                const Icon = qualityIcons[i];
                return (
                  <li key={q.title} className="border-t border-line py-7">
                    <Icon className="h-6 w-6 text-brand" strokeWidth={1.4} aria-hidden />
                    <h3 className="h3 mt-4">{q.title}</h3>
                    <p className="mt-2 text-[0.9375rem] text-muted">{q.text}</p>
                  </li>
                );
              })}
            </ul>
            <p className="mt-6 rounded-[var(--radius-md)] border border-line bg-surface p-6 text-[0.9375rem] text-ink/85">{p.quality.responsibility}</p>
            <Link href={{ pathname: '/blog/[slug]', params: { slug: docsSlug } }} className="btn-link mt-6">{p.quality.link}<ArrowRight className="h-4 w-4 rtl:-scale-x-100" aria-hidden /></Link>
          </div>
        </div>
      </section>


      {/* FAQ */}
      <section id="faq" className="rule" aria-labelledby="faq-title">
        <div className="container-x section grid gap-12 lg:grid-cols-12">
          <h2 id="faq-title" className="h2 text-balance lg:col-span-4">{p.faq.title}</h2>
          <div className="lg:col-span-8"><Faq items={faqItems} /></div>
        </div>
      </section>

      {/* Inquiry */}
      <section id="inquiry" className="rule" aria-labelledby="inquiry-title">
        <div className="container-x section grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <h2 id="inquiry-title" className="h2 text-balance">{p.inquiry.title}</h2>
            <p className="lead mt-5">{p.inquiry.text}</p>
            <ul className="mt-8 space-y-3 text-[0.9375rem]">
              {t.contact.next.steps.map((s) => <li key={s} className="flex gap-3"><Check className="mt-1 h-4 w-4 shrink-0 text-brand" aria-hidden />{s}</li>)}
            </ul>
          </div>
          <div className="rounded-[var(--radius-xl)] border border-line bg-surface p-6 sm:p-10 lg:col-span-8">
            <InquiryBlock t={t} locale={locale} />
          </div>
        </div>
      </section>
    </>
  );
}
