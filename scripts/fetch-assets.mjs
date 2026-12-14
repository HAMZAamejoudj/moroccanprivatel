// Local assets are shipped with the repository. This command checks them without network requests.
import fs from 'node:fs';
const source = fs.readFileSync('src/content/assets.ts','utf8');
const assets = [...source.matchAll(/local: '([^']+)'/g)].map(x=>x[1]);
const missing = assets.filter(x=>!fs.existsSync(`public/images/${x}`));
if (missing.length) { console.error('Missing local images:', missing); process.exit(1); }
console.log(`OK: ${assets.length} local images present`);
