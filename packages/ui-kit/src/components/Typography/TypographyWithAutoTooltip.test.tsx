import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { TypographyWithAutoTooltip } from './TypographyWithAutoTooltip';

const title = 'Подтверждённый эффект';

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

  it('показывает полный текст, когда обрезано только первое слово', async () => {
    vi.spyOn(Element.prototype, 'clientWidth', 'get').mockReturnValue(100);
    vi.spyOn(Element.prototype, 'scrollWidth', 'get').mockImplementation(
      function (this: Element) {
        return this.textContent?.startsWith('Подтверждённый') &&
          this.childElementCount === 0
          ? 150
          : 100;
      },
    );
    render(
      <TypographyWithAutoTooltip
        variant="BodyM"
        lines={2}
        truncateByWords
        tooltipProps={{ mouseEnterDelay: 0 }}
      >
        {title}
      </TypographyWithAutoTooltip>,
    );
    const word = screen.getByText('Подтверждённый');
    expect(screen.getByText('эффект')).toBeTruthy();
    fireEvent.mouseEnter(word);
    await waitFor(() => expect(screen.getByText(title)).toBeTruthy());
  });

  it('не показывает подсказку, если весь заголовок помещается', async () => {
    vi.useFakeTimers();
    try {
      render(
        <TypographyWithAutoTooltip
          variant="BodyM"
          truncateByWords
          tooltipText="Подсказка"
        >
          {title}
        </TypographyWithAutoTooltip>,
      );
      fireEvent.mouseEnter(screen.getByText(title));
      await act(async () => {
        await vi.advanceTimersByTimeAsync(600);
      });
      expect(screen.queryByText('Подсказка')).toBeNull();
    } finally {
      vi.useRealTimers();
    }
  });

  it('без нового режима сохраняет обычный текст и заданную подсказку', async () => {
    render(
      <TypographyWithAutoTooltip
        variant="BodyM"
        lines={2}
        tooltipText="Полное название"
        tooltipProps={{ mouseEnterDelay: 0 }}
      >
        {title}
      </TypographyWithAutoTooltip>,
    );
    const label = screen.getByText(title);
    Object.defineProperty(label, 'scrollWidth', { value: 200 });

    fireEvent.mouseEnter(label);
    await waitFor(() =>
      expect(screen.getByText('Полное название')).toBeTruthy(),
    );
  });
});
