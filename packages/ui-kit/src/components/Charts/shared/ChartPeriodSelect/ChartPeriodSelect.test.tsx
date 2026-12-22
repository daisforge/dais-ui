import { readFileSync } from 'node:fs';
import { join } from 'node:path';

import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';

import { ChartPeriodSelect } from './ChartPeriodSelect';
import styles from './ChartPeriodSelect.module.css';

const moduleCss = readFileSync(
  join(import.meta.dirname, 'ChartPeriodSelect.module.css'),
  'utf8',
);

afterEach(cleanup);

describe('ChartPeriodSelect', () => {
  it('оборачивает селект элементом с классом модуля', () => {
    render(
      <ChartPeriodSelect
        label="Период данных"
        value="current"
        options={[
          { value: 'current', label: 'Текущий' },
          { value: 'previous', label: 'Предыдущий' },
        ]}
        onChange={vi.fn()}
      />,
    );

    const combobox = screen.getByRole('combobox');
    const target = combobox.closest(`.${styles.target}`);
    expect(target).not.toBeNull();
    expect(target?.tagName).toBe('DIV');
  });

  it('задаёт форму капсулы переменными атома на элементе combobox', () => {
    expect(moduleCss).toMatch(
      /\.target \[role='combobox'\] \{[^}]*--plasma-select-border-radius: 999px;[^}]*--plasma-select-button-padding: 10px;/,
    );
  });
});
