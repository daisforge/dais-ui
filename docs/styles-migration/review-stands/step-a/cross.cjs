const { createRequire } = require('module');
require.extensions['.css'] = () => {};
const req = createRequire(process.argv[2] + '/packages/ui-kit/package.json');
const { JSDOM } = req('jsdom');
const dom = new JSDOM('<!doctype html><html><head></head><body><div id="app"></div></body></html>', { pretendToBeVisual: true, url: 'http://localhost/' });
for (const k of Object.getOwnPropertyNames(dom.window).filter(k => !(k in globalThis) || ['window','document','navigator','Event','CustomEvent','MutationObserver'].includes(k))) { try { Object.defineProperty(globalThis, k, { value: dom.window[k], configurable: true, writable: true }); } catch (e) {} }
globalThis.ResizeObserver = class { observe() {} unobserve() {} disconnect() {} };
globalThis.IntersectionObserver = class { observe() {} unobserve() {} disconnect() {} };
dom.window.matchMedia = dom.window.matchMedia || (() => ({ matches: false, addListener() {}, removeListener() {}, addEventListener() {}, removeEventListener() {} }));
globalThis.matchMedia = dom.window.matchMedia;
globalThis.IS_REACT_ACT_ENVIRONMENT = true;
const React = req('react'); const ReactDOM = req('react-dom'); const { createRoot } = req('react-dom/client'); const { act } = req('react-dom/test-utils');
const sc = req('@salutejs/sdds-finai'); const css = req('@salutejs/sdds-finai/css');
const h = React.createElement;
class EB extends React.Component { constructor(p) { super(p); this.state = { e: null }; } static getDerivedStateFromError(e) { return { e }; } render() { return this.state.e ? h('div', { id: 'err' }, 'ERR:' + this.state.e.message) : this.props.children; } }
const origErr = console.error; console.error = () => {};
async function run(name, el, after) {
  document.body.innerHTML = '<div id="app"></div>';
  const root = createRoot(document.getElementById('app'));
  let res;
  try { await act(async () => { root.render(h(EB, null, el)); }); if (after) await act(async () => { await after(); }); await act(async () => { await new Promise(r => setTimeout(r, 50)); });
    const err = document.getElementById('err'); res = err ? err.textContent : (name.check ? name.check() : 'ok'); } catch (e) { res = 'THROW ' + e.message; }
  console.log(`${name.title}: ${res}`);
  try { await act(async () => root.unmount()); } catch (e) {}
}
const txt = () => document.body.textContent.replace(/\s+/g, ' ').slice(0, 200);
process.on('uncaughtException', e => { console.log('  (uncaught: ' + String(e.message).slice(0,160) + ')'); });
(async () => {
  const libs = { sc, css };
  for (const [p, c] of [['sc', 'sc'], ['css', 'css'], ['sc', 'css'], ['css', 'sc']]) {
    const P = libs[p], C = libs[c]; const tag = `provider=${p} consumer=${c}`;
    await run({ title: `Modal        ${tag}`, check: () => (document.body.textContent.includes('MODALBODY') ? 'visible' : 'NOT RENDERED') }, h(P.PopupProvider, null, h(C.Modal, { opened: true, onClose() {} }, 'MODALBODY')));
    await run({ title: `Drawer       ${tag}`, check: () => (document.body.textContent.includes('DRBODY') ? 'visible' : 'NOT RENDERED') }, h(P.PopupProvider, null, h(C.Drawer, { opened: true, onClose() {} }, 'DRBODY')));
    await run({ title: `Popup        ${tag}`, check: () => (document.body.textContent.includes('POPBODY') ? 'visible' : 'NOT RENDERED') }, h(P.PopupProvider, null, h(C.Popup, { opened: true, onClose() {} }, 'POPBODY')));
    await run({ title: `Notification ${tag}`, check: () => (document.body.textContent.includes('NT_'+p+c) ? 'visible' : 'NOT SHOWN') }, h(P.NotificationsProvider, null, h('i')), async () => { C.addNotification({ title: 'NT_'+p+c, children: 'x' }, 100000); });
    const ToastUser = () => { const t = C.useToast(); React.useEffect(() => { t.showToast({ text: 'TOASTTXT', timeout: 100000 }); }, []); return null; };
    await run({ title: `Toast        ${tag}`, check: () => (document.body.textContent.includes('TOASTTXT') ? 'visible' : 'NOT SHOWN') }, h(P.ToastProvider, null, h(ToastUser)));
    const SegUser = () => { const s = C.useSegment(); return h('i', null, 'SEG:' + typeof s.setSelectedSegmentItems); };
    await run({ title: `Segment      ${tag}`, check: () => txt() }, h(P.SegmentProvider, null, h(C.SegmentGroup, null, h(C.SegmentItem, { value: 'a', label: 'A' })), h(SegUser)));
    const PopUser = () => { const s = C.usePopupContext(); return h('i', null, 'rootId=' + s.rootId); };
    await run({ title: `usePopupCtx  ${tag}`, check: () => txt() }, h(P.PopupProvider, null, h(PopUser)));
  }
  // no provider at all
  await run({ title: 'Modal css without provider', check: () => (document.body.textContent.includes('MODALBODY') ? 'visible' : 'NOT RENDERED') }, h(css.Modal, { opened: true }, 'MODALBODY'));
  // Esc stack: popover from sc opened inside modal from css
  process.exit(0);
})();
