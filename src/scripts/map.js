import { interpolateZoom } from 'd3-interpolate';
import { MOTIF, CUT, DISC, KRACKLE } from './motifs.js';
import { TIERS, tierOf } from '../lib/scale.mjs';
const INK = '#17120f', GROUND = new Set(['country', 'city', 'district', 'site', 'region', 'station', 'moon']);
let W = 0, H = 0, dpr = 1, cam = { x: 0, y: 0, k: 1 }, sel = null, hot = null, raf = 0, dots, stars, bg;
const ask = () => { raf ||= requestAnimationFrame(draw); };
const $ = (q) => document.querySelector(q); const cv = $('#map'), cx = cv.getContext('2d');
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const css = getComputedStyle(document.documentElement); const DISPLAY = css.getPropertyValue('--display').trim(), TEXT = css.getPropertyValue('--text').trim();
const res = await fetch(cv.dataset.src); const D = await res.json(); const order = JSON.parse(cv.dataset.order); const { S: TS, cols } = order;
const slot = new Map(order.order.map((id, i) => [id, i])); const sheet = new Image(); sheet.onload = () => ask(); sheet.src = cv.dataset.tokens;
// nodes: absolute circles in a world where everything has radius 100
const TALL = innerHeight > innerWidth * 1.05, BOX = TALL ? D.tallBox : D.box;
const N = D.nodes.map(([id, t, p, x, y, r], i) => { if (TALL && p === 0 && D.tall[id]) [x, y, r] = D.tall[id]; return { i, id, t, p, x, y, r, kids: [] }; });
for (const n of N) { const q = N[n.p]; if (!q) continue; q.kids.push(n); n.x = q.x + (n.x * q.r) / 100; n.y = q.y + (n.y * q.r) / 100; n.r = (n.r * q.r) / 100; n.up = q; }
const at = new Map(); for (const n of N) if (!at.has(n.id) || n.t === 1) at.set(n.id, n); const isWho = (n) => n.t === 1 || n.t === 4;
for (const n of N) { if (isWho(n)) { const a = n.t === 1 ? D.c[n.id] : D.s[n.id]; n.name = a[0]; n.score = a[1]; } else if (n.t !== 3) { const a = D.p[n.id]; Object.assign(n, { name: a[0], kind: a[1], color: a[2], accent: a[3], motif: MOTIF[a[4]], line: a[5], num: a[6], shape: GROUND.has(a[1]) ? CUT[n.i % 8] : DISC, dark: lum(a[2]) < 0.2 }); } else n.name = 'Everything'; }
function lum(h) { const v = [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255); return 0.3 * v[0] ** 2.2 + 0.59 * v[1] ** 2.2 + 0.11 * v[2] ** 2.2; }
function tile(size, fn) { const c = document.createElement('canvas'); c.width = c.height = size * dpr; const g = c.getContext('2d'); g.scale(dpr, dpr); fn(g); const p = cx.createPattern(c, 'repeat'); p.setTransform(new DOMMatrix().scale(1 / dpr)); return p; }
function size() { const b = cv.getBoundingClientRect(); dpr = Math.min(2, devicePixelRatio || 1); const first = !W, ow = W, oh = H; W = b.width; H = b.height; cv.width = W * dpr; cv.height = H * dpr;
  dots = tile(7, (g) => { g.fillStyle = 'rgba(23,18,15,.2)'; for (const [x, y] of [[1.75, 1.75], [5.25, 5.25]]) { g.beginPath(); g.arc(x, y, 1.25, 0, 7); g.fill(); } });
  bg = tile(14, (g) => { g.fillStyle = 'rgba(255,255,255,.5)'; for (const [x, y] of [[3.5, 3.5], [10.5, 10.5]]) { g.beginPath(); g.arc(x, y, 2.3, 0, 7); g.fill(); } });
  stars = tile(120, (g) => { g.fillStyle = 'rgba(255,255,255,.75)'; for (const [x, y, r] of [[12, 20, 1.4], [70, 9, 0.9], [44, 52, 1], [100, 66, 1.6], [22, 92, 1], [80, 108, 1.2], [58, 84, 0.7], [110, 30, 0.8]]) { g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); } });
  if (first || !ow) cam = fit(at.get('root')); else cam.k *= Math.min(W, H) / Math.min(ow, oh); clamp(); ask(); }
