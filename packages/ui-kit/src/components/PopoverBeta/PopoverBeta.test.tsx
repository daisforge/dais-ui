import { cleanup, render, screen } from '@testing-library/react';
import React from 'react';
import { afterEach, describe, expect, it } from 'vitest';

import { PopoverBeta } from './index';

afterEach(cleanup);

const renderOpened = () => {
  render(
    <PopoverBeta
      opened
      className="consumer-class"
      target={<button type="button">Открыть</button>}
    >
      <span>Содержимое</span>
    </PopoverBeta>,
  );

  const content = screen.getByText('Содержимое').parentElement;
  const popoverWindow = content?.parentElement;
  const root = popoverWindow?.parentElement;
  if (!content || !popoverWindow || !root) {
    throw new Error('Разметка PopoverBeta изменилась');
  }
  return { content, popoverWindow, root };
};

// Селекторы адаптера завязаны на разметку plasma. Тесты падают, если она
// изменилась и стили перестали применяться: тогда вложенные выпадающие списки
// без портала снова обрезаются.
describe('PopoverBeta: поведение до plasma-new-hope 0.392', () => {
  it('className потребителя получает окно, а не внутренний блок', () => {
    const { content, popoverWindow } = renderOpened();

    expect(popoverWindow.classList.contains('consumer-class')).toBe(true);
    expect(content.classList.contains('consumer-class')).toBe(false);
  });

  it('внутренний блок с прокруткой не участвует в раскладке', () => {
    const { content } = renderOpened();

    expect(getComputedStyle(content).display).toBe('contents');
  });

  it('ширина окна не ограничена свободным местом', () => {
    const { root } = renderOpened();
    const rootClass = Array.from(root.classList).find((name) =>
      name.includes('Popover_module_root'),
    );
    expect(rootClass).toBeDefined();

    // CSS plasma в jsdom не подключается, поэтому её правило для корня
    // воспроизведено здесь: адаптер должен его перекрыть.
    const plasmaRule = document.createElement('style');
    plasmaRule.textContent = `[class~='${rootClass}'] { display: flex; max-width: 10px; }`;
    document.head.append(plasmaRule);

    try {
      expect(getComputedStyle(root).maxWidth).toBe('none');
      expect(getComputedStyle(root).display).toBe('block');
    } finally {
      plasmaRule.remove();
    }
  });
});
