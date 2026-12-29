const { createRequire } = require('module');
require.extensions['.css'] = () => {};
const req = createRequire(process.argv[2] + '/packages/ui-kit/package.json');
const root = req('@salutejs/sdds-finai');
const css = req('@salutejs/sdds-finai/css');
const rk = Object.keys(root).sort(), ck = Object.keys(css).sort();
console.log('root', rk.length, 'css', ck.length);
console.log('only root:', rk.filter(k => !(k in css)).join(', '));
console.log('only css:', ck.filter(k => !(k in root)).join(', '));
const diffType = rk.filter(k => k in css && typeof root[k] !== typeof css[k]);
console.log('typeof differs:', diffType.map(k=>`${k}:${typeof root[k]}/${typeof css[k]}`).join(', '));
const same = rk.filter(k => k in css && root[k] === css[k]);
console.log('identical refs (shared):', same.length, same.slice(0,400).join(', '));
// $$typeof diff
const tt = v => v && v.$$typeof ? String(v.$$typeof) + (v.styledComponentId? ' styled':'') : (typeof v);
const dt = rk.filter(k => k in css && tt(root[k]) !== tt(css[k]));
console.log('kind differs:', dt.map(k=>`${k}: ${tt(root[k])} -> ${tt(css[k])}`).join('\n'));
require('fs').writeFileSync(process.argv[3]+'/root-keys.json', JSON.stringify(rk)); require('fs').writeFileSync(process.argv[3]+'/css-keys.json', JSON.stringify(ck));
