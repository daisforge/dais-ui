import type { Locator, Page } from 'playwright/test';
import { PNG } from 'pngjs';

import { expect, test } from '../fixtures';
import type { FrameExpectation, GridPage, Point } from '../grid';
import type { DrawnFrame } from '../page-api';

test.use({ actionTimeout: 15_000 });

const STAND_URL =
  '/iframe.html?id=tablecanvas-row-instruments--variants&viewMode=story';
const ROW_COUNT = 48;

const hoverFrame: FrameExpectation = {
  kinds: ['damage'],
  header: false,
  maxShare: 0.4,
};

const actionName = (id: string) => `Открыть действия ${id}`;
const increaseName = (id: string) => `Увеличить счётчик ${id}`;
const actions = (page: Page, id?: string) =>
  page.getByRole('button', {
    name: id ? actionName(id) : /^Открыть действия /,
    exact: true,
  });
const popup = (page: Page, id: string) =>
  page.getByRole('dialog').getByRole('group', { name: `Действия для ${id}` });

async function center(locator: Locator): Promise<Point> {
  await expect(locator).toBeVisible();
  const bounds = await locator.boundingBox();
  if (!bounds) throw new Error('Элемент исчез до измерения');
  return { x: bounds.x + bounds.width / 2, y: bounds.y + bounds.height / 2 };
}

async function clickAction(button: Locator) {
  const point = await center(button);
  await button.page().mouse.click(point.x, point.y);
}

async function openSingleTable(grid: GridPage, rowGeometry = false) {
  await grid.page.goto(
    `${STAND_URL}&args=showSecondTable:false;rowGeometry:${rowGeometry}`,
  );
  await grid.page.waitForFunction(
    () => (window.tableCanvasRedraw?.bounds(0, 0)?.width ?? 0) > 0,
    undefined,
    { timeout: 20_000 },
  );
  await grid.settle();
  await grid.reset();
}

const drawnArea = (frame: DrawnFrame) =>
  frame.regions.reduce((sum, region) => sum + region.width * region.height, 0);

