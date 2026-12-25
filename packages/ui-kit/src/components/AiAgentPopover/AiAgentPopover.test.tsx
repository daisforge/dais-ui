import { cleanup, render, screen } from '@testing-library/react';
import React from 'react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { AiAgentPopover } from './AiAgentPopover';
import {
  AiAgentPopoverClassNames,
  popoverNativeClassNames,
} from './AiAgentPopover.classnames';
import styles from './AiAgentPopover.module.css';
import type { AiAgentPopoverProps } from './AiAgentPopover.types';

beforeEach(() => {
  // Popover из sdds-finai читает matchMedia, а в jsdom его нет
  vi.stubGlobal('matchMedia', () => ({
    matches: false,
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
  }));
  // Компонент следит за размерами через ResizeObserver, а в jsdom его нет
  vi.stubGlobal(
    'ResizeObserver',
    class {
      observe = vi.fn();

      unobserve = vi.fn();

      disconnect = vi.fn();
    },
  );
});

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

const renderOpened = (props: Partial<AiAgentPopoverProps> = {}) =>
  render(
    <AiAgentPopover opened onToggle={() => {}} {...props}>
      <span>Контент</span>
    </AiAgentPopover>,
  );

/** Обёртка цели — на неё Popover ставит className */
const getTarget = () =>
  document.body.querySelector<HTMLElement>('.popover-target');

/** Корень окна — тоже получает className, остальные пропсы — только он */
const getPopoverRoot = () =>
  document.body.querySelector<HTMLElement>(`.${popoverNativeClassNames.root}`)
    ?.parentElement ?? null;

const getButton = () =>
  document.body.querySelector<HTMLElement>(
    `.${AiAgentPopoverClassNames.popoverIconTrigger}`,
  );

describe('AiAgentPopover: стили на CSS Modules', () => {
  it('ставит класс модуля и className потребителя на обёртку цели и корень окна', () => {
    renderOpened({ className: 'custom-popover' });

    for (const element of [getTarget(), getPopoverRoot()]) {
      expect(element?.classList.contains(styles.root)).toBe(true);
      expect(element?.classList.contains('custom-popover')).toBe(true);
    }
  });

  it.each([
    ['top-left', styles.topLeft],
    ['top-right', styles.topRight],
    ['bottom-left', styles.bottomLeft],
    ['bottom-right', styles.bottomRight],
  ] as const)(
    'закрепляет окно в углу для defaultPosition=%s без draggable',
    (defaultPosition, pinnedClassName) => {
      renderOpened({ defaultPosition });

      for (const element of [getTarget(), getPopoverRoot()]) {
        expect(element?.classList.contains(pinnedClassName)).toBe(true);
      }
    },
  );

  it('по умолчанию закрепляет окно справа снизу', () => {
    renderOpened();

    expect(getTarget()?.classList.contains(styles.bottomRight)).toBe(true);
  });

  it('не закрепляет окно в режиме draggable и при позиции-координатах', () => {
    const pinned = [
      styles.topLeft,
      styles.topRight,
      styles.bottomLeft,
      styles.bottomRight,
    ];
    const isPinned = () =>
      [getTarget(), getPopoverRoot()].some((element) =>
        pinned.some((name) => element?.classList.contains(name)),
      );

    renderOpened({ draggable: true, defaultPosition: 'top-left' });
    expect(isPinned()).toBe(false);
    cleanup();

    renderOpened({ defaultPosition: { x: 10, y: 20 } });
    expect(isPinned()).toBe(false);
  });

  it('не передаёт служебные пропсы в DOM', () => {
    renderOpened({ draggable: true });

    for (const element of [getTarget(), getPopoverRoot(), getButton()]) {
      expect(element?.hasAttribute('draggable')).toBe(false);
      expect(element?.hasAttribute('position')).toBe(false);
      expect(element?.hasAttribute('$draggable')).toBe(false);
      expect(element?.hasAttribute('$position')).toBe(false);
    }
  });

  it('ставит класс модуля на кнопку рядом с публичным и сохраняет data-атрибуты', () => {
    renderOpened({ targetDataAttributes: { 'data-testid': 'magic' } });

    const button = screen.getByTestId('magic');
    expect(button).toBe(getButton());
    expect(button.classList.contains(styles.magicButton)).toBe(true);
    expect(
      button.classList.contains(AiAgentPopoverClassNames.popoverIconTrigger),
    ).toBe(true);
  });

  it('сохраняет публичный класс контейнера контента и классы потребителя', () => {
    renderOpened({ contentContainerClassNames: 'custom-content' });

    const content = screen
      .getByText('Контент')
      .closest<HTMLElement>(
        `.${AiAgentPopoverClassNames.popoverContentContainer}`,
      );
    expect(content?.classList.contains('custom-content')).toBe(true);
  });
});
