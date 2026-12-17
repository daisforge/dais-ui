import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
} from '@testing-library/react';
import React from 'react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import {
  TypographyWithAutoTooltip,
  TypographyWithWordTooltip,
} from './TypographyWithAutoTooltip';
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
  vi.restoreAllMocks();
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

describe('TypographyWithAutoTooltip, truncateByWords', () => {
  it('ставит классы модуля и число строк в CSS-переменной на элемент текста с тегом из as', () => {
    render(
      <TypographyWithAutoTooltip
        variant="BodyM"
        as="h3"
        lines={2}
        truncateByWords
        className="custom-text"
        style={{ color: 'red' }}
      >
        {TEXT}
      </TypographyWithAutoTooltip>,
    );

    const text = screen.getByText(TEXT);
    expect(text.tagName).toBe('H3');
    expect(text.classList.contains(styles.wordClamp)).toBe(true);
    expect(text.classList.contains(styles.lineClamp)).toBe(true);
    expect(text.classList.contains('custom-text')).toBe(true);
    expect(text.style.getPropertyValue('--typography-word-lines')).toBe('2');
    expect(text.style.color).toBe('red');
    // Служебные пропсы не уходят в DOM
    expect(text.getAttribute('lineclamp')).toBeNull();
    expect(text.getAttribute('$lineclamp')).toBeNull();
  });

  it('с textComponent рендерит его элемент с теми же классами и переменной', () => {
    render(
      <TypographyWithWordTooltip
        textComponent="h4"
        id="title"
        lines={3}
        className="custom-title"
      >
        {TEXT}
      </TypographyWithWordTooltip>,
    );

    const text = screen.getByText(TEXT);
    expect(text.tagName).toBe('H4');
    expect(text.id).toBe('title');
    expect(text.classList.contains(styles.wordClamp)).toBe(true);
    expect(text.classList.contains(styles.lineClamp)).toBe(true);
    expect(text.classList.contains('custom-title')).toBe(true);
    expect(text.style.getPropertyValue('--typography-word-lines')).toBe('3');
  });

  it('когда слова помещаются в lines, не задаёт line-clamp и сохраняет style потребителя', () => {
    // Строка шире контейнера, слова переносятся целиком и занимают одну строку
    vi.spyOn(Element.prototype, 'clientWidth', 'get').mockReturnValue(100);
    vi.spyOn(Element.prototype, 'scrollWidth', 'get').mockReturnValue(150);
    render(
      <TypographyWithAutoTooltip
        variant="BodyM"
        lines={2}
        truncateByWords
        style={{ color: 'red' }}
      >
        {TEXT}
      </TypographyWithAutoTooltip>,
    );

    const word = screen.getByText('Длинный');
    expect(word.classList.contains(styles.ellipsisWord)).toBe(true);
    const text = word.parentElement;
    if (!text) throw new Error('Не найден элемент текста');
    expect(text.classList.contains(styles.wordClamp)).toBe(true);
    expect(text.classList.contains(styles.lineClamp)).toBe(false);
    expect(text.style.getPropertyValue('--typography-word-lines')).toBe('');
    expect(text.style.color).toBe('red');
  });
});
