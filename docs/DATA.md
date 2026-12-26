# Data contract

Every file is a JSON array in `data/parts/<kind>.<part>.json`. `node tools/validate.mjs` checks the parts and must
print no errors. Write in your own words. Never copy sentences from a wiki. No em dashes, no emojis. Reading level: a
curious friend, not a collector. Every `line` and `why` stands alone, without jargon.

Allowed sources: Wikipedia (API or pages), marvel.com or publisher pages if they open, news sites, comics press,
web search results. If a site answers with a bot check or a 403, do not work around it: use another source.
If you cannot confirm a fact, leave the optional field out or add `"unsure": ["fieldName"]`. Never invent an issue number.

## characters (main comics continuity unless the roster line says otherwise)
```
{ "id": "thor",                      // given in the roster, do not change
  "name": "Thor", "real": "Thor Odinson",      // real optional
  "side": "hero|villain|antihero|neutral|force",
  "origin": "human|tech|magic|mutant|mutate|alien|god|cosmic|machine|undead|symbiote|inhuman|eternal|demon|animal",
  "home": "asgard",                  // place id from data/places list below, where people picture them
  "world": "earth-616",              // universe id
  "groups": ["avengers","asgardians"],// ids from the group list
  "base": 74, "peak": 88,            // the score, see scale. peak >= base
  "peakForm": "Rune King Thor",      // required if peak > base
  "why": "Splits planets-worth of force with a hammer throw and has fought sky gods to a draw.",  // max 110 chars, one concrete thing shown on the page
  "whyPeak": "...",                  // max 110 chars, required if peak > base
  "line": "Norse god of thunder who keeps choosing Earth over his throne.",  // who, max 100 chars
  "powers": ["Storms","Flight","Strength"], // 1 to 4, two words max each, sentence case
  "weak": "Pride, and losing worthiness",   // optional, max 50 chars
  "grid": [2,7,7,4,6,4],             // intelligence, strength, speed, durability, energy, fighting: 1 to 7 as in Marvel's printed power grid
  "gridSource": "official|estimate", // official only if you saw the printed numbers; else estimate
  "first": {"issue":"Journey into Mystery #83","year":1962},
  "rivals": ["loki","hulk"],         // up to 3 character ids from the roster
  "wiki": "Thor (Marvel Comics)",    // English Wikipedia article title, or list article plus #section
  "look": { ... } }                  // drawing spec below
```

## look: the drawing spec for a small comic bust
Colours are hex and should match the best-known costume. Our kit draws it, so only these values work.
```
"body":  "human|robot|beast|skull|energy|rock|bighead|slime|titan"   // titan = huge jaw and heavy brow
"build": "slim|normal|broad|giant"
"skin": "#hex"
"hair":  "none|short|crop|slick|spiky|long|flow|bob|ponytail|mohawk|curly|afro|braid|bun|wild|fins"   // fins = Wolverine-like points
"hairColor": "#hex"
"mask":  "none|domino|cowl|full|helmet|visor|hood|faceplate|halfmask"   // cowl leaves the jaw open; full covers all
"maskColor": "#hex", "maskTrim": "#hex"
"eyes":  "plain|white|glow|slit|goggles|single|bigwhite|cross|none"
"eyeColor": "#hex"
"suit": "#hex", "trim": "#hex"
"cape": "#hex" or null
"extras": up to 3 of  horns antlers ramhorns crown halo headwings pointedears catears beard fullbeard moustache goatee
   stubble scar fangs tentacles antennae flames stars gem eyepatch headband collar spikes hoodup circuit scales fur
   smoke glasses facepaint chinlines earpiece hat tusks gills cracks lightning
"extraColor": "#hex"
```

## places
`{ "id","name","kind":"realm|galaxy|system|planet|moon|country|city|district|site|station|region","parent":"<place or universe id>","line":max 90 chars,"power":optional 0-100 how dangerous it is to visit,"groups":[ids who run it],"wiki","color":"#hex","accent":"#hex","motif":"city|jungle|desert|ice|ocean|ruins|throne|fortress|forest|fire|crystal|void|machine|farm|school|tower|mountain|gas|ring|swamp|library|prison|island|bridge|mushroom" }`

## universes
`{ "id":"earth-616","name":"Main universe","number":"616","line":max 100,"twist":"the one thing that is different, max 60","from":{"title","year"},"status":"alive|destroyed|merged|unknown","medium":"comics|screen|game|animation","fame":1-5,"color","accent","wiki" }`

## groups
`{ "id","name","kind":"team|species|empire|family|agency|school|cult|gang|cosmic","side","home":place id,"line":max 100,"score":0-100 (strength of the whole group acting together),"why":max 110,"founded":{"issue","year"},"wiki","color","accent" }`

## relics
`{ "id","name","score":0-100,"why":max 110,"line":max 100,"keeper":character id or null,"home":place id or null,"kind":"weapon|stone|armor|book|machine|artifact|material","set":optional e.g. "infinity-stones","color","accent","shape":"hammer|shield|gem|gauntlet|book|ring|sword|orb|cube|armor|eye|staff|disc|vial|mask|bracelets|cloak|rock|machine|axe|serpent|band|casket|flame","wiki" }`

