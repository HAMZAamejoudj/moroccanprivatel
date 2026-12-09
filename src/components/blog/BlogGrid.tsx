'use client';

import { useState } from 'react';
import type { ReactNode } from 'react';

/** Category filter over server-rendered cards (all cards remain in the HTML for crawlers). */
export function BlogGrid({ items, categories, allLabel, filterLabel }: { items: { category: string; node: ReactNode }[]; categories: { key: string; label: string }[]; allLabel: string; filterLabel: string }) {
  const [active, setActive] = useState<string>('all');
  const visible = items.filter((i) => active === 'all' || i.category === active);
  return (
    <>
      <div role="group" aria-label={filterLabel} className="flex flex-wrap gap-2">
        {[{ key: 'all', label: allLabel }, ...categories].map((c) => (
          <button key={c.key} type="button" onClick={() => setActive(c.key)} aria-pressed={active === c.key}
            className={`min-h-10 rounded-full border px-4 text-sm font-medium transition-colors ${active === c.key ? 'border-brand bg-brand text-white' : 'border-line bg-white hover:border-ink/40'}`}>
            {c.label}
          </button>
        ))}
      </div>
      <div className="mt-12 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3" aria-live="polite">
        {visible.map((i, idx) => <div key={idx}>{i.node}</div>)}
      </div>
    </>
  );
}
