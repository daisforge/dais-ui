import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import type { FilterChipEditorProps } from '@ui-kit/components/ListOfFilters';
import React, { useContext, useMemo, useState } from 'react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { HeaderContext, TableResizeObserverProvider } from '../../contexts';
import { PopoverInTable } from '../../feature-overlays/components/PopoverContainer';
import {
  TablePopoverProvider,
  useTablePopover,
} from '../../feature-overlays/context';
import { useTablePopoverState } from '../../feature-overlays/hooks/useTablePopoverState';
import { useFilteredRows } from '../../table-hooks/useFilteredRows';
import type { ColumnConfig, TableConfig } from '../../types';
import { checkIsFilterActive } from '../header-filter-button';
import { getCompactFilterReset } from '../utils';
import { FilterListBlock } from './filter-list-block';

// Для интеграционного сценария рендерим настоящий список без ожидания lazy-чанка.
vi.mock(
  '@ui-kit/layouts/FiltersActions/components/ListOfFilters',
  async () => ({
    TableFiltersActionsListOfFilters: (
      await import('../../../ListOfFilters/ListOfFilters')
    ).ListOfFiltersInternal,
  }),
);

beforeEach(() => {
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
  vi.unstubAllGlobals();
});

type Filters = { city: string; status: string | null; blocked: string };

const cityColumn: ColumnConfig<Filters> = {
  key: 'city',
  name: 'Город',
  filtering: {
    component: 'custom',
    keyInFilterState: 'city',
    customRender: () => <span>Редактор колонки</span>,
  },
};
const columns: ColumnConfig<Filters>[] = [
  cityColumn,
  {
    key: 'status',
    name: 'Статус',
    filtering: {
      component: 'custom',
      keyInFilterState: 'status',
      compareWithClearedValue: (cleared, current) => cleared === current,
      customRender: () => <span>Редактор статуса из колонки</span>,
    },
  },
  {
    key: 'blocked',
    name: 'Закрытый',
    filtering: {
      component: 'custom',
      keyInFilterState: 'blocked',
      customRender: () => <span>Редактор отключённого фильтра</span>,
    },
  },
];
const filtersInfo = {
  city: { label: 'Город', clearedValue: '' },
  status: { label: 'Статус', clearedValue: '' },
  blocked: { label: 'Закрытый', clearedValue: '' },
};

function ColumnTrigger() {
  const { open } = useTablePopover();
  return (
    <button
      type="button"
      onClick={() =>
        open({
          position: { x: 100, y: 100 },
          contentType: 'filter',
          contentData: { columnConfig: cityColumn },
          sourceKey: 'city',
        })
      }
    >
      Открыть фильтр колонки
    </button>
  );
}

const renderStatusEditor = ({ value, onChange }: FilterChipEditorProps) => (
  <>
    <span>{value === null ? 'Значение null' : 'Другое значение'}</span>
    <button type="button" onClick={() => onChange('')}>
      Очистить статус
    </button>
  </>
);

function TableExample({
  chipPresentation,
  chipClassName,
}: {
  chipPresentation?: 'compact' | 'legacy';
  chipClassName?: NonNullable<
    TableConfig<Filters, unknown, string, Filters>['filtering']
  >['chipClassName'];
}) {
  const [filters, setFilters] = useState<Filters>({
    city: 'Москва',
    status: null,
    blocked: 'Значение',
  });
  const popover = useTablePopoverState();
  const header = useContext(HeaderContext);
  const headerContextValue = useMemo(
    () => ({ ...header, filters }),
    [header, filters],
  );
  return (
    <TablePopoverProvider value={popover}>
      <TableResizeObserverProvider element={null}>
        <HeaderContext.Provider value={headerContextValue}>
          <ColumnTrigger />
          <PopoverInTable />
          <FilterListBlock
            isOpened
            activeView="rows"
            columnConfig={columns}
            tableConfig={{
              filtering: {
                state: [filters, setFilters],
                filtersInfo,
                chipPresentation,
                chipClassName,
                chipOptions: {
                  status: {
                    renderLabel: () => 'Текущий статус',
                    editor: renderStatusEditor,
                  },
                  blocked: { editor: false },
                },
              },
            }}
            headerContextValue={undefined}
            $borderLeftTopRadiusRounded={false}
            $borderRightTopRadiusRounded={false}
          />
          <div aria-label="Открытый редактор">{popover.state.contentType}</div>
        </HeaderContext.Provider>
      </TableResizeObserverProvider>
    </TablePopoverProvider>
  );
}

type CityRow = { city: string };
type CityFilters = { city: string[] | undefined };

const cityRows: CityRow[] = [{ city: 'Москва' }, { city: 'Казань' }];
const getCitySelectionColumn = (
  clearToUndefined: boolean,
): ColumnConfig<CityRow> => ({
  key: 'city',
  name: 'Город',
  filtering: {
    component: 'select',
    keyInFilterState: 'city',
    valueInRow: (row) => row.city,
    filter: {
      typeOfValue: 'multiple',
      filteringType: clearToUndefined
        ? (cities, city) => !cities || cities.includes(city)
        : (cities, city) => !cities.length || cities.includes(city),
    },
    selectOptions: {
      type: 'constant',
      options: cityRows.map(({ city }) => ({ text: city, value: city })),
    },
  },
});

