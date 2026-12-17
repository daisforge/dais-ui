import { act, cleanup, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { TypographyWithAutoTooltip } from './TypographyWithAutoTooltip';

describe('TypographyWithAutoTooltip', () => {
  beforeEach(() =>
    vi.stubGlobal('matchMedia', () => ({
      matches: false,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
    })),
  );
  afterEach(() => {
    cleanup();
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  it('сохраняет изменения разных заголовков за кадр и пропускает снятую подписку', () => {
    vi.useFakeTimers();
    try {
      let notify: (targets: Element[]) => void;
      const observe = vi.fn();
      const unobserve = vi.fn();
      const create = vi.fn();
      vi.stubGlobal(
        'ResizeObserver',
        class {
          constructor(callback: (entries: { target: Element }[]) => void) {
            create();
            notify = (targets) =>
              callback(targets.map((target) => ({ target })));
          }
          observe = observe;
          unobserve = unobserve;
        },
      );
      const labels = [
        'Первый текст',
        'Второй текст',
        'Третий текст',
        'Снятый текст',
      ];
      const renderTitles = (count: number, byWords: boolean) => (
        <>
          {labels.slice(0, count).map((label) => (
            <TypographyWithAutoTooltip
              key={label}
              variant="BodyM"
              truncateByWords={byWords}
            >
              {label}
            </TypographyWithAutoTooltip>
          ))}
        </>
      );
      const { rerender } = render(renderTitles(4, false));
      expect(create).not.toHaveBeenCalled();
      rerender(renderTitles(4, true));
      expect(create).toHaveBeenCalledTimes(1);
      const a = screen.getByText('Первый текст');
      const b = screen.getByText('Второй текст');
      const c = screen.getByText('Третий текст');
      const removed = screen.getByText('Снятый текст');
      for (const element of [a, b, c, removed]) {
        vi.spyOn(element, 'clientWidth', 'get').mockReturnValue(100);
        vi.spyOn(element, 'scrollWidth', 'get').mockReturnValue(150);
      }
      act(() => {
        notify([a, removed]);
        notify([b]);
      });
      rerender(renderTitles(3, true));
      expect(unobserve).toHaveBeenCalledWith(removed);
      expect(screen.getByText('Первый текст')).toBeTruthy();
      act(() => {
        vi.advanceTimersByTime(40);
      });
      expect(screen.getByText('Первый')).toBeTruthy();
      expect(screen.getByText('Второй')).toBeTruthy();
      expect(screen.getByText('Третий текст')).toBeTruthy();
      expect(screen.queryByText('Снятый')).toBeNull();
    } finally {
      vi.useRealTimers();
    }
  });
});
