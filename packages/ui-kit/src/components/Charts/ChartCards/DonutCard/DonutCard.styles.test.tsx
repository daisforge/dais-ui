import { readFileSync } from 'node:fs';
import { join } from 'node:path';

import { fireEvent, render, screen, within } from '@testing-library/react';
import {
  ellipsisClassName,
  partButtonClassName,
} from '@ui-kit/components/Charts/shared/CompositionCard/CompositionCardParts';
import { describe, expect, it, onTestFinished, vi } from 'vitest';

import { cls } from './classNames';
import { DonutCard } from './DonutCard';
import styles from './DonutCard.module.css';
import { resolveDonutLayout } from './layout';

const data = {
  title: 'Расходы по статьям',
  shortTitle: 'Расходы',
  unit: 'млн ₽',
  items: [
    { id: 'a', name: 'Связь', value: 10 },
    { id: 'b', name: 'Аренда', value: 80 },
    { id: 'c', name: 'Поездки', value: 10 },
  ],
};

const stripComments = (source: string) =>
  source.replace(/\/\*[\s\S]*?\*\//gu, '');
const source = stripComments(
  readFileSync(join(__dirname, 'DonutCard.module.css'), 'utf8'),
);
const escape = (text: string) => text.replace(/[.*+?^${}()|[\]\\]/gu, '\\$&');
/** Тело правила модуля по точному селектору. */
const rule = (selector: string, css = source) =>
  css.match(new RegExp(`\\n${escape(selector)} \\{([^}]*)\\}`, 'u'))?.[1] ?? '';
const declarations = (body: string) =>
  body
    .split(';')
    .map((line) => line.trim().replace(/\s+/gu, ' '))
    .filter(Boolean);

/** Атрибуты с $ — служебные пропсы styled-версии, до DOM они доходить не должны. */
const serviceAttributes = (root: Element) =>
  Array.from(root.querySelectorAll('*')).flatMap((node) =>
    Array.from(node.attributes, ({ name }) => name).filter((name) =>
      name.startsWith('$'),
    ),
  );

describe('стили DonutCard', () => {
  it('сохраняет публичный класс корня рядом с классом потребителя', () => {
    render(<DonutCard data={data} className="report-card" />);
    const root = screen.getByRole('article');
    expect(root.classList.contains(cls.root)).toBe(true);
    expect(root.classList.contains('report-card')).toBe(true);
  });

  it('S с подписями: кольцо, дуги, подписи и кнопки для клавиатуры', () => {
    // Без анимации появления Recharts сразу рисует дуги.
    vi.stubGlobal('matchMedia', () => ({
      matches: true,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
    }));
    onTestFinished(() => {
      vi.unstubAllGlobals();
    });
    const { container } = render(<DonutCard data={data} />);
    const { chartSize } = resolveDonutLayout({});
    const body = container.querySelector(`.${styles.body}`);
    expect(body).not.toBeNull();

    const ring = container.querySelector<HTMLElement>(`.${styles.ringBox}`);
    expect(ring?.style.getPropertyValue('--donut-ring-size')).toBe(
      `${chartSize}px`,
    );
    expect(ring?.style.getPropertyValue('--donut-ring-offset')).toMatch(
      /^-?[\d.]+px$/u,
    );

    // Класс дуги доходит до path сектора Recharts рядом с его собственным.
    const arcs = container.querySelectorAll(`path.${styles.arc}`);
    expect(arcs).toHaveLength(data.items.length);
    arcs.forEach((arc) => {
      expect(arc.classList.contains('recharts-sector')).toBe(true);
    });

    const labels = container.querySelectorAll(`text.${styles.percentage}`);
    expect(labels.length).toBeGreaterThan(0);
    labels.forEach((label) => {
      expect(label.hasAttribute('data-hidden')).toBe(false);
    });

    const keyboard = screen.getByRole('button', { name: /^Аренда,/u });
    for (const name of [
      partButtonClassName,
      ellipsisClassName,
      styles.keyboardButton,
    ]) {
      expect(keyboard.classList.contains(name)).toBe(true);
    }
    fireEvent.click(keyboard);
    // Подпись выбранной доли прячется, вместо неё — пузырёк с названием.
    expect(container.querySelector(`g.${styles.bubble}`)).not.toBeNull();
    expect(
      container.querySelectorAll(`text.${styles.percentage}[data-hidden]`)
        .length,
    ).toBeGreaterThan(0);
    expect(serviceAttributes(container)).toEqual([]);
  });

  it('M со списком: легенда со строками сумм и отступом снизу, итог в центре', () => {
    const { container } = render(
      <DonutCard data={data} size="m" layout="list" />,
    );
    const row = container.querySelector<HTMLElement>(`.${styles.row}`);
    expect(row?.dataset['gap']).toBe('20');
    const legend = container.querySelector<HTMLElement>(`.${styles.legend}`);
    expect(legend?.hasAttribute('data-align')).toBe(false);
    expect(legend?.style.getPropertyValue('--donut-legend-top')).toBe('');
    expect(legend?.style.getPropertyValue('--donut-legend-bottom')).toMatch(
      /^[\d.]+px$/u,
    );

    const category = screen.getByRole('button', { name: /^Аренда,/u });
    expect(category.classList.contains(partButtonClassName)).toBe(true);
    expect(category.classList.contains(styles.legendItem)).toBe(true);
    expect(category.hasAttribute('data-sums')).toBe(true);
    expect(category.hasAttribute('data-compact')).toBe(false);
    expect(category.hasAttribute('data-active')).toBe(false);
    const name = within(category).getByText('Аренда');
    expect(name.classList.contains(ellipsisClassName)).toBe(true);
    expect(name.classList.contains(styles.name)).toBe(true);
    expect(category.querySelector(`.${styles.sum}`)?.textContent).toBe('80');
    const share = category.querySelector<HTMLElement>(`.${styles.share}`);
    expect(share?.hasAttribute('data-fixed')).toBe(false);
    expect(share?.style.getPropertyValue('--donut-share-width')).toBe('');

    fireEvent.click(category);
    expect(category.hasAttribute('data-active')).toBe(true);
    expect(name.hasAttribute('data-active')).toBe(true);

    const center = container.querySelector(`svg.${styles.center}`);
    const lines = Array.from(
      center?.querySelectorAll(`tspan.${styles.centerLine}`) ?? [],
    );
    expect(lines.map((line) => line.hasAttribute('data-large'))).toEqual([
      false,
      true,
      false,
    ]);
    expect(serviceAttributes(container)).toEqual([]);
  });

  it('M с подписями: легенда выровнена по отступу сверху', () => {
    const { container } = render(<DonutCard data={data} size="m" />);
    expect(
      container.querySelector<HTMLElement>(`.${styles.row}`)?.dataset['gap'],
    ).toBe('16');
    const legend = container.querySelector<HTMLElement>(`.${styles.legend}`);
    expect(legend?.dataset['align']).toBe('start');
    expect(legend?.style.getPropertyValue('--donut-legend-top')).toMatch(
      /^[\d.]+px$/u,
    );
    expect(legend?.style.getPropertyValue('--donut-legend-bottom')).toBe('');
  });

  it('S со списком: компактная шапка и доли одной ширины', () => {
    const { container } = render(<DonutCard data={data} layout="list" />);
    const header = container.querySelector(`.${styles.compactHeader}`);
    expect(header).not.toBeNull();
    const total = within(header as HTMLElement).getByText('Всего');
    expect(total.classList.contains(ellipsisClassName)).toBe(true);
    expect(total.classList.contains(styles.caption)).toBe(true);
    expect(header?.querySelector(`.${styles.value}`)?.textContent).toBe('100');
    expect(container.querySelector(`.${styles.compactLegend}`)).not.toBeNull();

    const category = screen.getByRole('button', { name: /^Аренда,/u });
    expect(category.hasAttribute('data-compact')).toBe(true);
    expect(category.hasAttribute('data-sums')).toBe(false);
    const share = category.querySelector<HTMLElement>(`.${styles.share}`);
    expect(share?.hasAttribute('data-fixed')).toBe(true);
    expect(share?.style.getPropertyValue('--donut-share-width')).toMatch(
      /^[\d.]+px$/u,
    );
  });

  it('скелетон: кольцо с отверстием по толщине дуг и строки легенды', () => {
    const { container } = render(
      <DonutCard loadState="loading" size="m" layout="list" />,
    );
    const { radius, thickness, chartSize } = resolveDonutLayout({
      size: 'm',
      layout: 'list',
    });
    const slot = container.querySelector<HTMLElement>(
      '[data-chart-placeholder="ring"]',
    );
    expect(slot?.classList.contains(styles.ringBox)).toBe(true);
    expect(slot?.classList.contains(styles.ringSlot)).toBe(true);
    expect(slot?.style.getPropertyValue('--donut-ring-size')).toBe(
      `${chartSize}px`,
    );
    const placeholder = slot?.querySelector<HTMLElement>(
      `.${styles.ringPlaceholder}`,
    );
    expect(placeholder?.style.getPropertyValue('--donut-ring-hole')).toBe(
      `${(1 - thickness / radius) * 100}%`,
    );
    expect(
      container
        .querySelector('[data-chart-placeholder="ring-total"]')
        ?.classList.contains(styles.ringTotal),
    ).toBe(true);
    const legend = container.querySelector('[data-chart-placeholder="legend"]');
    expect(legend?.classList.contains(styles.legend)).toBe(true);
    const categories = legend?.querySelectorAll(`.${styles.category}`) ?? [];
    expect(categories.length).toBeGreaterThan(0);
    categories.forEach((category) => {
      expect(category.hasAttribute('data-sums')).toBe(true);
    });
    expect(serviceAttributes(container)).toEqual([]);
  });
});

describe('CSS DonutCard', () => {
  it('скрывает кнопку для клавиатуры теми же значениями, что utilityClassNames.visuallyHidden', () => {
    const utilities = stripComments(
      readFileSync(
        join(__dirname, '../../../../styles/utilities/utilities.module.css'),
        'utf8',
      ),
    );
    const hidden = declarations(
      rule(':global(.df-visually-hidden)', utilities),
    );
    expect(hidden.length).toBeGreaterThan(0);
    expect(
      declarations(rule('.keyboardButton.keyboardButton:not(:focus-visible)')),
    ).toEqual(hidden);
  });

  it('части поверх классов из другого чанка перекрывают их двойным классом', () => {
    // partButtonClassName и корень RectSkeleton задают эти свойства одним
    // классом, порядок CSS чанков не гарантирован.
    expect(rule('.legendItem.legendItem')).toMatch(/\bpadding:/u);
    expect(rule('.legendItem.legendItem')).toMatch(/\bbackground:/u);
    expect(rule('.legendItem.legendItem')).toMatch(/\bcolor:/u);
    expect(rule('.keyboardButton.keyboardButton')).toMatch(/\bpadding:/u);
    expect(rule('.keyboardButton.keyboardButton')).toMatch(/\bbackground:/u);
    expect(rule('.ringPlaceholder.ringPlaceholder')).toContain(
      'border-radius: 50%;',
    );
    for (const selector of ['.legendItem', '.keyboardButton']) {
      expect(rule(selector)).toBe('');
    }
  });

  it('высота строк легенды — 20 и 22 px, как в раскладке легенды', () => {
    expect(rule('.legendItem.legendItem')).toContain('height: 20px;');
    expect(rule('.legendItem.legendItem:where([data-sums])')).toContain(
      'height: 22px;',
    );
    expect(rule('.category')).toContain('height: 20px;');
    expect(rule('.category:where([data-sums])')).toContain('height: 22px;');
  });
});
