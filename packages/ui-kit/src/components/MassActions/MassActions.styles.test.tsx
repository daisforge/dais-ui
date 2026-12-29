import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
} from '@testing-library/react';
import React, { useRef } from 'react';
import { css } from 'styled-components';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { DELAY_BEFORE_SHOW_PANEL } from './constants';
import { MassActions } from './MassActions';
import styles from './MassActions.module.css';
import { MassActionsButton } from './MassActionsButton';
import type { MassActionsButtonProps, MassActionsProps } from './types';

// В jsdom нет ResizeObserver, а панель подписывается на него при монтировании
class ResizeObserverStub {
  observe() {}
  unobserve() {}
  disconnect() {}
}

beforeEach(() => {
  vi.stubGlobal('ResizeObserver', ResizeObserverStub);
});

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

const BUTTONS: MassActionsButtonProps[] = [
  { type: 'button', text: 'Экспорт', view: 'secondary' },
  { text: 'Ссылка' },
];

const Panel = (props: Partial<MassActionsProps>) => {
  const ref = useRef<HTMLDivElement>(null);
  return (
    <div ref={ref} data-testid="frame">
      <MassActions
        containerRef={ref}
        selectedCount={2}
        leftSection={<span>Выбрано</span>}
        buttons={BUTTONS}
        {...props}
      />
    </div>
  );
};

const getPanel = () => {
  const panel = screen.getByTestId('frame').firstElementChild;
  if (!(panel instanceof HTMLDivElement)) {
    throw new Error('Панель MassActions не отрисована');
  }
  return panel;
};

const getByCls = (root: HTMLElement, className: string) => {
  const element = root.querySelector<HTMLElement>(`.${className}`);
  if (!element) throw new Error(`Нет элемента .${className}`);
  return element;
};

// styled() отбрасывал $-пропсы; без него они не должны дойти до DOM
const expectNoServiceAttributes = (root: Element) => {
  const attributes = [root, ...Array.from(root.querySelectorAll('*'))].flatMap(
    (element) => element.getAttributeNames(),
  );
  expect(attributes.filter((name) => name.startsWith('$'))).toEqual([]);
};

// Кнопка сворачивания — последняя в содержимом панели
const getCollapseButton = (panel: HTMLElement) => {
  const button = getByCls(
    panel,
    styles.content,
  ).lastElementChild?.querySelector('button');
  if (!button) throw new Error('Нет кнопки сворачивания');
  return button;
};

const getElementByText = (text: string) => {
  const element = screen
    .getAllByText(text)
    .map((node) => node.closest<HTMLElement>('button, a'))
    .find(Boolean);
  if (!element) throw new Error(`Нет кнопки «${text}»`);
  return element;
};

