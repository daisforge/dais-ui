// Каждый хешированный класс, упомянутый в JS-чанке, должен определяться в CSS, который этот чанк (или его статические зависимости) импортирует
const fs = require('node:fs'); const path = require('node:path');
const root = process.argv[2]; const ext = process.argv[3] || 'mjs';
const assets = fs.readdirSync(root + '/assets').filter((f) => f.endsWith('.css'));
const defined = new Map(); // class → asset
const H = /_[A-Za-z][\w-]*_[a-z0-9]{1,5}_\d+/g;
for (const a of assets) for (const m of fs.readFileSync(`${root}/assets/${a}`, 'utf8').matchAll(H)) { if (!defined.has(m[0])) defined.set(m[0], new Set()); defined.get(m[0]).add(a); }
const files = []; const walk = (d) => { for (const e of fs.readdirSync(d, { withFileTypes: true })) { const p = path.join(d, e.name); if (e.isDirectory()) { if (e.name !== 'assets') walk(p); } else if (p.endsWith('.' + ext)) files.push(p); } }; walk(root);
const re = ext === 'mjs' ? /(?:^|[\s;}])(?:import|export)\s*(?:[^"';]*?\sfrom\s*)?["']([^"']+)["']/g : /require\(\s*["']([^"']+)["']\s*\)/g;
const deps = new Map(); for (const f of files) deps.set(f, [...fs.readFileSync(f, 'utf8').matchAll(re)].map((m) => m[1]).filter((s) => s.startsWith('.')).map((s) => path.resolve(path.dirname(f), s)));
const cssOf = (f) => { const seen = new Set(), q = [f], css = new Set(); while (q.length) { const x = q.pop(); if (seen.has(x)) continue; seen.add(x); for (const d of deps.get(x) || []) { if (d.endsWith('.css')) css.add(path.basename(d)); else q.push(d); } } return css; };
let used = 0, missing = 0, unusedAssets = new Set(assets), importers = {};
for (const f of files) { const src = fs.readFileSync(f, 'utf8'); for (const d of deps.get(f)) if (d.endsWith('.css')) { (importers[path.basename(d)] ||= []).push(path.relative(root, f)); unusedAssets.delete(path.basename(d)); }
  const names = new Set([...src.matchAll(H)].map((m) => m[0]).filter((n) => defined.has(n))); if (!names.size) continue; const css = cssOf(f);
  for (const n of names) { used++; if (![...defined.get(n)].some((a) => css.has(a))) { missing++; console.log('НЕТ CSS:', path.relative(root, f), n, '→', [...defined.get(n)].join(',')); } } }
const strs = new Set(); for (const f of files) for (const m of fs.readFileSync(f, 'utf8').matchAll(H)) strs.add(m[0]);
const dead = [...defined.keys()].filter((c) => !strs.has(c));
console.log(ext, '| классов в CSS:', defined.size, '| ссылок из JS:', used, '| без подключённого CSS:', missing, '| CSS без импортёра:', [...unusedAssets].join(',') || '—', '| CSS с >1 импортёром:', Object.entries(importers).filter(([, v]) => v.length > 1).map(([k, v]) => k + '←' + v.join('+')).join('; ') || '—');
console.log('классы есть в CSS, но не упомянуты ни в одном JS (' + dead.length + '):', dead.slice(0, 25).join(' '));
