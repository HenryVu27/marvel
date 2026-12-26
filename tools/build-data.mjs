// Merges data/parts into src/data/db.json (pages) and public/atlas.json (map, search, versus).
// Also lays out the map: every place is a circle holding its places and people, scaled down as it nests.
import fs from 'node:fs'; import path from 'node:path'; import { packSiblings, packEnclose } from 'd3-hierarchy';
const root = path.join(import.meta.dirname, '..'), P = path.join(root, 'data/parts');
const read = (f) => JSON.parse(fs.readFileSync(f)); const kinds = {};
for (const f of fs.readdirSync(P).filter((f) => f.endsWith('.json')).sort()) (kinds[f.split('.')[0]] ??= []).push(...read(path.join(P, f)));
const fix = fs.existsSync(path.join(root, 'data/overrides.json')) ? read(path.join(root, 'data/overrides.json')) : {};
for (const k in fix) for (const id in fix[k]) { const o = (kinds[k] ||= []).find((o) => o.id === id); if (fix[k][id] === null) kinds[k] = kinds[k].filter((o) => o.id !== id); else if (o) Object.assign(o, fix[k][id]); else kinds[k].push({ id, ...fix[k][id] }); }
for (const [g, out] of Object.entries({ 'x-men': ['apocalypse', 'exodus', 'legion'] })) for (const c of kinds.characters) if (out.includes(c.id)) c.groups = c.groups.filter((x) => x !== g);
for (const id of ['blue-marvel', 'america-chavez', 'monica-rambeau', 'black-panther', 'captain-marvel']) kinds.characters.find((c) => c.id === id)?.groups.push('ultimates-616');
const { characters = [], places = [], universes = [], groups = [], relics = [], events = [], titles = [], screen = [] } = kinds;
const by = (a) => new Map(a.map((o) => [o.id, o])); const C = by(characters), PL = by(places), U = by(universes), G = by(groups), T = by(titles), S = by(screen);
const fameF = path.join(root, 'data/fame.json'), fame = fs.existsSync(fameF) ? read(fameF) : {};
for (const c of characters) { c.fame = fame[c.id] ?? 0; c.groups = c.groups.filter((g) => G.has(g)); c.rivals = (c.rivals || []).filter((r) => C.has(r)); if (!PL.has(c.home) && !U.has(c.home)) c.home = U.has(c.world) ? c.world : 'earth-616'; }
for (const s of screen) { if (s.comic && !C.has(s.comic)) s.comic = null; s.titles = s.titles.filter((t) => T.has(t)); }
for (const t of titles) t.cast = [...new Set([...t.cast, ...screen.filter((s) => s.titles.includes(t.id)).map((s) => s.id)])].filter((i) => S.has(i));
for (const g of groups) g.members = characters.filter((c) => c.groups.includes(g.id)).sort((a, b) => b.base - a.base).map((c) => c.id);
for (const p of [...places, ...universes]) p.people = characters.filter((c) => c.home === p.id).sort((a, b) => b.fame - a.fame || b.base - a.base).map((c) => c.id);
for (const c of characters) c.screen = screen.filter((s) => s.comic === c.id).map((s) => s.id);

// ---- powers: every power name belongs to one kind, which has an icon and a plain line (data/powers.txt)
const rows = (f) => fs.readFileSync(path.join(root, 'data', f), 'utf8').split('\n').filter((l) => l.trim() && l[0] !== '#');
const powers = rows('powers.txt').map((l) => l.split('|').map((x) => x.trim())).map(([id, name, line, icon, all]) => ({ id, name, line, icon, all: all.split(';').map((x) => x.trim()) })); const kindOf = new Map(powers.flatMap((k) => k.all.map((p) => [p, k.id])));
const film = new Map(rows('screen-powers.txt').map((l) => { const i = l.indexOf(':'); return ['mcu-' + l.slice(0, i).trim(), l.slice(i + 1).split(',').map((x) => x.trim())]; })); for (const id of film.keys()) if (!S.has(id)) throw new Error('screen-powers.txt: no such character ' + id);
const sort = (list) => { const m = new Map(); for (const p of list) { const k = kindOf.get(p); if (!k) throw new Error(`data/powers.txt: "${p}" has no kind`); m.set(k, m.has(k) ? `${m.get(k)}, ${p[0].toLowerCase()}${p.slice(1)}` : p); } return [...m]; };
for (const c of characters) c.kinds = sort(c.powers); for (const s of screen) s.kinds = sort(film.get(s.id) || C.get(s.comic)?.powers || []);
{ const set = read(path.join(root, 'node_modules/@iconify-json/game-icons/icons.json')).icons; fs.writeFileSync(path.join(root, 'public/powers.svg'), `<svg xmlns="http://www.w3.org/2000/svg">${powers.map((k) => { if (!set[k.icon]) throw new Error('no icon ' + k.icon); return `<symbol id="pw-${k.id}" viewBox="0 0 512 512">${set[k.icon].body}</symbol>`; }).join('')}</svg>`); }

