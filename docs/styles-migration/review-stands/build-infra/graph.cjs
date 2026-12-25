// Статический граф: какие точки входа dist достают .css (свои assets, CSS зависимостей, sdds-finai/css)
const fs = require('node:fs'); const path = require('node:path');
const [,, root, ext = 'cjs', out] = process.argv;
const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => e.isDirectory() ? (['chunks', 'assets'].includes(e.name) ? [] : walk(path.join(d, e.name))) : e.name === `index.${ext}` ? [path.join(d, e.name)] : []);
const re = ext === 'cjs' ? /require\(\s*["']([^"']+)["']\s*\)/g : /(?:^|[\s;}])(?:import|export)\s*(?:[^"';]*?\sfrom\s*)?["']([^"']+)["']/g;
const dyn = /import\(\s*["']([^"']+)["']\s*\)/g;
const cache = new Map();
const deps = (file) => { if (cache.has(file)) return cache.get(file); const src = fs.readFileSync(file, 'utf8'); const s = [...src.matchAll(re)].map((m) => m[1]); const d = [...src.matchAll(dyn)].map((m) => m[1]); const r = { s, d }; cache.set(file, r); return r; };
const res = {};
for (const entry of walk(root).sort()) {
  const seen = new Set(); const queue = [entry]; const own = new Set(), ext3 = new Set(), sdds = new Set(), lazy = new Set();
  while (queue.length) { const f = queue.pop(); if (seen.has(f)) continue; seen.add(f); const { s, d } = deps(f);
    for (const spec of s) { if (spec.startsWith('.')) { const t = path.resolve(path.dirname(f), spec); if (t.endsWith('.css')) own.add(path.basename(t).replace(/-[\w-]{8}\.css$/, '')); else if (fs.existsSync(t)) queue.push(t); } else if (spec.endsWith('.css')) ext3.add(spec); else if (/^@salutejs\/sdds-finai\/css/.test(spec)) sdds.add(spec); }
    for (const spec of d) if (spec.startsWith('.')) lazy.add(path.basename(spec)); }
  res[path.relative(root, entry).replace(/\/?index\.\w+$/, '') || 'index'] = { own: [...own].sort(), extCss: [...ext3].sort(), sddsCss: sdds.size > 0, lazy: lazy.size };
}
fs.writeFileSync(out, JSON.stringify(res, null, 1));
const v = Object.values(res); console.log(root.includes('wt-pr277') ? 'NEW' : 'OLD', ext, 'entries:', v.length, '| с любым css:', v.filter((x) => x.own.length || x.extCss.length || x.sddsCss).length, '| свои assets:', v.filter((x) => x.own.length).length, '| css зависимостей напрямую:', v.filter((x) => x.extCss.length).length, '| sdds-finai/css:', v.filter((x) => x.sddsCss).length);