test.describe('действия строки TableCanvas', () => {
  test.beforeEach(async ({ grid }) => {
    await openSingleTable(grid);
  });

  test('одинаковый проход с панелью и без неё сохраняет объём перерисовок', async ({
    grid,
    page,
  }) => {
    const toggle = page.getByRole('checkbox', {
      name: 'Инструменты в основной таблице',
    });
    // Повторное чтение пикселей может переключить растеризацию Chromium.
    // Прогреваем чтение до прохода, чтобы оно не влияло на сравнение кадров.
    await page.evaluate(async () => {
      await document.fonts.ready;
      const redraw = window.tableCanvasRedraw!;
      await redraw.compare();
      await redraw.compare();
    });
    const expectedRows = [
      [0, 'A-01'],
      [1, 'A-02'],
      [3, 'A-04'],
      [0, 'A-01'],
    ] as const;
    const bounds = await grid.bounds([1, 0]);
    const run = async (enabled: boolean) => {
      await toggle.setChecked(enabled);
      await grid.prime();
      const areas: number[][] = [];
      for (const [row, key] of expectedRows) {
        const frames = await grid.step(
          `${enabled ? 'с панелью' : 'без панели'}, строка ${key}`,
          async () => {
            await grid.hover([1, row]);
            if (enabled) {
              await expect(actions(page, key)).toBeVisible();
            } else {
              await expect(actions(page)).toHaveCount(0);
            }
          },
          hoverFrame,
        );
        areas.push(frames.map(drawnArea));
      }
      await grid.finish();
      return areas;
    };

    const withoutPanel = await run(false);
    expect(await grid.bounds([1, 0])).toEqual(bounds);
    const withPanel = await run(true);
    expect(withPanel).toEqual(withoutPanel);
  });

  test('переключатель сайдбара управляет кнопкой без изменения выделения и ширины колонок', async ({
    grid,
    page,
  }) => {
    const main = page.getByRole('region', { name: 'Основная таблица' });
    const enabled = page.getByRole('checkbox', {
      name: 'Инструменты в основной таблице',
    });
    await grid.click([1, 1]);
    const cell = await grid.bounds([1, 1]);
    await main.getByRole('tab', { name: 'Настройки' }).click();
    const label = main.getByText('Инструменты в строках', { exact: true });
    await label.click();
    await expect(enabled).not.toBeChecked();
    await main.getByTitle('Закрыть', { exact: true }).click();
    await expect(page.getByText('Выделение: 1 × 1')).toBeVisible();
    await grid.hover([1, 0]);
    await expect(actions(page)).toHaveCount(0);
    await enabled.check();
    await grid.hover([1, 1]);
    await expect(actions(page, 'A-02')).toBeVisible();
    expect(await grid.bounds([1, 1])).toEqual(cell);
  });

  test('кнопка выполняет действие один раз и снимает выделение; шапка и итог скрывают панель', async ({
    grid,
    page,
  }) => {
    // Chromium исключает содержимое canvas из поиска по роли.
    const selected = page.locator('td[role="gridcell"][aria-selected="true"]');
    await grid.click([1, 1]);
    await expect(selected).toHaveText(['Проверка лимитов']);
    await grid.hover([1, 5]);
    const increase = page.getByRole('button', {
      name: increaseName('A-06'),
      exact: true,
    });
    await expect(increase).toBeVisible();
    await expect(selected).toHaveText(['Проверка лимитов']);
    await clickAction(increase);
    await expect(page.getByText('Действие: A-06 · счётчик 1')).toBeVisible();
    await expect(selected).toHaveCount(0);
    await expect(page.getByText('Выделение: —')).toBeVisible();
    await expect(increase).toBeVisible();

    await grid.hover([1, -1]);
    await expect(actions(page)).toHaveCount(0);
    await grid.hover([1, 0]);
    await expect(actions(page, 'A-01')).toBeVisible();
    await grid.hover([1, ROW_COUNT]);
    await expect(actions(page)).toHaveCount(0);
    await grid.hover([1, 1]);
    await expect(actions(page, 'A-02')).toBeVisible();
    await grid.hover([1, 2]);
    await expect(actions(page)).toHaveCount(0);
  });

  test('колесо над кнопкой прокручивает таблицу и панель возвращается к строке под неподвижной мышью', async ({
    grid,
    page,
  }) => {
    const scroller = page.locator('.dvn-scroller');
    await grid.hover([1, 1]);
    const button = actions(page, 'A-02');
    const point = await center(button);
    await grid.hoverPoint(point);
    const rowHeight =
      (await grid.bounds([1, 2])).y - (await grid.bounds([1, 1])).y;
    const top = () => scroller.evaluate((element) => element.scrollTop);

    // Записываем время появления новой кнопки и время последнего scroll
    // внутри страницы, чтобы задержка опроса Playwright не скрыла ранний показ.
    await scroller.evaluate((element, nextAction) => {
      element.addEventListener('scroll', () => performance.mark('прокрутка'));
      const observer = new MutationObserver(() => {
        if (element.querySelector(`[aria-label="${nextAction}"]`)) {
          performance.mark('действия под курсором');
          observer.disconnect();
        }
      });
      observer.observe(element, { childList: true, subtree: true });
    }, actionName('A-04'));

    const initialTop = await top();
    await grid.wheel(rowHeight);
    await expect.poll(top).toBe(initialTop + rowHeight);
    await expect(actions(page)).toHaveCount(0);
    // Вторая прокрутка происходит до окончания задержки первой.
    await page.waitForFunction(() => {
      const scroll = performance.getEntriesByName('прокрутка').at(-1);
      return (
        scroll !== undefined && performance.now() - scroll.startTime >= 200
      );
    });
    await grid.wheel(rowHeight);
    await expect.poll(top).toBe(initialTop + 2 * rowHeight);
    await expect(actions(page)).toHaveCount(0);
    const restored = actions(page, 'A-04');
    await expect(restored).toBeVisible();
    const delay = await page.evaluate(() => {
      const scroll = performance.getEntriesByName('прокрутка').at(-1);
      const restore = performance
        .getEntriesByName('действия под курсором')
        .at(-1);
      if (!scroll || !restore)
        throw new Error('Пропущен scroll или показ панели');
      return restore.startTime - scroll.startTime;
    });
    expect(delay).toBeGreaterThanOrEqual(500);
    expect(await center(restored)).toEqual(point);

    const left = () => scroller.evaluate((element) => element.scrollLeft);
    const initialLeft = await left();
    await grid.wheel(0, 120);
    await expect.poll(left).toBeGreaterThan(initialLeft);
    await expect(actions(page)).toHaveCount(0);
    await expect(restored).toBeVisible();
    expect(await center(restored)).toEqual(point);

    await clickAction(restored);
    const dialog = popup(page, 'A-04');
    await expect(dialog).toBeVisible();
    await grid.wheel(-2 * rowHeight);
    await expect.poll(top).toBe(initialTop);
    await expect(dialog).toHaveCount(0);
    await expect(actions(page, 'A-02')).toBeVisible();
  });

  test('Alt+F10 переносит фокус к действиям выбранной строки, Escape закрывает поповер', async ({
    grid,
    page,
  }) => {
    await grid.click([1, 1]);
    await grid.leave();
    await expect(actions(page)).toHaveCount(0);

    const open = actions(page, 'A-02');
    await grid.press('Alt+F10');
    await expect(open).toBeFocused();
    await expect(page.getByText('Выделение: 1 × 1')).toBeVisible();
    await grid.press('Enter');
    await expect(popup(page, 'A-02')).toBeVisible();
    await popup(page, 'A-02')
      .getByRole('button', { name: 'Закрыть действия' })
      .focus();
    await grid.press('Enter');
    await expect(popup(page, 'A-02')).toHaveCount(0);
    await expect(open).toBeFocused();
    await grid.press('Enter');
    await expect(popup(page, 'A-02')).toBeVisible();
    await grid.press('Escape');
    await expect(popup(page, 'A-02')).toHaveCount(0);
    await expect(open).toBeFocused();
    await grid.press('Escape');
    await expect(actions(page)).toHaveCount(0);
    // Glide может вернуть фокус в активную ячейку внутри canvas.
    const canvas = page
      .getByRole('region', { name: 'Основная таблица' })
      .getByTestId('data-grid-canvas');
    await expect
      .poll(() =>
        canvas.evaluate((element) => element.contains(document.activeElement)),
      )
      .toBe(true);
    const selected = page.locator('td[role="gridcell"][aria-selected="true"]');
    await expect(selected).toHaveText(['Проверка лимитов']);
    await grid.press('ArrowRight');
    await expect(selected).toHaveText(['Иван Соколов']);
    await grid.press('ArrowDown');
    await expect(selected).toHaveText(['Мария Лебедева']);
    await grid.press('ArrowUp');
    await grid.press('Alt+F10');
    await expect(open).toBeFocused();
  });

  test('Alt+F10 работает сразу после прокрутки, пока наведение отложено', async ({
    grid,
    page,
  }) => {
    await grid.click([1, 3]);
    await grid.leave();
    await page.locator('.dvn-scroller').evaluate((element) => {
      element.scrollTop = 32;
    });
    await grid.press('Alt+F10');
    await expect(actions(page, 'A-04')).toBeFocused();
  });

  test('клавиатурная команда снимает диапазон и оставляет текущую ячейку', async ({
    grid,
    page,
  }) => {
    await grid.click([1, 5]);
    await grid.press('Shift+ArrowRight');
    await expect(page.getByText('Выделение: 2 × 1')).toBeVisible();
    await grid.press('Alt+F10');
    await expect(
      page.getByRole('button', { name: increaseName('A-06') }),
    ).toBeFocused();
    await grid.press('Enter');
    await expect(page.getByText('Действие: A-06 · счётчик 1')).toBeVisible();
    await grid.press('Escape');
    await expect(page.getByText('Выделение: 1 × 1')).toBeVisible();
    await grid.press('ArrowDown');
    await grid.press('Alt+F10');
    await expect(
      page.getByRole('combobox', { name: 'Действия строки' }),
    ).toBeFocused();
  });

  test('Escape во вложенном меню оставляет окно строки открытым', async ({
    grid,
    page,
  }) => {
    await grid.hover([1, 0]);
    await clickAction(actions(page, 'A-01'));
    const dialog = popup(page, 'A-01');
    await expect(dialog).toBeVisible();
    const nested = dialog.getByRole('combobox', { name: 'Другие действия' });
    await nested.click();
    const menu = page.getByRole('tree');
    await expect(menu).toBeVisible();
    await nested.focus();
    await grid.press('Escape');
    await expect(menu).toHaveCount(0);
    await expect(dialog).toBeVisible();
    await expect(nested).toBeFocused();
    await grid.press('Escape');
    await expect(dialog).toHaveCount(0);
    await expect(actions(page, 'A-01')).toBeFocused();
  });

  test('перетаскивание выделяет диапазон через место, занятое кнопками', async ({
    grid,
    page,
  }) => {
    await grid.hover([3, 0]);
    const button = await center(actions(page, 'A-01'));
    const start = await grid.center([3, 0]);
    const next = await grid.center([3, 1]);
    await grid.dragPoints(start, { x: button.x, y: next.y });
    await expect(page.getByText('Выделение: 2 × 2')).toBeVisible();
    await expect(page.getByRole('dialog')).toHaveCount(0);
  });

  test('поповер закрывается при перестановке и удалении, а повторное действие получает нужную запись', async ({
    grid,
    page,
  }) => {
    await grid.click([1, 1]);
    await grid.hover([1, 0]);
    await clickAction(actions(page, 'A-01'));
    await expect(page.getByText('Выделение: —')).toBeVisible();
    const first = popup(page, 'A-01');
    await expect(first).toBeVisible();

    await first
      .getByRole('button', { name: 'Поменять первые две строки' })
      .click();
    await expect(first).toHaveCount(0);

    await grid.hover([1, 0]);
    await expect(actions(page, 'A-02')).toBeVisible();
    await grid.hover([1, 1]);
    await clickAction(actions(page, 'A-01'));
    await first.getByRole('button', { name: 'Отметить проверенным' }).click();
    await expect(page.getByText('Действие: A-01 · проверено')).toBeVisible();
    await expect(
      first.getByRole('button', { name: 'Снять отметку' }),
    ).toBeVisible();
    await first.getByRole('button', { name: 'Убрать текущую строку' }).click();
    await expect(page.getByRole('dialog')).toHaveCount(0);
    await grid.hover([1, 1]);
    await expect(actions(page)).toHaveCount(0);
    await grid.hover([1, 0]);
    await expect(actions(page, 'A-02')).toBeVisible();
  });

  test('поповер открывается в пользовательском полноэкранном контейнере', async ({
    grid,
    page,
  }) => {
    await page
      .getByRole('button', { name: 'Развернуть основную таблицу' })
      .click();
    const fullscreen = page.getByRole('region', {
      name: 'Пользовательский полноэкранный контейнер',
    });
    await expect(fullscreen.getByTestId('data-grid-canvas')).toBeVisible();
    await grid.hover([1, 0]);
    await clickAction(actions(page, 'A-01'));
    const dialog = fullscreen.getByRole('dialog').getByRole('group', {
      name: 'Действия для A-01',
    });
    await expect(dialog).toBeVisible();
    await dialog.getByRole('button', { name: 'Отметить проверенным' }).click();
    await expect(page.getByText('Действие: A-01 · проверено')).toBeVisible();
  });
});

