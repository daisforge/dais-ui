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
      const options = new URLSearchParams(location.search);
      const proto = CanvasRenderingContext2D.prototype;
      const draw = proto.drawImage;
      const text = proto.fillText;
      const tiles = new WeakSet();
      const drawn = new WeakSet();
      const lastIcon = new WeakMap();
      proto.drawImage = function (src, ...args) {
        if (tiles.has(src) && options.has('lateLoss'))
          src.getContext('2d').clearRect(0, 0, 7, 11);
        const result = draw.call(this, src, ...args);
        if (
          src instanceof HTMLImageElement &&
          src.src.includes('M9.36813') &&
          !this.canvas.isConnected
        ) {
          tiles.add(this.canvas);
          if (
            !src.src.includes('tablecanvas-control=') &&
            (options.has('sameObject') ||
              (options.has('firstOnly') && !drawn.has(src)))
          ) {
            this.clearRect(0, 0, 7, 11);
          }
          drawn.add(src);
        }
        if (options.has('overpaint') && tiles.has(src))
          lastIcon.set(
            this,
            new DOMPoint(args[0], args[1]).matrixTransform(this.getTransform()),
          );
        return result;
      };
      proto.fillText = function (...args) {
        const result = text.apply(this, args);
        const dest = lastIcon.get(this);
        if (dest) {
          // putImageData writes in backing pixels, including outside a text-only clip.
          this.putImageData(
            new ImageData(7, 11),
            Math.floor(dest.x),
            Math.floor(dest.y),
          );
          lastIcon.delete(this);
        }
        return result;
      };
      if (options.has('decodeError') || options.has('holdControl')) {
        const decode = HTMLImageElement.prototype.decode;
        window.heldControls = [];
        HTMLImageElement.prototype.decode = async function () {
          if (this.src.includes('tablecanvas-control=')) {
            if (options.has('decodeError'))
              throw new DOMException('synthetic', 'EncodingError');
            await new Promise((resolve) => window.heldControls.push(resolve));
          }
          return decode.call(this);
        };
      }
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
        async (id) => JSON.parse(await window.tableCanvasDebug.exportReady(id)),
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
    const skeleton = control.milestones.find(
      (event) => event.stage === 'first-skeleton',
    );
    const badgeDraw = control.events.find(
      (event) => event.stage === 'cell-draw' && event.id === badge(control)?.id,
    );
    assert.ok(
      skeleton && badgeDraw && skeleton.seq < badgeDraw.seq,
      'Отрисовка скелетона должна предшествовать появлению бейджа с данными',
    );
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
    const equalControls = (s) => {
      for (const sample of Object.values(s.controls)) {
        assert.equal(sample.pixels, s.first);
        assert.equal(sample.differenceFromFirst.changed, 0);
      }
    };
    equalControls(good);
    equalControls(bad);
    for (const variant of ['firstOnly', 'sameObject']) {
      const report = await run(variant + '=1');
      const s = badge(report);
      assert.equal(report.pixels[s.first].rgba, broken.pixels[bad.first].rgba);
      assert.equal(
        report.pixels[s.controls.freshDecode.pixels].rgba,
        control.pixels[good.first].rgba,
      );
      assert.ok(s.controls.freshDecode.differenceFromFirst.missingAlpha > 0);
      assert.equal(
        s.controls.sameImage.pixels === s.first,
        variant === 'sameObject',
      );
    }
    const overpaint = await run('overpaint=1');
    const over = badge(overpaint);
    equalControls(over);
    const overwrite = overpaint.events.find(
      (e) =>
        e.id === over.id &&
        e.stage === 'after-command' &&
        e.type.startsWith('fillText'),
    );
    assert.ok(
      overwrite && overwrite.previous !== overwrite.pixels,
      JSON.stringify(
        overpaint.events
          .filter((e) => e.id === over.id || e.stage === 'batch-start')
          .slice(-12),
      ),
    );
    assert.ok(
      overpaint.events.some(
        (e) =>
          e.id === over.id &&
          e.stage === 'batch-end' &&
          e.batch === overwrite.batch,
      ),
    );
    const failed = badge(await run('decodeError=1'));
    assert.equal(failed.controls.freshDecode.pixels, 'EncodingError');
    await page.goto('http://table.test/skeleton/?debug=1&holdControl=1');
    await page.waitForFunction(
      () =>
        window.heldControls?.length &&
        document.querySelector('[data-loading="false"]'),
    );
    const delayed = await page.evaluate(async () => {
      const dbg = window.tableCanvasDebug;
      const id = dbg.list()[0].id;
      const initial = JSON.parse(dbg.export(id));
      const waiting = dbg.exportReady(id);
      window.heldControls.forEach((resolve) => resolve());
      return [initial, JSON.parse(await waiting)];
    });
    const waiting = delayed[0].resources.filter(
      (r) => r.controls?.freshDecode.pixels === 'pending',
    );
    assert.ok(waiting.length);
    for (const s of waiting)
      assert.equal(
        typeof delayed[1].resources.find((r) => r.id === s.id).controls
          .freshDecode.pixels,
        'number',
      );
    const timedOut = badge(await run('holdControl=1'));
    assert.equal(timedOut.controls.freshDecode.pixels, 'decode-timeout');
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
    assert.deepEqual(copies.map((copy) => copy.label).sort(), [
      'fixture-0',
      'fixture-1',
    ]);
    const sharedBadges = copies.map(badge);
    assert.ok(
      sharedBadges.every(Boolean),
      'Обе таблицы должны отрисовать бейдж',
    );
    assert.equal(
      sharedBadges[0].id,
      sharedBadges[1].id,
      'Обе таблицы используют один спрайт',
    );
    for (const copy of copies) {
      const shared = badge(copy);
      equalControls(shared);
      assert.equal(
        copy.pixels[shared.controls.freshDecode.pixels].rgba,
        control.pixels[good.first].rgba,
      );
    }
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
      'Verified skeleton before data, shared sprite in two tables, same-image and fresh-decode controls, isolated first draw, image-object defect, persistent damage, overwritten cell, failed and delayed decode, changed cache, direct SVG, download and default off.',
    );
  } finally {
    await browser.close();
  }
}
main().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
