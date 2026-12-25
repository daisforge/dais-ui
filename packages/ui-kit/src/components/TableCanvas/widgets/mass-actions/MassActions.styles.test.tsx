import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import React from 'react';
import { css } from 'styled-components';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { MassActionButton } from './MassActionButton';
import { MassActions } from './MassActions';
import styles from './MassActions.module.css';
import type { MassActionButtonProps } from './types';

vi.mock('../../contexts', async (importOriginal) => ({
  ...(await importOriginal<typeof import('../../contexts')>()),
  useLeftSidebar: () => ({ isOpen: false, width: 0 }),
  useRightSidebar: () => ({ isOpen: false, width: 0 }),
  useRefTableContainerContext: () => ({ current: null }),
  useTableResizeObserver: () => {},
  useHeaderContext: () => ({ rowSize: 'small' }),
  useRefTableGlobalContainerContext: () => undefined,
}));

vi.mock(
  '../../feature-select-row/selecting-contexts',
  async (importOriginal) => ({
    ...(await importOriginal<
      typeof import('../../feature-select-row/selecting-contexts')
    >()),
    useSelectingRowContext: () => ({
      selectedRows: new Set([1, 2]),
      selectingRowConfig: { selectingRowsIsActive: true },
    }),
  }),
);

// Счётчик выбранных строк зависит от контекстов таблицы и здесь не нужен
vi.mock('../../feature-select-row/summary-checkbox', () => ({
  SummaryCheckbox: () => <span>Выбрано</span>,
}));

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

const BUTTONS: MassActionButtonProps[] = [
  { type: 'button', text: 'Экспорт', view: 'secondary' },
  { text: 'Ссылка' },
];

const renderPanel = (
  props: Partial<React.ComponentProps<typeof MassActions>>,
) => {
  render(
    <div data-testid="frame">
      <MassActions buttons={BUTTONS} {...props} />
    </div>,
  );
  const panel = screen.getByTestId('frame').firstElementChild;
  if (!(panel instanceof HTMLDivElement)) {
    throw new Error('Панель не отрисована');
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

const getElementByText = (text: string) => {
  const element = screen
    .getAllByText(text)
    .map((node) => node.closest<HTMLElement>('button, a'))
    .find(Boolean);
  if (!element) throw new Error(`Нет кнопки «${text}»`);
  return element;
};

describe('MassActions TableCanvas: классы модуля и состояния', () => {
  it('части получают классы модуля, отступ снизу — CSS-переменной', () => {
    const panel = renderPanel({ bottom: 40 });

    expect(panel.classList.contains(styles.container)).toBe(true);
    expect(panel.style.getPropertyValue('--mass-actions-bottom')).toBe('40px');
    expect(panel.dataset['size']).toBe('s');
    [
      styles.content,
      styles.measurement,
      styles.measurementItem,
      styles.actions,
      styles.visibleItem,
      styles.resetWrapper,
      styles.resetButton,
      styles.divider,
      styles.collapseButton,
      styles.collapseIcon,
    ].forEach((className) => {
      expect(getByCls(panel, className)).toBeTruthy();
    });
    expect(
      getByCls(panel, styles.resetButton).textContent?.includes('Сбросить всё'),
    ).toBe(true);
    expectNoServiceAttributes(panel);
  });

  it('по умолчанию отступ снизу 24px', () => {
    const panel = renderPanel({});
    expect(panel.style.getPropertyValue('--mass-actions-bottom')).toBe('24px');
  });

  it('сворачивание ставит data-collapsed на части панели', () => {
    const panel = renderPanel({});
    const parts = [
      panel,
      getByCls(panel, styles.content),
      getByCls(panel, styles.actions),
      getByCls(panel, styles.collapseIcon),
    ];
    parts.forEach((element) =>
      expect(element.hasAttribute('data-collapsed')).toBe(false),
    );

    const collapseButton = getByCls(panel, styles.collapseButton);
    fireEvent.click(collapseButton);

    parts.forEach((element) =>
      expect(element.hasAttribute('data-collapsed')).toBe(true),
    );
    expectNoServiceAttributes(panel);
  });

  it('size="xs" — data-size у корня и data-compact у содержимого и кнопки', () => {
    const panel = renderPanel({ size: 'xs' });

    expect(panel.dataset['size']).toBe('xs');
    expect(getByCls(panel, styles.content).hasAttribute('data-compact')).toBe(
      true,
    );
    expect(
      getByCls(panel, styles.collapseButton).hasAttribute('data-compact'),
    ).toBe(true);
  });

  it('size="m" — без компактного режима', () => {
    const panel = renderPanel({ size: 'm' });

    expect(getByCls(panel, styles.content).hasAttribute('data-compact')).toBe(
      false,
    );
  });
});

describe('MassActionButton TableCanvas: классы и устаревший buttonStyles', () => {
  it('Button: класс модуля рядом с className, без data-has-dropdown', () => {
    render(
      <MassActionButton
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
    render(<MassActionButton text="Ссылка" showLabel className="custom" />);
    const link = getElementByText('Ссылка');

    expect(link.classList.contains(styles.button)).toBe(true);
    expect(link.classList.contains(styles.linkButton)).toBe(true);
    expect(link.classList.contains('custom')).toBe(true);
    expectNoServiceAttributes(link);
  });

  it('с dropdown ставит data-has-dropdown', () => {
    render(
      <MassActionButton
        type="button"
        text="Действия"
        showLabel
        dropdown={{ items: [{ value: 'a', label: 'Пункт' }] }}
      />,
    );

    expect(getElementByText('Действия').dataset['hasDropdown']).toBe('true');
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
          <MassActionButton
            type="button"
            text="Кнопка"
            showLabel
            buttonStyles={buttonStyles}
          />
          <MassActionButton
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
