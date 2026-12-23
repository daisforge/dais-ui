import fs from 'node:fs'; import path from 'node:path';
const root = process.argv[2];
const all = [];
(function walk(d){ for (const e of fs.readdirSync(d,{withFileTypes:true})) { const p = path.join(d,e.name); if (e.isDirectory()) walk(p); else all.push(p);} })(root);
const strip = s => s.replace(/\/\*[\s\S]*?\*\//g, '');
const css = all.filter(p=>p.endsWith('.module.css'));
const code = all.filter(p=>/\.(ts|tsx)$/.test(p) && !p.endsWith('.d.css.ts') && !/\.(test|spec|stories)\./.test(p)).map(p=>fs.readFileSync(p,'utf8')).join('\n');
const g = new Map();
for (const f of css) for (const m of strip(fs.readFileSync(f,'utf8')).matchAll(/:global\(([^()]*(?:\([^()]*\))?[^()]*)\)/g)) for (const c of m[1].matchAll(/\.([A-Za-z_][\w-]*)/g)) { if(!g.has(c[1])) g.set(c[1], new Set()); g.get(c[1]).add(path.relative(root,f)); }
const missing = [...g].filter(([c]) => !code.includes(c));
console.log('distinct global classes', g.size, 'not found in TS code', missing.length);
for (const [c,fs_] of missing) console.log(c, '<-', [...fs_].join(', '));
