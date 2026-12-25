const { createRequire } = require('module');
const WT = '/path/to/repo/';
const req = createRequire(WT + 'package.json');
const { JSDOM } = req('jsdom');
const dom = new JSDOM('<!doctype html><html><head><style id="static-app-css">.app{}</style></head><body><div id="root"></div></body></html>', { pretendToBeVisual: true });
global.window = dom.window; global.document = dom.window.document; global.navigator = dom.window.navigator;
global.HTMLElement = dom.window.HTMLElement; global.IS_REACT_ACT_ENVIRONMENT = true;
// make scratch module resolve react from WT
const Module = require('module');
const origResolve = Module._resolveFilename;
Module._resolveFilename = function (request, parent, ...rest) {
  try { return origResolve.call(this, request, parent, ...rest); } catch (e) { return req.resolve(request); }
};
const React = req('react');
const { createRoot } = req('react-dom/client');
const { act } = req('react-dom/test-utils');
const sc = req('styled-components/dist/styled-components.browser.cjs.js');
const styled = sc.default;
const { createGlobalCss } = require('./createGlobalCss.cjs');

const mode = process.argv[2];
// library globals (defined at library import = before consumer code)
const LibThemeOld = sc.createGlobalStyle`:root{--text-primary: LIB;} *[class]::-webkit-scrollbar{width:10px;} body{margin:1px}`;
const LibThemeNew = createGlobalCss(`:root{--text-primary: LIB;} *[class]::-webkit-scrollbar{width:10px;} body{margin:1px}`, 'LibTheme');
// consumer code, defined after library import
const ConsumerGlobal = sc.createGlobalStyle`:root{--text-primary: CONSUMER;} body{margin:2px}`;
const ConsumerScroll = styled.div`&::-webkit-scrollbar{width:4px;}`;

const Lib = mode === 'old' ? LibThemeOld : LibThemeNew;
const App = () => React.createElement(React.Fragment, null,
  React.createElement(Lib), React.createElement(ConsumerGlobal), React.createElement(ConsumerScroll, null, 'x'));
const root = createRoot(document.getElementById('root'));
act(() => root.render(React.createElement(App)));
console.log('MODE', mode);
for (const el of document.head.children) {
  console.log('<' + el.tagName.toLowerCase(), [...el.attributes].map(a => a.name + '=' + a.value).join(' ') + '>');
  console.log('   ', el.textContent.replace(/\s+/g, ' ').slice(0, 600));
}
console.log('computed --text-primary:', dom.window.getComputedStyle(document.documentElement).getPropertyValue('--text-primary'), '| body margin:', dom.window.getComputedStyle(document.body).marginTop);