const open = () => !$('#card').hidden;
function fit(n, pad = 1.12) { const side = open() && W > 820 ? 380 : 0, foot = open() && W <= 820 ? H * 0.42 : 0; const top = n.t === 3 ? 0 : W > 820 ? 70 : 60, low = n.t === 3 && !foot ? (W > 820 ? 66 : 70) : 0; const w = W - side, h = H - foot - top - low; const k = n.t === 3 ? Math.min(w / (2 * BOX[0] + 6), h / (2 * BOX[1] + 6)) : Math.min(w, h) / (2 * n.r * pad); return { x: n.x + side / 2 / k, y: n.y + (foot + low - top) / 2 / k, k }; }
const kMax = () => 7e8; const kMin = () => 0.7 * Math.min(W / (2 * BOX[0]), H / (2 * BOX[1]));
function clamp() { cam.k = Math.max(kMin(), Math.min(kMax(), cam.k)); cam.x = Math.max(-115, Math.min(115, cam.x)); cam.y = Math.max(-115, Math.min(115, cam.y)); }

const labels = [], badges = [], big = new Map();
function hi(id) { let im = big.get(id); if (!im) { im = new Image(); im.onload = ask; im.src = '/p/' + id + '.webp?v=' + order.v; big.set(id, im); if (big.size > 90) big.delete(big.keys().next().value); } return im.complete && im.naturalWidth ? im : null; }
let ready = false;
function draw() { raf = 0; if (!ready) return; cx.setTransform(dpr, 0, 0, dpr, 0, 0); cx.globalAlpha = 1; cx.fillStyle = css.getPropertyValue('--sky').trim() || '#ffd400'; cx.fillRect(0, 0, W, H); cx.fillStyle = bg; cx.fillRect(0, 0, W, H);
  labels.length = badges.length = 0; for (const n of at.get('root').kids) node(n, 1);
  labels.sort((a, b) => a.pr - b.pr); const boxes = []; for (const l of labels) tag(l, boxes); crumbs(); }
function node(n, alpha) { const r = n.r * cam.k; if (r < 1.3) return; const x = (n.x - cam.x) * cam.k + W / 2, y = (n.y - cam.y) * cam.k + H / 2, m = r * 1.2; if (x + m < 0 || x - m > W || y + m < 0 || y - m > H) return;
  isWho(n) ? who(n, x, y, r, alpha) : place(n, x, y, r, alpha); }
