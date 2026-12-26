// The power scale. One definition, used by the build, the pages and the browser. Colour runs from pale to red as power goes up.
export const TIERS = [
  { name: 'Civilian', reach: 'Themselves', color: '#ebedf0' },
  { name: 'Street', reach: 'A room of fighters', color: '#fff4cc' },
  { name: 'Enhanced', reach: 'A squad or a truck', color: '#ffea99' },
  { name: 'Powerhouse', reach: 'A building', color: '#ffdf5c' },
  { name: 'City', reach: 'A city', color: '#ffd21f' },
  { name: 'Planet', reach: 'A planet', color: '#ffbd1a' },
  { name: 'Star', reach: 'Stars', color: '#ffa31a' },
  { name: 'Galaxy', reach: 'A galaxy', color: '#ff8a1f' },
  { name: 'Universe', reach: 'A universe', color: '#ff6f24' },
  { name: 'Multiverse', reach: 'Many universes', color: '#ff5528' },
  { name: 'Above all', reach: 'Everything', color: '#f7402d' },
];
export const tierOf = (n) => Math.floor(n / 10);
// How a fight reads from the gap in score.
export const verdict = (gap) => gap === 0 ? 'Dead even' : gap <= 3 ? 'Coin flip' : gap <= 8 ? 'Slight edge' : gap <= 15 ? 'Clear edge' : gap <= 30 ? 'Far stronger' : 'No contest';
// When the loser's strongest form would beat the winner on a normal day, say how both look at full power.
export const fullPower = (...both) => both.map((o) => (o.peak > o.base ? `${o.name} ${o.peak} (${o.form ?? o.peakForm})` : `${o.name} ${o.base}`)).join(', ');
