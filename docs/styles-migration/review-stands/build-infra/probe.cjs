// Запуск: node probe.cjs <distRoot> — для каждой точки входа считает, сколько .css она require-ит
const { execFileSync } = require('node:child_process');
const fs = require('node:fs');
const path = require('node:path');
const root = process.argv[2];
if (process.argv[3]) {
  const entry = process.argv[3];
  const { JSDOM } = require(require.resolve('jsdom', { paths: [root] }));
  const dom = new JSDOM('<!doctype html><html><body></body></html>', { url: 'http://localhost/', pretendToBeVisual: true });
  for (const k of ['window', 'document', 'navigator', 'HTMLElement', 'Element', 'Node', 'getComputedStyle', 'requestAnimationFrame', 'cancelAnimationFrame', 'MutationObserver', 'CSS', 'localStorage', 'sessionStorage', 'location', 'history', 'matchMedia', 'CustomEvent', 'Event', 'DOMParser', 'SVGElement', 'HTMLCanvasElement', 'Image', 'self']) {
    try { if (!(k in globalThis) || k === 'navigator') Object.defineProperty(globalThis, k, { value: k === 'self' ? dom.window : dom.window[k], configurable: true, writable: true }); } catch {}
  }
  globalThis.matchMedia = dom.window.matchMedia = () => ({ matches: false, addEventListener() {}, removeEventListener() {}, addListener() {}, removeListener() {} });
  globalThis.ResizeObserver = class { observe() {} unobserve() {} disconnect() {} };
  globalThis.IntersectionObserver = class { observe() {} unobserve() {} disconnect() {} };
  const css = [];
  require.extensions['.css'] = (m, f) => { css.push(f); m.exports = {}; };
  let error = null;
  try { require(path.join(root, entry)); } catch (e) { error = String(e.message).split('\n')[0].slice(0, 140); }
  const own = css.filter((f) => f.startsWith(root)).length;
  console.log(JSON.stringify({ entry, own, dep: css.length - own, deps: [...new Set(css.filter((f) => !f.startsWith(root)).map((f) => f.split('node_modules/').pop().split('/').slice(0, 2).join('/')))], error }));
  process.exit(0);
}
const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => e.isDirectory() ? (['chunks', 'assets', 'node_modules'].includes(e.name) ? [] : walk(path.join(d, e.name))) : e.name === 'index.cjs' ? [path.relative(root, path.join(d, e.name))] : []);
for (const entry of walk(root).sort()) {
  try { process.stdout.write(execFileSync(process.execPath, [__filename, root, entry], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'], timeout: 120000 })); }
  catch (e) { console.log(JSON.stringify({ entry, crash: String(e.message).slice(0, 100) })); }
}