function shape(p, x, y, r) { cx.save(); cx.translate(x, y); cx.scale(r, r); return () => cx.restore(); }
function place(n, x, y, r, alpha) { cx.globalAlpha = alpha; const huge = r > Math.hypot(W, H) * 2.2; const lw = Math.max(1.6, Math.min(5, r * 0.045));
  if (n.t === 2 && r > 26 && !huge) { shape(0, x, y, r); cx.fillStyle = INK; cx.fill(KRACKLE[n.i % 5]); cx.restore(); }
  const end = shape(0, x, y, r); cx.fillStyle = n.color; cx.fill(n.shape); end();
  if (r > 7) { cx.save(); cx.translate(x, y); cx.scale(r, r); cx.clip(n.shape);
    if (n.kind === 'galaxy' && r > 16) { cx.strokeStyle = n.accent; cx.lineWidth = 0.13; cx.globalAlpha = alpha * 0.8; for (const q of [0, Math.PI]) { cx.beginPath(); for (let i = 0; i < 26; i++) { const a = q + i * 0.21, d = 0.06 + i * 0.042; cx.lineTo(Math.cos(a) * d, Math.sin(a) * d * 0.8); } cx.stroke(); } cx.globalAlpha = alpha; }
    if (n.motif && r > 13) { cx.fillStyle = n.accent; cx.fill(n.motif); }
    cx.scale(1 / r, 1 / r); cx.translate(-x, -y);
    if (n.t === 2 && r < 90 && D.face[n.id] && slot.has(D.face[n.id]) && sheet.naturalWidth) { const i = slot.get(D.face[n.id]), q = r * 0.98; cx.globalAlpha = alpha * (n.kids.length ? Math.max(0, Math.min(1, (74 - r) / 26)) : 1); if (cx.globalAlpha > 0) cx.drawImage(sheet, (i % cols) * TS, Math.floor(i / cols) * TS, TS, TS, x - q, y - q, q * 2, q * 2); cx.globalAlpha = alpha; }
    if (r > 20) { if (n.dark && (n.t === 2 || n.kind === 'galaxy' || n.kind === 'system')) { cx.fillStyle = stars; cx.fillRect(0, 0, W, H); }
      if (!huge) { cx.beginPath(); cx.arc(x, y, r * 1.3, 0, 7); cx.arc(x - r * 0.22, y - r * 0.22, r * 0.98, 0, 7, true); cx.fillStyle = dots; cx.fill(); } }
    cx.restore(); }
  if (!huge) { shape(0, x, y, r); cx.lineWidth = lw / r; cx.lineJoin = 'round'; cx.strokeStyle = INK; cx.stroke(n.shape); cx.restore(); if (sel === n || hot === n) { shape(0, x, y, r + lw * 1.4); cx.lineWidth = 3.5 / r; cx.strokeStyle = sel === n ? '#ffffff' : INK; cx.stroke(n.shape); cx.restore(); } }
  const inside = Math.max(0, Math.min(1, (r - 38) / 34)) * alpha; const full = r > Math.min(W, H) * 0.62;
  if (r > 15 && !full && alpha > 0.5) labels.push({ n, x, y: inside > 0.4 && n.kids.length ? y - r * 0.8 : y + (r < 62 || (n.t === 2 && D.face[n.id] && r < 74) ? r + 10 : r * 0.25), s: Math.max(11, Math.min(26, r * (n.kids.length ? 0.15 : 0.2))), pr: (n.t === 2 ? 0 : 1) - r / 1e5, max: Math.max(80, r * 1.7) });
  if (inside > 0.02 && n.kids.length) for (const k of n.kids) node(k, inside); cx.globalAlpha = 1; }
function who(n, x, y, r, alpha) { cx.globalAlpha = alpha; const i = slot.get(n.id); const im = r > 52 ? hi(n.id) : null; const t = TIERS[tierOf(n.score)];
  if (im) { cx.save(); cx.beginPath(); cx.arc(x, y, r, 0, 7); cx.fillStyle = t.color; cx.fill(); cx.clip(); const q = r * 0.79; cx.beginPath(); cx.arc(x, y, q, 0, 7); cx.clip(); cx.drawImage(im, x - q, y - q, q * 2, q * 2); cx.restore(); cx.strokeStyle = INK; for (const [d, w] of [[r * 0.97, 0.05], [q, 0.03]]) { cx.beginPath(); cx.arc(x, y, d, 0, 7); cx.lineWidth = Math.max(1.5, Math.min(6, r * w)); cx.stroke(); } }
  else if (sheet.complete && sheet.naturalWidth && r > 2.4) cx.drawImage(sheet, (i % cols) * TS, Math.floor(i / cols) * TS, TS, TS, x - r, y - r, r * 2, r * 2);
  else { cx.beginPath(); cx.arc(x, y, r, 0, 7); cx.fillStyle = t.color; cx.fill(); }
  if (sel === n || hot === n) { cx.beginPath(); cx.arc(x, y, r + 3, 0, 7); cx.lineWidth = 4; cx.strokeStyle = sel === n ? '#fff' : INK; cx.stroke(); }
  if (r > 17) { const s = Math.min(26, r * 0.42); cx.font = `${s}px ${DISPLAY}`; const w = Math.max(s * 1.5, cx.measureText(n.score).width + s * 0.7), bx = x + r * 0.72, by = y - r * 0.72; cx.beginPath(); cx.roundRect(bx - w / 2, by - s * 0.68, w, s * 1.36, s * 0.35); cx.fillStyle = t.color; cx.fill(); cx.lineWidth = Math.max(1.5, s * 0.12); cx.strokeStyle = INK; cx.stroke(); cx.fillStyle = INK; cx.textAlign = 'center'; cx.textBaseline = 'middle'; cx.fillText(n.score, bx, by + s * 0.05); badges.push([bx - w / 2, by - s * 0.5, bx + w / 2, by + s * 0.5]);
    if (r > 21) labels.push({ n, x, y: y + r + Math.min(13, r * 0.24), s: Math.max(11, Math.min(18, r * 0.27)), pr: 2 - r / 1e5, who: 1, max: r * 2.6 }); }
  cx.globalAlpha = 1; }
