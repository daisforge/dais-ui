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
  for (const [first, second, label] of [[css, sc, 'css opens first, sc second'], [sc, sc, 'same build (sc, sc)'], [css, css, 'same build (css, css)']]) {
    document.body.innerHTML = '<div id="app"></div>'; document.body.style.overflowY = '';
    const root = createRoot(document.getElementById('app'));
    let setA, setB;
    const App = () => { const [a, sa] = React.useState(false); const [b, sb] = React.useState(false); setA = sa; setB = sb;
      return h(React.Fragment, null, h(first.PopupProvider, null, h(first.Modal, { opened: a, onClose() {} }, 'A')), h(second.PopupProvider, null, h(second.Modal, { opened: b, onClose() {} }, 'B'))); };
    const wait = () => act(async () => { await new Promise(r => setTimeout(r, 600)); });
    await act(async () => { root.render(h(App)); }); const log = [];
    await act(async () => setA(true)); await wait(); log.push('A open: ' + JSON.stringify(document.body.style.overflowY));
    await act(async () => setB(true)); await wait(); log.push('B open: ' + JSON.stringify(document.body.style.overflowY));
    await act(async () => setA(false)); await wait(); log.push('A closed (B still open): ' + JSON.stringify(document.body.style.overflowY));
    await act(async () => setB(false)); await wait(); log.push('both closed: ' + JSON.stringify(document.body.style.overflowY));
    console.log(label + ' => ' + log.join(' | '));
    await act(async () => root.unmount());
  }
  process.exit(0);
})();