test('объединение сохраняет действия физических строк, закрепление обрезает панель соседней строки', async ({
  grid,
  page,
}) => {
  await openSingleTable(grid, true);
  const panel = page.getByRole('group', { name: 'Инструменты строки' });

  for (const [row, id, height] of [
    [3, 'A-04', 56],
    [4, 'A-05', 40],
  ] as const) {
    // Первая колонка объединена по вертикали, но действия принадлежат
    // записи в физической части ячейки под мышью.
    await grid.hover([0, row]);
    await expect(actions(page, id)).toBeVisible();
    await expect
      .poll(async () => (await panel.boundingBox())?.height)
      .toBe(height);
    await clickAction(actions(page, id));
    await popup(page, id)
      .getByRole('button', { name: increaseName(id), exact: true })
      .click();
    await popup(page, id)
      .getByRole('button', { name: 'Закрыть действия' })
      .click();
    await expect(page.getByRole('status')).toHaveText(
      `Действие: ${id} · счётчик 1`,
    );
  }

  const top = () =>
    page.locator('.dvn-scroller').evaluate((element) => element.scrollTop);
  await grid.hover([1, 3]);
  await grid.wheel(119);
  await expect.poll(top).toBe(119);
  await grid.hover([0, 0]);
  await expect(actions(page, 'A-01')).toBeVisible();
  await expect.poll(async () => (await panel.boundingBox())?.height).toBe(62);

  const sticky = await grid.bounds([0, 0]);
  const row = await grid.bounds([0, 3]);
  // Glide включает нижнюю границу ячейки в её прямоугольник.
  const stickyBottom = sticky.y + sticky.height - 1;
  const rowBottom = row.y + row.height - 1;
  expect(row.y).toBeLessThan(stickyBottom);
  expect(rowBottom).toBeGreaterThan(stickyBottom);
  await grid.hoverPoint({
    x: row.x + row.width / 2,
    y: (stickyBottom + rowBottom) / 2,
  });
  await expect(actions(page, 'A-04')).toBeVisible();
  const clipped = await panel.boundingBox();
  if (!clipped) throw new Error('Не измерена панель обрезанной строки');
  const glyph = await actions(page, 'A-04').locator('svg').boundingBox();
  if (!glyph) throw new Error('Не измерен центр иконки строки');
  expect(glyph.y + glyph.height / 2).toBeCloseTo((row.y + rowBottom) / 2, 0);
  expect(clipped.y).toBeCloseTo(stickyBottom, 0);
  expect(clipped.y + clipped.height).toBeCloseTo(rowBottom, 0);
});

