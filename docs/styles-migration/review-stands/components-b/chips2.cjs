const Module = require('module'); const _load = Module._load; Module._load = function (r, ...a) { try { return _load.call(this, r, ...a); } catch (e) { if (e && e.code === 'ERR_REQUIRE_ESM') return new Proxy(function(){}, { get: () => function(){} }); throw e; } };
const path = require('path');
const fs = require('fs');
const WT = '/path/to/repo';
const req = (m) => require(require.resolve(m, { paths: [WT] }));
require.extensions['.css'] = () => {};
const React = req('react');
const { renderToStaticMarkup } = req('react-dom/server');
const S = WT + '/node_modules/@salutejs/sdds-finai/dist/css/cjs/components/'; const sdds = { ...require(S + 'ChipGroup/ChipGroup.js'), ...require(S + 'Chip/Chip.js') };
const chunkCss = fs.readFileSync(
  fs.readdirSync(WT + '/dist/packages/ui-kit/assets').filter((f) => /^AnalyticalWidget-.*\.css$/.test(f)).map((f) => WT + '/dist/packages/ui-kit/assets/' + f)[0], 'utf8');
const m = chunkCss.match(/\.(_chipGroup_[\w-]+)\.\1/); const c = chunkCss.match(/\.(_chip_[\w-]+)\.\1/);
const h = React.createElement;
const html = renderToStaticMarkup(
  h(sdds.ChipGroup, { size: 'xs', view: 'default', isCommonChipStyles: false, className: m[1] },
    [1, 2, 3, 4].map((i) => h(sdds.Chip, { key: i, size: 'xs', text: 'Чип ' + i, className: c[1], appearance: 'transparent' }))));
const atomCss = fs.readFileSync(WT + '/node_modules/@salutejs/sdds-finai/dist/css/es/index.css', 'utf8');
fs.writeFileSync('chips.json', JSON.stringify({ html, atomCss, chunkCss, group: m[1], chip: c[1] }));
console.log(html.slice(0, 600));
console.log('atom css bytes', atomCss.length);
