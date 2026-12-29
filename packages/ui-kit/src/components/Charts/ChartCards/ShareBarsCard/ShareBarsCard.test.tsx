import { readFileSync } from 'node:fs';
import { join } from 'node:path';

import { fireEvent, render, screen, within } from '@testing-library/react';
import { mutedPartColor } from '@ui-kit/components/Charts/model/composition/parts';
import compositionStyles from '@ui-kit/components/Charts/shared/CompositionCard/CompositionCard.module.css';
import {
  ellipsisClassName,
  partButtonClassName,
} from '@ui-kit/components/Charts/shared/CompositionCard/CompositionCardParts';
import summaryStyles from '@ui-kit/components/Charts/shared/CompositionCard/CompositionSummary.module.css';
import { wideCompositionPlotWidth } from '@ui-kit/components/Charts/shared/CompositionCard/constants';
import { Rectangle } from 'recharts';
import { describe, expect, it, vi } from 'vitest';

import { cls } from './classNames';
import {
  amountWidth,
  columnNameWidth,
  legendColumns,
  legendRow,
  rowHeight,
} from './layout';
import { ShareBarsCard } from './ShareBarsCard';
import styles from './ShareBarsCard.module.css';

const data = {
  title: 'Расходы по статьям',
  unit: 'млн ₽',
  previousTotal: 70,
  comparisonLabel: 'к 2025',
  items: [
    { id: 'a', name: 'Оплата труда', value: 60 },
    { id: 'b', name: 'Аренда', value: 30 },
    { id: 'c', name: 'Связь', value: 10 },
  ],
};

