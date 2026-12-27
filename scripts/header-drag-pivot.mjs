// Запуск с локальным Storybook: node scripts/header-drag-pivot.mjs http://127.0.0.1:4496/
import assert from 'node:assert/strict';

import { chromium } from 'playwright';

const url = new URL('iframe.html', process.argv[2] ?? 'http://127.0.0.1:4400/');
url.searchParams.set('id', 'organisms-tablecanvas-headerdrag--pivot-report');
url.searchParams.set('viewMode', 'story');
const browser = await chromium.launch({ headless: true });
try {
  const page = await browser.newPage({
    viewport: { width: 1440, height: 840 },
  });
  const errors = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto(url.href, { waitUntil: 'domcontentloaded', timeout: 120000 });
  const grid = page.getByTestId('data-grid-canvas').first();
  await grid.waitFor({ timeout: 120000 });
  await page.evaluate(() => document.fonts.ready);
  const row = grid.locator('tr').nth(1).locator('td');
  await row.nth(9).waitFor({ state: 'attached' });
  const values = async () => (await row.allTextContents()).slice(1);
  const original = await values();
  const button = (name) => page.getByRole('button', { name, exact: true });
  const confirm = async (name = 'Применить') => {
    await button(name).click({ timeout: 5000 });
    await button('Применить').waitFor({ state: 'hidden' });
  };
  // Координаты ручек и границ заданы относительно сетки в стандартном размере истории.
  async function drag(x, y, toX, toY, horizontal = false) {
    const rect = await grid.boundingBox();
    assert.ok(rect);
    await page.mouse.move(rect.x + x, rect.y + y);
    await page.mouse.down();
    await page.mouse.move(rect.x + toX, rect.y + toY, { steps: 5 });
    const line = await page
      .locator('[data-header-drag=indicator]')
      .boundingBox({ timeout: 4000 });
    assert.ok(line && line.width && line.height);
    assert.equal(line.width > line.height, horizontal);
    await page.mouse.up();
    await button('Применить').waitFor({ timeout: 5000 });
    assert.equal(await page.locator('[data-header-drag]').count(), 0);
  }
  async function keyboard(source, target, position) {
    await grid.focus();
    await page.keyboard.press('Alt+m');
    const dialog = page.locator('dialog[open]');
    const selects = dialog.locator('select');
    await selects.nth(0).selectOption({ label: source }, { timeout: 5000 });
    await selects.nth(1).selectOption({ label: target }, { timeout: 5000 });
    await selects.nth(2).selectOption(position);
    await dialog
      .getByRole('button', { name: 'Переместить', exact: true })
      .click();
    await confirm();
  }
  await drag(326, 181, 100, 147);
  await confirm('Отмена');
  assert.deepEqual(await values(), original);
  await drag(326, 181, 100, 147);
  await confirm();
  await row.nth(1).filter({ hasText: 'T-1' }).waitFor({ state: 'attached' });
  assert.deepEqual((await values()).slice(0, 4), [
    'T-1',
    'Развитие',
    'Офис 1',
    'Юг',
  ]);
  await drag(456, 181, 645, 181);
  await confirm();
  await drag(581, 16, 700, 60, true);
  await confirm();
  await row.nth(7).filter({ hasText: '300' }).waitFor({ state: 'attached' });
  assert.deepEqual((await values()).slice(-4), ['100', '300', '200', '400']);
  await keyboard('Квартал', 'Квартал / Год', 'below');
  await keyboard('Регион', 'Организация', 'center');
  await keyboard('Трайб', 'Организация', 'after');
  await row.nth(1).filter({ hasText: 'Офис 1' }).waitFor({ state: 'attached' });
  assert.deepEqual(await values(), original);
  assert.deepEqual(errors, []);
  console.log(
    'Сводный отчёт. Отмена, связка, отделение атрибута и перестановка осей прошли в обоих направлениях.',
  );
} finally {
  await browser.close();
}
