import { createDebugLogger } from '@ui-kit/shared/utils/debug';
import { mCls } from '@ui-kit/utils';
import React, { CSSProperties, useState } from 'react';

import { SIZE } from '../../styles';
import { getTableDropdownConfig } from '../../styles/dropdown-sizes';
import type { ColumnConfig, ObjectForExtending } from '../../types';
import type { Option } from '../../types/additional.type';
import { ComboboxX } from '../combobox';
import styles from '../combobox/combobox.module.css';
import { StyledSearchBlockFilter } from '../combobox/styled';
import type { TableFilterListControls } from '../filtering.type';
import { RenderSlot } from '../render-slot';
import { useFocusSearchInput } from '../use-focus-search-input';
import { getFilterColumnKey, inputStopPropagation } from '../utils';
import { FilterComponentInPopoverProps } from './types';

const PFX = '[FilterComponentInPopover]';
// Диагностика: общий флаг фильтра window.__TABLE_CANVAS_FILTER_DEBUG__ = true.
const filterDebug = createDebugLogger('TABLE_CANVAS_FILTER');

type CssVariables = Record<`--${string}`, string>;

function HeaderFilterList({
  size,
  children,
}: React.PropsWithChildren<{ size: SIZE }>) {
  const [searchWidth, setSearchWidth] = useState<string>();
  // Ширины по размеру — в модуле, измеренная ширина непрерывна — переменная
  const cssVariables: CssVariables = searchWidth
    ? { '--table-filter-search-width': searchWidth }
    : {};
  const style: CSSProperties = { ...cssVariables };
  return (
    <div
      className={styles.filterList}
      data-size={size}
      style={style}
      onInputCapture={(event) => {
        if (
          searchWidth === undefined &&
          event.target instanceof Element &&
          event.target.closest('[data-table-filter-search]')
        ) {
          // Измеряем до фильтрации, пока длинные подписи ещё участвуют в вёрстке.
          setSearchWidth(getComputedStyle(event.currentTarget).width);
        }
      }}
    >
      {children}
    </div>
  );
}

/**
 * Инпут текстового фильтра. Вынесен в отдельный компонент, чтобы использовать
 * useFocusSearchInput (хук нельзя вызывать после ранних return в основном компоненте).
 */
const FreeTextFilterInput = ({
  size,
  rowSize,
  value,
  onChange,
}: {
  size: 'xs' | 's';
  /** Ширина поля — по размеру строк: textFilterPopoverWidth без отступов поповера. */
  rowSize: SIZE;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}) => {
  const searchInputRef = useFocusSearchInput();
  return (
    <StyledSearchBlockFilter
      ref={searchInputRef}
      className={mCls(styles.freeTextFilter, styles[rowSize])}
      size={size}
      autoComplete="off"
      value={value}
      onChange={onChange}
      onClick={(e) => {
        e.stopPropagation();
      }}
      onKeyDown={inputStopPropagation}
    />
  );
};

/**
 * Компонент фильтра внутри поповера.
 * Обернут в React.memo для предотвращения ререндеров
 */
const FilterComponentInPopoverInner = <
  FilterStateType extends ObjectForExtending,
  R extends ObjectForExtending,
  SR,
>({
  applyMultiSelection,
  ...props
}: FilterComponentInPopoverProps<FilterStateType, ColumnConfig<R, SR>> & {
  applyMultiSelection?: (value: string[]) => void;
}) => {
  const { columnConfig, popoverIsOpen, setPopoverIsOpen, headerContextState } =
    props;

  const { filters, setFilters, rowSize } = headerContextState;
  filterDebug(PFX, 'Render', { popoverIsOpen, columnConfig, filters });

  const columnConfigFiltering = columnConfig.filtering;
  if (!columnConfigFiltering) {
    return null;
  }
  // нужно, чтобы чистилось внутреннее состояние inputValue у комбобоксаX
  if (!popoverIsOpen) {
    return null;
  }

  if (columnConfigFiltering.component === 'custom') {
    return (
      <RenderSlot
        render={() =>
          columnConfigFiltering.customRender(
            props as FilterComponentInPopoverProps<
              ObjectForExtending,
              ColumnConfig<R, SR>
            >,
          )
        }
      />
    );
  }

  if (columnConfigFiltering.component === 'input') {
    // Используем keyInFilterState если он задан, иначе columnConfig.key
    const valueKeyInFilters = getFilterColumnKey(columnConfig);

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      setFilters?.((prev: FilterStateType) => ({
        ...prev,
        [valueKeyInFilters]: e.target.value,
      }));
    };

    const { searchSize } = getTableDropdownConfig(rowSize);
    return (
      <FreeTextFilterInput
        size={searchSize}
        rowSize={rowSize}
        value={(filters?.[valueKeyInFilters] ?? '') as string}
        onChange={handleInputChange}
      />
    );
  }

  const keyInFilterState = getFilterColumnKey(columnConfig);

  const value = filters?.[keyInFilterState];
  const mode = columnConfigFiltering.filter.typeOfValue;

  const handleSingleChange = (v: string) => {
    filterDebug(PFX, 'handleSingleChange', { v, keyInFilterState });
    setFilters?.((prev: FilterStateType) => ({
      ...prev,
      [keyInFilterState]: v,
    }));
    setPopoverIsOpen(false);
  };

  const handleMultiChange = (v: string[]) => {
    filterDebug(PFX, 'handleMultiChange', { v, keyInFilterState });
    if (applyMultiSelection) {
      applyMultiSelection(v);
      return;
    }
    setFilters?.((prev: FilterStateType) => ({
      ...prev,
      [keyInFilterState]: v,
    }));
  };

  const options = (() => {
    if (columnConfigFiltering.selectOptions.type === 'constant') {
      return columnConfigFiltering.selectOptions.options;
    }
    const keyInHeaderContext = columnConfigFiltering.selectOptions
      .optionsKeyInHeaderContext as unknown as keyof typeof headerContextState;

    if (keyInHeaderContext in headerContextState) {
      const options = headerContextState?.[keyInHeaderContext] ?? [];

      return options as unknown as Option[];
    }

    return [];
  })();
  const { beforeList: BeforeList, afterList: AfterList } =
    columnConfigFiltering;
  // Тип состояния фильтров задаётся приложением. Конфигурация колонки определяет тип значения и слота.
  const slotProps = props as FilterComponentInPopoverProps<
    ObjectForExtending,
    ColumnConfig<R, SR>
  >;
  // В заголовке штатный массовый выбор отделён от поиска и при пустом верхнем слоте.
  const renderBeforeList = (controls: TableFilterListControls) =>
    BeforeList ? <BeforeList {...slotProps} {...controls} /> : null;
  const selection =
    mode === 'single'
      ? { mode, value: value as string, onChange: handleSingleChange }
      : {
          mode,
          value: (value ?? []) as string[],
          onChange: handleMultiChange,
        };

  return (
    <HeaderFilterList key={columnConfig.key} size={rowSize}>
      <ComboboxX
        {...selection}
        size={rowSize}
        listControls={columnConfigFiltering.listControls}
        // Значения передаются приложению в исходном виде, включая числовые ключи.
        options={options as Option[]}
        beforeList={renderBeforeList}
        afterList={AfterList && <AfterList {...slotProps} />}
        listMaxHeight={columnConfigFiltering.listMaxHeight ?? '360px'}
      />
    </HeaderFilterList>
  );
};

/**
 * Мемоизированная версию компонента.
 */
export const FilterComponentInPopover = React.memo(
  FilterComponentInPopoverInner,
) as typeof FilterComponentInPopoverInner;
