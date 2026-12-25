const Module = require('module'); const _load = Module._load;
Module._load = function (r, ...a) { try { return _load.call(this, r, ...a); } catch (e) { if (e && e.code === 'ERR_REQUIRE_ESM') return new Proxy(function(){}, { get: () => function(){} }); throw e; } };
require.extensions['.css'] = () => {};
const fs = require('fs'); const path = require('path');
const WT = '/path/to/repo';
const req = (m) => require(require.resolve(m, { paths: [WT] }));
const React = req('react'); const h = React.createElement;
const { renderToStaticMarkup } = req('react-dom/server');
const S = WT + '/node_modules/@salutejs/sdds-finai/dist/css/cjs/components/';
const atom = (n, f = n) => require(S + n + '/' + f + '.js');
const A = WT + '/dist/packages/ui-kit/assets/';
const chunk = (n) => fs.readFileSync(A + fs.readdirSync(A).find((f) => new RegExp('^' + n + '-.*\\.css$').test(f)), 'utf8');
const cn = (css, name) => { const m = css.match(new RegExp('\\.(_' + name + '_[A-Za-z0-9]+_\\d+)(?![\\w-])')); if (!m) throw new Error('no class ' + name); return m[1]; };
const { Button } = atom('Button'); const { LinkButton } = atom('LinkButton'); const { EmbedIconButton } = atom('EmbedIconButton');
const { Divider } = atom('Divider'); const { ChipGroup } = atom('ChipGroup'); const { Chip } = atom('Chip'); const { Counter } = atom('Counter');
const { Tabs } = atom('Tabs'); const T = atom('Typography'); const { Link } = atom('Link');
const cases = [];
{ const css = chunk('MassActions');
  cases.push({ name: 'MassActions', css, el: h('div', null,
    h(EmbedIconButton, { className: cn(css, 'collapseButton'), size: 'm' }, 'x'),
    h(EmbedIconButton, { className: cn(css, 'collapseButton'), size: 's', 'data-compact': true }, 'x'),
    h(LinkButton, { className: cn(css, 'button') + ' ' + cn(css, 'linkButton'), size: 's', view: 'default', text: 'Текст', 'data-has-dropdown': true }),
    h(Button, { className: cn(css, 'button'), size: 's', view: 'default', text: 'Текст', 'data-has-dropdown': true }),
    h(Divider, { className: cn(css, 'divider'), orientation: 'vertical', length: '16px' })) }); }
{ const css = chunk('ListOfFilters');
  cases.push({ name: 'ListOfFilters', css, el: h('div', null,
    h('div', { className: cn(css, 'tabs') + ' list-of-filters__chips-container' },
      h(ChipGroup, { className: cn(css, 'chipGroup') + ' list-of-filters__chip-group', size: 'xs', gap: 'wide', view: 'default', isCommonChipStyles: false },
        'Группа', [1, 2, 3].map((i) => h(Chip, { key: i, className: 'list-of-filters__chip', view: 'default', size: 'xs', pilled: true, text: 'Чип ' + i, appearance: 'transparent' })),
        h('span', { className: 'list-of-filters__chip-group__count' }, '+2')),
      h(Chip, { className: 'list-of-filters__chip', view: 'default', size: 'xs', pilled: true, text: 'Один', appearance: 'transparent' })),
    h(Counter, { as: 'span', className: cn(css, 'chipCount') + ' list-of-filters__chip-group__count', count: 3, size: 'xxs', view: 'accent' })) }); }
{ const css = chunk('TourWidget');
  cases.push({ name: 'TourWidget', css, el: h('div', null,
    h(T.H3, { bold: true, className: 'TourWidget__header-title ' + cn(css, 'headerTitle') }, 'Заголовок'),
    h(T.TextM, { className: 'TourWidget__header-description ' + cn(css, 'headerDescription') }, 'Описание')) }); }
{ const css = chunk('AnalyticalWidget');
  cases.push({ name: 'AnalyticalWidget', css, el: h('div', null,
    h(T.BodyM, { className: cn(css, 'topSlot') }, 'top'),
    h(Link, { className: cn(css, 'titleLink'), underline: 'none', href: '#' }, 'link'),
    h(ChipGroup, { size: 'xs', view: 'default', isCommonChipStyles: false, className: cn(css, 'chipGroup') },
      [1, 2, 3, 4].map((i) => h(Chip, { key: i, size: 'xs', text: 'Чип ' + i, className: cn(css, 'chip'), appearance: 'transparent' })))) }); }
{ const css = chunk('ApprovalCenter');
  cases.push({ name: 'ApprovalCenter', css, el: h('div', null,
    h(Button, { className: cn(css, 'lifeCycleButton'), view: 'secondary', size: 'xs', text: 'Кнопка' })) }); }
const walk = (dir) => fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => e.isDirectory() ? walk(path.join(dir, e.name)) : [path.join(dir, e.name)]);
const roots = [WT + '/node_modules/@salutejs/plasma-new-hope/dist/css/es', WT + '/node_modules/@salutejs/sdds-finai/dist/css/es'];
const atomCss = roots.flatMap(walk).filter((f) => /_[a-z0-9]{5,8}\.css$/.test(f)).map((f) => fs.readFileSync(f, 'utf8')).join('\n');
fs.writeFileSync('atoms.json', JSON.stringify({ atomCss, cases: cases.map((c) => ({ name: c.name, css: c.css, html: renderToStaticMarkup(c.el) })) }));
console.log('atom css', atomCss.length, cases.map((c) => c.name).join(','));
