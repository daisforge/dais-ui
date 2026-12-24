import type { GridSelection } from '@daisforge/glide-data-grid';
import { renderHook } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';

import type { TransferColumnConfig } from '../types';
import { useCopy } from './useCopy';

afterEach(() => {
  vi.unstubAllGlobals();
});

describe('useCopy', () => {
  it('вызывает onBeforeCopy, если диапазон стека покрыт активным диапазоном', () => {
    let clipboardValue = 'прежнее содержимое';
    const writeText = vi.fn(async (value: string) => {
      clipboardValue = value;
    });
    vi.stubGlobal('navigator', { clipboard: { writeText } });

    const onBeforeCopy = vi.fn((_data: string[][]) => false as const);
    const columns: TransferColumnConfig[] = [
      { key: 'a', name: 'A', isServiceColumn: false },
      { key: 'b', name: 'B', isServiceColumn: false },
    ];
    const selection = {
      current: {
        cell: [0, 0],
        range: { x: 0, y: 0, width: 2, height: 1 },
        rangeStack: [{ x: 1, y: 0, width: 1, height: 1 }],
      },
      columns: undefined,
      rows: undefined,
    } as unknown as GridSelection;

    const { result } = renderHook(() =>
      useCopy({
        cellTransferConfig: { onBeforeCopy },
        columns,
        flattenedRows: [{ a: 'A1', b: 'B1' }],
        selectionRef: { current: selection },
      }),
    );

    result.current.handleCopy();

    expect(onBeforeCopy).toHaveBeenCalledWith(
      [['A1', 'B1']],
      expect.objectContaining({
        range: { x: 0, y: 0, width: 2, height: 1 },
      }),
    );
    expect(writeText).not.toHaveBeenCalled();
    expect(clipboardValue).toBe('прежнее содержимое');
  });
});
