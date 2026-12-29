import { readFileSync } from 'node:fs';
import { join } from 'node:path';

import { cleanup, render, screen } from '@testing-library/react';
import React from 'react';
import { afterEach, beforeAll, describe, expect, it, vi } from 'vitest';

import { FiltersActionsFiltersButtonWithPopover } from '../FiltersButtonWithPopover';
import { FILTERS_POPOVER_SIZE } from '../FiltersButtonWithPopover.constants';
import styles from '../FiltersButtonWithPopover.module.css';
import { getFiltersPopoverResizable } from '../FiltersButtonWithPopover.utils';

// Popover из Plasma читает matchMedia, которого нет в jsdom.
beforeAll(() => {
  Object.defineProperty(window, 'matchMedia', {
    configurable: true,
    value: vi.fn().mockImplementation((query: string) => ({
      matches: false,
      media: query,
      onchange: null,
      addListener: vi.fn(),
      removeListener: vi.fn(),
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      dispatchEvent: vi.fn(),
    })),
  });
});

afterEach(() => cleanup());

const setInnerHeight = (height: number) => {
  Object.defineProperty(window, 'innerHeight', {
    configurable: true,
    value: height,
  });
};

describe('getFiltersPopoverResizable', () => {
  it('false выключает ресайз', () => {
    expect(getFiltersPopoverResizable(false)).toBe(false);
  });

  it('без пропа и с true даёт размеры по умолчанию', () => {
    [undefined, true].forEach((value) => {
      expect(getFiltersPopoverResizable(value)).toMatchObject({
        minWidth: FILTERS_POPOVER_SIZE.minWidth,
        maxWidth: FILTERS_POPOVER_SIZE.maxWidth,
        minHeight: FILTERS_POPOVER_SIZE.minHeight,
        defaultSize: {
          width: FILTERS_POPOVER_SIZE.defaultWidth,
          height: FILTERS_POPOVER_SIZE.defaultHeight,
        },
      });
    });
  });

  it('свой maxWidth больше 700 сохраняется, остальное берётся по умолчанию', () => {
    expect(getFiltersPopoverResizable({ maxWidth: 1000 })).toMatchObject({
      maxWidth: 1000,
      minWidth: FILTERS_POPOVER_SIZE.minWidth,
    });
  });

  it('maxHeight считается от текущей высоты окна, а не от высоты при загрузке', () => {
    setInnerHeight(1000);
    expect(getFiltersPopoverResizable(true)).toMatchObject({ maxHeight: 800 });

    setInnerHeight(500);
    expect(getFiltersPopoverResizable(true)).toMatchObject({ maxHeight: 400 });
  });
});

describe('FiltersActionsFiltersButtonWithPopover: границы карточки', () => {
  const renderOpened = (
    props: Partial<
      React.ComponentProps<typeof FiltersActionsFiltersButtonWithPopover>
    > = {},
  ) =>
    render(
      <FiltersActionsFiltersButtonWithPopover
        title="Фильтры"
        content={<div>контент</div>}
        state={[true, () => {}]}
        {...props}
        popoverProps={{
          ...props.popoverProps,
          usePortal: false,
          animated: false,
        }}
      />,
    );

  // Заголовок → блок текста → верх шапки → шапка → карточка.
  const getCard = () =>
    screen.getByText('Фильтры').parentElement?.parentElement?.parentElement
      ?.parentElement as HTMLElement;

  // Стили модуля в jsdom не применяются: проверяется атрибут варианта, а
  // значения границ — по исходнику CSS
  it('с ресайзом у карточки нет своих min/max размеров', () => {
    renderOpened({ popoverProps: { resizable: { maxWidth: 1000 } } });

    const card = getCard();
    expect(card.classList.contains(styles.contentContainer)).toBe(true);
    expect(card.dataset['resizable']).toBe('true');
  });

  it('без ресайза карточку ограничивает CSS', () => {
    renderOpened({ popoverProps: { resizable: false } });

    expect(getCard().dataset['resizable']).toBe('false');
  });

  it('границы без ресайза в CSS совпадают с FILTERS_POPOVER_SIZE', () => {
    // Импорт модуля в тестах подменён, поэтому исходник читается с диска
    const cssSource = readFileSync(
      join(import.meta.dirname, '../FiltersButtonWithPopover.module.css'),
      'utf8',
    ).replace(/\/\*[\s\S]*?\*\//g, '');
    const block = /:where\(\[data-resizable='false'\]\)\s*\{([^}]*)\}/.exec(
      cssSource,
    )?.[1];
    if (!block) throw new Error('Нет правила карточки без ресайза');

    expect(block).toContain(`min-width: ${FILTERS_POPOVER_SIZE.minWidth}px;`);
    expect(block).toContain(`max-width: ${FILTERS_POPOVER_SIZE.maxWidth}px;`);
    expect(block).toContain(
      `max-height: ${FILTERS_POPOVER_SIZE.maxHeightViewportRatio * 100}dvh;`,
    );
  });

  it('поиск добавляет зазор под заголовком и кнопкой закрытия', () => {
    const { rerender } = renderOpened();

    const headerText = screen.getByText('Фильтры').parentElement;
    const closeButton = screen.getByRole('button', { name: 'Закрыть' });
    expect(headerText?.classList.contains(styles.headerText)).toBe(true);
    expect(headerText?.hasAttribute('data-searchable')).toBe(false);
    expect(closeButton.classList.contains(styles.closeButtonSearchable)).toBe(
      false,
    );
    // Отступ раньше задавался инлайн-стилем, теперь — классом
    expect(closeButton.style.marginBottom).toBe('');

    rerender(
      <FiltersActionsFiltersButtonWithPopover
        title="Фильтры"
        content={<div>контент</div>}
        state={[true, () => {}]}
        searchable
        popoverProps={{ usePortal: false, animated: false }}
      />,
    );
    expect(headerText?.hasAttribute('data-searchable')).toBe(true);
    expect(closeButton.classList.contains(styles.closeButtonSearchable)).toBe(
      true,
    );
  });

  it('класс модуля Popover склеивается с className из popoverProps', () => {
    const { container } = renderOpened({
      popoverProps: { className: 'custom-popover' },
    });

    const popoverRoots = container.querySelectorAll(`.${styles.popover}`);
    expect(popoverRoots.length).toBeGreaterThan(0);
    popoverRoots.forEach((element) =>
      expect(element.classList.contains('custom-popover')).toBe(true),
    );
    expect(
      container.querySelector(`.${styles.popover} .popover-root`),
    ).not.toBeNull();
  });

  it('части поповера получают классы модуля, футер — только если передан', () => {
    const { container, rerender } = renderOpened();

    expect(getByClass(container, styles.header)).not.toBeNull();
    expect(getByClass(container, styles.headerTop)).not.toBeNull();
    expect(getByClass(container, styles.mainContent)?.textContent).toBe(
      'контент',
    );
    expect(getByClass(container, styles.footer)).toBeNull();

    rerender(
      <FiltersActionsFiltersButtonWithPopover
        title="Фильтры"
        content={<div>контент</div>}
        state={[true, () => {}]}
        footer={<span>футер</span>}
        popoverProps={{ usePortal: false, animated: false }}
      />,
    );
    expect(getByClass(container, styles.footer)?.textContent).toBe('футер');
  });
});

const getByClass = (container: HTMLElement, className: string) =>
  container.querySelector(`.${className}`);
