import { readFileSync } from 'node:fs';
import { join } from 'node:path';

import { fireEvent, render, screen } from '@testing-library/react';
import {
  ellipsisClassName,
  partButtonClassName,
} from '@ui-kit/components/Charts/shared/CompositionCard/CompositionCardParts';
import {
  chartBodyHeight,
  wideCompositionPlotWidth,
} from '@ui-kit/components/Charts/shared/CompositionCard/constants';
import { describe, expect, it } from 'vitest';

import { cls } from './classNames';
import { TreemapCard } from './TreemapCard';
import styles from './TreemapCard.module.css';

const data = {
  title: 'Расходы',
  unit: '₽',
  items: [
    { id: 'rent', name: 'Аренда', value: 60 },
    { id: 'training', name: 'Обучение', value: 30 },
    { id: 'travel', name: 'Поездки', value: 10 },
  ],
};

const source = readFileSync(
  join(__dirname, 'TreemapCard.module.css'),
  'utf8',
).replace(/\/\*[\s\S]*?\*\//gu, '');
const escape = (text: string) => text.replace(/[.*+?^${}()|[\]\\]/gu, '\\$&');
const rule = (selector: string) =>
  source.match(
    new RegExp(`\\n\\s*${escape(selector)} \\{([^}]*)\\}`, 'u'),
  )?.[1] ?? '';

const serviceAttributes = (root: Element) =>
  Array.from(root.querySelectorAll('*')).flatMap((node) =>
    Array.from(node.attributes, ({ name }) => name).filter((name) =>
      name.startsWith('$'),
    ),
  );

describe('стили TreemapCard', () => {
  it('сохраняет публичный класс корня рядом с классом потребителя', () => {
    render(<TreemapCard data={data} className="report-card" />);
    const root = screen.getByRole('article');
    expect(root.classList.contains(cls.root)).toBe(true);
    expect(root.classList.contains('report-card')).toBe(true);
  });

  it('передаёт размер графика и цвет плитки переменными, варианты — data-атрибутами', () => {
    const { container } = render(<TreemapCard data={data} />);
    const plot = container.querySelector<HTMLElement>(`.${styles.plot}`);
    expect(plot?.style.getPropertyValue('--treemap-plot-width')).toBe(
      `${wideCompositionPlotWidth}px`,
    );
    expect(plot?.style.getPropertyValue('--treemap-plot-height')).toBe(
      `${chartBodyHeight}px`,
    );

    const rent = screen.getByRole('button', { name: /^Аренда,/u });
    const training = screen.getByRole('button', { name: /^Обучение,/u });
    for (const name of [partButtonClassName, styles.tile]) {
      expect(rent.classList.contains(name)).toBe(true);
    }
    expect(rent.style.getPropertyValue('--treemap-tile-color')).not.toBe('');
    expect(rent.hasAttribute('data-muted')).toBe(false);

    const before = training.style.getPropertyValue('--treemap-tile-color');
    fireEvent.click(rent);
    // Невыбранная плитка приглушается: другой цвет и вариант data-muted.
    expect(training.hasAttribute('data-muted')).toBe(true);
    expect(training.style.getPropertyValue('--treemap-tile-color')).not.toBe(
      before,
    );
    expect(rent.hasAttribute('data-muted')).toBe(false);
    expect(serviceAttributes(container)).toEqual([]);
  });

  it('название плитки — многоточием в строку или по строкам переменной', () => {
    const { container } = render(<TreemapCard data={data} />);
    const names = Array.from(
      container.querySelectorAll<HTMLElement>(`.${styles.tileName}`),
    );
    expect(names.length).toBeGreaterThan(0);
    for (const name of names) {
      const lines = name.style.getPropertyValue('--treemap-tile-lines');
      if (name.hasAttribute('data-clamp')) {
        expect(Number(lines)).toBeGreaterThan(1);
        expect(name.classList.contains(ellipsisClassName)).toBe(false);
      } else {
        expect(lines).toBe('');
        expect(name.classList.contains(ellipsisClassName)).toBe(true);
      }
    }
  });

  it('скелетон: мозаика из трёх плиток по областям сетки', () => {
    const { container } = render(<TreemapCard loadState="loading" />);
    const mosaic = container.querySelector<HTMLElement>(
      '[data-chart-placeholder="treemap"]',
    );
    expect(mosaic?.classList.contains(styles.plot)).toBe(true);
    expect(mosaic?.classList.contains(styles.mosaic)).toBe(true);
    expect(mosaic?.style.getPropertyValue('--treemap-plot-width')).toBe(
      `${wideCompositionPlotWidth}px`,
    );
    // Высоту мозаики задаёт CSS: chartBodyHeight по умолчанию.
    expect(mosaic?.style.getPropertyValue('--treemap-plot-height')).toBe('');
    const tiles = Array.from(
      mosaic?.querySelectorAll<HTMLElement>(`.${styles.skeletonTile}`) ?? [],
    );
    expect(tiles.map((tile) => tile.dataset['area'])).toEqual(['a', 'b', 'c']);
    expect(serviceAttributes(container)).toEqual([]);
  });
});

describe('CSS TreemapCard', () => {
  it('размер графика по умолчанию совпадает с wideCompositionPlotWidth и chartBodyHeight', () => {
    const plot = rule('.plot');
    expect(plot).toContain(
      `flex: 0 0 var(--treemap-plot-width, ${wideCompositionPlotWidth}px);`,
    );
    expect(plot).toContain(
      `height: var(--treemap-plot-height, ${chartBodyHeight}px);`,
    );
  });

  it('плитки перекрывают базу partButtonClassName и корня RectSkeleton двойным классом', () => {
    const tile = rule('.tile.tile');
    for (const property of [
      'padding',
      'background-color',
      'color',
      'font-size',
    ]) {
      expect(tile).toMatch(new RegExp(`\\b${property}:`, 'u'));
    }
    expect(rule('.tile')).toBe('');
    expect(rule('.skeletonTile.skeletonTile')).toContain('border-radius:');
    expect(rule('.skeletonTile')).toBe('');
  });

  it('области плиток скелетона совпадают с grid-template-areas мозаики', () => {
    expect(rule('.mosaic')).toContain("grid-template-areas: 'a b' 'a c';");
    for (const area of ['a', 'b', 'c']) {
      expect(rule(`.skeletonTile:where([data-area='${area}'])`)).toContain(
        `grid-area: ${area};`,
      );
    }
  });
});
