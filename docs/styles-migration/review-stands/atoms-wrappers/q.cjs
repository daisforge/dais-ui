// usage: node q.cjs <selectorRegex> <propRegex> <dir-or-file>...
const postcss = require(process.cwd() + '/node_modules/postcss');
const fs = require('fs');
const path = require('path');
const [selRe, propRe, ...targets] = process.argv.slice(2);
const sre = new RegExp(selRe);
const pre = new RegExp(propRe);
const files = [];
const walk = (p) => { const st = fs.statSync(p); if (st.isDirectory()) fs.readdirSync(p).forEach((f) => walk(path.join(p, f))); else if (p.endsWith('.css')) files.push(p); };
targets.forEach(walk);
const seen = new Set();
for (const file of files) {
  let root;
  try { root = postcss.parse(fs.readFileSync(file, 'utf8')); } catch (e) { console.log(`!! parse error ${path.basename(file)}: ${e.reason}`); continue; }
  root.walkRules((rule) => {
    if (!sre.test(rule.selector)) return;
    const decls = [];
    rule.each((d) => { if (d.type === 'decl' && pre.test(d.prop)) decls.push(`${d.prop}:${d.value.slice(0,120)}${d.important?' !important':''}`); });
    if (!decls.length) return;
    let ctx = '';
    let p = rule.parent;
    while (p && p.type !== 'root') { ctx = (p.type === 'atrule' ? `@${p.name} ${p.params}` : p.selector) + ' > ' + ctx; p = p.parent; }
    const line = `${ctx}${rule.selector.slice(0,300)} { ${decls.join('; ')} }`;
    const key = line.replace(/_[a-z0-9]+_([a-zA-Z0-9]+)__[a-f0-9]+/g, '$1');
    if (seen.has(key)) return; seen.add(key);
    console.log(`[${path.basename(file)}] ${line}`);
  });
}
