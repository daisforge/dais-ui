import { readFileSync } from 'node:fs';
import { join } from 'node:path';

import { render, screen } from '@testing-library/react';
import { chartTitleClassName } from '@ui-kit/components/Charts/shared/ChartText/ChartCardHeading';
import frameStyles from '@ui-kit/components/Charts/shared/styles/ChartCardRoot.module.css';
import { chartPointerFocusClassName } from '@ui-kit/components/Charts/shared/styles/chartPointerFocus';
import {
  dataBlue,
  dataGray,
  dataGreen,
  textNegative,
  textPositive,
} from '@ui-kit/tokens';
import { describe, expect, it, vi } from 'vitest';

import {
  compactOpenSize,
  compactTitleLine,
  kpiCardHeight,
  kpiCardWidth,
  openGlow,
  openSize,
  periodBadgeHeight,
} from './constants';
import { KpiCard } from './KpiCard';
import styles from './KpiCard.module.css';
import indicatorStyles from './ui/KpiIndicators.module.css';

// CSS-модули в jsdom не применяются: проверяем классы, data-* и переменные,
// а совпадение литералов CSS с константами — чтением исходника.
const source = (file: string) => readFileSync(join(__dirname, file), 'utf8');
const ruleBody = (css: string, selector: string) => {
  const start = css.indexOf(`${selector} {`);
  expect(start, selector).toBeGreaterThanOrEqual(0);
  return css.slice(start, css.indexOf('}', start));
};
const has = (element: Element | null | undefined, className: string) =>
  element?.classList.contains(className) ?? false;
const tone = (element: Element | null | undefined) =>
  element instanceof HTMLElement || element instanceof SVGElement
    ? element.style.getPropertyValue('--kpi-tone')
    : undefined;

const series = [
  { label: 'Пн', value: 10 },
  { label: 'Вт', value: 15 },
  { label: 'Ср', value: 20 },
];

