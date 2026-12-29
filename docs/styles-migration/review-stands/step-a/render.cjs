const { createRequire } = require('module');
require.extensions['.css'] = () => {};
const req = createRequire(process.argv[2] + '/packages/ui-kit/package.json');
const React = req('react'); const { renderToStaticMarkup } = req('react-dom/server');
const { ServerStyleSheet } = req('styled-components');
const root = req('@salutejs/sdds-finai'); const css = req('@salutejs/sdds-finai/css');
const h = React.createElement;
const cases = {
  Button: (L) => h(L.Button, { view: 'accent', size: 's', className: 'my', style: { color: 'red' }, 'data-x': 1, text: 'T' }),
  ButtonStretch: (L) => h(L.Button, { stretching: 'filled', disabled: true, isLoading: true, pin: 'circle-circle' }, 'T'),
  ButtonAs: (L) => h(L.Button, { as: 'a', href: '#' }, 'T'),
  IconButton: (L) => h(L.IconButton, { view: 'clear', size: 'xs', className: 'my' }, 'i'),
  LinkButton: (L) => h(L.LinkButton, { className: 'my', text: 'x' }),
  TextField: (L) => h(L.TextField, { label: 'L', placeholder: 'P', size: 's', view: 'default', className: 'my', style: { width: 10 }, leftHelper: 'h', readOnly: false, defaultValue: 'v' }),
  TextFieldErr: (L) => h(L.TextField, { labelPlacement: 'inner', view: 'negative', disabled: true, required: true, hasDivider: true, contentRight: 'r', titleCaption: 'c' }),
  TextArea: (L) => h(L.TextArea, { label: 'L', className: 'my', rows: 3, defaultValue: 'v' }),
  Checkbox: (L) => h(L.Checkbox, { label: 'L', className: 'my', style: { margin: 1 }, defaultChecked: true, size: 's', description: 'd' }),
  Radiobox: (L) => h(L.Radiobox, { label: 'L', className: 'my', name: 'n', value: 'v' }),
  Switch: (L) => h(L.Switch, { label: 'L', className: 'my' }),
  Select: (L) => h(L.Select, { items: [{ value: 'a', label: 'A' }], value: 'a', onChange() {}, className: 'my', label: 'L', size: 's', placeholder: 'p' }),
  SelectMulti: (L) => h(L.Select, { items: [{ value: 'a', label: 'A' }], value: ['a'], multiselect: true, onChange() {}, target: 'textfield-like', listWidth: '300px', listMaxHeight: '200px' }),
  Combobox: (L) => h(L.Combobox, { items: [{ value: 'a', label: 'A' }], value: 'a', onChange() {}, className: 'my', label: 'L', size: 's' }),
  Tabs: (L) => h(L.Tabs, { size: 's', view: 'divider', className: 'my', stretch: false }, h(L.TabItem, { selected: true, size: 's', view: 'divider', className: 'ti' }, 'A'), h(L.TabItem, { size: 's', view: 'divider' }, 'B')),
  Dropdown: (L) => h(L.Dropdown, { items: [{ value: 'a', label: 'A' }], className: 'my', listWidth: '200px', size: 's' }, h('button', null, 'x')),
  Popover: (L) => h(L.Popover, { target: h('b', null, 't'), opened: false, className: 'my', placement: 'bottom', usePortal: false }, 'c'),
  PopoverOpen: (L) => h(L.Popover, { target: h('b', null, 't'), opened: true, className: 'my', placement: 'bottom', usePortal: false, hasArrow: true }, 'c'),
  Tooltip: (L) => h(L.Tooltip, { target: h('b', null, 't'), opened: true, text: 'tt', className: 'my', usePortal: false }),
  Spinner: (L) => h(L.Spinner, { size: 32, view: 'accent', className: 'my', style: { margin: 2 } }),
  SpinnerSz: (L) => h(L.Spinner, { size: 'm', color: 'red' }),
  Chip: (L) => h(L.Chip, { text: 'c', className: 'my', size: 's', view: 'default', hasClear: true }),
  Badge: (L) => h(L.Badge, { text: 'b', className: 'my', size: 's', view: 'accent', pilled: true }),
  Counter: (L) => h(L.Counter, { count: 3, className: 'my', size: 's', view: 'accent' }),
  Cell: (L) => h(L.Cell, { title: 't', subtitle: 's', className: 'my' }),
  BodyM: (L) => h(L.BodyM, { className: 'my', bold: true, color: 'red', noWrap: true, as: 'p' }, 't'),
  H3: (L) => h(L.H3, { className: 'my', breakWord: false }, 't'),
  Link: (L) => h(L.Link, { href: '#', className: 'my', view: 'accent' }, 'l'),
  Divider: (L) => h(L.Divider, { className: 'my', orientation: 'vertical' }),
  SegmentGroup: (L) => h(L.SegmentProvider, null, h(L.SegmentGroup, { className: 'my', size: 's' }, h(L.SegmentItem, { value: 'a', label: 'A', size: 's' }))),
  Pagination: (L) => h(L.Pagination, { count: 100, value: 1, perPage: 10, className: 'my' }),
  Accordion: (L) => h(L.Accordion, { className: 'my' }, h(L.AccordionItem, { title: 't', opened: true }, 'b')),
  Avatar: (L) => h(L.Avatar, { name: 'A B', size: 'm', className: 'my' }),
  Indicator: (L) => h(L.Indicator, { view: 'accent', size: 's', className: 'my' }),
  Progress: (L) => h(L.Progress, { value: 30, className: 'my' }),
  Slider: (L) => h(L.Slider, { value: 30, min: 0, max: 100, onChangeCommitted() {}, className: 'my' }),
  Card: (L) => h(L.Card, { className: 'my' }, h(L.CardContent, { className: 'cc' }, 'x')),
  Note: (L) => h(L.Note, { title: 't', text: 'x', className: 'my' }),
  NumberInput: (L) => h(L.NumberInput, { value: 1, className: 'my' }),
  DatePicker: (L) => h(L.DatePicker, { className: 'my', label: 'L' }),
  Calendar: (L) => h(L.Calendar, { value: new Date(2024, 0, 1), onChangeValue() {}, className: 'my' }),
  Toast: (L) => h(L.Toast, { text: 't', className: 'my' }),
  Notification: (L) => h(L.Notification, { title: 't', children: 'c', className: 'my' }),
  LineSkeleton: (L) => h(L.LineSkeleton, { size: 'bodyM', className: 'my' }),
  RectSkeleton: (L) => h(L.RectSkeleton, { width: 10, height: 10, className: 'my' }),
  ButtonBase: (L) => h(L.ButtonBase, { className: 'my', as: 'a' }, 'x'),
  Flow: (L) => h(L.Flow, { className: 'my', orientation: 'vertical', mainAxisGap: '8px' }, h('i')),
  Price: (L) => h(L.Price, { className: 'my', currency: 'rub' }, 12),
  Steps: (L) => h(L.Steps, { className: 'my', items: [{ title: 'a' }], current: 0 }),
  ViewContainer: (L) => h(L.ViewContainer, { className: 'my', view: 'onDark' }, 'x'),
  Overlay: (L) => h(L.Overlay, { className: 'my', isClickable: true }),
  Image: (L) => h(L.Image, { className: 'my', src: 'a.png', ratio: '1/1' }),
  Editable: (L) => h(L.Editable, { className: 'my', value: 'x' }),
  Range: (L) => h(L.Range, { className: 'my', firstValue: '1', secondValue: '2' }),
  TimePicker: (L) => h(L.TimePicker, { className: 'my' }),
  Rating: (L) => h(L.Rating, { className: 'my', value: 3 }),
  Toolbar: (L) => h(L.Toolbar, { className: 'my' }, 'x'),
  EmptyState: (L) => h(L.EmptyState, { className: 'my', description: 'x' }),
  Attach: (L) => h(L.Attach, { className: 'my', text: 'x' }),
  Tree: (L) => h(L.Tree, { className: 'my', items: [{ key: '1', title: 'a' }] }),
  CodeField: (L) => h(L.CodeField, { className: 'my' }),
  Table: (L) => h(L.Table, { className: 'my', data: [{ id: 1, a: 'x' }], columns: [{ id: 'a', label: 'A' }] }),
  List: (L) => h(L.List, { className: 'my' }, h(L.ListItem, null, 'x')),
  ChipGroup: (L) => h(L.ChipGroup, { className: 'my', gap: 'dense' }, h(L.Chip, { text: 'x' })),
  AvatarGroup: (L) => h(L.AvatarGroup, { className: 'my' }, h(L.Avatar, { name: 'A B' })),
  Grid: (L) => h(L.Grid, { className: 'my' }, h(L.Row, null, h(L.Col, { size: 2 }, 'x'))),
  TextFieldGroup: (L) => h(L.TextFieldGroup, { className: 'my' }, h(L.TextField, {})),
  ButtonGroup: (L) => h(L.ButtonGroup, { className: 'my' }, h(L.Button, {}, 'x')),
  InformationWrapper: (L) => h(L.InformationWrapper, { className: 'my', label: 'l' }, 'x'),
  Sheet: (L) => h(L.Sheet, { className: 'my', opened: true, onClose() {} }, 'x'),
  Drawer: (L) => h(L.PopupProvider, null, h(L.Drawer, { className: 'my', opened: true, usePortal: false }, h(L.DrawerHeader, null, 'h'), h(L.DrawerContent, null, 'c'))),
  Modal: (L) => h(L.PopupProvider, null, h(L.Modal, { className: 'my', opened: true }, 'x')),
  Popup: (L) => h(L.PopupProvider, null, h(L.Popup, { className: 'my', opened: true }, 'x')),
};
const out = {};
for (const [name, fn] of Object.entries(cases)) {
  const r = {};
  for (const [lib, L] of [['sc', root], ['css', css]]) {
    try { const sheet = new ServerStyleSheet(); r[lib] = renderToStaticMarkup(sheet.collectStyles(fn(L))); if (lib === 'sc') r.scCss = sheet.getStyleTags(); sheet.seal(); } catch (e) { r[lib] = 'ERROR: ' + String(e.message).slice(0, 200); }
  }
  out[name] = r;
}
require('fs').writeFileSync(__dirname + '/render.json', JSON.stringify(out, null, 1));
// structural compare: tag sequence, non-hash classes, attrs
const isHash = c => /^sc-|^[a-z][a-z0-9]{5,8}$/.test(c) && !/-/.test(c.replace(/^sc-/, '')) || /^sc-/.test(c) || /^[a-zA-Z]{5,7}$/.test(c);
function struct(html) {
  const tags = [];
  html.replace(/<([a-zA-Z0-9]+)((?:\s+[^\s=>]+(?:="[^"]*")?)*)\s*\/?>/g, (m, tag, attrs) => {
    const a = {}; attrs.replace(/\s+([^\s=>]+)(?:="([^"]*)")?/g, (mm, k, v) => { a[k] = v === undefined ? true : v; });
    const classes = (a.class || '').split(/\s+/).filter(Boolean);
    const stat = classes.filter(c => /[-_]/.test(c) && !/^sc-/.test(c) || c === 'my' || c==='ti'|| c==='cc').sort();
    delete a.class; const style = a.style; delete a.style;
    tags.push({ tag, stat, nhash: classes.length - stat.length, attrs: Object.keys(a).sort().map(k => k + '=' + a[k]).join(' '), style });
  });
  return tags;
}
for (const [name, r] of Object.entries(out)) {
  if (r.sc.startsWith('ERROR') || r.css.startsWith('ERROR')) { console.log(`## ${name}: sc=${r.sc.slice(0, 120)} | css=${r.css.slice(0, 120)}`); continue; }
  const a = struct(r.sc), b = struct(r.css); const diffs = [];
  if (a.length !== b.length) diffs.push(`element count ${a.length} vs ${b.length}: ${a.map(x => x.tag).join('>')} | ${b.map(x => x.tag).join('>')}`);
  for (let i = 0; i < Math.min(a.length, b.length); i++) {
    const x = a[i], y = b[i];
    if (x.tag !== y.tag) diffs.push(`[${i}] tag ${x.tag} vs ${y.tag}`);
    if (x.stat.join(' ') !== y.stat.join(' ')) diffs.push(`[${i}] <${x.tag}> static classes: sc="${x.stat.join(' ')}" css="${y.stat.join(' ')}"`);
    if (x.attrs !== y.attrs) diffs.push(`[${i}] <${x.tag}> attrs: sc="${x.attrs}" css="${y.attrs}"`);
    if ((x.style || '') !== (y.style || '')) diffs.push(`[${i}] <${x.tag}> style: sc="${x.style}" css="${y.style}"`);
  }
  console.log(`## ${name}: ${diffs.length ? '\n  ' + diffs.join('\n  ') : 'same structure'}`);
}
