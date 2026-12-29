import fs from 'node:fs'; import path from 'node:path';
const root = process.argv[2];
const files = [];
(function walk(d){ for (const e of fs.readdirSync(d,{withFileTypes:true})) { const p = path.join(d,e.name); if (e.isDirectory()) walk(p); else if (p.endsWith('.module.css')) files.push(p);} })(root);
const strip = s => s.replace(/\/\*[\s\S]*?\*\//g, m => m.replace(/[^\n]/g,' '));
for (const f of files) {
  const src = strip(fs.readFileSync(f,'utf8'));
  const decl = new Set([...src.matchAll(/(?:^|[\s;{])(--[\w-]+)\s*:/g)].map(m=>m[1]));
  const fb = new Map();
  for (const m of src.matchAll(/var\(\s*(--[\w-]+)\s*,/g)) { if (!decl.has(m[1]) && !fb.has(m[1])) fb.set(m[1], src.slice(0,m.index).split('\n').length); }
  if (fb.size) console.log(path.relative(root,f)+'\n   '+[...fb].map(([v,l])=>`${v}@${l}`).join(' '));
}
