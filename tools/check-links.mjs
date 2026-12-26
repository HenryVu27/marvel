// Every internal link, image and script in dist must exist. node tools/check-links.mjs
import fs from 'node:fs'; import path from 'node:path'; const D = path.join(import.meta.dirname, '../dist');
const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)])); const files = walk(D), have = new Set(files.map((f) => '/' + path.relative(D, f)));
const ok = (u) => have.has(u) || have.has(u + '.html') || have.has(u.replace(/\/$/, '') + '/index.html') || u === '/'; const bad = new Map(); let n = 0;
for (const f of files.filter((f) => f.endsWith('.html'))) for (const m of fs.readFileSync(f, 'utf8').matchAll(/(?:href|src|content)="(\/[^"#?]*|https:\/\/kapowatlas\.com\/[^"#?]*)/g)) { n++; const u = decodeURI(m[1].replace('https://kapowatlas.com', '')); if (!ok(u)) bad.set(u, path.relative(D, f)); }
console.log(n, 'links,', bad.size, 'broken'); for (const [u, f] of [...bad].slice(0, 30)) console.log(u, 'on', f); process.exitCode = bad.size ? 1 : 0;
