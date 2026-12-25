const WT = process.argv[2];
const postcss = require(WT + '/node_modules/postcss'); const fs = require('fs'); const path = require('path');
const dir = WT + '/dist/packages/ui-kit/assets'; const hashed = /\._[\w-]+_[a-z0-9]{1,5}_\d+/;
const out = {}; const kf = {}; const atr = {}; const cls = {};
for (const f of fs.readdirSync(dir).filter((f) => f.endsWith('.css'))) {
  const name = f.replace(/-[\w-]{8}\.css$/, ''); const root = postcss.parse(fs.readFileSync(path.join(dir, f), 'utf8'));
  root.walkAtRules((a) => { if (/keyframes$/.test(a.name) && !/^_[\w-]+_[a-z0-9]{1,5}_\d+$/.test(a.params)) (kf[name] ||= new Set()).add(a.params); if (['property', 'font-face', 'layer', 'view-transition', 'import', 'counter-style'].includes(a.name)) (atr[name] ||= new Set()).add('@' + a.name + ' ' + a.params); });
  root.walkRules((r) => { if (r.parent.type === 'atrule' && /keyframes$/.test(r.parent.name)) return; for (const s of postcss.list.comma(r.selector)) { if (!hashed.test(s)) (out[name] ||= new Set()).add(s); for (const m of s.matchAll(/\.(?!_[\w-]+_[a-z0-9]{1,5}_\d+)([A-Za-z][\w-]*)/g)) (cls[name] ||= new Set()).add(m[1]); } });
}
console.log('== Селекторы без хешированного класса модуля (глобальные):'); for (const [k, v] of Object.entries(out)) console.log(k + ' (' + v.size + '):', [...v].slice(0, 40).join('  |  ').slice(0, 1500));
console.log('\n== Глобальные @keyframes:', JSON.stringify(Object.fromEntries(Object.entries(kf).map(([k, v]) => [k, [...v]]))));
console.log('== Глобальные at-rules:', JSON.stringify(Object.fromEntries(Object.entries(atr).map(([k, v]) => [k, [...v]]))));
