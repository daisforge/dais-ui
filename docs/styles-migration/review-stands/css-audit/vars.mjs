import fs from 'node:fs'; import path from 'node:path';
const root = process.argv[2];
const files = [];
(function walk(d){ for (const e of fs.readdirSync(d,{withFileTypes:true})) { const p = path.join(d,e.name); if (e.isDirectory()) walk(p); else if (p.endsWith('.module.css')) files.push(p);} })(root);
const strip = s => s.replace(/\/\*[\s\S]*?\*\//g, m => m.replace(/[^\n]/g,' '));
const prefixes = {}; const allDecl = {}; const allUse = {};
const report = [];
for (const f of files) {
  const src = strip(fs.readFileSync(f,'utf8'));
  const decl = new Set([...src.matchAll(/(?:^|[\s;{])(--[\w-]+)\s*:/g)].map(m=>m[1]));
  const usesNoFb = new Map(); const usesFb = new Set();
  for (const m of src.matchAll(/var\(\s*(--[\w-]+)\s*([,)])/g)) {
    const line = src.slice(0,m.index).split('\n').length;
    if (m[2] === ')') { if(!usesNoFb.has(m[1])) usesNoFb.set(m[1], line);} else usesFb.add(m[1]);
  }
  for (const v of decl) { (allDecl[v] ??= new Set()).add(f); }
  for (const v of [...usesNoFb.keys(), ...usesFb]) { (allUse[v] ??= new Set()).add(f); }
  const ext = [...usesNoFb].filter(([v]) => !decl.has(v));
  if (ext.length) report.push([path.relative(root,f), ext.map(([v,l])=>`${v}@${l}`).join(' ')]);
}
const names = new Set([...Object.keys(allDecl), ...Object.keys(allUse)]);
for (const n of names) { const p = n.split('-').slice(2,3)[0]; const key = n.startsWith('--df-') ? '--df-' : '--'+p; prefixes[key] = (prefixes[key]||0)+1; }
console.log('TOTAL distinct vars', names.size);
console.log('PREFIXES', Object.entries(prefixes).sort((a,b)=>b[1]-a[1]).map(([k,v])=>`${k}:${v}`).join(' '));
console.log('\nVARS USED WITHOUT FALLBACK AND NOT DECLARED IN SAME MODULE (set inline or by ancestor):');
for (const [f,v] of report) console.log(f+'\n   '+v);
console.log('\nVARS declared/used in >1 module:');
for (const n of names) { const s = new Set([...(allDecl[n]||[]), ...(allUse[n]||[])]); if (s.size>1) console.log(n, [...s].map(f=>path.basename(f)).join(', ')); }