describe('ShareBarsCard', () => {
  it('показывает точность абсолютных значений и отклонения независимо от долей', () => {
    render(
      <ShareBarsCard data={data} size="m" shareDigits={1} valueDigits={3} />,
    );

    const category = screen.getByRole('button', {
      name: /Аренда, 30,0%, 30,000\sмлн\s₽/u,
    });
    expect(within(category).getByText('30,000')).toBeDefined();
    expect(screen.getByText('100,000')).toBeDefined();
    expect(screen.getByText('+30,000 млн ₽ к 2025')).toBeDefined();
  });

  it.each(['s', 'm'] as const)(
    'в размере %s разделяет долю категории и разницу процентного итога с базой',
    (size) => {
      render(
        <ShareBarsCard
          size={size}
          data={{
            ...data,
            unit: '%',
            previousTotal: 30,
            items: data.items.map((item) => ({
              ...item,
              value: item.value / 2,
            })),
          }}
        />,
      );

      expect(screen.getByText('+20 п.п. к 2025')).toBeDefined();
      const category = screen.getByRole('button', {
        name: 'Оплата труда, 60%, 30%',
      });
      if (size === 'm') {
        expect(within(category).getByText('60%')).toBeDefined();
        expect(within(category).getByText('30%')).toBeDefined();
      }
    },
  );

  it.each(['s', 'm'] as const)(
    'сохраняет переход на пустых данных в размере %s',
    (size) => {
      const onClick = vi.fn();
      const label = 'Открыть отчёт';
      const empty = { ...data, period: 'Декабрь 2026', items: [] };
      const { rerender } = render(<ShareBarsCard size={size} data={empty} />);

      const period = screen.getByText('Декабрь 2026');
      expect(period.closest('[title]')).toBeNull();
      expect(screen.getByRole('status').textContent).toBe('Нет данных');
      expect(screen.queryByText('0')).toBeNull();
      expect(period.querySelector('svg')).toBeNull();
      expect(screen.queryByRole('combobox')).toBeNull();
      expect(screen.queryByRole('button')).toBeNull();

      rerender(
        <ShareBarsCard size={size} data={empty} action={{ label, onClick }} />,
      );

      const button = screen.getByRole('button', { name: label });
      expect(button.tagName).toBe('BUTTON');
      expect(button.getAttribute('type')).toBe('button');
      fireEvent.click(button);
      expect(onClick).toHaveBeenCalledTimes(1);
    },
  );

  it('не меняет выбор при наведении на пункт легенды, повторный клик восстанавливает итог', () => {
    render(<ShareBarsCard data={data} initialSelection="first" />);

    const payroll = screen.getByRole('button', { name: /Оплата труда, 60%/ });
    const rent = screen.getByRole('button', { name: /Аренда, 30%/ });
    expect(payroll.getAttribute('aria-pressed')).toBe('true');
    expect(screen.getByText('60')).toBeDefined();
    fireEvent.mouseEnter(rent);
    expect(screen.getByText('60')).toBeDefined();
    expect(screen.queryByText('30')).toBeNull();
    fireEvent.mouseLeave(rent);
    expect(screen.getByText('60')).toBeDefined();
    fireEvent.click(payroll);
    expect(payroll.getAttribute('aria-pressed')).toBe('false');
    expect(screen.getByText('100')).toBeDefined();
    expect(screen.getByText(/\+30.*к 2025/)).toBeDefined();
  });

  it('в размере M сохраняет общий итог при выборе строки', () => {
    render(<ShareBarsCard data={data} size="m" shareDigits={1} />);

    const rent = screen.getByRole('button', { name: /Аренда, 30,0%/ });
    fireEvent.mouseEnter(rent);
    expect(rent.getAttribute('aria-pressed')).toBe('false');
    expect(screen.getByText('100')).toBeDefined();
    fireEvent.click(rent);
    expect(rent.getAttribute('aria-pressed')).toBe('true');
    expect(screen.getByText('100')).toBeDefined();
  });

  it('в S показывает все части в легенде: название слева, доля справа столбцом', () => {
    const { container } = render(<ShareBarsCard data={data} size="s" />);
    const legend = screen.getByRole('button', {
      name: /^Оплата труда,/,
    }).parentElement;
    if (!legend) throw new Error('нет легенды');

    // CSS-модули в jsdom не применяются: колонки задаёт data-columns, правила
    // сверяет тест «стили карточки» ниже.
    expect(within(legend).getAllByRole('button')).toHaveLength(3);
    expect(legend.classList.contains(styles.dots)).toBe(true);
    expect(legend.dataset['columns']).toBe('1');
    const share = within(legend).getByText('60%');
    expect(share.tagName).toBe('B');
    expect(share.parentElement?.classList.contains(styles.dot)).toBe(true);
    expect(container.textContent).toContain('Оплата труда60%');
  });

  it('в S переходит на две колонки, когда все части не помещаются в одну', () => {
    // Высота 170 px остаётся под двухстрочным заголовком.
    expect(legendColumns(5, 170)).toBe(1);
    expect(legendColumns(6, 170)).toBe(2);
    // Полоса стоит вплотную к строке пояснения, поэтому шесть строк
    // помещаются в одну колонку уже при 186 px, а при 184 px ещё нет.
    expect(legendColumns(6, 184)).toBe(2);
    expect(legendColumns(6, 186)).toBe(1);
  });

  it('в M начинает итог вровень с первой строкой полос', () => {
    render(<ShareBarsCard data={data} size="m" />);
    const totals = screen.getByText('Всего').parentElement;
    if (!totals) throw new Error('нет итога');

    // Три строки по 28 px по центру графика высотой 186 px и подпись 18 px
    // по центру первой строки. Отступ приходит переменной, padding-top из
    // неё ставит класс модуля.
    expect(totals.classList.contains(summaryStyles.totals)).toBe(true);
    expect(totals.classList.contains(styles.wideTotals)).toBe(true);
    expect(totals.style.getPropertyValue('--share-totals-offset')).toBe('56px');
  });

  it('приглушает невыбранные части так, что они остаются различимы', () => {
    const share = /(\d+)%/u.exec(mutedPartColor('red'));
    expect(Number(share?.[1])).toBeGreaterThanOrEqual(50);
  });

  it('заменяет подпись в шапке и не повторяет период в подписи итога', () => {
    const props = { data: { ...data, period: '2026' }, size: 'm' } as const;
    const { rerender } = render(
      <ShareBarsCard {...props} periodLabel="За декабрь" />,
    );

    expect(screen.getByText('За декабрь')).toBeDefined();
    expect(screen.queryByText('2026')).toBeNull();
    expect(screen.getByText('Всего')).toBeDefined();

    rerender(<ShareBarsCard {...props} periodLabel="" />);
    expect(screen.queryByText('2026')).toBeNull();
    expect(screen.getByText('Всего')).toBeDefined();
  });

  describe('стили карточки', () => {
    const css = readFileSync(
      join(__dirname, 'ShareBarsCard.module.css'),
      'utf8',
    )
      .replace(/\/\*[\s\S]*?\*\//g, '')
      .replace(/\s+/g, ' ');
    const rule = (selector: string) =>
      css.match(
        new RegExp(
          `(?:^|\\}) ${selector.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')} \\{([^}]*)\\}`,
        ),
      )?.[1] ?? '';

    it('ставит публичный класс и класс потребителя на корень рамки состава', () => {
      render(<ShareBarsCard data={data} className="report-card" />);
      const root = screen.getByRole('article');
      for (const name of [cls.root, compositionStyles.card, 'report-card'])
        expect(root.classList.contains(name)).toBe(true);
    });

    it('легенда S: классы кнопок части, выбор — data-active, без служебных пропсов в DOM', () => {
      const { container } = render(
        <ShareBarsCard
          data={data}
          initialSelection="first"
          action={{ label: 'Открыть', onClick: vi.fn() }}
        />,
      );
      const payroll = screen.getByRole('button', { name: /^Оплата труда,/ });
      const rent = screen.getByRole('button', { name: /^Аренда,/ });
      for (const name of [partButtonClassName, styles.dot])
        expect(payroll.classList.contains(name)).toBe(true);
      expect(payroll.hasAttribute('data-active')).toBe(true);
      expect(rent.hasAttribute('data-active')).toBe(false);
      expect(
        payroll.querySelector(`.${ellipsisClassName}`)?.textContent,
      ).toContain('Оплата');

      const legend = payroll.parentElement as HTMLElement;
      expect(legend.hasAttribute('data-arrow')).toBe(true);
      expect(legend.style.getPropertyValue('--share-legend-row-gap')).toBe(
        '2px',
      );
      const strip = container.querySelector(`.${styles.strip}`);
      expect(strip?.getAttribute('aria-hidden')).toBe('true');
      const attributes = Array.from(
        container.querySelectorAll('*'),
        (element) => Array.from(element.attributes, ({ name }) => name),
      ).flat();
      expect(attributes.filter((name) => name.startsWith('$'))).toEqual([]);
    });

    it('строки M: высота и ширина доли переменными, колонка графика — шириной', () => {
      const { container } = render(
        <ShareBarsCard data={data} size="m" shareDigits={1} />,
      );
      const rent = screen.getByRole('button', { name: /^Аренда,/ });
      for (const name of [partButtonClassName, styles.rowButton])
        expect(rent.classList.contains(name)).toBe(true);
      expect(rent.style.getPropertyValue('--share-row-height')).toBe(
        `${rowHeight}px`,
      );
      expect(rent.style.getPropertyValue('--share-percent-width')).toBe('44px');
      expect(rent.hasAttribute('data-active')).toBe(false);
      fireEvent.click(rent);
      expect(rent.hasAttribute('data-active')).toBe(true);

      const column = container.querySelector(`.${styles.chartColumn}`);
      expect(
        (column as HTMLElement | null)?.style.getPropertyValue(
          '--share-plot-width',
        ),
      ).toBe(`${wideCompositionPlotWidth}px`);
    });

    // jsdom не дожидается анимации полос recharts, поэтому фигура проверяется
    // отдельно: класс модуля доходит до path, лишних атрибутов нет.
    it('сегмент полосы — Rectangle recharts с классом перехода цвета', () => {
      const { container } = render(
        <svg>
          <Rectangle
            className={styles.shape}
            x={0}
            y={0}
            width={40}
            height={10}
            radius={5}
            fill="red"
          />
        </svg>,
      );
      const path = container.querySelector('path');
      expect(path?.classList.contains(styles.shape)).toBe(true);
      expect(path?.classList.contains('recharts-rectangle')).toBe(true);
      expect(
        Array.from(path?.attributes ?? [], ({ name }) => name).sort(),
      ).toEqual(['class', 'd', 'fill', 'height', 'radius', 'width', 'x', 'y']);
    });

    it('литералы CSS совпадают с константами раскладки', () => {
      expect(rule('.rowButton')).toContain(
        `grid-template-columns: ${columnNameWidth}px minmax(0, 1fr) calc(var(--share-percent-width) + 8px) ${amountWidth}px;`,
      );
      expect(rule('.dot.dot')).toContain(`line-height: ${legendRow}px;`);
      expect(rule('.skeletonRow')).toContain(`height: ${rowHeight}px;`);
      expect(rule('.dots')).toContain(
        'grid-template-columns: repeat(2, minmax(0, 1fr));',
      );
      expect(rule(".dots:where([data-columns='1'])")).toContain(
        'grid-template-columns: repeat(1, minmax(0, 1fr));',
      );
      expect(rule('.dot b')).toContain('margin-left: auto;');
    });

    it('шрифт и цвет кнопок части перекрывают базу partButton двойным классом', () => {
      for (const property of [
        'font-size',
        'line-height',
        'color',
        'font-weight',
      ])
        expect(rule('.dot.dot')).toContain(`${property}:`);
      for (const property of ['typography', 'letter-spacing', 'line-height'])
        expect(rule('.rowButton.rowButton')).toContain(`${property}:`);
      for (const property of ['font', 'color', 'line-height'])
        expect(rule('.dot')).not.toContain(` ${property}:`);
    });
  });
});
