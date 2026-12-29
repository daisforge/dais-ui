// usage: node rules.mjs <css-file> <regex-on-declaration-or-selector> [maxlen]
import fs from 'node:fs';
const [,, file, pat, maxlen='400'] = process.argv;
const css = fs.readFileSync(file,'utf8').replace(/\/\*[\s\S]*?\*\//g,'');
const re = new RegExp(pat);
// naive flat rule split (handles one level of @media by printing inner rules)
let depth=0, buf='', stack=[];
const out=[];
for (let i=0;i<css.length;i++){const c=css[i];
  if(c==='{'){stack.push(buf.trim());buf='';depth++;}
  else if(c==='}'){const sel=stack.pop();const body=buf.trim();buf='';depth--;
    if(body && re.test(sel+'{'+body+'}')){
      const decls=body.split(';').filter(d=>re.test(d)||re.test(sel)).join(';');
      out.push((stack.length?stack.join(' / ')+' / ':'')+sel.slice(0,+maxlen)+' { '+decls.slice(0,+maxlen)+' }');}
  } else buf+=c;}
console.log(out.join('\n'));