// ---- layout
const kids = new Map(); const add = (p, n) => kids.set(p, [...(kids.get(p) || []), n]);
for (const p of places) add(p.parent === 'root' || (!PL.has(p.parent) && !U.has(p.parent)) ? 'root' : p.parent, p.id);
for (const c of characters) add(c.home, 'c:' + c.id);
// film worlds: the MCU gets four rooms, worked out from where the comics version lives; other film worlds hold their people directly
const top = (id) => { let p = PL.get(id), last = id; while (p) { if (['earth', 'ten-realms', 'yggdrasil', 'asgard'].includes(p.id)) return p.id === 'earth' ? 'earth' : 'asgard'; last = p.parent; if (p.kind === 'galaxy' || p.kind === 'planet' || p.kind === 'station') return 'space'; p = PL.get(p.parent); } return last === 'earth-616' || last === 'root' ? 'beyond' : 'earth'; };
const ROOMS = [['mcu-earth', 'Earth on screen', 'planet', '#39b8f0', '#1f7a4a', 'city', 'Everyone the films keep on the ground.'], ['mcu-asgard', 'Asgard on screen', 'realm', '#ffd400', '#c9862a', 'throne', 'Gods, giants and one very tired bridge.'], ['mcu-space', 'Space on screen', 'galaxy', '#7a4be0', '#f04e98', 'ring', 'Guardians, Kree and people who own ships.'], ['mcu-beyond', 'Magic and beyond', 'realm', '#1f9e8f', '#ffd400', 'crystal', 'Sorcerers, time cops and gods of stories.']];
for (const [id, name, kind, color, accent, motif, line] of ROOMS) { const o = { id, name, kind, parent: 'earth-199999', color, accent, motif, line, groups: [], people: [], screenRoom: true }; places.push(o); PL.set(id, o); add('earth-199999', id); }
for (const s of screen) { if (s.spoiler) continue; const w = U.has(s.world) ? s.world : 'earth-199999'; s.home = w !== 'earth-199999' ? w : 'mcu-' + (s.comic ? top(C.get(s.comic).home) : 'earth'); add(s.home, 's:' + s.id); }
const isP = (k) => k[1] === ':'; const count = (id) => (kids.get(id) || []).reduce((n, k) => n + (isP(k) ? 1 : count(k)), 0);
let seed = 7; const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
const nodes = []; const tokenR = (c) => 9 + 5 * Math.min(1, c.fame) + (c.base >= 70 ? 1.5 : 0);
// lay(id): children positions in local units where the node itself has radius 100
function lay(id, extra = []) {
  const items = [...(kids.get(id) || []).map((k) => isP(k) ? { k, r: tokenR(k[0] === 'c' ? C.get(k.slice(2)) : { fame: C.get(S.get(k.slice(2)).comic)?.fame || 0, base: S.get(k.slice(2)).base }), c: 1 } : { k, r: Math.min(96, 17 + 6.2 * Math.sqrt(count(k))) }), ...extra];
  if (!items.length) return [];
  items.sort((a, b) => (a.c || 0) - (b.c || 0) || b.r - a.r);
  const pad = 2.4; const g = items.map((i) => ({ ...i, r: i.r + pad })); packSiblings(g); const e = packEnclose(g);
  const room = Math.max(e.r * 1.05, 24), up = e.r * 0.1; const k = 100 / (room + up);
  return g.map((i) => ({ k: i.k, x: (i.x - e.x) * k, y: (i.y - e.y + up * 0.8) * k, r: (i.r - pad) * k }));
}
const T_ = { p: 0, c: 1, u: 2, root: 3 };
function emit(key, parent, x, y, r) { const i = nodes.length; const isC = isP(key);
  if (isC) { nodes.push([key.slice(2), key[0] === 's' ? 4 : T_.c, parent, +x.toFixed(2), +y.toFixed(2), +r.toFixed(2)]); return; }
  nodes.push([key, U.has(key) ? T_.u : T_.p, parent, +x.toFixed(2), +y.toFixed(2), +r.toFixed(2)]); for (const k of lay(key)) emit(k.k, i, k.x, k.y, k.r); }