test('градиент подложки следует за токеном фона ячеек', async ({
  grid,
  page,
}) => {
  await grid.open('tablecanvas-row-instruments--demo');
  await grid.hover([2, 1]);
  const panel = page.getByRole('group', { name: 'Инструменты строки' });
  const colors = await panel.evaluate((element) => {
    const initial = getComputedStyle(element).backgroundImage;
    // Меняем токен на месте, как при переключении темы без размонтирования таблицы.
    element.style.setProperty(
      '--surface-solid-card',
      'var(--inverse-surface-solid-card)',
    );
    const updated = getComputedStyle(element).backgroundImage;
    element.style.removeProperty('--surface-solid-card');
    return { initial, updated };
  });
  expect(colors.updated).toContain('linear-gradient(270deg');
  expect(colors.updated).not.toBe(colors.initial);
});

for (const [size, width, height, icon] of [
  ['small', 24, 20, 16],
  ['medium', 32, 32, 16],
  ['big', 48, 48, 24],
] as const) {
  test(`градиент 60 px не расширяет область кнопки ${size}`, async ({
    page,
    grid,
  }) => {
    await page.goto(`${STAND_URL}&args=showSecondTable:false;rowSize:${size}`);
    await page.waitForFunction(
      () => (window.tableCanvasRedraw?.bounds(0, 0)?.width ?? 0) > 0,
    );
    await grid.settle();
    await grid.hover([1, 0]);
    const button = actions(page, 'A-01');
    await expect(button).toBeVisible();
    const box = await button.boundingBox();
    const glyph = await button.locator('svg').boundingBox();
    if (!box || !glyph) throw new Error('Не измерена кнопка строки');
    const panel = page.getByRole('group', { name: 'Инструменты строки' });
    const background = await panel.boundingBox();
    if (!background) throw new Error('Не измерена подложка');
    expect(background.width).toBeCloseTo(60, 0);
    expect(background.x + background.width).toBeCloseTo(box.x + width, 0);
    await page.mouse.click(background.x + 4, box.y + height / 2);
    await expect(page.getByText('Выделение: 1 × 1')).toBeVisible();
    await expect(popup(page, 'A-01')).toHaveCount(0);
    expect(box.width).toBeCloseTo(width, 0);
    expect(box.height).toBeCloseTo(height, 0);
    expect(glyph.width).toBeCloseTo(icon, 0);
    expect(glyph.x + glyph.width / 2).toBeCloseTo(box.x + width / 2, 0);
    expect(glyph.y + glyph.height / 2).toBeCloseTo(box.y + height / 2, 0);
    await page.mouse.click(box.x + width - 2, box.y + 2);
    await expect(popup(page, 'A-01')).toBeVisible();
  });
}

