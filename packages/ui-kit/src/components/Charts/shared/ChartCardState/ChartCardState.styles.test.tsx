import { readFileSync } from 'node:fs';
import { join } from 'node:path';

import { render, screen } from '@testing-library/react';
import { createRef } from 'react';
import { describe, expect, it } from 'vitest';

import {
  CardSkeletonBlock,
  CardSkeletonPlot,
  CardSkeletonStack,
  ChartCardState,
} from './ChartCardState';
import styles from './ChartCardState.module.css';

const source = readFileSync(
  join(__dirname, 'ChartCardState.module.css'),
  'utf8',
);

describe('скелетоны и состояния карточки', () => {
  it('блок ставит свой класс рядом с классом карточки, передаёт ref и данные', () => {
    const ref = createRef<HTMLDivElement>();
    const { container } = render(
      <CardSkeletonBlock
        ref={ref}
        className="tile"
        data-chart-placeholder="title"
        width="58%"
        height={20}
      />,
    );
    const block = container.querySelector('[data-chart-placeholder="title"]');
    expect(ref.current).toBe(block);
    expect(block?.classList.contains(styles.block)).toBe(true);
    expect(block?.classList.contains('tile')).toBe(true);
  });

  it('длительность анимации не меняется пропсом, как в .attrs sc-версии', () => {
    const { container } = render(
      <CardSkeletonBlock animationDuration={100} width={10} height={10} />,
    );
    const style = container.firstElementChild?.getAttribute('style') ?? '';
    expect(style).toContain('1600ms');
    expect(style).not.toContain('100ms;');
  });

  it('скелетон графика — блок со своим классом', () => {
    const { container } = render(
      <CardSkeletonPlot className="spark" width={10} height={10} />,
    );
    const plot = container.firstElementChild;
    expect(plot?.classList.contains(styles.block)).toBe(true);
    expect(plot?.classList.contains(styles.plot)).toBe(true);
    expect(plot?.classList.contains('spark')).toBe(true);
  });

  it('колонка ставит свой класс рядом с классом карточки', () => {
    render(
      <CardSkeletonStack className="summary" data-chart-placeholder="legend" />,
    );
    const stack = document.querySelector('[data-chart-placeholder="legend"]');
    expect(stack?.classList.contains(styles.stack)).toBe(true);
    expect(stack?.classList.contains('summary')).toBe(true);
  });

  it('ошибка в компактной карточке получает модификатор', () => {
    const { container, rerender } = render(
      <ChartCardState loadState="error">{null}</ChartCardState>,
    );
    const root = () => container.firstElementChild;
    expect(root()?.classList.contains(styles.error)).toBe(true);
    expect(root()?.classList.contains(styles.compact)).toBe(false);
    rerender(
      <ChartCardState loadState="error" compact>
        {null}
      </ChartCardState>,
    );
    expect(root()?.classList.contains(styles.compact)).toBe(true);
  });

  it('объявление о загрузке скрыто визуально', () => {
    render(<ChartCardState loadState="loading">{null}</ChartCardState>);
    const status = screen.getByRole('status');
    expect(status.classList.contains(styles.announcement)).toBe(true);
    expect(status.classList.contains('df-visually-hidden')).toBe(true);
  });

  it('перекрывает атом RectSkeleton специфичностью, база частей — один класс', () => {
    expect(source).toMatch(
      /\.block\.block\.block::before \{\s*animation: none;/,
    );
    expect(source).toMatch(
      /\.plot\.plot \{\s*border-radius: token\(borderRadiusXs\);/,
    );
    expect(source).toMatch(/\n\.block \{[^}]*background-color/);
    expect(source).toMatch(/\n\.stack \{[^}]*gap: token\(spacing2x\);/);
    expect(source).not.toMatch(/:where\(\.stack\)/);
  });
});
