import fs from 'node:fs'; import path from 'node:path';
const root = process.cwd();
const cache = new Map();
function deps(file){ if (cache.has(file)) return cache.get(file); const src = fs.readFileSync(file,'utf8'); const out = { js: [], css: [] };
  for (const m of src.matchAll(/(?:import|export)\s*(?:[^'"()]*?from\s*)?['"](\.{1,2}\/[^'"]+)['"]/g)) { const p = path.resolve(path.dirname(file), m[1]); if (p.endsWith('.css')) out.css.push(p); else if (fs.existsSync(p)) out.js.push(p); }
  cache.set(file,out); return out; }
function closure(entry){ const seen = new Set(), css = new Set(); const st=[entry]; while(st.length){ const f=st.pop(); if(seen.has(f)) continue; seen.add(f); const d=deps(f); d.css.forEach(c=>css.add(c)); st.push(...d.js);} return css; }
const entries = [];
(function walk(d){ for (const e of fs.readdirSync(d,{withFileTypes:true})) { const p = path.join(d,e.name); if (e.isDirectory()) { if(!['assets','chunks'].includes(e.name)) walk(p);} else if (e.name==='index.mjs') entries.push(p);} })(root);
const rows = entries.map(e => { const css=[...closure(e)]; return [path.relative(root,e), css.reduce((s,c)=>s+fs.statSync(c).size,0), css.map(c=>path.basename(c).replace(/-[\w-]{8}\.css$/,'')).sort()]; });
rows.sort((a,b)=>b[1]-a[1]);
const filt = process.argv[2];
for (const [e,sz,css] of rows) { if (filt && !new RegExp(filt).test(e)) continue; console.log(String(sz).padStart(7), e.replace('/index.mjs',''), css.length>8? `[${css.length} css] `+css.slice(0,8).join(',')+'…' : css.join(',')); }
console.log('entries', rows.length, 'with css', rows.filter(r=>r[1]>0).length);
// css imported by which chunk
