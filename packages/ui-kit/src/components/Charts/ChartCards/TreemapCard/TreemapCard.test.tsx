import { readFileSync } from 'node:fs';
import { join } from 'node:path';

import { act, fireEvent, render, screen } from '@testing-library/react';
import {
  dataArctic,
  dataBlue,
  dataBlueMild,
  dataFuchsiaMinor,
  dataGray,
  dataMalachiteMinor,
  dataOrchid,
  dataSpring,
} from '@ui-kit/tokens';
import { describe, expect, it, onTestFinished, vi } from 'vitest';

import { TreemapCard } from './TreemapCard';
import styles from './TreemapCard.module.css';

const data = {
  title: 'Расходы',
  unit: '₽',
  period: 'за январь',
  previousTotal: 80,
  comparisonLabel: 'к декабрю',
  items: [
    { id: 'travel', name: 'Поездки', value: 10 },
    { id: 'rent', name: 'Аренда', value: 40 },
    { id: 'rent', name: 'Аренда', value: 20 },
    { id: 'training', name: 'Обучение', value: 30 },
    { id: 'other', name: 'Пропущенное значение', value: 0 },
  ],
};

describe('TreemapCard', () => {
  it('красит категории по убыванию доли и сохраняет цвета при смене периода', () => {
    const items = [40, 20, 60, 30, 50, 10].map((value, index) => ({
      id: String(index),
      name: `Категория ${index}`,
      value,
    }));
    const colorOf = (name: string) => {
      const part = screen.getByRole('button', {
        name: new RegExp(`^${name},`),
      });
      return part.style
        .getPropertyValue('--treemap-tile-color')
        .replace(/\s/gu, '');
    };
    const colorsOf = (names: string[]) => names.map(colorOf);
    const normalizeColors = (colors: string[]) =>
      colors.map((color) => color.replace(/\s/gu, ''));
    const { rerender } = render(
      <TreemapCard data={{ ...data, items }} maxParts={6} />,
    );

    const names = [2, 4, 0, 3, 1, 5].map((id) => `Категория ${id}`);
    const firstColors = normalizeColors([
      dataBlue,
      dataOrchid,
      dataFuchsiaMinor,
      dataSpring,
      dataArctic,
      dataBlueMild,
    ]);
    expect(colorsOf(names)).toEqual(firstColors);

    rerender(<TreemapCard loadState="loading" maxParts={6} />);
    const nextItems = [
      { id: 'new', name: 'Новая категория', value: 205 },
      ...items.map((item, index) => ({
        ...item,
        value: [70, 100, 90, 10, 80, 20][index] ?? 0,
      })),
    ];
    rerender(
      <TreemapCard
        data={{ ...data, period: 'за февраль', items: nextItems }}
        maxParts={6}
      />,
    );

    expect(
      colorsOf([
        'Новая категория',
        'Категория 1',
        'Категория 2',
        'Категория 4',
        'Категория 0',
        'Прочее',
      ]),
    ).toEqual(
      normalizeColors([
        dataMalachiteMinor,
        dataArctic,
        dataBlue,
        dataOrchid,
        dataFuchsiaMinor,
        dataGray,
      ]),
    );
    expect(screen.queryByRole('button', { name: /^Категория 5,/u })).toBeNull();

    rerender(<TreemapCard data={{ ...data, items }} maxParts={6} />);
    expect(colorsOf(names)).toEqual(firstColors);
  });

  it('показывает точность итога, разницы и выбранной категории независимо от долей', () => {
    render(<TreemapCard data={data} shareDigits={1} valueDigits={3} />);

    expect(screen.getByText('100,000')).toBeDefined();
    expect(screen.getByText('+20,000 ₽ к декабрю')).toBeDefined();
    fireEvent.click(
      screen.getByRole('button', { name: /Аренда, 60,0%, 60,000\s₽/u }),
    );
    expect(screen.getByText('60,000')).toBeDefined();
    expect(screen.getByText('из 100,000 ₽')).toBeDefined();
  });

  it('показывает итог, складывает одинаковые категории и группирует малые доли', () => {
    render(<TreemapCard data={data} maxParts={2} shareDigits={1} />);

    expect(screen.getByText('Всего')).toBeDefined();
    expect(screen.getByText(/\+20.*к декабрю/)).toBeDefined();
    expect(screen.getByRole('button', { name: /Аренда, 60,0%/ })).toBeDefined();
    expect(screen.getByRole('button', { name: /Прочее, 40,0%/ })).toBeDefined();
    expect(screen.queryByRole('button', { name: /Поездки/ })).toBeNull();
    expect(screen.getByRole('article', { name: 'Расходы' })).toBeDefined();
  });

  it('показывает состав «Прочего» с мыши и клавиатуры даже без подписи в плитке', () => {
    vi.useFakeTimers();
    vi.stubGlobal('matchMedia', () => ({
      matches: false,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
    }));
    onTestFinished(() => {
      vi.useRealTimers();
      vi.unstubAllGlobals();
    });
    const items = [
      { id: 'a', name: 'Основная категория', value: 999 },
      { id: 'b', name: 'Связь', value: 2 },
      { id: 'c', name: 'Поездки', value: 1 },
    ];
    render(<TreemapCard data={{ ...data, items }} maxParts={2} />);
    const other = screen.getByRole('button', { name: /^Прочее,/u });
    expect(other.textContent).toBe('');
    const showTooltip = () => {
      act(() => vi.advanceTimersByTime(600));
      expect(screen.getByRole('tooltip').textContent).toBe(
        'Прочее: Связь, Поездки',
      );
    };

    fireEvent.mouseEnter(other);
    showTooltip();
    fireEvent.mouseLeave(other);
    expect(screen.queryByRole('tooltip')).toBeNull();

    act(() => other.focus());
    showTooltip();
    act(() => other.blur());
    expect(screen.queryByRole('tooltip')).toBeNull();
  });

  it.each([
    { width: 330, plotWidth: 118 },
    { width: 510, plotWidth: 298 },
    { width: 600, plotWidth: 388 },
  ])(
    'при растягивании до $width px оставляет место для итога',
    ({ width, plotWidth }) => {
      const offsetWidth = vi
        .spyOn(HTMLElement.prototype, 'offsetWidth', 'get')
        .mockReturnValue(width);
      onTestFinished(() => offsetWidth.mockRestore());

      const { container } = render(<TreemapCard data={data} stretch />);
      const plot = container.querySelector('svg.recharts-surface');
      expect(plot?.getAttribute('width')).toBe(String(plotWidth));
      expect(screen.getByText('Всего')).toBeDefined();
      expect(screen.getByText('100')).toBeDefined();
    },
  );

  it('возвращает закреплённую категорию после наведения и снимает закрепление', () => {
    render(<TreemapCard data={data} initialSelection="first" />);

    const rent = screen.getByRole('button', { name: /Аренда, 60%/ });
    const training = screen.getByRole('button', { name: /Обучение, 30%/ });
    expect(rent.getAttribute('aria-pressed')).toBe('true');
    fireEvent.mouseEnter(training);
    expect(screen.getByText('30')).toBeDefined();
    fireEvent.mouseLeave(training);
    expect(screen.getByText('60')).toBeDefined();

    fireEvent.click(rent);
    expect(rent.getAttribute('aria-pressed')).toBe('false');
    expect(screen.getByText('Всего')).toBeDefined();
  });

  it('подписывает плитку, если помещается хоть одна строка, и переносит название по словам', () => {
    // Ширина символа близка к шрифту карточки в 12 px.
    const measureText = vi.fn((text: string) => ({
      width: text.length * 6.5,
    }));
    vi.stubGlobal('CanvasRenderingContext2D', class {});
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
    const items = [
      { id: 'a', name: 'Поддержка', value: 32 },
      { id: 'b', name: 'Платёжные сервисы', value: 30 },
      { id: 'c', name: 'Данные и аналитика', value: 27 },
      { id: 'd', name: 'Платформа', value: 24 },
      { id: 'e', name: 'Внутренние сервисы', value: 15 },
    ];
    const { rerender } = render(<TreemapCard data={{ ...data, items: [] }} />);
    expect(screen.getByRole('status').textContent).toBe('Нет данных');

    rerender(<TreemapCard data={{ ...data, items }} />);
    expect(measureText).toHaveBeenCalledWith('Поддержка');

    const nameIn = (name: string) => {
      const tile = screen.getByRole('button', {
        name: new RegExp(`^${name},`),
      });
      // Название: строка без доли, у плитки в одну строку она внутри ряда.
      return Array.from(tile.querySelectorAll('span')).find(
        (span) => !span.querySelector('b'),
      )?.textContent;
    };

    // Низкая широкая плитка: название в одну строку рядом с долей.
    expect(nameIn('Внутренние сервисы')).toBe('Внутренние сервисы');
    // Узкая высокая плитка: союз отрывается от слова, чтобы название
    // поместилось в две строки, а не обрезалось.
    expect(nameIn('Данные и аналитика')).toBe('Данные и аналитика');
    // Слово шире плитки остаётся одной строкой с многоточием.
    expect(nameIn('Платформа')).toBe('Платформа');
  });

  it('пишет текст всех плиток цветом темы, а не по яркости плитки', () => {
    render(<TreemapCard data={data} />);
    fireEvent.click(screen.getByRole('button', { name: /^Аренда,/u }));
    // CSS-модули в jsdom не применяются: у всех плиток, выбранной и
    // приглушённой, один класс без своего цвета текста в style, а цвет текста
    // в правиле класса — только из темы.
    [/^Аренда,/u, /^Обучение,/u].forEach((name) => {
      const tile = screen.getByRole('button', { name });
      expect(tile.classList.contains(styles.tile)).toBe(true);
      expect(tile.style.getPropertyValue('color')).toBe('');
      expect(tile.style.getPropertyValue('--treemap-ink')).toBe('');
    });
    const rule = readFileSync(join(__dirname, 'TreemapCard.module.css'), 'utf8')
      .replace(/\/\*[\s\S]*?\*\//gu, '')
      .match(/\n\.tile\.tile \{([^}]*)\}/u)?.[1];
    expect(rule).toContain('color: token(textPrimary);');
    expect(rule).not.toMatch(/color: var\(--on-(light|dark)-text/u);
    expect(rule).not.toContain('--treemap-ink');
  });

  it('не повторяет период из шапки в подписи итога', () => {
    const headerSelect = {
      label: 'Период данных',
      value: 'feb',
      options: [{ value: 'feb', label: 'за февраль' }],
      onChange: vi.fn(),
    };
    const onClick = vi.fn();
    const { rerender } = render(
      <TreemapCard
        data={data}
        headerSelect={headerSelect}
        action={{ label: 'Подробнее', onClick }}
      />,
    );

    expect(screen.getByText('Всего')).toBeDefined();
    expect(screen.queryByText(/Всего за/u)).toBeNull();
    fireEvent.click(screen.getByRole('button', { name: 'Подробнее' }));
    expect(onClick).toHaveBeenCalledOnce();

    rerender(
      <TreemapCard
        data={data}
        headerSelect={headerSelect}
        periodLabel="за I квартал"
      />,
    );
    expect(screen.getByText('Всего')).toBeDefined();
    expect(screen.queryByText(/Всего за/u)).toBeNull();

    rerender(<TreemapCard data={{ ...data, items: [] }} periodLabel="" />);
    expect(screen.getByRole('status').textContent).toBe('Нет данных');
    // Пустое состояние без нулевого итога.
    expect(screen.queryByText('Всего')).toBeNull();
    expect(screen.queryByText('0')).toBeNull();
    expect(screen.queryByRole('button')).toBeNull();
  });
});
