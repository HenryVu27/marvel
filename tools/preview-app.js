// Runs the packed copy: turns site addresses into #names, loads pages from packs and faces from picture sheets.
const enc = (u) => { const { pathname: p, search: s, hash: h } = new URL(u, 'https://site.invalid'); const q = new URLSearchParams(s), a = q.get('a'), b = q.get('b'); if (p === '/') return h.length > 1 ? 'at-' + h.slice(1) : 'map'; if (p === '/mcu' && h.length > 1) return 'film-' + h.slice(1); if (p === '/versus' && a) return 'fight-' + a + (b ? '-vs-' + b : ''); return p.slice(1).replaceAll('/', '-'); };
const dec = (h) => { let m; if (!h || h === 'map') return '/'; if ((m = h.match(/^at-(.+)/))) return '/#' + m[1]; if ((m = h.match(/^film-(.+)/))) return '/mcu#' + m[1]; if ((m = h.match(/^fight-(.+?)(?:-vs-(.+))?$/))) return `/versus?a=${m[1]}` + (m[2] ? `&b=${m[2]}` : ''); if (h === 'power-movies') return '/power/movies'; if ((m = h.match(/^(c|g|w|mcu|versus)-(.+)/))) return `/${m[1]}/${m[2]}`; return '/' + h; };
const real = window.location, here = () => new URL(dec(real.hash.slice(1)), 'https://site.invalid'); let spot = here();
const go = (u) => { const h = '#' + enc(new URL(u, spot).href); if (real.hash === h) show(); else real.hash = h; };
window.atlasPlace = { get pathname() { return spot.pathname; }, get search() { return spot.search; }, get hash() { return spot.hash; }, get href() { return real.href; }, set href(u) { go(u); } };
window.atlasPast = { replaceState(_, __, u) { spot = new URL(u, spot); try { window.history.replaceState(null, '', '#' + enc(spot.href)); } catch {} } };

// faces come out of the sheets as they are needed
const src = Object.getOwnPropertyDescriptor(HTMLImageElement.prototype, 'src'), slot = new Map(ids.map((id, i) => [id, i])), sheets = new Map(), done = new Map();
const cutOut = (key) => { if (done.has(key)) return done.get(key); const [, id, big] = key.match(/^(.+?)(-l)?$/), [T, n, name] = big ? [320, 6, 'large-'] : [150, 12, 'faces-'], i = slot.get(id); if (i == null) return Promise.reject(new Error('no picture ' + id)); const f = name + Math.floor(i / (n * n)) + '.webp', j = i % (n * n);
  if (!sheets.has(f)) sheets.set(f, fetch(f).then((r) => r.blob()).then((b) => createImageBitmap(b))); const p = sheets.get(f).then((s) => { const c = document.createElement('canvas'); c.width = c.height = T; c.getContext('2d').drawImage(s, (j % n) * T, Math.floor(j / n) * T, T, T, 0, 0, T, T); return new Promise((ok) => c.toBlob(ok, 'image/webp', 0.9)); }).then((b) => URL.createObjectURL(b)); done.set(key, p); return p; };
Object.defineProperty(HTMLImageElement.prototype, 'src', { ...src, set(v) { const m = String(v).match(/^\/p\/([^.?]+)\.webp/); if (m) cutOut(m[1]).then((u) => src.set.call(this, u), (e) => console.warn(e.message)); else src.set.call(this, v); } });
const near = new IntersectionObserver((es) => { for (const e of es) if (e.isIntersecting) { near.unobserve(e.target); e.target.src = e.target.dataset.pic; } }, { rootMargin: '400px' });

const packs = new Map(), load = (p) => { const k = packOf(p); if (!packs.has(k)) packs.set(k, fetch(`pages-${k}.json`).then((r) => r.json())); return packs.get(k).then((x) => x[p]); };
const page = document.querySelector('#page'), nav = [...document.querySelectorAll('.top nav a')]; let turn = 0, map = null, at = '';
const fill = (box, d) => { const s = document.createElement('style'); s.textContent = styles[d.s]; box.innerHTML = d.b; box.prepend(s); };
async function show() { const me = ++turn, to = here(); let p = to.pathname; if (at === '/' && p === '/') { spot = to; if (to.hash) document.dispatchEvent(new CustomEvent('atlas:pick', { detail: to.hash.slice(1), cancelable: true })); return; }
  let d = await load(p).catch(() => null); if (me !== turn) return; const pair = !d && p.match(/^\/versus\/(.+)-vs-(.+)$/); if (pair) { spot = new URL(`/versus?a=${pair[1]}&b=${pair[2]}`, to); p = '/versus'; d = await load(p); if (me !== turn) return; } else spot = to; d ||= await load('/404'); if (me !== turn) return;
  at = p; document.title = d.t.replaceAll('&amp;', '&').replaceAll('&#39;', "'"); nav.forEach((a, i) => (i === d.n ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current')));
  if (p === '/') { if (map) { page.replaceChildren(...map); if (to.hash) document.dispatchEvent(new CustomEvent('atlas:pick', { detail: to.hash.slice(1), cancelable: true })); } else { fill(page, d); map = [...page.childNodes]; atlasScripts.map(); } return; }
  fill(page, d); page.querySelectorAll('img[data-pic]').forEach((i) => near.observe(i)); scrollTo(0, 0); const run = { '/versus': 'versus', '/power': 'ladder', '/power/movies': 'ladder', '/mcu': 'films' }[p]; if (run) atlasScripts[run](); if (p === '/mcu' && to.hash) document.getElementById(to.hash.slice(1))?.scrollIntoView(); }
document.addEventListener('atlas:pick', (e) => { if (at !== '/') e.stopImmediatePropagation(); }, true);
document.addEventListener('click', (e) => { const a = e.target.closest?.('a[href^="/"]'); if (!a || e.metaKey || e.ctrlKey || e.shiftKey) return; e.preventDefault(); go(a.getAttribute('href')); });
// first in line, and the only one: the map's own listener would write its address back over the new one
addEventListener('hashchange', (e) => { e.stopImmediatePropagation(); show(); }); atlasScripts.search(); show();
