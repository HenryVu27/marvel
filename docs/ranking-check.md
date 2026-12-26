# Does the ranking agree with the comics?

Checked 2026-12-25 against `data/audit/ranking.txt` (631 characters). Corrections are in `data/audit/ranking.json`.

## Result

149 matchups from 55 pages. 144 have a winner and 5 are even or split. The ranking agrees with **67 of 144 (47%, counting a tied score as half)**. On clean wins it is 55%.

So the fight record does not confirm the order. It does not disprove it as a whole either, for three reasons:

- Writers pick who wins. In the result sheets, where I did not choose the fights, agreement is 50%, the same as a coin.
- "Who beat X" lists collect upsets on purpose. Black Widow beat Wonder Man once. No fan would rank her higher.
- On the same matchups without the joke wins, our score agrees 49% of the time and the sum of our six power grid numbers 47%. Neither predicts who wins. The best single order anyone could build for these matchups reaches 94%, only because most pairs met once here.

Repeated fights are the strongest evidence. The changes to Hulk, Namor, Captain America, Ulik and Shuma-Gorath rest on them. Angela rests on two separate wins. The rest come from the written rules or from comparing slices, not from the fight count.

| Slice of the evidence | Decided | Agree | Tied score | Disagree | Rate | 95% range |
|---|---|---|---|---|---|---|
| All decided matchups | 144 | 67 | 2 | 75 | 47% | 39 to 55% |
| Clean: solo win, usual form | 112 | 61 | 2 | 49 | 55% | 46 to 64% |
| Won by help, trick or weakened loser | 28 | 6 | 0 | 22 | 21% | 7 to 36% |
| Event result sheets, nearly every entry used | 42 | 21 | 0 | 21 | 50% | 36 to 67% |
| Complete fight logs between two rivals | 7 | 4 | 1 | 2 | 64% | 29 to 93% |
| "Who beat X" lists | 36 | 6 | 1 | 29 | 18% | 7 to 31% |
| Articles on one event or character | 59 | 36 | 0 | 23 | 61% | 47 to 73% |

After the corrections the rate is 50% overall and 58% on clean wins. The same fights suggested some of the changes, so this is not independent proof that they help.

## The three questions

**Should Phoenix peak above the Beyonder?** No, but its usual score should be higher than his. Later comics put him well below Eternity, the Living Tribunal and the Celestials, and Defenders: Beyond #3 (2022) puts him below the Phoenix. That is about the Beyonder of today, so his base drops from 93 to 84, one under the Celestials. His 96 describes the 1985 version, who erased Death, and nothing I found has the Phoenix beating that one. Phoenix gets a peak of 93. Against going higher: Tigra, with the Tiger God, beat the Phoenix in its own realm in the same issue, [says CBR](https://www.cbr.com/defenders-beyond-tigra-beats-taaia-phoenix-force-tiger-spirit-marvel/) (search summary).