test('ключ записи и отметки чекбоксов сохраняются при сбросе диапазона', async ({
  grid,
  page,
}) => {
  await grid.open('tablecanvas-row-instruments--variants', {
    args: 'rowSelection:true',
    serviceColumns: 1,
  });
  await grid.click([-1, 1]);
  const marked = page.getByText('Отмечены: task-A-02', { exact: true });
  await expect(marked).toBeVisible();
  await grid.settle();
  await grid.drag([1, 0], [1, 1]);
  await expect(page.getByText('Выделение: 1 × 2')).toBeVisible();
  await grid.hover([1, 1]);
  await clickAction(actions(page, 'task-A-02'));
  await expect(popup(page, 'A-02')).toBeVisible();
  await expect(page.getByText('Выделение: —')).toBeVisible();
  await grid.settle();
  await expect(popup(page, 'A-02')).toBeVisible();
  await expect(marked).toBeVisible();
});

test('Escape в beforeList закрывает меню один раз и возвращает фокус', async ({
  grid,
  page,
}) => {
  await openSingleTable(grid);
  await grid.hover([1, 6]);
  const trigger = page.getByRole('combobox', { name: 'Действия строки' });
  await clickAction(trigger);
  const tree = page.getByRole('tree');
  await expect(tree).toBeVisible();
  await page.getByRole('button', { name: 'Сбросить счётчик' }).focus();
  await grid.press('Escape');
  await expect(tree).toHaveCount(0);
  await expect(trigger).toHaveAttribute('aria-expanded', 'false');
  await expect(trigger).toBeFocused();
  await expect(page.getByText('Закрытий меню: 1')).toBeVisible();
  await grid.press('Enter');
  await expect(tree).toBeVisible();
  await grid.press('Escape');
  await expect(tree).toHaveCount(0);
  await expect(page.getByText('Закрытий меню: 2')).toBeVisible();
});

