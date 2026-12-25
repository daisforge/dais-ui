import { render, screen } from '@testing-library/react';
import { forwardRef, type HTMLAttributes } from 'react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import {
  ChartCardTitle,
  ChartPeriodBadge,
  chartTitleClassName,
} from './ChartCardHeading';
import styles from './ChartCardHeading.module.css';
import { TruncatedText } from './TruncatedText';
import textStyles from './TruncatedText.module.css';

beforeEach(() => {
  // Подсказка ДС читает matchMedia, а в jsdom его нет.
  vi.stubGlobal('matchMedia', () => ({
    matches: false,
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
  }));
});
afterEach(() => {
  vi.unstubAllGlobals();
});

describe('классы текста карточки', () => {
  it('ChartCardTitle передаёт заголовку классы из className и сам базу не ставит', () => {
    const { rerender } = render(
      <ChartCardTitle as="h4" text="Выручка" className="card-title" />,
    );
    const heading = () => screen.getByRole('heading', { name: 'Выручка' });
    expect(chartTitleClassName).toBe(styles.title);
    expect(heading().classList.contains('card-title')).toBe(true);
    expect(heading().classList.contains(styles.title)).toBe(false);
    rerender(
      <ChartCardTitle
        as="h4"
        text="Выручка"
        className={`${chartTitleClassName} card-title`}
      />,
    );
    expect(heading().classList.contains(styles.title)).toBe(true);
  });

  it('ChartPeriodBadge ставит класс бейджа и обрезки текста', () => {
    render(<ChartPeriodBadge period="Январь" className="compact" />);
    const text = screen.getByText('Январь');
    const badge = text.parentElement;
    expect(badge?.tagName).toBe('SPAN');
    expect(badge?.classList.contains(styles.badge)).toBe(true);
    expect(badge?.classList.contains('compact')).toBe(true);
    expect(text.classList.contains(styles.badgeText)).toBe(true);
    expect(text.classList.contains(textStyles.text)).toBe(true);
  });

  it('TruncatedText передаёт класс элементу из as', () => {
    const Label = forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement>>(
      (props, ref) => <div {...props} ref={ref} data-label />,
    );
    render(<TruncatedText as={Label} className="name" text="Платёжные" />);
    const text = screen.getByText('Платёжные');
    expect(text.hasAttribute('data-label')).toBe(true);
    expect(text.classList.contains(textStyles.text)).toBe(true);
    expect(text.classList.contains('name')).toBe(true);
  });

  it('TruncatedText без as — span', () => {
    render(<TruncatedText text="Связь" />);
    expect(screen.getByText('Связь').tagName).toBe('SPAN');
  });
});
