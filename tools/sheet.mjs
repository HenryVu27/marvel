// Contact sheet of portraits. node tools/sheet.mjs out.html [parts glob word] ; no data yet = the built-in samples
import fs from 'node:fs'; import path from 'node:path'; import { bust } from '../src/lib/portrait.mjs';
const out = process.argv[2] || 'tools/out/sheet.html', word = process.argv[3];
let list = [];
if (word) { const d = 'data/parts'; for (const f of fs.readdirSync(d).filter((f) => f.includes(word))) list.push(...JSON.parse(fs.readFileSync(path.join(d, f)))); }
else list = JSON.parse(fs.readFileSync('tools/samples.json'));
const C = ['#ffd400', '#39b8f0', '#f04e98', '#ff7a1a', '#35c08a', '#9b7bff', '#f4433c'];
fs.writeFileSync(out, `<meta charset=utf8><style>body{margin:12px;font:11px system-ui;display:grid;grid-template-columns:repeat(auto-fill,112px);gap:10px}svg{width:112px;border:3px solid #17120f;display:block}</style>` +
  list.map((c, i) => `<div>${bust(c.look, { id: 'p' + i, bg: C[i % 7], dots: 'rgba(255,255,255,.45)' })}${c.id}</div>`).join(''));
console.log(list.length, 'portraits');
