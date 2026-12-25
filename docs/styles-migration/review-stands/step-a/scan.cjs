const { createRequire } = require('module');
const fs = require('fs'), path = require('path');
const W = process.argv[2];
const req = createRequire(W + '/package.json');
const ts = req('typescript');
const css = new Set(require('./css-keys.json')), root = new Set(require('./root-keys.json'));
const out = { bySpec: {}, missing: [], rootImports: [] };
function walk(d) { for (const e of fs.readdirSync(d, { withFileTypes: true })) { const p = path.join(d, e.name); if (e.isDirectory()) { if (e.name === 'node_modules' || e.name==='dist') continue; walk(p); } else if (/\.(tsx?|mts|cts)$/.test(e.name)) scan(p); } }
function scan(f) {
  const src = fs.readFileSync(f, 'utf8'); if (!src.includes('@salutejs/sdds-finai')) return;
  const sf = ts.createSourceFile(f, src, ts.ScriptTarget.Latest, true, f.endsWith('x') ? ts.ScriptKind.TSX : ts.ScriptKind.TS);
  const rel = path.relative(W, f);
  const visit = (n) => {
    if ((ts.isImportDeclaration(n) || ts.isExportDeclaration(n)) && n.moduleSpecifier && n.moduleSpecifier.text.startsWith('@salutejs/sdds-finai')) {
      const spec = n.moduleSpecifier.text; const line = sf.getLineAndCharacterOfPosition(n.getStart()).line + 1;
      let names = [];
      if (ts.isImportDeclaration(n)) {
        const ic = n.importClause; if (!ic) names.push({ name: '<side-effect>', type: false });
        else { const to = ic.isTypeOnly; if (ic.name) names.push({ name: 'default', type: to }); const nb = ic.namedBindings; if (nb && ts.isNamespaceImport(nb)) names.push({ name: '*', type: to }); if (nb && ts.isNamedImports(nb)) for (const el of nb.elements) names.push({ name: (el.propertyName || el.name).text, type: to || el.isTypeOnly }); }
      } else { const to = n.isTypeOnly; if (!n.exportClause) names.push({ name: '*', type: to, reexport: true }); else if (ts.isNamedExports(n.exportClause)) for (const el of n.exportClause.elements) names.push({ name: (el.propertyName || el.name).text, type: to || el.isTypeOnly, reexport: true }); }
      for (const nm of names) { (out.bySpec[spec] ||= []).push(`${rel}:${line} ${nm.type ? 'type ' : ''}${nm.name}${nm.reexport ? ' (reexport)' : ''}`);
        if (spec === '@salutejs/sdds-finai/css' && !nm.type && !css.has(nm.name)) out.missing.push(`${rel}:${line} ${nm.name} inRoot=${root.has(nm.name)}`);
        if (spec === '@salutejs/sdds-finai') out.rootImports.push(`${rel}:${line} ${nm.type ? 'type ' : ''}${nm.name}`); }
    }
    // dynamic import / require
    if (ts.isCallExpression(n) && n.arguments[0] && ts.isStringLiteral(n.arguments[0]) && n.arguments[0].text.startsWith('@salutejs/sdds-finai') && (n.expression.kind === ts.SyntaxKind.ImportKeyword || n.expression.getText() === 'require' || /mock/.test(n.expression.getText()))) (out.bySpec['call:' + n.arguments[0].text] ||= []).push(`${rel}:${sf.getLineAndCharacterOfPosition(n.getStart()).line + 1} ${n.expression.getText()}`);
    if (ts.isImportTypeNode(n) && n.argument.getText().includes('@salutejs/sdds-finai')) (out.bySpec['importType:' + n.argument.getText()] ||= []).push(`${rel}:${sf.getLineAndCharacterOfPosition(n.getStart()).line + 1}`);
    ts.forEachChild(n, visit);
  }; visit(sf);
}
for (const d of process.argv.slice(3)) walk(path.join(W, d));
for (const [k, v] of Object.entries(out.bySpec)) console.log(k, v.length);
console.log('\nMISSING value names in /css:\n' + out.missing.join('\n'));
console.log('\nROOT imports:\n' + out.rootImports.join('\n'));
for (const [k, v] of Object.entries(out.bySpec)) if (k !== '@salutejs/sdds-finai/css' && k !== '@salutejs/sdds-finai') console.log('\n' + k + ':\n' + v.join('\n'));
fs.writeFileSync(__dirname + '/scan-' + process.argv[3].replace(/\W+/g, '_') + '.json', JSON.stringify(out, null, 1));