function tag(l, boxes) { cx.font = l.who ? `700 ${l.s}px ${TEXT}` : `${l.s}px ${DISPLAY}`; cx.textAlign = 'center'; cx.textBaseline = 'middle'; let rows = [l.n.name];
  if (cx.measureText(l.n.name).width > l.max && l.n.name.includes(' ')) { const w = l.n.name.split(' '); let best = 1, d = 1e9; for (let i = 1; i < w.length; i++) { const q = Math.abs(w.slice(0, i).join(' ').length - w.slice(i).join(' ').length); if (q < d) { d = q; best = i; } } rows = [w.slice(0, best).join(' '), w.slice(best).join(' ')]; }
  const w = Math.max(...rows.map((q) => cx.measureText(q).width)), h = rows.length * l.s * 1.05; const b = [l.x - w / 2 - 2, l.y - h / 2, l.x + w / 2 + 2, l.y + h / 2]; if (b[2] < 0 || b[0] > W || b[3] < 0 || b[1] > H) return;
  const over = (o) => b[0] < o[2] && b[2] > o[0] && b[1] < o[3] && b[3] > o[1]; if (boxes.some(over) || (l.who && l.n !== sel && badges.some(over))) return; boxes.push(b); // a name never covers someone else's score
  cx.lineJoin = 'round'; cx.lineWidth = l.s * 0.34; cx.strokeStyle = l.who ? '#fff' : INK; cx.fillStyle = l.who ? INK : '#fff'; rows.forEach((q, i) => { const y = l.y + (i - (rows.length - 1) / 2) * l.s * 1.05; cx.strokeText(q, l.x, y); cx.fillText(q, l.x, y); }); }

// where am I: the smallest place that fills the view
const trail = $('#trail'); let trailKey = '';
function crumbs() { let n = at.get('root'), go = true; const path = [n]; const px = cam.x, py = cam.y; while (go) { go = false; for (const k of n.kids) if (!isWho(k) && k.r * cam.k > Math.min(W, H) * 0.36 && Math.hypot(k.x - px, k.y - py) < k.r) { n = k; path.push(k); go = true; break; } }
  const key = n.id; if (key === trailKey) return; trailKey = key; cv.dataset.at = key; const last = path.length > 5 ? [path[0], ...path.slice(-4)] : path;
  trail.replaceChildren(...last.map((p, i) => { const li = document.createElement('li'), b = document.createElement('button'); b.type = 'button'; b.textContent = p.name; if (i === last.length - 1) b.setAttribute('aria-current', 'location'); b.onclick = () => fly(p); li.append(b); return li; })); }

