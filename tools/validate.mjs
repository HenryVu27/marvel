// Checks every data part against docs/DATA.md. Usage: node tools/validate.mjs [file ...]   (no args = all parts, with cross-file links)
import fs from 'node:fs'; import path from 'node:path';
const root = path.join(import.meta.dirname, '..'); const P = path.join(root, 'data/parts');
const args = process.argv.slice(2); const all = !args.length;
const files = all ? fs.readdirSync(P).filter(f => f.endsWith('.json')).map(f => path.join(P, f)) : args;
const roster = new Set(JSON.parse(fs.readFileSync(path.join(root, 'data/roster/character-ids.json'))));
const E = {
  side: 'hero villain antihero neutral force', origin: 'human tech magic mutant mutate alien god cosmic machine undead symbiote inhuman eternal demon animal',
  body: 'human robot beast skull energy rock bighead slime titan', build: 'slim normal broad giant',
  hair: 'none short crop slick spiky long flow bob ponytail mohawk curly afro braid bun wild fins', mask: 'none domino cowl full helmet visor hood faceplate halfmask',
  eyes: 'plain white glow slit goggles single bigwhite cross none',
  extras: 'horns antlers ramhorns crown halo headwings pointedears catears beard fullbeard moustache goatee stubble scar fangs tentacles antennae flames stars gem eyepatch headband collar spikes hoodup circuit scales fur smoke glasses facepaint chinlines earpiece hat tusks gills cracks lightning',
  pkind: 'realm galaxy system planet moon country city district site station region', motif: 'city jungle desert ice ocean ruins throne fortress forest fire crystal void machine farm school tower mountain gas ring swamp library prison island bridge mushroom',
  ustatus: 'alive destroyed merged unknown', medium: 'comics screen game animation', gkind: 'team species empire family agency school cult gang cosmic',
  rkind: 'weapon stone armor book machine artifact material', shape: 'hammer shield gem gauntlet book ring sword orb cube armor eye staff disc vial mask bracelets cloak rock machine axe serpent band casket flame',
  type: 'film series special short', fate: 'alive dead unknown varies' };
for (const k in E) E[k] = new Set(E[k].split(' '));
const hex = /^#[0-9a-fA-F]{6}$/; let errs = 0, warns = 0; const db = {}; let ctx = '';
const err = m => { errs++; console.log('ERROR', ctx, m); }; const warn = m => { warns++; if (all) console.log('warn ', ctx, m); };
const has = (o, ...k) => k.forEach(x => (o[x] === undefined || o[x] === '') && err('missing ' + x));
const len = (o, k, n) => o[k] && o[k].length > n && err(`${k} is ${o[k].length} chars, max ${n}`);
const en = (v, k, what = k) => v !== undefined && !E[k].has(v) && err(`${what} "${v}" not allowed`);
const col = (o, ...ks) => ks.forEach(k => o[k] != null && !hex.test(o[k]) && err(`${k} "${o[k]}" is not #rrggbb`));
const score = (o, k) => o[k] !== undefined && !(Number.isInteger(o[k]) && o[k] >= 1 && o[k] <= 100) && err(`${k} ${o[k]} not 1..100`);
function look(l) { if (!l) return err('missing look'); has(l, 'body', 'build', 'skin', 'hair', 'mask', 'eyes', 'suit', 'trim');
  en(l.body, 'body'); en(l.build, 'build'); en(l.hair, 'hair'); en(l.mask, 'mask'); en(l.eyes, 'eyes');
  (l.extras || []).forEach(x => en(x, 'extras')); (l.extras || []).length > 3 && err('more than 3 extras');
  col(l, 'skin', 'hairColor', 'maskColor', 'maskTrim', 'eyeColor', 'suit', 'trim', 'cape', 'extraColor');
  l.mask && l.mask !== 'none' && !l.maskColor && err('mask without maskColor'); l.hair && l.hair !== 'none' && !l.hairColor && err('hair without hairColor'); }
function power(o) { has(o, 'base', 'peak', 'why'); score(o, 'base'); score(o, 'peak'); o.peak < o.base && err('peak < base');
  if (o.peak > o.base) has(o, 'peakForm', 'whyPeak'); len(o, 'why', 110); len(o, 'whyPeak', 110); }
