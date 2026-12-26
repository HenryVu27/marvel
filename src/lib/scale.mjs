// The power scale. One definition, used by the build, the pages and the browser.
export const TIERS = [
  { name: 'Civilian', reach: 'Themselves', color: '#e8e2d4' },
  { name: 'Street', reach: 'A room of fighters', color: '#b9e0a5' },
  { name: 'Enhanced', reach: 'A squad or a truck', color: '#4fc98f' },
  { name: 'Powerhouse', reach: 'A building', color: '#39c3e6' },
  { name: 'City', reach: 'A city', color: '#5a94f5' },
  { name: 'Planet', reach: 'A planet', color: '#9b7bff' },
  { name: 'Star', reach: 'Stars', color: '#e06be0' },
  { name: 'Galaxy', reach: 'A galaxy', color: '#ff5c8a' },
  { name: 'Universe', reach: 'A universe', color: '#ff5a36' },
  { name: 'Multiverse', reach: 'Many universes', color: '#ff9f1a' },
  { name: 'Above all', reach: 'Everything', color: '#ffd400' },
];
export const tierOf = (n) => Math.floor(n / 10);
// How a fight reads from the gap in score.
export const verdict = (gap) => gap === 0 ? 'Dead even' : gap <= 3 ? 'Coin flip' : gap <= 8 ? 'Slight edge' : gap <= 15 ? 'Clear edge' : gap <= 30 ? 'Far stronger' : 'No contest';
// When the loser's strongest form would beat the winner on a normal day, say how both look at full power.
export const fullPower = (...both) => both.map((o) => (o.peak > o.base ? `${o.name} ${o.peak} (${o.form ?? o.peakForm})` : `${o.name} ${o.base}`)).join(', ');
