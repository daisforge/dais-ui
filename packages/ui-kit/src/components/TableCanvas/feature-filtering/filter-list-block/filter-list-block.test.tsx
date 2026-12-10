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
import type { ColumnConfig } from '../../types';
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
}: {
  chipPresentation?: 'compact' | 'legacy';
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

describe('Редакторы фильтров TableCanvas', () => {
  it('показывает чип сброса без крестика после фильтров и очищает весь список', () => {
    render(<TableExample />);
    const reset = screen.getByRole('button', { name: 'Сбросить все' });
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
    expect(reset).toHaveProperty('disabled', true);
  });

  it('сохраняет кнопку сброса с крестиком перед фильтрами в legacy', () => {
    render(<TableExample chipPresentation="legacy" />);
    const reset = screen.getByRole('button', { name: 'Сбросить все' });
    const filterList = screen.getByRole('tablist', {
      name: 'Применённые фильтры',
    });

    expect(reset.querySelector('svg')).not.toBeNull();
    expect(
      getComputedStyle(filterList.parentElement ?? filterList).flexDirection,
    ).toBe('row-reverse');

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
