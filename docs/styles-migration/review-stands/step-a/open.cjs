const { createRequire } = require('module');
require.extensions['.css'] = () => {};
const req = createRequire(process.argv[2] + '/packages/ui-kit/package.json');
const { JSDOM } = req('jsdom');
const dom = new JSDOM('<!doctype html><html><head></head><body><div id="app"></div></body></html>', { pretendToBeVisual: true, url: 'http://localhost/' });
for (const k of Object.getOwnPropertyNames(dom.window).filter(k => !(k in globalThis) || ['window','document','navigator','Event','CustomEvent','MutationObserver'].includes(k))) { try { Object.defineProperty(globalThis, k, { value: dom.window[k], configurable: true, writable: true }); } catch (e) {} }
globalThis.ResizeObserver = class { observe() {} unobserve() {} disconnect() {} }; globalThis.IntersectionObserver = class { observe() {} unobserve() {} disconnect() {} };
dom.window.matchMedia = () => ({ matches: false, addListener() {}, removeListener() {}, addEventListener() {}, removeEventListener() {} }); globalThis.matchMedia = dom.window.matchMedia;
dom.window.HTMLElement.prototype.scrollIntoView = () => {}; dom.window.HTMLElement.prototype.scrollTo = () => {};
globalThis.IS_REACT_ACT_ENVIRONMENT = true;
const React = req('react'); const { createRoot } = req('react-dom/client'); const { act } = req('react-dom/test-utils');
const sc = req('@salutejs/sdds-finai'); const css = req('@salutejs/sdds-finai/css');
const h = React.createElement; console.error = () => {}; console.warn = () => {};
process.on('uncaughtException', () => {});
const items = [{ value: 'a', label: 'A' }, { value: 'b', label: 'B', items: [{ value: 'c', label: 'C' }] }];
const cases = {
  PopoverOpen: L => h(L.Popover, { target: h('b', null, 't'), opened: true, className: 'my', placement: 'bottom', hasArrow: true, usePortal: false, offset: [4, 4], zIndex: 5 }, 'c'),
  PopoverPortal: L => h(L.Popover, { target: h('b', null, 't'), opened: true, className: 'my', placement: 'bottom', usePortal: true }, 'c'),
  Tooltip: L => h(L.Tooltip, { target: h('b', null, 't'), opened: true, text: 'tt', className: 'my', maxWidth: 10, minWidth: 5 }),
  DropdownOpen: L => h(L.Dropdown, { items, opened: true, className: 'my', listWidth: '200px', listMaxHeight: '100px', size: 's', portal: undefined }, h('button', null, 'x')),
  SelectOpen: L => h(L.Select, { items, value: 'a', onChange() {}, className: 'my', opened: true, listWidth: '300px', listMaxHeight: '200px', portal: undefined }),
  ComboboxOpen: L => h(L.Combobox, { items, value: 'a', onChange() {}, className: 'my', opened: true, listWidth: '300px', listMaxHeight: '200px' }),
  Modal: L => h(L.PopupProvider, null, h(L.Modal, { opened: true, className: 'my', onClose() {} }, 'B')),
  Popup: L => h(L.PopupProvider, null, h(L.Popup, { opened: true, className: 'my', placement: 'center' }, 'B')),
  Drawer: L => h(L.PopupProvider, null, h(L.Drawer, { opened: true, className: 'my', placement: 'right', width: '300px' }, h(L.DrawerHeader, { hasClose: true }, 'H'), h(L.DrawerContent, null, 'C'), h(L.DrawerFooter, null, 'F'))),
  Notification: L => h(L.Notification, { title: 't', children: 'c', className: 'my', showCloseIcon: true }),
  Toast: L => { const U = () => { const t = L.useToast(); React.useEffect(() => { t.showToast({ text: 'T', timeout: 1e6, position: 'top' }); }, []); return null; }; return h(L.ToastProvider, null, h(U)); },
  DatePickerOpen: L => h(L.DatePicker, { opened: true, className: 'my', defaultDate: new Date(2024, 0, 5) }),
  Tabs: L => h(L.Tabs, { size: 's', view: 'divider' }, h(L.TabItem, { selected: true, size: 's', view: 'divider' }, 'A')),
  Sheet: L => h(L.Sheet, { opened: true, onClose() {}, className: 'my' }, 'x'),
};
function struct(root) { const out = []; root.querySelectorAll('*').forEach(el => { if (el.tagName === 'STYLE'||el.closest('svg')&&el.tagName!=='svg') return; const classes = [...el.classList]; const stat = classes.filter(c => (/[-_]/.test(c) && !/^sc-|-sc-/.test(c)) || c === 'my').sort(); const attrs = [...el.attributes].filter(a => !['class', 'style', 'id', 'aria-controls', 'aria-labelledby', 'for','aria-activedescendant','aria-describedby'].includes(a.name)).map(a => a.name + '=' + a.value.slice(0,30)).sort().join(' '); out.push({ tag: el.tagName.toLowerCase(), stat: stat.join(' '), attrs, style: (el.getAttribute('style') || '').replace(/--[a-z0-9]{6,9}-\d+:[^;]*;?\s*/g, '').trim(), vars: ((el.getAttribute('style') || '').match(/--[a-z0-9]{6,9}-\d+:[^;]*/g) || []).length }); }); return out; }
(async () => {
  for (const [name, fn] of Object.entries(cases)) {
    const res = {};
    for (const [lib, L] of [['sc', sc], ['css', css]]) {
      document.body.innerHTML = '<div id="app"></div>'; const root = createRoot(document.getElementById('app'));
      try { await act(async () => { root.render(fn(L)); }); await act(async () => { await new Promise(r => setTimeout(r, 400)); }); res[lib] = struct(document.body); } catch (e) { res[lib] = 'THROW ' + e.message; }
      try { await act(async () => root.unmount()); } catch (e) {}
    }
    if (typeof res.sc === 'string' || typeof res.css === 'string') { console.log(`## ${name}: sc=${String(res.sc).slice(0, 100)} css=${String(res.css).slice(0, 100)}`); continue; }
    const a = res.sc, b = res.css, d = [];
    if (a.length !== b.length) d.push(`element count ${a.length} vs ${b.length}\n   sc : ${a.map(x => x.tag + (x.stat ? '.' + x.stat.replace(/ /g, '.') : '')).join(' > ').slice(0, 700)}\n   css: ${b.map(x => x.tag + (x.stat ? '.' + x.stat.replace(/ /g, '.') : '')).join(' > ').slice(0, 700)}`);
    else for (let i = 0; i < a.length; i++) { const x = a[i], y = b[i]; if (x.tag !== y.tag) d.push(`[${i}] tag ${x.tag}/${y.tag}`); if (x.stat !== y.stat) d.push(`[${i}] <${x.tag}> classes sc="${x.stat}" css="${y.stat}"`); if (x.attrs !== y.attrs) d.push(`[${i}] <${x.tag}> attrs sc="${x.attrs}" css="${y.attrs}"`); if (x.style !== y.style) d.push(`[${i}] <${x.tag}.${x.stat}> style sc="${x.style}" css="${y.style}"`); if (y.vars) d.push(`[${i}] <${y.tag}.${y.stat}> +${y.vars} inline linaria vars`); }
    console.log(`## ${name} (${a.length} els): ${d.length ? '\n  ' + d.join('\n  ') : 'identical'}`);
  }
  process.exit(0);
})();
