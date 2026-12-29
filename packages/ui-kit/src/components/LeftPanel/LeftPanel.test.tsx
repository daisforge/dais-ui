import { cleanup, fireEvent, render } from '@testing-library/react';
import { BreakpointContext } from '@ui-kit/utils/breakpoint/BreackpointContext';
import { DEFAULT_BREAKPOINT_CONFIG } from '@ui-kit/utils/breakpoint/const';
import React from 'react';
import { afterEach, describe, expect, it, vi } from 'vitest';

import { LeftPanel } from './LeftPanel';
import { toggleButtonClassNames } from './LeftPanel.classname';
import styles from './LeftPanel.module.css';
import type { LeftPanelProps } from './LeftPanel.types';

afterEach(cleanup);

const renderPanel = (
  props: Partial<LeftPanelProps> = {},
  { adaptive = false }: { adaptive?: boolean } = {},
) => {
  const panel = <LeftPanel expandedContent="Раскрыта" {...props} />;
  const { container } = render(
    adaptive ? (
      // Брейкпоинт l меньше xl — LeftPanel включает адаптив под 1280px
      <BreakpointContext.Provider
        value={{
          breakpoint: 'l',
          breakpointConfig: DEFAULT_BREAKPOINT_CONFIG,
        }}
      >
        {panel}
      </BreakpointContext.Provider>
    ) : (
      panel
    ),
  );
  const root = container.firstElementChild;
  if (!(root instanceof HTMLElement)) {
    throw new Error('LeftPanel должен отрисовать контейнер');
  }
  const content = root.querySelector<HTMLElement>(`.${styles.content}`);
  const collapsed = root.querySelector<HTMLElement>(
    `.${styles.collapsedContent}`,
  );
  if (!content || !collapsed) {
    throw new Error('LeftPanel должен отрисовать оба слоя');
  }
  return { root, content, collapsed };
};

const getToggleButtons = () =>
  Array.from(document.querySelectorAll<HTMLElement>(`.${styles.toggle}`));

