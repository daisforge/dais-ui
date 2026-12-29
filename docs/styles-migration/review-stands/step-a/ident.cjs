const { createRequire } = require('module');
require.extensions['.css'] = () => {};
const req = createRequire(process.argv[2] + '/packages/ui-kit/package.json');
const root = req('@salutejs/sdds-finai');
const css = req('@salutejs/sdds-finai/css');
const beta = req('@salutejs/sdds-finai/beta');
const ck = Object.keys(css).sort();
const same = ck.filter(k => root[k] === css[k]);
console.log('identical refs:', same.map(k=>`${k}(${typeof css[k]}${typeof css[k]!=='object'&&typeof css[k]!=='function'?'='+JSON.stringify(css[k]):''})`).join(', '));
const tt = v => v && v.$$typeof ? String(v.$$typeof) + (v.styledComponentId? ' styled':'')+(v.withComponent?' wc':'') : (typeof v);
const dt = ck.filter(k => tt(root[k]) !== tt(css[k]));
console.log('\nkind differs:\n'+ dt.map(k=>`${k}: ${tt(root[k])} -> ${tt(css[k])}`).join('\n'));
// styled in root?
console.log('\nroot styled comps among css keys:', ck.filter(k=>root[k]&&root[k].styledComponentId).join(', '));
console.log('\nstatic props diff:');
for (const k of ck) { const a=root[k], b=css[k]; if(!a||!b||(typeof a!=='object'&&typeof a!=='function'))continue; const ak=Object.keys(a).sort().join(','), bk=Object.keys(b).sort().join(','); if(ak!==bk) console.log(k, '| root:', ak, '| css:', bk); }
console.log('\nobject value diffs (tokens/classes):');
for (const k of ck) { const a=root[k], b=css[k]; if(a&&b&&typeof a==='object'&&!a.$$typeof){ const ja=JSON.stringify(a), jb=JSON.stringify(b); if(ja!==jb) console.log(k, '\n  root:', ja.slice(0,600), '\n  css :', jb.slice(0,600)); } }
console.log('\nbeta keys:', Object.keys(beta).join(', '));
const nh = req.resolve('@salutejs/sdds-finai'); 
