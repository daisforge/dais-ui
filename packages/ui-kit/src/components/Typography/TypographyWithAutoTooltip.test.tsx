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
      const labels = ['Первый', 'Второй', 'Третий'];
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
      const { rerender } = render(renderTitles(3, false));
      expect(create).not.toHaveBeenCalled();
      rerender(renderTitles(3, true));
      expect(create).toHaveBeenCalledTimes(1);
      const a = screen.getByText('Первый');
      const b = screen.getByText('Второй');
      const c = screen.getByText('Третий');
      const reads = [a, b, c].map((element) =>
        vi.spyOn(element, 'scrollWidth', 'get'),
      );
      act(() => {
        notify([a, c]);
        notify([a, b]);
      });
      rerender(renderTitles(2, true));
      expect(unobserve).toHaveBeenCalledWith(c);
      expect(reads.map((read) => read.mock.calls.length)).toEqual([0, 0, 0]);
      act(() => {
        vi.advanceTimersByTime(40);
      });
      expect(reads.map((read) => read.mock.calls.length)).toEqual([1, 1, 0]);
    } finally {
      vi.useRealTimers();
    }
  });

  it('пересчитывает обрезку при смене BodyM на H1 и обратно без изменения ширины', () => {
    vi.spyOn(Element.prototype, 'clientWidth', 'get').mockReturnValue(100);
    const width = vi.spyOn(Element.prototype, 'scrollWidth', 'get');
    width.mockReturnValue(90);
    const heading = (variant: 'BodyM' | 'H1') => (
      <TypographyWithAutoTooltip variant={variant} truncateByWords lines={2}>
        {title}
      </TypographyWithAutoTooltip>
    );

    const { rerender } = render(heading('BodyM'));
    expect(screen.getByText(title)).toBeTruthy();

    width.mockImplementation(function (this: Element) {
      return this.textContent?.startsWith('Подтверждённый') ? 150 : 90;
    });
    rerender(heading('H1'));
    expect(screen.getByText('Подтверждённый')).toBeTruthy();
    expect(screen.getByText('эффект')).toBeTruthy();

    width.mockReturnValue(90);
    rerender(heading('BodyM'));
    expect(screen.getByText(title)).toBeTruthy();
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
