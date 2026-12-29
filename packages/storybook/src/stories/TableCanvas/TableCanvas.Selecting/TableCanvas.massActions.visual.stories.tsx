/**
 * Скриншотный тест панели массовых действий TableCanvas на одном снимке:
 *
 * 1. Панель size m в узкой таблице: счётчик выбранных строк, «Сбросить всё»,
 *    disabled-кнопка, кнопка-ссылка, accent-кнопка и открытое меню «Ещё» с
 *    кнопками, которые не поместились (одна — с подменю).
 * 2. Панель size s, свёрнутая кнопкой сворачивания: видны только счётчик и
 *    стрелка.
 */
import type { Meta, StoryObj } from '@storybook/react-vite';
import { ColumnConfig, TableCanvas } from '@ui-kit/components/TableCanvas';
import React, { useState } from 'react';
import { expect, userEvent, waitFor, within } from 'storybook/test';

export default {
  title: 'Organisms/TableCanvas/Selecting/Визуальные тесты панели действий',
  tags: ['!autodocs'],
  parameters: { screenshot: { keepState: true } },
} satisfies Meta;

type DemoRow = { id: number; task: string; priority: string };

const rows: DemoRow[] = [
  { id: 1, task: 'Отчёт', priority: 'Высокий' },
  { id: 2, task: 'Сверка', priority: 'Средний' },
  { id: 3, task: 'Бюджет', priority: 'Низкий' },
  { id: 4, task: 'Найм', priority: 'Высокий' },
];

const columns: ColumnConfig<DemoRow>[] = [
  { key: 'id', name: 'ID', width: 80 },
  { key: 'task', name: 'Задача', width: 200 },
  { key: 'priority', name: 'Приоритет', width: 200 },
];

function PanelTable({
  testId,
  size,
  width,
}: {
  testId: string;
  size: 'm' | 's';
  width: number;
}) {
  const selecting = useState<ReadonlySet<string | number>>(
    () => new Set([1, 2]),
  );
  return (
    <div data-testid={testId} style={{ width }}>
      <TableCanvas
        columnConfig={columns}
        rows={rows}
        tableConfig={{
          containerStyle: { height: 320 },
          selecting: { state: selecting, rowKeyGetter: (row) => row.id },
          controlBlock: {
            show: false,
            massActionPanel: {
              size,
              buttons: [
                { type: 'button', text: 'Архивировать', disabled: true },
                { text: 'Ссылка' },
                { type: 'button', text: 'Дублировать', view: 'secondary' },
                {
                  type: 'button',
                  text: 'Экспорт',
                  view: 'secondary',
                  dropdown: {
                    items: [
                      { value: 'csv', label: 'CSV' },
                      { value: 'xlsx', label: 'Excel' },
                    ],
                  },
                },
                {
                  type: 'button',
                  text: 'Переместить в папку',
                  view: 'secondary',
                },
                { type: 'button', text: 'Удалить', view: 'accent' },
              ],
            },
          },
        }}
      />
    </div>
  );
}

function MassActionsStates() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
      <PanelTable testId="panel-overflow" size="m" width={640} />
      <PanelTable testId="panel-collapsed" size="s" width={640} />
    </div>
  );
}

// eslint-disable-next-line no-promise-executor-return
const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export const States: StoryObj = {
  render: () => <MassActionsStates />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const page = within(canvasElement.ownerDocument.body);
    await canvasElement.ownerDocument.fonts.ready;

    // Сначала сворачиваем вторую панель: клик снаружи закрыл бы меню первой
    const collapsedTable = within(await canvas.findByTestId('panel-collapsed'));
    const reset = (await collapsedTable.findByText('Сбросить всё')).closest(
      'button, a',
    );
    // Кнопка сворачивания — последняя в содержимом панели:
    // кнопка «Сбросить всё» → её обёртка → блок действий → содержимое
    const collapseButton =
      reset?.parentElement?.parentElement?.parentElement?.lastElementChild?.querySelector(
        'button',
      );
    if (!(reset instanceof HTMLElement) || !collapseButton) {
      throw new Error('Панель массовых действий не отрисована');
    }
    // Ждём расчёт компрессии, чтобы панель не перестроилась после клика
    await wait(500);
    await userEvent.click(collapseButton);
    await waitFor(() => expect(reset).not.toBeVisible(), { timeout: 3000 });

    // Меню «Ещё» первой панели: триггер — единственный combobox без текста
    const overflowTable = await canvas.findByTestId('panel-overflow');
    const trigger = await waitFor(() => {
      const found = Array.from(
        overflowTable.querySelectorAll<HTMLElement>('[role="combobox"]'),
      ).find((element) => !element.textContent?.trim());
      if (!found) throw new Error('Нет кнопки «Ещё»');
      return found;
    });
    await userEvent.click(trigger);
    await waitFor(() =>
      expect(
        page.getByRole('option', { name: 'Переместить в папку' }),
      ).toBeVisible(),
    );
    // Появление меню и сдвиг панели анимируются
    await wait(500);
  },
};
