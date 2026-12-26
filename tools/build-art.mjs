// Draws every portrait: public/p/<id>.svg for pages, public/tokens.webp (one sheet of round tokens) for the map.
import fs from 'node:fs'; import path from 'node:path'; import crypto from 'node:crypto'; import sharp from 'sharp'; import { Resvg } from '@resvg/resvg-js'; import { bust } from '../src/lib/portrait.mjs'; import { tierOf, TIERS } from '../src/lib/scale.mjs';
const root = path.join(import.meta.dirname, '..'), db = JSON.parse(fs.readFileSync(path.join(root, 'src/data/db.json'))); const out = path.join(root, 'public/p');
fs.rmSync(out, { recursive: true, force: true }); fs.mkdirSync(out, { recursive: true });
const all = [...db.characters, ...db.screen]; const S = 96, cols = 32;
for (const c of all) fs.writeFileSync(path.join(out, c.id + '.svg'), bust(c.look, { id: 'a' }));
const list = db.characters; const rows = Math.ceil(list.length / cols) || 1; const comp = [];
for (let i = 0; i < list.length; i++) { const c = list[i], t = TIERS[tierOf(c.base)];
  const inner = bust(c.look, { id: 'a' }).replace(/^<svg[^>]*>/, '<svg x="4" y="4" width="92" height="92" viewBox="4 2 92 92">');
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="${S}" height="${S}"><clipPath id="o"><circle cx="50" cy="50" r="46"/></clipPath><circle cx="50" cy="50" r="46" fill="${t.color}"/><g clip-path="url(#o)">${inner}</g><circle cx="50" cy="50" r="46" fill="none" stroke="#17120f" stroke-width="5"/></svg>`;
  comp.push({ input: new Resvg(svg).render().asPng(), left: (i % cols) * S, top: Math.floor(i / cols) * S }); }
await sharp({ create: { width: cols * S, height: rows * S, channels: 4, background: { r: 0, g: 0, b: 0, alpha: 0 } } }).composite(comp).webp({ quality: 82, alphaQuality: 80 }).toFile(path.join(root, 'public/tokens.webp'));
const v = crypto.createHash('md5').update(fs.readFileSync(path.join(root, 'public/tokens.webp'))).digest('hex').slice(0, 8);
fs.writeFileSync(path.join(root, 'src/data/art.json'), JSON.stringify({ v, S, cols, order: list.map((c) => c.id) }));
console.log(all.length, 'portraits, tokens.webp', (fs.statSync(path.join(root, 'public/tokens.webp')).size / 1024).toFixed(0), 'KB');
