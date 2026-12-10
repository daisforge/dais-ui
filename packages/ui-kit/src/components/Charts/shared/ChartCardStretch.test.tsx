import { render, screen } from '@testing-library/react';
import { AreaPlanCard } from '@ui-kit/components/Charts/ChartCards/AreaPlanCard';
import { DonutCard } from '@ui-kit/components/Charts/ChartCards/DonutCard';
import { KpiCard } from '@ui-kit/components/Charts/ChartCards/KpiCard';
import { PeriodPlanCard } from '@ui-kit/components/Charts/ChartCards/PeriodPlanCard';
import { ShareBarsCard } from '@ui-kit/components/Charts/ChartCards/ShareBarsCard';
import { TreemapCard } from '@ui-kit/components/Charts/ChartCards/TreemapCard';
import { TrendCard } from '@ui-kit/components/Charts/ChartCards/TrendCard';
import type { ComponentType } from 'react';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';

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

const cardWidth = () => getComputedStyle(screen.getByRole('article')).width;
const svgWidths = (container: HTMLElement) =>
  Array.from(container.querySelectorAll('svg.recharts-surface'), (svg) =>
    Number(svg.getAttribute('width')),
  );

describe('растягивание карточек', () => {
  it.each<[string, ComponentType<{ stretch?: boolean }>, string]>([
    ['KpiCard', (p) => <KpiCard title="Выручка" value={10} {...p} />, '250px'],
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
    ['TrendCard', (p) => <TrendCard loadState="loading" {...p} />, '250px'],
    [
      'PeriodPlanCard',
      (p) => <PeriodPlanCard loadState="loading" {...p} />,
      '250px',
    ],
    [
      'AreaPlanCard',
      (p) => <AreaPlanCard loadState="loading" {...p} />,
      '250px',
    ],
  ])(
    // Ширину растянутой рамки проверяет play-сценарий в Storybook: jsdom
    // не учитывает специфичность селекторов.
    '%s без stretch сохраняет ширину размера',
    (_, Card, fixedWidth) => {
      render(<Card />);
      expect(cardWidth()).toBe(fixedWidth);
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

  it('TreemapCard расширяет мозаику, а колонку итога оставляет прежней', () => {
    const { container, rerender } = render(<TreemapCard data={composition} />);
    expect(svgWidths(container)).toEqual([298]);

    rerender(<TreemapCard data={composition} stretch />);
    expect(svgWidths(container)).toEqual([298]);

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
