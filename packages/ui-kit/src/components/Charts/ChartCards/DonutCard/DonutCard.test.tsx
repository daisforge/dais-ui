import { act, fireEvent, render, screen, within } from '@testing-library/react';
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

  it('убирает плашку наведения при уходе на соседнюю карточку и восстанавливает выбранную категорию', () => {
    vi.stubGlobal('matchMedia', () => ({
      matches: true,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
    }));
    onTestFinished(() => {
      vi.unstubAllGlobals();
    });

    render(
      <>
        <DonutCard data={data} />
        <DonutCard data={{ ...data, shortTitle: 'Соседняя карточка' }} />
      </>,
    );

    const card = screen.getByRole('article', { name: 'Расходы' });
    const outside = screen.getByRole('article', { name: 'Соседняя карточка' });
    const category = within(card);
    const bubble = (name: string) =>
      category.queryByText(name, { selector: 'text' });

    const findArc = () => {
      const arc = card.querySelector('path[fill="transparent"]');
      if (!arc) throw new Error('В кольце нет интерактивной дуги');
      return arc;
    };
    const hoverAndLeave = () => {
      const arc = findArc();
      fireEvent.mouseEnter(arc);
      expect(bubble('Аренда')).not.toBeNull();

      // Recharts заменяет дугу, и при быстром переходе mouseover приходит
      // только на соседний элемент со ссылкой на прежнюю SVG-дугу.
      fireEvent.mouseOver(outside, { relatedTarget: arc });
      expect(bubble('Аренда')).toBeNull();
    };

    act(() => {
      fireEvent.mouseEnter(findArc());
      fireEvent.mouseMove(outside);
    });
    expect(bubble('Аренда')).toBeNull();

    hoverAndLeave();

    const pinned = category.getByRole('button', { name: /Поездки, 10%/ });
    fireEvent.click(pinned);
    const focused = category.getByRole('button', { name: /Связь, 10%/ });
    // jsdom не переключает :focus-visible при программной фокусировке кнопки.
    const keyboardFocus = vi
      .spyOn(focused, 'matches')
      .mockImplementation(
        (selector) =>
          selector === ':focus-visible' ||
          Element.prototype.matches.call(focused, selector),
      );
    onTestFinished(() => {
      keyboardFocus.mockRestore();
    });
    act(() => focused.focus());
    expect(bubble('Связь')).not.toBeNull();

    hoverAndLeave();
    expect(bubble('Связь')).not.toBeNull();
    act(() => focused.blur());
    expect(pinned.getAttribute('aria-pressed')).toBe('true');
    expect(bubble('Поездки')).not.toBeNull();
  });

  it.each([
    { size: 's', layout: 'caps' },
    { size: 's', layout: 'list' },
    { size: 'm', layout: 'caps' },
    { size: 'm', layout: 'list' },
  ] as const)(
    'сбрасывает приглушение дуг при быстром уходе в размере $size с компоновкой $layout',
    (props) => {
      vi.stubGlobal('matchMedia', () => ({
        matches: true,
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
      }));
      onTestFinished(() => {
        vi.unstubAllGlobals();
      });

      const { container } = render(
        <>
          <DonutCard {...props} data={data} />
          <div>За пределами карточки</div>
        </>,
      );
      const colors = () =>
        Array.from(
          container.querySelectorAll(
            'path[stroke="none"]:not([fill="transparent"])',
          ),
          (arc) => arc.getAttribute('fill'),
        );
      const originalColors = colors();
      const arc = container.querySelector('path[fill="transparent"]');
      if (!arc) throw new Error('В кольце нет интерактивной дуги');
      fireEvent.mouseEnter(arc);
      expect(colors()).not.toEqual(originalColors);

      fireEvent.mouseOver(screen.getByText('За пределами карточки'), {
        relatedTarget: arc,
      });
      expect(colors()).toEqual(originalColors);
    },
  );

  it('выделяет выбранное название в легенде карточки M', () => {
    render(<DonutCard data={data} size="m" layout="list" />);
    const category = screen.getByRole('button', { name: /Аренда, 80%/u });
    const name = within(category).getByText('Аренда');

    // CSS-модули в jsdom не применяются: жирность задаёт правило
    // .name:where([data-active]:not([data-compact])) (сверка — DonutCard.styles.test).
    expect(name.hasAttribute('data-active')).toBe(false);
    expect(name.hasAttribute('data-compact')).toBe(false);
    fireEvent.click(category);
    expect(name.hasAttribute('data-active')).toBe(true);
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
