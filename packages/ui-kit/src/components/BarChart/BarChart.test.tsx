import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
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

  it('сохраняет выбор по идентификатору после перестановки и выбирает пропуск мышью', () => {
    const onSelect = vi.fn();
    const { rerender } = render(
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
    fireEvent.click(empty);
    expect(onSelect).toHaveBeenLastCalledWith('empty');
    expect(empty.getAttribute('aria-pressed')).toBe('true');
  });

  it('показывает полную подпись и значение будущего плана в подсказке', async () => {
    render(
      <BarChart
        data={data}
        series={series}
        formatTooltipValue={(value) => `${value} шт.`}
      />,
    );
    const description = 'Март 2026 · План 121 шт.';
    const future = screen.getByRole('img', { name: description });
    expect(screen.queryByText(description)).toBeNull();

    fireEvent.mouseEnter(future);
    expect(await screen.findByText(description)).toBeDefined();
  });

  it('показывает значения обычного графика с клавиатуры через один переход по Tab', async () => {
    render(<BarChart data={data} series={series} currentId="current" />);
    const currentText = 'Февраль 2026 · Факт -20';
    const futureText = 'Март 2026 · План 121';
    const current = screen.getByRole('img', { name: currentText });
    const future = screen.getByRole('img', { name: futureText });
    const tabStops = () =>
      screen.getAllByRole('img').filter((category) => category.tabIndex === 0);

    expect(current.getAttribute('aria-current')).toBe('true');
    expect(tabStops()).toEqual([current]);
    fireEvent.mouseEnter(current);
    const hoverTip = await screen.findByText(currentText);
    expect(hoverTip.closest('[hidden]')).toBeNull();
    act(() => current.focus());
    expect(hoverTip.closest('[hidden]')).not.toBeNull();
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
    expect(await screen.findByText(futureText)).toBeDefined();
    expect(
      screen
        .queryAllByText(currentText)
        .every((text) => !!text.closest('[hidden]')),
    ).toBe(true);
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
