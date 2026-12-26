# Kapow Atlas (working name)

An unofficial, comic-style map of the Marvel multiverse, with a power score from 1 to 100 for everyone in it.

- 634 comic characters and 369 screen characters, 75 universes, 141 places, 115 teams, 60 relics, 62 events, 135 films and series
- A zoomable map, a power ladder, any-two-fighters matchups, and a page for every Marvel film and series

## Run it

```bash
npm install
npm run build
npx astro dev --port 4410
```

Character pictures are not in this repository. Without them the site draws every portrait itself (`src/lib/portrait.mjs`).

## Where things are

| Path | What |
|---|---|
| `data/parts/` | The catalog, one JSON file per slice |
| `data/overrides.json` | Corrections on top of it |
| `docs/DATA.md` | Field shapes and what each score means |
| `docs/ranking-check.md` | The ranking tested against 149 published fights |
| `tools/` | Validator, data build, pictures, share images |

Scores are opinions. Marvel and its characters belong to Marvel and Disney, who have nothing to do with this project.