const citySelectionColumns = [getCitySelectionColumn(false)] as const;
const citySelectionColumnsWithExplicitReset = [
  getCitySelectionColumn(true),
] as const;

function TableWithCitySelection({
  clearedValue,
  clearToUndefined = false,
}: {
  clearedValue?: string[];
  clearToUndefined?: boolean;
}) {
  const state = useState<CityFilters>({ city: ['Москва'] });
  const [filters] = state;
  const popover = useTablePopoverState();
  const header = useContext(HeaderContext);
  const headerContextValue = useMemo(
    () => ({ ...header, filters, rowSize: 'small' as const }),
    [header, filters],
  );
  const tableConfig: TableConfig<CityRow, unknown, string, CityFilters> = {
    filtering: {
      state,
      filtersInfo:
        clearedValue || clearToUndefined
          ? { city: { label: 'Город', clearedValue } }
          : undefined,
    },
  };
  const columnConfig = clearToUndefined
    ? citySelectionColumnsWithExplicitReset
    : citySelectionColumns;
  const [cityColumn] = columnConfig;
  const { filteredRows, filtersAreVisible } = useFilteredRows({
    rows: cityRows,
    columnConfig,
    tableConfig,
    infinityScrollActiveInConfig: false,
    paginationActiveInConfig: false,
    searchingActiveInConfig: false,
    isManualSearching: false,
  });

  return (
    <TablePopoverProvider value={popover}>
      <TableResizeObserverProvider element={null}>
        <HeaderContext.Provider value={headerContextValue}>
          <FilterListBlock
            isOpened={filtersAreVisible}
            activeView="rows"
            columnConfig={columnConfig}
            tableConfig={tableConfig}
            headerContextValue={undefined}
            $borderLeftTopRadiusRounded={false}
            $borderRightTopRadiusRounded={false}
          />
          <output aria-label="Индикатор фильтра">
            {String(
              checkIsFilterActive(
                cityColumn,
                filters,
                undefined,
                getCompactFilterReset(
                  'city',
                  cityColumn,
                  tableConfig.filtering,
                ),
              ),
            )}
          </output>
          <output aria-label="Строки таблицы">
            {filteredRows.map(({ city }) => city).join(', ')}
          </output>
        </HeaderContext.Provider>
      </TableResizeObserverProvider>
    </TablePopoverProvider>
  );
}

