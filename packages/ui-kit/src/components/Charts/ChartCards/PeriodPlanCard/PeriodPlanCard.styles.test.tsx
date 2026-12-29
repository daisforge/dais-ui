import { readFileSync } from 'node:fs';
import { join } from 'node:path';

import { render, screen } from '@testing-library/react';
import { chartTitleClassName } from '@ui-kit/components/Charts/shared/ChartText/ChartCardHeading';
import frameStyles from '@ui-kit/components/Charts/shared/styles/ChartCardRoot.module.css';
import {
  sdds_finai__dark,
  sdds_finai__light,
  sdds_finai_beta_core__dark,
  sdds_finai_beta_core__light,
  sdds_finai_high_contrast__dark,
  sdds_finai_high_contrast__light,
} from '@ui-kit/themes';
import { dataOrchid, textXS } from '@ui-kit/tokens';
import { describe, expect, it, vi } from 'vitest';

import { PeriodPlanCard, type PeriodPlanData } from './index';
import styles from './PeriodPlanCard.module.css';

const data: PeriodPlanData = {
  title: 'Выручка',
  unit: 'млн ₽',
  targetPerPeriod: 100,
  currentPeriodId: 'feb',
  periods: [
    { id: 'jan', label: 'янв', fullLabel: 'Январь', actual: 87.5 },
    { id: 'feb', label: 'фев', fullLabel: 'Февраль', actual: 100 },
    { id: 'mar', label: 'мар', fullLabel: 'Март', actual: null },
  ],
};

