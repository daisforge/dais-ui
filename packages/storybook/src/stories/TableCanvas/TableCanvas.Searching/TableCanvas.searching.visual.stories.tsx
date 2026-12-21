import type { Meta, StoryObj } from '@storybook/react-vite';
import { ColumnConfig, TableCanvas } from '@ui-kit/components/TableCanvas';
import type { SIZE } from '@ui-kit/components/TableCanvas/styles';
import React from 'react';
import { expect, waitFor, within } from 'storybook/test';

import { settle } from '../visual-helpers';

/*
 * Поле поиска в блоке управления: обычное и с автокомплитом, с текстом и
 * кнопкой очистки, во всех размерах строк (small даёт поле размера xs).
 */
export default {
  title: 'Organisms/TableCanvas/Searching/Визуальные тесты',
  tags: ['!autodocs'],
} satisfies Meta;

type Row = { id: number; task: string };

const rows: Row[] = [
  { id: 1, task: 'Bug: выписка по счёту' },
  { id: 2, task: 'Story: оформление кредита' },
];

const columns: ColumnConfig<Row>[] = [
  { key: 'id', name: 'ID', width: 80 },
  { key: 'task', name: 'Задача', width: 320 },
];

function SearchTable({
  size,
  autocomplete = false,
  query,
}: {
  size: SIZE;
  autocomplete?: boolean;
  query: string;
}) {
  return (
    <div data-testid={`search-${size}-${autocomplete ? 'ac' : 'plain'}`}>
      <TableCanvas
        columnConfig={columns}
        rows={rows}
        tableConfig={{
          containerStyle: { height: 150 },
          rowSize: { default: size, showInControl: false },
          searching: {
            enabled: true,
            defaultSearchQuery: query,
            ...(autocomplete && {
              autocomplete: {
                suggestions: [{ label: 'Bug' }, { label: 'Story' }],
                threshold: 0,
              },
            }),
          },
        }}
      />
    </div>
  );
}

const sizes: SIZE[] = ['small', 'medium', 'big'];

/** Поиск с текстом: обычное поле и автокомплит для каждого размера строк. */
export const SearchStates: StoryObj = {
  render: () => (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(2, 420px)',
        gap: 16,
      }}
    >
      {sizes.map((size) => (
        <React.Fragment key={size}>
          <SearchTable size={size} query="Bug" />
          <SearchTable size={size} autocomplete query="Story" />
        </React.Fragment>
      ))}
    </div>
  ),
  play: async ({ canvasElement }) => {
    await canvasElement.ownerDocument.fonts.ready;
    const canvas = within(canvasElement);
    await waitFor(() => {
      expect(canvas.getAllByDisplayValue('Bug')).toHaveLength(3);
      expect(canvas.getAllByDisplayValue('Story')).toHaveLength(3);
    });
    expect(
      canvas.getAllByRole('button', { name: 'Очистить поиск' }),
    ).toHaveLength(3);
    await settle();
  },
};
