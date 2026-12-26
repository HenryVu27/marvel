// Pictures. For everyone: public/p/<id>.webp (face, 184 px) and <id>-l.webp (larger square), plus one sheet of round tokens for the map.
// Uses the downloaded picture when there is one (data/raw/pics.json, crop from data/crops.json), otherwise a plate with the initials.
// PLAIN=1 node tools/build-art.mjs builds the whole site with plates only (after a takedown request).
// data/crops.json: id -> [centre x, centre y, size], all as a share of the picture's width; null means do not use that picture.
import fs from 'node:fs'; import path from 'node:path'; import crypto from 'node:crypto'; import sharp from 'sharp'; import { Resvg } from '@resvg/resvg-js'; 
const root = path.join(import.meta.dirname, '..'), read = (f, d) => (fs.existsSync(path.join(root, f)) ? JSON.parse(fs.readFileSync(path.join(root, f))) : d);
const db = read('src/data/db.json'), pics = process.env.PLAIN ? {} : read('data/raw/pics.json', {}), crops = read('data/crops.json', {}); const out = path.join(root, 'public/p'), only = process.argv.slice(2);
if (!only.length) fs.rmSync(out, { recursive: true, force: true }); fs.mkdirSync(out, { recursive: true }); const S = 80, cols = 40, F = 184, L = 360;
const more = process.env.PLAIN ? {} : read('data/raw/more.json', {}); // group shots, actor photos and other sources (tools/fetch_more.py)
const found = (id) => { const p = more[id] || pics[id]; return p && crops[id] !== null && fs.existsSync(path.join(root, 'data/img', p.local)) ? { p, crop: crops[id] } : null; };
const picture = (c) => (more[c.id]?.kind === 'actor' && c.comic && found(c.comic)) || found(c.id) || (c.comic && found(c.comic)); // on screen: a still, then the comics picture, then the actor
const all = [...db.characters, ...db.screen.filter((s) => !s.spoiler)], credits = {}, tiles = new Array(all.length); let real = 0;
const ring = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="${S}" height="${S}"><circle cx="50" cy="50" r="43.5" fill="none" stroke="#fff" stroke-width="6"/><circle cx="50" cy="50" r="47" fill="none" stroke="#111" stroke-width="4.5"/></svg>`);
const plate = (name) => { const w = name.replace(/^The /, '').split(/[\s-]+/).filter((x) => x && !/^(of|the|and|at|a)$/i.test(x)), t = (w.length > 1 ? w.slice(0, 3).map((x) => x[0]).join('') : w[0].slice(0, 2)).toUpperCase(), size = t.length > 2 ? 36 : 44; return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect width="100" height="100" fill="#dfe5ef"/><text x="50" y="${50 + size * 0.36}" font-family="Anton" font-size="${size}" text-anchor="middle" fill="#111">${t}</text></svg>`; };
const disc = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="${S}" height="${S}"><circle cx="50" cy="50" r="46"/></svg>`);
async function one(c, i) { const hit = picture(c), p = hit?.p, src = p && path.join(root, 'data/img', p.local), crop = hit?.crop; let face;
  if (src) { try {
    const base = sharp(src, { failOn: 'none' }).rotate().flatten({ background: '#ffffff' }).toColourspace('srgb'); const { data, info } = await base.png().toBuffer({ resolveWithObject: true }); const { width: w, height: h } = info; const m = Math.min(w, h);
    const [x, y, z, cap] = crop || [0.5, Math.min(0.32, (0.5 * h) / w), 0.56]; let s = Math.round(Math.min(z * w * 1.12, m)); const clamp = (v, a) => Math.max(0, Math.min(a, Math.round(v)));
    const box = { left: clamp(x * w - s / 2, w - s), top: clamp(y * w - s / 2, h - s), width: s, height: s }; face = await sharp(data).extract(box).resize(F, F, { kernel: 'lanczos3' }).png().toBuffer();
    const b = Math.round(Math.min(m, cap ? cap * w : Math.max(s * 1.9, m * 0.86))); await sharp(data).extract({ left: clamp(x * w - b / 2, w - b), top: clamp(y * w - b * 0.36, h - b), width: b, height: b }).resize(Math.min(L, Math.max(b, 300))).webp({ quality: 80 }).toFile(path.join(out, c.id + '-l.webp'));
    credits[c.id] = [p.file, p.page, p.kind || '']; real++; } catch (e) { console.log('bad picture', c.id, e.message); face = null; } }
  if (!face) { const svg = plate(c.name); const draw = (n) => new Resvg(svg, { fitTo: { mode: 'width', value: n }, font: { loadSystemFonts: false, fontFiles: [path.join(root, 'tools/fonts/anton.ttf')] } }).render().asPng(); face = draw(F); await sharp(draw(L)).webp({ quality: 84 }).toFile(path.join(out, c.id + '-l.webp')); }
  await sharp(face).webp({ quality: 78 }).toFile(path.join(out, c.id + '.webp'));
  tiles[i] = await sharp({ create: { width: S, height: S, channels: 4, background: '#fff' } }).composite([{ input: await sharp(face).resize(S - 8, S - 8).png().toBuffer(), left: 4, top: 4 }, { input: ring }, { input: disc, blend: 'dest-in' }]).png().toBuffer(); }
if (only.length) { for (const id of only) await one(all.find((c) => c.id === id), 0); process.exit(); }
for (let i = 0; i < all.length; i += 8) await Promise.all(all.slice(i, i + 8).map((c, k) => one(c, i + k)));
await sharp({ create: { width: cols * S, height: Math.ceil(all.length / cols) * S, channels: 4, background: { r: 0, g: 0, b: 0, alpha: 0 } } }).composite(tiles.map((input, i) => ({ input, left: (i % cols) * S, top: Math.floor(i / cols) * S }))).webp({ quality: 76, alphaQuality: 80 }).toFile(path.join(root, 'public/tokens.webp'));
const v = crypto.createHash('md5').update(fs.readFileSync(path.join(root, 'public/tokens.webp'))).digest('hex').slice(0, 8);
fs.writeFileSync(path.join(root, 'src/data/art.json'), JSON.stringify({ v, S, cols, order: all.map((c) => c.id), real: all.map((c) => (credits[c.id] ? 1 : 0)).join('') }));
fs.writeFileSync(path.join(root, 'src/data/credits.json'), JSON.stringify(credits));
console.log('plates:', all.filter((c) => !credits[c.id]).map((c) => c.id).join(' ')); console.log(all.length, 'people,', real, 'with a real picture, tokens.webp', (fs.statSync(path.join(root, 'public/tokens.webp')).size / 1024).toFixed(0), 'KB');
