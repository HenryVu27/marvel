// Tells Bing and the other IndexNow engines which pages are new or changed. Bing's index also feeds ChatGPT search and Copilot.
// node tools/indexnow.mjs before: keep the live sitemap. node tools/indexnow.mjs after: once deployed, send the difference.
import fs from 'node:fs'; import path from 'node:path';
const KEY = '8baa4478ad9115a25684a216b26aa8d8', HOST = 'kapowatlas.com', OLD = path.join(import.meta.dirname, 'out/sitemap-live.xml'); const read = (x) => new Map([...x.matchAll(/<loc>(.*?)<\/loc>(?:<lastmod>(.*?)<\/lastmod>)?/g)].map((m) => [m[1], m[2] || '']));
const live = async () => { const r = await fetch(`https://${HOST}/sitemap.xml?${Date.now()}`); return r.ok ? r.text() : ''; };
if (process.argv[2] === 'before') { fs.mkdirSync(path.dirname(OLD), { recursive: true }); fs.writeFileSync(OLD, await live()); } else {
  // A deploy takes up to a minute to reach every server, and the pages must answer before the engines hear of them.
  const want = fs.readFileSync(path.join(import.meta.dirname, '../dist/sitemap.xml'), 'utf8'), wait = (s) => new Promise((r) => setTimeout(r, s * 1000));
  for (let i = 0; i < 12 && (await live()) !== want; i++) await wait(10); await wait(45);
  const old = fs.existsSync(OLD) ? read(fs.readFileSync(OLD, 'utf8')) : new Map(), urls = [...read(await live())].filter(([u, d]) => old.get(u) !== d).map(([u]) => u); console.log(urls.length, 'new or changed pages');
  if (urls.length) { const r = await fetch('https://api.indexnow.org/indexnow', { method: 'POST', headers: { 'content-type': 'application/json; charset=utf-8' }, body: JSON.stringify({ host: HOST, key: KEY, keyLocation: `https://${HOST}/${KEY}.txt`, urlList: urls.slice(0, 10000) }) }); console.log('IndexNow:', r.status, r.statusText, await r.text()); if (r.status >= 400) process.exitCode = 1; }
}
