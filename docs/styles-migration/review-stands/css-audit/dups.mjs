import fs from 'node:fs';
const files = fs.readdirSync('.').filter(f=>f.endsWith('.css'));
const blocks = new Map(); const rules = new Map(); let totalRules=0;
const spec = [];
for (const f of files) { const s = fs.readFileSync(f,'utf8');
  for (const m of s.matchAll(/([^{}]+)\{([^{}]*)\}/g)) { const sel=m[1].trim(), body=m[2]; if (sel.startsWith('@')||/^(from|to|\d+%)/.test(sel)) continue; totalRules++;
    if (body.length>=50) { if(!blocks.has(body)) blocks.set(body,[]); blocks.get(body).push([f.replace(/-[\w-]{8}\.css$/,''),sel]); }
    const k = sel+'{'+body; if(!rules.has(k)) rules.set(k,new Set()); rules.get(k).add(f);
    for (const one of sel.split(/,(?![^()]*\))/)) { // specificity outside :where()
      let t = one.replace(/:where\((?:[^()]|\([^()]*\))*\)/g,'');
      const ids=(t.match(/#[\w-]+/g)||[]).length; const cls=(t.match(/\.[\w-]+|\[[^\]]+\]|:(?!:|not\(|is\(|has\(|where\()[a-z-]+(\([^)]*\))?/g)||[]).length;
      spec.push([ids,cls,one,f]); }
  } }
let waste=0; const dupList=[];
for (const [b,arr] of blocks) if (arr.length>1) { waste += b.length*(arr.length-1); dupList.push([b.length*(arr.length-1), arr.length, b.slice(0,70), [...new Set(arr.map(a=>a[0]))].join(',')]); }
dupList.sort((a,b)=>b[0]-a[0]);
console.log('rules', totalRules, 'duplicate decl blocks (>=50 chars):', dupList.length, 'wasted bytes', waste);
for (const d of dupList.slice(0,22)) console.log(String(d[0]).padStart(6), 'x'+d[1], d[3], '|', d[2]);
const multi = [...rules].filter(([k,s])=>s.size>1); console.log('identical rule (selector+body) in >1 chunk:', multi.length);
const dist = {}; for (const [i,c] of spec) { const k = i? 'id':(c>=5?'5+':String(c)); dist[k]=(dist[k]||0)+1; } console.log('specificity (classes+attrs+pseudo-classes outside :where) distribution:', dist, 'selectors', spec.length);
console.log('max:'); spec.sort((a,b)=>b[1]-a[1]); for (const s of spec.slice(0,8)) console.log(s[1], s[3].replace(/-[\w-]{8}\.css$/,''), s[2].slice(0,150));
