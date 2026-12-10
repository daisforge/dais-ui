import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { BarChart } from './BarChart';
import type { BarChartDatum, BarChartSeries } from './types';

const series: BarChartSeries[] = [
  {
    key: 'values.actual',
    label: 'Факт',
    futureLabel: 'План',
    color: '#123456',
  },
  { key: 'comparison', label: 'Год назад', color: '#654321' },
];

const data: BarChartDatum[] = [
  {
    id: 'previous',
    label: 'Янв',
    fullLabel: 'Январь 2026',
    values: { 'values.actual': 0, comparison: 83 },
  },
  {
    id: 'current',
    label: 'Фев',
    fullLabel: 'Февраль 2026',
    values: { 'values.actual': -20 },
  },
  {
    id: 'future',
    label: 'Мар',
    fullLabel: 'Март 2026',
    isFuture: true,
    values: { 'values.actual': 121, comparison: null },
  },
  { id: 'empty', label: 'Апр', values: {} },
];

const months = 'янв фев мар апр май июн июл авг сен окт ноя дек'
  .split(' ')
  .map((label, index) => ({
    id: String(index),
    label,
    values: { 'values.actual': index + 10 },
  }));

describe('BarChart', () => {
  beforeEach(() => {
    vi.stubGlobal(
      'ResizeObserver',
      class {
        observe = vi.fn();

        disconnect = vi.fn();
      },
    );
    vi.spyOn(Element.prototype, 'getBoundingClientRect').mockReturnValue(
      new DOMRect(0, 0, 640, 240),
    );
  });

  afterEach(() => {
    cleanup();
    vi.useRealTimers();
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
  });

  it('показывает два ряда, ноль, отрицательное значение и будущий план со штриховкой', () => {
    const { container } = render(
      <BarChart
        data={data}
        series={series}
        reference={{ value: 150, label: 'Цель' }}
        showValueLabels
        minPointSize={4}
        formatTooltipValue={(value) => `${value} шт.`}
        showTooltip={false}
      />,
    );

    expect(screen.queryAllByRole('button')).toHaveLength(0);
    expect(
      screen.getByRole('img', {
        name: 'Январь 2026 · Факт 0 шт. · Год назад 83 шт.',
      }),
    ).toBeDefined();
    expect(
      screen.getByRole('img', { name: 'Март 2026 · План 121 шт.' }),
    ).toBeDefined();
    expect(container.querySelectorAll('path[fill="#123456"]')).toHaveLength(2);
    expect(container.querySelectorAll('path[fill="#654321"]')).toHaveLength(1);
    const pattern = container.querySelector('path[fill^="url(#"]');
    expect(pattern).not.toBeNull();
    expect(
      container.querySelectorAll('g.recharts-reference-line circle'),
    ).toHaveLength(2);
    expect(
      container.querySelector('g.recharts-reference-line text')?.textContent,
    ).toBe('Цель 150');
  });

  it.each([80, '64%'] as const)(
    'ограничивает ширину столбца %s только при заданном maxBarSize',
    (barWidth) => {
      const props = {
        data: data.slice(1, 2),
        series: series.slice(0, 1),
        showYAxis: false,
        showTooltip: false,
        barWidth,
      };
      const { container, rerender } = render(<BarChart {...props} />);
      const getWidth = () =>
        Number(
          container.querySelector('.recharts-rectangle')?.getAttribute('width'),
        );
      expect(getWidth()).toBeGreaterThan(32);

      rerender(<BarChart {...props} maxBarSize={32} />);
      expect(getWidth()).toBe(32);
    },
  );

  it('сохраняет выбор по идентификатору после перестановки и выбирает пропуск мышью', () => {
    const onSelect = vi.fn();
    const { container, rerender } = render(
      <BarChart
        data={data}
        series={series}
        currentId="previous"
        defaultSelectedId="current"
        onSelect={onSelect}
        showTooltip={false}
      />,
    );
    const current = screen.getByRole('button', { name: /Февраль 2026/ });
    expect(current.getAttribute('aria-pressed')).toBe('true');
    expect(current.getAttribute('aria-current')).toBeNull();
    expect(
      screen
        .getByRole('button', { name: /Январь 2026/ })
        .getAttribute('aria-current'),
    ).toBe('true');

    const reordered = [...data].reverse();
    rerender(
      <BarChart
        data={reordered}
        series={series}
        defaultSelectedId="current"
        onSelect={onSelect}
        showTooltip={false}
      />,
    );
    expect(current.getAttribute('aria-pressed')).toBe('true');
    expect(onSelect).not.toHaveBeenCalled();

    const empty = screen.getByRole('button', { name: 'Апр' });
    const emptyHitArea = container.querySelector(
      'g[fill="transparent"][cursor="pointer"] > rect',
    );
    if (!emptyHitArea)
      throw new Error('В области графика отсутствует полоса пустой категории');
    fireEvent.click(emptyHitArea);
    expect(onSelect).toHaveBeenLastCalledWith('empty');
    expect(empty.getAttribute('aria-pressed')).toBe('true');
    expect(document.activeElement).toBe(empty);

    fireEvent.click(current);
    expect(onSelect).toHaveBeenLastCalledWith('current');
  });

  it('рисует план по округлённой шкале и оставляет отступы для его концов', () => {
    const { container } = render(
      <BarChart
        data={[{ id: 'value', label: 'ноя', values: { 'values.actual': 97 } }]}
        series={series}
        reference={{ value: 89 }}
        showYAxis={false}
        showTooltip={false}
      />,
    );
    const line = container.querySelector('g.recharts-reference-line line');
    expect(line).not.toBeNull();
    // Без подписи плана сверху поле 6 px, снизу 10 px под свечение и 20 px под подписи.
    expect(Number(line?.getAttribute('y1'))).toBeCloseTo(
      6 + (240 - 6 - 30) * 0.11,
    );
    const ends = [
      Number(line?.getAttribute('x1')),
      Number(line?.getAttribute('x2')),
    ];
    expect(Math.min(...ends)).toBe(4);
    expect(Math.max(...ends)).toBe(622);
  });

  it('ставит подписи периодов в 12 px от низа столбцов и не срезает свечение', () => {
    const { container, rerender } = render(
      <BarChart
        data={[{ id: 'value', label: 'ноя', values: { 'values.actual': 97 } }]}
        series={series}
        reference={{ value: 89, label: 'План' }}
        selectedId="value"
        selectedGlow={0.35}
        showYAxis={false}
        showTooltip={false}
      />,
    );
    const plotBottom = 240 - 10 - 20;
    // Опорная линия на 14 px ниже столбцов, верх текста с dy="0.71em" — на 12 px.
    expect(Number(screen.getByText('ноя').getAttribute('y'))).toBe(
      plotBottom + 14,
    );
    // Recharts обрезает ряд по области графика только при allowDataOverflow,
    // а обрезка срезала свечение выбранного столбца по низу.
    expect(
      container
        .querySelector('.recharts-bar-rectangles')
        ?.getAttribute('clip-path'),
    ).toBeNull();
    expect(
      Number(
        container
          .querySelector('g.recharts-reference-line line')
          ?.getAttribute('y1'),
      ),
    ).toBeCloseTo(18 + (plotBottom - 18) * 0.11);

    rerender(
      <BarChart
        data={[{ id: 'value', label: 'ноя', values: { 'values.actual': 97 } }]}
        series={series}
        showYAxis={false}
        showTooltip={false}
      />,
    );
    expect(Number(screen.getByText('ноя').getAttribute('y'))).toBe(
      240 - 38 + 15,
    );
  });

  it.each([
    ['path[fill^="url(#"]', 'Март 2026 · План 121 шт.'],
    ['path[fill="#654321"]', 'Январь 2026 · Год назад 83 шт.'],
    ['rect[fill="transparent"]', 'Январь 2026 · Факт 0 шт.'],
  ])(
    'привязывает подсказку «%s» к SVG выбранного ряда',
    async (selector, description) => {
      const { container } = render(
        <BarChart
          data={data}
          series={series}
          showValueLabels
          formatTooltipValue={(value) => `${value} шт.`}
        />,
      );
      const bar = container.querySelector(selector);
      const anchor = bar?.parentElement;
      if (!bar || !anchor || anchor.tagName !== 'g')
        throw new Error('Якорь подсказки должен оборачивать SVG столбец');
      expect(anchor.querySelector('text')).toBeNull();
      const y = Number(bar.getAttribute('y'));
      const height = Number(bar.getAttribute('height'));
      const measureBar = vi
        .spyOn(anchor, 'getBoundingClientRect')
        .mockReturnValue(
          new DOMRect(
            Number(bar.getAttribute('x')),
            Math.min(y, y + height),
            Number(bar.getAttribute('width')),
            Math.abs(height),
          ),
        );
      expect(screen.queryByText(description)).toBeNull();

      fireEvent.pointerOver(anchor);
      fireEvent.mouseEnter(anchor);
      expect(
        (await screen.findByText(description)).closest('[hidden]'),
      ).toBeNull();
      await waitFor(() => expect(measureBar).toHaveBeenCalled());
    },
  );

  it('применяет цвет приглушения к обычным и заштрихованным столбцам', () => {
    const { container } = render(
      <BarChart
        data={data}
        series={series}
        defaultSelectedId="current"
        mutedColor="#778899"
        minPointSize={4}
        showTooltip={false}
      />,
    );
    expect(container.querySelectorAll('path[fill="#123456"]')).toHaveLength(1);
    expect(container.querySelectorAll('path[fill="#778899"]')).toHaveLength(2);
    expect(
      container.querySelector(
        'pattern rect[fill="#778899"][width="2.6"][fill-opacity="0.3"]',
      ),
    ).not.toBeNull();
  });

  it('показывает значения обычного графика с клавиатуры после задержки 300 мс', async () => {
    vi.useFakeTimers();
    const { container } = render(
      <BarChart data={data} series={series} currentId="current" />,
    );
    const currentText = 'Февраль 2026 · Факт -20';
    const futureText = 'Март 2026 · План 121';
    const current = screen.getByRole('img', { name: currentText });
    const future = screen.getByRole('img', { name: futureText });
    const tabStops = () =>
      screen.getAllByRole('img').filter((category) => category.tabIndex === 0);

    expect(current.getAttribute('aria-current')).toBe('true');
    expect(tabStops()).toEqual([current]);
    const anchor = container.querySelector(
      'path[fill="#123456"]',
    )?.parentElement;
    if (!anchor) throw new Error('В SVG отсутствует якорь подсказки');
    fireEvent.pointerOver(anchor);
    fireEvent.mouseEnter(anchor);
    await act(() => vi.advanceTimersByTimeAsync(299));
    expect(screen.queryByText(currentText)).toBeNull();
    await act(() => vi.advanceTimersByTimeAsync(1));
    const hoverTip = screen.getByText(currentText);
    expect(hoverTip.closest('[hidden]')).toBeNull();
    // Как браузер, jsdom 29 решает, виден ли фокус (:focus-visible), по
    // последнему событию ввода, в том числе из предыдущих тестов файла: после
    // событий мыши focus() считается фокусом мышью. Tab — переход с клавиатуры
    fireEvent.keyDown(document.body, { key: 'Tab' });
    act(() => current.focus());
    expect(hoverTip.closest('[hidden]')).not.toBeNull();
    act(() => vi.advanceTimersByTime(299));
    expect(screen.getAllByText(currentText)).toEqual([hoverTip]);
    act(() => vi.advanceTimersByTime(1));
    expect(
      screen
        .getAllByText(currentText)
        .filter((text) => !text.closest('[hidden]')),
    ).toHaveLength(1);

    fireEvent.pointerMove(current);
    expect(hoverTip.closest('[hidden]')).toBeNull();
    expect(screen.getAllByText(currentText)).toEqual([hoverTip]);

    fireEvent.keyDown(current, { key: 'ArrowRight' });
    expect(document.activeElement).toBe(future);
    expect(tabStops()).toEqual([future]);
    expect(screen.queryByText(futureText)).toBeNull();
    act(() => vi.advanceTimersByTime(300));
    expect(screen.getByText(futureText)).toBeDefined();
    expect(
      screen
        .queryAllByText(currentText)
        .every((text) => !!text.closest('[hidden]')),
    ).toBe(true);
  });

  it('не показывает подсказку над пустой категорией, доступной для выбора', async () => {
    vi.useFakeTimers();
    const { container } = render(
      <BarChart data={data} series={series} onSelect={vi.fn()} />,
    );
    const emptyHitArea = container.querySelector(
      'g[fill="transparent"] > rect:last-child',
    );
    expect(screen.getByRole('button', { name: 'Апр' })).toBeDefined();
    if (!emptyHitArea) throw new Error('В SVG отсутствует область выбора');

    fireEvent.pointerOver(emptyHitArea);
    fireEvent.mouseEnter(emptyHitArea);
    await act(() => vi.advanceTimersByTimeAsync(300));
    expect(container.querySelector('[data-tooltip-open]')).toBeNull();
  });

  it('показывает только одну подсказку при быстром переходе между столбцами', async () => {
    const { container } = render(<BarChart data={data} series={series} />);
    const first = container.querySelector(
      'path[fill="#654321"]',
    )?.parentElement;
    const second = container.querySelector(
      'path[fill^="url(#"]',
    )?.parentElement;
    if (!first || !second)
      throw new Error('Нет SVG-якорей для проверки перехода');

    fireEvent.pointerOver(first);
    fireEvent.mouseEnter(first);
    const firstTip = await screen.findByText('Январь 2026 · Год назад 83');
    expect(firstTip.closest('[hidden]')).toBeNull();

    // Floating UI может ещё удерживать первую подсказку после ухода указателя.
    fireEvent.pointerOut(first);
    fireEvent.pointerOver(second);
    fireEvent.mouseEnter(second);
    const secondTip = await screen.findByText('Март 2026 · План 121');
    expect(firstTip.closest('[hidden]')).not.toBeNull();
    expect(secondTip.closest('[hidden]')).toBeNull();

    fireEvent.pointerOut(second);
    expect(secondTip.closest('[hidden]')).not.toBeNull();
  });

  it('отсчитывает задержку заново при переходе на соседний столбец', async () => {
    vi.useFakeTimers();
    const { container } = render(
      <BarChart data={data} series={series} tooltip={{ showDelay: 100 }} />,
    );
    const first = container.querySelector(
      'path[fill="#654321"]',
    )?.parentElement;
    const second = container.querySelector(
      'path[fill^="url(#"]',
    )?.parentElement;
    if (!first || !second)
      throw new Error('Нет SVG-якорей для проверки задержки');

    fireEvent.pointerOver(first);
    fireEvent.mouseEnter(first);
    await act(() => vi.advanceTimersByTimeAsync(60));
    expect(screen.queryByText('Январь 2026 · Год назад 83')).toBeNull();

    fireEvent.pointerOut(first);
    fireEvent.mouseLeave(first);
    fireEvent.pointerOver(second);
    fireEvent.mouseEnter(second);
    await act(() => vi.advanceTimersByTimeAsync(40));
    expect(screen.queryByText('Январь 2026 · Год назад 83')).toBeNull();
    expect(screen.queryByText('Март 2026 · План 121')).toBeNull();

    await act(() => vi.advanceTimersByTimeAsync(60));
    expect(
      screen.getByText('Март 2026 · План 121').closest('[hidden]'),
    ).toBeNull();
  });

  it('отменяет показ при уходе и отключении, сохраняя подсветку и выбор', async () => {
    vi.useFakeTimers();
    vi.mocked(Element.prototype.getBoundingClientRect).mockReturnValue(
      new DOMRect(0, 120, 120, 240),
    );
    const onSelect = vi.fn();
    const props = { data, series, onSelect };
    const { container, rerender } = render(
      <BarChart {...props} tooltip={{ showDelay: 100 }} />,
    );
    const getAnchor = () =>
      container.querySelector('path[fill="#654321"]')?.parentElement;
    const description = 'Январь 2026 · Год назад 83';
    const anchor = getAnchor();
    if (!anchor) throw new Error('Нет SVG-якоря для проверки отмены');

    fireEvent.pointerOver(anchor);
    fireEvent.mouseEnter(anchor);
    fireEvent.pointerOut(anchor);
    fireEvent.mouseLeave(anchor);
    await act(() => vi.advanceTimersByTimeAsync(100));
    expect(screen.queryByText(description)).toBeNull();

    fireEvent.pointerOver(anchor);
    fireEvent.mouseEnter(anchor);
    rerender(<BarChart {...props} tooltip={false} />);
    const disabledAnchor = getAnchor();
    if (!disabledAnchor) throw new Error('Нет столбца без подсказки');
    fireEvent.pointerOver(disabledAnchor);
    fireEvent.mouseEnter(disabledAnchor);
    await act(() => vi.advanceTimersByTimeAsync(100));
    expect(screen.queryByText(description)).toBeNull();
    expect(screen.getByText('Янв').getAttribute('font-weight')).toBe('600');
    fireEvent.click(disabledAnchor);
    expect(onSelect).toHaveBeenLastCalledWith('previous');

    rerender(
      <BarChart {...props} tooltip={{ showDelay: 0, animated: false }} />,
    );
    const enabledAnchor = getAnchor();
    if (!enabledAnchor) throw new Error('Нет столбца с подсказкой');
    expect(screen.queryByText(description)).toBeNull();
    fireEvent.pointerOver(enabledAnchor);
    fireEvent.mouseEnter(enabledAnchor);
    expect(screen.getByText(description).closest('[hidden]')).toBeNull();
  });

  it.each([
    [320, false],
    [520, true],
  ])(
    'подбирает помесячную или поквартальную ось при ширине %s',
    (width, wide) => {
      vi.mocked(Element.prototype.getBoundingClientRect).mockReturnValue(
        new DOMRect(0, 0, width, 240),
      );
      render(
        <BarChart
          data={months}
          series={series}
          currentId="10"
          defaultSelectedId="10"
          showYAxis={false}
        />,
      );
      expect(screen.getByText('ноя').getAttribute('font-weight')).toBe('600');
      expect(!!screen.queryByText('фев')).toBe(wide);
      expect(!!screen.queryByText('1 кв.')).toBe(!wide);
      expect(!!screen.queryByText('2 кв.')).toBe(!wide);
      expect(!!screen.queryByText('3 кв.')).toBe(!wide);
    },
  );

  it('прореживает дневные подписи и читает значения в режиме выбора с клавиатуры', async () => {
    vi.mocked(Element.prototype.getBoundingClientRect).mockReturnValue(
      new DOMRect(0, 0, 260, 240),
    );
    const days = months.map((month, index) => ({
      ...month,
      label: `${index + 10}.11`,
    }));
    render(
      <BarChart
        data={days}
        series={series}
        currentId="9"
        defaultSelectedId="9"
        showYAxis={false}
      />,
    );
    const current = screen.getByRole('button', { name: /19\.11/ });
    expect(screen.getByText('19.11')).toBeDefined();
    expect(screen.queryByText(/кв\./)).toBeNull();
    expect(screen.queryByText('18.11')).toBeNull();
    // Как браузер, jsdom 29 решает, виден ли фокус (:focus-visible), по
    // последнему событию ввода, в том числе из предыдущих тестов файла: после
    // событий мыши focus() считается фокусом мышью. Tab — переход с клавиатуры
    fireEvent.keyDown(document.body, { key: 'Tab' });
    act(() => current.focus());
    expect(await screen.findByText('19.11 · Факт 19')).toBeDefined();
    fireEvent.keyDown(current, { key: 'ArrowRight' });
    expect(document.activeElement).toBe(
      screen.getByRole('button', { name: /20\.11/ }),
    );
    expect(await screen.findByText('20.11 · Факт 20')).toBeDefined();
  });

  it('поддерживает выбор стрелкой и перенос фокуса при смене видимого диапазона', () => {
    const onSelect = vi.fn();
    const onBoundaryNavigate = vi.fn();
    const { rerender } = render(
      <BarChart
        data={data.slice(0, 2)}
        series={series}
        selectedId="previous"
        onSelect={onSelect}
        onBoundaryNavigate={onBoundaryNavigate}
        showTooltip={false}
      />,
    );
    const previous = screen.getByRole('button', { name: /Январь 2026/ });
    const current = screen.getByRole('button', { name: /Февраль 2026/ });
    previous.focus();
    fireEvent.keyDown(previous, { key: 'ArrowRight' });
    expect(onSelect).toHaveBeenLastCalledWith('current');
    expect(document.activeElement).toBe(current);
    expect(previous.getAttribute('aria-pressed')).toBe('true');

    fireEvent.keyDown(current, { key: 'ArrowRight' });
    expect(onBoundaryNavigate).toHaveBeenCalledWith(1);
    rerender(
      <BarChart
        data={data.slice(1, 3)}
        series={series}
        selectedId="future"
        showTooltip={false}
      />,
    );
    const future = screen.getByRole('button', { name: /Март 2026/ });
    expect(future.getAttribute('aria-pressed')).toBe('true');
    expect(document.activeElement).toBe(future);
  });
});
