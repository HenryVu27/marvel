# Kapow Atlas (name chosen by Henry, 2026-12-25; address kapowatlas.com)

Marvel multiverse map with power scores. Astro static site, Cloudflare Workers assets. Public repo: github.com/HenryVu27/marvel.

Design style: four-colour-comic (own style, spec in docs/DESIGN.md). Do not mix in the hairline or academic styles.

## Commands
- `npm run data` validates and merges `data/parts` + `data/overrides.json` into `src/data/db.json` and `public/atlas.json`
- `npm run art` builds `public/p/*.webp` and the map's token sheet; `PLAIN=1 npm run art` uses initials only (after a takedown request)
- `npm run og` share images, with the real pictures
- `npm run dev` on port 4410; `npm run build` does everything

## Pages
- `/` is the power ranking (Henry, 2026-12-26: it must be the first page). The map is `/map`. `/power` redirects to `/`.
- Every character shows power icons: `data/powers.txt` (kinds, icons, lines), `data/screen-powers.txt` (film versions). See docs/DATA.md.
- `/doomsday` has a who-is-this line and a film under each face (`WHO` in `src/pages/doomsday.astro`). The build stops if someone shown there has no line. No Doomsday plot in these lines.

## Search
- Live at kapowatlas.com since 2026-12-26. Search setup and commands: docs/SEARCH.md. Run `npm run check` before any deploy; deploy with `npm run deploy`.

## Rules
- Correct data in `data/overrides.json`, not in `data/parts`. Every `why` must be a deed that really happened. docs/DATA.md has limits.
- Doomsday spoilers stay behind a click: `spoiler`, `spoilerPeak`, `fateSpoiler` on people and worlds, `hidden` on titles. Share images, titles, descriptions and the sitemap never carry one.
- Look (Henry, 2026-12-25): real character pictures everywhere, never our own drawings; no dot patterns; colours are ink, white, one red, one yellow, blues for worlds, and the pale-to-red power ramp.
- Pictures: small images for identification (Henry's decision, 2026-12-25), from Wikipedia first, then `tools/fetch_more.py`, kept in `data/img`, never committed. Credits page lists each file. Crops in `data/crops.json` (`node tools/crop-sheet.mjs`, `python3 tools/add_crops.py`).
- Fetch from Wikipedia one request at a time, 3 seconds apart. Do not scrape marvel.com or fandom.com, both refuse automated readers.
- `marketing/` and `docs/doomsday.md` stay out of the repo.
- Nothing is posted, bought or deployed without Henry's yes.