## events
`{ "id","name","year","line":max 120,"stakes": tier 1-9 of what was at risk,"villain":character id or null,"heroes":[ids],"world":universe id,"wiki" }`

## The score
`base` = how the character is usually shown. `peak` = strongest form that is truly theirs in main continuity, not a
one-page joke, a What If, or a borrowed relic everyone else could also pick up (Infinity Gauntlet, Heart of the
Universe do not count for a peak, except Thanos, whose story it is: say so in peakForm). Borrowed power counts only when
the character carried it through a whole story under a name of its own: the Phoenix hosts, God Emperor Doom, King in Black.

| Tier | Score | Name | What it can affect at normal strength |
|---|---|---|---|
| 0 | 1-9 | Civilian | Itself |
| 1 | 10-19 | Street | A room of trained people |
| 2 | 20-29 | Enhanced | A squad, a vehicle |
| 3 | 30-39 | Powerhouse | A building, an army unit |
| 4 | 40-49 | City | A city |
| 5 | 50-59 | Planet | A continent up to a planet |
| 6 | 60-69 | Star | Planets and stars |
| 7 | 70-79 | Galaxy | A galaxy, or rules a whole realm |
| 8 | 80-89 | Universe | A universe |
| 9 | 90-99 | Multiverse | Many universes |
| X | 100 | Above all | Everything |

Genius and gear count at the level the person normally brings (Iron Man in a standard modern armor). Hard-to-kill
counts for half a tier, not a whole one. Mind control and reality warping count by what they have really done.

### Anchors: these are fixed, score everyone else against them
Comics base/peak: aunt-may 3, mary-jane 6, nick-fury 15, hawkeye 17, punisher 16, black-widow 17, daredevil 20,
shang-chi 25/38, black-panther 26/45, captain-america 27, wolverine 29, spider-man 33/44 (nothing held back), luke-cage 31, beast 27,
venom 37/72 (King in Black), cyclops 41/78 (Dark Phoenix), iceman 48/62, she-hulk 50, colossus 40, thing 46, iron-man 47/62, namor 55,
storm 56/68, magneto 60/67, vision 55, professor-x 56/68 (Onslaught is separate), doctor-doom 57/93 (God Emperor), captain-marvel 63/70,
hulk 66/75 (Worldbreaker, Immortal), thor 70/85, hercules 62, loki 58/82, doctor-strange 66/82, scarlet-witch 66/88,
jean-grey 58/89 (Phoenix), gladiator 67, silver-surfer 73, thanos 72/92 (Infinity Gauntlet), odin 79, sentry 72/80 (The Void), hela 71/79 (Queen in Black),
dormammu 81, mephisto 77, surtur 78, galactus 84, franklin-richards 78/93, knull 81/86, celestials 85, phoenix-force 89/93, eternity 91,
the-beyonder 84/96, molecule-man 72/94, living-tribunal 97, the-one-above-all 100.
MCU scale is the same table. MCU anchors base: black-widow 16, hawkeye 16, captain-america 24, black-panther 26,
spider-man 32, winter-soldier 24, ant-man 28, iron-man 45, vision 52, hulk 54, thor 63, captain-marvel 62,
doctor-strange 58, scarlet-witch 64 (peak 80 with the Darkhold), thanos 64 (peak 84 with six stones), hela 65, ego 66, dormammu 80,
arishem 82, loki 33 (peak 90 at the end of Loki season 2), he-who-remains 62.
If you believe an anchor is wrong, keep it and say so in your final report with evidence.

## titles (screen)
`{ "id","title","type":"film|series|special|short","franchise":"mcu|fox-x-men|raimi|webb|sony|spider-verse|f4-2005|f4-2015|netflix|other","phase":0-6 or null,"release":"YYYY-MM-DD","order": number (place in story order for mcu, 1 = earliest),"world": universe id,"line":max 100 no spoilers,"spoiler":optional max 140,"threat": tier 1-9 at stake,"villain": mcu character id or null,"cast":[mcu character ids, main ones, max 16],"box":worldwide gross in USD millions or null,"rt":critics percent or null,"cinemascore":optional,"wiki" }`

## screen characters (separate score)
`{ "id":"mcu-thor","comic":"thor" or null,"name","actor":"Chris Hemsworth","base","peak","peakForm","why","whyPeak","world": universe id,"titles":[title ids],"fate":"alive|dead|unknown|varies","fateSpoiler":true if the fate comes from a 2026 film,"look":{...as above, film costume, hair and skin colour of the character on screen} }`
Never describe or name an actor beyond the `actor` field.

## Powers and their icons
`data/powers.txt` sorts every power name into one of 92 kinds, each with a label, one plain line and an icon from game-icons.net
(CC BY 3.0, credited on `/credits`). A new power name must be added there or `npm run data` stops. `data/screen-powers.txt` holds
the powers of film and series versions where they differ from the comics version; anyone not listed takes the comics powers.
