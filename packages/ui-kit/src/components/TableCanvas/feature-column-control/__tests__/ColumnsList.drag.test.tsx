import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, expect, it, vi } from 'vitest';

import { ColumnsList } from '../ColumnsList';

afterEach(cleanup);

function setup(withHeaderDrag = true) {
  const reorder = vi.fn();
  const view = (revision: string | false, order = ['a', 'b', 'c']) => (
    <ColumnsList
      searchQuery=""
      columnsOrder={order}
      columnConfig={order.map((key) => ({ key, name: key }))}
      columnsControlConfig={{ enable: true, reorderingAside: true }}
      dragRevision={withHeaderDrag ? revision : undefined}
      canMove={withHeaderDrag ? () => true : undefined}
      canDrag={withHeaderDrag ? (key) => key !== 'b' : undefined}
      onColumnsReorder={reorder}
      setPinnedCols={vi.fn()}
      setHiddenCols={vi.fn()}
      colsWithKeyTextMap={new Map()}
      keyText="text"
      tableConfigKeyTextBoolean={false}
      disablePinningSet={new Set()}
      disableHidingSet={new Set()}
      pinnedColsSet={new Set()}
      hiddenColsSet={new Set()}
    />
  );
  const { rerender } = render(view('initial'));
  const source = screen.getByText('a');
  const target = screen.getByText('b');
  const row = target.closest('.drag-item');
  if (!row?.parentElement) throw new Error('Нет строки списка');
  const event = { dataTransfer: { dropEffect: 'none' } };
  fireEvent.dragStart(source, event);
  fireEvent.dragOver(target, event);
  return {
    reorder,
    row,
    gap: () => {
      if (row.parentElement) fireEvent.dragOver(row.parentElement, event);
    },
    leave: () => fireEvent.dragLeave(target, event),
    cancel: () => fireEvent.dragEnd(source, event),
    drop: (element: Element = target) => fireEvent.drop(element, event),
    change: (revision: string | false, order?: string[]) =>
      rerender(view(revision, order)),
  };
}

it('показывает линию на цели без ручки и сохраняет перенос при равных настройках', () => {
  const { row, reorder, change, drop } = setup();
  change('initial');
  expect(row.hasAttribute('draggable')).toBe(false);
  expect(getComputedStyle(row).position).toBe('relative');
  drop();
  expect(reorder).toHaveBeenCalledWith('a', 'b');
});

it.each(['linked', false, 'initial'] as const)(
  'отменяет перенос при изменении связок, доступности или порядка (%s)',
  (revision) => {
    const { change, drop, reorder } = setup();
    change(revision, revision === 'initial' ? ['a', 'c', 'b'] : undefined);
    drop();
    expect(reorder).not.toHaveBeenCalled();
  },
);

it('не применяет последнюю цель при отпускании между строками', () => {
  const { row, drop, reorder } = setup();
  if (!row.parentElement) throw new Error('Нет списка');
  drop(row.parentElement);
  expect(reorder).not.toHaveBeenCalled();
});

it('убирает линию при отмене переноса без drop', () => {
  const { cancel, row, reorder } = setup();
  cancel();
  expect(getComputedStyle(row).position).not.toBe('relative');
  expect(reorder).not.toHaveBeenCalled();
});

it('уход за пределы списка очищает последнее место вставки', () => {
  const { leave, row, drop, reorder } = setup();
  leave();
  expect(getComputedStyle(row).position).not.toBe('relative');
  drop();
  expect(reorder).not.toHaveBeenCalled();
});

it('обычная перестановка из списка работает без headerDrag', () => {
  const { reorder, drop } = setup(false);
  drop();
  expect(reorder).toHaveBeenCalledWith('a', 'b');
});

it('без расширенного режима зазор между строками сохраняет цель', () => {
  const { gap, row, drop, reorder } = setup(false);
  if (!row.parentElement) throw new Error('Нет списка');
  gap();
  drop(row.parentElement);
  expect(reorder).toHaveBeenCalledWith('a', 'b');
});
