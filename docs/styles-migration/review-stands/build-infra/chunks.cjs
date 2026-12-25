const fs = require('node:fs'); const path = require('node:path');
const reach = (root) => { const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => e.isDirectory() ? (['chunks', 'assets'].includes(e.name) ? [] : walk(path.join(d, e.name))) : e.name === 'index.mjs' ? [path.join(d, e.name)] : []);
  const re = /(?:^|[\s;}])(?:import|export)\s*(?:[^"';]*?\sfrom\s*)?["']([^"']+)["']/g; const cache = new Map(); const res = {};
  const deps = (f) => { if (!cache.has(f)) cache.set(f, [...fs.readFileSync(f, 'utf8').matchAll(re)].map((m) => m[1])); return cache.get(f); };
  for (const entry of walk(root)) { const seen = new Set(), q = [entry], ch = new Set(), css = new Set();
    while (q.length) { const f = q.pop(); if (seen.has(f)) continue; seen.add(f); for (const s of deps(f)) { if (!s.startsWith('.')) continue; const t = path.resolve(path.dirname(f), s); if (t.endsWith('.css')) { css.add(path.basename(t).replace(/-[\w-]{8}\.css$/, '')); continue; } if (t.includes('/chunks/')) ch.add(path.basename(t).replace(/-[\w-]{8}\.mjs$/, '')); if (fs.existsSync(t)) q.push(t); } }
    res[path.relative(root, entry).replace(/\/?index\.mjs$/, '') || 'index'] = { ch, css }; }
  return res; };
const o = reach(process.argv[2]), n = reach(process.argv[3]);
const added = {}; const removedEntries = Object.keys(o).filter((k) => !n[k]); const newEntries = Object.keys(n).filter((k) => !o[k]);
for (const k of Object.keys(n)) { if (!o[k]) continue; for (const c of n[k].ch) if (!o[k].ch.has(c)) (added[c] ||= []).push(k); }
console.log('Пропавшие точки входа:', removedEntries.join(', ') || '—'); console.log('Новые точки входа:', newEntries.join(', ') || '—');
console.log('\nЧанки, которые точка входа стала загружать (не загружала в старой сборке):');
for (const [c, ks] of Object.entries(added).sort((a, b) => b[1].length - a[1].length)) console.log(`  ${c}: ${ks.length} — ${ks.filter((k) => !k.includes('TableCanvas/') && !k.includes('Table/')).slice(0, 14).join(', ')}${ks.length > 14 ? ' …' : ''}`);
// точки входа, у которых своё имя не совпадает с CSS — т.е. грузят CSS соседей
console.log('\nCSS по точкам входа верхнего уровня (кроме Table*/Charts):');
for (const k of Object.keys(n).sort()) { if (/Table|Charts|\/.*\//.test(k)) continue; if (n[k].css.size > 1) console.log(`  ${k}: ${[...n[k].css].sort().join(', ')}`); }
