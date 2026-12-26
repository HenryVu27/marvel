// After astro build: gives every sitemap address the date its content last changed. data/lastmod.json remembers, so commit it.
import fs from 'node:fs'; import path from 'node:path'; import crypto from 'node:crypto';
const R = path.join(import.meta.dirname, '..'), F = R + '/data/lastmod.json', X = R + '/dist/sitemap.xml'; const old = fs.existsSync(F) ? JSON.parse(fs.readFileSync(F, 'utf8')) : {}; const day = new Date().toISOString().slice(0, 10), now = {}; let n = 0;
const file = (u) => { const p = new URL(u).pathname; return [p === '/' ? '/index' : p, p + '/index'].map((x) => `${R}/dist${x}.html`).find((f) => fs.existsSync(f)); };
const xml = fs.readFileSync(X, 'utf8').replace(/<loc>(.*?)<\/loc>(<lastmod>.*?<\/lastmod>)?/g, (_, u) => {
  const h = fs.readFileSync(file(u), 'utf8'), main = `${h.match(/<title>.*?<\/title>/s)[0]}${h.slice(h.indexOf('<main'), h.indexOf('</main>'))}`.replace(/\?v=[\w-]+/g, '').replace(/ data-astro-cid-\w+(="")?/g, ''); const k = new URL(u).pathname, id = crypto.createHash('sha256').update(main).digest('hex').slice(0, 12);
  now[k] = old[k]?.[0] === id ? old[k] : [id, day]; if (now[k] !== old[k]) n++; return `<loc>${u}</loc><lastmod>${now[k][1]}</lastmod>`; });
fs.writeFileSync(X, xml); fs.writeFileSync(F, `{\n${Object.entries(now).map(([k, v]) => `${JSON.stringify(k)}: ${JSON.stringify(v)}`).join(',\n')}\n}\n`); console.log(Object.keys(now).length, 'addresses in the sitemap,', n, 'new or changed');
