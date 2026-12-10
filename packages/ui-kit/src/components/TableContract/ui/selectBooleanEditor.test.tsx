import { act, cleanup, render } from '@testing-library/react';
import React, { type ComponentProps, StrictMode } from 'react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { SelectBooleanEditor } from './selectBooleanEditor';

// Считаем только автоклик редактора, раскрытие списка sdds здесь не нужно
vi.mock('@ui-kit/components/Select', async () => {
  const { createElement, forwardRef } = await import('react');
  return {
    Select: forwardRef<HTMLButtonElement>((_, ref) =>
      createElement('button', { ref, type: 'button' }),
    ),
  };
});

type Row = { id: number; active: boolean };

// Редактору нужен только key колонки; остальные поля RenderEditCellProps
// заполняет react-data-grid
const props = {
  row: { id: 1, active: true },
  column: { key: 'active' },
  onRowChange: () => undefined,
} as unknown as ComponentProps<typeof SelectBooleanEditor<Row, unknown>>;

describe('TableContract SelectBooleanEditor: автоклик при открытии', () => {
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
        <SelectBooleanEditor {...props} />
      </StrictMode>,
    );
    act(() => {
      vi.runAllTimers();
    });

    expect(click).toHaveBeenCalledTimes(1);
  });
});
