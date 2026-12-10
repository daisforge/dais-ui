const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const esbuild = require('esbuild');
const { chromium } = require('playwright');

// Запуск из корня worktree. CHROME_156_PATH указывает на исполняемый файл Chromium.
async function main() {
  const app = fs.readFileSync(path.join(__dirname, 'Stand.tsx'), 'utf8');
  const contents = app.replace(
    'tableConfig={{ isLoading:',
    `tableConfig={{
    debug: location.search.includes('debug=1') ? {icons:true,label:'fixture-' + index} : undefined,
    iconRendering: location.search.includes('direct=1') ? 'decoded-svg' : undefined,
    isLoading:`,
  );
  assert.notEqual(contents, app);
  const build = await esbuild.build({
    stdin: { contents, loader: 'tsx', resolveDir: process.cwd() },
    tsconfig: 'tsconfig.base.json',
    jsx: 'automatic',
    outfile: 'app.js',
    bundle: true,
    write: false,
    define: {
      'process.env.NODE_ENV': '"production"',
      'import.meta.env.DEV': 'false',
      'process.env': '{}',
    },
    loader: {
      '.svg': 'dataurl',
      '.ttf': 'dataurl',
      '.woff': 'dataurl',
      '.woff2': 'dataurl',
      '.png': 'dataurl',
      '.webp': 'dataurl',
    },
  });
  const browser = await chromium.launch({
    executablePath: process.env.CHROME_156_PATH,
  });
  try {
    const page = await browser.newPage({
      viewport: { width: 1160, height: 1200 },
    });
    await page.addInitScript(() => {
      if (!location.search.includes('lateLoss=1')) return;
      const draw = CanvasRenderingContext2D.prototype.drawImage;
      const sources = new WeakSet();
      CanvasRenderingContext2D.prototype.drawImage = function (src, ...args) {
        if (
          src instanceof HTMLImageElement &&
          src.src.includes('M9.36813') &&
          !this.canvas.isConnected
        )
          sources.add(this.canvas);
        if (sources.has(src)) src.getContext('2d').clearRect(0, 0, 7, 11);
        return draw.call(this, src, ...args);
      };
    });
    const errors = [];
    page.on('pageerror', (e) => errors.push(e.message));
    await page.route('http://table.test/**', async (route) => {
      const url = new URL(route.request().url());
      if (url.pathname === '/rows') {
        await new Promise((resolve) => setTimeout(resolve, 300));
        return route.fulfill({
          json: [
            { id: 'p', name: 'Parent', subRows: [{ id: 'c', name: 'Child' }] },
          ],
        });
      }
      const ext = path.extname(url.pathname);
      if (!ext)
        return route.fulfill({
          contentType: 'text/html',
          body: '<!doctype html><meta charset="utf-8"><link rel="stylesheet" href="/app.css"><div id="root"></div><div id="portal"></div><script src="/app.js"></script>',
        });
      const file = build.outputFiles.find((f) => f.path.endsWith(ext));
      return file
        ? route.fulfill({
            body: Buffer.from(file.contents),
            contentType: ext === '.css' ? 'text/css' : 'text/javascript',
          })
        : route.fulfill({ status: 404 });
    });
    async function run(query) {
      await page.goto('http://table.test/skeleton/?debug=1&' + query);
      await page.waitForSelector(
        '[data-probe-table="0"][data-loading="false"]',
      );
      await page.waitForTimeout(500);
      const tables = await page.evaluate(() => window.tableCanvasDebug.list());
      const table = tables.find((t) => t.label === 'fixture-0');
      assert.ok(table);
      const result = await page.evaluate(
        (id) => JSON.parse(window.tableCanvasDebug.export(id)),
        table.id,
      );
      assert.ok(result.events.some((e) => e.stage === 'cell-draw'));
      return result;
    }
    const badge = (r) =>
      r.resources.find(
        (s) =>
          s.source.includes('M9.36813') &&
          r.events.some((e) => e.id === s.id && e.stage === 'cell-draw'),
      );
    const control = await run('');
    const broken = await run('simulateBadgeLoss=1');
    const good = badge(control),
      bad = badge(broken);
    assert.ok(
      good &&
        bad &&
        typeof bad.first === 'number' &&
        typeof good.first === 'number',
    );
    assert.equal(good.source, bad.source);
    assert.notEqual(
      control.pixels[good.first].rgba,
      broken.pixels[bad.first].rgba,
    );
    assert.equal(bad.first, bad.lastRead);
    assert.ok(
      broken.events.some((e) => e.stage === 'cell-draw' && e.id === bad.id),
    );
    const late = await run('lateLoss=1');
    const changed = badge(late);
    assert.equal(
      late.pixels[changed.first].rgba,
      control.pixels[good.first].rgba,
    );
    assert.ok(
      changed.firstChangedRead &&
        changed.firstChangedRead.pixels !== changed.first,
    );
    assert.equal(
      late.pixels[changed.firstChangedRead.pixels].rgba,
      broken.pixels[bad.first].rgba,
    );
    const direct = await run('direct=1');
    assert.equal(badge(direct).first, 'direct-image-no-sprite');
    assert.ok(direct.events.some((e) => e.stage === 'direct-image'));
    await page.goto('http://table.test/?debug=1&tables=2');
    await page.waitForFunction(
      () => window.tableCanvasDebug?.list().length === 2,
    );
    await page.waitForTimeout(400);
    const copies = await page.evaluate(() =>
      window.tableCanvasDebug
        .list()
        .map(({ id }) => JSON.parse(window.tableCanvasDebug.export(id))),
    );
    assert.notEqual(copies[0].table, copies[1].table);
    assert.ok(
      copies.every((c) => c.events.some((e) => e.stage === 'cell-draw')),
    );
    const download = page.waitForEvent('download');
    await page.evaluate(() =>
      window.tableCanvasDebug.download(window.tableCanvasDebug.list()[0].id),
    );
    const file = await download;
    const saved = JSON.parse(fs.readFileSync(await file.path(), 'utf8'));
    assert.deepEqual(saved, copies[0]);
    await page.goto('http://table.test/?tables=1');
    await page.waitForSelector('[data-testid="data-grid-canvas"]');
    assert.equal(
      await page.evaluate(() => typeof window.tableCanvasDebug),
      'undefined',
    );
    assert.deepEqual(errors, []);
    console.log(
      'Verified normal and deliberately damaged first raster, cache read, cell, direct SVG, two tables, download and default off.',
    );
  } finally {
    await browser.close();
  }
}
main().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
