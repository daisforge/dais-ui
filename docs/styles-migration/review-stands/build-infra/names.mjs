import { preprocessCSS, resolveConfig } from '/path/to/repo/node_modules/vite/dist/node/index.js';
const { exportedNames } = await import('/path/to/repo/scripts/css-modules/css-modules.mjs');
const config = await resolveConfig({ configFile: false, logLevel: 'silent', root: '/path/to/review-stands/build-infra' }, 'build');
const cases = {
  global: ':global(.pub) .a { margin: 0 } .b :global(.c) { margin: 0 }',
  'global block': ':global .x .y { margin: 0 } .z { margin: 0 }',
  keyframes: '@keyframes spin { to { rotate: 1turn } } .a { animation: spin 1s }',
  'global keyframes': '@keyframes :global(spin) { to { rotate: 1turn } } .a { animation: spin 1s }',
  id: '#main .a { margin: 0 }',
  nested: '.a { &.b { margin: 0 } & .c { margin: 0 } &:where([data-x]) .d { margin: 0 } }',
  pseudo: '.a:where(.b):not(.c):has(.d) :is(.e, .f) { margin: 0 }',
  composes: '.base { margin: 0 } .a { composes: base; padding: 0 }',
  value: '@value gap: 4px; .a { margin: gap }',
  export: ':export { size: 10px } .a { margin: 0 }',
  dashed: '.a-b { margin: 0 } .a_b { margin: 0 } .aB { margin: 0 }',
  container: '.a { container-name: card; container-type: inline-size } @container card (min-width: 1px) { .b { margin: 0 } }',
  'view-transition': '.a { view-transition-name: hero } ::view-transition-old(hero) { animation: none }',
  'grid-area': '.a { grid-template-areas: "head" "body" } .b { grid-area: head }',
  'attr only': '[data-x] .a { margin: 0 } :root[data-theme=dark] .b { margin: 0 }',
  'animation-name var': '@keyframes k { to { opacity: 0 } } .a { animation-name: var(--n, k) }',
  'counter': '.a { counter-reset: step } .b { counter-increment: step }',
  'font': '.a { font-family: myfont }',
};
for (const [name, css] of Object.entries(cases)) {
  let vite, vcode; try { const r = await preprocessCSS(css, '/path/to/review-stands/build-infra/x-' + name.replace(/\W/g, '') + '.module.css', config); vite = Object.keys(r.modules ?? {}).sort(); vcode = r.code.replace(/\s+/g, ' '); } catch (e) { vite = 'ERR ' + e.message.slice(0, 80); }
  let lcss; try { lcss = exportedNames(css); } catch (e) { lcss = 'ERR ' + e.message.slice(0, 80); }
  const same = JSON.stringify(vite) === JSON.stringify(lcss);
  console.log((same ? 'OK  ' : 'DIFF') + ' ' + name + ': vite=' + JSON.stringify(vite) + (same ? '' : ' | script=' + JSON.stringify(lcss)) + (same ? '' : '\n       vite css: ' + String(vcode).slice(0, 200)));
}
