import { cleanup, render, renderHook } from '@testing-library/react';
import React, { type ReactNode } from 'react';
import { afterEach, describe, expect, it } from 'vitest';

import type { ControlBlockButtonProps } from '../../widgets/control-block/control-block-button.types';
import styles from '../RowsGrouping.module.css';
import { useGetRowsGroupingBtnProps } from '../useGetRowsGroupingBtnProps';

afterEach(cleanup);

const getButtonProps = (groupedCols: string[]) =>
  renderHook(() =>
    useGetRowsGroupingBtnProps({
      tableConfig: {
        rowsGrouping: {
          rowKeyGetter: () => 1,
          groupByState: [groupedCols, () => undefined],
        },
      },
      columnConfig: [
        { key: 'sport', name: 'Sport', rowsGrouping: {} },
        { key: 'country', name: 'Country', rowsGrouping: {} },
      ],
      isActivatedRowsGrouping: true,
      rowSize: 'medium',
      groupedCols,
      setGroupedCols: () => undefined,
    }),
  ).result.current.rowsGroupingButtonProps as ControlBlockButtonProps;

describe('useGetRowsGroupingBtnProps: стили', () => {
  it('«Сбросить все» несёт прежний класс и класс модуля, CSS меню не нужен', () => {
    const { dropdown } = getButtonProps(['sport']);
    const reset = dropdown?.items?.find((item) => item.value === 'reset');

    expect(reset?.className?.split(' ')).toEqual([
      'reset-groups-btn',
      styles.resetItem,
    ]);
    expect(dropdown && '$css' in dropdown).toBe(false);
  });

  it('счётчик выбранных колонок — span с классом модуля', () => {
    const { contentRight } = getButtonProps(['sport', 'country']);
    const { container } = render(<>{contentRight as ReactNode}</>);
    const counter = container.querySelector('span');

    expect(counter?.textContent).toBe('2');
    expect(counter?.classList.contains(styles.counter)).toBe(true);
  });

  it('без выбранных колонок счётчика нет', () => {
    expect(getButtonProps([]).contentRight).toBe(false);
  });
});