describe('KpiCard: классы и переменные', () => {
  it('ставит классы рамки и карточки рядом с className потребителя', () => {
    render(<KpiCard className="consumer" title="Выручка" value={10} />);
    const root = screen.getByRole('article');
    expect(has(root, frameStyles.root)).toBe(true);
    expect(has(root, styles.card)).toBe(true);
    expect(has(root, chartPointerFocusClassName)).toBe(true);
    expect(has(root, 'consumer')).toBe(true);
    expect(has(root, styles.withSelect)).toBe(false);
    expect(root.dataset['slot']).toBe('s');
    expect(root.dataset['glowSpace']).toBe('oklch');
    expect(root.style.getPropertyValue('--chart-card-accent')).toBe(dataBlue);
    expect(root.style.getPropertyValue('--chart-card-glow')).toBe('9%');
  });

  it('в XS ставит размер атрибутом, а селект периода открывает overflow', () => {
    render(
      <KpiCard
        size="xs"
        title="Выручка"
        value={10}
        headerSelect={{
          label: 'Период',
          options: [{ value: 'a', label: 'А' }],
          value: 'a',
          onChange: vi.fn(),
        }}
      />,
    );
    const root = screen.getByRole('article');
    expect(root.dataset['slot']).toBe('xs');
    expect(has(root, styles.withSelect)).toBe(true);
    const header = root.querySelector('header');
    expect(has(header, styles.header)).toBe(true);
    expect(has(header, styles.compact)).toBe(true);
    expect(
      screen.getByRole('combobox').closest(`.${styles.headerSlot}`),
    ).not.toBeNull();
  });

  it('без значения и в загрузке гасит свечение и красит рамку в серый', () => {
    const { rerender } = render(<KpiCard title="Выручка" value={null} />);
    const root = () => screen.getByRole('article');
    expect(root().style.getPropertyValue('--chart-card-glow')).toBe('0%');
    expect(root().style.getPropertyValue('--chart-card-accent')).toBe(dataGray);

    rerender(<KpiCard title="Выручка" loadState="loading" />);
    expect(root().style.getPropertyValue('--chart-card-glow')).toBe('0%');
    expect(root().style.getPropertyValue('--chart-card-accent')).toBe(dataGray);
    expect(root().getAttribute('aria-label')).toBe('Выручка');
    expect(has(root(), styles.card)).toBe(true);
  });

  it.each([
    ['s', false],
    ['xs', true],
  ] as const)(
    'в размере %s ставит заголовку базу и шрифт карточки',
    (size, compact) => {
      render(<KpiCard size={size} title="Выручка" value={10} />);
      const heading = screen.getByRole('heading', { name: 'Выручка' });
      expect(heading.tagName).toBe('H4');
      expect(has(heading, chartTitleClassName)).toBe(true);
      expect(has(heading, styles.title)).toBe(true);
      expect(has(heading, styles.compact)).toBe(compact);
    },
  );

  it('передаёт размер числа переменными, а единицу — модификаторами', () => {
    const { container, rerender } = render(
      <KpiCard title="Доля" value={12} unit="%" />,
    );
    const value = () =>
      container.querySelector<HTMLElement>(`.${styles.value}`);
    const unit = () => container.querySelector(`.${styles.unit}`);
    const size = () => value()?.style.getPropertyValue('--kpi-value-size');
    const lineHeight = () =>
      value()?.style.getPropertyValue('--kpi-value-line-height');
    expect(size()).toBe('40px');
    expect(lineHeight()).toBe('46px');
    expect(has(unit(), styles.percentUnit)).toBe(true);
    // Модификатор единицы не совпадает с классом процента сравнения
    expect(has(unit(), styles.percent)).toBe(false);
    expect(has(unit(), styles.large)).toBe(false);

    rerender(
      <KpiCard
        title="Доля"
        value={12345}
        unit="₽"
        layout="big"
        compare={{ base: 10000, label: 'к плану' }}
      />,
    );
    expect(size()).toBe('44px');
    expect(lineHeight()).toBe('48px');
    expect(has(unit(), styles.large)).toBe(true);
    expect(has(unit(), styles.percentUnit)).toBe(false);
    // Крупное число меньше 56 px — стрелка поднимается
    expect(
      has(container.querySelector(`.${styles.differenceArrow}`), styles.raised),
    ).toBe(true);
  });

  it('передаёт цвет оценки переменной --kpi-tone', () => {
    const { container } = render(
      <KpiCard
        title="Выручка"
        value={110}
        compare={{ base: 100, label: 'к плану' }}
        better="up"
        layout="delta"
      />,
    );
    const row = container.querySelector(`.${styles.differenceRow}`);
    expect(tone(row)).toBe(textPositive);
    expect(tone(container.querySelector(`.${styles.emphasis}`))).toBe(
      textPositive,
    );
    expect(
      container.querySelector(`.${styles.differenceRow} .${styles.value}`),
    ).not.toBeNull();
  });

  it('красит долю плана в XS по оценке', () => {
    const { container } = render(
      <KpiCard
        size="xs"
        title="Расходы"
        value={130}
        plan={100}
        better="down"
      />,
    );
    expect(tone(container.querySelector(`.${styles.planPercent}`))).toBe(
      textNegative,
    );
  });

  it.each([
    ['s', false, true],
    ['xs', true, false],
  ] as const)(
    'кнопка действия в размере %s: compact=%s, свечение=%s',
    (size, compact, glowing) => {
      render(
        <KpiCard
          size={size}
          title="План"
          value={100}
          plan={100}
          better="up"
          action={{ label: 'Открыть', onClick: vi.fn() }}
        />,
      );
      const button = screen.getByRole('button', { name: 'Открыть' });
      expect(has(button, styles.open)).toBe(true);
      expect(has(button, styles.compact)).toBe(compact);
      expect(has(button, styles.glowing)).toBe(glowing);
      expect(tone(button)).toBe(dataGreen);
    },
  );

  it('без значения кнопка в S не светится', () => {
    render(
      <KpiCard
        title="План"
        value={null}
        action={{ label: 'Открыть', onClick: vi.fn() }}
      />,
    );
    const button = screen.getByRole('button', { name: 'Открыть' });
    expect(has(button, styles.glowing)).toBe(false);
  });

  it('передаёт запас и высоту блока графика переменными', () => {
    const { container, rerender } = render(
      <KpiCard title="Тренд" value={20} series={series} />,
    );
    const plots = () =>
      Array.from(
        container.querySelectorAll<HTMLElement>(`.${indicatorStyles.plot}`),
      );
    const [trend] = plots();
    expect(has(trend, indicatorStyles.trend)).toBe(true);
    expect(trend?.style.getPropertyValue('--kpi-plot-margin')).toBe('-16px');
    expect(trend?.style.getPropertyValue('--kpi-plot-height')).toBe('');
    expect(trend?.getAttribute('aria-hidden')).toBe('true');

    rerender(<KpiCard title="План" value={80} plan={100} />);
    const [bar] = plots();
    expect(has(bar, indicatorStyles.trend)).toBe(false);
    expect(bar?.style.getPropertyValue('--kpi-plot-height')).toBe('42px');
    const stops = Array.from(
      container.querySelectorAll<SVGStopElement>(`.${indicatorStyles.stop}`),
    );
    expect(stops).toHaveLength(2);
    expect(has(stops[0], indicatorStyles.faded)).toBe(true);
    expect(has(stops[1], indicatorStyles.faded)).toBe(false);
    expect(stops.every((stop) => tone(stop) !== '')).toBe(true);
  });

  it('не пропускает служебные пропсы в DOM', () => {
    const { container } = render(
      <KpiCard
        size="xs"
        title="Выручка"
        value={10}
        unit="%"
        compare={{ base: 8, label: 'к плану' }}
        series={series}
        action={{ label: 'Открыть', onClick: vi.fn() }}
      />,
    );
    const names = Array.from(container.querySelectorAll('*')).flatMap(
      (element) => Array.from(element.attributes, ({ name }) => name),
    );
    expect(
      names.filter((name) =>
        /^\$|compact|percent|large|glow$|^color$|^up$|^top$|^size$/i.test(name),
      ),
    ).toEqual([]);
  });
});

