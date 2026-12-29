import { readFileSync } from 'node:fs';
import { join } from 'node:path';

import { render, screen } from '@testing-library/react';
import { AreaPlanCard } from '@ui-kit/components/Charts/ChartCards/AreaPlanCard';
import areaStyles from '@ui-kit/components/Charts/ChartCards/AreaPlanCard/AreaPlanCard.module.css';
import { DonutCard } from '@ui-kit/components/Charts/ChartCards/DonutCard';
import { KpiCard } from '@ui-kit/components/Charts/ChartCards/KpiCard';
import kpiStyles from '@ui-kit/components/Charts/ChartCards/KpiCard/KpiCard.module.css';
import { PeriodPlanCard } from '@ui-kit/components/Charts/ChartCards/PeriodPlanCard';
import periodStyles from '@ui-kit/components/Charts/ChartCards/PeriodPlanCard/PeriodPlanCard.module.css';
import { ShareBarsCard } from '@ui-kit/components/Charts/ChartCards/ShareBarsCard';
import { TreemapCard } from '@ui-kit/components/Charts/ChartCards/TreemapCard';
import { TrendCard } from '@ui-kit/components/Charts/ChartCards/TrendCard';
import trendStyles from '@ui-kit/components/Charts/ChartCards/TrendCard/TrendCard.module.css';
import type { ComponentType } from 'react';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';

import { compositionWidths } from './CompositionCard/constants';

const items = [
  { id: 'a', name: 'Поддержка', value: 30 },
  { id: 'b', name: 'Платформа', value: 20 },
];
const composition = { title: 'Доли', items };

// jsdom не считает вёрстку: ширину растянутой карточки задаём явно.
const cellWidth = 400;
let offsetWidth: PropertyDescriptor | undefined;
beforeEach(() => {
  offsetWidth = Object.getOwnPropertyDescriptor(
    HTMLElement.prototype,
    'offsetWidth',
  );
  Object.defineProperty(HTMLElement.prototype, 'offsetWidth', {
    configurable: true,
    get: () => cellWidth,
  });
});
afterEach(() => {
  if (offsetWidth)
    Object.defineProperty(HTMLElement.prototype, 'offsetWidth', offsetWidth);
});

interface CardModule {
  css: string;
  className: string | undefined;
}

const cardsDir = join(__dirname, '../ChartCards');

// Ширина карточки по её CSS-модулю: правила `.card`, `.card[data-slot='x']`
// и `.card:where([data-slot='x'], …)` в порядке файла
function cssCardWidth(file: string, slot: string | undefined) {
  const css = readFileSync(join(cardsDir, file), 'utf8').replace(
    /\/\*[\s\S]*?\*\//g,
    '',
  );
  let width: string | undefined;
  const slotOnly = (list: string) =>
    list
      .split(',')
      .every((part) => /^\[data-slot='[a-z]+'\]$/.test(part.trim()));
  const applies = (selector: string) => {
    if (selector === '.card') return true;
    const match = /^\.card(?::where\((.+)\)|(\[[^\]]+\]))$/.exec(selector);
    const list = match?.[1] ?? match?.[2];
    return (
      list !== undefined &&
      slotOnly(list) &&
      list.includes(`[data-slot='${slot}']`)
    );
  };
  for (const [, selectors = '', body = ''] of css.matchAll(
    /([^{}]+)\{([^{}]*)\}/g,
  )) {
    // Запятые внутри :where() не разделяют селекторы
    if (!selectors.split(/,(?![^()]*\))/).some((s) => applies(s.trim())))
      continue;
    for (const [, value = ''] of body.matchAll(
      /(?:^|;)\s*width\s*:\s*([^;]+)/g,
    ))
      width = value.trim();
  }
  return width;
}