describe('Редакторы фильтров TableCanvas', () => {
  it.each([
    { clearedValue: undefined, rowsAfterClear: 'Москва, Казань' },
    { clearedValue: ['Казань'], rowsAfterClear: 'Казань' },
  ])(
    'снимает последнюю отметку из чипа с clearedValue=$clearedValue',
    async ({ clearedValue, rowsAfterClear }) => {
      render(<TableWithCitySelection clearedValue={clearedValue} />);
      const rows = screen.getByLabelText('Строки таблицы');
      expect(rows.textContent).toBe('Москва');

      fireEvent.click(screen.getByRole('button', { name: 'Москва' }));
      fireEvent.click(await screen.findByRole('option', { name: 'Москва' }));

      expect(rows.textContent).toBe(rowsAfterClear);
      expect(screen.queryByRole('option', { name: 'Москва' })).toBeNull();
      expect(screen.queryByRole('button', { name: 'Москва' })).toBeNull();
    },
  );

  it.each([
    { clearedValue: undefined, rowsAfterClear: 'Москва, Казань' },
    { clearedValue: ['Казань'], rowsAfterClear: 'Казань' },
  ])(
    'очищает множественный фильтр крестиком с clearedValue=$clearedValue',
    ({ clearedValue, rowsAfterClear }) => {
      render(<TableWithCitySelection clearedValue={clearedValue} />);
      const rows = screen.getByLabelText('Строки таблицы');
      expect(rows.textContent).toBe('Москва');

      fireEvent.click(
        screen.getByRole('button', { name: 'Сбросить фильтр «Москва»' }),
      );

      expect(rows.textContent).toBe(rowsAfterClear);
      expect(screen.getByLabelText('Индикатор фильтра').textContent).toBe(
        'false',
      );
      expect(screen.queryByRole('button', { name: 'Москва' })).toBeNull();
    },
  );

  it.each(['крестиком', 'снятием последней галочки'])(
    'сохраняет явно заданный undefined при сбросе %s',
    async (action) => {
      render(<TableWithCitySelection clearToUndefined />);
      expect(screen.getByLabelText('Индикатор фильтра').textContent).toBe(
        'true',
      );

      if (action === 'крестиком') {
        fireEvent.click(
          screen.getByRole('button', { name: 'Сбросить фильтр «Москва»' }),
        );
      } else {
        fireEvent.click(screen.getByRole('button', { name: 'Москва' }));
        fireEvent.click(await screen.findByRole('option', { name: 'Москва' }));
      }

      expect(screen.getByLabelText('Строки таблицы').textContent).toBe(
        'Москва, Казань',
      );
      expect(screen.getByLabelText('Индикатор фильтра').textContent).toBe(
        'false',
      );
      expect(screen.queryByRole('button', { name: 'Москва' })).toBeNull();
    },
  );

  it('передаёт filtering.chipClassName в чипы списка', () => {
    render(
      <TableExample
        chipClassName={(entry) =>
          'groupId' in entry && entry.groupId === 'city'
            ? 'city-chip'
            : undefined
        }
      />,
    );

    const chipOf = (name: string) =>
      screen
        .getByRole('button', { name: `Сбросить фильтр «${name}»` })
        .closest('.list-of-filters__chip');
    expect(chipOf('Москва')?.classList).toContain('city-chip');
    expect(chipOf('Значение')?.classList).not.toContain('city-chip');
  });

  it('показывает чип сброса без крестика после фильтров и очищает весь список', () => {
    render(<TableExample />);
    const reset = screen.getByRole('button', { name: 'Сбросить фильтры' });
    const lastFilter = screen.getByRole('button', {
      name: 'Сбросить фильтр «Значение»',
    });

    expect(lastFilter.compareDocumentPosition(reset)).toBe(
      Node.DOCUMENT_POSITION_FOLLOWING,
    );
    expect(reset.querySelector('svg')).toBeNull();

    fireEvent.click(reset);

    expect(
      screen.queryAllByRole('button', { name: /Сбросить фильтр/ }),
    ).toHaveLength(0);
    expect(
      screen.queryByRole('button', { name: 'Сбросить фильтры' }),
    ).toBeNull();
  });

  it('убирает общий сброс, когда остаётся один активный чип', () => {
    render(<TableExample />);
    fireEvent.click(
      screen.getByRole('button', { name: 'Сбросить фильтр «Значение»' }),
    );
    expect(
      screen.getByRole('button', { name: 'Сбросить фильтры' }),
    ).toBeDefined();

    fireEvent.click(
      screen.getByRole('button', { name: 'Сбросить фильтр «Текущий статус»' }),
    );
    expect(screen.getByRole('button', { name: 'Москва' })).toBeDefined();
    expect(
      screen.queryByRole('button', { name: 'Сбросить фильтры' }),
    ).toBeNull();
  });

  it('сохраняет кнопку сброса с крестиком перед фильтрами в legacy', () => {
    render(<TableExample chipPresentation="legacy" />);
    const reset = screen.getByRole('button', { name: 'Сбросить все' });
    const filterList = screen.getByRole('tablist', {
      name: 'Применённые фильтры',
    });

    expect(reset.querySelector('svg')).not.toBeNull();
    // Порядок задаёт CSS-модуль ListOfFilters (row-reverse без data-compact);
    // в jsdom модули не применяются, поэтому проверяется вариант контейнера
    const container = filterList.closest<HTMLElement>(
      '.list-of-filters__container',
    );
    expect(container).not.toBeNull();
    expect(container?.dataset['compact']).toBeUndefined();

    fireEvent.click(reset);

    expect(screen.queryByText('Москва')).toBeNull();
    expect(reset).toHaveProperty('disabled', true);
  });

  it('заменяет открытый редактор колонки переопределённым чипом и обратно', async () => {
    render(<TableExample />);
    const chip = await screen.findByRole('button', { name: 'Текущий статус' });
    const header = screen.getByRole('button', {
      name: 'Открыть фильтр колонки',
    });

    expect(screen.getByText('Значение', { exact: true })).toBeDefined();
    expect(screen.queryByRole('button', { name: 'Значение' })).toBeNull();
    expect(
      screen.getByRole('button', { name: 'Сбросить фильтр «Значение»' }),
    ).toBeDefined();

    fireEvent.click(header);
    await screen.findByText('Редактор колонки');
    fireEvent.click(chip);
    const dialog = await screen.findByRole('group', {
      name: 'Редактор фильтра',
    });
    expect(dialog.textContent).toContain('Значение null');
    expect(screen.queryByText('Редактор колонки')).toBeNull();
    expect(screen.queryByText('Редактор статуса из колонки')).toBeNull();

    fireEvent.click(header);
    await screen.findByText('Редактор колонки');
    await waitFor(() => {
      expect(
        screen.queryByRole('group', { name: 'Редактор фильтра' }),
      ).toBeNull();
    });
  });

  it('освобождает состояние редактора при исчезновении чипа без keepEditorOnEmpty', async () => {
    render(<TableExample />);
    fireEvent.click(
      await screen.findByRole('button', { name: 'Текущий статус' }),
    );
    fireEvent.click(
      await screen.findByRole('button', { name: 'Очистить статус' }),
    );

    await waitFor(() => {
      expect(
        screen.queryByRole('button', { name: 'Текущий статус' }),
      ).toBeNull();
      expect(
        screen.queryByRole('group', { name: 'Редактор фильтра' }),
      ).toBeNull();
      expect(screen.getByLabelText('Открытый редактор').textContent).toBe('');
    });
  });
});