test('навигация в меню высокой строки не прокручивает таблицу', async ({
  grid,
  page,
}) => {
  await grid.open('tablecanvas-row-instruments--tall-rows');
  await grid.click([2, 0]);
  await grid.press('Alt+F10');
  const trigger = page.getByRole('combobox', {
    name: 'Действия: Сверить платежи за месяц',
  });
  await expect(trigger).toBeFocused();
  await grid.press('Enter');
  const menu = page.getByRole('tree');
  await expect(menu).toBeVisible();
  for (const key of [
    'ArrowDown',
    'PageDown',
    'Home',
    'End',
    'PageUp',
    'ArrowUp',
  ]) {
    await grid.press(key);
    await grid.settle();
    expect(
      await page.locator('.dvn-scroller').evaluate((node) => node.scrollTop),
    ).toBe(0);
    await expect(menu).toBeVisible();
  }
  await grid.press('Home');
  await grid.press('ArrowDown');
  await grid.press('Enter');
  await expect(menu).toHaveCount(0);
  await grid.press('Escape');
  await grid.hover([2, 1]);
  await expect(
    page.getByRole('combobox', {
      name: 'Действия: Сверить платежи за месяц (копия)',
    }),
  ).toBeVisible();
});

test('меню внутри объединённой ячейки дублирует выбранную задачу и удаляет её копию', async ({
  page,
  grid,
}) => {
  await page.goto(
    '/iframe.html?id=tablecanvas-row-instruments--merged-cells&viewMode=story',
  );
  await page.waitForFunction(
    () => (window.tableCanvasRedraw?.bounds(2, 1)?.width ?? 0) > 0,
  );
  await grid.settle();
  const task = (name: string) =>
    page.getByRole('combobox', { name: `Действия: ${name}`, exact: true });
  await grid.hover([2, 1]);
  await clickAction(task('Согласовать бюджет'));
  await page.getByRole('treeitem', { name: 'Дублировать' }).click();
  await grid.hover([2, 2]);
  await clickAction(task('Согласовать бюджет (копия)'));
  await page.getByRole('treeitem', { name: 'Удалить строку' }).click();
  await grid.hover([2, 2]);
  await expect(task('Закрыть отчётный период')).toBeVisible();
  await grid.hover([2, 1]);
  await expect(task('Согласовать бюджет')).toBeVisible();
});

