// Запуск с локальным Storybook: node scripts/header-drag-benchmark.mjs http://127.0.0.1:4496/
// Один контекст на конфигурацию, одинаковые размеры, 40 строк и два или три уровня шапки.
import assert from 'node:assert/strict';

import { chromium } from 'playwright';

const base = process.argv[2] ?? 'http://127.0.0.1:4400/';
const browser = await chromium.launch({ headless: true });
const viewport = { width: 1440, height: 840 };
const summarize = (samples) => {
  const values = [...samples].sort((a, b) => a - b);
  const pct = (p) => +values[Math.ceil(p * values.length) - 1].toFixed(2);
  return {
    frames: samples.length,
    medianMs: pct(0.5),
    p95Ms: pct(0.95),
    over50: samples.filter((t) => t > 50).length,
  };
};

async function run(count, enabled, singleGroup = false) {
  const page = await browser.newPage({ viewport, deviceScaleFactor: 1 });
  try {
    const errors = [];
    page.on('pageerror', (e) => errors.push(e.message));
    const session = await page.context().newCDPSession(page);
    async function heap() {
      await session.send('HeapProfiler.collectGarbage');
      return +(
        (await session.send('Runtime.getHeapUsage')).usedSize / 1048576
      ).toFixed(1);
    }
    const url = new URL('iframe.html', base);
    url.searchParams.set('id', 'organisms-tablecanvas-headerdrag--stress');
    url.searchParams.set('viewMode', 'story');
    url.searchParams.set(
      'args',
      `count:${count};enabled:${enabled};singleGroup:${singleGroup}`,
    );
    await page.goto(url.href, {
      waitUntil: 'domcontentloaded',
      timeout: 120000,
    });
    const grid = page.locator('[data-testid=data-grid-canvas]').first();
    await grid.waitFor({ state: 'visible', timeout: 120000 });
    const info = page.locator('[data-benchmark-size]');
    assert.equal(await info.getAttribute('data-benchmark-size'), String(count));
    assert.equal(
      await info.getAttribute('data-benchmark-enabled'),
      String(enabled),
    );
    assert.equal(
      await info.getAttribute('data-benchmark-single'),
      String(singleGroup),
    );
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(500);
    const cancellations = [];
    await page.exposeFunction('measureAfterCancel', async () => {
      cancellations.push(await heap());
    });
    const before = await heap();
    const metrics = await page.evaluate(async (active) => {
      const wide =
        document.querySelector('[data-benchmark-single="true"]') !== null;
      const scroller = document.querySelector('.dvn-scroller');
      const canvas = document.querySelector('[data-testid=data-grid-canvas]');
      const rect = canvas.getBoundingClientRect();
      const frame = () =>
        new Promise((resolve) => {
          requestAnimationFrame(() => resolve(performance.now()));
        });
      const measure = async (step) => {
        const intervals = [];
        let previous = await frame();
        for (let i = 0; i < 80; i++) {
          step(i);
          const now = await frame();
          if (i >= 10) intervals.push(now - previous);
          previous = now;
        }
        return intervals;
      };
      const max = scroller.scrollWidth - scroller.clientWidth;
      const scroll = wide
        ? undefined
        : await measure((i) => {
            scroller.scrollLeft = Math.round((max * i) / 79);
          });
      scroller.scrollLeft = wide ? 0 : Math.floor(max / 145) * 145;
      await frame();
      await frame();
      await frame();
      if (!active) return { scroll };
      const send = (type, x) =>
        canvas.dispatchEvent(
          new PointerEvent(type, {
            bubbles: true,
            cancelable: true,
            pointerType: 'mouse',
            pointerId: 1,
            isPrimary: true,
            button: 0,
            buttons: type === 'pointerup' ? 0 : 1,
            clientX: rect.left + x,
            clientY: rect.top + 16,
          }),
        );
      const cancel = () => {
        canvas.dispatchEvent(
          new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }),
        );
        send('pointerup', 350);
      };
      if (wide) {
        const times = [];
        let preview;
        let drag;
        for (let i = 0; i < 5; i++) {
          const start = performance.now();
          send('pointerdown', 27);
          send('pointermove', 350);
          times.push(+(performance.now() - start).toFixed(2));
          const snapshot = document.querySelector('[data-header-drag=preview]');
          if (!snapshot) throw Error('Нет превью широкой группы');
          const { width, height } = snapshot.getBoundingClientRect();
          if (width > 480 || height < 16 || height > 160)
            throw Error(
              'Размер превью широкой группы за пределами допустимого',
            );
          const badge = snapshot.querySelector('span');
          const counter = badge?.textContent;
          if (!counter) throw Error('Нет общего числа переносимых колонок');
          if (badge.scrollWidth > badge.clientWidth)
            throw Error('Счётчик переносимых колонок обрезан');
          preview = { width, height, counter };
          // Отдельно измеряем движение над широкой группой после старта.
          if (i === 0) {
            drag = await measure((step) =>
              send('pointermove', 350 + (step % 16) * 51),
            );
            if (!snapshot.isConnected)
              throw Error('Во время движения пропало превью широкой группы');
          }
          await frame();
          cancel();
          await frame();
          if (document.querySelector('[data-header-drag]'))
            throw Error('Остались слои после отмены широкой группы');
        }
        return { startMs: times, preview, drag };
      }
      const start = performance.now();
      send('pointerdown', 27);
      send('pointermove', 350);
      const startMs = performance.now() - start;
      await frame();
      if (!document.querySelector('[data-header-drag=preview]'))
        throw Error('Не появился снимок');
      const drag = await measure((i) =>
        send('pointermove', 350 + (i % 16) * 51),
      );
      if (
        !document
          .querySelector('[data-header-drag=indicator]')
          ?.getBoundingClientRect().width
      )
        throw Error('Нет линии');
      cancel();
      for (let batch = 0; batch < 5; batch++) {
        for (let i = 0; i < 20; i++) {
          send('pointerdown', 27);
          send('pointermove', 430);
          if (!document.querySelector('[data-header-drag=preview]'))
            throw Error('Повторный захват не начался');
          await frame();
          cancel();
        }
        await frame();
        if (document.querySelector('[data-header-drag]'))
          throw Error('Найдены слои после отмены');
        await window.measureAfterCancel();
      }
      await frame();
      if (document.querySelector('[data-header-drag]'))
        throw Error('Не сняты слои');
      return { scroll, drag, startMs: +startMs.toFixed(2) };
    }, enabled);
    const after = await heap();
    assert.deepEqual(errors, []);
    if (singleGroup) {
      assert.equal(
        metrics.preview?.counter,
        `${count.toLocaleString('ru-RU')} колонок`,
      );
    }
    console.log(
      JSON.stringify({
        count,
        enabled,
        singleGroup,
        preview: metrics.preview,
        scroll: metrics.scroll && summarize(metrics.scroll),
        drag: metrics.drag && summarize(metrics.drag),
        startMs: metrics.startMs,
        heapBeforeMiB: before,
        heapAfterMiB: after,
        afterEach20CancelsMiB: cancellations,
      }),
    );
  } finally {
    await page.close();
  }
}
try {
  console.log(JSON.stringify({ chromium: browser.version(), viewport }));
  for (const size of [100, 1000, 10000]) {
    if (!process.argv.includes('--wide-only'))
      for (const active of [false, true]) await run(size, active);
    await run(size, true, true);
  }
} finally {
  await browser.close();
}
