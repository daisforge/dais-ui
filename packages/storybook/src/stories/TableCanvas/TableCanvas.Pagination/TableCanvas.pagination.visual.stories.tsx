/**
 * Визуальные (скриншотные) тесты пагинации TableCanvas.
 *
 * `PaginationStates` — сетка состояний на одном снимке: средняя и последняя
 * страница, мало страниц в размере xs и узкая таблица с `responsiveSlots`, где
 * вместо номеров страниц стрелки, а быстрый переход скрыт. `PerPageSelectOpened`
 * — открытый список «Показывать по». Эталонные PNG обновляются явно через
 * npm run screenshot:update в Docker.
 */
import { createRows, type Row } from '@df-storybook/data/tableData';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { type ColumnConfig, TableCanvas } from '@ui-kit/components/TableCanvas';
import React from 'react';
import { expect, userEvent, waitFor, within } from 'storybook/test';

const meta: Meta = {
  title: 'Organisms/TableCanvas/Pagination/Визуальные тесты',
  tags: ['!autodocs'],
};

export default meta;

type Story = StoryObj;

const rows = createRows(1, 1);

const columnConfig: readonly ColumnConfig<Row>[] = [
  { key: 'id', name: 'ID' },
  { key: 'task', name: 'Title' },
  { key: 'priority', name: 'Priority' },
];

type Variant = {
  label: string;
  width: number;
  pagination: {
    count: number;
    perPage: number;
    value: number;
    size?: 'xs' | 's';
    responsiveSlots?: boolean;
  };
};

const VARIANTS: Variant[] = [
  {
    label: 'Средняя страница',
    width: 1000,
    pagination: { count: 300, perPage: 20, value: 8 },
  },
  {
    label: 'Последняя страница',
    width: 1000,
    pagination: { count: 300, perPage: 20, value: 15 },
  },
  {
    label: 'Две страницы, размер xs',
    width: 1000,
    pagination: { count: 30, perPage: 20, value: 2, size: 'xs' },
  },
  {
    label: 'Узкая таблица: стрелки, без быстрого перехода',
    width: 480,
    pagination: { count: 300, perPage: 20, value: 8, responsiveSlots: true },
  },
];

function PaginationStatesRender() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      {VARIANTS.map(({ label, width, pagination }) => (
        <section key={label} aria-label={label} style={{ width }}>
          <div style={{ marginBottom: 4 }}>{label}</div>
          <TableCanvas
            tableConfig={{ containerStyle: { height: 150 }, pagination }}
            columnConfig={columnConfig}
            rows={rows}
          />
        </section>
      ))}
    </div>
  );
}

export const PaginationStates: Story = {
  name: 'Состояния пагинации',
  render: PaginationStatesRender,
  play: async ({ canvasElement }) => {
    const page = within(canvasElement);
    const narrow = page.getByRole('region', {
      name: 'Узкая таблица: стрелки, без быстрого перехода',
    });
    // responsiveSlots меряет ширину ResizeObserver'ом: ждём, пока номера
    // страниц сменятся стрелками и пропадёт быстрый переход
    await waitFor(
      () => {
        expect(within(narrow).queryByText('Перейти к')).toBeNull();
        expect(within(narrow).queryByText('15')).toBeNull();
      },
      { timeout: 5000 },
    );
    const last = page.getByRole('region', { name: 'Последняя страница' });
    await expect(within(last).getByText('15')).toBeVisible();
    const xs = page.getByRole('region', { name: 'Две страницы, размер xs' });
    await expect(within(xs).getByText('2')).toBeVisible();
  },
};

function PerPageSelectRender() {
  return (
    // Отступ снизу — место под открытый список
    <div style={{ width: 1000, paddingBottom: 240 }}>
      <TableCanvas
        tableConfig={{
          containerStyle: { height: 200 },
          pagination: { count: 300, perPage: 50, value: 3 },
        }}
        columnConfig={columnConfig}
        rows={createRows(1, 3)}
      />
    </div>
  );
}

export const PerPageSelectOpened: Story = {
  name: 'Открытый выбор размера страницы',
  parameters: { screenshot: { keepState: true, capture: 'page' } },
  render: PerPageSelectRender,
  play: async ({ canvasElement }) => {
    const wrapper = await waitFor(() => {
      const el = canvasElement.querySelector<HTMLElement>(
        '.pagination-select-wrapper',
      );
      if (!el) throw new Error('Нет выбора размера страницы');
      return el;
    });
    const trigger = within(wrapper).getByRole('combobox');
    await userEvent.click(trigger);
    await waitFor(() =>
      expect(trigger.getAttribute('aria-expanded')).toBe('true'),
    );
    const body = within(canvasElement.ownerDocument.body);
    await expect(await body.findByText('200')).toBeVisible();
  },
};