// A universe wears one face and one colour family: comics blue, films red, animation green, games orange.
const FACE = { 'earth-616': 'spider-man', 'earth-199999': 'mcu-iron-man', 'earth-1610': 'maker', 'earth-6160': 'iron-lad', 'earth-295': 'apocalypse', 'earth-811': 'sentinels', 'earth-712': 'squadron-supreme-hyperion', 'earth-2149': 'simon-garth', 'earth-928': 'spider-man-2099', 'earth-691': 'starhawk', 'earth-982': 'arana', 'earth-1602': 'black-widow', 'earth-9997': 'machine-man', 'earth-58163': 'scarlet-witch', 'earth-807128': 'wolverine', 'battleworld-2015': 'doctor-doom', 'counter-earth': 'high-evolutionary', 'earth-4935': 'cable', 'earth-1191': 'bishop', 'earth-31916': 'squadron-supreme-hyperion', 'earth-2301': 'iron-man', 'earth-200111': 'punisher', 'earth-20051': 'hulk', 'earth-1298': 'havok', 'earth-148611': 'star-brand', 'earth-7642': 'watcher-uatu', 'earth-833': 'captain-britain', 'earth-82111': 'peggy-carter', 'earth-838': 'mcu-professor-x-fox', 'earth-617': 'mcu-doctor-strange', 'earth-89521': 'mcu-scarlet-witch', 'earth-15866': 'thing', 'earth-701306': 'daredevil', 'earth-121347': 'ghost-rider', 'earth-400005': 'hulk', 'earth-400083': 'hulk', 'earth-42': 'prowler', 'earth-92131': 'gambit', 'earth-8096': 'ultron', 'earth-12041': 'spider-man', 'earth-26496': 'spider-man', 'earth-11052': 'x-23', 'earth-6799': 'spider-man', 'earth-1048': 'miles-morales', 'earth-30847': 'magneto', 'earth-6109': 'captain-america', 'marvel-rivals': 'doctor-doom', 'earth-9200': 'hulk', 'battlerealm': 'collector', 'earth-58732': 'punisher', 'earth-9602': 'wolverine', 'earth-8101': 'man-ape', 'earth-21798': 'squadron-supreme-hyperion', 'earth-1218': '', 'earth-121698': 'mcu-human-torch-f4-2005', 'earth-9591': 'phil-coulson' };
const FAM = { comics: ['#3aa0f0', '#5a78f0', '#38bdf8', '#7a8cff', '#2f86d6', '#6cc3ff'], screen: ['#f4433c', '#f0567a', '#e8362f', '#ff6f61', '#d9304f'], animation: ['#35c08a', '#58cf6a', '#1fae8a', '#8bd450'], game: ['#ff8a1a', '#ffa62e', '#ff7043'] };
universes.forEach((u, i) => { if (!['earth-616', 'earth-199999'].includes(u.id)) { const f = FAM[u.medium]; u.color = f[(i * 7) % f.length]; u.accent = '#17120f'; } const f = u.face || FACE[u.id] || u.people[0] || screen.find((s) => s.world === u.id)?.id; u.face = C.has(f) || S.has(f) ? f : null; });
nodes.push(['root', T_.root, -1, 0, 0, 100]);
// Everything: comics around the main universe on one side, screens around the films on the other, the places outside it all on the rim.
function everything(tall) {
  const put = [], free = (x, y, r) => put.every((o) => Math.hypot(o.x - x, o.y - y) > o.r + r + 9); const S_ = (x, y) => tall ? [y, x] : [x, y]; const ax = tall ? 0.8 : 1.3;
  const near = (k, r, x0, y0, sx = ax, ok = () => true) => { for (let i = 0; i < 9000; i++) { const a = i * 2.399963, d = 5.2 * Math.sqrt(i), x = x0 + Math.cos(a) * d * sx, y = y0 + (Math.sin(a) * d) / sx; if (free(x, y, r) && ok(x, y)) { put.push({ k, x, y, r }); return; } } };
  const A = { comics: S_(-330, 0), screen: S_(400, -30), animation: S_(520, 200), game: S_(60, 330) }; if (tall) { A.game = [330, -40]; A.animation = [-180, 560]; }
  put.push({ k: 'earth-616', x: A.comics[0], y: A.comics[1], r: 300 }, { k: 'earth-199999', x: A.screen[0], y: A.screen[1], r: 230 });
  const rest = universes.filter((u) => !['earth-616', 'earth-199999'].includes(u.id) && !u.spoiler).map((u) => ({ u, r: 30 + 9 * u.fame + 2.5 * Math.sqrt(count(u.id)) })).sort((a, b) => b.r - a.r);
  for (const { u, r } of rest) near(u.id, r, ...A[u.medium]);
  const outer = kids.get('root') || [], rr = (id) => 50 + 9 * Math.sqrt(count(id)); let x0 = Math.min(...put.map((o) => o.x - o.r)), x1 = Math.max(...put.map((o) => o.x + o.r)), y0 = Math.min(...put.map((o) => o.y - o.r)), y1 = Math.max(...put.map((o) => o.y + o.r)); const mx = (x0 + x1) / 2, my = (y0 + y1) / 2;
  const rim = outer.filter((o) => !['outside-everything', 'below-place'].includes(o)).sort((a, b) => count(b) - count(a)); const push = (k, r, a) => { for (let q = 0.5; q < 3; q += 0.01) { const x = mx + (Math.cos(a) * (x1 - x0) * q) / 2, y = my + (Math.sin(a) * (y1 - y0) * q) / 2; if (free(x, y, r + 12)) { put.push({ k, x, y, r }); return; } } };
  if (outer.includes('outside-everything')) push('outside-everything', 105, -Math.PI / 2); if (outer.includes('below-place')) push('below-place', 62, Math.PI / 2 + 0.1);
  const ang = tall ? [-2.2, -0.95, 2.2, 0.95, -2.75, -0.4, 2.75, 0.4] : [-2.35, -0.8, 2.35, 0.8, -1.95, -1.2, 1.95, 1.15, 2.7, 0.45]; rim.forEach((k, i) => push(k, rr(k), ang[i % ang.length]));
  x0 = Math.min(...put.map((o) => o.x - o.r)); x1 = Math.max(...put.map((o) => o.x + o.r)); y0 = Math.min(...put.map((o) => o.y - o.r)); y1 = Math.max(...put.map((o) => o.y + o.r)); const M = Math.max(x1 - x0, y1 - y0) / 200; for (const o of put) { o.x = (o.x - (x0 + x1) / 2) / M; o.y = (o.y - (y0 + y1) / 2) / M; o.r /= M; }
  return { put, box: [(x1 - x0) / M / 2, (y1 - y0) / M / 2] }; }
