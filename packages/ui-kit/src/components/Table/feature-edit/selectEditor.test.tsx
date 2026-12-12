import { act, cleanup, render } from '@testing-library/react';
import React, { type ComponentProps, StrictMode } from 'react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { SelectEditor } from './selectEditor';

// Считаем только автоклик редактора, раскрытие списка sdds здесь не нужно
vi.mock('@ui-kit/components/Combobox', async () => {
  const { createElement, forwardRef } = await import('react');
  return {
    Combobox: forwardRef<HTMLInputElement>((_, ref) =>
      createElement('input', { ref }),
    ),
  };
});

type Row = { id: number; status: string };

// Редактору нужны только key колонки и настройки editingCell; остальные поля
// RenderEditCellProps заполняет react-data-grid
const props = {
  row: { id: 1, status: 'open' },
  column: { key: 'status' },
  columnConfig: {
    key: 'status',
    editingCell: {
      component: 'select',
      options: {
        type: 'constant',
        options: [{ value: 'open', text: 'Открыт' }],
      },
    },
  },
  onRowChange: () => undefined,
} as unknown as ComponentProps<typeof SelectEditor<Row, unknown>>;

describe('Table SelectEditor: автоклик при открытии', () => {
  let click: ReturnType<typeof vi.spyOn>;

  beforeEach(() => {
    vi.useFakeTimers();
    click = vi.spyOn(HTMLElement.prototype, 'click');
  });
  afterEach(() => {
    cleanup();
    vi.restoreAllMocks();
    vi.useRealTimers();
  });

  it('в StrictMode кликает по полю один раз', () => {
    render(
      <StrictMode>
        <SelectEditor {...props} />
      </StrictMode>,
    );
    act(() => {
      vi.runAllTimers();
    });

    expect(click).toHaveBeenCalledTimes(1);
  });
});
