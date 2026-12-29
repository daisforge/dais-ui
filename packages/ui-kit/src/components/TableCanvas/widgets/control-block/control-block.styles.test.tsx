import { readFileSync } from 'node:fs';
import { join } from 'node:path';

import { cleanup, render, screen } from '@testing-library/react';
import React from 'react';
import { css } from 'styled-components';
import { afterEach, describe, expect, it, vi } from 'vitest';

import {
  COLLAPSE_DECOR_DELAY,
  COLLAPSE_DECOR_FADE,
  DURATION,
  HEIGHT_CONTROL_BLOCK,
  TABLE_BORDER_RADIUS,
} from '../../styles';
import { controlBlockClassNames as cls } from './control-block.classnames';
import { CONTROL_BLOCK } from './control-block.constants';
import { ControlBlockButton, StyledDivider } from './control-block-button';
import {
  CenteredItem,
  ControlBlockRightZone,
  ControlBlockSpacer,
  ControlBlockStyled,
  InlineTitleText,
  LefSideStyled,
  RightButtonsContainer,
} from './control-block-parts';
import styles from './ControlBlock.module.css';

vi.mock('../../contexts', async (importOriginal) => ({
  ...(await importOriginal<typeof import('../../contexts')>()),
  useHeaderContext: () => ({ rowSize: 'small' }),
  useRefTableGlobalContainerContext: () => undefined,
}));

afterEach(cleanup);

// styled() отбрасывал $-пропсы; без него они не должны дойти до DOM
const expectNoServiceAttributes = (root: Element) => {
  const attributes = [root, ...Array.from(root.querySelectorAll('*'))].flatMap(
    (element) => element.getAttributeNames(),
  );
  expect(attributes.filter((name) => name.startsWith('$'))).toEqual([]);
};

const BASE_PROPS = {
  $activeView: 'rows',
  $borderTopRounded: false,
  $isVisibleSearching: false,
  $calculatedSearchQuery: '',
  $placeholderSearchBlock: 'Поиск',
  $collapsedTable: false,
} as const;

const renderRoot = (
  props: Partial<React.ComponentProps<typeof ControlBlockStyled>> = {},
) => {
  render(
    <ControlBlockStyled {...BASE_PROPS} data-testid="root" {...props}>
      <div className={cls.searchControlBlock} />
    </ControlBlockStyled>,
  );
  return screen.getByTestId('root');
};

describe('ControlBlockStyled: классы, data-атрибуты и CSS-переменные', () => {
  it('по умолчанию — высота и отступы из констант, без вариантов', () => {
    const root = renderRoot({ className: 'custom' });

    expect(root.classList.contains(styles.root)).toBe(true);
    expect(root.classList.contains('custom')).toBe(true);
    expect(root.style.getPropertyValue('--control-block-height')).toBe(
      `${HEIGHT_CONTROL_BLOCK}px`,
    );
    expect(root.style.getPropertyValue('--control-block-padding-inline')).toBe(
      `${CONTROL_BLOCK.paddingInline}px`,
    );
    expect(root.dataset['view']).toBe('rows');
    ['topRounded', 'collapsed', 'searching', 'searchQuery'].forEach((key) =>
      expect(root.dataset[key]).toBeUndefined(),
    );
    expect(root.style.getPropertyValue('--control-block-search-width')).toBe(
      '',
    );
    expectNoServiceAttributes(root);
  });

  it('пропсы размеров, вида, скругления и свёрнутости', () => {
    const root = renderRoot({
      $activeView: 'cards',
      $borderTopRounded: true,
      $collapsedTable: true,
      $containerHeight: 32,
      $containerPadding: 4,
      style: { zIndex: 2 },
    });

    expect(root.style.getPropertyValue('--control-block-height')).toBe('32px');
    expect(root.style.getPropertyValue('--control-block-padding-inline')).toBe(
      '4px',
    );
    expect(root.style.zIndex).toBe('2');
    expect(root.dataset['view']).toBe('cards');
    expect(root.dataset['topRounded']).toBe('true');
    expect(root.dataset['collapsed']).toBe('true');
  });

  it('поиск без текста — минимальная ширина из компрессии или 250px', () => {
    const root = renderRoot({ $isVisibleSearching: true });
    expect(root.dataset['searching']).toBe('true');
    expect(root.dataset['searchQuery']).toBeUndefined();
    expect(
      root.style.getPropertyValue('--control-block-search-min-width'),
    ).toBe('250px');
    cleanup();

    const compressed = renderRoot({
      $isVisibleSearching: true,
      $searchMinWidth: 210,
    });
    expect(
      compressed.style.getPropertyValue('--control-block-search-min-width'),
    ).toBe('210px');
  });

  it('поиск с текстом — ширина поля по тексту', () => {
    const root = renderRoot({
      $isVisibleSearching: true,
      $calculatedSearchQuery: 'Сверка',
    });

    expect(root.dataset['searchQuery']).toBe('true');
    expect(root.style.getPropertyValue('--control-block-search-width')).toMatch(
      new RegExp(
        `^calc\\([\\d.]+px \\+ ${CONTROL_BLOCK.searching.indent}px\\)$`,
      ),
    );
  });

  it('текст запроса без видимого поиска не меняет ширину', () => {
    const root = renderRoot({ $calculatedSearchQuery: 'Сверка' });
    expect(root.dataset['searchQuery']).toBeUndefined();
    expect(root.style.getPropertyValue('--control-block-search-width')).toBe(
      '',
    );
  });
});

