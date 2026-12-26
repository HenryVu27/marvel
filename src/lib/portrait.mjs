// Draws a small comic bust from a `look` spec (docs/DATA.md). Returns an SVG string, viewBox 0 0 100 100.
// Every shape is ours: no logos, no chest emblems.
const INK = '#17120f';
const clamp = (n) => Math.max(0, Math.min(255, Math.round(n)));
const rgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const hex = (c) => '#' + c.map((n) => clamp(n).toString(16).padStart(2, '0')).join('');
export const mix = (a, b, t) => { const A = rgb(a), B = rgb(b); return hex(A.map((v, i) => v + (B[i] - v) * t)); };
export const lum = (h) => { const [r, g, b] = rgb(h).map((v) => (v /= 255) <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
const shade = (h, t = 0.32) => mix(h, '#1a0b3a', t);
const light = (h, t = 0.35) => mix(h, '#ffffff', t);
const p = (d, fill, o = '') => `<path d="${d}" fill="${fill}" ${o}/>`;
const line = (d, w = 2, c = INK) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const ink = (w = 2.6) => `stroke="${INK}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;
const mirror = (s) => s + `<g transform="matrix(-1 0 0 1 100 0)">${s}</g>`;

const HEADS = {
  human: 'M32 40C32 20 68 20 68 40L67 54C66 61 58 71 50 71C42 71 34 61 33 54Z',
  slim: 'M33 40C33 20 67 20 67 40L66 52C64 60 56 71 50 71C44 71 36 60 34 52Z',
  robot: 'M32 26L38 21H62L68 26V56L60 70H40L32 56Z',
  beast: 'M29 40C28 20 72 20 71 40L72 52C70 62 62 73 50 73C38 73 30 62 28 52Z',
  skull: 'M30 40C30 18 70 18 70 40C70 50 66 52 64 56L62 70H38L36 56C34 52 30 50 30 40Z',
  rock: 'M30 34L36 23L48 19L61 22L69 32L71 48L66 62L56 71H43L33 62L29 48Z',
  bighead: 'M22 34C20 6 80 6 78 34C78 47 68 51 65 57C62 66 56 71 50 71C44 71 38 66 35 57C32 51 22 47 22 34Z',
  slime: 'M30 40C30 19 70 19 70 40C71 54 72 62 66 70C63 64 61 74 57 74C54 68 52 77 49 76C46 70 43 76 40 73C38 66 34 72 32 66C29 58 30 50 30 40Z',
  titan: 'M30 36C30 17 70 17 70 36L73 52C74 66 64 76 50 76C36 76 26 66 27 52Z',
  energy: 'M32 40C32 20 68 20 68 40L67 54C66 61 58 71 50 71C42 71 34 61 33 54Z',
};
const BUILD = { slim: [27, 7.5, 1], normal: [34, 9.5, 1], broad: [42, 13, 1], giant: [50, 19, 0.92] };

export function bust(look, opt = {}) {
  const L = { body: 'human', build: 'normal', skin: '#e8b48f', hair: 'none', mask: 'none', eyes: 'plain', suit: '#444444', trim: '#cccccc', extras: [], ...look };
  L.hairColor ||= '#2a1a12'; L.maskColor ||= L.suit; L.maskTrim ||= L.trim; L.eyeColor ||= '#ffffff'; L.extraColor ||= L.trim;
  const ex = new Set(L.extras || []), id = opt.id || 'x', [sw, nw, hs] = BUILD[L.build];
  const headD = L.body === 'human' && L.build === 'slim' ? HEADS.slim : HEADS[L.body];
  const covered = ['full', 'faceplate'].includes(L.mask), skin = L.skin;
  const face = covered ? L.maskColor : skin; let back = '', head = '', front = '', over = '';
  // cape, collar and torso
  if (L.cape) back += p(`M${50 - sw * 0.62} 74C${50 - sw - 10} 78 ${50 - sw - 12} 92 ${50 - sw - 14} 106H${50 + sw + 14}C${50 + sw + 12} 92 ${50 + sw + 10} 78 ${50 + sw * 0.62} 74Z`, L.cape, ink());
  const torso = `M${50 - nw} 70C${50 - nw} 77 ${50 - sw} 77 ${50 - sw - 2} 92L${50 - sw - 3} 106H${50 + sw + 3}L${50 + sw + 2} 92C${50 + sw} 77 ${50 + nw} 77 ${50 + nw} 70Z`;
  const neck = `M${50 - nw} 58V76C${50 - nw / 2} 82 ${50 + nw / 2} 82 ${50 + nw} 76V58Z`;
  const bareNeck = !['full', 'faceplate', 'helmet'].includes(L.mask) || L.body === 'titan';
  let body = p(torso, L.suit, ink());
  body += `<clipPath id="t${id}"><path d="${torso}"/></clipPath><g clip-path="url(#t${id})">` +
    p(`M50 70L${50 - sw * 0.5} 106H${50 + sw * 0.5}Z`, L.trim, 'opacity=".95"') +
    p(`M50 60H110V110H66C60 96 60 84 50 78Z`, '#1a0b3a', 'opacity=".22"') + `</g>` + p(torso, 'none', ink());
  body += p(neck, bareNeck ? skin : L.maskColor, ink(2.2)) + p(`M${50 - nw + 1} 66C${50 - 3} 74 ${50 + 3} 74 ${50 + nw - 1} 66V72C${50 + 3} 78 ${50 - 3} 78 ${50 - nw + 1} 72Z`, '#1a0b3a', 'opacity=".35"');
  if (L.cape) body += mirror(p(`M${50 - nw - 1} 71C${50 - sw * 0.7} 74 ${50 - sw} 78 ${50 - sw - 3} 90C${50 - sw * 0.6} 82 ${50 - nw} 82 48 86Z`, L.cape, ink(2.2)));
  if (ex.has('collar')) body += mirror(p(`M47 84L${50 - nw - 8} 56L${50 - nw - 15} 60C${50 - nw - 14} 74 ${50 - nw - 6} 84 47 90Z`, L.cape || L.extraColor, ink(2.2)));
  if (ex.has('spikes')) body += mirror([0, 1, 2].map((i) => p(`M${50 - sw + i * 7} ${82 - i * 3}l1 -11l6 8Z`, L.extraColor, ink(1.8))).join(''));
  if (ex.has('fur')) body += p(`M${50 - sw} 86l3 -9l5 3l3 -7l5 4l4 -6l5 6l5 -4l5 5l5 -5l4 6l5 -3l4 6l4 -2l3 9C${50 + sw * 0.5} 92 ${50 - sw * 0.5} 92 ${50 - sw} 86Z`, L.extraColor, ink(2));

  // behind the head
  if (ex.has('halo')) back = `<circle cx="50" cy="42" r="31" fill="${light(L.extraColor, 0.5)}" ${ink(2)}/><circle cx="50" cy="42" r="25" fill="none" stroke="${L.extraColor}" stroke-width="3"/>` + back;
  if (ex.has('flames') || L.body === 'energy') { const c = ex.has('flames') ? L.extraColor : L.skin;
    back += p('M28 58C16 48 24 38 21 26C28 30 28 24 31 14C36 20 38 14 42 4C46 12 50 10 54 1C56 11 62 12 65 7C66 16 71 18 78 16C74 26 80 32 82 40C78 42 80 52 72 60Z', c, ink()) + p('M32 54C26 44 31 38 30 29C35 31 37 26 39 19C43 24 47 22 51 13C54 20 58 22 63 19C63 26 68 28 70 30C68 38 74 42 68 54Z', light(c, 0.55)); }
  if (ex.has('smoke')) back += [[24, 30, 9], [76, 26, 10], [30, 14, 8], [70, 12, 7], [18, 50, 7], [84, 48, 8]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${L.extraColor}" ${ink(2)}/>`).join('');
  const hr = L.hairColor, HB = { // back hair
    long: 'M29 38C26 12 74 12 71 38C73 56 78 72 76 86C66 88 60 82 60 70H40C40 82 34 88 24 86C22 72 27 56 29 38Z',
    flow: 'M29 38C24 8 78 6 74 34C80 44 88 52 96 50C90 58 94 66 98 72C86 72 84 82 90 90C74 90 64 82 62 70H38C36 82 28 86 20 84C26 70 27 56 29 38Z',
    bob: 'M29 38C26 13 74 13 71 38C74 50 75 58 73 66C66 68 62 64 62 58H38C38 64 34 68 27 66C25 58 26 50 29 38Z',
    ponytail: 'M58 20C74 4 94 18 88 40C86 52 92 60 86 72C80 62 76 60 76 46C76 34 68 30 62 30Z', wild: 'M30 60L18 62L25 50L12 44L24 36L13 24L28 25L25 9L40 17L47 3L56 15L70 5L71 20L87 17L78 32L90 40L77 46L86 58L70 58Z',
    curly: 'M28 60C18 58 18 48 23 44C15 38 20 28 26 28C24 16 36 12 41 15C46 7 58 8 61 15C70 11 78 20 74 28C82 30 84 40 77 45C82 50 80 60 71 60Z',
    afro: 'M50 4C78 4 86 28 80 44C76 58 66 60 50 60C34 60 24 58 20 44C14 28 22 4 50 4Z', braid: 'M60 26C80 22 84 44 78 54C84 60 80 66 78 70C84 76 78 84 74 90C70 82 70 78 72 72C68 66 68 60 72 54C70 42 64 34 58 32Z' };
  if (HB[L.hair] && !['full', 'cowl', 'helmet', 'hood'].includes(L.mask) || (HB[L.hair] && ['long', 'flow', 'ponytail', 'braid', 'wild'].includes(L.hair) && L.mask !== 'hood')) back += p(HB[L.hair], hr, ink()) ;
  if (L.hair === 'bun') back += `<circle cx="50" cy="13" r="9" fill="${hr}" ${ink()}/>`;
  if (ex.has('hoodup') || L.mask === 'hood') back += p('M50 3C76 6 82 34 78 58C76 70 70 80 62 84H38C30 80 24 70 22 58C18 34 24 6 50 3Z', L.mask === 'hood' ? L.maskColor : L.extraColor, ink());
  if (ex.has('tentacles')) back += mirror(line('M30 62C14 66 10 52 16 44S10 28 4 32', 9) + line('M30 62C14 66 10 52 16 44S10 28 4 32', 4.5, L.extraColor) + line('M34 70C22 82 10 78 6 68', 9) + line('M34 70C22 82 10 78 6 68', 4.5, L.extraColor));

  // ears
  if (['human', 'titan'].includes(L.body) && ['none', 'domino', 'visor', 'halfmask'].includes(L.mask) && !['long', 'bob', 'flow', 'curly', 'afro', 'wild'].includes(L.hair)) head += mirror(p(ex.has('pointedears') ? 'M33 40L22 32C23 44 27 52 34 53Z' : 'M33 42C27 38 26 52 34 54Z', skin, ink(2.2)));
  else if (ex.has('pointedears')) head += mirror(p('M33 38L19 26C21 42 26 50 34 51Z', face, ink(2.2)));

  // head
  head += p(headD, face, ink(2.8));
  const inner = [];
  inner.push(p('M58 10H90V90H50C62 78 66 56 58 40Z', shade(face, 0.55), 'opacity=".38"'));
  const mk = L.maskColor, mt = L.maskTrim;
  if (L.body === 'rock' || ex.has('cracks')) inner.push(line('M42 18L45 30L37 36M58 20L56 31L64 37M32 52L41 55L39 66M68 50L60 56L62 67M46 72L50 64L55 72', 1.8, shade(face, 0.7)));
  if (ex.has('scales')) inner.push([[36, 30], [44, 26], [56, 26], [64, 30], [36, 60], [64, 60], [42, 65], [58, 65]].map(([x, y]) => line(`M${x - 3.5} ${y}q3.5 4.5 7 0`, 1.6, shade(face, 0.65))).join(''));
  if (ex.has('stars')) inner.push([[38, 30, 1.6], [58, 27, 1.2], [47, 24, 1], [63, 38, 1.4], [37, 60, 1.1], [58, 62, 1.6], [48, 34, 0.9], [44, 66, 1]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#fff"/>`).join(''));
  if (ex.has('circuit')) inner.push(line('M34 34H41V41M66 34H59V28M36 60H43L46 66M64 58H57V66', 1.7, L.extraColor));
  if (ex.has('facepaint')) inner.push(p('M31 44H69V53H31Z', L.extraColor, 'opacity=".92"'));
  if (L.mask === 'cowl') inner.push(p('M20 0H80V50L70 56L57 52L50 58L43 52L30 56L20 50Z', mk, ink(2.2)) + p('M58 0H80V50L70 56L60 53Z', '#1a0b3a', 'opacity=".3"'));
  if (L.mask === 'domino') inner.push(p('M28 40C38 37 46 40 50 42C54 40 62 37 72 40L70 52C62 55 55 53 50 49C45 53 38 55 30 52Z', mk, ink(1.8)));
  if (L.mask === 'halfmask') inner.push(p('M28 53C40 50 44 48 50 48C56 48 60 50 72 53V80H28Z', mk, ink(2.2)) + line('M44 60H56M45 64H55', 1.6, mt));
  if (L.mask === 'faceplate') inner.push(p('M36 34L44 38H56L64 34L63 54L57 66H43L37 54Z', mt, ink(2)) + line('M44 61H56', 1.8));
  if (L.mask === 'full') inner.push(mt.toLowerCase() !== mk.toLowerCase() ? line('M50 20V34M50 58V71', 2.4, mt) : '');
  if (L.mask === 'hood') inner.push(p('M20 0H80V40C66 34 34 34 20 40Z', '#1a0b3a', 'opacity=".55"'));
  head += `<clipPath id="h${id}"><path d="${headD}"/></clipPath><g clip-path="url(#h${id})">${inner.join('')}</g>` + p(headD, 'none', ink(2.8));

  // features
  const open = !covered, lipless = ['halfmask'].includes(L.mask) || covered;
  const dark = lum(face) < 0.06, featC = dark ? light(face, 0.55) : INK; let f = '';
  const ey = L.body === 'bighead' ? 48 : 46;
  const eyeZone = L.mask === 'cowl' || L.mask === 'domino' ? mk : face;
  const E = {
    plain: () => mirror((['cowl', 'domino'].includes(L.mask) ? p(`M37 ${ey - 2}Q42 ${ey - 5} 47 ${ey}Q42 ${ey + 3} 37 ${ey - 2}Z`, '#fff', ink(1.2)) : '') + `<ellipse cx="42" cy="${ey}" rx="2.1" ry="2.7" fill="${['cowl', 'domino'].includes(L.mask) ? INK : featC}"/>` + (['cowl'].includes(L.mask) ? '' : line(`M36.5 ${ey - 6.5}Q41 ${ey - 9.5} 46.5 ${ey - 6}`, 2.3, L.hair !== 'none' && !dark && lum(L.hairColor) < 0.5 ? shade(L.hairColor, 0.3) : featC))),
    white: () => mirror(p(`M35.5 ${ey - 4}L47 ${ey}Q42 ${ey + 4.5} 37 ${ey + 2}Z`, '#ffffff', ink(1.6))),
    glow: () => mirror(p(`M35 ${ey - 4.5}L47.5 ${ey}Q42 ${ey + 5} 36.5 ${ey + 2}Z`, L.eyeColor, ink(1.6)) + `<ellipse cx="41.5" cy="${ey - 0.3}" rx="2.4" ry="1.3" fill="#fff"/>`),
    slit: () => mirror(p(`M36 ${ey}Q42 ${ey - 5.5} 47.5 ${ey + 1}Q42 ${ey + 4} 36 ${ey}Z`, L.eyeColor, ink(1.5)) + `<ellipse cx="42" cy="${ey - 0.6}" rx="1" ry="2.7" fill="${INK}"/>`),
    goggles: () => line(`M30 ${ey}H70`, 4) + mirror(`<circle cx="41" cy="${ey}" r="6.6" fill="${L.eyeColor}" ${ink(2.4)}/><path d="M37.5 ${ey - 1}q2 -4 5 -3" stroke="#fff" stroke-width="1.8" fill="none" stroke-linecap="round"/>`),
    single: () => `<ellipse cx="50" cy="${ey - 2}" rx="8" ry="6" fill="#fff" ${ink(2)}/><circle cx="50" cy="${ey - 2}" r="3.2" fill="${L.eyeColor === '#ffffff' ? INK : L.eyeColor}"/>`,
    bigwhite: () => mirror(p(`M33.5 ${ey - 9}C41 ${ey - 9} 48 ${ey - 2} 48 ${ey + 4}C44 ${ey + 9} 34 ${ey + 6} 33.5 ${ey - 9}Z`, L.eyeColor, ink(2.2))),
    cross: () => mirror(line(`M38.5 ${ey - 3.5}L45.5 ${ey + 3.5}M45.5 ${ey - 3.5}L38.5 ${ey + 3.5}`, 2.6, featC)), none: () => '' };
  if (L.mask === 'visor') f += p('M28 40H72V51H28Z', mk, ink(2.4)) + p('M33 43.5H67V47.5H33Z', L.eyeColor === '#ffffff' ? mt : L.eyeColor) + line('M36 44.8H46', 1.4, '#fff');
  else if (L.body === 'skull') f += mirror(`<ellipse cx="41.5" cy="45" rx="6.4" ry="7" fill="${INK}"/>` + (L.eyes === 'glow' ? `<circle cx="41.5" cy="45" r="2.7" fill="${L.eyeColor}"/>` : '')) + p('M50 51L46.5 58H53.5Z', INK) + line('M40 63H60M44 60V68M48 60V69M52 60V69M56 60V68', 1.6);
  else f += (E[L.eyes] || E.plain)();
  if (open && L.body !== 'skull') {
    if (['human', 'titan', 'energy', 'bighead'].includes(L.body) && L.mask !== 'halfmask') f += line('M51 50L53 56L49.5 57', 1.5, featC);
    if (L.body === 'beast') f += p('M43 53H57L50 60Z', INK) + line('M50 60V64M50 64Q44 69 39 64M50 64Q56 69 61 64', 1.8, featC) + mirror(p('M42.5 65l2.8 5l1.8 -4Z', '#fff', ink(1)));
    else if (L.body === 'robot') f += line('M42 61H58M45 58V64M50 58V64M55 58V64', 1.6, featC);
    else if (!lipless) {
      if (ex.has('fangs')) f += p('M39 60Q50 58 61 60Q58 69 50 69Q42 69 39 60Z', '#3a0a12', ink(1.6)) + p('M41 60.4l2 4l2 -4.2ZM55 60.2l2 4.2l2 -4ZM46 60l1.6 2.6l1.6 -2.7ZM50.8 60l1.6 2.7l1.6 -2.6Z', '#fff');
      else f += line(L.body === 'titan' ? 'M40 63Q50 60 60 63' : 'M44 62.5Q50 64.5 56.5 61.5', 2, featC);
    }
    if (L.body === 'titan' || ex.has('chinlines')) f += line('M43 68V74M47.6 68V76M52.4 68V76M57 68V74', 1.6, shade(face, 0.7));
  } else if (L.mask === 'full' && ex.has('fangs')) f += p('M33 57Q50 53 67 57Q63 71 50 71Q37 71 33 57Z', '#3a0a12', ink(1.8)) + p('M35 57l3 6l3 -7ZM42 55.6l2.6 6l2.6 -6.4ZM52.8 55.2l2.6 6.4l2.6 -6ZM59 56l3 7l3 -6ZM40 69l2.6 -5l2.6 6ZM47.6 71l2.4 -5l2.4 5ZM54.8 70l2.6 -6l2.6 5Z', '#fff');
  if (ex.has('gills')) f += mirror(line('M35 56l4 1M35.5 59.5l4 1M37 63l3.4 1', 1.5, shade(face, 0.7)));
  if (ex.has('scar')) f += line('M58 36L63 58', 2, shade(face, 0.6)) + line('M58.5 42l4 -1M60 48l4 -1', 1.4, shade(face, 0.6));
  if (ex.has('stubble')) f += [[40, 62], [43, 66], [48, 68], [53, 68], [57, 66], [60, 62], [38, 58], [62, 58]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r=".9" fill="${shade(face, 0.7)}"/>`).join('');
  const hc = L.hair === 'none' ? (L.extraColor && L.extraColor !== L.trim ? L.extraColor : L.hairColor) : hr;
  if (ex.has('beard')) f += p('M33 52C36 60 42 57 50 58C58 57 64 60 67 52C67 66 59 75 50 75C41 75 33 66 33 52ZM44 62Q50 66 56 62Q50 60 44 62Z', hc, `${ink(2)} fill-rule="evenodd"`);
  if (ex.has('fullbeard')) f += p('M32 50C36 59 42 56 50 57C58 56 64 59 68 50C70 66 64 78 57 84C54 88 46 88 43 84C36 78 30 66 32 50ZM44 62Q50 66 56 62Q50 60 44 62Z', hc, `${ink(2.2)} fill-rule="evenodd"`);
  if (ex.has('goatee')) f += p('M45 65Q50 67 55 65L53 74Q50 76 47 74Z', hc, ink(1.6)) + line('M42 60Q46 57.6 50 59Q54 57.6 58 60', 2.4, hc);
  if (ex.has('moustache')) f += p('M50 57.5C46 55.5 41 58 39 62.5C44 62 48 62 50 60C52 62 56 62 61 62.5C59 58 54 55.5 50 57.5Z', hc, ink(1.4));
  if (ex.has('tusks')) f += mirror(p('M41 66C38 60 38 55 40 51C42 56 44 60 46 64Z', '#fff7df', ink(1.7)));
  if (ex.has('glasses')) f += mirror(`<circle cx="41.5" cy="46" r="6" fill="#fff" fill-opacity=".35" ${ink(2)}/>`) + line('M47.5 46H52.5', 2);
  if (ex.has('eyepatch')) f += line('M31 34L68 42', 2.2) + p('M52 40H65L63 51L58 53L53 50Z', INK);

  // hair in front
  const showHair = ['none', 'domino', 'visor', 'halfmask', 'faceplate'].includes(L.mask) && !(L.mask === 'faceplate');
  const HF = {
    short: 'M31 42C28 16 44 13 53 15C70 15 73 28 69 42C67 36 66 32 62 30C52 33 44 32 39 28C35 32 33 36 31 42Z', crop: 'M32 36C31 17 69 17 68 36C62 26 38 26 32 36Z',
    slick: 'M31 41C27 18 42 12 54 13C70 14 74 27 69 41C68 32 64 25 50 24C38 25 33 32 31 41Z', spiky: 'M31 42L25 29L33 30L30 15L41 21L46 8L54 19L65 9L65 22L77 20L69 32L69 42C66 32 58 30 50 31C42 30 34 33 31 42Z',
    long: 'M30 46C26 16 44 14 51 16C62 13 74 20 70 46C67 38 62 32 52 26C44 32 34 36 30 46Z', flow: 'M30 46C26 12 48 11 53 14C68 12 75 24 70 46C68 36 62 30 46 25C40 32 33 36 30 46Z', bob: 'M30 46C26 15 48 13 52 15C68 13 74 22 70 46C68 34 60 34 50 34C40 34 32 34 30 46Z',
    ponytail: 'M31 40C28 15 72 15 69 40C64 26 36 26 31 40Z', braid: 'M31 40C28 15 72 15 69 40C64 27 52 24 48 22C42 26 34 30 31 40Z', bun: 'M31 40C28 15 72 15 69 40C64 27 36 27 31 40Z', mohawk: 'M43 30L40 12L46 5L54 5L60 12L57 30C53 27 47 27 43 30Z',
    curly: 'M30 42C24 36 28 28 32 29C32 20 40 18 44 21C48 15 57 16 59 21C66 18 72 26 68 30C74 34 72 40 70 42C66 34 60 36 56 32C52 36 46 35 43 32C39 36 33 34 30 42Z', afro: 'M31 42C30 26 70 26 69 42C74 22 62 14 50 14C38 14 26 22 31 42Z',
    wild: 'M30 44L24 32L33 31L30 18L42 24L48 12L55 23L67 14L67 28L77 27L70 44C64 32 56 36 50 30C44 36 36 32 30 44Z', fins: 'M30 46C28 34 24 22 14 12C28 12 38 14 50 26C62 14 72 12 86 12C76 22 72 34 70 46C67 36 60 32 50 34C40 32 33 36 30 46Z' };
  if (HF[L.hair] && showHair) { const d = HF[L.hair]; over += p(d, hr, ink(2.6)) + `<clipPath id="r${id}"><path d="${d}"/></clipPath><g clip-path="url(#r${id})">${p('M58 0H100V60H64Z', '#1a0b3a', 'opacity=".28"')}${line('M36 27Q42 19 52 19', 2.4, light(hr, lum(hr) < 0.05 ? 0.38 : 0.55))}</g>`; }
  // headgear
  if (L.mask === 'helmet') over += p('M28 60C24 14 40 11 50 11C60 11 76 14 72 60L62 66L61 47C58 38 54 38 50 45C46 38 42 38 39 47L38 66Z', mk, ink()) + line('M50 12V38', 3, mt) + p('M62 20C72 28 72 44 71 58L63 64L62 46Z', '#1a0b3a', 'opacity=".28"');
  if (L.mask === 'cowl' && mt.toLowerCase() !== mk.toLowerCase()) over += line('M50 21V32', 2.6, mt);
  if (ex.has('headband')) over += p('M31 32C40 28 60 28 69 32L69 38C60 34 40 34 31 38Z', L.extraColor, ink(2));
  if (ex.has('crown')) over += p('M32 30L28 9L39 19L50 5L61 19L72 9L68 30C58 25 42 25 32 30Z', L.extraColor, ink());
  if (ex.has('horns')) over += mirror(p('M37 24C28 20 22 12 24 1C30 9 38 12 45 19Z', L.extraColor, ink()));
  if (ex.has('ramhorns')) over += mirror(p('M38 24C22 12 8 24 12 40C14 50 26 52 28 43C22 45 18 39 21 33C24 27 31 29 35 34Z', L.extraColor, ink()));
  if (ex.has('antlers')) over += mirror(line('M40 22C32 16 30 10 30 1M33 13C26 13 21 10 17 4M36 18C28 21 20 20 13 15', 6.4) + line('M40 22C32 16 30 10 30 1M33 13C26 13 21 10 17 4M36 18C28 21 20 20 13 15', 2.8, L.extraColor));
  if (ex.has('headwings')) over += mirror(p('M33 38C22 36 14 26 12 11C19 17 22 16 26 17C24 21 29 21 31 24C30 28 34 29 35 32Z', L.extraColor, ink(2.3)) + line('M18 20L32 34M23 21L33 31', 1.3));
  if (ex.has('catears')) over += mirror(p('M34 28L28 8L46 19Z', ['full', 'cowl', 'helmet'].includes(L.mask) ? mk : L.extraColor, ink()));
  if (ex.has('antennae')) over += mirror(line('M43 22C40 12 34 8 28 8', 3) + `<circle cx="27" cy="8" r="3.6" fill="${L.extraColor}" ${ink(2)}/>`);
  if (ex.has('hat')) over += p('M20 28C34 34 66 34 80 28C74 24 68 23 66 22L63 6C56 2 44 2 37 6L34 22C32 23 26 24 20 28Z', L.extraColor, ink()) + line('M35 21C44 25 56 25 65 21', 3);
  if (ex.has('gem')) over += p('M50 25L55 31L50 38L45 31Z', L.extraColor, ink(2)) + line('M48 30L50 27.6', 1.5, '#fff');
  if (ex.has('earpiece')) over += `<circle cx="32" cy="47" r="4" fill="${L.extraColor}" ${ink(2)}/>` + line('M33 50Q36 58 42 59', 1.8);
  if (ex.has('lightning')) over += mirror(p('M20 30L10 46L17 46L11 62L26 42L18 42L25 30Z', L.extraColor, ink(2)));

  const bg = opt.bg ? `<rect width="100" height="100" fill="${opt.bg}"/>` + (opt.dots ? `<g fill="${opt.dots}">${dots(id)}</g>` : '') : '';
  const lift = L.build === 'giant' ? 'translate(4 9) scale(.92)' : '';
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"${opt.attrs ? ' ' + opt.attrs : ''}>${bg}${back}${body}<g transform="${lift}">${head}${f}${over}</g></svg>`;
}
function dots() { let s = ''; for (let y = 0; y < 13; y++) for (let x = 0; x < 13; x++) { const cx = x * 8 + (y % 2) * 4, cy = y * 8, r = 3.4 * Math.max(0, (cx + (100 - cy)) / 200 - 0.28) * 1.5; if (r > 0.5) s += `<circle cx="${cx}" cy="${cy}" r="${r.toFixed(1)}"/>`; } return s; }
