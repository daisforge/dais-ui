import { fireEvent, render, screen } from '@testing-library/react';
import { StrictMode, useState } from 'react';
import { expect, it, vi } from 'vitest';

import type { ControlBlockButtonProps } from '../widgets/control-block/control-block-button.types';
import { useGetRowsGroupingBtnProps } from './useGetRowsGroupingBtnProps';

it('отмечает и снимает числовой пункт в черновике и сообщает о каждом клике один раз', () => {
  const onClick = vi.fn();
  const item = { value: 7, label: 'Седьмая группа' };
  function Grouping() {
    const [groupedCols, setGroupedCols] = useState<string[]>(['7']);
    const { rowsGroupingButtonProps } = useGetRowsGroupingBtnProps({
      tableConfig: {
        rowsGrouping: {
          rowKeyGetter: () => 1,
          groupByState: [groupedCols, setGroupedCols],
          groupButton: { applyMode: 'confirm', defaultCustomItems: [item] },
          domMetadata: { onClick },
        },
      },
      columnConfig: [],
      isActivatedRowsGrouping: true,
      rowSize: 'medium',
      groupedCols,
      setGroupedCols,
    });
    const { dropdown }: ControlBlockButtonProps = rowsGroupingButtonProps;
    return (
      <>
        <button
          type="button"
          onClick={(event) => dropdown?.onItemSelect?.(item, event)}
        >
          {item.label}
        </button>
        {dropdown?.afterList}
        <output>{JSON.stringify(groupedCols)}</output>
      </>
    );
  }
  render(
    <StrictMode>
      <Grouping />
    </StrictMode>,
  );
  const option = screen.getByText(item.label);
  fireEvent.click(option);
  expect(screen.getByRole('status').textContent).toBe('["7"]');
  fireEvent.click(screen.getByText('Применить'));
  expect(screen.getByRole('status').textContent).toBe('[]');
  fireEvent.click(option);
  expect(onClick.mock.calls).toEqual([
    [undefined, { action: 'toggle-group', columnKey: 7, enabled: false }],
    [undefined, { action: 'toggle-group', columnKey: 7, enabled: true }],
  ]);
});
