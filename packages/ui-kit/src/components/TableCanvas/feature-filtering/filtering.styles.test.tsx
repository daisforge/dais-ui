import { readFileSync } from 'node:fs';
import { join } from 'node:path';

import {
  cleanup,
  fireEvent,
  render,
  renderHook,
  screen,
} from '@testing-library/react';
import { bodyM, bodyS, bodyXS } from '@ui-kit/tokens';
import type { ReactElement } from 'react';
import { afterEach, describe, expect, it, vi } from 'vitest';

import {
  HeaderContext,
  type HeaderContextValueTypeInstance,
} from '../contexts';
import type { SIZE } from '../styles';
import type { ColumnConfig, ObjectForExtending } from '../types';
import comboboxStyles from './combobox/combobox.module.css';
import type { FiltersVariables } from './filtering.type';
import { FilterComponentInPopover } from './header-filter-button/filter-component-in-popover';
import type { FilterComponentInPopoverProps } from './header-filter-button/types';
import {
  SELECT_ALL_FONT_SIZE,
  useFilterRenderer,
} from './hooks/use-filter-renderer';
import rendererStyles from './hooks/use-filter-renderer.module.css';
import { SidebarFilters } from './sidebar-filter-block/SidebarFilter';
import { tableSidebarFilterBlockClassNames } from './sidebar-filter-block/SideBarFilter.classnames';
import sidebarStyles from './sidebar-filter-block/SidebarFilter.module.css';
import { ConfirmOrReset } from './sidebar-filter-block/SidebarFilterReset';

afterEach(cleanup);

type Row = { city: string };
type Props = FilterComponentInPopoverProps<
  ObjectForExtending,
  ColumnConfig<Row>
>;

const selectColumn = (
  typeOfValue: 'single' | 'multiple',
): ColumnConfig<Row> => ({
  key: 'city',
  name: 'Город',
  filtering: {
    component: 'select',
    keyInFilterState: 'city',
    filter: { typeOfValue },
    selectOptions: {
      type: 'constant',
      options: [
        { text: 'Москва', value: 'msk' },
        { text: 'Казань', value: 'kzn' },
      ],
    },
  },
});

const inputColumn: ColumnConfig<Row> = {
  key: 'city',
  name: 'Город',
  filtering: {
    component: 'input',
    keyInFilterState: 'city',
    filter: 'includes',
  },
};

const props = (columnConfig: ColumnConfig<Row>, rowSize: SIZE): Props => ({
  columnConfig,
  popoverIsOpen: true,
  setPopoverIsOpen: vi.fn(),
  tabIndex: 0,
  // Для разметки фильтра нужны только фильтры, их сеттер и размер строк
  headerContextState: {
    filters: {},
    setFilters: vi.fn(),
    rowSize,
  } as unknown as HeaderContextValueTypeInstance<ObjectForExtending> &
    FiltersVariables,
});

const readCss = (path: string) =>
  readFileSync(join(import.meta.dirname, path), 'utf8').replace(
    /\/\*[\s\S]*?\*\//g,
    '',
  );

describe('Фильтр в поповере шапки', () => {
  it('список: класс модуля и размер строк — data-size, ширина поиска — переменная', () => {
    render(
      <FilterComponentInPopover
        {...props(selectColumn('multiple'), 'small')}
      />,
    );
    const list = screen
      .getByRole('listbox')
      .closest(`.${comboboxStyles.filterList}`);
    if (!(list instanceof HTMLElement)) throw new Error('Нет списка фильтра');
    expect(list.dataset['size']).toBe('small');
    expect(list.style.getPropertyValue('--table-filter-search-width')).toBe('');

    const input = screen.getByRole('textbox');
    // В jsdom раскладки нет: вычисленную ширину подменяем только на время ввода
    const computed = vi
      .spyOn(window, 'getComputedStyle')
      // Тесту нужна только ширина, остальные поля объявления не читаются
      .mockReturnValue({ width: '236px' } as CSSStyleDeclaration);
    fireEvent.input(input, { target: { value: 'Мос' } });
    computed.mockRestore();
    expect(list.style.getPropertyValue('--table-filter-search-width')).toBe(
      '236px',
    );
  });

  it('текстовый фильтр: поле поиска с модификатором размера', () => {
    const { container } = render(
      <FilterComponentInPopover {...props(inputColumn, 'big')} />,
    );
    const root = container.firstElementChild;
    expect(root?.classList.contains(comboboxStyles.searchTextfield)).toBe(true);
    expect(root?.classList.contains(comboboxStyles.freeTextFilter)).toBe(true);
    expect(root?.classList.contains(comboboxStyles.big)).toBe(true);
    expect(root?.getAttributeNames().some((n) => n.startsWith('$'))).toBe(
      false,
    );
  });
});

