import { render, screen } from '@testing-library/react';
import { chartCardAccents } from '@ui-kit/components/Charts/constants/chartCardAccents';
import { expect, it, vi } from 'vitest';

import { KpiCard } from './KpiCard';

const series = [
  { label: 'Пн', value: 10 },
  { label: 'Вт', value: 15 },
  { label: 'Пн', value: 20 },
];

it.each(['xs', 's'] as const)(
  'сохраняет заливку под линией в размере %s при передаче прежней настройки',
  (size) => {
    const props = { title: 'Продажи', value: 20, series, size };
    const { container, rerender } = render(<KpiCard {...props} />);
    const fillOpacity = () =>
      container
        .querySelector('linearGradient stop[offset="0"]')
        ?.getAttribute('stop-opacity');
    expect(Number(fillOpacity())).toBeCloseTo(0.21);

    const legacyProps = { fill: 0.65 };
    rerender(<KpiCard {...props} {...legacyProps} />);

    expect(Number(fillOpacity())).toBeCloseTo(0.21);
  },
);

it('рисует точку и пунктир на последней позиции при повторяющейся подписи', () => {
  const { container } = render(
    <KpiCard title="Продажи" value={20} series={series} />,
  );
  const line = container.querySelector('.recharts-reference-line line');
  const dot = container.querySelector('circle[r="4.5"]');
  expect(line).not.toBeNull();
  expect(dot).not.toBeNull();
  expect(Number(line?.getAttribute('x1'))).toBeCloseTo(
    Number(dot?.getAttribute('cx')),
  );
  expect(Number(dot?.getAttribute('cx'))).toBeGreaterThan(100);
});

it('рисует точки отрицательных столбцов вниз от нуля пропорционально значению', () => {
  const { container } = render(
    <KpiCard
      title="Продажи"
      value={40}
      size="xs"
      sparkShape="columns"
      series={[-80, -10, 40].map((value, i) => ({ label: String(i), value }))}
    />,
  );
  const groups = Array.from(
    container.querySelectorAll('.recharts-bar-rectangle'),
    (bar) =>
      Array.from(bar.querySelectorAll('circle'), (dot) =>
        Number(dot.getAttribute('cy')),
      ),
  );
  expect(groups).toHaveLength(3);
  expect(groups[0]?.length).toBeGreaterThan(groups[1]?.length ?? 0);
  expect(Math.max(...(groups[0] ?? []))).toBeGreaterThan(
    Math.max(...(groups[1] ?? [])),
  );
  expect(Math.min(...(groups[1] ?? []))).toBeGreaterThan(
    Math.max(...(groups[2] ?? [])),
  );
});

it('сохраняет дробную разницу и округляет только по выбранной точности', () => {
  const props = {
    title: 'Продажи',
    value: 10.4,
    compare: { base: 10.1, label: 'к прошлому месяцу' },
  };
  const { rerender } = render(<KpiCard {...props} />);
  expect(screen.getByText(/\+0,3 к прошлому месяцу/u)).toBeDefined();
  rerender(<KpiCard {...props} valueDigits={0} />);
  expect(screen.getByText('0 к прошлому месяцу')).toBeDefined();
});

it('считает превышение лимита неблагоприятным при better down', () => {
  const props = { title: 'Расходы', value: 120, plan: 100, toneColor: true };
  const { container, rerender } = render(<KpiCard {...props} />);
  const progressEnd = () =>
    container
      .querySelector('.recharts-bar-rectangle circle')
      ?.getAttribute('fill');
  expect(progressEnd()).toBe(chartCardAccents.green);
  rerender(<KpiCard {...props} better="down" />);
  expect(screen.getByText('120% плана')).toBeDefined();
  expect(progressEnd()).toBe(chartCardAccents.red);
});

it('сразу показывает значение при системном уменьшении движения', () => {
  const matches = vi.fn(() => ({
    matches: true,
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
  }));
  vi.stubGlobal('matchMedia', matches);
  try {
    render(<KpiCard title="Продажи" value={20} series={series} motion />);
    expect(screen.getByText('20')).toBeDefined();
    expect(matches).toHaveBeenCalledWith('(prefers-reduced-motion: reduce)');
  } finally {
    vi.unstubAllGlobals();
  }
});
