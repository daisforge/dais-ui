import { readFileSync } from 'node:fs';
import { join } from 'node:path';

import { render, screen } from '@testing-library/react';
import { ChartCardArrow } from '@ui-kit/components/Charts/shared/ChartCardArrow';
import { br } from '@ui-kit/constants';
import { borderRadiusL } from '@ui-kit/tokens';
import { createRef, type CSSProperties } from 'react';
import { describe, expect, it, vi } from 'vitest';

import arrowStyles from './ChartCardArrow.module.css';
import { ChartCardRoot } from './ChartCardRoot';
import styles from './ChartCardRoot.module.css';
import { chartPointerFocusClassName } from './chartPointerFocus';
import focusStyles from './chartPointerFocus.module.css';

const css = (file: string) => readFileSync(join(__dirname, file), 'utf8');

describe('ChartCardRoot', () => {
  it('ставит класс рамки рядом с классом карточки и направляет ref на article', () => {
    const ref = createRef<HTMLElement>();
    render(<ChartCardRoot ref={ref} className="card" aria-label="Карточка" />);
    const root = screen.getByRole('article');
    expect(ref.current).toBe(root);
    expect(root.classList.contains(styles.root)).toBe(true);
    expect(root.classList.contains('card')).toBe(true);
  });

  it('без пропсов — штатное свечение, oklab и без растяжения', () => {
    render(<ChartCardRoot />);
    const root = screen.getByRole('article');
    expect(root.style.getPropertyValue('--chart-card-glow')).toBe('9%');
    expect(root.style.getPropertyValue('--chart-card-accent')).toBe('');
    expect(root.dataset['glowSpace']).toBe('oklab');
    expect(root.hasAttribute('data-solid')).toBe(false);
    expect(root.hasAttribute('data-stretch')).toBe(false);
  });

  it('передаёт значения от данных переменными и сливает их со style потребителя', () => {
    const style: CSSProperties & Record<'--chart-card-glow', string> = {
      width: 300,
      '--chart-card-glow': '50%',
    };
    render(
      <ChartCardRoot
        cardAccent="var(--trend-accent)"
        glow={0}
        glowSpace="oklch"
        solid
        stretch
        style={style}
      />,
    );
    const root = screen.getByRole('article');
    expect(root.style.getPropertyValue('--chart-card-accent')).toBe(
      'var(--trend-accent)',
    );
    // Стиль потребителя сильнее значений из пропсов
    expect(root.style.getPropertyValue('--chart-card-glow')).toBe('50%');
    expect(root.style.width).toBe('300px');
    expect(root.dataset['glowSpace']).toBe('oklch');
    expect(root.hasAttribute('data-solid')).toBe(true);
    expect(root.hasAttribute('data-stretch')).toBe(true);
  });

  it('не пропускает свои пропсы в DOM', () => {
    render(<ChartCardRoot cardAccent="red" glow={1} solid stretch />);
    const names = Array.from(
      screen.getByRole('article').attributes,
      ({ name }) => name,
    );
    expect(
      names.some((name) => /accent|glow$|^solid|^stretch/i.test(name)),
    ).toBe(false);
  });
});

describe('ChartCardRoot.module.css', () => {
  const source = css('ChartCardRoot.module.css');

  it('скругляет рамку токеном br.l', () => {
    expect(br.l).toBe(borderRadiusL);
    expect(source).toMatch(
      /\n\.root \{[^}]*border-radius: token\(borderRadiusL\);/,
    );
  });

  it('держит базу одним классом, варианты под :where(), растяжение — тремя классами', () => {
    const selectors = Array.from(
      source
        .replace(/\/\*[\s\S]*?\*\//g, '')
        .matchAll(/^\s*([^@\s{}][^{};]*)\{/gm),
      ([, selector = '']) => selector.trim(),
    );
    expect(selectors.length).toBeGreaterThan(0);
    for (const selector of selectors) {
      // Специфичность базы — один класс, как в sc-версии: без тега и :where()
      // вокруг класса; растяжение — единственное правило из трёх классов
      expect(selector).toMatch(
        /^\.root(:where\(\[[^)]*\]\))?$|^\.root\.root\.root:where\(\[data-stretch\]\)$/,
      );
    }
    expect(selectors).toContain('.root.root.root:where([data-stretch])');
  });
});

describe('общие классы и стрелка', () => {
  it('chartPointerFocusClassName — класс модуля', () => {
    expect(chartPointerFocusClassName).toBe(focusStyles.pointerFocus);
    expect(chartPointerFocusClassName).toBeTruthy();
  });

  it('ChartCardArrow ставит свой класс рядом с классом карточки', () => {
    const onClick = vi.fn();
    render(
      <ChartCardArrow
        className="corner"
        action={{ label: 'Открыть', onClick }}
      />,
    );
    const button = screen.getByRole('button', { name: 'Открыть' });
    expect(button.classList.contains(arrowStyles.arrow)).toBe(true);
    expect(button.classList.contains('corner')).toBe(true);
    expect(button.getAttribute('type')).toBe('button');
    button.click();
    expect(onClick).toHaveBeenCalledWith();
  });
});
