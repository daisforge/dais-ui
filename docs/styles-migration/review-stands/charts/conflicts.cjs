const WT='/path/to/repo';
const path=require('path'),fs=require('fs');
const postcss=require(WT+'/node_modules/postcss');
const sp=require(WT+'/node_modules/postcss-selector-parser');
const dir=WT+'/dist/packages/ui-kit/assets';
const files=fs.readdirSync(dir);
const pick=n=>files.find(f=>f.startsWith(n+'-'));
const FAM={margin:['margin-top','margin-right','margin-bottom','margin-left'],
 'margin-inline':['margin-left','margin-right'],'margin-inline-end':['margin-right'],'margin-inline-start':['margin-left'],
 padding:['padding-top','padding-right','padding-bottom','padding-left'],
 flex:['flex-grow','flex-shrink','flex-basis'],
 background:['background-color','background-image'],
 font:['font-family','font-size','font-style','font-weight','line-height'],
 inset:['top','right','bottom','left'],
 overflow:['overflow-x','overflow-y'],
 gap:['row-gap','column-gap'],
 border:['border-width','border-style','border-color'],
 outline:['outline-width','outline-style','outline-color'],
 'place-items':['align-items','justify-items'],
 'border-radius':['border-radius'],
 'flex-flow':['flex-direction','flex-wrap'],
};
const expand=p=>FAM[p]||[p==='overflow-x'||p==='overflow-y'?p:p];
function spec(sel){ // returns [a,b,c], subject classes
  let a=0,b=0,c=0;
  const walk=(node,count)=>{
    node.each(n=>{
      if(n.type==='id'){if(count)a++;}
      else if(n.type==='class'||n.type==='attribute'){if(count)b++;}
      else if(n.type==='tag'){if(count)c++;}
      else if(n.type==='pseudo'){
        const v=n.value.toLowerCase();
        if(v===':where'){}
        else if(v===':is'||v===':not'||v===':has'){ // max of args
          let best=[0,0,0];
          n.each(s=>{const r=specNode(s); if(r[0]>best[0]||(r[0]===best[0]&&(r[1]>best[1]||(r[1]===best[1]&&r[2]>best[2]))))best=r;});
          if(count){a+=best[0];b+=best[1];c+=best[2];}
        } else if(v.startsWith('::')||[':before',':after'].includes(v)){if(count)c++;}
        else {if(count)b++;}
      }
    });
  };
  const specNode=(s)=>{let sa=a,sb=b,sc=c;a=b=c=0;walk(s,true);const r=[a,b,c];a=sa;b=sb;c=sc;return r;};
  walk(sel,true);
  // subject compound
  const nodes=[];sel.each(n=>nodes.push(n));
  let i=nodes.length-1;const subj=[];let pseudoEl='';const conds=[];
  for(;i>=0&&nodes[i].type!=='combinator';i--){
    const n=nodes[i];
    if(n.type==='class')subj.push(n.value);
    else if(n.type==='pseudo'&&(n.value.startsWith('::')||[':before',':after'].includes(n.value)))pseudoEl=n.value;
    else if(n.type==='pseudo'&&n.value===':where'){ n.walkClasses(c=>conds.push('where.'+c.value)); n.walkAttributes(c=>conds.push('where'+c.toString()));}
    else conds.push(n.toString());
  }
  const hasAncestor=i>=0;
  return {s:[a,b,c],subj,pseudoEl,conds,hasAncestor};
}
function load(name){
  const f=pick(name); if(!f) throw new Error('no '+name);
  const root=postcss.parse(fs.readFileSync(path.join(dir,f),'utf8'));
  const out=[];
  root.walkRules(rule=>{
    if(rule.parent.type==='atrule'&&/keyframes/.test(rule.parent.name))return;
    let ctx='';let p=rule.parent;while(p&&p.type==='atrule'){ctx='@'+p.name+' '+p.params+' '+ctx;p=p.parent;}
    sp(sels=>{sels.each(sel=>{
      const r=spec(sel);
      rule.walkDecls(d=>{ if(d.prop.startsWith('--'))return;
        for(const pp of expand(d.prop)) out.push({file:name,sel:sel.toString().trim(),ctx,prop:pp,orig:d.prop,val:d.value,...r});
      });
    });}).processSync(rule.selector);
  });
  return out;
}
module.exports={load};
if(require.main===module){
  const shared=process.argv[2].split(','); const cards=process.argv[3].split(',');
  const S=shared.flatMap(load), C=cards.flatMap(load);
  // potential conflicts: same prop, same specificity, shared rule subject has exactly classes from shared; card rule subject from card; both no pseudoEl mismatch
  const seen=new Set();
  for(const s of S){ if(s.subj.length===0)continue;
    for(const c of C){ if(c.subj.length===0)continue; if(c.file===s.file)continue;
      if(s.prop!==c.prop||s.pseudoEl!==c.pseudoEl)continue;
      if(s.s.join()!==c.s.join())continue;
      const key=[s.file,s.sel,c.file,c.sel,s.prop].join('|'); if(seen.has(key))continue; seen.add(key);
      console.log(`${s.prop}\t[${s.s}]\t${s.file}: ${s.sel} {${s.orig}:${s.val.slice(0,40)}}\t<->\t${c.file}: ${c.sel} {${c.orig}:${c.val.slice(0,40)}} ${c.ctx}`);
    }
  }
}