describe('KpiCard: CSS совпадает с константами', () => {
  const css = source('KpiCard.module.css');

  it('размеры карточки', () => {
    const card = ruleBody(css, '.card');
    expect(card).toContain(`width: ${kpiCardWidth}px;`);
    expect(card).toContain(`height: ${kpiCardHeight(false)}px;`);
    expect(card).toContain(`--chart-card-height: ${kpiCardHeight(false)}px;`);
    const compact = ruleBody(css, ".card:where([data-slot='xs'])");
    expect(compact).toContain(`height: ${kpiCardHeight(true)}px;`);
    expect(compact).toContain(`--chart-card-height: ${kpiCardHeight(true)}px;`);
  });

  it('шапка XS центрирована по кнопке', () => {
    expect(ruleBody(css, '.header:where(.compact)')).toContain(
      `min-height: ${compactOpenSize}px;`,
    );
    expect(ruleBody(css, '.headerSlot')).toContain(
      `height: ${compactOpenSize}px;`,
    );
    expect(ruleBody(css, '.compactBadge')).toContain(
      `margin-top: ${(compactOpenSize - periodBadgeHeight) / 2}px;`,
    );
    expect(ruleBody(css, '.title.title:where(.compact)')).toContain(
      `margin-top: ${(compactOpenSize - compactTitleLine) / 2}px;`,
    );
  });

  it('кнопка действия и её свечение', () => {
    const open = ruleBody(css, '.open');
    expect(open).toContain(`width: ${openSize}px;`);
    expect(open).toContain(`height: ${openSize}px;`);
    const compact = ruleBody(css, '.open:where(.compact)');
    expect(compact).toContain(`width: ${compactOpenSize}px;`);
    expect(compact).toContain(`height: ${compactOpenSize}px;`);
    const shadow =
      /box-shadow: 0 ([\d.]+)px ([\d.]+)px color-mix\(in oklch, var\(--kpi-tone\) (\d+)%, transparent\);/u.exec(
        ruleBody(css, '.open:where(.glowing)'),
      );
    expect(Number(shadow?.[1])).toBeCloseTo(4 * openGlow);
    expect(Number(shadow?.[2])).toBeCloseTo(20 * openGlow);
    expect(Number(shadow?.[3])).toBe(Math.round(75 * openGlow));
  });
});

describe('KpiCard: смена размера', () => {
  it('создаёт заголовок заново, чтобы пересчитать обрезку по словам', () => {
    const { rerender } = render(<KpiCard title="Выручка" value={10} />);
    const regular = screen.getByRole('heading', { name: 'Выручка' });
    rerender(<KpiCard title="Выручка" value={10} size="xs" />);
    const compact = screen.getByRole('heading', { name: 'Выручка' });
    expect(compact).not.toBe(regular);
    expect(has(compact, styles.compact)).toBe(true);
  });
});
