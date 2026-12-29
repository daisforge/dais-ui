const WT = '/path/to/repo';
const { chromium } = require(require.resolve('playwright-core', { paths: [WT] }));
const d = require('./chips.json');
(async () => {
  const b = await chromium.launch();
  const page = await b.newPage();
  const run = async (label, styles) => {
    await page.setContent(`<html><head>${styles.map((s) => `<style>${s}</style>`).join('')}</head><body>${d.html}</body></html>`);
    const r = await page.evaluate(() => [...document.querySelectorAll('.chip-item')].map((e) => getComputedStyle(e).borderRadius + ' | pad ' + getComputedStyle(e).paddingLeft + ' | maxW ' + getComputedStyle(e).maxWidth));
    console.log(label, JSON.stringify(r));
  };
  const single = d.chunkCss.replace(new RegExp('\\.' + d.chip + '\\.' + d.chip, 'g'), '.' + d.chip);
  await run('OLD-like (single class after atom) ', [d.atomCss, single]);
  await run('NEW atom -> chunk                  ', [d.atomCss, d.chunkCss]);
  await run('NEW chunk -> atom                  ', [d.chunkCss, d.atomCss]);
  await b.close();
})();
