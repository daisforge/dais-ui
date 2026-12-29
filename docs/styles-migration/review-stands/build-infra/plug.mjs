import { createRequire } from 'node:module';
const req = createRequire('/path/to/repo/package.json');
const postcss = req('postcss');
const { postcssUiKitTokens, loadTokens } = await import('/path/to/repo/plugins/postcss-ui-kit-tokens.ts');
const { checkTokens, checkColorLiterals, tokenVarHints, exportedNames } = await import('/path/to/repo/scripts/css-modules/css-modules.mjs');
const { breakP } = await import('/path/to/repo/packages/ui-kit/src/constants/breakPoints.ts');
const sources = { tokens: loadTokens(), breakpoints: breakP }; const hints = tokenVarHints(sources.tokens);
console.log('breakP:', JSON.stringify(breakP), '| textPrimary =', sources.tokens.textPrimary, '| bodyS =', JSON.stringify(sources.tokens.bodyS));
const cases = {
  'named colors': '.a { color: red; background: white; border: 1px solid rebeccapurple; }',
  'color-mix named': '.a { color: color-mix(in srgb, red 50%, white); }',
  'url(#id) false positive': '.a { mask: url(#fade); filter: url(#bad); }',
  '@supports token': '@supports (color: token(nope)) { .a { margin: 0; } }',
  '@supports valid token': '@supports (color: token(textPrimary)) { .a { margin: 0; } }',
  'string': '.a::after { content: "token(x)"; }',
  'comment in value': '.a { color: /* token(nope) */ token(textPrimary); }',
  'nested calc': '.a { width: calc((breakP(l) + 1px) * 2 - token(spacing8x)); }',
  'prefix-word': '.a { width: my-token(x); }',
  'important typography': '.a { typography: token(bodyS) !important; font-weight: 700; }',
  'typography order': '.a { font-size: 99px; typography: token(bodyS); line-height: 1; }',
  'custom prop': '.a { --c: token(textPrimary); }',
  'allow-color before rule': '/* allow-color: причина */\n.a { color: #fff; background: #000; }\n.b { color: #111; }',
  'allow-color no reason': '.a {\n  /* allow-color: */\n  color: #fff; }',
  'uppercase VAR': '.a { color: VAR(--text-primary, #000); }',
  'handwritten var': '.a { color: var(--text-primary, #000); }',
  'own var w/ hex': '.a { color: var(--my, #000); }',
  'system colors/currentColor': '.a { color: currentColor; background: Canvas; border-color: transparent; }',
  '@container': '@container card (min-width: breakP(m)) { .a { margin: 0 } }',
  'media calc': '@media (max-width: calc(breakP(l) + 1px)) { .a { margin: 0 } }',
  'proto': '.a { color: token(constructor); width: breakP(toString); }',
  'empty': '.a { color: token(); }',
  'keyframes': '@keyframes x { from { color: token(textPrimary) } to { color: token(nope) } }',
};
for (const [name, css] of Object.entries(cases)) {
  let built; try { built = (await postcss([postcssUiKitTokens(sources)]).process(css, { from: '/a.module.css' })).css.replace(/\s+/g, ' '); } catch (e) { built = 'ОШИБКА: ' + (e.reason || e.message).slice(0, 110); }
  let chk; try { chk = [...checkTokens(css, sources, hints), ...checkColorLiterals(css, hints)].join(' ;; ') || 'чисто'; } catch (e) { chk = 'THROW ' + e.message; }
  console.log('\n# ' + name + '\n  сборка: ' + built.slice(0, 330) + '\n  check : ' + chk.slice(0, 300));
}
