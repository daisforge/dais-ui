import { act, fireEvent, render, screen } from '@testing-library/react';
import { isTextOverflowed } from '@ui-kit/components/Typography/utils/isTextOverflowed';
import { afterEach, beforeEach, expect, it, vi } from 'vitest';

import { ChartCardTitle } from './ChartCardHeading';
import { TruncatedText } from './TruncatedText';

vi.mock('@ui-kit/components/Typography/utils/isTextOverflowed', () => ({
  isTextOverflowed: vi.fn(() => false),
}));

beforeEach(() => {
  vi.useFakeTimers();
  // Подсказка ДС читает matchMedia, а в jsdom его нет.
  vi.stubGlobal('matchMedia', () => ({
    matches: false,
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
  }));
});
afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
  vi.mocked(isTextOverflowed).mockReturnValue(false);
});

function hover(element: HTMLElement) {
  fireEvent.mouseEnter(element);
  act(() => {
    vi.advanceTimersByTime(600);
  });
}

it('показывает подсказку ДС только у обрезанного текста и без атрибута title', () => {
  render(<TruncatedText text="Платёжные сервисы" />);
  const text = screen.getByText('Платёжные сервисы');
  expect(text.closest('[title]')).toBeNull();

  hover(text);
  expect(screen.queryByRole('tooltip')).toBeNull();
  fireEvent.mouseLeave(text);

  vi.mocked(isTextOverflowed).mockReturnValue(true);
  hover(text);
  expect(screen.getByRole('tooltip').textContent).toBe('Платёжные сервисы');

  fireEvent.mouseLeave(text);
  expect(screen.queryByRole('tooltip')).toBeNull();
});

it('показывает состав «Прочего» и без обрезки и держит короткие слова у соседних', () => {
  render(
    <TruncatedText
      text="Прочее в отчёте"
      tooltip="Прочее: Аренда, Связь"
      alwaysTooltip
    />,
  );
  const text = screen.getByText('Прочее в отчёте');
  expect(text.textContent).toBe('Прочее в отчёте');

  hover(text);
  expect(screen.getByRole('tooltip').textContent).toBe('Прочее: Аренда, Связь');
});

it('учитывает однострочный заголовок и обе задержки его подсказки', () => {
  vi.mocked(isTextOverflowed).mockImplementation(
    (_element, lines, lineClamped) => lines === 1 && !!lineClamped,
  );
  render(
    <ChartCardTitle
      as="h3"
      text="Расходы по направлениям"
      titleLines={1}
      titleTooltipProps={{
        text: 'Полный заголовок расходов',
        mouseEnterDelay: 100,
        mouseLeaveDelay: 150,
      }}
    />,
  );
  const heading = screen.getByRole('heading', {
    name: /^Расходы\s+по\s+направлениям$/,
  });
  const advance = (ms: number) =>
    act(() => {
      vi.advanceTimersByTime(ms);
    });

  fireEvent.mouseEnter(heading);
  advance(99);
  expect(screen.queryByRole('tooltip')).toBeNull();
  advance(1);
  expect(screen.getByRole('tooltip').textContent).toBe(
    'Полный заголовок расходов',
  );

  fireEvent.mouseLeave(heading);
  advance(149);
  expect(screen.queryByRole('tooltip')).not.toBeNull();
  advance(1);
  expect(screen.queryByRole('tooltip')).toBeNull();
});

it('показывает полный заголовок, если обрезалось слово и поместились обе строки', () => {
  vi.spyOn(Element.prototype, 'clientWidth', 'get').mockReturnValue(130);
  vi.spyOn(Element.prototype, 'scrollWidth', 'get').mockImplementation(
    function (this: Element) {
      const text = this.textContent;
      const unwrapped = this.tagName === 'H3' && this.childElementCount === 0;
      return text === 'Подтверждённый' ||
        (unwrapped && text === 'Подтверждённый эффект')
        ? 150
        : 130;
    },
  );
  render(
    <ChartCardTitle
      as="h3"
      text="Подтверждённый эффект"
      fullText="Подтверждённый эффект инициативы"
    />,
  );
  const heading = screen.getByRole('heading', {
    name: 'Подтверждённый эффект',
  });

  hover(heading);
  expect(screen.getByRole('tooltip').textContent).toBe(
    'Подтверждённый эффект инициативы',
  );
  fireEvent.mouseLeave(heading);
});

it('не переключает перенос заголовка по кругу, если переполнение меньше пикселя', () => {
  // Слово шире строки на долю пикселя: у заголовка без групп слов округлённая
  // scrollWidth больше clientWidth, а у самой группы после округления равна ей.
  vi.spyOn(Element.prototype, 'clientWidth', 'get').mockReturnValue(130);
  vi.spyOn(Element.prototype, 'scrollWidth', 'get').mockImplementation(
    function (this: Element) {
      return this.tagName === 'H3' && this.childElementCount === 0 ? 131 : 130;
    },
  );

  render(<ChartCardTitle as="h3" text="Подтверждённый эффект" />);

  expect(
    screen.getByRole('heading', { name: 'Подтверждённый эффект' }),
  ).toBeDefined();
});
