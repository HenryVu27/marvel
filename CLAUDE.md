# Kapow Atlas (name chosen by Henry, 2026-12-25; address kapowatlas.com)

Marvel multiverse map with power scores. Astro static site, Cloudflare Workers assets. Public repo: github.com/HenryVu27/marvel.

Design style: four-colour-comic (own style, spec in docs/DESIGN.md). Do not mix in the hairline or academic styles.

## Commands
- `npm run data` validates and merges `data/parts` + `data/overrides.json` into `src/data/db.json` and `public/atlas.json`
- `npm run art` builds `public/p/*.webp` and the map's token sheet; `DRAWN=1 npm run art` uses only our own drawings
- `npm run og` share images, always our own drawings
- `npm run dev` on port 4410; `npm run build` does everything

## Rules
- Correct data in `data/overrides.json`, not in `data/parts`. Every `why` must be a deed that really happened. docs/DATA.md has limits.
- Doomsday spoilers stay behind a click: `spoiler`, `spoilerPeak`, `fateSpoiler` on people and worlds, `hidden` on titles. Share images, titles, descriptions and the sitemap never carry one.
- Pictures: small Wikipedia lead images for identification (Henry's decision, 2026-12-25), kept in `data/img`, never committed. Credits page lists each file. Crops in `data/crops.json` (`node tools/crop-sheet.mjs`, `python3 tools/add_crops.py`).
- Fetch from Wikipedia one request at a time, 3 seconds apart. Do not scrape marvel.com or fandom.com, both refuse automated readers.
- `marketing/` and `docs/doomsday.md` stay out of the repo.
- Nothing is posted, bought or deployed without Henry's yes.
