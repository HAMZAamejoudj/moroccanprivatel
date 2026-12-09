import type { Locale } from '@/i18n/routing';
import type { Dictionary } from '@/content/dictionaries/en';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';

export function LegalPage({ t, doc }: { t: Dictionary; locale: Locale; doc: Dictionary['legal']['privacy'] }) {
  return (
    <section className="container-x section !pt-28 sm:!pt-32">
      <Breadcrumbs label={t.common.breadcrumb} items={[{ label: t.common.nav.home, href: '/' }, { label: doc.h1 }]} />
      <div className="mx-auto mt-10 max-w-3xl">
        <h1 className="h2">{doc.h1}</h1>
        <p className="mt-3 text-sm text-muted">{doc.updated}</p>
        <div className="prose-article mt-10">
          {doc.sections.map((s) => (
            <div key={s.h}>
              <h2>{s.h}</h2>
              {s.p.map((p) => <p key={p.slice(0, 24)} className="mt-4">{p}</p>)}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
