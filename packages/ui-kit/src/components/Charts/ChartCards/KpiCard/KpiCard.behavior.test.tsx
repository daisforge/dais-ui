import { act, render, screen } from '@testing-library/react';
import { dataGreen, dataOrange, dataOrchid, dataRed } from '@ui-kit/tokens';
import { expect, it, onTestFinished, vi } from 'vitest';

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

it('уменьшает мини-график в S, когда длинная подпись оставляет меньше места', () => {
  let availableHeight = 88;
  let resize: (() => void) | undefined;
  const height = vi
    .spyOn(Element.prototype, 'clientHeight', 'get')
    .mockImplementation(() => availableHeight);
  vi.stubGlobal(
    'ResizeObserver',
    class {
      constructor(callback: ResizeObserverCallback) {
        resize = () => callback([], this);
      }

      observe = vi.fn();
      unobserve = vi.fn();
      disconnect = vi.fn();
    },
  );
  onTestFinished(() => {
    height.mockRestore();
    vi.unstubAllGlobals();
  });

  const props = { title: 'Заявки', value: 20, series };
  const { container, rerender } = render(<KpiCard {...props} />);
  const line = () => container.querySelector('.recharts-reference-line line');
  const plotBottom = () => {
    const reference = line();
    return Math.max(
      Number(reference?.getAttribute('y1')),
      Number(reference?.getAttribute('y2')),
    );
  };
  const regular = plotBottom();

  rerender(
    <KpiCard
      {...props}
      subtitle="Среднее значение показателя по всем рабочим направлениям"
    />,
  );
  availableHeight = 48;
  act(() => resize?.());
  expect(line()).not.toBeNull();
  // Координаты SVG включают 16px сверху под свечение.
  expect(plotBottom()).toBeLessThanOrEqual(availableHeight + 16);
  expect(plotBottom()).toBeLessThan(regular);

  availableHeight = 0;
  act(() => resize?.());
  expect(line()).toBeNull();

  rerender(<KpiCard {...props} />);
  availableHeight = 88;
  act(() => resize?.());
  expect(plotBottom()).toBe(regular);

  rerender(<KpiCard {...props} loadState="loading" />);
  expect(line()).toBeNull();
  availableHeight = 48;
  rerender(<KpiCard {...props} />);
  expect(line()).not.toBeNull();
  expect(plotBottom()).toBeLessThan(regular);
});

it('оставляет между точками столбика зазор не меньше 2 px', () => {
  const { container } = render(
    <KpiCard
      title="Численность"
      value={128}
      size="xs"
      sparkShape="columns"
      series={[114, 116, 119, 123, 128].map((value, i) => ({
        label: String(i),
        value,
      }))}
    />,
  );
  const columns = Array.from(
    container.querySelectorAll('.recharts-bar-rectangle'),
    (bar) =>
      Array.from(bar.querySelectorAll('circle'), (dot) => ({
        cy: Number(dot.getAttribute('cy')),
        r: Number(dot.getAttribute('r')),
      })),
  );
  expect(columns).toHaveLength(5);
  const gaps = columns.flatMap((dots) =>
    dots
      .slice(1)
      .map((dot, i) => Math.abs((dots[i]?.cy ?? 0) - dot.cy) - dot.r * 2),
  );
  expect(gaps.length).toBeGreaterThan(0);
  expect(Math.min(...gaps)).toBeGreaterThanOrEqual(2 - 1e-6);
  // Рост на 12% виден: в последнем столбике точек больше, чем в первом
  expect(columns[4]?.length).toBeGreaterThan(columns[0]?.length ?? 0);
});

it('рисует точки радиусом не меньше 0,5 px в плотном мини-графике', () => {
  const denseSeries = Array.from({ length: 60 }, (_, i) => ({
    label: String(i),
    value: i + 1,
  }));
  const { container } = render(
    <KpiCard
      title="Продажи"
      value={60}
      size="xs"
      sparkShape="columns"
      series={denseSeries}
    />,
  );
  expect(container.querySelectorAll('.recharts-bar-rectangle')).toHaveLength(
    denseSeries.length,
  );
  const radii = Array.from(
    container.querySelectorAll('.recharts-bar-rectangle circle'),
    (dot) => Number(dot.getAttribute('r')),
  );
  expect(radii.length).toBeGreaterThanOrEqual(denseSeries.length);
  expect(Math.min(...radii)).toBeGreaterThanOrEqual(0.5);
});