test('меню высокой строки открывается у троеточия даже при клике у края подложки', async ({
  page,
  grid,
}) => {
  await page.goto(
    '/iframe.html?id=tablecanvas-row-instruments--tall-rows&viewMode=story',
  );
  await page.waitForFunction(
    () => (window.tableCanvasRedraw?.bounds(2, 1)?.height ?? 0) > 100,
  );
  await grid.settle();
  await grid.hover([2, 1]);
  const panel = page.getByRole('group', { name: 'Инструменты строки' });
  const button = panel.getByRole('combobox', {
    name: 'Действия: Согласовать бюджет',
  });
  await expect(button).toBeVisible();
  const box = await panel.boundingBox();
  if (!box) throw new Error('Не измерена подложка высокой строки');
  const icon = await center(button.locator('svg'));
  expect(icon.y).toBeCloseTo(box.y + box.height / 2, 0);
  await page.mouse.click(icon.x, box.y + 3);
  const menu = page.getByRole('tree');
  await expect(menu).toBeVisible();
  // Для medium кнопка занимает 32 px, ещё 12 px до списка дают отступы меню.
  await expect
    .poll(async () => {
      const list = await menu.boundingBox();
      return list && list.y - icon.y;
    })
    .toBeCloseTo(28, 0);
});

const hoverFirstRow = async (region: Locator) => {
  const body = region.getByTestId('data-grid-canvas');
  await expect(body).toBeVisible();
  const point = await body.evaluate((canvas) => {
    const rect = canvas.getBoundingClientRect();
    const header = canvas.parentElement?.querySelector(
      'canvas:not([data-testid])',
    );
    if (!header) throw new Error('Холст шапки не найден');
    return {
      x: rect.x + 120,
      y: rect.y + header.getBoundingClientRect().height + 20,
    };
  });
  await region.page().mouse.move(point.x, point.y);
};

