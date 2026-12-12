import { render } from '@testing-library/react';
import { dataBlue, dataGreen, dataRed } from '@ui-kit/tokens';
import type { ComponentProps } from 'react';
import { expect, it, vi } from 'vitest';

import { AreaPlot, type AreaPlotProps } from './AreaPlot';

vi.mock('recharts', async (importOriginal) => {
  const recharts = await importOriginal<typeof import('recharts')>();
  const { ResponsiveContainer } = recharts;
  return {
    ...recharts,
    ResponsiveContainer: ({
      children,
    }: ComponentProps<typeof ResponsiveContainer>) => (
      <ResponsiveContainer width={360} height={180}>
        {children}
      </ResponsiveContainer>
    ),
  };
});

const plot: Pick<
  AreaPlotProps,
  | 'title'
  | 'height'
  | 'motion'
  | 'categoryKey'
  | 'series'
  | 'currentIndex'
  | 'selectedIndex'
  | 'selectMissingPeriods'
  | 'onSelect'
  | 'onHover'
> = {
  title: 'План',
  height: 180,
  motion: false,
  categoryKey: 'month',
  series: [{ key: 'fact', label: 'Факт', color: dataBlue }],
  currentIndex: 2,
  selectedIndex: 2,
  selectMissingPeriods: false,
  onSelect: () => undefined,
  onHover: () => undefined,
};

it('ограничивает заливку разрыва теми же кривыми, которые видны на графике', () => {
  const { container } = render(
    <AreaPlot
      {...plot}
      data={[
        { month: 'янв', fact: 0, plan: 10 },
        { month: 'фев', fact: 20, plan: 10 },
        { month: 'мар', fact: 20, plan: 10 },
        { month: 'апр', fact: null, plan: 25 },
      ]}
      gap={{
        fact: 'fact',
        plan: 'plan',
        positive: dataGreen,
        negative: dataRed,
      }}
    />,
  );
  const linePaths = Array.from(
    container.querySelectorAll('.recharts-line-curve'),
  );
  expect(linePaths).toHaveLength(2);
  const clipped = Array.from(
    container.querySelectorAll('.recharts-area-area[clip-path]'),
  );
  expect(clipped).toHaveLength(2);
  for (const [index, path] of clipped.entries()) {
    const id = path.getAttribute('clip-path')?.match(/^url\(#(.+)\)$/u)?.[1];
    const clip = container.querySelector(`clipPath[id="${id}"] path`);
    const line = linePaths[index]?.getAttribute('d');
    expect(line).toContain('C');
    expect(clip?.getAttribute('d')?.startsWith(line ?? '')).toBe(true);
  }
});

it('сохраняет форму графика отклонений при переводе миллиардов в миллионы', () => {
  const deviation = { positive: dataGreen, negative: dataRed };
  const makeData = (scale: number) => [
    { month: 'янв', fact: 0.015 * scale },
    { month: 'фев', fact: 0.06 * scale },
  ];
  const { container, rerender } = render(
    <AreaPlot {...plot} deviation={deviation} data={makeData(1)} />,
  );
  const line = () =>
    container
      .querySelector('.recharts-area-curve')
      ?.getAttribute('d')
      ?.replace(/\d+(?:\.\d+)?/gu, (coordinate) =>
        Number(coordinate).toFixed(2),
      );
  const before = line();
  expect(before).toContain('C');
  rerender(<AreaPlot {...plot} deviation={deviation} data={makeData(1000)} />);
  expect(line()).toBe(before);
});

it('помещает хвосты букв подписей оси в высоту графика и делит высоту сетки поровну', () => {
  const { container } = render(
    <AreaPlot
      {...plot}
      grid
      deviation={{ positive: dataGreen, negative: dataRed }}
      data={['янв', 'фев', 'мар', 'апр'].map((month, index) => ({
        month,
        fact: [4, -6, -12, -9][index] ?? null,
      }))}
    />,
  );

  // Хвост «р» и «ф» уходит примерно на 3 px ниже опорной линии, высота графика 180 px
  const march = Array.from(container.querySelectorAll('text')).find(
    (text) => text.textContent === 'мар',
  );
  expect(Number(march?.getAttribute('y')) + 3).toBeLessThanOrEqual(180);

  const rows = Array.from(
    container.querySelectorAll('.recharts-cartesian-grid-horizontal line'),
    (line) => Number(line.getAttribute('y1')),
  ).sort((a, b) => a - b);
  expect(rows).toHaveLength(5);
  const steps = rows.slice(1).map((y, index) => y - (rows[index] ?? y));
  steps.forEach((step) => expect(step).toBeCloseTo(steps[0] ?? 0));
});