const K = {
  characters(o) { has(o, 'name', 'side', 'origin', 'home', 'world', 'groups', 'line', 'powers', 'grid', 'gridSource', 'first', 'wiki'); power(o); look(o.look);
    roster.has(o.id) || err('id not in roster'); en(o.side, 'side'); en(o.origin, 'origin'); len(o, 'line', 100); len(o, 'weak', 50);
    (!Array.isArray(o.grid) || o.grid.length !== 6 || o.grid.some(n => !(n >= 1 && n <= 7))) && err('bad grid');
    ['official', 'estimate'].includes(o.gridSource) || err('bad gridSource'); (o.powers || []).length > 4 && err('max 4 powers');
    (o.powers || []).forEach(p => p.split(' ').length > 2 && err(`power "${p}" over two words`)); o.first && !(o.first.year > 1935 && o.first.year < 2027) && err('bad first.year'); },
  places(o) { has(o, 'name', 'kind', 'parent', 'line', 'color', 'accent', 'motif'); en(o.kind, 'pkind', 'kind'); en(o.motif, 'motif'); len(o, 'line', 90); col(o, 'color', 'accent'); },
  universes(o) { has(o, 'name', 'number', 'line', 'twist', 'from', 'status', 'medium', 'fame', 'color', 'accent'); len(o, 'line', 100); len(o, 'twist', 60); en(o.status, 'ustatus', 'status'); en(o.medium, 'medium'); col(o, 'color', 'accent'); },
  groups(o) { has(o, 'name', 'kind', 'side', 'home', 'line', 'score', 'why', 'color', 'accent'); en(o.kind, 'gkind', 'kind'); en(o.side, 'side'); len(o, 'line', 100); len(o, 'why', 110); score(o, 'score'); col(o, 'color', 'accent'); },
  relics(o) { has(o, 'name', 'score', 'why', 'line', 'kind', 'shape', 'color', 'accent'); en(o.kind, 'rkind', 'kind'); en(o.shape, 'shape'); len(o, 'line', 100); len(o, 'why', 110); score(o, 'score'); col(o, 'color', 'accent'); },
  events(o) { has(o, 'name', 'year', 'line', 'stakes', 'world'); len(o, 'line', 120); (o.stakes >= 1 && o.stakes <= 9) || err('bad stakes'); },
  titles(o) { has(o, 'title', 'type', 'franchise', 'release', 'world', 'line', 'threat', 'cast'); en(o.type, 'type'); len(o, 'line', 100); len(o, 'spoiler', 140); /^\d{4}-\d\d-\d\d$/.test(o.release) || err('bad release'); },
  screen(o) { has(o, 'name', 'actor', 'world', 'titles', 'fate'); o.id.startsWith('mcu-') || err('id must start with mcu-'); power(o); look(o.look); en(o.fate, 'fate'); },
};
for (const f of files) { const kind = path.basename(f).split('.')[0]; if (!K[kind]) { console.log('ERROR unknown kind', f); errs++; continue; }
  let a; try { a = JSON.parse(fs.readFileSync(f)); } catch (e) { console.log('ERROR', f, e.message); errs++; continue; }
  db[kind] ??= new Map(); for (const o of a) { ctx = `${path.basename(f)} ${o.id}:`; if (!/^[a-z0-9][a-z0-9-]*$/.test(o.id || '')) err('bad id');
    if (db[kind].has(o.id)) err('duplicate id'); db[kind].set(o.id, o); K[kind](o);
    const s = JSON.stringify(o); if (/[\u2014\u2013]/.test(s.replace(/"wiki":"[^"]*"/, ''))) err('contains a dash character (use a comma or full stop)'); if (/\p{Extended_Pictographic}/u.test(s)) err('emoji'); } }
if (all) { const h = (k, i) => db[k]?.has(i); const pl = i => h('places', i) || h('universes', i);
  for (const o of db.characters?.values() || []) { ctx = `characters ${o.id}:`; pl(o.home) || warn(`home "${o.home}" unknown`); h('universes', o.world) || warn(`world "${o.world}" unknown`); o.groups.forEach(g => h('groups', g) || warn(`group "${g}" unknown`)); (o.rivals || []).forEach(r => h('characters', r) || warn(`rival "${r}" unknown`)); }
  for (const o of db.places?.values() || []) { ctx = `places ${o.id}:`; o.parent === 'root' || pl(o.parent) || warn(`parent "${o.parent}" unknown`); }
  for (const o of db.groups?.values() || []) { ctx = `groups ${o.id}:`; pl(o.home) || warn(`home "${o.home}" unknown`); }
  for (const o of db.relics?.values() || []) { ctx = `relics ${o.id}:`; o.keeper && !h('characters', o.keeper) && warn(`keeper "${o.keeper}" unknown`); o.home && !pl(o.home) && warn(`home "${o.home}" unknown`); }
  for (const o of db.events?.values() || []) { ctx = `events ${o.id}:`; [o.villain, ...(o.heroes || [])].filter(Boolean).forEach(c => h('characters', c) || warn(`character "${c}" unknown`)); h('universes', o.world) || warn(`world "${o.world}" unknown`); }
  for (const o of db.titles?.values() || []) { ctx = `titles ${o.id}:`; [o.villain, ...o.cast].filter(Boolean).forEach(c => h('screen', c) || warn(`cast "${c}" unknown`)); h('universes', o.world) || warn(`world "${o.world}" unknown`); }
  for (const o of db.screen?.values() || []) { ctx = `screen ${o.id}:`; o.titles.forEach(t => h('titles', t) || warn(`title "${t}" unknown`)); o.comic && !h('characters', o.comic) && warn(`comic "${o.comic}" unknown`); h('universes', o.world) || warn(`world "${o.world}" unknown`); }
  const missing = [...roster].filter(i => !h('characters', i)); if (missing.length) console.log('warn  not written yet:', missing.length, missing.slice(0, 40).join(' ')); }
console.log(Object.entries(db).map(([k, v]) => `${k} ${v.size}`).join(', '), `| errors ${errs}, warnings ${warns}`); process.exit(errs ? 1 : 0);
