import { act, renderHook } from '@testing-library/react';
import type { PointerEvent } from 'react';
import { describe, expect, it, vi } from 'vitest';

import { EMPTY_SELECTION } from './gridSelection';
import { useGridInteractionGuard } from './useGridInteractionGuard';

const rows = [{ id: 10 }, { id: 20 }];
const columns = [{ id: 'name' }, { id: 'id' }];
const data = {
  rows,
  rowKey: (row: (typeof rows)[number]) => row.id,
  criteria: {},
  loading: false,
};
const view = { rows, columns, data };
const patternSource = { x: 0, y: 0, width: 1, height: 1 };
const pattern = {
  patternSource,
  fillDestination: { ...patternSource, height: 2 },
};

function beginDrag(
  beginGesture: (event: PointerEvent<HTMLDivElement>) => void,
) {
  const target = document.createElement('div');
  target.className = 'gdg-table';
  // Для начала жеста хук читает только цель, кнопку и pointerId.
  beginGesture({
    target,
    button: 0,
    pointerId: 7,
  } as unknown as PointerEvent<HTMLDivElement>);
}

describe('обновление грида во время взаимодействия', () => {
  it.each([
    { title: 'добавление в конец', next: [...rows, { id: 30 }], allowed: true },
    {
      title: 'добавление и замена',
      next: [{ id: 30 }, rows[1]!, { id: 40 }],
      allowed: false,
    },
    { title: 'перестановка', next: [...rows].reverse(), allowed: false },
    { title: 'удаление', next: rows.slice(0, 1), allowed: false },
  ])('выделение мышью и заполнение: $title', ({ next, allowed }) => {
    const onGridSelectionChange = vi.fn();
    const onFillPattern = vi.fn();
    const editor = { current: undefined };
    const { result, rerender } = renderHook(
      (v) =>
        useGridInteractionGuard(v, editor, {
          onGridSelectionChange,
          onFillPattern,
        }),
      { initialProps: view },
    );
    beginDrag(result.current.beginGesture);

    rerender({ ...view, rows: next, data: { ...data, rows: next } });
    result.current.handlers.onGridSelectionChange(EMPTY_SELECTION);
    const preventDefault = vi.fn();
    result.current.handlers.onFillPattern({
      ...pattern,
      preventDefault,
    });
    expect(onGridSelectionChange).toHaveBeenCalledTimes(allowed ? 1 : 0);
    expect(onFillPattern).toHaveBeenCalledTimes(allowed ? 1 : 0);
    expect(preventDefault).toHaveBeenCalledTimes(allowed ? 0 : 1);
  });

  it('дозагрузка с исчезновением хвоста заглушек не прерывает жест на данных', () => {
    const placeholder = { id: -1 };
    const rowKey = vi.fn(data.rowKey);
    const onFillPattern = vi.fn();
    const onGridSelectionChange = vi.fn();
    const editor = { current: undefined };
    const { result, rerender } = renderHook(
      (v) =>
        useGridInteractionGuard(v, editor, {
          onFillPattern,
          onGridSelectionChange,
        }),
      {
        initialProps: {
          ...view,
          rows: [...rows, placeholder, placeholder],
          data: { ...data, rowKey },
        },
      },
    );
    beginDrag(result.current.beginGesture);

    const next = [...rows.map((row) => ({ ...row })), { id: 30 }];
    rerender({ ...view, rows: next, data: { ...data, rows: next, rowKey } });
    result.current.handlers.onGridSelectionChange(EMPTY_SELECTION);
    result.current.handlers.onFillPattern({
      ...pattern,
      preventDefault: vi.fn(),
    });
    expect(onGridSelectionChange).toHaveBeenCalledOnce();
    expect(onFillPattern).toHaveBeenCalledOnce();
    expect(rowKey).not.toHaveBeenCalledWith(placeholder);
  });

  it('без ключа обновление другого поля строки не отменяет редактор и протяжку', () => {
    const onCellsEdited = vi.fn();
    const onFillPattern = vi.fn();
    const editor = { current: [0, 0] as const };
    const records = rows.map((row) => ({ ...row, name: 'исходное значение' }));
    const { result, rerender } = renderHook(
      (v) =>
        useGridInteractionGuard(v, editor, { onCellsEdited, onFillPattern }),
      { initialProps: { rows: records, columns } },
    );
    beginDrag(result.current.beginGesture);

    rerender({
      rows: records.map((row) => ({ ...row, name: 'обновлено' })),
      columns,
    });
    result.current.handlers.onCellsEdited([]);
    result.current.handlers.onFillPattern({
      ...pattern,
      preventDefault: vi.fn(),
    });
    expect(onCellsEdited).toHaveBeenCalledOnce();
    expect(onFillPattern).toHaveBeenCalledOnce();
  });

  it('оставляет редактор на той же записи, блокирует запись после замены записи под ним', () => {
    const onCellsEdited = vi.fn();
    const editor = { current: [0, 0] as readonly [number, number] | undefined };
    const { result, rerender } = renderHook(
      (v) => useGridInteractionGuard(v, editor, { onCellsEdited }),
      { initialProps: view },
    );
    rerender({ ...view, rows: rows.map((row) => ({ ...row })) });
    result.current.handlers.onCellsEdited([]);
    expect(onCellsEdited).toHaveBeenCalledTimes(1);
    rerender({ ...view, rows: [...rows].reverse() });
    expect(result.current.handlers.onCellsEdited([])).toBe(true);
    expect(onCellsEdited).toHaveBeenCalledTimes(1);
  });

  it.each([true, false])(
    'отменяет запись и не вычисляет ключ заглушки, loading=%s',
    (loading) => {
      const records = [{ record: { id: 1 } }];
      const rowKey = vi.fn((row: (typeof records)[number]) => row.record.id);
      const onCellsEdited = vi.fn();
      const editor = {
        current: [0, 0] as readonly [number, number] | undefined,
      };
      const selectionData = {
        rows: records,
        rowKey,
        criteria: {},
        loading: false,
      };
      const { result, rerender } = renderHook(
        (currentView) =>
          useGridInteractionGuard(currentView, editor, { onCellsEdited }),
        { initialProps: { rows: records, columns, data: selectionData } },
      );

      rerender({
        rows: [{} as (typeof records)[number]],
        columns,
        data: { ...selectionData, rows: loading ? records : [], loading },
      });

      expect(rowKey).not.toHaveBeenCalled();
      expect(result.current.handlers.onCellsEdited([])).toBe(true);
      expect(onCellsEdited).not.toHaveBeenCalled();
    },
  );

  it('прерывает действующую протяжку при перестановке, не затрагивает законченный жест', async () => {
    const onSelectionCleared = vi.fn();
    const editor = { current: undefined };
    const { result, rerender } = renderHook(
      (v) => useGridInteractionGuard(v, editor, { onSelectionCleared }),
      { initialProps: view },
    );
    const down = () => act(() => beginDrag(result.current.beginGesture));
    down();
    rerender({ ...view, columns: [...columns].reverse() });
    result.current.handlers.onSelectionCleared();
    expect(onSelectionCleared).not.toHaveBeenCalled();
    down();
    act(() =>
      window.dispatchEvent(
        Object.assign(new Event('pointerup'), { pointerId: 7 }),
      ),
    );
    await new Promise<void>((resolve) => {
      setTimeout(resolve, 0);
    });
    rerender(view);
    result.current.handlers.onSelectionCleared();
    expect(onSelectionCleared).toHaveBeenCalledTimes(1);
  });
});
