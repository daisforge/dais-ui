import { readFileSync } from 'node:fs';
import { join } from 'node:path';

import { render, screen } from '@testing-library/react';
import { DonutCard } from '@ui-kit/components/Charts/ChartCards/DonutCard';
import { TreemapCard } from '@ui-kit/components/Charts/ChartCards/TreemapCard';
import { describe, expect, it } from 'vitest';

import frameStyles from '../styles/ChartCardRoot.module.css';
import { chartPointerFocusClassName } from '../styles/chartPointerFocus';
import styles from './CompositionCard.module.css';
import {
  ellipsisClassName,
  Empty,
  partButtonClassName,
  PartDot,
} from './CompositionCardParts';
import { Totals, Value } from './CompositionSummary';
import summaryStyles from './CompositionSummary.module.css';
import { compositionHeight, compositionWidths } from './constants';

const css = (file: string) =>
  readFileSync(join(__dirname, file), 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');
const data = {
  title: 'Расходы',
  items: [{ id: 'travel', name: 'Поездки', value: 10 }],
};

describe('рамка карточек состава', () => {
  it('ставит классы рамки, карточки и фокуса рядом с классом потребителя', () => {
    render(<DonutCard data={data} className="report-card" />);
    const root = screen.getByRole('article');
    for (const name of [
      frameStyles.root,
      styles.card,
      chartPointerFocusClassName,
      'report-card',
    ]) {
      expect(root.classList.contains(name)).toBe(true);
    }
    expect(root.dataset['size']).toBe('s');
    expect(root.hasAttribute('data-ring')).toBe(true);
    expect(root.hasAttribute('data-period-select')).toBe(false);
    expect(root.dataset['glowSpace']).toBe('oklab');
    expect(root.style.getPropertyValue('--chart-card-accent')).toBe(
      'var(--composition-accent)',
    );
  });

  it('мозаика — размер M, без кольца, свечение в oklch', () => {
    render(<TreemapCard data={data} stretch />);
    const root = screen.getByRole('article');
    expect(root.dataset['size']).toBe('m');
    expect(root.hasAttribute('data-ring')).toBe(false);
    expect(root.dataset['glowSpace']).toBe('oklch');
    expect(root.hasAttribute('data-stretch')).toBe(true);
  });

  it('ширина и высота в CSS совпадают с compositionWidths и compositionHeight', () => {
    const source = css('CompositionCard.module.css');
    const rule = (selector: string) =>
      source.match(
        new RegExp(
          `${selector.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')} \\{([^}]*)\\}`,
        ),
      )?.[1] ?? '';
    const base = rule('\n.card');
    expect(base).toContain(`width: ${compositionWidths.s}px;`);
    expect(base).toContain(`height: ${compositionHeight}px;`);
    expect(base).toContain(`--chart-card-height: ${compositionHeight}px;`);
    expect(rule(".card:where([data-size='m'])")).toContain(
      `width: ${compositionWidths.m}px;`,
    );
  });
});

describe('части карточек состава', () => {
  it('PartDot передаёт цвет переменной', () => {
    const { container, rerender } = render(<PartDot color="red" />);
    const dot = () => container.firstElementChild as HTMLElement;
    expect(dot().classList.contains(styles.partDot)).toBe(true);
    expect(dot().style.getPropertyValue('--part-dot-color')).toBe('red');
    expect(dot().hasAttribute('color')).toBe(false);
    rerender(<PartDot color="blue" className="dot" />);
    expect(dot().style.getPropertyValue('--part-dot-color')).toBe('blue');
    expect(dot().classList.contains('dot')).toBe(true);
    rerender(<PartDot />);
    expect(dot().style.getPropertyValue('--part-dot-color')).toBe('');
  });

  it('Value ставит варианты data-атрибутами и не пропускает пропсы в DOM', () => {
    const { container, rerender } = render(<Value wide percent />);
    const value = () => container.firstElementChild as HTMLElement;
    expect(value().classList.contains(summaryStyles.value)).toBe(true);
    expect(value().hasAttribute('data-wide')).toBe(true);
    expect(value().hasAttribute('data-percent')).toBe(true);
    expect(value().hasAttribute('wide')).toBe(false);
    expect(value().hasAttribute('percent')).toBe(false);
    rerender(<Value wide={false} percent />);
    expect(value().hasAttribute('data-wide')).toBe(false);
    expect(value().hasAttribute('data-percent')).toBe(true);
    rerender(<Value />);
    expect(value().hasAttribute('data-percent')).toBe(false);
  });

  it('Totals и Empty ставят свой класс рядом с классом карточки', () => {
    render(
      <>
        <Totals className="wide-totals" data-chart-placeholder="total" />
        <Empty role="status">Нет данных</Empty>
      </>,
    );
    const totals = document.querySelector('[data-chart-placeholder="total"]');
    expect(totals?.classList.contains(summaryStyles.totals)).toBe(true);
    expect(totals?.classList.contains('wide-totals')).toBe(true);
    expect(screen.getByRole('status').classList.contains(styles.empty)).toBe(
      true,
    );
  });

  it('классы-замены миксинов — классы модуля', () => {
    expect(ellipsisClassName).toBe(styles.ellipsis);
    expect(partButtonClassName).toBe(styles.partButton);
  });

  it('база частей — один класс, как в sc-версии, варианты под :where()', () => {
    for (const file of [
      'CompositionCard.module.css',
      'CompositionSummary.module.css',
    ]) {
      const selectors = Array.from(
        css(file).matchAll(/^\s*([^@\s{}][^{};]*)\{/gm),
        ([, selector = '']) => selector.trim(),
      );
      expect(selectors.length).toBeGreaterThan(0);
      for (const selector of selectors) {
        // Без тега и без :where() вокруг класса базы
        expect(selector).toMatch(/^(:where\(\[data-ring\]\) > )?\.[a-zA-Z]+/);
        expect(selector).not.toMatch(/^\.(\w+)\.\1/);
      }
    }
  });
});
