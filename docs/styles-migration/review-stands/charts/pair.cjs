const {load}=require('./conflicts.cjs');
// args: sharedFile sharedClassPrefix cardFile cardClassPrefix
const [,, sf, sc, cf, cc]=process.argv;
const S=load(sf).filter(r=>r.subj.some(x=>x.startsWith('_'+sc+'_')));
const C=load(cf).filter(r=>r.subj.some(x=>x.startsWith('_'+cc+'_')));
let n=0;
for(const s of S)for(const c of C){ if(s.prop!==c.prop||s.pseudoEl!==c.pseudoEl)continue;
  const cmp=(a,b)=>a[0]-b[0]||a[1]-b[1]||a[2]-b[2]; const d=cmp(s.s,c.s);
  console.log(`${d===0?'TIE ':d>0?'shared>':'card>  '} ${s.prop}\t${sf}:${s.sel}[${s.s}] {${s.val.slice(0,30)}} ${s.ctx}\t<-> ${cf}:${c.sel}[${c.s}] {${c.val.slice(0,30)}} ${c.ctx}`);n++;}
if(!n)console.log(`no shared props: ${sf}.${sc} <-> ${cf}.${cc}`);
