import 'server-only';
import { Marked, type Tokens } from 'marked';
import { getPathname } from '@/i18n/navigation';
import { articleByKey } from '@/content/articles';
import type { Locale } from '@/i18n/routing';

export type TocItem = { id: string; text: string };

export function slugify(s: string): string {
  return s
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^\p{L}\p{N}]+/gu, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 80);
}

const stripInline = (s: string) => s.replace(/<[^>]+>/g, '').replace(/[*_`]/g, '');

/** Maps internal source paths (/private-label, /blog/<key>, …) to the localized URL. */
function resolveHref(href: string, locale: Locale): string {
  if (!href.startsWith('/')) return href;
  const [path, hash] = href.split('#');
  const m = path.match(/^\/blog\/([\w-]+)\/?$/);
  let out: string;
  if (m) {
    const a = articleByKey(m[1]);
    out = a ? getPathname({ locale, href: { pathname: '/blog/[slug]', params: { slug: a.slugs[locale] } } }) : getPathname({ locale, href: '/blog' });
  } else {
    const known = ['/', '/private-label', '/benefits', '/blog', '/contact', '/privacy-policy', '/legal-notice'] as const;
    const p = (known as readonly string[]).includes(path) ? (path as (typeof known)[number]) : '/';
    out = getPathname({ locale, href: p });
  }
  return hash ? `${out}#${hash}` : out;
}

export function renderArticle(markdown: string, locale: Locale): { html: string; toc: TocItem[] } {
  const toc: TocItem[] = [];
  const used = new Set<string>();
  const md = new Marked({ gfm: true });
  md.use({
    renderer: {
      heading(this: { parser: { parseInline: (t: Tokens.Generic[]) => string } }, token: Tokens.Heading) {
        const inner = this.parser.parseInline(token.tokens);
        const level = Math.min(Math.max(token.depth, 2), 4);
        let id = slugify(stripInline(token.text)) || `section-${toc.length + 1}`;
        while (used.has(id)) id += '-2';
        used.add(id);
        if (level === 2) toc.push({ id, text: stripInline(inner) });
        return `<h${level} id="${id}">${inner}</h${level}>\n`;
      },
      link(this: { parser: { parseInline: (t: Tokens.Generic[]) => string } }, token: Tokens.Link) {
        const text = this.parser.parseInline(token.tokens);
        const external = /^https?:\/\//.test(token.href);
        const href = external ? token.href : resolveHref(token.href, locale);
        return external
          ? `<a href="${href}" target="_blank" rel="noopener noreferrer">${text}</a>`
          : `<a href="${href}">${text}</a>`;
      },
      table(this: { parser: { parseInline: (t: Tokens.Generic[]) => string } }, token: Tokens.Table) {
        const head = token.header.map((c) => `<th scope="col">${this.parser.parseInline(c.tokens)}</th>`).join('');
        const rows = token.rows.map((r) => `<tr>${r.map((c) => `<td>${this.parser.parseInline(c.tokens)}</td>`).join('')}</tr>`).join('');
        return `<table><thead><tr>${head}</tr></thead><tbody>${rows}</tbody></table>\n`;
      },
    },
  });
  const html = md.parse(markdown, { async: false }) as string;
  return { html, toc };
}
