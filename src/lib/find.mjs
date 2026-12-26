// Name matching for every search box. Spaces, hyphens and dots never matter: "spider man", "spiderman" and "Spider-Man" are the same.
export const norm = (s) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f'’]/g, '').replace(/[^a-z0-9]+/g, ' ').trim().replace(/\bdr\b/g, 'doctor').replace(/\bmr\b/g, 'mister');
export const key = (s) => { const w = norm(s || '').split(' '); return w.map((_, i) => w.slice(i).join('')); }; // the name from each word onward, spaces removed
export const score = (q, name, alt) => { const t = norm(q).replaceAll(' ', ''); if (!t) return 0; return name[0] === t ? 9 : name[0].startsWith(t) ? 6 : name.some((k) => k.startsWith(t)) ? 4 : alt.some((k) => k.startsWith(t)) ? 2.5 : name[0].includes(t) ? 1.5 : 0; };
