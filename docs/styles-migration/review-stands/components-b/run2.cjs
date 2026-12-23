const fs = require('fs'); const path = require('path');
const WT = '/path/to/repo';
const { chromium } = require(require.resolve('playwright-core', { paths: [WT] }));
const d = require('./chips.json');
const walk = (dir) => fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => e.isDirectory() ? walk(path.join(dir, e.name)) : [path.join(dir, e.name)]);
const NH = WT + '/node_modules/@salutejs/plasma-new-hope/dist/css/es/components/';
const SF = WT + '/node_modules/@salutejs/sdds-finai/dist/css/es/components/';
// только CSS, которые импортирует JS атомов (имя_хеш.css), без агрегатов Chip.css/ChipGroup.css
const files = [...walk(NH + 'Chip'), ...walk(NH + 'ChipGroup'), ...walk(SF + 'Chip'), ...walk(SF + 'ChipGroup')].filter((f) => /_[a-z0-9]{5,8}\.css$/.test(f));
const atom = files.map((f) => fs.readFileSync(f, 'utf8')).join('\n');
console.log('atom files', files.length, 'has group rule', atom.includes('.b1luzxyu .chip-item{'));
(async () => {
  const b = await chromium.launch();
  const page = await b.newPage();
  const run = async (label, styles) => {
    await page.setContent(`<html><head>${styles.map((s) => `<style>${s}</style>`).join('')}</head><body>${d.html}</body></html>`);
    const r = await page.evaluate(() => [...document.querySelectorAll('.chip-item')].map((e) => { const c = getComputedStyle(e); return c.borderRadius + ' h=' + c.height + ' pad=' + c.paddingLeft; }));
    console.log(label, JSON.stringify(r));
  };
  const re = new RegExp('\\.' + d.chip + '\\.' + d.chip, 'g');
  const single = d.chunkCss.replace(re, '.' + d.chip);
  const none = d.chunkCss.replace(re, '.nope');
  await run('atom only (без правила ui-kit)      ', [atom, none]);
  await run('OLD-like: один класс после атома    ', [atom, single]);
  await run('NEW: atom -> chunk                  ', [atom, d.chunkCss]);
  await run('NEW: chunk -> atom                  ', [d.chunkCss, atom]);
  await b.close();
})();
