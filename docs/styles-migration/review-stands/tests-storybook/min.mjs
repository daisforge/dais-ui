import { createRequire } from 'module';
const require = createRequire(process.argv[2] + '/package.json');
const lc = require('lightningcss');
const esbuild = require('esbuild');
const css = `
.a, .b.b { & .c { color: red; } &:hover { inset: 0; } }
.root { &:where([data-x]) .y, & > .z.z { margin-inline: 4px; padding-inline-start: 2px; } }
.m { mask: url(a.svg) center / contain no-repeat; mask-composite: exclude; user-select: none; backdrop-filter: blur(2px); }
.t { transform: translate3d(0,0,0); translate: -50% 0; height: 100dvh; color: color-mix(in srgb, var(--x) 50%, transparent); background: color(from var(--x) srgb r g b / 0.5); }
.d { display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; }
.o { overflow: hidden; overflow: clip; scrollbar-width: thin; }
`;
const t = lc.browserslistToTargets(['edge 88','firefox 78','chrome 87','safari 14']);
const r = lc.transform({ filename: 'a.css', code: Buffer.from(css), minify: true, targets: t });
console.log('LIGHTNING(chrome87…):\n' + r.code.toString().replace(/}/g,'}\n'));
const e = await esbuild.transform(css, { loader: 'css', minify: true, target: ['chrome111','edge111','firefox114','safari16.4'] });
console.log('ESBUILD(baseline):\n' + e.code.replace(/}/g,'}\n'));
console.log(lc.version ?? '', esbuild.version);