**Is Knull still 81 after Queen in Black?** Yes as a base, but he needs a peak. He killed Hela and joined his darkness to stolen light powers as the [King in All](https://screenrant.com/king-black-ultimate-form-knull/), then lost to Venomworld and Mary Jane and [lost his throne to Sleeper](https://en.wikipedia.org/wiki/Queen_in_Black). Peak 86: just over one Celestial, and under the Phoenix.

**Does Hela deserve a peak?** Yes: 79 as Queen in Black. She jailed Knull, [took his powers and invaded Earth](https://en.wikipedia.org/wiki/Queen_in_Black). Venom already has a peak for the same throne, so leaving hers out was inconsistent. She stays under Knull because he was already weak when she caged him, and he later killed her.

## Changes

| Character | Base/peak before | After | Anchor | Sure |
|---|---|---|---|---|
| The Phoenix Force | 89/89 | 89/93 | yes | medium |
| The Beyonder | 93/96 | 84/96 | yes | medium |
| Knull | 81/81 | 81/86 | yes | high |
| Hela | 71/71 | 71/79 | yes | high |
| Venom | 37/72 | 37/72 (text only) | yes | high |
| Hulk | 62/75 | 66/75 | yes | high |
| Namor | 52/52 | 55/55 | yes | medium |
| Captain America | 23/23 | 27/27 | yes | high |
| Spider-Man | 33/58 | 33/44 | yes | high |
| Iron Man | 47/64 | 47/62 | yes | medium |
| Shuma-Gorath | 87/91 | 81/88 |  | high |
| Thane | 57/79 | 57/57 |  | medium |
| Grandmaster | 70/82 | 70/70 |  | medium |
| Red Hulk | 59/71 | 59/67 |  | high |
| Mimic | 40/54 | 40/40 |  | high |
| The Maker | 45/79 | 45/60 |  | medium |
| Angela | 55/55 | 63/63 |  | high |
| Ulik | 47/47 | 54/54 |  | medium |
| Malekith | 47/47 | 55/55 |  | medium |
| Speed | 41/41 | 36/36 |  | medium |
| Iron Lad | 42/42 | 48/48 |  | medium |
| Scarlet Centurion | 43/43 | 50/50 |  | medium |

Reasons and links are in `data/audit/ranking.json`. If anchors change, `docs/DATA.md` and `docs/top-of-the-ladder.md` need the same edit.

## Where the ten authors disagree with each other

I predicted each base score from the character's own six grid numbers and compared the ten slices. Authors wrote their own
grids, so this shows inconsistency, not who is right.

- Cosmic part A scores about 5 points higher than its grids suggest, and magic part A also about 5. For magic this is partly the grid, which has no number for spells.
- Street part B is about 4 points low and mutants part B about 4 points low. The other six are within 3.
- Kang (61) and Immortus (69) were one author. His other selves, Scarlet Centurion (43), Iron Lad (42) and Rama-Tut (40), were another. Two are fixed. Rama-Tut and Terminatrix (38, "wore Kang's armor") are left for a person to decide.
- Speed (41) was above Quicksilver (36) for the same power. Fixed.
- Ulik and Malekith (47) sat with street-level tech villains, far below the gods they fight. Fixed.

## Borrowed peaks

The rule bars power that anyone could be lent, with Thanos as the only exception. Removed or replaced: Spider-Man, Iron Man,
Red Hulk, Thane, Grandmaster, and Mimic (a different man from another Earth). Kept, but they need a decision:

- **Doctor Doom** (God Emperor) and **the Goddess** (Cosmic Cubes) hold borrowed power. Each is the character's defining story, like Thanos. Name them as exceptions in `docs/DATA.md`.
- **Phoenix hosts.** Jean, Rachel, Echo, Hope and the Stepford Cuckoos have a Phoenix peak. Cyclops and Emma Frost, who also held it, do not. Fans will ask. Hope stays because the comics call her an aspect of the Phoenix.
- **Cypher** (15 to 60) uses a possible future, which the main-continuity rule seems to exclude.

## Every matchup

"Form" is the usual score unless marked peak. "Help" means a trick, allies or a weakened loser. Scores are from before the changes.

| Winner | Loser | Record | Where | Type | Ranking says | Source | Note |
|---|---|---|---|---|---|---|---|
| Squirrel Girl 29 | Galactus 84 | 1-0 | Unbeatable Squirrel Girl #4 | joke | **disagrees** | [link](https://looper.com/1781679/characters-destroyed-galactus) | Talked him out of it |
| Squirrel Girl 29 | Thanos 72 | 1-0 | GLX-Mas Special | joke | **disagrees** | [link](https://looper.com/34514/heroes-villains-destroyed-thanos) |  |
| Black Widow 17 | Wonder Man 58 | 1-0 | CoC II | clean | **disagrees** | [link](https://en.wikipedia.org/wiki/Contest_of_Champions_II) |  |
| Domino 20 | Red Hulk 59 | 1-0 | AvX tie-in | clean | **disagrees** | [link](https://en.wikipedia.org/wiki/Avengers_vs._X-Men) |  |
| Wolverine 29 | Hercules 62 | 1-0 | CoC II | clean | **disagrees** | [link](https://en.wikipedia.org/wiki/Contest_of_Champions_II) | Contest fights ran under alien influence |
| Spider-Man 33 | Firelord 64 | 1-0 | Amazing Spider-Man #270 | clean | **disagrees** | [link](https://whatculture.com/comics/10-most-powerful-beings-spider-man-has-defeated) |  |
| Spider-Man 33 | Graviton 63 | 1-0 | Web of Spider-Man #64-65 | clean | **disagrees** | [link](https://whatculture.com/comics/10-most-powerful-beings-spider-man-has-defeated) |  |
| Drax 42 | Thanos 72 | 1-0 | Annihilation #4 | clean | **disagrees** | [link](https://looper.com/34514/heroes-villains-destroyed-thanos) | Built to kill him, from behind |
| Daredevil 20 | Firestar 49 | 1-0 | CoC II | clean | **disagrees** | [link](https://en.wikipedia.org/wiki/Contest_of_Champions_II) |  |
| Squirrel Girl 29 | Doctor Doom 57 | 1-0 | first meeting, issue not named | joke | **disagrees** | [link](https://www.cbr.com/doctor-doom-marvel-heroes-defeated/) |  |
| Luke Cage 31 | Doctor Doom 57 | 1-0 | issue not named on the page | clean | **disagrees** | [link](https://www.cbr.com/doctor-doom-marvel-heroes-defeated/) |  |
| Spectrum 61 | Shuma-Gorath 87 | 1-0 | Mighty Avengers #2-3 | help | **disagrees** | [link](https://en.wikipedia.org/wiki/Shuma-Gorath) | After others weakened it |
| Spider-Man 33 | Juggernaut 57 | 1-0 | Amazing Spider-Man #229-230 | clean | **disagrees** | [link](https://en.wikipedia.org/wiki/Juggernaut_(character)) | Wet concrete |
| Captain America 23 | Iron Man 47 | 1-0 | Civil War #7 | clean | **disagrees** | [link](https://comicbook.com/comics/list/7-most-powerful-superheroes-captain-america-has-defeated) |  |
| Hope Summers 45 | Scarlet Witch 66 | 1-0 | AvX: VS #6 | clean | **disagrees** | [link](https://en.wikipedia.org/wiki/Avengers_vs._X-Men) | One punch |
| Doctor Strange 66 | Shuma-Gorath 87 | 2-0 | Marvel Premiere #10; Strange Tales #15 | clean | **disagrees** | [link](https://en.wikipedia.org/wiki/Shuma-Gorath) | One of them in its own dimension |
| Spider-Man 33 | Green Goblin 52 (peak) | 1-0 | Amazing Spider-Man #800 | help | **disagrees** | [link](https://whatculture.com/comics/10-most-powerful-beings-spider-man-has-defeated) | Talked him into dropping the symbiote |
| Havok 43 | Hulk 62 | 1-0 | Incredible Hulk #150 | clean | **disagrees** | [link](https://gizmodo.com/12-heroes-and-villains-who-kicked-the-hulks-green-ass-1543871751) |  |
| Captain America 23 | Cyclops 41 | 1-0 | Avengers vs. X-Men #1 | clean | **disagrees** | [link](https://comicbook.com/comics/list/7-most-powerful-superheroes-captain-america-has-defeated) |  |
| Black Panther 26 | Man-Thing 43 | 1-0 | Avengers #41 (2021) | clean | **disagrees** | [link](https://www.cbr.com/avengers-enter-the-phoenix-final-six/) | Both held Phoenix power |
| Angela 55 | Hela 71 | 1-0 | Angela: Queen of Hel | clean | **disagrees** | [link](https://en.wikipedia.org/wiki/Hela_(character)) | Took her crown |
| Hawkeye 17 | Wasp 32 | 1-0 | CoC II | clean | **disagrees** | [link](https://en.wikipedia.org/wiki/Contest_of_Champions_II) |  |
| Cable 44 | Red Hulk 59 | 1-0 | AvX tie-in | clean | **disagrees** | [link](https://en.wikipedia.org/wiki/Avengers_vs._X-Men) | Narrow, by techno-organic virus |
| Angela 55 | Thor 70 | 1-0 | Original Sin #5.3 | clean | **disagrees** | [link](https://looper.com/88983/superheroes-defeated-thor) | Beat him unconscious; Thor won the rematch |
| Thane 57 | Thanos 72 | 1-0 | Infinity #6 | help | **disagrees** | [link](https://looper.com/34514/heroes-villains-destroyed-thanos) | Ebony Maw used him as a weapon |
| Iron Man 47 | Hulk 62 | 1-0 | Iron Man #132 | clean | **disagrees** | [link](https://gizmodo.com/12-heroes-and-villains-who-kicked-the-hulks-green-ass-1543871751) | Drained the whole suit in one punch |
| Wolverine 29 | Cable 44 | 1-0 | X-Cutioner's Song | help | **disagrees** | [link](https://www.cbr.com/wolverine-marvel-heroes-won-lost/) | Bishop helped |
| Doctor Strange 66 | Dormammu 81 | 2-0 | Strange Tales #130-141; Doctor Strange #49-51 | clean | **disagrees** | [link](https://en.wikipedia.org/wiki/Dormammu) |  |
| Spider-Man 33 | Iron Man 47 | 1-0 | Civil War | clean | **disagrees** | [link](https://comicbook.com/comics/list/7-most-powerful-superheroes-spider-man-has-defeated) |  |
| Iron Fist 27 | Colossus 40 | 1-0 | CoC II | clean | **disagrees** | [link](https://en.wikipedia.org/wiki/Contest_of_Champions_II) |  |
| Juggernaut 57 | Thor 70 | 1-0 | Thor #411 | help | **disagrees** | [link](https://www.cbr.com/heroes-juggernaut-fought-won-marvel/) | Ahead until the New Warriors arrived |
| Punisher 16 | Wolverine 29 | 1-0 | issue not named | clean | **disagrees** | [link](https://www.cbr.com/wolverine-marvel-heroes-won-lost/) | Steamroller |
| Shanna 18 | Devil Dinosaur 31 | 1-0 | Avengers #42 (2021) | clean | **disagrees** | [link](https://www.cbr.com/avengers-enter-the-phoenix-final-six/) | Both held Phoenix power |
| Wonder Man 58 | Thor 70 | 1-0 | Avengers #9 | help | **disagrees** | [link](https://looper.com/88983/superheroes-defeated-thor) | Parted Thor from the hammer |
| Thor 70 | Gorr the God Butcher 82 (peak) | 1-0 | God of Thunder #11 | help | **disagrees** | [link](https://whatculture.com/comics/10-most-powerful-beings-thor-has-defeated) | Three Thors and all the gods' prayers |
| Domino 20 | Luke Cage 31 | 1-0 | CoC II | clean | **disagrees** | [link](https://en.wikipedia.org/wiki/Contest_of_Champions_II) |  |
| Red Hulk 59 | Thor 70 | 1-0 | Hulk #5 (2008) | clean | **disagrees** | [link](https://looper.com/88983/superheroes-defeated-thor) | With Thor's own hammer in open space |
| Valkyrie 72 (peak) | Mangog 83 (peak) | 1-0 | Mighty Thor #705 | help | **disagrees** | [link](https://whatculture.com/comics/10-most-powerful-beings-thor-has-defeated) | Died doing it |
| Wolverine 29 | Northstar 40 | 1-0 | Wolverine #25 | clean | **disagrees** | [link](https://comicbook.com/comics/list/7-most-powerful-superheroes-wolverine-has-defeated) | Mind controlled, killed him |
| Jarvis 5 | Toad 14 | 1-0 | AvX: VS #6 | joke | **disagrees** | [link](https://en.wikipedia.org/wiki/Avengers_vs._X-Men) |  |
| Hercules 62 | Thor 70 | 1-0 | Thor #126 | help | **disagrees** | [link](https://looper.com/88983/superheroes-defeated-thor) | Odin had halved Thor's power |
| Thor 70 | Surtur 78 | 1-0 | Mighty Thor #21 | help | **disagrees** | [link](https://whatculture.com/comics/10-most-powerful-beings-thor-has-defeated) | Used the Twilight Sword |
| Silver Surfer 73 | Tenebrous 81 | 1-0 | Heralds of Galactus #2 | help | **disagrees** | [link](https://en.wikipedia.org/wiki/Annihilation_(comics)) | Used the energy of the Crunch |
| Stryfe 57 | Apocalypse 65 | 1-0 | X-Cutioner's Song | help | **disagrees** | [link](https://whatculture.com/comics/10-characters-who-have-defeated-apocalypse) | Apocalypse was already badly hurt |
| She-Hulk 50 | Champion 58 | 1-0 | She-Hulk #8 (2004) | help | **disagrees** | [link](https://marvelheroeslibrary.com/comics/go-to-comic.aspx?comic=SH-8) | He was barred from using his gem |
| Captain America 23 | Gambit 30 | 1-0 | AvX: VS #2 | clean | **disagrees** | [link](https://en.wikipedia.org/wiki/Avengers_vs._X-Men) |  |
| Thor 70 | Bor 77 | 1-0 | Thor #600 | clean | **disagrees** | [link](https://whatculture.com/comics/10-most-powerful-beings-thor-has-defeated) |  |
| Spider-Man 33 | Carnage 40 | 1-0 | Carnage USA | help | **disagrees** | [link](https://whatculture.com/comics/10-most-powerful-beings-spider-man-has-defeated) |  |
| Silver Surfer 73 | Aegis, Lady of All Sorrows 80 | 1-0 | Heralds of Galactus #2 | help | **disagrees** | [link](https://en.wikipedia.org/wiki/Annihilation_(comics)) | Same fight |
| Gambit 30 | Quicksilver 36 | 1-0 | CoC II | clean | **disagrees** | [link](https://en.wikipedia.org/wiki/Contest_of_Champions_II) |  |
| The Thing 46 | Namor 52 | 1-0 | AvX: VS #1 | clean | **disagrees** | [link](https://en.wikipedia.org/wiki/Avengers_vs._X-Men) |  |
| Colossus 40 | The Thing 46 | 1-0 | AvX tie-in | help | **disagrees** | [link](https://en.wikipedia.org/wiki/Avengers_vs._X-Men) | Red Hulk threw Colossus at him, and the Thing ran out of air on the Moon |
| Captain America 23 | Wolverine 29 | 3-1 | 13 logged fights | clean | **disagrees** | [link](http://hero-envy.blogspot.com/2013/02/captain-america-vs-wolverine.html) |  |
| Storm 56 | Hulk 62 | 1-0 | Onslaught tie-in | help | **disagrees** | [link](https://whatculture.com/comics/10-marvel-heroes-you-wont-believe-defeated-hulk) |  |
| Hawkeye 17 | Angel / Archangel 22 | 1-0 | AvX: VS #5 | clean | **disagrees** | [link](https://en.wikipedia.org/wiki/Avengers_vs._X-Men) |  |
| Thor 70 | Atum 75 | 1-0 | Mighty Thor #8-9 | clean | **disagrees** | [link](https://whatculture.com/comics/10-most-powerful-beings-thor-has-defeated) | From inside, after being swallowed |
| Hulk 62 | Gladiator 67 | 1-0 | Incredible Hulk Annual 1997 | clean | **disagrees** | [link](https://whatculture.com/comics/8-most-powerful-beings-hulk-has-defeated) |  |
| Human Torch 46 | She-Hulk 50 | 1-0 | CoC II | clean | **disagrees** | [link](https://en.wikipedia.org/wiki/Contest_of_Champions_II) |  |
| Spider-Man 33 | Venom 37 | 1-0 | Amazing Spider-Man #300 | clean | **disagrees** | [link](https://whatculture.com/comics/10-most-powerful-beings-spider-man-has-defeated) |  |
| Spider-Man 58 (peak) | Hulk 62 | 1-0 | Amazing Spider-Man #328 | help | **disagrees** | [link](https://comicbook.com/comics/list/7-most-powerful-superheroes-spider-man-has-defeated) | Borrowed cosmic power, grey Hulk |
| Proxima Midnight 57 | Spectrum 61 | 1-0 | Mighty Avengers #3 (2013) | clean | **disagrees** | [link](https://en.wikipedia.org/wiki/Infinity_(comic_book)) |  |
| Wolverine 29 | Spider-Man 33 | 1-0 | Spider-Man vs Wolverine; Annual #1 (2023) | clean | **disagrees** | [link](https://comicbook.com/comics/list/7-most-powerful-superheroes-wolverine-has-defeated) |  |
| Blackheart 73 (peak) | Mephisto 77 | 1-0 | The Dark Design | clean | **disagrees** | [link](https://en.wikipedia.org/wiki/Mephisto_(Marvel_Comics)) |  |
| Silver Surfer 73 | Mephisto 77 | 1-0 | Silver Surfer #133-137 | help | **disagrees** | [link](https://en.wikipedia.org/wiki/Mephisto_(Marvel_Comics)) | With allies |
| Tyrant 80 | Galactus 84 | 1-0 | Silver Surfer #108 | help | **disagrees** | [link](https://looper.com/1781679/characters-destroyed-galactus) | Fed on Galactus's own attacks |
| The Phoenix Force 89 | The Beyonder 93 | 1-0 | Defenders: Beyond #3 | help | **disagrees** | [link](https://marvelheroeslibrary.com/comics/go-to-comic.aspx?comic=DBEY-3) | Outclassed him inside the Phoenix's own realm |
| Captain America 23 | Black Panther 26 | 1-0 | CoC II | clean | **disagrees** | [link](https://en.wikipedia.org/wiki/Contest_of_Champions_II) |  |
| Cable 44 | Iron Man 47 | 1-0 | AvX tie-in | clean | **disagrees** | [link](https://en.wikipedia.org/wiki/Avengers_vs._X-Men) | Used future Stark technology |
| Thor 70 | Silver Surfer 73 | 3-0 | 12 logged fights | help | **disagrees** | [link](http://hero-envy.blogspot.com/2012/05/thor-vs-silver-surfer.html) | All three during Thor's Warrior Madness; Surfer had the edge in #4 (1969) |
| Black Panther 26 | Wolverine 29 | 1-0 | Avengers #42 (2021) | clean | **disagrees** | [link](https://www.cbr.com/avengers-enter-the-phoenix-final-six/) | Both held Phoenix power |
| Adam Warlock 70 | Silver Surfer 73 | 1-0 | Infinity Gauntlet era | clean | **disagrees** | [link](https://www.cbr.com/heroes-defeated-silver-surfer/) | One burst |
| Beta Ray Bill 69 | Thor 70 | 1-0 | Thor #338 | clean | **disagrees** | [link](https://looper.com/88983/superheroes-defeated-thor) | Narrow, on a fire world that suited Bill |
| Thor 70 | Hela 71 | 1-0 | Thor #361 | clean | **disagrees** | [link](https://whatculture.com/comics/10-most-powerful-beings-thor-has-defeated) | Tore off her cloak |
| Hulk 62 | Captain Marvel 63 | 1-0 | Immortal Hulk #7 | clean | **disagrees** | [link](https://whatculture.com/comics/8-most-powerful-beings-hulk-has-defeated) | Beat an Avengers team one by one |
| Bullseye 18 | Elektra 19 | 1-0 | Daredevil #181 | clean | **disagrees** | [link](https://en.wikipedia.org/wiki/Elektra_(character)) |  |
| Hulk 62 | Thor 70 | 3-2 | 45 logged fights, 1964-2026 | even | **gap too wide** | [link](http://hero-envy.blogspot.com/2011/09/hulk-vs-thor.html) | Nearly every other fight is a draw |
| Hulk 62 | Namor 52 | 4-4 | 50 logged fights | even | **gap too wide** | [link](http://hero-envy.blogspot.com/2012/02/hulk-vs-sub-mariner.html) | Many near water, two against a weak Hulk |
| The Serpent 82 (peak) | Thor 70 | 1-1 | Fear Itself | even | **gap too wide** | [link](https://en.wikipedia.org/wiki/Fear_Itself_(comics)) | Thor killed him and died |
| Hulk 62 | Hercules 62 | 3-1 | 21 logged fights | clean | tied | [link](http://hero-envy.blogspot.com/2012/01/hulk-vs-hercules.html) |  |
| Magik 66 (peak) | Doctor Strange 66 | 1-0 | Avengers vs. X-Men tie-in | clean | tied | [link](https://comicbook.com/comics/list/the-10-most-powerful-sorcerers-in-marvel-comics-history-4-beat-doctor-strange-with-ease/) | In Limbo |
| Killmonger 23 | Black Panther 26 | 1-1 | Black Panther #15-18 (2000); lost Iron Man Annual #5 | even | fits | [link](https://en.wikipedia.org/wiki/Killmonger) |  |
| Thor 70 | Apocalypse 65 | 1-1 | Uncanny Avengers #6 | even | fits | [link](https://whatculture.com/comics/10-characters-who-have-defeated-apocalypse) | Lost first, then won with a blessed axe |
| Gambit 30 | Wolverine 29 | 1-0 | CoC II; also Uncanny X-Men #273 | clean | agrees | [link](https://en.wikipedia.org/wiki/Contest_of_Champions_II) |  |
| Hela 71 | Thor 70 | 1-0 | Avengers Prime #4 | clean | agrees | [link](https://en.wikipedia.org/wiki/Hela_(character)) |  |
| Thor 85 (peak) | Galactus 84 | 1-0 | Thor #4-6 (2020) | help | agrees | [link](https://whatculture.com/comics/10-most-powerful-beings-thor-has-defeated) | Galactus had just made him a herald |
| Silver Surfer 82 (peak) | Knull 81 | 1-0 | Silver Surfer: Black #5 | clean | agrees | [link](https://www.marvel.com/articles/comics/knull-god-symbiotes-klyntar-history-explained) | Seen only in a search summary of this page |
| Wolverine 29 | Deadpool 28 | 1-0 | Deadpool #27 | clean | agrees | [link](https://comicbook.com/comics/list/7-most-powerful-superheroes-wolverine-has-defeated) |  |
| The Phoenix Force 89 | Enigma 88 | 1-0 | Rise of the Powers of X #5 | clean | agrees | [link](https://www.housetoastonish.com/?p=10123) |  |
| Molecule Man 94 (peak) | The Beyonder 93 | 1-0 | Secret Wars II #9 | help | agrees | [link](https://en.wikipedia.org/wiki/Beyonder) | Beyonder had made himself mortal |
| Gladiator 67 | Vulcan 65 | 1-0 | Uncanny X-Men #477-486 | help | agrees | [link](https://en.wikipedia.org/wiki/War_of_Kings) | Captured him; Vulcan later took his eye |
| Juggernaut 57 | Captain Britain 54 | 1-0 | Excalibur #3 | clean | agrees | [link](https://www.cbr.com/heroes-juggernaut-fought-won-marvel/) |  |
| Hulk 62 | Red Hulk 59 | 1-0 | Hulk #6 (2008) | clean | agrees | [link](https://whatculture.com/comics/8-most-powerful-beings-hulk-has-defeated) |  |
| Adam Warlock 76 (peak) | Thanos 72 | 1-0 | Marvel Two-in-One Annual #2 | clean | agrees | [link](https://looper.com/34514/heroes-villains-destroyed-thanos) |  |
| Hulk 62 | Juggernaut 57 | 4-2 | 11 logged fights | clean | agrees | [link](http://hero-envy.blogspot.com/2011/12/hulk-vs-juggernaut.html) |  |
| Nova 70 (peak) | Annihilus 65 | 1-0 | Annihilation #6 | help | agrees | [link](https://en.wikipedia.org/wiki/Annihilation_(comics)) | Annihilus weakened |
| Spider-Man 33 | Beast 27 | 1-0 | CoC II | clean | agrees | [link](https://en.wikipedia.org/wiki/Contest_of_Champions_II) |  |
| Ronan the Accuser 55 | Black Dwarf 49 | 1-0 | Avengers #23 (2013) | clean | agrees | [link](https://en.wikipedia.org/wiki/Infinity_(comic_book)) |  |
| Gladiator 67 | Black Bolt 61 | 1-0 | War of Kings | help | agrees | [link](https://en.wikipedia.org/wiki/War_of_Kings) | White Noise jammed the voice |
| Colossus 40 | Spider-Man 33 | 1-0 | AvX: VS #2 | clean | agrees | [link](https://en.wikipedia.org/wiki/Avengers_vs._X-Men) |  |
| Deadpool 28 | Daredevil 20 | 1-0 | CoC II | clean | agrees | [link](https://en.wikipedia.org/wiki/Contest_of_Champions_II) |  |
| Black Panther 26 | Nighthawk 18 | 1-0 | Avengers #42 (2021) | clean | agrees | [link](https://www.cbr.com/avengers-enter-the-phoenix-final-six/) | Both held Phoenix power |
| Iron Man 47 | Psylocke (Betsy) 38 | 1-0 | CoC II | clean | agrees | [link](https://en.wikipedia.org/wiki/Contest_of_Champions_II) |  |
| Hulk 75 (peak) | Doctor Strange 66 | 1-0 | World War Hulk #3-4 | clean | agrees | [link](https://en.wikipedia.org/wiki/World_War_Hulk) | Strange was channelling Zom |
| Knull 81 | Thanos 72 | 1-0 | Knull #5 (2026) | clean | agrees | [link](https://screenrant.com/thanos-dead-knull-king-black-winner/) | Knull was using the light power |
| Knull 81 | Sentry 72 | 1-0 | King in Black #1 | clean | agrees | [link](https://en.wikipedia.org/wiki/Sentry_(Robert_Reynolds)) |  |
| Sentry 72 | Ares 63 | 1-0 | Siege #2 | clean | agrees | [link](https://en.wikipedia.org/wiki/Sentry_(Robert_Reynolds)) | The Void in control |
| Franklin Richards 93 (peak) | Galactus 84 | 1-0 | Fantastic Four #604 | clean | agrees | [link](https://looper.com/1781679/characters-destroyed-galactus) |  |
| Storm 56 | Human Torch 46 | 1-0 | CoC II | clean | agrees | [link](https://en.wikipedia.org/wiki/Contest_of_Champions_II) |  |
| Knull 81 | Hela 71 | 1-0 | Defenders of Light and Dark #3 (2026) | clean | agrees | [link](https://en.wikipedia.org/wiki/Queen_in_Black) | Hela held most of his old power |
| Eternity 91 | Dormammu 81 | 1-0 | Strange Tales #146 | clean | agrees | [link](https://en.wikipedia.org/wiki/Dormammu) | Dormammu later overcame Eternity with Umar's help |
| Silver Surfer 73 | Hulk 62 | 3-1 | 23 logged fights | clean | agrees | [link](http://hero-envy.blogspot.com/2012/07/hulk-vs-silver-surfer.html) |  |
| Thanos 72 | Black Bolt 61 | 1-0 | Infinity #4 | clean | agrees | [link](https://en.wikipedia.org/wiki/Infinity_(comic_book)) |  |
| Jean Grey 58 | The Thing 46 | 1-0 | CoC II | clean | agrees | [link](https://en.wikipedia.org/wiki/Contest_of_Champions_II) |  |
| Cyclops 41 | Wolverine 29 | 1-0 | Uncanny X-Men #127 | clean | agrees | [link](https://comicbook.com/comics/list/7-marvel-heroes-that-have-actually-beaten-wolverine/) |  |
| Gladiator 67 | Ronan the Accuser 55 | 1-0 | War of Kings #1 | clean | agrees | [link](https://en.wikipedia.org/wiki/War_of_Kings) |  |
| Spider-Man 33 | Domino 20 | 1-0 | CoC II | clean | agrees | [link](https://en.wikipedia.org/wiki/Contest_of_Champions_II) |  |
| Gambit 30 | Hawkeye 17 | 1-0 | CoC II | clean | agrees | [link](https://en.wikipedia.org/wiki/Contest_of_Champions_II) |  |
| Annihilus 77 (peak) | Quasar 64 | 1-0 | Annihilation: Nova | clean | agrees | [link](https://en.wikipedia.org/wiki/Annihilation_(comics)) |  |
| Thor 70 | Storm 56 | 1-0 | CoC II | clean | agrees | [link](https://en.wikipedia.org/wiki/Contest_of_Champions_II) |  |
| Hulk 75 (peak) | Black Bolt 61 | 1-0 | World War Hulk #1 | clean | agrees | [link](https://en.wikipedia.org/wiki/World_War_Hulk) |  |
| Hela 71 | Proxima Midnight 57 | 1-0 | Unworthy Thor | clean | agrees | [link](https://en.wikipedia.org/wiki/Hela_(character)) |  |
| Exitar the Exterminator 84 | Thor 70 | 1-0 | first fight, issue not named | clean | agrees | [link](https://whatculture.com/comics/10-most-powerful-beings-thor-has-defeated) | Later lost to Jarnbjorn after Rogue staggered it |
| Thanos 92 (peak) | Mephisto 77 | 1-0 | Infinity Gauntlet | clean | agrees | [link](https://en.wikipedia.org/wiki/The_Infinity_Gauntlet) |  |
| Jean Grey 58 | Justice 42 | 1-0 | CoC II | clean | agrees | [link](https://en.wikipedia.org/wiki/Contest_of_Champions_II) | Fought as Phoenix by name, scored at base |
| Hulk 62 | The Thing 46 | 11-6 | 65 logged fights | clean | agrees | [link](http://hero-envy.blogspot.com/2012/04/hulk-vs-thing.html) |  |
| Zeus 78 | Hulk 62 | 1-0 | issue not named | clean | agrees | [link](https://whatculture.com/comics/10-marvel-heroes-you-wont-believe-defeated-hulk) |  |
| Juggernaut 57 | Colossus 40 | 1-0 | Uncanny X-Men #183 | clean | agrees | [link](https://www.cbr.com/heroes-juggernaut-fought-won-marvel/) |  |
| Rogue 46 | Wolverine 29 | 1-0 | X-Men #103 (1991 series) | help | agrees | [link](https://comicbook.com/comics/list/7-marvel-heroes-that-have-actually-beaten-wolverine/) | A test match, Rogue without powers |
| Thanos 92 (peak) | Silver Surfer 73 | 1-0 | Silver Surfer #44 | clean | agrees | [link](https://en.wikipedia.org/wiki/The_Infinity_Gauntlet) |  |
| Havok 43 | Captain America 23 | 1-0 | AvX tie-in | clean | agrees | [link](https://en.wikipedia.org/wiki/Avengers_vs._X-Men) |  |
| Iceman 48 | Iron Fist 27 | 1-0 | AvX tie-in | clean | agrees | [link](https://en.wikipedia.org/wiki/Avengers_vs._X-Men) |  |
| Onslaught 78 | Juggernaut 57 | 1-0 | X-Men Unlimited #12 | clean | agrees | [link](https://en.wikipedia.org/wiki/Juggernaut_(character)) |  |
| Scarlet Witch 66 | Cable 44 | 1-0 | CoC II | clean | agrees | [link](https://en.wikipedia.org/wiki/Contest_of_Champions_II) |  |
| Hela 71 | Black Swan 49 | 1-0 | Unworthy Thor | clean | agrees | [link](https://en.wikipedia.org/wiki/Hela_(character)) |  |
| Thor 70 | Ulik 47 | 16-2 | 27 logged fights | clean | agrees | [link](http://hero-envy.blogspot.com/2011/07/thor-vs-ulik.html) |  |
| Hulk 62 | Mister Fantastic 38 | 1-0 | CoC II | clean | agrees | [link](https://en.wikipedia.org/wiki/Contest_of_Champions_II) |  |
| Juggernaut 57 | Dazzler 32 | 1-0 | Uncanny X-Men #217 | clean | agrees | [link](https://www.cbr.com/heroes-juggernaut-fought-won-marvel/) |  |
| Ronan the Accuser 55 | Nebula 30 | 1-0 | Annihilation: Ronan | clean | agrees | [link](https://en.wikipedia.org/wiki/Annihilation_(comics)) |  |
| Galactus 84 | Doctor Doom 57 | 1-0 | 1960s Fantastic Four, issue not stated for this result | clean | agrees | [link](https://www.sideshow.com/blog/who-has-defeated-doctor-doom-marvel-comics) |  |
| Hulk 75 (peak) | Iron Man 47 | 1-0 | World War Hulk #1 | clean | agrees | [link](https://en.wikipedia.org/wiki/World_War_Hulk) | Iron Man wore the Hulkbuster |
| Magneto 60 | Wolverine 29 | 1-0 | X-Men #25 | clean | agrees | [link](https://whatculture.com/comics/10-comic-book-characters-that-broke-wolverine) |  |
| Invisible Woman 60 | Iron Fist 27 | 1-0 | CoC II | clean | agrees | [link](https://en.wikipedia.org/wiki/Contest_of_Champions_II) |  |
| Hulk 62 | Wolverine 29 | 2-1 | Hulk #181, WWH: X-Men #3; lost Savage Wolverine #5 | clean | agrees | [link](https://fictionhorizon.com/hulk-vs-wolverine/) |  |
| Namor 52 | Echo 19 | 1-0 | Avengers #42 (2021) | clean | agrees | [link](https://www.cbr.com/avengers-enter-the-phoenix-final-six/) | Both held Phoenix power |
| Hulk 62 | Deadpool 28 | 1-0 | CoC II | clean | agrees | [link](https://en.wikipedia.org/wiki/Contest_of_Champions_II) |  |
| Magik 52 | Black Widow 17 | 1-0 | AvX: VS #3 | clean | agrees | [link](https://en.wikipedia.org/wiki/Avengers_vs._X-Men) |  |
| Thanos 92 (peak) | Doctor Doom 57 | 1-0 | Infinity Gauntlet | clean | agrees | [link](https://en.wikipedia.org/wiki/The_Infinity_Gauntlet) |  |
| Magneto 60 | Red Skull 15 | 1-0 | Magneto #9 | clean | agrees | [link](https://whatculture.com/comics/10-most-powerful-characters-killed-by-magneto) |  |
| Thor 70 | Black Widow 17 | 1-0 | CoC II | clean | agrees | [link](https://en.wikipedia.org/wiki/Contest_of_Champions_II) |  |

## Limits

- No comic was opened. Results come from the linked pages, mostly read through a page summariser. The nine rivalry logs from the Hero Envy blog were counted straight from the page text; that blog is one fan's scoring.
- Four rows rest on a search summary or a one-line mention: Silver Surfer over Knull, She-Hulk over Champion, Phoenix over the Beyonder, and Warlock over Silver Surfer.
- Where a page named no issue, a few issue numbers are from general knowledge and were not checked (for example Thor #338 and Avengers #9).
- I had seen the ranking before collecting fights. To limit cherry-picking I worked through whole lists, leaving out team fights, a few minor or unclear entries, other universes, fights with no stated winner, and a few cases where it was unclear which version of a character fought.
- Iron Man against Magneto (AvX: VS #1) is left out: the page says Iron Man was ahead when it stopped.
- Not covered by any fight: most scores under 15, and most of the order above 90.
- "Sinister Strange" (71) is a film character listed among the comics ones. Blue Marvel, whom fans often rank near the top, is not in the roster.
