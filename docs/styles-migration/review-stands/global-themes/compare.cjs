const { createRequire } = require('module');
const WT = '/path/to/repo/';
const req = createRequire(WT + 'package.json');
const postcss = req('postcss');
const { pairs } = require('./entry.cjs');
const strip = (p) => p.replace(/^-(webkit|moz|ms|o)-/, '');
const norm = (css) => {
  const out = [];
  const walk = (node, ctx) => {
    node.each?.((n) => {
      if (n.type === 'atrule') walk(n, ctx + '@' + n.name + ' ' + n.params.replace(/\s+/g, ' ').replace(/:\s*/g, ':') + ' | ');
      else if (n.type === 'rule') {
        const sel = n.selector.replace(/\s+/g, ' ').replace(/\s*,\s*/g, ',');
        n.each((d) => { if (d.type === 'decl') out.push(`${ctx}${sel} { ${d.prop}: ${d.value.trim().replace(/\s+/g, ' ').replace(/\s*,\s*/g, ',').replace(/\s*\/\s*/g, '/')}${d.important ? ' !important' : ''} }`); else if (d.type !== 'comment') out.push(`${ctx}${sel} NESTED ${d.type}`); });
      }
    });
  };
  walk(postcss.parse(css), '');
  return out;
};
for (const [name, { before, after }] of Object.entries(pairs)) {
  if (!before) { console.log(name, 'after only:\n', after); continue; }
  const b = norm(before), a = norm(after);
  const bs = new Set(b), as = new Set(a);
  const onlyB = b.filter((x) => !as.has(x)), onlyA = a.filter((x) => !bs.has(x));
  const sameOrder = JSON.stringify(b.filter(x=>as.has(x))) === JSON.stringify(a.filter(x=>bs.has(x)));
  console.log(`\n== ${name}: before ${b.length} decls, after ${a.length}; onlyBefore ${onlyB.length}, onlyAfter ${onlyA.length}; common in same order: ${sameOrder}; '//' in after: ${/^\s*\/\//m.test(after)}; len before ${before.length} after ${after.length}`);
  onlyB.slice(0, 12).forEach((x) => console.log('  - ' + x.slice(0, 220)));
  onlyA.slice(0, 12).forEach((x) => console.log('  + ' + x.slice(0, 220)));
}
