import fs from 'node:fs'; import path from 'node:path';
const root = process.argv[2];
const all = [];
(function walk(d){ for (const e of fs.readdirSync(d,{withFileTypes:true})) { const p = path.join(d,e.name); if (e.isDirectory()) walk(p); else all.push(p);} })(root);
const mods = all.filter(p=>p.endsWith('.module.css'));
const code = all.filter(p=>/\.(ts|tsx)$/.test(p) && !p.endsWith('.d.css.ts'));
const codeSrc = new Map(code.map(p=>[p, fs.readFileSync(p,'utf8')]));
let total=0, dead=0; const out=[];
for (const m of mods) {
  const dts = m.replace(/\.css$/, '.d.css.ts');
  if (!fs.existsSync(dts)) { out.push(`NO DTS ${m}`); continue; }
  const names = [...fs.readFileSync(dts,'utf8').matchAll(/(?:readonly\s+)?['"]?([A-Za-z_][\w-]*)['"]?\s*:\s*string/g)].map(x=>x[1]);
  const base = path.basename(m);
  const importers = [...codeSrc].filter(([p,s]) => s.includes(base.replace(/\.css$/,'')) );
  const nonTest = importers.filter(([p])=>!/\.(test|spec|stories)\./.test(p));
  for (const n of names) {
    total++;
    const re = new RegExp(`\\b\\w+\\.${n}\\b|\\[['"\`]${n}['"\`]\\]`);
    const used = nonTest.some(([p,s]) => re.test(s));
    if (!used) { dead++; const dyn = nonTest.some(([p,s]) => /\w+\[[^'"\]]+\]/.test(s) && /styles\[/.test(s)); out.push(`${path.relative(root,m)} :: ${n}${dyn?'  (module has dynamic styles[...] access)':''}${nonTest.length?'':'  (NO IMPORTERS)'}`); }
  }
}
console.log('classes total', total, 'not referenced', dead);
console.log(out.join('\n'));
