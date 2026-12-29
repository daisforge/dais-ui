// Что из CSS библиотеки остаётся в бандле потребителя после tree-shaking (esbuild и rolldown).
// CSS-файл заменяется маркером globalThis.__css("имя") с побочным эффектом — считаем маркеры в выходе.
import { createRequire } from 'node:module';
import fs from 'node:fs'; import path from 'node:path';
const WT = process.argv[2]; const DIST = process.argv[3]; const SE = process.argv[4] ?? 'pkg';
const req = createRequire(WT + '/package.json');
const esbuild = req('esbuild'); const { rolldown } = req('rolldown');
const cases = { Button: `import { Button } from '@daisforge/ui'; console.log(Button);`, ModalDF: `import { ModalDF } from '@daisforge/ui'; console.log(ModalDF);`, tokens: `import { textPrimary } from '@daisforge/ui'; console.log(textPrimary);`, Typography: `import { Typography } from '@daisforge/ui'; console.log(Typography);`, Notification: `import { NotificationsProvider } from '@daisforge/ui'; console.log(NotificationsProvider);`, KpiCard: `import { KpiCard } from '@daisforge/ui'; console.log(KpiCard);`, utilityClassNames: `import { utilityClassNames } from '@daisforge/ui'; console.log(utilityClassNames);`, bare: `import '@daisforge/ui';` };
const short = (f) => f.includes('/assets/') ? path.basename(f).replace(/-[\w-]{8}\.css$/, '') : 'DEP:' + f.split('node_modules/').pop();
const marks = (code) => [...new Set([...code.matchAll(/__css\("([^"]+)"\)/g)].map((m) => m[1]))].sort();
// sideEffects из package.json dist: JS — без побочных эффектов, *.css — с ними
const jsSE = SE === 'pkg' ? false : true;
for (const [name, code] of Object.entries(cases)) {
  const entry = path.join(process.cwd(), `case-${name}.mjs`); fs.writeFileSync(entry, code);
  const r = await esbuild.build({ entryPoints: [entry], bundle: true, write: false, format: 'esm', logLevel: 'silent', treeShaking: true,
    plugins: [{ name: 'x', setup(b) {
      b.onResolve({ filter: /.*/ }, (a) => {
        if (a.kind === 'entry-point') return null;
        if (/^@daisforge\/ui(\/.*)?$/.test(a.path)) return { path: path.join(DIST, a.path.replace(/^@daisforge\/ui\/?/, ''), 'index.mjs'), sideEffects: jsSE };
        if (a.path.endsWith('.css')) return { path: a.path.startsWith('.') ? path.resolve(a.resolveDir, a.path) : '/node_modules/' + a.path, namespace: 'css', sideEffects: true };
        if (a.path.startsWith('.')) return { path: path.resolve(a.resolveDir, a.path), sideEffects: jsSE };
        return { path: a.path, external: true };
      });
      b.onLoad({ filter: /.*/, namespace: 'css' }, (a) => ({ contents: `globalThis.__css(${JSON.stringify(short(a.path))});`, loader: 'js' }));
    } }] });
  const out = r.outputFiles.map((f) => f.text).join('\n'); const m = marks(out);
  console.log(`esbuild  ${name}: js ${(out.length / 1024).toFixed(0)}КБ, css ${m.length}: ${m.join(', ') || '—'}`);
  const b = await rolldown({ input: entry, logLevel: 'silent', treeshake: true, external: (id) => !/^[./]/.test(id) && !id.startsWith('@daisforge/ui') && !id.endsWith('.css') && !id.startsWith('\0'),
    plugins: [{ name: 'x', resolveId(id, imp) {
        if (/^@daisforge\/ui(\/.*)?$/.test(id)) return { id: path.join(DIST, id.replace(/^@daisforge\/ui\/?/, ''), 'index.mjs'), moduleSideEffects: jsSE };
        if (id.endsWith('.css')) return { id: '\0css:' + (id.startsWith('.') ? path.resolve(path.dirname(imp), id) : '/node_modules/' + id) + '.js', moduleSideEffects: 'no-treeshake' };
        if (id.startsWith('.') && imp) return { id: path.resolve(path.dirname(imp), id), moduleSideEffects: jsSE };
        return null; },
      load(id) { if (id.startsWith('\0css:')) return { code: `globalThis.__css(${JSON.stringify(short(id.slice(5, -3)))});`, moduleSideEffects: 'no-treeshake' }; return null; } }] });
  const o = await b.generate({ format: 'esm' }); const code2 = o.output.map((c) => c.code || '').join('\n'); const m2 = marks(code2);
  console.log(`rolldown ${name}: js ${(code2.length / 1024).toFixed(0)}КБ, css ${m2.length}: ${m2.join(', ') || '—'}`);
}
