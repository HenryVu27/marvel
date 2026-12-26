# Brief for every collector

The goal behind this: a person who just watched Avengers: Doomsday opens one map and sees who is who, where they
belong and who is stronger, without wading through a wiki. Your slice has to be right, short and fun to read.

Work at expert depth: go from the comics and films themselves and reported facts, verify with an outside check, and
report what you could not verify.

1. Read `docs/DATA.md` fully. It is the contract: fields, limits, the scoring table, the fixed anchors.
2. Read the id lists in `data/roster/` (character-ids.json, groups.txt, universes.txt, places.txt) so your links point
   to real ids. In the .txt files, ignore anything ending in -none or -skip and any note in brackets.
3. Write only your own output file(s) in `data/parts/`. Write in batches of about 20 with a small script or heredoc so
   nothing is lost, merging into one valid JSON array. Then run `node tools/validate.mjs data/parts/<yourfile>.json`
   and fix every error.
4. Do not call the Wikipedia API or fetch many Wikipedia pages: a central script checks all of them afterwards and
   the site rate-limits us. Use WebSearch for anything you are not certain of. Always check characters
   with a recent change (2024 to 2026), first issue numbers you are not sure of, and any peak form.
   Do not fetch marvel.fandom.com or marvel.com: they refuse automated readers.
5. Scores: place each one between the two nearest anchors and ask who would really win. Spread them out: use the odd
   numbers, avoid giving ten characters the same score. Popularity is not power. Street heroes stay low.
6. `why` names one real thing that happened ("Held up a collapsing building", "Beat Firelord bare-handed"), not an
   adjective. If you cannot name one, lower the score. `line` says who they are to someone who has never heard of them.
   No filler, no "X, not Y" contrasts, no puffery, no em or en dashes.
7. `look` is what makes the site look good. Think about each costume: suit colour, trim, mask type, eyes, hair, one or
   two extras that make them recognisable in a thumbnail. Two characters should never have the same look.

Do not commit, do not start other agents, do not touch files outside your output. Final message, under 200 words: count
written, validator result, facts you could not verify (ids), anchors you disagree with and why.
