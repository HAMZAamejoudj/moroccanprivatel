// Verifies every article exists in every locale with matching structure (headings, links, tables).
import fs from 'node:fs';
const locales = ['en', 'fr', 'ar', 'es'];
const idx = fs.readFileSync('src/content/articles/index.ts', 'utf8');
const keys = [...idx.matchAll(/key: '([\w-]+)'/g)].map((m) => m[1]);
let bad = 0;
const stats = (s) => ({
  h2: (s.match(/^## /gm) || []).length,
  h3: (s.match(/^### /gm) || []).length,
  links: (s.match(/\]\(\//g) || []).length,
  tableRows: (s.match(/^\|/gm) || []).length,
});
for (const k of keys) {
  const base = stats(fs.readFileSync(`src/content/articles/en/${k}.ts`, 'utf8'));
  for (const l of locales.slice(1)) {
    const f = `src/content/articles/${l}/${k}.ts`;
    if (!fs.existsSync(f)) { console.log(`MISSING ${f}`); bad++; continue; }
    const st = stats(fs.readFileSync(f, 'utf8'));
    const diff = Object.keys(base).filter((x) => base[x] !== st[x]);
    if (diff.length) { console.log(`DIFF ${f}: ${diff.map((d) => `${d} ${base[d]}→${st[d]}`).join(', ')}`); bad++; }
  }
}
console.log(bad ? `${bad} problem(s)` : `OK: ${keys.length} articles × ${locales.length} locales consistent`);
process.exit(bad ? 1 : 0);