describe('MassActions: классы модуля и состояния', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });
  afterEach(() => {
    vi.clearAllTimers();
    vi.useRealTimers();
  });

  it('части получают классы модуля, отступ снизу — CSS-переменной', () => {
    render(<Panel bottom={40} />);
    const panel = getPanel();

    expect(panel.classList.contains(styles.container)).toBe(true);
    expect(panel.style.getPropertyValue('--mass-actions-bottom')).toBe('40px');
    expect(panel.dataset['size']).toBeUndefined();

    [
      styles.content,
      styles.measurement,
      styles.measurementItem,
      styles.actions,
      styles.visibleItem,
      styles.divider,
      styles.collapseButton,
      styles.collapseIcon,
    ].forEach((className) => {
      expect(getByCls(panel, className)).toBeTruthy();
    });
    expectNoServiceAttributes(panel);
  });

  it('по умолчанию отступ снизу 16px, сдвиг — CSS-переменной в пикселях', () => {
    render(<Panel />);
    const panel = getPanel();

    expect(panel.style.getPropertyValue('--mass-actions-bottom')).toBe('16px');
    const translateX = panel.style.getPropertyValue(
      '--mass-actions-translate-x',
    );
    // До расчёта позиции переменной нет; после — число пикселей
    expect(translateX === '' || /^-?[\d.]+px$/.test(translateX)).toBe(true);
  });

  it('data-ready появляется после предварительного расчёта', () => {
    render(<Panel />);
    const panel = getPanel();
    expect(panel.hasAttribute('data-ready')).toBe(false);

    act(() => {
      vi.advanceTimersByTime(DELAY_BEFORE_SHOW_PANEL);
    });

    expect(panel.hasAttribute('data-ready')).toBe(true);
  });

  it('сворачивание ставит data-collapsed на части панели', () => {
    render(<Panel />);
    const panel = getPanel();
    const content = getByCls(panel, styles.content);
    const actions = getByCls(panel, styles.actions);
    const icon = getByCls(panel, styles.collapseIcon);
    [panel, content, actions, icon].forEach((element) =>
      expect(element.hasAttribute('data-collapsed')).toBe(false),
    );

    fireEvent.click(getCollapseButton(panel));

    [panel, content, actions, icon].forEach((element) =>
      expect(element.hasAttribute('data-collapsed')).toBe(true),
    );
    // Разделитель в свёрнутой панели не рендерится
    expect(panel.querySelector(`.${styles.divider}`)).toBeNull();
    expectNoServiceAttributes(panel);
  });

  it('size="xs" — data-size у корня и data-compact у содержимого и кнопки сворачивания', () => {
    render(<Panel size="xs" />);
    const panel = getPanel();

    expect(panel.dataset['size']).toBe('xs');
    expect(getByCls(panel, styles.content).hasAttribute('data-compact')).toBe(
      true,
    );
    expect(getCollapseButton(panel).hasAttribute('data-compact')).toBe(true);
  });

  it('size="m" — без компактного режима', () => {
    render(<Panel size="m" />);
    const panel = getPanel();

    expect(panel.dataset['size']).toBe('m');
    expect(getByCls(panel, styles.content).hasAttribute('data-compact')).toBe(
      false,
    );
    expect(getCollapseButton(panel).hasAttribute('data-compact')).toBe(false);
  });
});

describe('MassActionsButton: классы модуля и устаревший buttonStyles', () => {
  it('Button: класс модуля рядом с className потребителя, без data-has-dropdown', () => {
    render(
      <MassActionsButton
        type="button"
        text="Экспорт"
        showLabel
        className="custom"
      />,
    );
    const button = getElementByText('Экспорт');

    expect(button.classList.contains(styles.button)).toBe(true);
    expect(button.classList.contains(styles.linkButton)).toBe(false);
    expect(button.classList.contains('custom')).toBe(true);
    expect(button.hasAttribute('data-has-dropdown')).toBe(false);
    expectNoServiceAttributes(button);
  });

  it('LinkButton: класс отступов и className потребителя', () => {
    render(<MassActionsButton text="Ссылка" showLabel className="custom" />);
    const link = getElementByText('Ссылка');

    expect(link.classList.contains(styles.button)).toBe(true);
    expect(link.classList.contains(styles.linkButton)).toBe(true);
    expect(link.classList.contains('custom')).toBe(true);
    expectNoServiceAttributes(link);
  });

  it('с dropdown ставит data-has-dropdown', () => {
    render(
      <MassActionsButton
        type="button"
        text="Действия"
        showLabel
        dropdown={{ items: [{ value: 'a', label: 'Пункт' }] }}
      />,
    );

    expect(getElementByText('Действия').dataset['hasDropdown']).toBe('true');
  });

  it('style потребителя доходит до кнопки', () => {
    render(
      <MassActionsButton
        type="button"
        text="Экспорт"
        showLabel
        style={{ zIndex: 3 }}
      />,
    );

    expect(getElementByText('Экспорт').style.zIndex).toBe('3');
  });

  it.each([
    ['объект', { minWidth: '260px' }],
    ['строка', 'min-width: 260px;'],
    [
      'css``',
      css`
        min-width: 260px;
      `,
    ],
  ])(
    'buttonStyles (%s) применяется к Button и LinkButton',
    (_, buttonStyles) => {
      render(
        <>
          <MassActionsButton
            type="button"
            text="Кнопка"
            showLabel
            buttonStyles={buttonStyles}
          />
          <MassActionsButton
            text="Ссылка"
            showLabel
            buttonStyles={buttonStyles}
          />
        </>,
      );

      expect(getComputedStyle(getElementByText('Кнопка')).minWidth).toBe(
        '260px',
      );
      expect(getComputedStyle(getElementByText('Ссылка')).minWidth).toBe(
        '260px',
      );
    },
  );
});
