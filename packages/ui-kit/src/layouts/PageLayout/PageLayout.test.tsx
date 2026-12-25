import { readFileSync } from 'node:fs';
import { join } from 'node:path';

import { cleanup, render, screen } from '@testing-library/react';
import { PAGE_ALERT_HEIGHT_VAR } from '@ui-kit/constants/pageAlert';
import React from 'react';
import { afterEach, describe, expect, it } from 'vitest';

import { PageLayout } from './PageLayout';
import styles from './PageLayout.module.css';

afterEach(cleanup);

const renderLayout = (
  props: Partial<Parameters<typeof PageLayout>[0]> = {},
) => {
  render(
    <PageLayout {...props}>
      <span>Контент</span>
    </PageLayout>,
  );
  const root = screen.getByText('Контент').parentElement;
  if (!root) throw new Error('Контент должен лежать внутри PageLayout');
  return root;
};

describe('PageLayout', () => {
  it('по умолчанию берёт отступы и высоту из модуля без инлайн-стилей', () => {
    const root = renderLayout();

    expect(root.classList.contains(styles.root)).toBe(true);
    expect(root.getAttribute('style')).toBeNull();
    expect(root.hasAttribute('data-min-height')).toBe(false);
  });

  it('сохраняет className потребителя вместе с классом модуля', () => {
    const root = renderLayout({ className: 'custom-layout' });

    expect(root.classList.contains('custom-layout')).toBe(true);
    expect(root.classList.contains(styles.root)).toBe(true);
  });

  it('передаёт пропсы в CSS-переменные, числа — в пикселях', () => {
    const root = renderLayout({
      paddingTop: 0,
      paddingBottom: '2rem',
      minHeight: 400,
    });

    expect(root.style.getPropertyValue('--page-layout-padding-top')).toBe(
      '0px',
    );
    expect(root.style.getPropertyValue('--page-layout-padding-bottom')).toBe(
      '2rem',
    );
    expect(root.style.getPropertyValue('--page-layout-min-height')).toBe(
      '400px',
    );
    expect(root.hasAttribute('data-min-height')).toBe(false);
  });

  it.each([0, '0', '0px', 'auto'])(
    'minHeight=%j снимает min-height, как в sc-версии',
    (minHeight) => {
      const root = renderLayout({ minHeight });

      expect(root.getAttribute('data-min-height')).toBe('none');
      expect(root.style.getPropertyValue('--page-layout-min-height')).toBe('');
    },
  );

  it('отступ сверху по умолчанию учитывает переменную высоты PageAlert', () => {
    // Имя переменной в CSS вписано строкой — сверяем его с константой,
    // которую задаёт PageAlert. Импорт модуля в тестах подменён, поэтому
    // исходник читается с диска
    const cssSource = readFileSync(
      join(import.meta.dirname, 'PageLayout.module.css'),
      'utf8',
    );
    expect(cssSource).toContain(`var(${PAGE_ALERT_HEIGHT_VAR}, 0px)`);
  });
});