// CSS-модули в jsdom не применяются: значения правил сверяются по исходнику
const css = readFileSync(join(__dirname, 'PeriodPlanCard.module.css'), 'utf8')
  .replace(/\/\*[\s\S]*?\*\//g, '')
  .replace(/\s+/g, ' ')
  .trim();

/** Тело правила с селектором ровно `selector` (без учёта пробелов). */
const rule = (selector: string) => {
  const normalized = selector.replace(/\s+/g, ' ');
  const start = css.indexOf(`} ${normalized} {`);
  const at = start === -1 && css.startsWith(`${normalized} {`) ? 0 : start;
  if (at === -1) throw new Error(`Нет правила ${selector}`);
  const open = css.indexOf('{', at + 1);
  return css.slice(open + 1, css.indexOf('}', open)).trim();
};

describe('PeriodPlanCard: классы и переменные', () => {
  it('кладёт классы рамки и карточки рядом с className потребителя', () => {
    render(
      <PeriodPlanCard
        data={data}
        size="m"
        accent="orchid"
        className="consumer"
      />,
    );
    const article = screen.getByRole('article');

    expect(article.classList.contains(frameStyles.root)).toBe(true);
    expect(article.classList.contains(styles.card)).toBe(true);
    expect(article.classList.contains('consumer')).toBe(true);
    expect(article.dataset['slot']).toBe('m');
    expect(article.dataset['glowSpace']).toBe('oklch');
    expect(article.style.getPropertyValue('--chart-card-accent')).toBe(
      'var(--period-plan-accent)',
    );
    expect(article.style.getPropertyValue('--period-plan-accent')).toBe(
      dataOrchid,
    );
    // Служебные пропсы sc-версии ($size, $color, $hasAction) в DOM не попадают
    expect(
      article
        .getAttributeNames()
        .filter((name) => !/^(class|style|role|aria-|data-)/u.test(name)),
    ).toEqual([]);
  });

  it('гасит свечение без действия и оставляет штатное с действием', () => {
    const { rerender } = render(<PeriodPlanCard data={data} />);
    const glow = () =>
      screen.getByRole('article').style.getPropertyValue('--chart-card-glow');
    expect(glow()).toBe('0%');

    rerender(
      <PeriodPlanCard
        data={data}
        action={{ label: 'Открыть', onClick: vi.fn() }}
      />,
    );
    expect(glow()).toBe('9%');
  });

  it('ставит шрифт и базу заголовка, а график L растягивает только со stretch', () => {
    const { container, rerender } = render(
      <PeriodPlanCard data={data} size="l" />,
    );
    const heading = screen.getByRole('heading', { level: 4 });
    expect(heading.classList.contains(chartTitleClassName)).toBe(true);
    expect(heading.classList.contains(styles.title)).toBe(true);

    const slot = () => container.querySelector(`.${styles.chartSlot}`);
    expect(slot()?.getAttribute('data-size')).toBe('l');
    expect(slot()?.hasAttribute('data-stretch')).toBe(false);

    rerender(<PeriodPlanCard data={data} size="l" stretch />);
    expect(slot()?.hasAttribute('data-stretch')).toBe(true);
    expect(screen.getByRole('article').hasAttribute('data-stretch')).toBe(true);
  });

  it('отмечает строку значения без факта и тон подписи', () => {
    const { container } = render(
      <PeriodPlanCard data={data} size="m" selectedPeriodId="mar" />,
    );
    const valueLine = container.querySelector(`.${styles.valueLine}`);
    expect(valueLine?.hasAttribute('data-has-actual')).toBe(false);
    const caption = screen.getByText('факта ещё нет');
    expect(caption.classList.contains(styles.caption)).toBe(true);
    expect(caption.hasAttribute('data-tone')).toBe(false);
  });
});

describe('PeriodPlanCard.module.css', () => {
  it('задаёт размеры S, M и L не сильнее двух классов', () => {
    expect(rule('.card')).toContain('width: 250px;');
    expect(rule('.card')).toContain('height: 250px;');
    expect(rule('.card')).toContain('--chart-card-height: 250px;');
    expect(rule(".card[data-slot='m'], .card[data-slot='l']")).toBe(
      'width: 510px;',
    );
    expect(rule(".card[data-slot='l']")).toBe(
      '--chart-card-height: 510px; height: 510px;',
    );
  });

  it('красит кнопку действия акцентом с прежней специфичностью', () => {
    const button = rule('.card button.openButton');
    expect(button).toContain('background: var(--period-plan-accent);');
    expect(button).toMatch(
      /box-shadow: 0 2px 12px color-mix\(in oklab, var\(--period-plan-accent\) 45%, transparent\);/u,
    );
  });

  it('сопоставляет тонам прежние цвета текста', () => {
    expect(rule('.caption.caption')).toBe('color: token(textSecondary);');
    expect(rule('.detailValue.detailValue')).toBe('color: token(textPrimary);');
    const tone = (name: string) =>
      rule(
        `.caption.caption:where([data-tone='${name}']), .detailValue.detailValue:where([data-tone='${name}'])`,
      );
    expect(tone('neutral')).toBe('color: token(textSecondary);');
    expect(tone('positive')).toBe('color: token(textPositive);');
    expect(tone('negative')).toBe('color: token(textNegative);');
    // Правила тонов той же специфичности, что и база, — они должны идти после
    expect(css.indexOf('.detailValue.detailValue {')).toBeLessThan(
      css.indexOf(".caption.caption:where([data-tone='neutral'])"),
    );
  });

  it('держит под подписью две строки textXS: во всех темах это 1rem', () => {
    expect(rule('.compactSummary')).toContain(
      'grid-template-rows: auto minmax(calc(2 * 1rem), auto);',
    );
    // sc-версия брала textXS.lineHeight — переменную темы
    const variable = /^var\((--[\w-]+)\)$/u.exec(textXS.lineHeight)?.[1];
    expect(variable).toBe('--plasma-typo-text-xs-line-height');
    const themes = [
      sdds_finai__dark,
      sdds_finai__light,
      sdds_finai_beta_core__dark,
      sdds_finai_beta_core__light,
      sdds_finai_high_contrast__dark,
      sdds_finai_high_contrast__light,
    ];
    themes.forEach((theme) => {
      const values = Array.from(
        theme.join('').matchAll(new RegExp(`${variable}:\\s*([^;]+);`, 'gu')),
        (match) => match[1]?.trim(),
      );
      expect(values.length).toBeGreaterThan(0);
      expect(new Set(values)).toEqual(new Set(['1rem']));
    });
  });

  it('сохраняет высоту графика L', () => {
    expect(rule(".chartSlot:where([data-size='l'])")).toContain(
      'height: 172px;',
    );
  });
});
