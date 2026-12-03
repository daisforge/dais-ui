import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { PieChart } from './PieChart';

describe('PieChart', () => {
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

  it('показывает нулевую категорию в легенде и исходное значение в подсказке', async () => {
    const { container } = render(
      <PieChart
        data={[
          { id: 'zero', label: 'Без обращений', value: 0 },
          { id: 'chat', label: 'Чат', value: 420 },
          { id: 'mail', label: 'Почта', value: 80 },
          { id: 'missing', label: 'Нет отчёта', value: null },
        ]}
        hole={0.55}
        gap={4}
        cornerRadius={6}
        labels="percent"
        formatTooltipValue={(value) => `${value} шт.`}
      />,
    );

    expect(await screen.findByText('Без обращений')).toBeDefined();
    expect(screen.queryByText('Нет отчёта')).toBeNull();
    expect(screen.getByText(/^84\s*%$/u)).toBeDefined();
    // У секторов нет доступной роли: управление клавиатурой находится на SVG графика.
    const sectors = container.querySelectorAll('path.recharts-sector');
    expect(sectors).toHaveLength(2);
    fireEvent.mouseEnter(sectors.item(0));
    expect(await screen.findByText('420 шт.')).toBeDefined();
  });

  it('показывает пустое состояние, когда нет положительных значений', () => {
    render(
      <PieChart
        data={[
          { id: 'zero', label: 'Ноль', value: 0 },
          { id: 'invalid', label: 'Возврат', value: -1 },
          { id: 'missing', label: 'Пропуск', value: null },
        ]}
      />,
    );
    expect(screen.getByRole('status').textContent).toBe(
      'Нет данных для отображения',
    );
  });

  it('открывает подсказку и переключает категории с клавиатуры', async () => {
    render(
      <PieChart
        data={[
          { id: 'one', label: 'Первая', value: 12 },
          { id: 'two', label: 'Вторая', value: 35 },
        ]}
        formatTooltipValue={(value) => `${value} шт.`}
      />,
    );

    const chart = await screen.findByRole('application', {
      name: 'Круговая диаграмма',
    });
    fireEvent.focus(chart);
    expect(await screen.findByText('12 шт.')).toBeDefined();
    fireEvent.keyDown(chart, { key: 'ArrowRight' });
    expect(await screen.findByText('35 шт.')).toBeDefined();
  });
});
