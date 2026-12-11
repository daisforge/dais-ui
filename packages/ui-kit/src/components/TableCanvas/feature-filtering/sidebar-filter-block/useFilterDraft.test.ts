import { act, renderHook } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

import { useFilterDraft } from './useFilterDraft';

describe('Черновик фильтров сайдбара', () => {
  it('в legacy берёт новое внешнее состояние и применяет весь черновик', () => {
    const setApplied = vi.fn();
    const { result, rerender } = renderHook(
      (applied) => useFilterDraft(applied, setApplied, false),
      { initialProps: { input: 'исходное значение', status: 'a' } },
    );

    act(() =>
      result.current.setLocalFilters({ input: 'черновик', status: 'a' }),
    );
    rerender({ input: 'исходное значение', status: 'b' });
    expect(result.current.localFilters).toEqual({
      input: 'исходное значение',
      status: 'b',
    });
    expect(result.current.isDirty).toBe(false);

    act(() =>
      result.current.setLocalFilters({
        input: 'применяемое значение',
        status: 'b',
      }),
    );
    act(() => result.current.apply());
    expect(setApplied.mock.calls).toEqual([
      [{ input: 'применяемое значение', status: 'b' }],
    ]);
  });

  it('сохраняет правки полей при изменении другого применённого фильтра', () => {
    const setApplied = vi.fn();
    const { result, rerender } = renderHook(
      (applied) => useFilterDraft(applied, setApplied),
      { initialProps: { input: 'старый текст', status: ['a'] } },
    );

    act(() =>
      result.current.setLocalFilters((prev) => ({
        ...prev,
        input: 'черновик',
      })),
    );
    rerender({ input: 'старый текст', status: ['b'] });
    expect(result.current.localFilters).toEqual({
      input: 'черновик',
      status: ['b'],
    });
    expect(result.current.isDirty).toBe(true);
    act(() => result.current.apply());
    const apply = setApplied.mock.calls[0]?.[0];
    expect(apply({ input: 'старый текст', status: ['c'] })).toEqual({
      input: 'черновик',
      status: ['c'],
    });
  });

  it('сохраняет черновик поля до явной отмены, если это же поле изменилось извне', () => {
    const { result, rerender } = renderHook(
      (applied) => useFilterDraft(applied, undefined),
      { initialProps: { input: 'старый текст' } },
    );
    act(() => result.current.setLocalFilters({ input: 'черновик' }));
    rerender({ input: 'из чипа' });
    expect(result.current.localFilters).toEqual({ input: 'черновик' });
    act(() => result.current.reset());
    expect(result.current.localFilters).toEqual({ input: 'из чипа' });
    expect(result.current.isDirty).toBe(false);
  });
});
