import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
} from '@testing-library/react';
import React from 'react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { TypographyWithAutoTooltip } from './TypographyWithAutoTooltip';
import styles from './TypographyWithAutoTooltip.module.css';
import { isTextOverflowed } from './utils/isTextOverflowed';

// В jsdom нет раскладки: переполнение текста задаём моком
vi.mock('./utils/isTextOverflowed', () => ({
  isTextOverflowed: vi.fn(() => false),
}));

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
  vi.mocked(isTextOverflowed).mockReset().mockReturnValue(false);
});

// Ждём таймер показа (mouseEnterDelay: 0) и асинхронный пересчёт popper,
// чтобы обновления состояния не выходили за пределы act
const flushTimersAndPopper = () =>
  act(async () => {
    await new Promise((resolve) => {
      setTimeout(resolve, 0);
    });
  });

const TEXT = 'Длинный текст';

const getRoot = () => screen.getByText(TEXT).closest(`.${styles.root}`);

describe('TypographyWithAutoTooltip', () => {
  it('рендерит обёртку с классом модуля и className потребителя', () => {
    render(
      <TypographyWithAutoTooltip variant="BodyM" className="custom-root">
        {TEXT}
      </TypographyWithAutoTooltip>,
    );

    const root = getRoot();
    expect(root).toBeTruthy();
    expect(root?.classList.contains('custom-root')).toBe(true);
    expect(root?.querySelector('.popover-target')).toBeNull();
  });

  it('при переполнении показывает тултип: цель получает класс модуля и className из tooltipProps', async () => {
    vi.mocked(isTextOverflowed).mockReturnValue(true);
    render(
      <TypographyWithAutoTooltip
        variant="BodyM"
        className="custom-root"
        tooltipText="Подсказка"
        tooltipProps={{ mouseEnterDelay: 0, className: 'custom-tooltip' }}
      >
        {TEXT}
      </TypographyWithAutoTooltip>,
    );

    const root = getRoot();
    if (!root) throw new Error('Не найдена обёртка');
    fireEvent.mouseEnter(root);
    await flushTimersAndPopper();

    expect(screen.getByText('Подсказка')).toBeTruthy();

    // Popover повторяет классы корня Tooltip на элементе-цели рядом с текстом
    const target = root.querySelector('.popover-target');
    expect(target?.contains(screen.getByText(TEXT))).toBe(true);
    expect(target?.classList.contains(styles.tooltip)).toBe(true);
    expect(target?.classList.contains('custom-tooltip')).toBe(true);
    expect(root.querySelector('.popover-wrapper')).toBeTruthy();
    expect(root.classList.contains('custom-root')).toBe(true);
  });
});
