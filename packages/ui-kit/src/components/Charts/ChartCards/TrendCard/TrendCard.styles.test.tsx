import { readFileSync } from 'node:fs';
import { join } from 'node:path';

import { fireEvent, render, screen } from '@testing-library/react';
import { templatePalette } from '@ui-kit/components/Charts/constants/templatePalette';
import stateStyles from '@ui-kit/components/Charts/shared/ChartCardState/ChartCardState.module.css';
import { chartTitleClassName } from '@ui-kit/components/Charts/shared/ChartText/ChartCardHeading';
import frameStyles from '@ui-kit/components/Charts/shared/styles/ChartCardRoot.module.css';
import { chartPointerFocusClassName } from '@ui-kit/components/Charts/shared/styles/chartPointerFocus';
import { describe, expect, it, onTestFinished, vi } from 'vitest';

import { trendCardHeights, trendCardWidths } from './constants';
import { type TrendCalendarData, TrendCard, type TrendPairData } from './index';
import styles from './TrendCard.module.css';
import { pairCardChartHeight } from './ui/CardLayout';

// CSS-модули в jsdom не применяются: проверяются классы, data-* и переменные
// на элементах, а значения — по исходнику модуля
const moduleCss = readFileSync(
  join(__dirname, 'TrendCard.module.css'),
  'utf8',
).replace(/\/\*[\s\S]*?\*\//g, '');
const cssRule = (selector: string) => {
  // Правило с начала строки: `.corner {` не совпадёт с `.sideArea > .corner {`
  const start = moduleCss.indexOf(`\n${selector} {`);
  if (start < 0) throw new Error(`В TrendCard.module.css нет ${selector}`);
  return moduleCss
    .slice(start, moduleCss.indexOf('}', start))
    .replace(/\s+/g, ' ');
};
const has = (element: Element | null | undefined, ...names: string[]) =>
  names.every((name) => element?.classList.contains(name) === true);

const pair: TrendPairData = {
  title: 'Обращения',
  unit: 'шт.',
  series: [{ name: 'Входящие' }, { name: 'Обработанные' }],
  points: [
    { id: 'monday', label: 'пн', values: [27, 0] },
    { id: 'tuesday', label: 'вт', values: [33, 6] },
  ],
};

const calendar: TrendCalendarData = {
  title: 'Время ответа',
  label: 'Время',
  unit: 'мс',
  year: 2026,
  months: [
    { month: 1, value: 100 },
    { month: 2, value: 120 },
  ],
};

const action = { label: 'Открыть отчёт', onClick: vi.fn() };

function mockChartBounds(width = 640, height = 240) {
  vi.stubGlobal(
    'ResizeObserver',
    class {
      observe = vi.fn();

      unobserve = vi.fn();

      disconnect = vi.fn();
    },
  );
  const bounds = vi
    .spyOn(Element.prototype, 'getBoundingClientRect')
    .mockReturnValue(new DOMRect(0, 0, width, height));
  onTestFinished(() => {
    bounds.mockRestore();
    vi.unstubAllGlobals();
  });
}

describe('стили TrendCard', () => {
  it('ставит классы рамки, карточки и фокуса рядом с классом потребителя', () => {
    render(<TrendCard variant="pair" data={pair} className="report-card" />);
    const root = screen.getByRole('article');
    expect(
      has(
        root,
        frameStyles.root,
        styles.card,
        chartPointerFocusClassName,
        'report-card',
      ),
    ).toBe(true);
    expect(root.dataset['slot']).toBe('s');
    expect(root.dataset['variant']).toBe('pair');
    expect(root.dataset['glowSpace']).toBe('oklab');
    expect(root.style.getPropertyValue('--chart-card-accent')).toBe(
      'var(--trend-accent)',
    );
    // Пара — на прозрачном фоне, без выбора периода и растяжения
    expect(root.hasAttribute('data-solid')).toBe(false);
    expect(root.hasAttribute('data-period-select')).toBe(false);
    expect(root.hasAttribute('data-stretch')).toBe(false);
  });

  it('отмечает непрозрачный фон, выбор периода и растяжение атрибутами', () => {
    render(
      <TrendCard
        variant="change"
        size="l"
        data={calendar}
        stretch
        headerSelect={{
          label: 'Год',
          value: '2026',
          options: [{ value: '2026', label: '2026' }],
          onChange: vi.fn(),
        }}
      />,
    );
    const root = screen.getByRole('article');
    expect(root.dataset['slot']).toBe('l');
    expect(root.hasAttribute('data-solid')).toBe(true);
    expect(root.hasAttribute('data-period-select')).toBe(true);
    expect(root.hasAttribute('data-stretch')).toBe(true);
  });

  it('служебные пропсы стилей не попадают в DOM', () => {
    mockChartBounds();
    const { container } = render(
      <TrendCard variant="pair" size="m" data={pair} action={action} />,
    );
    const names = Array.from(container.querySelectorAll('*'), (element) =>
      Array.from(element.attributes, ({ name }) => name),
    ).flat();
    expect(names.filter((name) => name.startsWith('$'))).toEqual([]);
  });

  it('ширина и высота в CSS совпадают с trendCardWidths и trendCardHeights', () => {
    const card = cssRule('.card');
    expect(card).toContain(`width: ${trendCardWidths.s}px;`);
    expect(card).toContain(`height: ${trendCardHeights.s}px;`);
    expect(card).toContain(`--chart-card-height: ${trendCardHeights.s}px;`);
    expect(trendCardWidths.m).toBe(trendCardWidths.l);
    expect(cssRule(".card:where([data-slot='m'], [data-slot='l'])")).toContain(
      `width: ${trendCardWidths.m}px;`,
    );
    expect(trendCardHeights.m).toBe(trendCardHeights.s);
    const large = cssRule(".card:where([data-slot='l'])");
    expect(large).toContain(`height: ${trendCardHeights.l}px;`);
    expect(large).toContain(`--chart-card-height: ${trendCardHeights.l}px;`);
  });

  it('размеры карточки не сильнее двух классов: растяжение рамки их перекрывает', () => {
    const sizeRules = moduleCss
      .split('}')
      .filter((rule) => /\n\s*(width|height|max-width|flex):/u.test(rule))
      .map((rule) => rule.slice(0, rule.indexOf('{')).trim())
      .filter((selector) => selector.startsWith('.card'));
    expect(sizeRules.length).toBeGreaterThan(0);
    for (const selector of sizeRules) {
      expect(selector).not.toMatch(/^\.card\.card/u);
    }
  });

  it('кнопка действия — класс угла поверх стрелки; в M прижата к углу сводки', () => {
    render(
      <TrendCard variant="change" size="m" data={calendar} action={action} />,
    );
    const button = screen.getByRole('button', { name: action.label });
    expect(has(button, styles.corner)).toBe(true);
    expect(has(button.parentElement, styles.sideArea)).toBe(true);
    expect(cssRule('.sideArea > .corner')).toContain('position: absolute;');
    expect(cssRule('.corner')).toContain('background: var(--trend-accent);');
  });

  it.each([
    ['s', styles.compactPlot],
    ['m', styles.sidePlot],
    ['l', styles.largePlot],
  ] as const)(
    'в размере %s график лежит в своей части раскладки',
    (size, plotClass) => {
      mockChartBounds();
      render(<TrendCard variant="change" size={size} data={calendar} />);
      const plot = screen.getByRole('slider');
      expect(has(plot, styles.plotFrame)).toBe(true);
      expect(has(plot.parentElement, plotClass)).toBe(true);
    },
  );

  it('в L ребёнок области графика перекрывает высоту скелетона тремя классами', () => {
    // .plot.plot скелетона и корень RectSkeleton — в другом чанке
    expect(cssRule('.largePlot.largePlot.largePlot > *')).toContain(
      'max-height: none;',
    );
  });

  it('заголовок — h4 с базой заголовка карточек и шрифтом TrendCard', () => {
    render(<TrendCard variant="change" data={calendar} />);
    const title = screen.getByRole('heading', { level: 4 });
    expect(has(title, chartTitleClassName, styles.title)).toBe(true);
    expect(has(title.closest('header'), styles.header)).toBe(true);
  });

  it('высота области графика и маска хвоста пары — переменными в style', () => {
    mockChartBounds();
    const { container } = render(
      <TrendCard variant="pair" size="m" data={pair} />,
    );
    const plot = screen.getByRole('slider');
    expect(plot.style.getPropertyValue('--trend-plot-height')).toBe(
      `${pairCardChartHeight.m}px`,
    );
    const clip = plot.style.getPropertyValue('--trend-tail-clip');
    const id = /^url\(#(.+)\)$/u.exec(clip)?.[1];
    expect(id && container.querySelector(`clipPath[id="${id}"]`)).toBeTruthy();
    expect(
      cssRule('.plotFrame :global(.trend-colored-tail .recharts-line-curve)'),
    ).toContain('clip-path: var(--trend-tail-clip, none);');
  });

  it('без графика пара показывает заполнитель той же высоты', () => {
    render(
      <TrendCard variant="pair" size="l" data={{ ...pair, points: [] }} />,
    );
    const empty = screen.getByText('Нет данных');
    expect(has(empty, styles.plotFrame, styles.emptyPlot)).toBe(true);
    expect(empty.style.getPropertyValue('--trend-plot-height')).toBe(
      `${pairCardChartHeight.l}px`,
    );
  });

  it('точка ряда пары получает цвет переменной', () => {
    const { container } = render(<TrendCard variant="pair" data={pair} />);
    const dots = Array.from(
      container.querySelectorAll<HTMLElement>(`.${styles.seriesDot}`),
      (dot) => dot.style.getPropertyValue('--trend-series-color'),
    );
    expect(dots).toEqual([templatePalette[0], templatePalette[1]]);
  });

  it('оценка сравнения окрашивается по data-tone', () => {
    render(
      <TrendCard variant="change" size="m" data={calendar} better="down" />,
    );
    const tone = screen.getByText(/к январю/u);
    expect(has(tone, styles.tone)).toBe(true);
    expect(tone.dataset['tone']).toBe('negative');
    expect(cssRule(".tone:where([data-tone='negative'])")).toContain(
      'color: token(textNegative);',
    );
  });

  it('подпись у конца линии: строки — переменной, приглушение — data-dim', () => {
    mockChartBounds(320, 190);
    render(
      <TrendCard
        variant="ends"
        size="m"
        data={{
          ...calendar,
          periods: ['янв', 'фев'],
          series: [
            { id: 'a', label: 'Поддержка', values: [28, 32] },
            {
              id: 'b',
              label: 'Мобильный кабинет для бизнеса и частных клиентов',
              values: [14, 15],
            },
          ],
        }}
      />,
    );
    const short = screen.getByText('Поддержка');
    const long = screen.getByText(/^Мобильный кабинет/u);
    expect(has(short, styles.ellipsis, styles.labelName)).toBe(true);
    expect(short.hasAttribute('data-multiline')).toBe(false);
    expect(short.style.getPropertyValue('--trend-label-lines')).toBe('');
    expect(long.hasAttribute('data-multiline')).toBe(true);
    expect(long.style.getPropertyValue('--trend-label-lines')).toBe('2');

    const label = screen.getByRole('button', { name: /^Поддержка · /u });
    fireEvent.click(label);
    expect(short.hasAttribute('data-dim')).toBe(false);
    expect(long.hasAttribute('data-dim')).toBe(true);
  });

  it('скелетон: колонки сводки и подписей — классы поверх CardSkeletonStack', () => {
    const { container, rerender } = render(
      <TrendCard variant="ends" size="m" loadState="loading" />,
    );
    const placeholder = (name: string) =>
      container.querySelector(`[data-chart-placeholder="${name}"]`);
    expect(
      has(
        placeholder('end-labels'),
        stateStyles.stack,
        styles.skeletonEndLabels,
      ),
    ).toBe(true);
    expect(
      has(
        placeholder('summary'),
        stateStyles.stack,
        styles.skeletonSideSummary,
      ),
    ).toBe(true);
    // gap базы стека перекрывается двумя классами
    expect(cssRule('.skeletonEndLabels.skeletonEndLabels')).toContain(
      'gap: token(spacing4x);',
    );

    rerender(<TrendCard variant="change" size="s" loadState="loading" />);
    expect(
      has(
        placeholder('summary'),
        stateStyles.stack,
        styles.skeletonCompactSummary,
      ),
    ).toBe(true);
  });
});
