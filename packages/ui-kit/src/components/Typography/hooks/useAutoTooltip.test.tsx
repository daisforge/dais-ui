import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
} from '@testing-library/react';
import { afterEach, expect, it, vi } from 'vitest';

import type { TooltipProps } from '../../Tooltip';
import { useAutoTooltip } from './useAutoTooltip';

vi.mock('../../Tooltip', async () => ({
  Tooltip: (await import('react')).forwardRef<HTMLDivElement, TooltipProps>(
    ({ opened, placement }, ref) => (
      <div
        ref={ref}
        role="tooltip"
        hidden={!opened}
        data-placement={placement}
      />
    ),
  ),
}));

function Label({ always = true }: { always?: boolean }) {
  const { ref, onMouseEnter, onMouseLeave, tooltip } =
    useAutoTooltip<HTMLSpanElement>('Подсказка', {
      always,
      lines: 2,
      tooltipProps: { mouseEnterDelay: 0, mouseLeaveDelay: 1000 },
    });
  return (
    <span ref={ref} onMouseEnter={onMouseEnter} onMouseLeave={onMouseLeave}>
      Текст{tooltip}
    </span>
  );
}

afterEach(() => {
  cleanup();
  vi.useRealTimers();
  vi.restoreAllMocks();
});

it('выбирает низ у верхнего края уже в первом открытом кадре', () => {
  vi.useFakeTimers();
  vi.spyOn(HTMLElement.prototype, 'getBoundingClientRect').mockImplementation(
    function (this: HTMLElement) {
      return this.hidden ? new DOMRect() : new DOMRect(0, 16, 100, 32);
    },
  );
  render(<Label />);
  fireEvent.mouseEnter(screen.getByText('Текст'));
  act(() => vi.advanceTimersByTime(0));
  act(() => vi.advanceTimersToNextFrame());
  expect(screen.getByRole('tooltip').getAttribute('data-placement')).toBe(
    'bottom',
  );
});

it('убирает подсказку при повторном наведении после расширения колонки', () => {
  vi.useFakeTimers();
  render(<Label always={false} />);
  const label = screen.getByText('Текст');
  let width = 100;
  Object.defineProperties(label, {
    scrollWidth: { value: 200 },
    clientWidth: { get: () => width },
  });
  fireEvent.mouseEnter(label);
  act(() => vi.advanceTimersByTime(0));
  act(() => vi.advanceTimersToNextFrame());
  expect(screen.getByRole('tooltip')).toBeTruthy();

  fireEvent.mouseLeave(label);
  width = 250;
  fireEvent.mouseEnter(label);
  expect(screen.queryByRole('tooltip')).toBeNull();
});
