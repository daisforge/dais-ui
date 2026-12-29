import fs from 'node:fs'; import path from 'node:path';
const root = process.argv[2];
const all = [];
(function walk(d){ for (const e of fs.readdirSync(d,{withFileTypes:true})) { const p = path.join(d,e.name); if (e.isDirectory()) walk(p); else all.push(p);} })(root);
const mods = all.filter(p=>p.endsWith('.module.css'));
const code = all.filter(p=>/\.(ts|tsx)$/.test(p) && !p.endsWith('.d.css.ts') && !/\.(test|spec|stories)\./.test(p));
const codeSrc = new Map(code.map(p=>[p, fs.readFileSync(p,'utf8')]));
let total=0; const out=[]; let kf=0, dyn=0, noImp=0;
for (const m of mods) {
  const css = fs.readFileSync(m,'utf8');
  const keyframes = new Set([...css.matchAll(/@keyframes\s+([\w-]+)/g)].map(x=>x[1]));
  const dts = m.replace(/\.css$/, '.d.css.ts');
  const names = [...fs.readFileSync(dts,'utf8').matchAll(/readonly\s+['"]?([A-Za-z_][\w-]*)['"]?\s*:\s*string/g)].map(x=>x[1]);
  const base = path.basename(m);
  const imps = [];
  for (const [p,s] of codeSrc) { const mm = s.match(new RegExp(`import\\s+(\\w+)\\s+from\\s+['"][^'"]*${base.replace(/\./g,'\\.')}['"]`)); if (mm) imps.push([p,s,mm[1]]); }
  if (!imps.length) { noImp++; out.push(`NO IMPORTERS: ${path.relative(root,m)} (${names.length} names)`); }
  for (const n of names) {
    if (keyframes.has(n)) { kf++; continue; }
    total++;
    const used = imps.some(([p,s,id]) => new RegExp(`\\b${id}\\.${n}\\b|\\b${id}\\[['"\`]${n}['"\`]\\]`).test(s));
    if (used) continue;
    const d = imps.some(([p,s,id]) => new RegExp(`\\b${id}\\[[^'"\`\\]]`).test(s));
    if (d) { dyn++; continue; }
    out.push(`${path.relative(root,m)} :: ${n}`);
  }
}
console.log('local classes', total, 'keyframe names', kf, 'only dynamic access possible', dyn, 'modules w/o importers', noImp);
console.log(out.join('\n'));
