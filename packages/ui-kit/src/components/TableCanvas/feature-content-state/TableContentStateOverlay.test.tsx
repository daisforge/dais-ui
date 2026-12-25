import { readFileSync } from 'node:fs';
import { join } from 'node:path';

import { cleanup, render } from '@testing-library/react';
import React from 'react';
import { afterEach, describe, expect, it } from 'vitest';

import { TableContentStateOverlay } from './TableContentStateOverlay';
import styles from './TableContentStateOverlay.module.css';

afterEach(cleanup);

const rootOf = (container: HTMLElement) => {
  const root = container.firstElementChild;
  if (!(root instanceof HTMLElement)) throw new Error('слой не отрисован');
  return root;
};

describe('TableContentStateOverlay', () => {
  it('body-overlay: режим, скругления и отступ сверху', () => {
    const { container, getByText } = render(
      <TableContentStateOverlay
        topOffset={33}
        overlay={{
          kind: 'empty',
          custom: <span>Пусто</span>,
          borderLeftBottomRadiusRounded: true,
          borderRightBottomRadiusRounded: false,
        }}
      />,
    );
    const root = rootOf(container);

    expect(root.classList.contains(styles.container)).toBe(true);
    expect(root.dataset['displayMode']).toBe('body-overlay');
    expect(root.dataset['roundedLeftBottom']).toBe('true');
    expect(root.dataset['roundedRightBottom']).toBeUndefined();
    expect(root.dataset['roundedLeftTop']).toBeUndefined();
    expect(
      root.style.getPropertyValue('--table-content-state-top-offset'),
    ).toBe('33px');
    const content = getByText('Пусто').parentElement;
    expect(content?.classList.contains(styles.content)).toBe(true);
    expect(
      root.getAttributeNames().filter((name) => name.includes('$')),
    ).toEqual([]);
  });

  it('full-content: верхние скругления уходят в атрибуты', () => {
    const { container } = render(
      <TableContentStateOverlay
        topOffset={0}
        overlay={{
          kind: 'error',
          displayMode: 'full-content',
          custom: <span>Ошибка</span>,
          borderLeftTopRadiusRounded: true,
          borderRightTopRadiusRounded: true,
        }}
      />,
    );
    const root = rootOf(container);

    expect(root.dataset).toMatchObject({
      displayMode: 'full-content',
      roundedLeftTop: 'true',
      roundedRightTop: 'true',
    });
  });

  it('body-overlay читает отступ и padding снизу из переменных с запасным значением без полосы', () => {
    const css = readFileSync(
      join(import.meta.dirname, 'TableContentStateOverlay.module.css'),
      'utf8',
    );
    const bodyOverlay = css.slice(
      css.indexOf("[data-display-mode='body-overlay']"),
    );

    expect(bodyOverlay).toContain(
      'bottom: var(--table-content-state-bottom, 1px);',
    );
    expect(bodyOverlay).toContain(
      'padding-bottom: var(--table-content-state-padding-bottom, 24px);',
    );
  });

  it('анимация появления не держит итоговый кадр (без forwards/both)', () => {
    const css = readFileSync(
      join(import.meta.dirname, 'TableContentStateOverlay.module.css'),
      'utf8',
    ).replace(/\/\*[\s\S]*?\*\//g, '');

    expect(css).not.toMatch(/\b(forwards|both)\b/);
    expect(css).not.toContain('will-change');
  });
});
