const { createRequire } = require('module');
require.extensions['.css'] = () => {};
const req = createRequire(process.argv[2] + '/packages/ui-kit/package.json');
const React = req('react'); const { renderToStaticMarkup } = req('react-dom/server');
const styled = req('styled-components').default; const { ServerStyleSheet } = req('styled-components');
const sc = req('@salutejs/sdds-finai'); const css = req('@salutejs/sdds-finai/css');
const h = React.createElement; console.error = () => {}; console.warn = () => {};
for (const name of ['Spinner', 'ButtonBase', 'CardContent', 'CardInnerContent']) for (const [lib, L] of [['sc', sc], ['css', css]]) {
  const X = L[name];
  let out;
  try { const Wrap = styled.div`${X} { color: red; }`; const sheet = new ServerStyleSheet(); const html = renderToStaticMarkup(sheet.collectStyles(h(Wrap, null, h(X, null)))); out = sheet.getStyleTags().replace(/<[^>]+>/g, '').split('/*!sc*/').map(s => s.trim()).filter(s => /red|typeof|render/.test(s)).join(' || ').slice(0, 300); } catch (e) { out = 'THROW ' + e.message.slice(0, 200); }
  console.log(`${name} [${lib}] \${X}{color:red} -> ${out}`);
  console.log(`   withComponent=${typeof X.withComponent} attrs=${typeof X.attrs} styledComponentId=${X.styledComponentId} toString=${String(X).slice(0,40)}`);
  try { console.log('   as="section": ' + renderToStaticMarkup(h(X, { as: 'section' })).slice(0, 160)); } catch (e) { console.log('   as THROW ' + e.message.slice(0,100)); }
}
