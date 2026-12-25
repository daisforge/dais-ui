import { readFileSync } from 'node:fs';
import { join } from 'node:path';

import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { chartPointerFocusClassName } from '@ui-kit/components/Charts/shared/styles/chartPointerFocus';
import { utilityClassNames } from '@ui-kit/styles/utilities';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { BarChart } from './BarChart';
import styles from './BarChart.module.css';
import type { BarChartDatum, BarChartSeries } from './types';

const series: BarChartSeries[] = [
  { key: 'actual', label: 'Факт', color: '#123456' },
];

const data: BarChartDatum[] = [
  { id: 'jan', label: 'Янв', fullLabel: 'Январь', values: { actual: 40 } },
  { id: 'feb', label: 'Фев', fullLabel: 'Февраль', values: { actual: 60 } },
];

// CSS-модули в jsdom не применяются: значения правил сверяются по исходнику
const css = readFileSync(join(__dirname, 'BarChart.module.css'), 'utf8')
  .replace(/\/\*[\s\S]*?\*\//g, '')
  .replace(/\s+/g, ' ');

describe('BarChart: классы и переменные', () => {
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

  it('ставит класс корня рядом с className и высоту переменной', () => {
    const { rerender } = render(
      <BarChart data={data} series={series} className="consumer" />,
    );
    const root = screen.getByRole('group');
    expect(root.classList.contains(styles.root)).toBe(true);
    expect(root.classList.contains('consumer')).toBe(true);
    expect(root.style.getPropertyValue('--bar-chart-height')).toBe('240px');

    rerender(<BarChart data={data} series={series} height="100%" />);
    expect(root.style.getPropertyValue('--bar-chart-height')).toBe('100%');
  });

  it('снимает рамку фокуса после щелчка и прячет описание ориентира визуально', () => {
    const { container } = render(
      <BarChart
        data={data}
        series={series}
        reference={{ value: 50, label: 'План' }}
      />,
    );
    const graph = container.querySelector(`.${styles.graph}`);
    expect(graph?.classList.contains(chartPointerFocusClassName)).toBe(true);
    const description = container.querySelector(
      `.${styles.referenceDescription}`,
    );
    expect(description?.textContent).toBe('План 50');
    expect(
      description?.classList.contains(utilityClassNames.visuallyHidden),
    ).toBe(true);
  });

  it('передаёт полосе категорий поля графика переменными', () => {
    const { container, rerender } = render(
      <BarChart data={data} series={series} />,
    );
    const categories = () =>
      container.querySelector<HTMLElement>(`.${styles.categories}`);
    expect(
      categories()?.style.getPropertyValue('--bar-chart-categories-left'),
    ).toBe('60px');
    expect(
      categories()?.style.getPropertyValue('--bar-chart-categories-right'),
    ).toBe('6px');
    expect(
      categories()?.style.getPropertyValue('--bar-chart-categories-height'),
    ).toBe('38px');

    rerender(
      <BarChart
        data={data}
        series={series}
        showYAxis={false}
        reference={{ value: 50 }}
      />,
    );
    expect(
      categories()?.style.getPropertyValue('--bar-chart-categories-left'),
    ).toBe('4px');
    expect(
      categories()?.style.getPropertyValue('--bar-chart-categories-right'),
    ).toBe('18px');
    expect(
      categories()?.style.getPropertyValue('--bar-chart-categories-height'),
    ).toBe('24px');
  });

  it('даёт кнопкам и картинкам категорий общий класс и свой', () => {
    const { rerender } = render(<BarChart data={data} series={series} />);
    const info = screen.getAllByRole('img');
    info.forEach((element) => {
      expect(element.classList.contains(styles.category)).toBe(true);
      expect(element.classList.contains(styles.categoryInfo)).toBe(true);
    });

    rerender(<BarChart data={data} series={series} onSelect={vi.fn()} />);
    const buttons = screen.getAllByRole('button');
    expect(buttons).toHaveLength(2);
    buttons.forEach((element) => {
      expect(element.classList.contains(styles.category)).toBe(true);
      expect(element.classList.contains(styles.categoryButton)).toBe(true);
    });
  });

  it('светит только выбранный столбец и не пишет служебные пропсы в SVG', () => {
    const { container } = render(
      <BarChart
        data={data}
        series={series}
        selectedId="feb"
        selectedGlow={0.5}
        showTooltip={false}
      />,
    );
    const bars = Array.from(
      container.querySelectorAll<SVGPathElement>('path.recharts-rectangle'),
    );
    expect(bars).toHaveLength(2);
    const [january, february] = bars;

    expect(february?.classList.contains(styles.glowBar)).toBe(true);
    expect(february?.style.getPropertyValue('--bar-chart-glow-color')).toBe(
      '#123456',
    );
    expect(february?.style.getPropertyValue('--bar-chart-glow-mix')).toBe(
      '70%',
    );
    expect(january?.classList.contains(styles.glowBar)).toBe(false);
    expect(january?.hasAttribute('style')).toBe(false);
    bars.forEach((bar) => {
      expect(bar.hasAttribute('glow')).toBe(false);
      expect(bar.hasAttribute('color')).toBe(false);
    });
  });

  it('отмечает анимацию показа с клавиатуры атрибутом', () => {
    const { rerender } = render(
      <BarChart
        data={data}
        series={series}
        onSelect={vi.fn()}
        tooltip={{ showDelay: 0 }}
      />,
    );
    // Стрелка в режиме выбора показывает значения без проверки :focus-visible
    const [january] = screen.getAllByRole('button');
    if (!january) throw new Error('Нет категории');
    fireEvent.keyDown(january, { key: 'ArrowRight' });
    const readout = screen.getByText('Февраль · Факт 60');
    expect(readout.classList.contains(styles.readout)).toBe(true);
    expect(readout.hasAttribute('data-animated')).toBe(true);

    rerender(
      <BarChart
        data={data}
        series={series}
        onSelect={vi.fn()}
        tooltip={{ showDelay: 0, animated: false }}
      />,
    );
    expect(readout.hasAttribute('data-animated')).toBe(false);
  });

  it('отмечает анимацию подсказки столбца атрибутом', async () => {
    const { container, rerender } = render(
      <BarChart data={data} series={series} tooltip={{ showDelay: 0 }} />,
    );
    const anchor = container.querySelector(
      'path.recharts-rectangle',
    )?.parentElement;
    if (!anchor) throw new Error('Нет якоря подсказки');
    fireEvent.pointerOver(anchor);
    fireEvent.mouseEnter(anchor);
    const tip = await screen.findByText('Январь · Факт 40');
    expect(tip.classList.contains(styles.tooltip)).toBe(true);
    expect(tip.hasAttribute('data-animated')).toBe(true);
    expect(tip.hasAttribute('hidden')).toBe(false);

    rerender(
      <BarChart
        data={data}
        series={series}
        tooltip={{ showDelay: 0, animated: false }}
      />,
    );
    expect(tip.hasAttribute('data-animated')).toBe(false);
  });
});

describe('BarChart.module.css', () => {
  it('появляется без fill-mode и только без уменьшения движения', () => {
    expect(css).toContain(
      '@keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }',
    );
    expect(css).toContain(
      '@media (prefers-reduced-motion: no-preference) { .readout:where([data-animated]), .tooltip.tooltip:where([data-animated]) { animation: fadeIn 150ms ease-out; } }',
    );
    expect(css).not.toMatch(/\b(forwards|both)\b/u);
    expect(css).not.toContain('will-change');
  });

  it('скрывает подсказку поверх display атома и светит столбец прежней формулой', () => {
    expect(css).toContain(
      '.tooltip.tooltip:where([hidden]) { display: none; }',
    );
    expect(css).toContain(
      '.glowBar { filter: drop-shadow( 0 4px 6px color-mix( in srgb, var(--bar-chart-glow-color) var(--bar-chart-glow-mix), transparent ) ); }',
    );
  });
});
