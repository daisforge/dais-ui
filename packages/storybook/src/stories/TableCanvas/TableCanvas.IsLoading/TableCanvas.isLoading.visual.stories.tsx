/**
 * Визуальные (скриншотные) тесты оверлея загрузки TableCanvas.
 *
 * Один снимок на оба режима: 'replace' (первичная загрузка вместо таблицы) и
 * 'cover' (размытый слой поверх таблицы с данными). Подзаголовок показывается
 * сразу (`showSubtitleDelay: 0`), `play` ждёт конечное состояние появления:
 * заголовок и подзаголовок видимы. Эталонные PNG обновляются явно через
 * npm run screenshot:update в Docker.
 */
import { createRows, type Row } from '@df-storybook/data/tableData';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { type ColumnConfig, TableCanvas } from '@ui-kit/components/TableCanvas';
import React from 'react';
import { expect, waitFor, within } from 'storybook/test';

const meta: Meta = {
  title: 'Organisms/TableCanvas/IsLoading/Визуальные тесты',
  tags: ['!autodocs'],
};

export default meta;

type Story = StoryObj;

const rows = createRows(1, 5);

const columnConfig: readonly ColumnConfig<Row>[] = [
  { key: 'id', name: 'ID' },
  { key: 'task', name: 'Title' },
  { key: 'priority', name: 'Priority' },
  { key: 'issueType', name: 'Issue Type' },
];

const REPLACE_SUBTITLE = 'Первичная загрузка: таблица ещё не отрисована';
const COVER_SUBTITLE = 'Данные обновляются поверх открытой таблицы';

function LoadingOverlayStates() {
  return (
    <div
      style={{ display: 'flex', flexDirection: 'column', gap: 16, width: 720 }}
    >
      <TableCanvas
        tableConfig={{
          containerStyle: { height: 260 },
          loadingOverlay: {
            active: true,
            showSubtitleDelay: 0,
            subtitle: REPLACE_SUBTITLE,
          },
        }}
        columnConfig={columnConfig}
        rows={rows}
      />
      <TableCanvas
        tableConfig={{
          containerStyle: { height: 260 },
          fullScreenEnabled: true,
          loadingOverlay: {
            mode: 'cover',
            active: true,
            showSubtitleDelay: 0,
            subtitle: COVER_SUBTITLE,
          },
        }}
        columnConfig={columnConfig}
        rows={rows}
      />
    </div>
  );
}

export const LoadingOverlayModes: Story = {
  name: 'Оверлей загрузки: replace и cover',
  render: LoadingOverlayStates,
  play: async ({ canvasElement }) => {
    const page = within(canvasElement);
    await waitFor(
      async () => {
        await expect(page.getByText('Загрузка таблицы')).toBeVisible();
        await expect(page.getByText('Таблица обновляется')).toBeVisible();
        // Подзаголовок проявляется transition'ом по opacity: ждём конца
        await expect(page.getByText(REPLACE_SUBTITLE)).toBeVisible();
        await expect(page.getByText(COVER_SUBTITLE)).toBeVisible();
      },
      { timeout: 5000 },
    );
    // Оверлей cover закрывает таблицу: она смонтирована, но недоступна
    const busy = canvasElement.querySelector('[aria-busy="true"]');
    await expect(busy).not.toBeNull();
    await expect(busy?.querySelector('[role="status"]')).not.toBeNull();
  },
};