describe('LeftPanel', () => {
  it('задаёт классы модуля и ширины CSS-переменными', () => {
    const { root, content, collapsed } = renderPanel({ maxWidth: 400 });

    expect(root.classList.contains(styles.container)).toBe(true);
    expect(root.classList.contains('Box-root')).toBe(true);
    expect(root.style.getPropertyValue('--left-panel-min-width')).toBe('72px');
    expect(root.style.getPropertyValue('--left-panel-max-width')).toBe('400px');
    expect(content.classList.contains(styles.layer)).toBe(true);
    expect(collapsed.classList.contains(styles.layer)).toBe(true);
    expect(root.querySelector(`.${styles.crossfade}`)).not.toBeNull();
    expect(root.querySelector(`.${styles.collapsedBody}`)).not.toBeNull();
  });

  it('ограничивает видимую ширину maxWidth', () => {
    const { root } = renderPanel({
      maxWidth: 400,
      widthState: [600, vi.fn()],
    });

    expect(root.style.getPropertyValue('--left-panel-max-width')).toBe('400px');
  });

  it('берёт ширины из containerProps, как sc-версия', () => {
    const { root } = renderPanel({
      containerProps: { width: 300, minWidth: 100 },
    });

    expect(root.style.getPropertyValue('--left-panel-min-width')).toBe('100px');
    expect(root.style.getPropertyValue('--left-panel-max-width')).toBe('300px');
    // Box не получает ширины: sc-версия пробрасывала width атрибутом в div
    expect(root.hasAttribute('width')).toBe(false);
  });

  it('сохраняет className и style потребителя', () => {
    const { root, content, collapsed } = renderPanel({
      containerProps: { className: 'custom-root', style: { opacity: 0.5 } },
      contentProps: { className: 'custom-content' },
      collapsedContentProps: { className: 'custom-collapsed' },
    });

    expect(root.classList.contains('custom-root')).toBe(true);
    expect(root.classList.contains(styles.container)).toBe(true);
    expect(root.style.opacity).toBe('0.5');
    expect(root.style.getPropertyValue('--left-panel-min-width')).toBe('72px');
    expect(content.classList.contains('custom-content')).toBe(true);
    expect(collapsed.classList.contains('custom-collapsed')).toBe(true);
  });

  it('переключает активный слой и aria-hidden', () => {
    const { content, collapsed } = renderPanel();

    expect(content.dataset['active']).toBe('true');
    expect(content.getAttribute('aria-hidden')).toBe('false');
    expect(collapsed.dataset['active']).toBeUndefined();
    expect(collapsed.getAttribute('aria-hidden')).toBe('true');
    const [toggleButton] = getToggleButtons();
    if (!toggleButton) throw new Error('Должна быть кнопка сворачивания');
    expect(toggleButton.dataset['collapsed']).toBeUndefined();

    fireEvent.click(toggleButton);

    expect(content.dataset['active']).toBeUndefined();
    expect(collapsed.dataset['active']).toBe('true');
    expect(collapsed.getAttribute('aria-hidden')).toBe('false');
    for (const button of getToggleButtons()) {
      expect(button.dataset['collapsed']).toBe('true');
    }
  });

  it('передаёт варианты data-атрибутами', () => {
    const { root, collapsed } = renderPanel({}, { adaptive: true });

    expect(root.dataset['adaptive']).toBe('true');
    expect(root.dataset['resizeable']).toBe('true');
    expect(collapsed.dataset['adaptive']).toBe('true');
    expect(collapsed.dataset['resizeable']).toBe('true');
    const [absoluteButton, staticButton] = getToggleButtons();
    expect(absoluteButton?.dataset['absolute']).toBe('true');
    expect(absoluteButton?.dataset['adaptive']).toBe('true');
    expect(staticButton?.dataset['absolute']).toBeUndefined();
  });

  it('без showResizeable не рисует разделитель и снимает data-resizeable', () => {
    const { root, collapsed } = renderPanel({ showResizeable: false });

    expect(root.dataset['resizeable']).toBeUndefined();
    expect(root.dataset['adaptive']).toBeUndefined();
    expect(collapsed.dataset['resizeable']).toBeUndefined();
    expect(root.querySelector(`.${styles.separator}`)).toBeNull();
  });

  it('на время ресайза ставит data-resizing и публичный класс', () => {
    const { root } = renderPanel();
    const separator = root.querySelector(`.${styles.separator}`);
    if (!separator) throw new Error('Должен быть разделитель');

    fireEvent.mouseDown(separator);

    expect(root.dataset['resizing']).toBe('true');
    expect(
      root.classList.contains(toggleButtonClassNames.leftBlockIsResizing),
    ).toBe(true);

    fireEvent.mouseUp(window);

    expect(root.dataset['resizing']).toBeUndefined();
    expect(
      root.classList.contains(toggleButtonClassNames.leftBlockIsResizing),
    ).toBe(false);
  });

  it('оставляет публичный класс иконки и не пишет служебные пропсы в DOM', () => {
    const error = vi.spyOn(console, 'error').mockImplementation(() => {});
    try {
      const { root, collapsed } = renderPanel();

      for (const button of getToggleButtons()) {
        expect(
          button.querySelector(`.${toggleButtonClassNames.icon}`),
        ).not.toBe(null);
        expect(button.hasAttribute('collapsed')).toBe(false);
        expect(button.hasAttribute('isabsolute')).toBe(false);
      }
      for (const attr of ['collapsed', 'showresizeable', 'maxwidth']) {
        expect(root.hasAttribute(attr)).toBe(false);
        expect(collapsed.hasAttribute(attr)).toBe(false);
      }
      expect(error).not.toHaveBeenCalled();
    } finally {
      error.mockRestore();
    }
  });
});
