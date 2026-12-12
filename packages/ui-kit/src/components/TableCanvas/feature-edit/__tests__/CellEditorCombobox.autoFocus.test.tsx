import { act, cleanup, render } from '@testing-library/react';
import React, { StrictMode } from 'react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { CellEditorCombobox } from '../CellEditorCombobox';

// Считаем только автоклик редактора, раскрытие списка sdds здесь не нужно
vi.mock('@ui-kit/components/Combobox', async () => {
  const { createElement, forwardRef } = await import('react');
  return {
    Combobox: forwardRef<HTMLInputElement>((_, ref) =>
      createElement('input', { ref }),
    ),
  };
});

const renderEditor = (autoFocusType: 'autoFocus' | 'none') =>
  render(
    <StrictMode>
      <CellEditorCombobox
        autoFocusType={autoFocusType}
        cellWidth={200}
        cellHeight={40}
        items={[]}
      />
    </StrictMode>,
  );

describe('CellEditorCombobox: автоклик при открытии', () => {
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
    renderEditor('autoFocus');
    act(() => {
      vi.runAllTimers();
    });

    expect(click).toHaveBeenCalledTimes(1);
  });

  it('с autoFocusType="none" не кликает', () => {
    renderEditor('none');
    act(() => {
      vi.runAllTimers();
    });

    expect(click).not.toHaveBeenCalled();
  });
});
