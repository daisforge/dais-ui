/**
 * Скриншотный тест открытого тултипа ячейки на canvas.
 *
 * Тултип рисуется в DOM поверх canvas: обёртка размером с ячейку стоит в
 * контейнере таблицы, Tooltip привязан к ней. В обычных stories тултип не
 * открыт, поэтому положение и размер обёртки на снимках не видны. `play`
 * наводит курсор на ячейку и ждёт текст тултипа, `screenshot.keepState`
 * сохраняет наведение.
 */
import type { Meta, StoryObj } from '@storybook/react-vite';
import { type ColumnConfig, TableCanvas } from '@ui-kit/components/TableCanvas';
import type { DataEditorRef } from '@ui-kit/components/TableCanvas/TableGlideInstance/type';
import { createRef } from 'react';
import { expect, waitFor, within } from 'storybook/test';

import {
  getGridTarget,
  gridReady,
  hover,
  makePoints,
  settle,
} from '../visual-helpers';

const meta: Meta = {
  title: 'Organisms/TableCanvas/Tooltip/Визуальные тесты',
  tags: ['!autodocs'],
};
export default meta;

type Story = StoryObj;

const tableRef = createRef<DataEditorRef>();

type DemoRow = { id: number; task: string; owner: string };

const ROWS: DemoRow[] = [
  { id: 1, task: 'Отчёт', owner: 'Иванова' },
  { id: 2, task: 'Сверка', owner: 'Петров' },
  { id: 3, task: 'Бюджет', owner: 'Сидорова' },
  { id: 4, task: 'Найм', owner: 'Кузнецов' },
];

const COLUMNS: readonly ColumnConfig<DemoRow>[] = [
  { key: 'id', name: 'ID', width: 80 },
  {
    key: 'task',
    name: 'Задача',
    width: 200,
    cellTooltip: ({ row }) => `Задача №${row.id}: ${row.task}`,
  },
  { key: 'owner', name: 'Ответственный', width: 200 },
];

const LAYOUT = { headerH: 34, rowH: 48, numW: 0, colW: 200 };

export const CellTooltip: Story = {
  name: 'Тултип ячейки открыт',
  parameters: { screenshot: { keepState: true } },
  render: () => (
    <div style={{ padding: 8 }}>
      <TableCanvas
        refTable={tableRef}
        tableConfig={{
          containerStyle: { height: '280px', width: '560px' },
          tooltip: { enabled: true, mouseEnterDelay: 0 },
        }}
        columnConfig={COLUMNS}
        rows={ROWS}
      />
    </div>
  ),
  play: async ({ canvasElement }) => {
    const el = await getGridTarget(canvasElement);
    await gridReady(tableRef);
    // «Задача» третьей строки: над ней хватает места для тултипа сверху.
    const point = makePoints(el, tableRef, LAYOUT).cell(1, 2);
    hover(el, point);
    // Слежение за курсором записывает позицию со следующего движения.
    await settle();
    hover(el, point);
    await waitFor(
      () =>
        expect(
          within(canvasElement.ownerDocument.body).getByText(
            'Задача №3: Бюджет',
          ),
        ).toBeVisible(),
      { timeout: 5000 },
    );
    await settle();
  },
};
