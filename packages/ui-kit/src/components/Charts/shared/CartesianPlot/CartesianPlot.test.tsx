import { fireEvent, render, screen } from '@testing-library/react';
import { AreaChart } from '@ui-kit/components/Charts/BaseCharts/AreaChart';
import { ComposedChart } from '@ui-kit/components/Charts/BaseCharts/ComposedChart';
import { LineChart } from '@ui-kit/components/Charts/BaseCharts/LineChart';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import type { CartesianChartDatum } from '../../model/cartesian/types';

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
