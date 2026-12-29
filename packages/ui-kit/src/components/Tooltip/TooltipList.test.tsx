import { act, cleanup, render, screen } from '@testing-library/react';
import React from 'react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { TooltipList } from './TooltipList';
import styles from './TooltipList.module.css';

beforeEach(() => {
  // Popover из sdds-finai читает matchMedia, а в jsdom его нет.
  vi.stubGlobal('matchMedia', () => ({
    matches: false,
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
  }));
});
afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

// Popper пересчитывает позицию асинхронно: ждём его, чтобы обновление
// состояния Popover не выходило за пределы act
const flushPopper = () => act(async () => {});

describe('TooltipList', () => {
  it('показывает подпись группы и элементы списка в открытом тултипе', async () => {
    render(
      <TooltipList opened groupLabel="Выбрано:" items={['Первый', 'Второй']}>
        <button type="button">Цель</button>
      </TooltipList>,
    );
    await flushPopper();

    expect(screen.getByText('Выбрано:')).toBeTruthy();
    const items = screen.getAllByRole('listitem');
    expect(items.map((item) => item.textContent)).toEqual(['Первый', 'Второй']);
    // Содержимое тултипа получает стили из CSS-модуля
    expect(
      screen
        .getByRole('list')
        .parentElement?.classList.contains(styles.content),
    ).toBe(true);
  });

  it('не показывает тултип без элементов, даже если он открыт', async () => {
    render(
      <TooltipList opened groupLabel="Выбрано:" items={[]}>
        <button type="button">Цель</button>
      </TooltipList>,
    );
    await flushPopper();

    expect(screen.getByRole('button', { name: 'Цель' })).toBeTruthy();
    expect(screen.queryByText('Выбрано:')).toBeNull();
    expect(screen.queryByRole('list')).toBeNull();
  });

  it('оборачивает тултип в контейнер на всю ширину при fullWidth', async () => {
    const { container, rerender } = render(
      <TooltipList fullWidth items={['Первый']}>
        <button type="button">Цель</button>
      </TooltipList>,
    );
    await flushPopper();

    const wrapper = container.firstElementChild;
    expect(wrapper?.classList.contains(styles.fullWidth)).toBe(true);
    expect(wrapper?.contains(screen.getByRole('button'))).toBe(true);

    rerender(
      <TooltipList items={['Первый']}>
        <button type="button">Цель</button>
      </TooltipList>,
    );
    await flushPopper();

    expect(container.querySelector(`.${styles.fullWidth}`)).toBeNull();
  });
});
