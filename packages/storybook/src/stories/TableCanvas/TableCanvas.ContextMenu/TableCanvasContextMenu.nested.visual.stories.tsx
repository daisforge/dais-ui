/**
 * Визуальный (скриншотный) тест контекстного меню ячейки с вложенным уровнем
 * и недоступным пунктом.
 *
 * `play` открывает меню ПКМ по первой ячейке и раскрывает вложенный список
 * кликом по родительскому пункту. Меню и вложенный список — в портале,
 * поэтому снимается вся страница. Эталонные PNG обновляются явно через
 * npm run screenshot:update в Docker.
 */
import { createRows, type Row } from '@df-storybook/data/tableData';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { type ColumnConfig, TableCanvas } from '@ui-kit/components/TableCanvas';
import type { DataEditorRef } from '@ui-kit/components/TableCanvas/TableGlideInstance/type';
import React, { createRef } from 'react';
import { expect, fireEvent, userEvent, waitFor, within } from 'storybook/test';

import { getGridTarget, gridReady, settle } from '../visual-helpers';

const meta: Meta = {
  title: 'Organisms/TableCanvas/ContextMenu/Вложенное меню',
  tags: ['!autodocs'],
};

export default meta;

type Story = StoryObj;

const tableRef = createRef<DataEditorRef>();

const rows = createRows(1, 5);

const columnConfig: readonly ColumnConfig<Row>[] = [
  { key: 'id', name: 'ID', width: 160 },
  { key: 'task', name: 'Title', width: 200 },
  { key: 'priority', name: 'Priority', width: 200 },
];

function NestedMenuTable() {
  return (
    <div style={{ width: 720 }}>
      <TableCanvas
        refTable={tableRef}
        tableConfig={{
          containerStyle: { height: 320 },
          onCellContextMenuDropdown: {
            type: 'dropdown',
            getDropdownItems: () => [
              { value: 'copy', label: 'Копировать' },
              {
                value: 'export',
                label: 'Экспорт',
                items: [
                  { value: 'csv', label: 'CSV' },
                  { value: 'xlsx', label: 'Excel' },
                ],
              },
              { value: 'delete', label: 'Удалить', disabled: true },
            ],
            onItemSelect: () => undefined,
          },
        }}
        columnConfig={columnConfig}
        rows={rows}
      />
    </div>
  );
}

export const NestedAndDisabledItems: Story = {
  name: 'Вложенный уровень и недоступный пункт',
  parameters: { screenshot: { keepState: true, capture: 'page' } },
  render: NestedMenuTable,
  play: async ({ canvasElement }) => {
    const page = within(canvasElement.ownerDocument.body);
    await canvasElement.ownerDocument.fonts.ready;
    await gridReady(tableRef);
    await settle();
    const target = await getGridTarget(canvasElement);
    const bounds = tableRef.current?.getBounds(0, 0);
    if (!bounds) throw new Error('Границы ячейки недоступны');
    const event = {
      clientX: bounds.x + 48,
      clientY: bounds.y + bounds.height / 2,
      button: 2,
      pointerType: 'mouse',
    };
    fireEvent.pointerDown(target, { ...event, buttons: 2 });
    fireEvent.pointerUp(target, { ...event, buttons: 0 });
    fireEvent.contextMenu(target, event);

    await waitFor(() =>
      expect(
        canvasElement.ownerDocument.querySelector(
          '[data-testid="table-context-menu"]',
        ),
      ).not.toBeNull(),
    );
    const disabledItem = await page.findByText('Удалить');
    await waitFor(() =>
      expect(disabledItem.closest('[aria-disabled="true"]')).not.toBeNull(),
    );

    await userEvent.click(await page.findByText('Экспорт'));
    await expect(await page.findByText('Excel')).toBeVisible();
    await expect(page.getByText('CSV')).toBeVisible();
  },
};
