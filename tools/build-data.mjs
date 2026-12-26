// Merges data/parts into src/data/db.json (pages) and public/atlas.json (map, search, versus).
// Also lays out the map: every place is a circle holding its places and people, scaled down as it nests.
import fs from 'node:fs'; import path from 'node:path'; import { packSiblings, packEnclose } from 'd3-hierarchy';
const root = path.join(import.meta.dirname, '..'), P = path.join(root, 'data/parts');
const read = (f) => JSON.parse(fs.readFileSync(f)); const kinds = {};
for (const f of fs.readdirSync(P).filter((f) => f.endsWith('.json')).sort()) (kinds[f.split('.')[0]] ??= []).push(...read(path.join(P, f)));
const fix = fs.existsSync(path.join(root, 'data/overrides.json')) ? read(path.join(root, 'data/overrides.json')) : {};
for (const k in fix) for (const id in fix[k]) { const o = (kinds[k] ||= []).find((o) => o.id === id); if (fix[k][id] === null) kinds[k] = kinds[k].filter((o) => o.id !== id); else if (o) Object.assign(o, fix[k][id]); else kinds[k].push({ id, ...fix[k][id] }); }
const { characters = [], places = [], universes = [], groups = [], relics = [], events = [], titles = [], screen = [] } = kinds;
const by = (a) => new Map(a.map((o) => [o.id, o])); const C = by(characters), PL = by(places), U = by(universes), G = by(groups), T = by(titles), S = by(screen);
const fameF = path.join(root, 'data/fame.json'), fame = fs.existsSync(fameF) ? read(fameF) : {};
for (const c of characters) { c.fame = fame[c.id] ?? 0; c.groups = c.groups.filter((g) => G.has(g)); c.rivals = (c.rivals || []).filter((r) => C.has(r)); if (!PL.has(c.home) && !U.has(c.home)) c.home = U.has(c.world) ? c.world : 'earth-616'; }
for (const s of screen) { if (s.comic && !C.has(s.comic)) s.comic = null; s.titles = s.titles.filter((t) => T.has(t)); }
for (const t of titles) t.cast = [...new Set([...t.cast, ...screen.filter((s) => s.titles.includes(t.id)).map((s) => s.id)])].filter((i) => S.has(i));
for (const g of groups) g.members = characters.filter((c) => c.groups.includes(g.id)).sort((a, b) => b.base - a.base).map((c) => c.id);
for (const p of [...places, ...universes]) p.people = characters.filter((c) => c.home === p.id).sort((a, b) => b.fame - a.fame || b.base - a.base).map((c) => c.id);
for (const c of characters) c.screen = screen.filter((s) => s.comic === c.id).map((s) => s.id);

// ---- layout
const kids = new Map(); const add = (p, n) => kids.set(p, [...(kids.get(p) || []), n]);
for (const p of places) add(p.parent === 'root' || (!PL.has(p.parent) && !U.has(p.parent)) ? 'root' : p.parent, p.id);
for (const c of characters) add(c.home, 'c:' + c.id);
const count = (id) => (kids.get(id) || []).reduce((n, k) => n + (k.startsWith('c:') ? 1 : count(k)), 0);
let seed = 7; const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
const nodes = []; const tokenR = (c) => 9 + 5 * Math.min(1, c.fame) + (c.base >= 70 ? 1.5 : 0);
// lay(id): children positions in local units where the node itself has radius 100
function lay(id, extra = []) {
  const items = [...(kids.get(id) || []).map((k) => k.startsWith('c:') ? { k, r: tokenR(C.get(k.slice(2))), c: 1 } : { k, r: Math.min(96, 17 + 6.2 * Math.sqrt(count(k))) }), ...extra];
  if (!items.length) return [];
  items.sort((a, b) => (a.c || 0) - (b.c || 0) || b.r - a.r);
  const pad = 2.4; const g = items.map((i) => ({ ...i, r: i.r + pad })); packSiblings(g); const e = packEnclose(g);
  const room = Math.max(e.r * 1.1, 26), up = e.r * 0.13; const k = 100 / (room + up);
  return g.map((i) => ({ k: i.k, x: (i.x - e.x) * k, y: (i.y - e.y + up * 0.8) * k, r: (i.r - pad) * k }));
}
const T_ = { p: 0, c: 1, u: 2, root: 3 };
function emit(key, parent, x, y, r) { const i = nodes.length; const isC = key.startsWith('c:');
  if (isC) { nodes.push([key.slice(2), T_.c, parent, +x.toFixed(2), +y.toFixed(2), +r.toFixed(2)]); return; }
  nodes.push([key, U.has(key) ? T_.u : T_.p, parent, +x.toFixed(2), +y.toFixed(2), +r.toFixed(2)]); for (const k of lay(key)) emit(k.k, i, k.x, k.y, k.r); }
