// Pictures. For everyone: public/p/<id>.webp (face, 184 px) and <id>-l.webp (larger square), plus one sheet of round tokens for the map.
// Uses the downloaded picture when there is one (data/raw/pics.json, crop from data/crops.json), otherwise our own drawing.
// DRAWN=1 node tools/build-art.mjs builds the whole site with our own drawings only (for videos, or after a takedown request).
// data/crops.json: id -> [centre x, centre y, size], all as a share of the picture's width; null means do not use that picture.
import fs from 'node:fs'; import path from 'node:path'; import crypto from 'node:crypto'; import sharp from 'sharp'; import { Resvg } from '@resvg/resvg-js'; import { bust } from '../src/lib/portrait.mjs'; import { tierOf, TIERS } from '../src/lib/scale.mjs';
const root = path.join(import.meta.dirname, '..'), read = (f, d) => (fs.existsSync(path.join(root, f)) ? JSON.parse(fs.readFileSync(path.join(root, f))) : d);
const db = read('src/data/db.json'), pics = process.env.DRAWN ? {} : read('data/raw/pics.json', {}), crops = read('data/crops.json', {}); const out = path.join(root, 'public/p'), only = process.argv.slice(2);
if (!only.length) fs.rmSync(out, { recursive: true, force: true }); fs.mkdirSync(out, { recursive: true }); const S = 80, cols = 40, F = 184, L = 360;
const all = [...db.characters, ...db.screen.filter((s) => !s.spoiler)], credits = {}, tiles = new Array(all.length); let real = 0;
const ring = (t) => Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="${S}" height="${S}"><circle cx="50" cy="50" r="43" fill="none" stroke="${t.color}" stroke-width="8"/><circle cx="50" cy="50" r="38.5" fill="none" stroke="#17120f" stroke-width="2.4"/><circle cx="50" cy="50" r="47.5" fill="none" stroke="#17120f" stroke-width="4"/></svg>`);
const disc = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="${S}" height="${S}"><circle cx="50" cy="50" r="46"/></svg>`);
async function one(c, i) { const t = TIERS[tierOf(c.base)], p = pics[c.id], src = p && path.join(root, 'data/img', p.local); const crop = crops[c.id]; let face;
  if (src && fs.existsSync(src) && crop !== null) { try {
    const base = sharp(src, { failOn: 'none' }).rotate().flatten({ background: '#ffffff' }).toColourspace('srgb'); const { data, info } = await base.png().toBuffer({ resolveWithObject: true }); const { width: w, height: h } = info; const m = Math.min(w, h);
    const [x, y, z, cap] = crop || [0.5, Math.min(0.32, (0.5 * h) / w), 0.56]; let s = Math.round(Math.min(z * w * 1.12, m)); const clamp = (v, a) => Math.max(0, Math.min(a, Math.round(v)));
    const box = { left: clamp(x * w - s / 2, w - s), top: clamp(y * w - s / 2, h - s), width: s, height: s }; face = await sharp(data).extract(box).resize(F, F, { kernel: 'lanczos3' }).png().toBuffer();
    const b = Math.round(Math.min(m, cap ? cap * w : Math.max(s * 1.9, m * 0.86))); await sharp(data).extract({ left: clamp(x * w - b / 2, w - b), top: clamp(y * w - b * 0.36, h - b), width: b, height: b }).resize(Math.min(L, Math.max(b, 300))).webp({ quality: 80 }).toFile(path.join(out, c.id + '-l.webp'));
    credits[c.id] = [p.file, p.page]; real++; } catch (e) { console.log('bad picture', c.id, e.message); face = null; } }
  if (!face) { const svg = bust(c.look, { id: 'a' }); const draw = (n) => new Resvg(svg, { fitTo: { mode: 'width', value: n }, font: { loadSystemFonts: false } }).render().asPng(); face = draw(F); await sharp(draw(L)).webp({ quality: 84 }).toFile(path.join(out, c.id + '-l.webp')); }
  await sharp(face).webp({ quality: 78 }).toFile(path.join(out, c.id + '.webp'));
  tiles[i] = await sharp({ create: { width: S, height: S, channels: 4, background: t.color } }).composite([{ input: await sharp(face).resize(S - 14, S - 14).png().toBuffer(), left: 7, top: 7 }, { input: ring(t) }, { input: disc, blend: 'dest-in' }]).png().toBuffer(); }
if (only.length) { for (const id of only) await one(all.find((c) => c.id === id), 0); process.exit(); }
for (let i = 0; i < all.length; i += 8) await Promise.all(all.slice(i, i + 8).map((c, k) => one(c, i + k)));
await sharp({ create: { width: cols * S, height: Math.ceil(all.length / cols) * S, channels: 4, background: { r: 0, g: 0, b: 0, alpha: 0 } } }).composite(tiles.map((input, i) => ({ input, left: (i % cols) * S, top: Math.floor(i / cols) * S }))).webp({ quality: 76, alphaQuality: 80 }).toFile(path.join(root, 'public/tokens.webp'));
const v = crypto.createHash('md5').update(fs.readFileSync(path.join(root, 'public/tokens.webp'))).digest('hex').slice(0, 8);
fs.writeFileSync(path.join(root, 'src/data/art.json'), JSON.stringify({ v, S, cols, order: all.map((c) => c.id), real: all.map((c) => (credits[c.id] ? 1 : 0)).join('') }));
fs.writeFileSync(path.join(root, 'src/data/credits.json'), JSON.stringify(credits));
console.log(all.length, 'people,', real, 'with a real picture, tokens.webp', (fs.statSync(path.join(root, 'public/tokens.webp')).size / 1024).toFixed(0), 'KB');