describe('Части блока управления', () => {
  it('левая группа: публичный класс, промежутки — только если заданы', () => {
    const { rerender } = render(<LefSideStyled data-testid="left" />);
    const left = screen.getByTestId('left');
    expect(left.classList.contains(cls.leftControlBlock)).toBe(true);
    expect(left.classList.contains(styles.leftSide)).toBe(true);
    expect(left.dataset['gap']).toBeUndefined();
    expect(left.dataset['paddingRight']).toBeUndefined();

    rerender(<LefSideStyled data-testid="left" $gap={6} $paddingRight={0} />);
    expect(left.dataset['gap']).toBe('true');
    expect(left.dataset['paddingRight']).toBe('true');
    expect(left.style.getPropertyValue('--control-block-left-gap')).toBe('6px');
    expect(
      left.style.getPropertyValue('--control-block-left-padding-right'),
    ).toBe('0px');
    expectNoServiceAttributes(left);
  });

  it('правые кнопки: промежутки CSS-переменными', () => {
    render(
      <RightButtonsContainer data-testid="right" $gap={4} $paddingInline={8} />,
    );
    const right = screen.getByTestId('right');
    expect(right.classList.contains(styles.rightButtons)).toBe(true);
    expect(right.style.getPropertyValue('--control-block-right-gap')).toBe(
      '4px',
    );
    expect(
      right.style.getPropertyValue('--control-block-right-padding-inline'),
    ).toBe('8px');
    expectNoServiceAttributes(right);
  });

  it('заголовок, центрирующая обёртка, правая зона и промежуток', () => {
    const ref = React.createRef<HTMLSpanElement>();
    render(
      <>
        <InlineTitleText ref={ref} $size="xs">
          Реестр
        </InlineTitleText>
        <CenteredItem data-testid="centered" />
        <ControlBlockRightZone data-testid="zone" />
        <div data-testid="spacer-host">
          <ControlBlockSpacer width={12} />
        </div>
      </>,
    );

    expect(ref.current?.classList.contains(styles.inlineTitle)).toBe(true);
    expect(ref.current?.dataset['size']).toBe('xs');
    expect(
      screen.getByTestId('centered').classList.contains(styles.centered),
    ).toBe(true);
    const zone = screen.getByTestId('zone');
    expect(zone.classList.contains(styles.rightSide)).toBe(true);
    expect(zone.classList.contains(cls.rightControlBlock)).toBe(true);
    const spacer = screen.getByTestId('spacer-host').firstElementChild;
    if (!(spacer instanceof HTMLElement)) throw new Error('Нет промежутка');
    expect(spacer.classList.contains(styles.spacer)).toBe(true);
    expect(spacer.style.getPropertyValue('--control-block-spacer-width')).toBe(
      '12px',
    );
  });

  it('разделитель: класс модуля рядом с className', () => {
    const { container } = render(
      <StyledDivider orientation="vertical" length="16px" className="x" />,
    );
    const divider = container.querySelector(`.${styles.divider}`);
    expect(divider?.classList.contains('x')).toBe(true);
  });
});

describe('ControlBlockButton', () => {
  const getButton = (text: string) => {
    const button = screen.getByText(text).closest('button');
    if (!button) throw new Error(`Нет кнопки «${text}»`);
    return button;
  };

  it('класс модуля рядом с className, без data-has-dropdown', () => {
    render(
      <ControlBlockButton index={0} text="Создать" showLabel className="x" />,
    );
    const button = getButton('Создать');
    expect(button.classList.contains(styles.button)).toBe(true);
    expect(button.classList.contains('x')).toBe(true);
    expect(button.hasAttribute('data-has-dropdown')).toBe(false);
    expectNoServiceAttributes(document.body);
  });

  it('с dropdown ставит data-has-dropdown', () => {
    render(
      <ControlBlockButton
        index={0}
        text="Экспорт"
        showLabel
        dropdown={{ items: [{ value: 'csv', label: 'CSV' }] }}
      />,
    );
    expect(getButton('Экспорт').dataset['hasDropdown']).toBe('true');
    expectNoServiceAttributes(document.body);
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
  ])('buttonStyles (%s) по-прежнему применяется', (_, buttonStyles) => {
    render(
      <ControlBlockButton
        index={0}
        text="Кнопка"
        showLabel
        buttonStyles={buttonStyles}
      />,
    );
    expect(getComputedStyle(getButton('Кнопка')).minWidth).toBe('260px');
  });
});

describe('ControlBlock.module.css совпадает с константами', () => {
  const source = readFileSync(
    join(import.meta.dirname, 'ControlBlock.module.css'),
    'utf8',
  ).replace(/\s+/g, ' ');

  it('скругление, длительность и задержки декора кромки', () => {
    expect(source).toContain(
      `border-top-left-radius: ${TABLE_BORDER_RADIUS}px`,
    );
    expect(source).toContain(
      `border-bottom-left-radius: ${TABLE_BORDER_RADIUS}px`,
    );
    expect(source).toContain(
      `all ${DURATION}s ease, border-radius 0s linear 0s, border-bottom-color ${COLLAPSE_DECOR_FADE}s ease 0s;`,
    );
    expect(source).toContain(
      `all ${DURATION}s ease, border-radius 0s linear ${COLLAPSE_DECOR_DELAY}s, border-bottom-color ${COLLAPSE_DECOR_FADE}s ease ${COLLAPSE_DECOR_DELAY}s;`,
    );
  });
});