test('подложка сохраняет верхнюю и правую границы при наведении и выделении ячейки', async ({
  grid,
  page,
}) => {
  await grid.open('tablecanvas-row-instruments--demo', { serviceColumns: 2 });
  const panel = page.getByRole('group', { name: 'Инструменты строки' });
  await grid.hover([3, 1]);
  await expect(panel).toBeVisible();
  const box = await panel.boundingBox();
  if (!box) throw new Error('Не измерена подложка');

  const checkBorder = async () => {
    await grid.settle();
    // Сравниваем линию в пределах одной ячейки слева от подложки и под ней.
    const image = PNG.sync.read(
      await page.screenshot({
        clip: { x: box.x - 12, y: box.y, width: 24, height: 4 },
        scale: 'css',
      }),
    );
    expect(image.data.readUInt32BE(18 * 4)).toBe(
      image.data.readUInt32BE(6 * 4),
    );

    // На правом краю должна остаться линия самого canvas, в том числе рамка выделения.
    const clip = {
      x: box.x + box.width - 1,
      y: box.y + 4,
      width: 1,
      height: 8,
    };
    const edge = await page.screenshot({ clip });
    const canvasEdge = await page.screenshot({
      clip,
      style: '[data-row-instruments] { visibility: hidden !important; }',
    });
    expect(edge.equals(canvasEdge)).toBe(true);
  };
  await checkBorder();
  await grid.click([3, 1]);
  await expect(panel).toBeVisible();
  await checkBorder();
});

test('Escape после наведения на пункт меню возвращает фокус к исходной строке', async ({
  grid,
  page,
}) => {
  await grid.open('tablecanvas-row-instruments--demo');
  await grid.hover([2, 0]);
  const trigger = page.getByRole('combobox', {
    name: 'Действия: Сверить платежи за месяц',
  });
  await clickAction(trigger);
  await page.getByRole('treeitem', { name: 'Дублировать' }).hover();
  await grid.press('Escape');
  await expect(page.getByRole('tree')).toHaveCount(0);
  await grid.settle();
  await expect(trigger).toBeFocused();
  await grid.press('Escape');
  await expect(trigger).toHaveCount(0);
  await expect
    .poll(() =>
      page
        .getByTestId('data-grid-canvas')
        .evaluate((element) => element.contains(document.activeElement)),
    )
    .toBe(true);
});

test('Escape закрывает готовое меню и не доходит до внешнего окна', async ({
  page,
}) => {
  await page.goto(`${STAND_URL}&args=showSecondTable:true`);
  await page
    .getByRole('checkbox', { name: 'Готовое меню во второй таблице' })
    .check();
  const second = page.getByRole('region', { name: 'Вторая таблица' });
  await hoverFirstRow(second);
  const trigger = second.getByRole('combobox', { name: 'Действия строки' });
  await clickAction(trigger);
  await expect(trigger).toHaveAttribute('aria-expanded', 'true');
  await trigger.focus();
  await page.evaluate(() => {
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') performance.mark('внешний Escape');
    });
  });
  await page.keyboard.press('Escape');
  await expect(trigger).toHaveAttribute('aria-expanded', 'false');
  expect(
    await page.evaluate(() => performance.getEntriesByName('внешний Escape')),
  ).toHaveLength(0);
});

test('переход мыши между таблицами показывает действия только нужного экземпляра', async ({
  page,
}) => {
  await page.goto(`${STAND_URL}&args=showSecondTable:true`);
  const first = page.getByRole('region', { name: 'Основная таблица' });
  const second = page.getByRole('region', { name: 'Вторая таблица' });

  await hoverFirstRow(first);
  await expect(actions(page, 'A-01')).toBeVisible();
  await expect(actions(page, 'B-01')).toHaveCount(0);
  await hoverFirstRow(second);
  await expect(actions(page, 'B-01')).toBeVisible();
  await expect(actions(page, 'A-01')).toHaveCount(0);
  await clickAction(actions(page, 'B-01'));
  const dialog = second
    .getByRole('dialog')
    .getByRole('group', { name: 'Действия для B-01' });
  await expect(dialog).toBeVisible();
  await dialog.getByRole('button', { name: 'Отметить проверенным' }).click();
  await expect(second.getByRole('status')).toHaveText(
    'Действие: B-01 · проверено',
  );
  await expect(first.getByRole('status')).toHaveText('Действие: ожидается');
});