// CSS-модули в jsdom не применяются: ширину карточек состава задаёт
// CompositionCard.module.css по data-size из compositionWidths (сверка —
// CompositionCard.styles.test), остальных — их CSS-модуль по классу карточки
// и data-slot.
const cardWidth = (card?: CardModule) => {
  const root = screen.getByRole('article');
  const size = root.dataset['size'];
  if (size === 's' || size === 'm') return `${compositionWidths[size]}px`;
  if (!card?.className) throw new Error('Нет CSS-модуля карточки');
  expect(root.classList.contains(card.className)).toBe(true);
  return cssCardWidth(card.css, root.dataset['slot']);
};
const svgWidths = (container: HTMLElement) =>
  Array.from(container.querySelectorAll('svg.recharts-surface'), (svg) =>
    Number(svg.getAttribute('width')),
  );

describe('растягивание карточек', () => {
  it.each<[string, ComponentType<{ stretch?: boolean }>, string, CardModule?]>([
    [
      'KpiCard',
      (p) => <KpiCard title="Выручка" value={10} {...p} />,
      '250px',
      { css: 'KpiCard/KpiCard.module.css', className: kpiStyles.card },
    ],
    [
      'DonutCard',
      (p) => <DonutCard data={composition} size="m" {...p} />,
      '510px',
    ],
    [
      'ShareBarsCard',
      (p) => <ShareBarsCard data={composition} {...p} />,
      '250px',
    ],
    ['TreemapCard', (p) => <TreemapCard data={composition} {...p} />, '510px'],
    // У карточек с периодами проверяем рамку в состоянии загрузки: данные
    // для размера не нужны.
    [
      'TrendCard',
      (p) => <TrendCard loadState="loading" {...p} />,
      '250px',
      { css: 'TrendCard/TrendCard.module.css', className: trendStyles.card },
    ],
    [
      'PeriodPlanCard',
      (p) => <PeriodPlanCard loadState="loading" {...p} />,
      '250px',
      {
        css: 'PeriodPlanCard/PeriodPlanCard.module.css',
        className: periodStyles.card,
      },
    ],
    [
      'AreaPlanCard',
      (p) => <AreaPlanCard loadState="loading" {...p} />,
      '250px',
      {
        css: 'AreaPlanCard/AreaPlanCard.module.css',
        className: areaStyles.card,
      },
    ],
  ])(
    // Ширину растянутой рамки проверяет play-сценарий в Storybook: jsdom
    // не учитывает специфичность селекторов.
    '%s без stretch сохраняет ширину размера',
    (_, Card, fixedWidth, card) => {
      render(<Card />);
      expect(cardWidth(card)).toBe(fixedWidth);
    },
  );

  it('ShareBarsCard рисует полосу по ширине растянутой карточки', () => {
    const { container, rerender } = render(
      <ShareBarsCard data={composition} />,
    );
    expect(svgWidths(container)).toEqual([218]);

    rerender(<ShareBarsCard data={composition} stretch />);
    expect(svgWidths(container)).toEqual([cellWidth - 32]);
  });

  it('TreemapCard меняет ширину мозаики и сохраняет ширину колонки итога', () => {
    const { container, rerender } = render(<TreemapCard data={composition} />);
    expect(svgWidths(container)).toEqual([298]);

    rerender(<TreemapCard data={composition} stretch />);
    expect(svgWidths(container)).toEqual([cellWidth - 32 - 180]);

    Object.defineProperty(HTMLElement.prototype, 'offsetWidth', {
      configurable: true,
      get: () => 700,
    });
    rerender(<TreemapCard data={composition} stretch={false} />);
    rerender(<TreemapCard data={composition} stretch />);
    expect(svgWidths(container)).toEqual([700 - 32 - 180]);
  });

  it('KpiCard рисует мини-график по ширине растянутой карточки', () => {
    const series = [1, 2, 3].map((value) => ({ label: `${value}`, value }));
    const props = { title: 'Выручка', value: 3, series };
    const { container, rerender } = render(<KpiCard {...props} />);
    const [fixed = 0] = svgWidths(container);

    rerender(<KpiCard {...props} stretch />);
    expect(svgWidths(container)[0]).toBe(fixed + cellWidth - 250);
  });
});