const wide = everything(false), tall = everything(true); for (const o of wide.put) emit(o.k, 0, o.x, o.y, o.r);

const db = { characters, places, universes, groups, relics, events, titles, screen, powers: powers.map(({ all, icon, ...k }) => k) };
const sid = (o) => ({ id: o.id, n: o.name });
const seen = new Set(nodes.map((n) => n[0]));
const slim = { nodes, box: wide.box, tall: Object.fromEntries(tall.put.map((o) => [o.k, [+o.x.toFixed(2), +o.y.toFixed(2), +o.r.toFixed(2)]])), tallBox: tall.box, face: Object.fromEntries(universes.filter((u) => !u.spoiler).map((u) => [u.id, u.face])),
  c: Object.fromEntries(characters.map((c) => [c.id, [c.name, c.base, c.peak, c.side[0] === 'a' ? 'x' : c.side[0], c.line, c.why, c.real || '', c.peakForm || '', c.whyPeak || '', c.look.suit, c.origin, c.world, c.kinds]])),
  s: Object.fromEntries(screen.filter((s) => !s.spoiler).map((s) => [s.id, [s.name, s.base, s.spoilerPeak ? s.base : s.peak, s.fateSpoiler ? '' : s.fate, s.why, s.spoilerPeak ? '' : s.peakForm || '', s.spoilerPeak ? '' : s.whyPeak || '', s.comic || '', s.actor, s.world, s.kinds]])),
  p: Object.fromEntries([...places, ...universes].filter((p) => !p.spoiler).map((p) => [p.id, [p.name, p.kind || 'universe', p.color, p.accent, p.motif || '', p.line, p.number || '']])),
  g: groups.map((g) => [g.id, g.name]), t: titles.map((t) => [t.id, t.title]), k: Object.fromEntries(powers.map((k) => [k.id, k.name])) };
fs.mkdirSync(path.join(root, 'src/data'), { recursive: true }); fs.writeFileSync(path.join(root, 'src/data/db.json'), JSON.stringify(db));
fs.writeFileSync(path.join(root, 'public/atlas.json'), JSON.stringify(slim));
console.log(Object.entries(db).map(([k, v]) => `${k} ${v.length}`).join(', '), '| map nodes', nodes.length, '| atlas.json', (JSON.stringify(slim).length / 1024).toFixed(0) + ' KB');
