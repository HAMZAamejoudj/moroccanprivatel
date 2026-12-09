// Downloads every original image listed in src/content/assets.ts into public/images.
// Usage: npm run assets:fetch   (run on a machine with normal internet access)
import fs from 'node:fs/promises';
import path from 'node:path';

const src = await fs.readFile(new URL('../src/content/assets.ts', import.meta.url), 'utf8');
const consts = { MPL: 'https://moroccanprivatelabel.com', MO: 'https://www.moroccanorganica.com' };
const re = /'([\w-]+)':\s*\{\s*remote:\s*`\$\{(\w+)\}([^`]+)`,\s*local:\s*'([^']+)'/g;
let ok = 0, fail = 0;
for (const [, key, base, rest, local] of src.matchAll(re)) {
  const url = consts[base] + rest;
  const dest = path.join(process.cwd(), 'public', 'images', local);
  try {
    const res = await fetch(url, { headers: { 'User-Agent': 'Mozilla/5.0 asset-recovery' } });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    await fs.mkdir(path.dirname(dest), { recursive: true });
    await fs.writeFile(dest, Buffer.from(await res.arrayBuffer()));
    console.log(`✓ ${key} → public/images/${local}`);
    ok++;
  } catch (e) {
    console.error(`✗ ${key} (${url}): ${e.message}`);
    fail++;
  }
}
console.log(`\n${ok} downloaded, ${fail} failed. Rebuild the site to serve the local copies.`);