describe('«Выбрать всё» в фильтрах правой панели', () => {
  const renderSelectAll = (rowSize: SIZE) => {
    const { result } = renderHook(() =>
      useFilterRenderer<ObjectForExtending, Row, unknown>(),
    );
    // «Выбрать всё» живёт в beforeList выпадающего списка: рендерим его отдельно,
    // не открывая Combobox
    const combobox = result.current.renderFilter(
      props(selectColumn('multiple'), rowSize),
    ) as ReactElement<{ beforeList: ReactElement }>;
    return render(combobox.props.beforeList);
  };

  it.each(['small', 'medium', 'big'] as const)(
    '%s: классы модуля и размер шрифта переменной',
    (rowSize) => {
      renderSelectAll(rowSize);
      const root = screen
        .getByRole('checkbox')
        .closest(`.${rendererStyles.selectAll}`);
      if (!(root instanceof HTMLElement)) throw new Error('Нет «Выбрать всё»');
      expect(root.classList.contains(rendererStyles[rowSize])).toBe(true);
      expect(
        root.style.getPropertyValue('--table-filter-select-all-font-size'),
      ).toBe(SELECT_ALL_FONT_SIZE[rowSize]);
      expect(root.getAttributeNames().some((n) => n.startsWith('$'))).toBe(
        false,
      );
    },
  );

  it('размер шрифта — токены типографики, как в sc-версии', () => {
    expect(SELECT_ALL_FONT_SIZE).toEqual({
      small: bodyXS.fontSize,
      medium: bodyS.fontSize,
      big: bodyM.fontSize,
    });
  });
});

describe('Блок фильтров правой панели', () => {
  const renderSidebar = () =>
    render(
      <HeaderContext.Provider
        value={
          // Блоку нужны только фильтры, их сеттер и размер строк
          {
            filters: { city: '' },
            setFilters: vi.fn(),
            clearedFiltersValue: { city: '' },
            rowSize: 'medium',
          } as unknown as HeaderContextValueTypeInstance<ObjectForExtending>
        }
      >
        <SidebarFilters
          columnConfig={[inputColumn]}
          tableConfig={{
            filtering: {
              state: [{ city: '' }, vi.fn()],
              filtersInfo: { city: { label: 'Город', clearedValue: '' } },
            },
          }}
        />
      </HeaderContext.Provider>,
    );

  it('поиск без совпадений помечает список data-empty-search', () => {
    const { container } = renderSidebar();
    const root = container.firstElementChild;
    expect(root?.classList.contains(sidebarStyles.container)).toBe(true);
    const filters = container.querySelector(`.${sidebarStyles.filters}`);
    if (!(filters instanceof HTMLElement)) throw new Error('Нет списка');
    expect(filters.hasAttribute('data-empty-search')).toBe(false);

    fireEvent.change(screen.getByPlaceholderText('Поиск по фильтрам'), {
      target: { value: 'нет такого' },
    });
    expect(filters.dataset['emptySearch']).toBe('');
  });

  it('кнопки «Очистить / Отменить / Применить» получают классы модуля', () => {
    render(
      <ConfirmOrReset
        clear={vi.fn()}
        apply={vi.fn()}
        reset={vi.fn()}
        isDirty={false}
      />,
    );
    const right = screen
      .getByText('Применить')
      .closest(`.${sidebarStyles.confirmOrResetRight}`);
    expect(right).not.toBeNull();
    expect(
      right?.parentElement?.classList.contains(sidebarStyles.confirmOrReset),
    ).toBe(true);
    expect(right?.parentElement?.contains(screen.getByText('Очистить'))).toBe(
      true,
    );
  });

  it('публичные классы в CSS совпадают с tableSidebarFilterBlockClassNames', () => {
    const sidebarCss = readCss('sidebar-filter-block/SidebarFilter.module.css');
    expect(sidebarCss).toContain(
      `:global(.${tableSidebarFilterBlockClassNames.tableSidebarFilterSearchBlock})`,
    );
    expect(sidebarCss).toContain(
      `:global(.${tableSidebarFilterBlockClassNames.tableSidebarFilterItem})`,
    );
  });
});
