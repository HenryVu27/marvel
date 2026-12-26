// Packs dist/ into one page with a few dozen files, for hosts that cannot serve 1,500 addresses (a claude.ai artifact).
// Run after a full build: node tools/build-preview.mjs. Output: tools/out/preview. The real site does not use any of this.
import fs from 'node:fs'; import path from 'node:path'; import sharp from 'sharp'; import { build } from 'esbuild';
const root = path.join(import.meta.dirname, '..'), D = path.join(root, 'dist'), O = path.join(root, 'tools/out/preview'), rd = (f) => fs.readFileSync(path.join(root, f), 'utf8'); fs.rmSync(O, { recursive: true, force: true }); fs.mkdirSync(O, { recursive: true });

// 1. scripts: the site's own, with location and history swapped for the page's own address book
const run = async (contents, dir, loader = 'ts') => (await build({ stdin: { contents, resolveDir: path.join(root, dir), loader }, bundle: true, format: 'esm', target: 'es2022', write: false, define: { location: 'atlasPlace', history: 'atlasPast' } })).outputFiles[0].text.replaceAll('"/atlas.json"', '"atlas.json"').replaceAll('/powers.svg#', '#');
const inline = (f) => rd(f).match(/<script>([\s\S]*?)<\/script>/)[1]; const S = {
  search: await run("import './search.js'", 'src/scripts'), map: await run("import './map.js'", 'src/scripts'), versus: await run("import './versus.js'", 'src/scripts'),
  ladder: await run(inline('src/components/Ladder.astro'), 'src/components'), films: await run(inline('src/pages/mcu/index.astro'), 'src/pages/mcu') };

// 2. pages: everything between the masthead and the scripts
const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(path.join(d, e.name)) : e.name.endsWith('.html') ? [path.join(d, e.name)] : [])); const pages = {}; let head = '';
for (const f of walk(D)) { const p = '/' + path.relative(D, f).replace(/\.html$/, '').replace(/^index$/, ''); if (/^\/(r|yt|tt|ig|x|hn)$/.test(p)) continue; const t = fs.readFileSync(f, 'utf8'); const canon = t.match(/rel="canonical" href="https:\/\/[^/]+([^"]*)"/)?.[1]; if (canon && canon !== p && p !== '/404') continue;
  const cut = t.indexOf('</header>') + 9; if (p === '/') head = t.slice(t.indexOf('<header'), cut); const now = [...t.slice(0, cut).matchAll(/<a href="[^"]*"( aria-current="page")?>/g)].findIndex((m) => m[1]);
  const style = [...t.slice(0, cut).matchAll(/<style>([\s\S]*?)<\/style>/g)].map((m) => m[1]).join(''); const body = t.slice(cut, t.lastIndexOf('</body>')).replace(/<script[\s\S]*?<\/script>/g, '').replaceAll(' src="/p/', ' data-pic="/p/').replaceAll('/powers.svg#', '#').replaceAll('/tokens.webp', 'tokens.webp').replaceAll('data-src="/atlas.json"', 'data-src="atlas.json"').trim();
  pages[p] = { t: t.match(/<title>([^<]*)/)[1], n: now, s: style, b: body }; }
const styles = [...new Set(Object.values(pages).map((p) => p.s))]; for (const p of Object.values(pages)) p.s = styles.indexOf(p.s);
const packs = {}; const packOf = (p) => { const [, a, b] = p.split('/'); if (!b || (a === 'power')) return 'main'; let h = 0; for (const c of b) h = (h * 31 + c.charCodeAt(0)) >>> 0; return a + (h % { c: 12, mcu: 6, versus: 2, w: 3, g: 2 }[a]); }; for (const [p, v] of Object.entries(pages)) (packs[packOf(p)] ||= {})[p] = v;
for (const [k, v] of Object.entries(packs)) fs.writeFileSync(path.join(O, `pages-${k}.json`), '{\n' + Object.entries(v).map(([p, x]) => JSON.stringify(p) + ':' + JSON.stringify(x)).join(',\n') + '\n}');

// 3. pictures: sheets instead of two files a head
const ids = JSON.parse(rd('src/data/art.json')).order; const sheet = async (suffix, name, T, n) => { let k = 0; for (let i = 0; i < ids.length; i += n * n, k++) { const part = ids.slice(i, i + n * n); const c = await Promise.all(part.map(async (id, j) => ({ input: await sharp(path.join(D, 'p', id + suffix + '.webp')).resize(T, T).png().toBuffer(), left: (j % n) * T, top: Math.floor(j / n) * T })));
  await sharp({ create: { width: n * T, height: Math.ceil(part.length / n) * T, channels: 4, background: { r: 0, g: 0, b: 0, alpha: 0 } } }).composite(c).webp({ quality: 80 }).toFile(path.join(O, `${name}${k}.webp`)); } };
await sheet('', 'faces-', 150, 12); await sheet('-l', 'large-', 320, 6); for (const f of ['tokens.webp', 'atlas.json']) fs.copyFileSync(path.join(D, f), path.join(O, f));

// 4. the page
const cssFile = fs.readdirSync(path.join(D, '_astro')).find((f) => f.endsWith('.css')); const css = fs.readFileSync(path.join(D, '_astro', cssFile), 'utf8').replace(/url\((\/_astro\/[^)]+\.woff2)\)/g, (_, u) => `url(data:font/woff2;base64,${fs.readFileSync(path.join(D, u)).toString('base64')})`);
fs.writeFileSync(path.join(O, 'scripts.js'), 'window.atlasScripts = {\n' + Object.entries(S).map(([k, v]) => `${k}: async () => {\n${v}\n}`).join(',\n') + '\n};\n');
fs.writeFileSync(path.join(O, 'app.js'), `const styles = ${JSON.stringify(styles)}, ids = ${JSON.stringify(ids)};\nconst packOf = ${packOf};\n` + rd('tools/preview-app.js'));
fs.writeFileSync(path.join(O, 'index.html'), `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><title>Kapow Atlas</title>
<meta name="claude:search" content="Kapow Atlas, Marvel characters ranked by power from 1 to 100, comics and movies. Filter by side, team or power, open a character to see what they can do, compare two in a versus fight, and zoom through a map of the multiverse. Real character pictures, thick black outlines. Like a wiki, a tier list and a fan map in one.">
<meta name="viewport" content="width=device-width, initial-scale=1"><style>:root{color-scheme:light}${css}
#share{display:none}#page{flex:1;min-width:0;display:flex;flex-direction:column}#page>main{flex:1 0 auto}#page:has(>.stage),#page:has(main.stage){min-height:0}</style></head>
<body>${head}<div hidden>${rd('public/powers.svg')}</div><div id="page"></div><script src="scripts.js"></script><script src="app.js"></script></body></html>`);
const size = fs.readdirSync(O).map((f) => [f, fs.statSync(path.join(O, f)).size]); console.log(Object.keys(pages).length, 'pages,', size.length, 'files,', (size.reduce((a, b) => a + b[1], 0) / 1e6).toFixed(1), 'MB, biggest', size.sort((a, b) => b[1] - a[1]).slice(0, 3).map((x) => x.join(' ')).join(', '));
