import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { ScatterChart } from './ScatterChart';

describe('ScatterChart', () => {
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

  it('форматирует нули как координаты и различает нулевой и отсутствующий размер', async () => {
    const { container } = render(
      <ScatterChart
        data={[
          { x: 0, y: -2, z: 0, seriesKey: 'first' },
          { x: 2, y: 1, seriesKey: 'second' },
          { x: null, y: 3, z: 50, seriesKey: 'first' },
        ]}
        series={[
          { key: 'first', label: 'Север' },
          { key: 'second', label: 'Юг' },
        ]}
        showLegend
        xAxis={{ formatValue: (value) => `${value} км` }}
        yAxis={{ formatValue: (value) => `${value} °C` }}
        zAxis={{ formatValue: (value) => `${value} шт.` }}
      />,
    );

    expect(await screen.findByText('Север')).toBeDefined();
    expect(screen.getByText('Юг')).toBeDefined();
    // У точек нет доступной роли: управление клавиатурой находится на SVG графика.
    const symbols = container.querySelectorAll(
      '.recharts-scatter-symbol path.recharts-symbols',
    );
    expect(symbols).toHaveLength(2);
    fireEvent.mouseEnter(symbols.item(0));
    expect(await screen.findByText('0 шт.')).toBeDefined();
    expect(screen.getAllByText('0 км').length).toBeGreaterThan(0);
    expect(screen.getAllByText('-2 °C').length).toBeGreaterThan(0);

    fireEvent.mouseLeave(symbols.item(0));
    fireEvent.mouseEnter(symbols.item(1));
    expect(screen.queryByText('0 шт.')).toBeNull();
  });

  it('показывает пустое состояние без точек с двумя конечными координатами', () => {
    render(
      <ScatterChart
        data={[
          { x: 2, y: null },
          { x: Infinity, y: 3 },
        ]}
      />,
    );

    expect(screen.getByRole('status').textContent).toBe(
      'Нет данных для отображения',
    );
  });

  it('показывает координаты следующих точек при навигации стрелками', async () => {
    render(
      <ScatterChart
        data={[
          { x: 0, y: 1, z: 15 },
          { x: 12, y: 2, z: 40 },
        ]}
        zAxis={{ formatValue: (value) => `${value} шт.` }}
      />,
    );

    const chart = await screen.findByRole('application', {
      name: 'Точечная диаграмма',
    });
    fireEvent.focus(chart);
    expect(await screen.findByText('15 шт.')).toBeDefined();
    fireEvent.keyDown(chart, { key: 'ArrowRight' });
    expect(await screen.findByText('40 шт.')).toBeDefined();
  });
});
