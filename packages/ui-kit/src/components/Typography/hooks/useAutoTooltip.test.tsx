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

function Label() {
  const { ref, onMouseEnter, tooltip } = useAutoTooltip<HTMLSpanElement>(
    'Подсказка',
    {
      always: true,
      tooltipProps: { mouseEnterDelay: 0 },
    },
  );
  return (
    <span ref={ref} onMouseEnter={onMouseEnter}>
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
