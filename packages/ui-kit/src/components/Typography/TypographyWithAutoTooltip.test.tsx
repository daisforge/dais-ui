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

  it.each([
    ['variant', { variant: 'BodyM' }, { variant: 'H1' }],
    [
      'bold',
      { variant: 'BodyM', bold: false },
      { variant: 'BodyM', bold: true },
    ],
    [
      'medium',
      { variant: 'BodyM', medium: false },
      { variant: 'BodyM', medium: true },
    ],
    [
      'extraBold',
      { variant: 'BodyM', extraBold: false },
      { variant: 'BodyM', extraBold: true },
    ],
    [
      'isItalic',
      { variant: 'BodyM', isItalic: false },
      { variant: 'BodyM', isItalic: true },
    ],
    [
      'isNumeric',
      { variant: 'BodyM', isNumeric: false },
      { variant: 'BodyM', isNumeric: true },
    ],
    ['size', { variant: 'BodyM' }, { variant: 'BodyM', size: 'm' }],
  ] as const)(
    'пересчитывает обрезку при смене %s в обе стороны без изменения ширины',
    (_, initial, changed) => {
      vi.spyOn(Element.prototype, 'clientWidth', 'get').mockReturnValue(100);
      const width = vi.spyOn(Element.prototype, 'scrollWidth', 'get');
      width.mockReturnValue(90);
      const heading = (props: typeof initial | typeof changed) => (
        <TypographyWithAutoTooltip {...props} truncateByWords lines={2}>
          {title}
        </TypographyWithAutoTooltip>
      );

      const { rerender } = render(heading(initial));
      expect(screen.getByText(title)).toBeTruthy();

      width.mockImplementation(function (this: Element) {
        return this.textContent?.startsWith('Подтверждённый') ? 150 : 90;
      });
      rerender(heading(changed));
      expect(screen.getByText('Подтверждённый')).toBeTruthy();
      expect(screen.getByText('эффект')).toBeTruthy();

      width.mockReturnValue(90);
      rerender(heading(initial));
      expect(screen.getByText(title)).toBeTruthy();
    },
  );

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
    fireEvent.mouseEnter(word);
    await waitFor(() => expect(screen.getByText(title)).toBeTruthy());
  });

  it('не показывает подсказку, если весь заголовок помещается', async () => {
    vi.spyOn(Element.prototype, 'clientWidth', 'get').mockReturnValue(200);
    vi.spyOn(Element.prototype, 'scrollWidth', 'get').mockReturnValue(170);
    vi.spyOn(Element.prototype, 'clientHeight', 'get').mockReturnValue(20);
    vi.spyOn(Element.prototype, 'scrollHeight', 'get').mockReturnValue(20);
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

  it('закрывает подсказку при повторном наведении, если текст уже помещается', async () => {
    render(
      <TypographyWithAutoTooltip
        variant="BodyM"
        tooltipText="Полное название"
        lines={2}
        tooltipProps={{ mouseEnterDelay: 0, mouseLeaveDelay: 1000 }}
      >
        {title}
      </TypographyWithAutoTooltip>,
    );
    let width = 100;
    const label = screen.getByText(title);
    Object.defineProperties(label, {
      scrollWidth: { value: 200 },
      clientWidth: { get: () => width },
    });
    fireEvent.mouseEnter(label);
    await waitFor(() =>
      expect(
        screen.getByText('Полное название').closest('.popover-open'),
      ).toBeTruthy(),
    );

    const currentLabel = screen.getByText(title);
    fireEvent.mouseLeave(currentLabel);
    width = 250;
    fireEvent.mouseEnter(currentLabel);
    expect(screen.queryByText('Полное название')).toBeNull();
  });

  it('закрывает подсказку при сдвиге текста до окончания задержки ухода', async () => {
    let top = 100;
    vi.spyOn(HTMLElement.prototype, 'getBoundingClientRect').mockImplementation(
      () => new DOMRect(0, top, 100, 20),
    );
    const onDismiss = vi.fn();
    const { container } = render(
      <TypographyWithAutoTooltip
        variant="BodyM"
        tooltipText="Полное название"
        lines={2}
        tooltipProps={{ mouseEnterDelay: 0, mouseLeaveDelay: 30000, onDismiss }}
      >
        {title}
      </TypographyWithAutoTooltip>,
    );
    const label = screen.getByText(title);
    Object.defineProperty(label, 'scrollWidth', { value: 200 });
    fireEvent.mouseEnter(label);
    await waitFor(() =>
      expect(
        screen.getByText('Полное название').closest('.popover-open'),
      ).toBeTruthy(),
    );
    fireEvent.mouseLeave(screen.getByText(title));
    top -= 12;
    fireEvent.scroll(container);
    expect(onDismiss).toHaveBeenCalledWith('scroll');
    expect(screen.queryByText('Полное название')).toBeNull();
  });
});
