import { fireEvent, render, screen } from '@testing-library/react';
import { AreaChart } from '@ui-kit/components/Charts/BaseCharts/AreaChart';
import { ComposedChart } from '@ui-kit/components/Charts/BaseCharts/ComposedChart';
import { LineChart } from '@ui-kit/components/Charts/BaseCharts/LineChart';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import type { CartesianChartDatum } from '../../model/cartesian/types';
import frameStyles from '../ChartFrame/ChartFrame.module.css';
import styles from './CartesianPlot.module.css';

const data: CartesianChartDatum[] = [
  {
    id: '1',
    label: 'Май',
    fullLabel: 'Май 2025',
    values: { 'sales.actual': 0, plan: 1 },
  },
  {
    id: '2',
    label: 'Май',
    fullLabel: 'Май 2026',
    values: { 'sales.actual': null, plan: 2 },
  },
  { id: '3', label: 'Июн', values: { 'sales.actual': 3, plan: 4, line: 2 } },
  { id: '4', label: 'Июл', values: { 'sales.actual': 4, plan: 5, line: 4 } },
];

const series = [{ key: 'sales.actual', label: 'Факт', color: '#123456' }];

beforeEach(() => {
  vi.stubGlobal(
    'ResizeObserver',
    class {
      observe = vi.fn();

      disconnect = vi.fn();
    },
  );
  vi.spyOn(Element.prototype, 'getBoundingClientRect').mockImplementation(
    function measure(this: Element) {
      return this.classList.contains('recharts-responsive-container')
        ? new DOMRect(0, 0, 640, 240)
        : new DOMRect(0, 0, 40, 18);
    },
  );
});

afterEach(() => {
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

describe('LineChart', () => {
  it('различает категории с одинаковой подписью и показывает ноль с клавиатуры', async () => {
    render(
      <LineChart
        ariaLabel="Продажи и план"
        data={data}
        series={[...series, { key: 'plan', label: 'План' }]}
        formatTooltipValue={(value) => `${value} шт.`}
      />,
    );

    const graph = screen.getByRole('application', { name: 'Продажи и план' });
    fireEvent.focus(graph);
    expect(await screen.findByText('Май 2025')).toBeDefined();
    expect(screen.getByText('0 шт.')).toBeDefined();

    fireEvent.keyDown(graph, { key: 'ArrowRight' });
    expect(await screen.findByText('Май 2026')).toBeDefined();
    expect(screen.queryByText('0 шт.')).toBeNull();
    expect(screen.getByText('2 шт.')).toBeDefined();
  });

  it('оставляет разрыв для пропуска и позволяет соединить соседние значения', () => {
    const { container, rerender } = render(
      <LineChart data={data} series={series} />,
    );
    const getPath = () =>
      container.querySelector('path[stroke="#123456"]')?.getAttribute('d');
    expect(getPath()?.match(/M/g)).toHaveLength(2);

    rerender(<LineChart data={data} series={series} connectNulls />);
    expect(getPath()?.match(/M/g)).toHaveLength(1);
  });
});

describe('AreaChart', () => {
  it('применяет непрозрачность ряда и сохраняет отдельный контур', () => {
    const { container } = render(
      <AreaChart
        data={data}
        series={[
          {
            key: 'plan',
            label: 'План',
            color: '#123456',
            fillOpacity: 0.35,
            dash: '4 3',
          },
        ]}
        fillOpacity={0.2}
      />,
    );
    expect(
      container.querySelector('path[fill="#123456"][fill-opacity="0.35"]'),
    ).not.toBeNull();
    expect(
      container.querySelector('path[stroke="#123456"][stroke-dasharray="4 3"]'),
    ).not.toBeNull();
  });
});

describe('ComposedChart', () => {
  it('показывает три вида рядов и сохраняет порядок легенды', () => {
    const { container } = render(
      <ComposedChart
        data={data}
        series={[
          {
            key: 'sales.actual',
            label: 'Продажи',
            kind: 'bar',
            color: '#123456',
          },
          { key: 'plan', label: 'Прогноз', kind: 'area', color: '#456789' },
          { key: 'line', label: 'Тренд', kind: 'line', color: '#246810' },
        ]}
        showLegend
        showTooltip={false}
      />,
    );
    const legend = screen.getByRole('list', { name: 'Ряды данных' });
    expect(Array.from(legend.children, (item) => item.textContent)).toEqual([
      'Продажи',
      'Прогноз',
      'Тренд',
    ]);
    expect(container.querySelector('path[fill="#123456"]')).not.toBeNull();
    expect(container.querySelector('path[fill="#456789"]')).not.toBeNull();
    expect(container.querySelector('path[stroke="#246810"]')).not.toBeNull();
    expect(
      screen.getByRole('img', { name: 'Комбинированный график' }),
    ).toBeDefined();
  });
});

describe('CartesianPlot', () => {
  it('ставит классы модуля легенде, подсказке и className потребителя корню', async () => {
    const { container } = render(
      <LineChart
        ariaLabel="Продажи"
        className="my-chart"
        data={data}
        series={[...series, { key: 'plan', label: 'План' }]}
        showLegend
        formatTooltipValue={(value) => `${value} шт.`}
      />,
    );

    const root = screen.getByRole('group', { name: 'Продажи' });
    expect(root.classList.contains(frameStyles.root)).toBe(true);
    expect(root.classList.contains('my-chart')).toBe(true);
    expect(root.style.getPropertyValue('--chart-frame-height')).toBe('240px');

    const legend = screen.getByRole('list', { name: 'Ряды данных' });
    expect(legend.tagName).toBe('UL');
    expect(legend.classList.contains(styles.legend)).toBe(true);
    for (const item of Array.from(legend.children)) {
      expect(item.tagName).toBe('LI');
      expect(item.classList.contains(styles.seriesItem)).toBe(true);
    }

    fireEvent.focus(screen.getByRole('application', { name: 'Продажи' }));
    const title = await screen.findByText('Май 2025');
    expect(title.classList.contains(styles.tooltipTitle)).toBe(true);
    const tooltip = title.parentElement;
    expect(tooltip?.classList.contains(styles.tooltip)).toBe(true);
    expect(tooltip?.parentElement?.getAttribute('role')).toBe('status');
    expect(tooltip?.parentElement?.getAttribute('aria-atomic')).toBe('true');

    const rows = tooltip?.querySelector(`.${styles.tooltipSeries}`);
    expect(rows?.tagName).toBe('UL');
    expect(rows?.getAttribute('role')).toBe('list');
    const value = screen.getByText('0 шт.');
    expect(value.tagName).toBe('SPAN');
    expect(value.classList.contains(styles.tooltipValue)).toBe(true);
    expect(value.parentElement?.classList.contains(styles.seriesItem)).toBe(
      true,
    );
    expect(container.querySelector('[class*="sc-"]')).toBeNull();
  });
});
