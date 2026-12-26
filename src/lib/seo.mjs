// What search engines and AI answers read: schema.org data, breadcrumbs, and names that stay unique across pages.
import { SITE } from '../site.mjs'; import { cast, shown, S, U, K, href } from './db.mjs';
export const abs = (p) => new URL(p, SITE.url).href;
const HUB = { c: ['Power', '/'], mcu: ['Movies', '/mcu'], versus: ['Versus', '/versus'], w: ['Worlds', '/worlds'], g: ['Teams', '/groups'], powers: ['Powers', '/powers'] };
export const crumbs = (path, name) => { if (path === '/') return null; const [a, b] = path.slice(1).split('/'); const hub = b && HUB[a]; const l = [[SITE.name, '/'], ...(hub && hub[1] !== '/' ? [hub] : []), [name, path]]; return { '@type': 'BreadcrumbList', itemListElement: l.map(([n, p], i) => ({ '@type': 'ListItem', position: i + 1, name: n, item: abs(p) })) }; };
export const site = { '@type': 'WebSite', '@id': `${SITE.url}/#website`, name: SITE.name, url: SITE.url, description: SITE.desc, inLanguage: 'en' };
export const list = (name, items) => ({ '@type': 'ItemList', name, numberOfItems: items.length, itemListOrder: 'https://schema.org/ItemListOrderDescending', itemListElement: items.map((o, i) => ({ '@type': 'ListItem', position: i + 1, name: o.name, url: abs(href(o)) })) });
export const wiki = (t) => t ? `https://en.wikipedia.org/wiki/${encodeURIComponent(t.replaceAll(' ', '_'))}` : undefined;
// Two film versions can share a name (there are three Aunt Mays): those add who plays them.
// If one actor plays both, the world is added instead.
const n = new Map(), tally = (k) => n.set(k, (n.get(k) || 0) + 1); for (const s of cast) { tally(s.name); tally(`${s.name}|${s.actor}`); }
export const filmName = (o) => n.get(o.name) > 1 ? `${o.name} (${o.actor && n.get(`${o.name}|${o.actor}`) === 1 ? o.actor : U.get(o.world)?.name || o.world})` : o.name;
export const and = (l) => l.length < 2 ? l.join('') : `${l.slice(0, -1).join(', ')} and ${l.at(-1)}`;
// A sentence or two, never cut mid-word.
export const fit = (parts, max = 158) => { let s = ''; for (const p of parts.filter(Boolean)) { const t = s ? `${s} ${p}` : p; if (s && t.length > max) break; s = t; } return s; };
