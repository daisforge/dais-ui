import fs from 'node:fs'; import path from 'node:path';
const root='.'; const files=[];
(function walk(d){ for (const e of fs.readdirSync(d,{withFileTypes:true})) { const p = path.join(d,e.name); if (e.isDirectory()) walk(p); else if (p.endsWith('.module.css')) files.push(p);} })(root);
const strip = s => s.replace(/\/\*[\s\S]*?\*\//g, m => m.replace(/[^\n]/g,' '));
let tot=0; const per=[];
for (const f of files) { const src = strip(fs.readFileSync(f,'utf8')); const lines = src.split('\n'); let n=0; const ex=[];
  // remove :where(...) groups (2-level nesting) then look for [data-
  const noWhere = src.replace(/:where\((?:[^()]|\((?:[^()]|\([^()]*\))*\))*\)/g, m=>m.replace(/[^\n]/g,' '));
  noWhere.split('\n').forEach((l,i)=>{ const c=(l.match(/\[data-[\w-]+/g)||[]).length; if(c){ n+=c; if(ex.length<3) ex.push(`${i+1}: ${lines[i].trim().slice(0,90)}`);} });
  if(n){ tot+=n; per.push([n,f,ex]); } }
per.sort((a,b)=>b[0]-a[0]); console.log('bare [data-*] outside :where():', tot, 'in', per.length, 'files');
for (const [n,f,ex] of per) console.log(n, f, '\n     '+ex.join('\n     '));
