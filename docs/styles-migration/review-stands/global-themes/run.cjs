const { createRequire } = require('module');
const req = createRequire('/path/to/repo/package.json');
const { chromium } = req('playwright');
const fs = require('fs');
(async () => {
  const browser = await chromium.launch();
  for (const mode of ['old', 'new']) {
    const page = await browser.newPage();
    page.on('pageerror', (e) => console.log('pageerror', e.message));
    await page.setContent('<!doctype html><html><head><style id="consumer-static">.app{}</style></head><body><div id="root"></div></body></html>');
    await page.addScriptTag({ content: fs.readFileSync(__dirname + `/app-${mode}.js`, 'utf8') });
    await page.waitForFunction(() => window.RESULT);
    console.log(mode, JSON.stringify(await page.evaluate(() => window.RESULT)));
    await page.close();
  }
  const page = await browser.newPage();
  console.log('supports old(mixed and/or):', await page.evaluate(() => CSS.supports('(-webkit-scrollbar-width:thin) and (not selector(::-webkit-scrollbar)) or (-moz-scrollbar-width:thin) and (not selector(::-webkit-scrollbar)) or (scrollbar-width:thin) and (not selector(::-webkit-scrollbar))')), '| mixed simple (display:block) and (display:block) or (display:block):', await page.evaluate(() => CSS.supports('(display:block) and (display:block) or (display:block)')), '| new:', await page.evaluate(() => CSS.supports('(scrollbar-width: thin) and (not selector(::-webkit-scrollbar))')));
  await browser.close();
})();
