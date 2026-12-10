import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, onTestFinished, vi } from 'vitest';

import { DonutCard } from './DonutCard';

const data = {
  title: 'Расходы по статьям',
  shortTitle: 'Расходы',
  unit: 'млн ₽',
  items: [
    { id: 'a', name: 'Связь', value: 10 },
    { id: 'b', name: 'Аренда', value: 50 },
    { id: 'c', name: 'Поездки', value: 10 },
    { id: 'b', name: 'Аренда', value: 30 },
    { id: 'd', name: 'Учёба', value: -1 },
  ],
};

describe('DonutCard', () => {
  it('измеряет подписи через canvas без API загрузки шрифтов', () => {
    const measureText = vi.fn((text: string) => ({ width: text.length * 7 }));
    vi.stubGlobal('CanvasRenderingContext2D', class {});
    // Для измерения текста карточке нужны только measureText и запись font.
    const context = {
      font: '',
      measureText,
    } as unknown as CanvasRenderingContext2D;
    const getContext = vi
      .spyOn(HTMLCanvasElement.prototype, 'getContext')
      .mockReturnValue(context);
    onTestFinished(() => {
      getContext.mockRestore();
      vi.unstubAllGlobals();
    });

    expect(document.fonts).toBeUndefined();
    render(<DonutCard data={data} />);

    expect(screen.getByRole('article', { name: 'Расходы' })).toBeDefined();
    expect(measureText).toHaveBeenCalled();
  });

  it('показывает точность значений в центре, списке и доступной подписи независимо от долей', () => {
    render(
      <DonutCard
        data={data}
        size="m"
        layout="list"
        shareDigits={1}
        valueDigits={3}
      />,
    );

    expect(screen.getByText('100,000')).toBeDefined();
    expect(screen.getByText('80,000')).toBeDefined();
    expect(
      screen.getByRole('button', { name: /Аренда, 80,0%, 80,000\sмлн\s₽/u }),
    ).toBeDefined();
  });

  it.each([
    { size: 's', layout: 'caps' },
    { size: 's', layout: 'list' },
    { size: 'm', layout: 'caps' },
    { size: 'm', layout: 'list' },
  ] as const)(
    'активирует стрелку в размере $size с компоновкой $layout',
    (props) => {
      const onClick = vi.fn();
      const label = 'Открыть отчёт';
      render(<DonutCard {...props} data={data} action={{ label, onClick }} />);

      const button = screen.getByRole('button', { name: label });
      expect(button.tagName).toBe('BUTTON');
      expect(button.getAttribute('type')).toBe('button');
      fireEvent.click(button);
      expect(onClick).toHaveBeenCalledTimes(1);
    },
  );

  it('показывает статичный период без шеврона и скрывает стрелку на пустых данных', () => {
    render(
      <DonutCard
        data={{ ...data, period: 'Декабрь 2026', items: [] }}
        action={{ label: 'Открыть отчёт', onClick: vi.fn() }}
      />,
    );

    const period = screen.getByText('Декабрь 2026');
    expect(period.closest('[title]')).toBeNull();
    expect(period.querySelector('svg')).toBeNull();
    expect(screen.queryByRole('combobox')).toBeNull();
    expect(screen.queryByRole('button')).toBeNull();
    expect(screen.getByRole('status').textContent).toBe('Нет данных');
  });

  it('принимает periodLabel без периода в данных и заменяет подпись селектом', () => {
    const { rerender } = render(
      <DonutCard data={data} periodLabel="За декабрь" />,
    );

    expect(screen.getByText('За декабрь')).toBeDefined();

    rerender(
      <DonutCard
        data={{ ...data, period: '2026' }}
        periodLabel="За декабрь"
        headerSelect={{
          label: 'Период данных',
          options: [{ value: 'current', label: 'Текущий' }],
          value: 'current',
          onChange: vi.fn(),
        }}
      />,
    );

    expect(screen.getByRole('combobox')).toBeDefined();
    expect(screen.queryByText('За декабрь')).toBeNull();
    expect(screen.queryByText('2026')).toBeNull();
  });

  it('подписывает категории для клавиатуры и объединяет малые доли', () => {
    render(<DonutCard data={data} maxParts={2} />);

    expect(screen.getByRole('article', { name: 'Расходы' })).toBeDefined();
    expect(screen.getAllByRole('button')).toHaveLength(2);
    expect(
      screen.getByRole('button', { name: /Прочее, 20%, 20/ }),
    ).toBeDefined();
    const category = screen.getByRole('button', { name: /Аренда, 80%, 80/ });
    expect(category.getAttribute('aria-pressed')).toBe('false');
    fireEvent.click(category);
    expect(category.getAttribute('aria-pressed')).toBe('true');
    fireEvent.click(category);
    expect(category.getAttribute('aria-pressed')).toBe('false');
  });

  it('подписывает процентные значения отдельно от долей состава', () => {
    render(
      <DonutCard
        layout="list"
        size="m"
        data={{
          ...data,
          unit: '%',
          items: [
            { id: 'rent', name: 'Аренда', value: 40 },
            { id: 'phone', name: 'Связь', value: 10 },
          ],
        }}
      />,
    );

    expect(screen.getByText('50%')).toBeDefined();
    fireEvent.click(screen.getByRole('button', { name: 'Аренда, 80%, 40%' }));
    expect(screen.getAllByText('40%')).toHaveLength(2);
    expect(screen.getAllByText('80%')).toHaveLength(2);
  });

  it('в списке S ставит название слева, а долю справа', () => {
    render(<DonutCard data={data} layout="list" />);

    const rent = screen.getByRole('button', { name: /Аренда, 80%/ });
    expect(rent.textContent).toBe('Аренда80%');
  });

  it.each(['caps', 'list'] as const)(
    'в размере M с компоновкой %s показывает в кольце выбранное значение',
    (layout) => {
      render(<DonutCard data={data} layout={layout} size="m" />);

      fireEvent.click(screen.getByRole('button', { name: /Аренда, 80%/ }));
      expect(screen.queryByText('100')).toBeNull();
    },
  );

  it('показывает в кольце выбранное значение в списке размера M', () => {
    render(<DonutCard data={data} layout="list" size="m" />);

    expect(screen.getByText('100')).toBeDefined();
    fireEvent.click(screen.getByRole('button', { name: /Аренда, 80%/ }));
    expect(screen.queryByText('100')).toBeNull();
    expect(screen.getAllByText('80')).toHaveLength(2);
  });

  it('не меняет итог в кольце при наведении на пункт легенды', () => {
    render(<DonutCard data={data} layout="list" size="m" />);

    const rent = screen.getByRole('button', { name: /Аренда, 80%/ });
    fireEvent.mouseEnter(rent);
    expect(screen.getByText('100')).toBeDefined();
    expect(rent.getAttribute('aria-pressed')).toBe('false');
    fireEvent.mouseLeave(rent);
    expect(screen.getByText('100')).toBeDefined();
  });
});
