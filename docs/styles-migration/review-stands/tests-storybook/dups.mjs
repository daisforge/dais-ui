import fs from 'fs'; import path from 'path'; import { createRequire } from 'module';
const root = process.argv[2]; const require = createRequire(root + '/package.json');
const postcss = require('postcss');
const walk = d => fs.readdirSync(d, {withFileTypes:true}).flatMap(e => e.isDirectory() ? walk(path.join(d,e.name)) : e.name.endsWith('.module.css') ? [path.join(d,e.name)] : []);
for (const f of walk(root + '/packages/ui-kit/src')) {
  const ast = postcss.parse(fs.readFileSync(f,'utf8'));
  ast.walkRules(rule => { const seen = new Map();
    rule.each(n => { if (n.type !== 'decl') return; if (seen.has(n.prop)) console.log(path.relative(root,f)+':'+n.source.start.line, rule.selector.replace(/\s+/g,' ').slice(0,50), '|', n.prop+':', seen.get(n.prop), '→', n.value); seen.set(n.prop, n.value); }); });
}
