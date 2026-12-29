const fs = require('node:fs'); const path = require('node:path');
const names = (root) => { const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => e.isDirectory() ? (['chunks', 'assets'].includes(e.name) ? [] : walk(path.join(d, e.name))) : e.name === 'index.mjs' ? [path.join(d, e.name)] : []);
  const res = {}; for (const f of walk(root)) { const src = fs.readFileSync(f, 'utf8'); const set = new Set();
    for (const m of src.matchAll(/export\s*\{([^}]*)\}/g)) for (const part of m[1].split(',')) { const p = part.trim(); if (!p) continue; const as = p.split(/\s+as\s+/); set.add(as[as.length - 1].trim()); }
    for (const m of src.matchAll(/export\s+(?:const|let|var|function|class)\s+([\w$]+)/g)) set.add(m[1]);
    for (const m of src.matchAll(/export\s*\*\s*from\s*["']([^"']+)["']/g)) set.add('* from ' + m[1]);
    res[path.relative(root, f).replace(/\/?index\.mjs$/, '') || 'index'] = set; } return res; };
const o = names(process.argv[2]), n = names(process.argv[3]); let total = 0;
for (const k of Object.keys(o).sort()) { if (!n[k]) { console.log(`ПРОПАЛА точка входа ${k}: ${[...o[k]].join(', ')}`); continue; } const gone = [...o[k]].filter((x) => !n[k].has(x)); if (gone.length) { total += gone.length; console.log(`${k}: −${gone.length}: ${gone.join(', ').slice(0, 600)}`); } }
console.log('всего пропавших имён в сохранившихся точках входа:', total, '| index: old', o.index.size, 'new', n.index.size);
