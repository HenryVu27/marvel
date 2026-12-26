# Multiverse atlas: design

Working title. The public name and domain come from the marketing session (`marketing/`).

## Goal behind the goal
A curious person who just watched Avengers: Doomsday can see the whole Marvel cosmos on one map, find who is
stronger than whom, and leave with one thing worth sending to a friend. In seconds, without a wiki, without ads.

## Not goals
Deep lore, plot recaps, complete coverage of every minor character, community accounts, comments, ads.

## How it is catalogued
Five things, linked to each other. Every page is made of these and nothing else.

1. Worlds: universes (Earth-616, Earth-199999, Earth-1610...), realms and dimensions, planets, places on Earth.
2. Characters, each with a power score.
3. Groups: teams, species, empires, families of cosmic beings.
4. Relics: objects with a power score.
5. Screen: every film and series, with the world it happens in.

## Pages
- `/` the ladder (front page, Henry 2026-12-26). Every character by score, filter by side, group, origin and power. Comics here, films at `/power/movies`.
- `/map` the map. One zoomable drawing, from everything that exists down to a street in New York.
- `/versus` pick two, see who wins and by how much. The share image is the marketing.
- `/mcu` its own page: films and series on a timeline, MCU scores kept separate from the comics.
- `/doomsday` who is in it and how strong. Spoilers hidden until asked for.
- One small page per character, group, world and relic. These bring search traffic.

## The power score
0 to 100. The tens digit is the tier, and a tier is defined by how much a being can affect at normal strength.

| Tier | Score | Name | What it can affect |
|---|---|---|---|
| 0 | 1 to 9 | Civilian | Itself |
| 1 | 10 to 19 | Street | A room of trained people |
| 2 | 20 to 29 | Enhanced | A squad, a vehicle |
| 3 | 30 to 39 | Powerhouse | A building, an army unit |
| 4 | 40 to 49 | City | A city |
| 5 | 50 to 59 | Planet | A continent up to a planet |
| 6 | 60 to 69 | Star | Planets and stars |
| 7 | 70 to 79 | Galaxy | A galaxy, or a whole realm |
| 8 | 80 to 89 | Universe | A universe |
| 9 | 90 to 99 | Multiverse | Many universes |
| X | 100 | Above all | Everything |

Each character has two scores, `base` (usual showings) and `peak` (the strongest form that is really theirs in the
main continuity, named). Each score has a one-line reason naming something that happened on the page or screen.
Comics and MCU use the same scale and separate scores. The scores are ours and the site says so.
Each comics character also has six 1 to 7 skills, in the shape of Marvel's printed power grid. The numbers are our estimates, not Marvel's.

## Pictures
Changed 2026-12-25 on Henry's word: use the actual superhero images, small, for simple identification.
Source is the lead picture of each character's Wikipedia article (about 330 px), cropped to the face, credited on `/credits`.
Where that is missing: a picture inside a list article, a group shot cropped to one person, the public superhero-api set, and
for film characters the comics picture or a free photo of the actor (`tools/fetch_more.py`). Whoever is left shows initials.
We do not draw characters. Share images use the same pictures. `PLAIN=1` rebuilds the site without any downloaded picture.
This rests on a fair use argument, not a licence.

## Look
Changed 2026-12-25 on Henry's word: no dots, no cartoon drawings, no rainbow of backgrounds.
The character art carries the colour and everything else stays quiet: black ink `#111`, white, one red `#d3161c`, one yellow
`#ffd21f`. Worlds are navy to light blue, lighter the closer you get to the ground, and the ground is white. Power is one ramp
from pale through yellow to red. Fights are blue against red. Titles are Anton in capitals, like a cover; text is Barlow.
Square corners, 3 px black borders, scores in square boxes. No helper text under labels. No emojis, no em dashes.
