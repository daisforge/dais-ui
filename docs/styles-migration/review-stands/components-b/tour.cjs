const fs = require('fs');
const WT = '/path/to/repo';
const { chromium } = require(require.resolve('playwright-core', { paths: [WT] }));
const A = WT + '/dist/packages/ui-kit/assets/';
const css = fs.readFileSync(A + fs.readdirSync(A).find((f) => /^TourWidget-.*\.css$/.test(f)), 'utf8');
const cn = (n) => css.match(new RegExp('\\.(_' + n + '_[A-Za-z0-9]+_\\d+)(?![\\w-])'))[1];
const html = `<div class="w"><div class="TourWidget__root ${cn('root')} sc-root" data-orientation="vertical">
  <div class="TourWidget__header ${cn('header')}">h</div><div class="TourWidget__footer ${cn('footer')}">f</div></div></div>`;
// sc-версия: раскладка частей была `.sc-root .TourWidget__header` (0,2,0)
const oldCss = `.sc-root .TourWidget__header{padding-top:24px;padding-inline:12px}.sc-root .TourWidget__footer{padding:24px 12px 12px}`;
const consumer = `.w .TourWidget__header{padding:0}.w .TourWidget__footer{padding:4px}`;
(async () => {
  const b = await chromium.launch(); const p = await b.newPage();
  const run = async (label, styles) => { await p.setContent(`<html><head>${styles.map((s) => `<style>${s}</style>`).join('')}</head><body>${html}</body></html>`);
    console.log(label, await p.evaluate(() => ['.TourWidget__header', '.TourWidget__footer'].map((s) => getComputedStyle(document.querySelector(s)).padding))); };
  await run('sc-версия (правила потребителя позже)   ', [oldCss, consumer]);
  await run('PR: chunk -> потребитель                ', [css, consumer]);
  await run('PR: потребитель -> chunk                ', [consumer, css]);
  await b.close();
})();
