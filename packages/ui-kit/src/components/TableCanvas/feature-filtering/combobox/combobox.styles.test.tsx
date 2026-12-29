import { readFileSync } from 'node:fs';
import { join } from 'node:path';

import { cleanup, render, screen } from '@testing-library/react';
import { textFieldTokens } from '@ui-kit/components/TextField';
import { css } from 'styled-components';
import { afterEach, describe, expect, it, vi } from 'vitest';

import { FILTER_POPOVER_PADDING } from '../../feature-overlays/constants';
import { getTableDropdownConfig } from '../../styles/dropdown-sizes';
import { ComboboxX } from './combobox';
import styles from './combobox.module.css';
import { LIST_DEFAULT_MAX_HEIGHT, LIST_ITEM_MIN_HEIGHT } from './constants';
import {
  StyledList,
  StyledListItem,
  StyledSearchBlockFilter,
  StyledTotalListItemContainer,
} from './styled';

afterEach(cleanup);

// Импорт модуля в тестах подменён, поэтому исходник читается с диска
const moduleCss = readFileSync(
  join(import.meta.dirname, 'combobox.module.css'),
  'utf8',
).replace(/\/\*[\s\S]*?\*\//g, '');

/** Текст блока от начала селектора до следующего верхнеуровневого правила. */
const section = (selector: string, next: string) => {
  const from = moduleCss.indexOf(selector);
  const to = moduleCss.indexOf(next, from + selector.length);
  if (from === -1 || to === -1) throw new Error(`Нет блока ${selector}`);
  return moduleCss.slice(from, to);
};

/** Объявления вложенного блока по его селектору внутри section. */
const block = (text: string, selector: string) => {
  const from = text.indexOf(`${selector} {`);
  if (from === -1) throw new Error(`Нет блока ${selector}`);
  return text.slice(from, text.indexOf('}', from));
};

const sizes = ['small', 'medium', 'big'] as const;

describe('TableFilterSelect*: публичные обёртки', () => {
  it('TableFilterSelectListItem: класс модуля рядом с className, размер и выбор — data-*', () => {
    render(
      <>
        <StyledListItem className="custom-item">По умолчанию</StyledListItem>
        <StyledListItem $size="small" $selected>
          Выбранный
        </StyledListItem>
      </>,
    );
    const item = screen.getByText('По умолчанию');
    expect(item.tagName).toBe('LI');
    expect(item.classList.contains(styles.listItem)).toBe(true);
    expect(item.classList.contains('custom-item')).toBe(true);
    expect(item.dataset['size']).toBe('medium');
    expect(item.hasAttribute('data-selected')).toBe(false);

    const selected = screen.getByText('Выбранный');
    expect(selected.dataset['size']).toBe('small');
    expect(selected.dataset['selected']).toBe('');
  });

  it('служебные $-пропсы не попадают в DOM', () => {
    render(
      <>
        <StyledListItem $size="big" $selected $css={css``}>
          Пункт
        </StyledListItem>
        <StyledList $maxHeight="100px" aria-label="Список" />
        <StyledTotalListItemContainer $listIsNonEmpty $beforeList>
          Контейнер
        </StyledTotalListItemContainer>
      </>,
    );
    const attributes = [
      screen.getByText('Пункт'),
      screen.getByRole('list', { name: 'Список' }),
      screen.getByText('Контейнер'),
    ].flatMap((el) => el.getAttributeNames());
    expect(attributes.filter((name) => name.startsWith('$'))).toEqual([]);
    expect(
      attributes.filter((name) =>
        /maxheight|selected$|listisnonempty|beforelist/i.test(name),
      ),
    ).toEqual(['data-selected']);
  });

  it('устаревший $css у TableFilterSelectListItem по-прежнему применяется', () => {
    render(
      <StyledListItem
        $css={css`
          font-weight: 600;
        `}
      >
        С $css
      </StyledListItem>,
    );
    expect(getComputedStyle(screen.getByText('С $css')).fontWeight).toBe('600');
  });

  it('as="div" сохраняет класс и data-атрибуты пункта', () => {
    render(
      <StyledListItem as="div" $size="small">
        Как div
      </StyledListItem>,
    );
    const item = screen.getByText('Как div');
    expect(item.tagName).toBe('DIV');
    expect(item.classList.contains(styles.listItem)).toBe(true);
    expect(item.dataset['size']).toBe('small');
  });

  it('TableFilterSelectList: высота из $maxHeight или 360px, style потребителя сохраняется', () => {
    render(
      <>
        <StyledList aria-label="По умолчанию" className="custom-list" />
        <StyledList
          aria-label="Своя высота"
          $maxHeight="128px"
          style={{ color: 'red' }}
        />
      </>,
    );
    const byDefault = screen.getByRole('list', { name: 'По умолчанию' });
    expect(byDefault.classList.contains(styles.list)).toBe(true);
    expect(byDefault.classList.contains('custom-list')).toBe(true);
    expect(
      byDefault.style.getPropertyValue('--table-filter-list-max-height'),
    ).toBe(LIST_DEFAULT_MAX_HEIGHT);

    const custom = screen.getByRole('list', { name: 'Своя высота' });
    expect(
      custom.style.getPropertyValue('--table-filter-list-max-height'),
    ).toBe('128px');
    expect(custom.style.color).toBe('red');
  });

  it('TableFilterSelectTotalListItemContainer: остаётся Box, разделители — data-*', () => {
    render(
      <>
        <StyledTotalListItemContainer $listIsNonEmpty $beforeList={false}>
          С разделителем снизу
        </StyledTotalListItemContainer>
        <StyledTotalListItemContainer
          $listIsNonEmpty={false}
          $beforeList
          className="custom-total"
        >
          С разделителем сверху
        </StyledTotalListItemContainer>
      </>,
    );
    const after = screen.getByText('С разделителем снизу');
    expect(after.classList.contains(styles.totalContainer)).toBe(true);
    expect(after.classList.contains('Box-root')).toBe(true);
    expect(after.dataset['listNonEmpty']).toBe('');
    expect(after.hasAttribute('data-before-list')).toBe(false);

    const before = screen.getByText('С разделителем сверху');
    expect(before.classList.contains('custom-total')).toBe(true);
    expect(before.hasAttribute('data-list-non-empty')).toBe(false);
    expect(before.dataset['beforeList']).toBe('');
  });

  it('TableFilterSelectSearchTextfield: класс модуля на корне рядом с className', () => {
    const { container } = render(
      <StyledSearchBlockFilter className="custom-search" value="" readOnly />,
    );
    const root = container.firstElementChild;
    expect(root?.classList.contains(styles.searchTextfield)).toBe(true);
    expect(root?.classList.contains('custom-search')).toBe(true);
  });
});

describe('TableFilterSelect: разметка панели', () => {
  const options = [
    { text: 'Первый', value: 'a' },
    { text: 'Второй', value: 'b' },
  ];

  it('режим default: панель прокручивается целиком, высота — переменная', () => {
    render(
      <ComboboxX
        mode="multiple"
        value={[]}
        options={options}
        listMaxHeight="200px"
        onChange={vi.fn()}
      />,
    );
    const panel = screen.getByRole('listbox').parentElement;
    expect(panel?.classList.contains(styles.listWithSlots)).toBe(true);
    expect(panel?.hasAttribute('data-pinned')).toBe(false);
    expect(
      panel?.style.getPropertyValue('--table-filter-panel-max-height'),
    ).toBe('200px');
    expect(
      screen.getByText('Выбрать всё').classList.contains(styles.selectAllLabel),
    ).toBe(true);
  });

  it('ширина из пропса width — переменная на корне, без width — unset', () => {
    const { container, rerender } = render(
      <ComboboxX
        mode="single"
        value=""
        options={options}
        width="232px"
        onChange={vi.fn()}
      />,
    );
    const root = container.firstElementChild;
    if (!(root instanceof HTMLElement)) throw new Error('Нет корня');
    expect(root.classList.contains(styles.root)).toBe(true);
    expect(root.classList.contains('Box-root')).toBe(true);
    expect(root.style.getPropertyValue('--table-filter-select-width')).toBe(
      '232px',
    );
    rerender(
      <ComboboxX mode="single" value="" options={options} onChange={vi.fn()} />,
    );
    expect(root.style.getPropertyValue('--table-filter-select-width')).toBe(
      'unset',
    );
  });

  it('режим slots: панель закреплена, без слотов минимальная высота 0', () => {
    render(
      <ComboboxX
        mode="multiple"
        value={[]}
        options={options}
        listControls="slots"
        onChange={vi.fn()}
      />,
    );
    const panel = screen.getByRole('listbox').parentElement;
    expect(panel?.dataset['pinned']).toBe('');
    expect(
      panel?.style.getPropertyValue('--table-filter-panel-min-height'),
    ).toBe('0px');
    const slots = panel?.querySelectorAll(`.${styles.slotBlock}`);
    expect(slots).toHaveLength(2);
  });

  it('пустой список: отступы пункта по размеру — data-size', () => {
    render(
      <ComboboxX
        mode="single"
        value=""
        options={[]}
        size="big"
        onChange={vi.fn()}
      />,
    );
    const empty = screen.getByRole('presentation');
    expect(empty.classList.contains(styles.emptyItem)).toBe(true);
    expect(empty.dataset['size']).toBe('big');
  });
});

describe('combobox.module.css совпадает с TS', () => {
  it('минимальная высота пункта — LIST_ITEM_MIN_HEIGHT', () => {
    const listItem = section('.listItem {', '.searchTextfield');
    sizes.forEach((size) => {
      expect(block(listItem, `&:where([data-size='${size}'])`)).toContain(
        `min-height: ${LIST_ITEM_MIN_HEIGHT[size]}px;`,
      );
    });
  });

  it('ширины списка в шапке — getTableDropdownConfig без отступов поповера', () => {
    const filterList = section('.filterList {', '.freeTextFilter');
    const padding = 2 * FILTER_POPOVER_PADDING;
    sizes.forEach((size) => {
      const { minWidth, maxWidth } = getTableDropdownConfig(size);
      const declarations = block(filterList, `&:where([data-size='${size}'])`);
      expect(declarations).toContain(`min-width: ${minWidth - padding}px;`);
      expect(declarations).toContain(`max-width: ${maxWidth - padding}px;`);
    });
  });

  it('ширина текстового фильтра — textFilterPopoverWidth без отступов поповера', () => {
    const freeText = moduleCss.slice(moduleCss.indexOf('.freeTextFilter'));
    sizes.forEach((size) => {
      const width =
        getTableDropdownConfig(size).textFilterPopoverWidth -
        2 * FILTER_POPOVER_PADDING;
      expect(block(freeText, `&:where(.${size})`)).toContain(
        `width: ${width}px;`,
      );
    });
  });

  it('отступ иконки поиска — переменная textFieldTokens.leftContentMargin', () => {
    expect(moduleCss).toContain(
      `${textFieldTokens.leftContentMargin}: 0 4px 0 0;`,
    );
  });
});
