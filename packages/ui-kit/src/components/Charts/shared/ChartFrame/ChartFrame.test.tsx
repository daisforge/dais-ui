import { readFileSync } from 'node:fs';
import { join } from 'node:path';

import { cleanup, render, screen } from '@testing-library/react';
import { createRef } from 'react';
import { afterEach, describe, expect, it } from 'vitest';

import { ChartFrame } from './ChartFrame';
import styles from './ChartFrame.module.css';

const moduleCss = readFileSync(
  join(import.meta.dirname, 'ChartFrame.module.css'),
  'utf8',
);

afterEach(cleanup);

describe('ChartFrame', () => {
  it('ставит класс модуля рядом с className, ref и доступное имя группы', () => {
    const ref = createRef<HTMLDivElement>();
    render(
      <ChartFrame ref={ref} className="my-chart" ariaLabel="Продажи">
        {null}
      </ChartFrame>,
    );

    const root = screen.getByRole('group', { name: 'Продажи' });
    expect(ref.current).toBe(root);
    expect(root.classList.contains(styles.root)).toBe(true);
    expect(root.classList.contains('my-chart')).toBe(true);
  });

  it('передаёт высоту CSS-переменной: число — в пикселях, строку — как есть', () => {
    const { rerender } = render(<ChartFrame>{null}</ChartFrame>);
    const root = screen.getByRole('group');
    expect(root.style.getPropertyValue('--chart-frame-height')).toBe('240px');

    rerender(<ChartFrame height={180}>{null}</ChartFrame>);
    expect(root.style.getPropertyValue('--chart-frame-height')).toBe('180px');

    rerender(<ChartFrame height="50vh">{null}</ChartFrame>);
    expect(root.style.getPropertyValue('--chart-frame-height')).toBe('50vh');
    expect(root.getAttribute('height')).toBeNull();
    expect(root.getAttribute('$height')).toBeNull();
    expect(moduleCss).toContain('height: var(--chart-frame-height);');
  });

  it('без графика показывает статус с текстом по умолчанию', () => {
    render(<ChartFrame>{null}</ChartFrame>);
    const empty = screen.getByRole('status');
    expect(empty.textContent).toBe('Нет данных для отображения');
    expect(empty.classList.contains(styles.empty)).toBe(true);
  });
});
