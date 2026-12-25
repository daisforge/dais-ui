const { chromium } = require('/path/to/repo/node_modules/playwright');
(async () => {
  const browser = await chromium.launch();
  const measure = async (page) => page.evaluate(() => {
    const root = document.querySelector('.modalDF_root');
    const wc = document.querySelector('[data-testid="wc"]');
    const cs = (el) => el && getComputedStyle(el);
    const order = [...document.head.children].map((n) => n.tagName + (n.hasAttribute('data-styled') ? '[sc]' : '') + (n.rel ? '[link]' : ''));
    return {
      headOrder: order.join(' > '),
      modalRoot: root && { maxWidth: cs(root).maxWidth, minWidth: cs(root).minWidth, cls: root.className },
      widgetContent: wc && { paddingLeft: cs(wc).paddingLeft, marginRight: cs(wc).marginRight, flexGrow: cs(wc).flexGrow, cls: wc.className },
    };
  });
  for (const name of ['a', 'b']) {
    const page = await browser.newPage();
    page.on('pageerror', (e) => console.log('pageerror', e.message.slice(0, 300)));
    await page.goto('file:///path/to/review-stands/overlays/out/' + name + '.html');
    if (name === 'b') {
      await page.evaluate(() => window.mountProbe());
      await page.waitForTimeout(200);
      await page.evaluate(() => new Promise((res) => {
        const l = document.createElement('link'); l.rel = 'stylesheet'; l.href = 'entry.css'; l.onload = res; document.head.appendChild(l);
      }));
    }
    await page.evaluate(() => window.mountApp());
    await page.waitForTimeout(800);
    console.log(name === 'a' ? 'A: CSS в <head> до первого рендера sc' : 'B: CSS подключён после первого рендера sc (ленивый чанк)');
    console.log(JSON.stringify(await measure(page), null, 1));
    await page.close();
  }
  await browser.close();
})();
