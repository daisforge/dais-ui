const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const esbuild = require('esbuild');
const { chromium } = require('playwright');

// По умолчанию используется Chromium из Playwright. CHROME_156_PATH позволяет выбрать локальную сборку.
async function main() {
  const build = await esbuild.build({
    entryPoints: [path.join(__dirname, 'fixture.jsx')],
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
      if (options.has('denyStorage')) {
        const getItem = Storage.prototype.getItem;
        Storage.prototype.getItem = function (key) {
          if (key === 'tableCanvas.iconRendering')
            throw new DOMException('Storage access denied', 'SecurityError');
          return getItem.call(this, key);
        };
      }
      if (options.has('readFrequently')) {
        const getContext = HTMLCanvasElement.prototype.getContext;
        HTMLCanvasElement.prototype.getContext = function (type, settings) {
          if (type === '2d' && !this.isConnected)
            return getContext.call(this, type, {
              ...settings,
              willReadFrequently: options.get('readFrequently') === '1',
            });
          return getContext.call(this, type, settings);
        };
      }
      const proto = CanvasRenderingContext2D.prototype;
      const draw = proto.drawImage;
      const text = proto.fillText;
      const badgeRasters = new WeakSet();
      const drawn = new WeakSet();
      const badgeSprites = new Set();
      window.damageCachedBadge = () => {
        for (const sprite of badgeSprites)
          sprite.getContext('2d').clearRect(0, 0, 7, 11);
        return badgeSprites.size;
      };
      const reads = new WeakMap();
      window.badgeReadbacks = () =>
        Array.from(badgeSprites, (canvas) => ({
          reads: reads.get(canvas) ?? 0,
          willReadFrequently: canvas.getContext('2d').getContextAttributes()
            .willReadFrequently,
        }));
      const readPixels = proto.getImageData;
      proto.getImageData = function (...args) {
        reads.set(this.canvas, (reads.get(this.canvas) ?? 0) + 1);
        return readPixels.apply(this, args);
      };
      const lastIcon = new WeakMap();
      proto.drawImage = function (src, ...args) {
        const result = draw.call(this, src, ...args);
        if (
          src instanceof HTMLImageElement &&
          src.src.includes('M9.36813') &&
          !this.canvas.isConnected
        ) {
          badgeRasters.add(this.canvas);
          if (
            !src.src.includes('tablecanvas-control=') &&
            (options.has('sameObject') ||
              (options.has('firstOnly') && !drawn.has(src)))
          ) {
            this.clearRect(0, 0, 7, 11);
          }
          if (options.has('simulateBadgeLoss')) {
            const ratio = args[2] / 14;
            this.clearRect(0, 0, 7 * ratio, 11 * ratio);
          }
          drawn.add(src);
        }
        // DrawBatcher рисует весь рабочий спрайт в ячейку (dx, dy, dw, dh).
        // Для чтения копии диагностика передаёт также исходный прямоугольник.
        if (badgeRasters.has(src) && args.length === 4) {
          badgeSprites.add(src);
          if (options.has('overpaint'))
            lastIcon.set(
              this,
              new DOMPoint(args[0], args[1]).matrixTransform(
                this.getTransform(),
              ),
            );
        }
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
      if (query.includes('lateLoss'))
        assert.ok(await page.evaluate(() => window.damageCachedBadge()));
      // Изменение размера даёт ещё один кадр той же таблицы после первого наблюдения спрайта.
      const { width, height } = page.viewportSize();
      await page.setViewportSize({
        width: width === 1160 ? 1150 : 1160,
        height,
      });
      await page.evaluate(
        () =>
          new Promise((resolve) =>
            requestAnimationFrame(() => requestAnimationFrame(resolve)),
          ),
      );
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
    async function checkSpriteReads(willReadFrequently) {
      const readbacks = await page.evaluate(() => window.badgeReadbacks());
      assert.ok(
        readbacks.length,
        'Рабочий спрайт должен быть нарисован в таблице',
      );
      for (const sprite of readbacks) {
        assert.equal(
          sprite.reads,
          0,
          'Диагностика не должна читать getImageData на рабочем спрайте',
        );
        assert.equal(sprite.willReadFrequently, willReadFrequently);
      }
    }
    const badgeCreated = control.milestones.find(
      (event) =>
        event.stage === 'sprite-drawn' && event.id === badge(control)?.id,
    );
    assert.equal(control.requestedIconRendering, 'sprite');
    assert.equal(control.iconRendering, 'sprite');
    assert.equal(badgeCreated?.iconRendering, 'sprite');
    await checkSpriteReads(badgeCreated.willReadFrequently);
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
    const first = control.milestones.find(
      (event) => event.stage === 'first' && event.id === badgeDraw.id,
    );
    assert.ok(
      first && badgeDraw.seq < first.seq && first.timing === 'after-table-draw',
    );
    assert.equal(control.schemaVersion, 3);
    assert.equal(badge(control).alphaMismatch, undefined);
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
    assert.equal(bad.alphaMismatch, undefined);
    for (const variant of ['firstOnly', 'sameObject']) {
      const report = await run(variant + '=1');
      const s = badge(report);
      assert.equal(report.pixels[s.first].rgba, broken.pixels[bad.first].rgba);
      assert.equal(
        report.pixels[s.controls.freshDecode.pixels].rgba,
        control.pixels[good.first].rgba,
      );
      assert.ok(s.controls.freshDecode.differenceFromFirst.missingAlpha > 0);
      assert.equal(s.alphaMismatch.pixels, s.first);
      assert.ok(s.alphaMismatch.significantAlpha >= 3);
      assert.equal(
        s.controls.sameImage.pixels === s.first,
        variant === 'sameObject',
      );
    }
    const overpaint = await run('overpaint=1&readFrequently=1');
    await checkSpriteReads(true);
    const over = badge(overpaint);
    const spriteEvent = overpaint.milestones.find(
      (event) => event.stage === 'sprite-drawn' && event.id === over.id,
    );
    assert.equal(spriteEvent?.willReadFrequently, true);
    assert.equal(spriteEvent.iconRendering, 'sprite');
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
    await page.goto(
      'http://table.test/skeleton/?debug=1&holdControl=1&tables=2',
    );
    await page.waitForFunction(
      () =>
        window.heldControls?.length &&
        document.querySelectorAll('[data-loading="false"]').length === 2,
    );
    const pendingDownload = page.waitForEvent('download');
    const delayed = await page.evaluate(async () => {
      const dbg = window.tableCanvasDebug;
      const [first, second] = dbg.list();
      const id = first.id;
      const initial = JSON.parse(dbg.export(id));
      const waiting = dbg.exportReady(id);
      const other = dbg.exportReady(second.id);
      const downloading = dbg.download(id);
      window.unmountTableFixture();
      await Promise.resolve();
      window.heldControls.forEach((resolve) => resolve());
      await downloading;
      return [initial, JSON.parse(await waiting), JSON.parse(await other)];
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
    const shared = badge(delayed[2]);
    assert.ok(shared && shared.id === badge(delayed[1])?.id);
    assert.equal(typeof shared.controls.freshDecode.pixels, 'number');
    const exportedFile = await pendingDownload;
    const exported = JSON.parse(
      fs.readFileSync(await exportedFile.path(), 'utf8'),
    );
    assert.deepEqual(exported, delayed[1]);
    assert.ok(exported.events.length && exported.pixels.length);

    await page.goto('http://table.test/?debug=1&scroll=1');
    await page.waitForSelector('[data-testid="data-grid-canvas"]');
    await page.waitForFunction(
      () => window.tableCanvasDebug?.list().length === 1,
    );
    await page.waitForTimeout(500);
    const scrollReport = await page.evaluate(async () => {
      const area = Array.from(document.querySelectorAll('section div')).find(
        (el) =>
          el.scrollHeight > el.clientHeight + 600 &&
          /auto|scroll/.test(getComputedStyle(el).overflowY),
      );
      if (!area) throw new Error('В таблице не найдена область прокрутки');
      const scrolled = new Promise((resolve) =>
        area.addEventListener('scroll', resolve, { once: true }),
      );
      area.scrollTop = 850;
      await scrolled;
      await new Promise((resolve) =>
        requestAnimationFrame(() => requestAnimationFrame(resolve)),
      );
      if (area.scrollTop < 600)
        throw new Error('Строка с иконкой осталась видимой');
      const dbg = window.tableCanvasDebug;
      return JSON.parse(await dbg.exportReady(dbg.list()[0].id));
    });
    const firstRowBadge = badge(scrollReport);
    assert.ok(
      firstRowBadge,
      'До прокрутки должен отрисоваться бейдж первой строки',
    );
    assert.ok(
      scrollReport.events.some(
        (e) => e.stage === 'batch-end' && e.id === firstRowBadge.id,
      ),
    );
    assert.ok(
      !scrollReport.events.some(
        (e) =>
          e.stage === 'at-freeze' &&
          e.id === firstRowBadge.id &&
          typeof e.pixels === 'number',
      ),
      'Выгрузка не должна связывать старый бейдж с пикселями новой строки без иконки',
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
    const modeKey = 'tableCanvas.iconRendering';
    await page.evaluate(
      (key) => localStorage.setItem(key, 'sprite-cpu'),
      modeKey,
    );
    // Один флаг без подтверждения контекста не доказывает применение режима.
    const fallback = await run('readFrequently=0');
    assert.equal(fallback.requestedIconRendering, 'sprite-cpu');
    assert.equal(fallback.iconRendering, 'sprite');
    assert.equal(badge(fallback).willReadFrequently, false);

    // Воспроизводим атрибут рабочего контекста из #259 и общий кэш двух таблиц.
    await page.goto('http://table.test/?debug=1&tables=2&readFrequently=1');
    await page.waitForFunction(
      () =>
        window.tableCanvasDebug?.list().length === 2 &&
        window.badgeReadbacks().length > 0,
    );
    await page.evaluate(
      () =>
        new Promise((resolve) =>
          requestAnimationFrame(() => requestAnimationFrame(resolve)),
        ),
    );
    await page.evaluate((key) => localStorage.removeItem(key), modeKey);
    const cpuCopies = await page.evaluate(() =>
      window.tableCanvasDebug
        .list()
        .map(({ id }) => JSON.parse(window.tableCanvasDebug.export(id))),
    );
    for (const copy of cpuCopies) {
      assert.equal(copy.iconRendering, 'sprite-cpu');
      assert.equal(copy.requestedIconRendering, 'sprite-cpu');
      assert.equal(badge(copy).willReadFrequently, true);
    }
    const created = cpuCopies
      .flatMap((copy) => copy.milestones)
      .find(
        (event) =>
          event.stage === 'sprite-drawn' && event.id === badge(cpuCopies[0]).id,
      );
    assert.equal(created?.iconRendering, 'sprite-cpu');
    assert.equal(created.willReadFrequently, true);
    assert.equal(badge(cpuCopies[0]).id, badge(cpuCopies[1]).id);
    await checkSpriteReads(true);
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
      assert.equal(shared.willReadFrequently, badgeCreated.willReadFrequently);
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
    await page.evaluate(
      (key) => localStorage.setItem(key, 'decoded-svg'),
      modeKey,
    );
    await page.reload();
    await page.waitForFunction(
      () => window.tableCanvasDebug?.list().length === 2,
    );
    await page.waitForTimeout(500);
    // Как в DevTools: изменение значения действует со следующей загрузки.
    await page.evaluate((key) => localStorage.removeItem(key), modeKey);
    const directCopies = await page.evaluate(() =>
      Promise.all(
        window.tableCanvasDebug
          .list()
          .map(async ({ id }) =>
            JSON.parse(await window.tableCanvasDebug.exportReady(id)),
          ),
      ),
    );
    for (const direct of directCopies) {
      assert.equal(direct.iconRendering, 'decoded-svg');
      const directBadge = direct.resources.find(
        (resource) =>
          resource.source.includes('M9.36813') &&
          direct.events.some(
            (event) =>
              event.id === resource.id && event.stage === 'direct-image',
          ),
      );
      assert.equal(directBadge?.first, 'direct-image-no-sprite');
    }
    const reset = await run('');
    assert.equal(reset.iconRendering, 'sprite');
    assert.equal(typeof badge(reset)?.first, 'number');
    await page.evaluate(
      (key) => localStorage.setItem(key, 'decoded-svg'),
      modeKey,
    );
    const denied = await run('denyStorage=1');
    assert.equal(denied.requestedIconRendering, 'sprite');
    assert.equal(denied.iconRendering, 'sprite');
    assert.equal(typeof badge(denied)?.first, 'number');
    await page.evaluate((key) => localStorage.removeItem(key), modeKey);
    await page.goto('http://table.test/?tables=1');
    await page.waitForSelector('[data-testid="data-grid-canvas"]');
    assert.equal(
      await page.evaluate(() => typeof window.tableCanvasDebug),
      'undefined',
    );
    assert.deepEqual(errors, []);
    console.log(
      'Verified skeleton before data, shared sprite in two tables, same-image and fresh-decode controls, isolated first draw, image-object defect, persistent damage, overwritten cell, failed and delayed decode, changed cache, localStorage mode and reset after reload, storage denial, readback-enabled sprites, download and default off.',
    );
  } finally {
    await browser.close();
  }
}
main().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