describe('растягивание по высоте ячейки', () => {
  // Ячейка сетки дашборда: ряд 280 px, у пары XS по 135 px.
  let cellHeight = 280;
  let offsetHeight: PropertyDescriptor | undefined;
  beforeEach(() => {
    cellHeight = 280;
    offsetHeight = Object.getOwnPropertyDescriptor(
      HTMLElement.prototype,
      'offsetHeight',
    );
    Object.defineProperty(HTMLElement.prototype, 'offsetHeight', {
      configurable: true,
      get: () => cellHeight,
    });
  });
  afterEach(() => {
    if (offsetHeight)
      Object.defineProperty(
        HTMLElement.prototype,
        'offsetHeight',
        offsetHeight,
      );
  });

  const svgHeights = (container: HTMLElement) =>
    Array.from(container.querySelectorAll('svg.recharts-surface'), (svg) =>
      Number(svg.getAttribute('height')),
    );
  const five = {
    title: 'Доли',
    items: ['a', 'b', 'c', 'd', 'e'].map((id, index) => ({
      id,
      name: `Часть ${id}`,
      value: 10 + index,
    })),
  };

  it('TreemapCard отдаёт мозаике всю добавку высоты', () => {
    const { container, rerender } = render(<TreemapCard data={composition} />);
    expect(svgHeights(container)).toEqual([186]);

    rerender(<TreemapCard data={composition} stretch />);
    expect(svgHeights(container)).toEqual([186 + 30]);
  });

  it('DonutCard M отдаёт кольцу добавку высоты', () => {
    const { container, rerender } = render(
      <DonutCard data={composition} size="m" />,
    );
    expect(svgHeights(container)).toEqual([186]);

    rerender(<DonutCard data={composition} size="m" stretch />);
    expect(svgHeights(container)).toEqual([186 + 30]);
  });

  it('ShareBarsCard M раздвигает строки полос, полосы прежней толщины', () => {
    const { container, rerender } = render(
      <ShareBarsCard data={five} size="m" />,
    );
    expect(svgHeights(container)).toEqual([5 * 28]);

    rerender(<ShareBarsCard data={five} size="m" stretch />);
    expect(svgHeights(container)).toEqual([5 * (28 + 6)]);
  });

  it('KpiCard S отдаёт добавку высоты мини-графику', () => {
    const series = [1, 2, 3].map((value) => ({ label: `${value}`, value }));
    const props = { title: 'Выручка', value: 3, series };
    const { container, rerender } = render(<KpiCard {...props} />);
    const [fixed = 0] = svgHeights(container);

    rerender(<KpiCard {...props} stretch />);
    expect(svgHeights(container)).toEqual([fixed + 30]);
  });

  it('KpiCard XS отдаёт добавку высоты мини-графику', () => {
    cellHeight = 135;
    const series = [1, 2, 3].map((value) => ({ label: `${value}`, value }));
    const props = { title: 'Выручка', value: 3, series, size: 'xs' as const };
    const { container, rerender } = render(<KpiCard {...props} />);
    const [fixed = 0] = svgHeights(container);

    rerender(<KpiCard {...props} stretch />);
    expect(svgHeights(container)).toEqual([fixed + 15]);
  });

  it.each<[string, ComponentType<{ stretch?: boolean }>]>([
    ['KpiCard', (p) => <KpiCard title="Выручка" value={10} {...p} />],
    ['DonutCard', (p) => <DonutCard data={composition} size="m" {...p} />],
    ['ShareBarsCard', (p) => <ShareBarsCard data={composition} {...p} />],
    ['TreemapCard', (p) => <TreemapCard data={composition} {...p} />],
  ])('%s без stretch не замеряет высоту и сохраняет график', (_, Card) => {
    const { container } = render(<Card />);
    const fixed = svgHeights(container);
    cellHeight = 400;
    const { container: other } = render(<Card />);
    expect(svgHeights(other)).toEqual(fixed);
  });
});
