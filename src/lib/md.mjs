// Plain Markdown copy of a character page, for AI assistants. Never carries a spoiler: people pass through shown() first.
import { C, S, G, T, U, SIDE, ORIGIN, TIERS, tierOf, shown, href, who, RANK, db } from './db.mjs'; import { abs, wiki, filmName } from './seo.mjs';
const link = (o) => `[${o.name}](${abs(href(o))})`;
export function person(raw, film = false) {
  const o = shown(raw), t = TIERS[tierOf(o.base)], out = [`# ${film ? filmName(o) : o.name}`, '']; const add = (k, v) => v && out.push(`- ${k}: ${v}`);
  if (o.line) out.push(o.line, '');
  add('Power score', `${o.base} of 100 (${t.name}: ${t.reach.toLowerCase()}), ${film ? 'film and series version' : 'comics version, main universe unless noted'}`); add('Why', o.why);
  if (o.peak > o.base) { add('Highest score', `${o.peak} as ${o.peakForm}`); add('Why the highest', o.whyPeak); }
  if (!film) add('Rank', `${RANK.get(o.id)} of ${db.characters.length} in the comics ranking`);
  add('Powers', o.kinds.map((k) => k[1]).join(', ')); add('Weak spot', o.weak); if (o.real !== o.name) add('Real name', o.real); add('Side', SIDE[o.side]); add('Origin', ORIGIN[o.origin]); if (film) add('Played by', o.actor); if (film && U.has(o.world)) add('World', U.get(o.world).name);
  if (o.first) add('First seen in', `${o.first.issue}, ${o.first.year}`); if (o.groups?.length) add('Teams', o.groups.map((g) => link(G.get(g))).join(', ')); if (o.rivals?.length) add('Rivals', o.rivals.map(who).filter(Boolean).map(link).join(', '));
  if (film) { add('Seen in', o.titles.map((i) => T.get(i)).filter((x) => x && !(x.hidden || []).includes(o.id)).map((x) => `${x.title} (${x.release.slice(0, 4)})`).join(', ')); if (C.has(o.comic)) add('In the comics', `${link(C.get(o.comic))}, ${C.get(o.comic).base} of 100`); }
  else { const s = (o.screen || []).map((i) => S.get(i)).filter((x) => x && !x.spoiler).map(shown); if (s.length) add('On screen', s.map((x) => `${link(x)}, ${x.base} of 100`).join('; ')); if (o.wiki) add('Wikipedia', wiki(o.wiki)); }
  return out.concat('', `Source: ${abs(href(o))}. Scores are Kapow Atlas's opinion, from what happens in the stories. Unofficial fan site, not connected to Marvel or Disney.`, '').join('\n');
}
export const text = (s, type = 'text/markdown') => new Response(s, { headers: { 'content-type': `${type}; charset=utf-8` } });