it('рисует пунктир над последней точкой мини-графика без прозрачности', () => {
  const { container } = render(
    <KpiCard title="Продажи" value={20} series={series} />,
  );
  const line = container.querySelector('.recharts-reference-line line');
  expect(line?.getAttribute('stroke-opacity')).toBeNull();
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

it('сохраняет заданную точность целого плана в процентах', () => {
  const props = {
    title: 'Выполнение',
    size: 's',
    value: 94.8,
    plan: 100,
    unit: '%',
  } as const;
  const { rerender } = render(<KpiCard {...props} />);

  expect(screen.getByText('из 100%')).toBeDefined();
  rerender(<KpiCard {...props} valueDigits={2} />);
  expect(screen.getByText('из 100,00%')).toBeDefined();
});

it('красит шкалу плана по оценке и использует цвет семейства без направления', () => {
  const props = {
    title: 'Расходы',
    value: 120,
    plan: 100,
    accent: 'orchid',
  } as const;
  const { container, rerender } = render(<KpiCard {...props} />);
  const progressEnd = () =>
    container
      .querySelector('.recharts-bar-rectangle circle')
      ?.getAttribute('fill');
  expect(progressEnd()).toBe(dataOrchid);
  rerender(<KpiCard {...props} better="down" />);
  expect(screen.getByText('120% плана')).toBeDefined();
  expect(progressEnd()).toBe(dataRed);
  rerender(<KpiCard {...props} better="up" />);
  expect(progressEnd()).toBe(dataGreen);
  rerender(<KpiCard {...props} better="up" expected={0.75} value={70} />);
  expect(progressEnd()).toBe(dataOrange);
  rerender(<KpiCard {...props} better="up" value={80} />);
  expect(progressEnd()).toBe(dataOrchid);
});

it.each([
  { better: 'up', expected: 0.75 },
  { better: 'down', expected: 0.75 },
] as const)(
  'при better=$better окрашивает шкалу в зелёный при точном выполнении плана или темпа',
  ({ better, expected }) => {
    const props = { title: 'Показатель', plan: 100, better };
    const { container, rerender } = render(<KpiCard {...props} value={100} />);
    const progressEnd = () =>
      container
        .querySelector('.recharts-bar-rectangle circle')
        ?.getAttribute('fill');

    expect(screen.getByText('100% плана')).toBeDefined();
    expect(progressEnd()).toBe(dataGreen);

    rerender(<KpiCard {...props} expected={expected} value={75} />);

    expect(screen.getByText('75% плана')).toBeDefined();
    expect(progressEnd()).toBe(dataGreen);
  },
);

it.each([
  { better: 'up', expected: 0.4, atThreshold: 30, beyondThreshold: 29 },
  { better: 'down', expected: 0.3, atThreshold: 40, beyondThreshold: 41 },
] as const)(
  'при better=$better сохраняет оранжевый цвет на границе 10 п.п.',
  ({ better, expected, atThreshold, beyondThreshold }) => {
    const props = { title: 'Показатель', plan: 100, better, expected };
    const { container, rerender } = render(
      <KpiCard {...props} value={atThreshold} />,
    );
    const progressEnd = () =>
      container
        .querySelector('.recharts-bar-rectangle circle')
        ?.getAttribute('fill');

    expect(progressEnd()).toBe(dataOrange);
    rerender(<KpiCard {...props} value={beyondThreshold} />);
    expect(progressEnd()).toBe(dataRed);
  },
);

it.each([
  ['xs', 3.5],
  ['s', 4.5],
] as const)(
  'рисует последнюю точку мини-графика со свечением в размере %s',
  (size, radius) => {
    const { container } = render(
      <KpiCard title="Продажи" value={20} series={series} size={size} />,
    );
    const point = container.querySelector(`circle[r="${radius}"]`);
    expect(point?.getAttribute('stroke')).toBe('var(--chart-card-point-ring)');
    expect(point?.getAttribute('stroke-width')).toBe('2');
    const halo = point?.previousElementSibling;
    expect(Number(halo?.getAttribute('r'))).toBeCloseTo(radius * 2.7);
    expect(halo?.getAttribute('opacity')).toBe('0.45');
  },
);

it('сразу показывает новое значение показателя', () => {
  const { rerender } = render(<KpiCard title="Продажи" value={20} />);
  expect(screen.getByText('20')).toBeDefined();

  rerender(<KpiCard title="Продажи" value={35} />);
  expect(screen.getByText('35')).toBeDefined();
});
