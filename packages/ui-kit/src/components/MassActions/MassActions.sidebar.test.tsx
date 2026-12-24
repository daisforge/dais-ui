import { cleanup, renderHook } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { ANIMATION_COMPLETE_DELAY } from './constants';
import { useMassActionsSidebar } from './hooks/useMassActionsSidebar';

const makeOptions = (isCollapsed: boolean) => ({
  isCollapsed,
  setIsCollapsed: vi.fn(),
  calculatePositionForState: vi.fn(() => 150),
  calculatePosition: vi.fn(),
  setTranslateX: vi.fn(),
  shouldApplySidebarOffsetRef: { current: false },
  getContainerWidth: () => 1000,
});

describe('useMassActionsSidebar', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });
  afterEach(() => {
    cleanup();
    vi.clearAllTimers();
    vi.useRealTimers();
  });

  it.each([
    ['открытии', false, true],
    ['закрытии', true, false],
  ] as const)(
    'после размонтирования не уточняет позицию при %s сайдбара',
    (_, isCollapsed, isOpen) => {
      const options = makeOptions(isCollapsed);
      const { rerender, unmount } = renderHook(
        (open: boolean) =>
          useMassActionsSidebar({
            ...options,
            sidebarConfig: { isOpen: open, width: 300 },
          }),
        { initialProps: !isOpen },
      );
      options.calculatePosition.mockClear();

      rerender(isOpen);
      unmount();
      vi.advanceTimersByTime(ANIMATION_COMPLETE_DELAY);

      expect(options.setIsCollapsed).toHaveBeenCalledWith(isOpen);
      expect(options.calculatePosition).not.toHaveBeenCalled();
    },
  );

  it.each([
    ['открытии', false, true],
    ['закрытии', true, false],
  ] as const)(
    'уточняет позицию после анимации при %s сайдбара, даже если эффект перезапустился',
    (_, isCollapsed, isOpen) => {
      const options = makeOptions(isCollapsed);
      // Новая функция на каждый рендер — как у потребителя с инлайн-колбэком:
      // эффект перезапускается во время анимации
      const { rerender } = renderHook(
        ({ open }: { open: boolean }) =>
          useMassActionsSidebar({
            ...options,
            getContainerWidth: () => 1000,
            sidebarConfig: { isOpen: open, width: 300 },
          }),
        { initialProps: { open: !isOpen } },
      );

      rerender({ open: isOpen });
      rerender({ open: isOpen });
      options.calculatePosition.mockClear();
      vi.advanceTimersByTime(ANIMATION_COMPLETE_DELAY);

      expect(options.calculatePosition).toHaveBeenCalledTimes(1);
    },
  );
});
