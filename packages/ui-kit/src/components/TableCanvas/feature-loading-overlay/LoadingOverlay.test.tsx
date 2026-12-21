import { readFileSync } from 'node:fs';
import { join } from 'node:path';

import { act, cleanup, render, screen } from '@testing-library/react';
import { DEFAULT_TABLE_TRANSITION } from '@ui-kit/constants/tableVisuals';
import React from 'react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import styles from './LoadingOverlay.module.css';
import { TableCoverOverlay } from './TableCoverOverlay';
import { TableLoadingOverlay } from './TableLoadingOverlay';

beforeEach(() => {
  vi.useFakeTimers();
});

afterEach(() => {
  cleanup();
  vi.useRealTimers();
});

describe('TableLoadingOverlay (replace)', () => {
  it('ставит класс режима, атрибут скругления и containerStyle', () => {
    const { container } = render(
      <TableLoadingOverlay
        loadingOverlayConfig={{ subtitle: 'Подождите' }}
        containerStyle={{ height: 300 }}
      />,
    );
    const root = container.firstElementChild;
    if (!(root instanceof HTMLElement)) throw new Error('оверлей не отрисован');

    expect(root.classList.contains(styles.replace)).toBe(true);
    expect(root.dataset['borderTopRounded']).toBe('true');
    expect(root.style.height).toBe('300px');

    const title = screen.getByText('Загрузка таблицы');
    expect(title.classList.contains(styles.title)).toBe(true);
    expect(title.dataset['mode']).toBe('replace');
  });

  it('без скругления сверху не ставит атрибут', () => {
    const { container } = render(
      <TableLoadingOverlay borderTopRounded={false} />,
    );
    const root = container.firstElementChild;
    if (!(root instanceof HTMLElement)) throw new Error('оверлей не отрисован');

    expect(root.dataset['borderTopRounded']).toBeUndefined();
  });

  it('подзаголовок получает data-show после задержки', () => {
    render(
      <TableLoadingOverlay
        loadingOverlayConfig={{ subtitle: 'Подождите', showSubtitleDelay: 50 }}
      />,
    );
    const subtitle = screen.getByText('Загрузка таблицы').nextElementSibling;
    if (!(subtitle instanceof HTMLElement)) throw new Error('нет подзаголовка');

    expect(subtitle.classList.contains(styles.subtitle)).toBe(true);
    expect(subtitle.dataset['show']).toBeUndefined();

    act(() => {
      vi.advanceTimersByTime(50);
    });
    expect(subtitle.dataset['show']).toBe('true');
    expect(subtitle.textContent).toBe('Подождите');
  });
});

describe('TableCoverOverlay (cover)', () => {
  it('ставит класс режима и режим у заголовка', () => {
    render(
      <div>
        <div data-testid="sibling" />
        <TableCoverOverlay loadingOverlayConfig={{ mode: 'cover' }} />
      </div>,
    );
    const overlay = screen.getByRole('status');

    expect(overlay.classList.contains(styles.cover)).toBe(true);
    expect(screen.getByText('Таблица обновляется').dataset['mode']).toBe(
      'cover',
    );
    expect(screen.getByTestId('sibling').hasAttribute('inert')).toBe(true);
  });
});

describe('LoadingOverlay.module.css', () => {
  const css = readFileSync(
    join(import.meta.dirname, 'LoadingOverlay.module.css'),
    'utf8',
  ).replace(/\/\*[\s\S]*?\*\//g, '');

  it('переходы совпадают с DEFAULT_TABLE_TRANSITION', () => {
    const transitions = Array.from(css.matchAll(/transition:\s*([^;]+);/g)).map(
      (match) => match[1],
    );

    expect(transitions.length).toBeGreaterThan(0);
    transitions.forEach((value) =>
      expect(value).toBe(DEFAULT_TABLE_TRANSITION),
    );
  });

  it('анимации не держат итоговый кадр (без forwards/both)', () => {
    expect(css).not.toMatch(/\b(forwards|both)\b/);
  });
});