let anim = 0;
function fly(n, { instant = false, pad } = {}) { cancelAnimationFrame(anim); const target = isWho(n) ? fit({ ...n, r: n.r * 5 }) : fit(n, pad); if (instant || reduced.matches || kb) { cam = target; clamp(); ask(); return; }
  const m = Math.min(W, H), z = interpolateZoom([cam.x, cam.y, m / cam.k], [target.x, target.y, m / target.k]); const dur = Math.min(1500, Math.max(380, z.duration * 0.42)); const t0 = performance.now(); const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);
  const step = (t) => { const q = Math.min(1, (t - t0) / dur), v = z(ease(q)); cam = { x: v[0], y: v[1], k: m / v[2] }; ask(); if (q < 1) anim = requestAnimationFrame(step); }; anim = requestAnimationFrame(step); }
function hit(px, py) { const wx = (px - W / 2) / cam.k + cam.x, wy = (py - H / 2) / cam.k + cam.y; let n = at.get('root'), out = null, go = true; while (go) { go = false; for (const k of n.kids) { const r = k.r * cam.k; if (r < 5) continue; if (Math.hypot(k.x - wx, k.y - wy) < k.r + (isWho(k) && r < 16 ? 5 / cam.k : 0)) { out = k; n = k; go = !isWho(k) && r > 44; break; } } } return out; }
function zoom(f, px = W / 2, py = H / 2) { cancelAnimationFrame(anim); const wx = (px - W / 2) / cam.k + cam.x, wy = (py - H / 2) / cam.k + cam.y; cam.k *= f; clamp(); cam.x = wx - (px - W / 2) / cam.k; cam.y = wy - (py - H / 2) / cam.k; clamp(); ask(); }

// pointers: drag, pinch, tap
const ptr = new Map(); let moved = 0, vel = null, pinch = 0; const pos = (e) => { const b = cv.getBoundingClientRect(); return [e.clientX - b.left, e.clientY - b.top]; };
cv.addEventListener('pointerdown', (e) => { cancelAnimationFrame(anim); cv.setPointerCapture(e.pointerId); ptr.set(e.pointerId, pos(e)); if (ptr.size === 1) moved = 0; pinch = 0; vel = [0, 0, e.timeStamp]; });
cv.addEventListener('pointermove', (e) => { const p = pos(e); if (!ptr.has(e.pointerId)) { if (e.pointerType === 'mouse') { const h = hit(...p); if (h !== hot) { hot = h; cv.style.cursor = h ? 'pointer' : 'grab'; ask(); } } return; }
  const o = ptr.get(e.pointerId); ptr.set(e.pointerId, p); if (ptr.size === 1) { const dx = p[0] - o[0], dy = p[1] - o[1]; moved += Math.abs(dx) + Math.abs(dy); if (moved > 5) { hot = null; cv.style.cursor = 'grabbing'; cam.x -= dx / cam.k; cam.y -= dy / cam.k; clamp(); const dt = Math.max(1, e.timeStamp - vel[2]); vel = [0.7 * vel[0] + (0.3 * dx) / dt, 0.7 * vel[1] + (0.3 * dy) / dt, e.timeStamp]; ask(); } }
  else if (ptr.size === 2) { const [a, b] = [...ptr.values()], d = Math.hypot(a[0] - b[0], a[1] - b[1]); if (pinch) zoom(d / pinch, (a[0] + b[0]) / 2, (a[1] + b[1]) / 2); pinch = d; moved = 99; } });
const up = (e) => { const had = ptr.delete(e.pointerId); if (!had || ptr.size) { pinch = 0; return; } cv.style.cursor = 'grab'; if (e.type === 'pointercancel') return;
  if (moved <= 5) { const h = hit(...pos(e)); h ? pick(h, true) : close(); }
  else if (!reduced.matches && vel && e.timeStamp - vel[2] < 60 && Math.hypot(vel[0], vel[1]) > 0.15) { let [vx, vy] = vel, t = performance.now(); const glide = (n) => { const dt = Math.min(40, n - t); t = n; cam.x -= (vx * dt) / cam.k; cam.y -= (vy * dt) / cam.k; const f = Math.exp(-dt / 210); vx *= f; vy *= f; clamp(); ask(); if (Math.hypot(vx, vy) > 0.02) anim = requestAnimationFrame(glide); }; anim = requestAnimationFrame(glide); } };
cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up); cv.addEventListener('pointerleave', () => { if (hot) { hot = null; ask(); } });
cv.addEventListener('wheel', (e) => { e.preventDefault(); const d = e.deltaMode ? e.deltaY * 30 : e.deltaY; zoom(Math.exp(-d * (e.ctrlKey ? 0.011 : 0.0022)), ...pos(e)); }, { passive: false });
let kb = false, kbT; addEventListener('keydown', () => { kb = true; clearTimeout(kbT); kbT = setTimeout(() => (kb = false), 400); }, true); addEventListener('pointerdown', () => (kb = false), true);
cv.addEventListener('keydown', (e) => { const s = 70 / cam.k; const m = { ArrowLeft: [-s, 0], ArrowRight: [s, 0], ArrowUp: [0, -s], ArrowDown: [0, s] }[e.key]; if (m) { e.preventDefault(); cam.x += m[0]; cam.y += m[1]; clamp(); ask(); } else if (e.key === '+' || e.key === '=') zoom(1.35); else if (e.key === '-') zoom(1 / 1.35); else if (e.key === 'Enter') { const h = hit(W / 2, H / 2); h && pick(h, true); } else if (e.key === 'Escape') { if (open()) close(); else { const p = at.get(cv.dataset.at); fly(p?.up || at.get('root')); } } });
// the ride: from everything down to one person on one street, then the card opens
let riding = 0; const RIDE = ['earth-616', 'milky-way', 'sol-system', 'earth', 'new-york-city', 'queens', 'spider-man'];
async function ride() { const me = ++riding, stage = cv.parentElement; close(); cam = fit(at.get('root')); ask(); if (reduced.matches) { goto('spider-man', { instant: true }); return; } stage.classList.add('riding'); await new Promise((r) => setTimeout(r, 500));
  for (const id of RIDE) { const n = at.get(id); if (!n || me !== riding) break; const to = isWho(n) ? { ...fit({ ...n, r: n.r * 1.7 }) } : fit(n, 0.92); const m = Math.min(W, H), z = interpolateZoom([cam.x, cam.y, m / cam.k], [to.x, to.y, m / to.k]), dur = Math.max(1100, z.duration * 0.55), t0 = performance.now();
    await new Promise((done) => { const f = (t) => { if (me !== riding) return done(); const q = Math.min(1, (t - t0) / dur), v = z(q * q * (3 - 2 * q)); cam = { x: v[0], y: v[1], k: m / v[2] }; ask(); q < 1 ? requestAnimationFrame(f) : done(); }; requestAnimationFrame(f); }); }
  stage.classList.remove('riding'); if (me === riding) pick(at.get('spider-man'), true); }
const halt = () => { riding++; }; cv.addEventListener('pointerdown', halt, true); cv.addEventListener('wheel', halt, { capture: true, passive: true }); cv.addEventListener('keydown', halt, true); $('#ride').onclick = () => { kb = false; ride(); };
$('#in').onclick = () => zoom(1.7); $('#out').onclick = () => zoom(1 / 1.7); $('#home').onclick = () => { close(); fly(at.get('root')); };