nodes.push(['root', T_.root, -1, 0, 0, 100]);
{ // everything: universes in a cluster with the main one in the middle, the places outside existence around it
  const us = universes.map((u) => ({ k: u.id, r: u.id === 'earth-616' ? 330 : u.id === 'earth-199999' ? 150 : 26 + 11 * (u.fame || 1) + 3 * Math.sqrt(count(u.id)) }));
  us.sort((a, b) => b.r - a.r); const g = us.map((u) => ({ ...u, r: u.r + 9 })); if (g.length) { packSiblings(g); const cx = g[0].x, cy = g[0].y;
    const R = Math.max(...g.map((u) => Math.hypot(u.x - cx, u.y - cy) + u.r)); const outer = (kids.get('root') || []); const rest = outer.filter((o) => !['outside-everything', 'below-place'].includes(o));
    const all = g.map((u) => ({ k: u.k, x: u.x - cx, y: u.y - cy, r: u.r - 9 })); const rr = (id) => 52 + 11 * Math.sqrt(count(id));
    if (PL.has('outside-everything')) all.push({ k: 'outside-everything', x: 0, y: -R - 190, r: 120 }); if (PL.has('below-place')) all.push({ k: 'below-place', x: 0, y: R + 130, r: 80 });
    rest.sort((a, b) => count(b) - count(a)); rest.forEach((o, i) => { const side = i % 2 ? 1 : -1, n = Math.floor(i / 2), a = -Math.PI / 2 + side * (0.36 + n * 0.3); const q = R + 40 + rr(o); all.push({ k: o, x: Math.cos(a) * q, y: Math.sin(a) * q, r: rr(o) }); });
    const M = Math.max(...all.map((o) => Math.hypot(o.x, o.y) + o.r)); for (const o of all) emit(o.k, 0, (o.x / M) * 100, (o.y / M) * 100, (o.r / M) * 100); } }

const db = { characters, places, universes, groups, relics, events, titles, screen };
const sid = (o) => ({ id: o.id, n: o.name });
const slim = { nodes,
  c: Object.fromEntries(characters.map((c) => [c.id, [c.name, c.base, c.peak, c.side[0] === 'a' ? 'x' : c.side[0], c.line, c.why, c.real || '', c.peakForm || '', c.whyPeak || '', c.look.suit, c.origin, c.world]])),
  s: Object.fromEntries(screen.map((s) => [s.id, [s.name, s.base, s.peak, s.fateSpoiler ? '' : s.fate, s.why, s.peakForm || '', s.whyPeak || '', s.comic || '', s.actor, s.world]])),
  p: Object.fromEntries([...places, ...universes].map((p) => [p.id, [p.name, p.kind || 'universe', p.color, p.accent, p.motif || '', p.line, p.number || '']])),
  g: groups.map((g) => [g.id, g.name]), t: titles.map((t) => [t.id, t.title]) };
fs.mkdirSync(path.join(root, 'src/data'), { recursive: true }); fs.writeFileSync(path.join(root, 'src/data/db.json'), JSON.stringify(db));
fs.writeFileSync(path.join(root, 'public/atlas.json'), JSON.stringify(slim));
console.log(Object.entries(db).map(([k, v]) => `${k} ${v.length}`).join(', '), '| map nodes', nodes.length, '| atlas.json', (JSON.stringify(slim).length / 1024).toFixed(0) + ' KB');
