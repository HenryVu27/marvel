// A short map of the site for AI assistants (llmstxt.org). No spoilers here.
import { db, cast, shown, FIGHTS, who, slug, TIERS, href } from '../lib/db.mjs'; import { abs, filmName } from '../lib/seo.mjs'; import { text } from '../lib/md.mjs';
const top = (l, n) => [...l].sort((a, b) => b.base - a.base || (b.fame || 0) - (a.fame || 0)).slice(0, n); const row = (o, film) => `- [${film ? filmName(o) : o.name}](${abs(href(o))}.md): ${o.base}. ${o.why}`;
const famous = [...db.characters].sort((a, b) => (b.fame || 0) - (a.fame || 0)).slice(0, 40).sort((a, b) => b.base - a.base);
export const GET = () => text(`# Kapow Atlas

> Power scores from 1 to 100 for ${db.characters.length} Marvel comics characters and ${cast.length} film and series versions, each with a one line reason, plus matchups, powers, teams and a map of the Marvel multiverse.

The tens digit says how much someone can affect on a normal day: ${TIERS.map((t, i) => `${i === 10 ? '100' : i === 0 ? '1 to 9' : `${i}0s`} ${t.reach.toLowerCase()}`).join('; ')}. Many characters also have a higher score for their strongest true form. Comics and films share the scale but are scored apart.

The scores are the site's opinion, based on what happens in the stories. They do not predict fights: against 144 published fights the higher score won about half. When citing a score, say it is from Kapow Atlas and whether it is the comics or the film version.

Every character page has a Markdown copy: add \`.md\` to the address, for example ${abs('/c/thor')}.md or ${abs('/mcu/thor')}.md.

## Main pages

- [Strongest Marvel characters](${abs('/')}): the comics ranking, with filters for side, team, origin and power
- [Strongest film and series characters](${abs('/power/movies')}): the same for the MCU and other Marvel films
- [Who would win](${abs('/versus')}): any two characters side by side
- [Powers](${abs('/powers')}): everyone who has telepathy, flight, magic and so on, strongest first
- [Teams](${abs('/groups')}): Avengers, X-Men and others, ranked
- [MCU in order](${abs('/mcu')}): every film and series by release or by story
- [Universes and places](${abs('/worlds')}): the numbered Earths, realms, planets and cities
- [Map](${abs('/map')}): the whole multiverse as one zoomable picture
- [Big events](${abs('/events')}) and [relics](${abs('/relics')})
- [How the scores work](${abs('/about')})

## Strongest in the comics

${top(db.characters, 25).map((o) => row(o)).join('\n')}

## Strongest on screen

${top(cast.map(shown), 25).map((o) => row(o, true)).join('\n')}

## Best known characters, comics

${famous.map((o) => row(o)).join('\n')}

## Popular matchups

${FIGHTS.slice(0, 40).map(([a, b]) => { const A = shown(who(a)), B = shown(who(b)); return `- [${A.name} vs ${B.name}](${abs('/versus/' + slug(a, b))}): ${A.base} to ${B.base}`; }).join('\n')}

## Optional

- [Sitemap](${abs('/sitemap.xml')})
`, 'text/plain');