// the card
const card = $('#card'); const el = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; }; const link = (href, x, c) => { const a = el('a', c, x); a.href = href; return a; };
function close() { if (!open()) return; card.hidden = true; sel = null; history.replaceState(null, '', location.pathname); ask(); }
function pick(n, move) { sel = n; const body = card.querySelector('.card-body'); const out = [];
  if (isWho(n)) { const film = n.t === 4, a = film ? D.s[n.id] : D.c[n.id], [name, base, peak] = a; const line = film ? '' : a[4], why = film ? a[4] : a[5], form = film ? a[5] : a[7];
    const pic = el('div', 'card-pic'); pic.style.setProperty('--tier', TIERS[tierOf(base)].color); const im = el('img'); const real = order.real[slot.get(n.id)] === '1'; if (real) pic.classList.add('photo'); im.src = '/p/' + n.id + (real ? '-l' : '') + '.webp?v=' + order.v; im.alt = ''; im.width = im.height = 160; const sc = el('b', 'burst', base); sc.style.setProperty('--tier', TIERS[tierOf(base)].color); pic.append(im, sc);
    out.push(pic, el('h2', '', name)); if (line) out.push(el('p', '', line)); out.push(bar(base, peak), el('p', 'why', why)); if (peak > base) out.push(el('p', 'peak', `${peak} as ${form}`));
    const go = el('p', 'go'); go.append(link(film ? `/mcu/${n.id.slice(4)}` : `/c/${n.id}`, 'Full page', 'btn'), link(`/versus?a=${n.id}`, 'Pick a fight', 'btn')); out.push(go); }
  else { const ppl = []; (function dig(q) { for (const k of q.kids) isWho(k) ? ppl.push(k) : dig(k); })(n); ppl.sort((a, b) => b.score - a.score); out.push(el('h2', '', n.name)); if (n.num && n.num !== 'none') out.push(el('p', 'num', 'Earth-' + n.num)); out.push(el('p', '', n.line));
    if (ppl.length) { const ul = el('ul', 'faces'); for (const k of ppl.slice(0, 18)) { const li = el('li'), b = el('button'); b.type = 'button'; b.title = `${k.name}, ${k.score}`; b.setAttribute('aria-label', `${k.name}, ${k.score}`); const im = el('img'); im.src = '/p/' + k.id + '.webp?v=' + order.v; im.alt = ''; im.width = im.height = 48; b.style.background = TIERS[tierOf(k.score)].color; b.append(im); b.onclick = () => { pick(k, true); }; li.append(b); ul.append(li); } out.push(ul); if (ppl.length > 18) out.push(el('p', 'num', `${ppl.length} people here`)); }
    const p = el('p', 'go'); p.append(link('/w/' + n.id, 'Full page', 'btn')); out.push(p); }
  body.replaceChildren(...out); card.hidden = false; card.scrollTop = 0; card.setAttribute('aria-label', n.name); history.replaceState(null, '', '#' + n.id); if (move) fly(n); else ask(); }
function bar(b, p) { const o = el('div', 'bar'); o.style.setProperty('--b', b); o.style.setProperty('--p', p); o.style.setProperty('--tier', TIERS[tierOf(b)].color); o.setAttribute('role', 'img'); o.setAttribute('aria-label', p > b ? `${b} of 100, up to ${p}` : `${b} of 100`); o.append(el('i'), el('u')); return o; }
card.querySelector('.close').onclick = () => { close(); cv.focus({ preventScroll: true }); };
const goto = (id, o) => { const n = at.get(id); if (n) { pick(n, false); fly(n, o); } return !!n; };
document.addEventListener('atlas:pick', (e) => { if (goto(e.detail)) { e.preventDefault(); card.focus({ preventScroll: true }); } }); card.tabIndex = -1; card.addEventListener('keydown', (e) => { if (e.key === 'Escape') { close(); cv.focus({ preventScroll: true }); } });
document.querySelectorAll('[data-go]').forEach((b) => b.addEventListener('click', () => { const n = at.get(b.dataset.go); if (n) { isWho(n) ? pick(n, true) : (close(), fly(n)); } }));
addEventListener('hashchange', () => goto(decodeURIComponent(location.hash.slice(1))));
ready = true; new ResizeObserver(size).observe(cv); size(); await document.fonts.ready; if (location.hash.length > 1) goto(decodeURIComponent(location.hash.slice(1)), { instant: true }); ask();
globalThis.atlasMap = { at, fly, get cam() { return cam; } };
