/* eslint-disable @typescript-eslint/no-empty-object-type */
import type { CanvasNodeTooltipConfig } from '@ui-kit/components/TableGlide';
import { ReactElement, ReactNode } from 'react';

import type {
  CellEditorComboboxProps,
  CellEditorNumberFormatProps,
  CellEditorTextAreaProps,
  ComboboxItemOption,
} from '../feature-edit/types';
import type { TableFilterListControls } from '../feature-filtering/filtering.type';
import { FilterComponentInPopoverProps } from '../feature-filtering/header-filter-button/types';
import { KeyText } from '../feature-key-text/types';
import { ColumnRowsGrouping } from '../feature-rows-grouping/types';
import { SortColumn, SortDirection } from '../feature-sorting/types';
import type {
  CellActiveState,
  CellContent,
  CellHoverState,
  CellInfoGlideInstance,
  CellThemeOverrideResult,
  ContentFormat,
  EditingCellInfoGlideInstance,
  HeaderCellInfoGlideInstance,
  PreviewCellInfoGlideInstance,
} from '../TableGlideInstance/type';
import { HeaderAlignment } from './columns-grouping.type';
import { CtxsType } from './ctxs.type';
import type { ColumnDefaultOmitted } from './glide-type';
import { MergedCellsAlign } from './merged-cells.type';
import { ObjectForExtending } from './utils.type';

export type { SortColumn, SortDirection };

export type HeaderCellInfo<
  R extends ObjectForExtending,
  SR = unknown,
  CustomCtxs extends ObjectForExtending = {},
> = Omit<HeaderCellInfoGlideInstance<R, SR, CustomCtxs>, 'column' | 'ctxs'> & {
  column: ColumnConfig<R, SR, CustomCtxs>;
  ctxs: CtxsType<CustomCtxs>;
};
export type CellInfo<
  R extends ObjectForExtending,
  SR = unknown,
  CustomCtxs extends ObjectForExtending = {},
> = Omit<
  CellInfoGlideInstance<R, SR, CustomCtxs>,
  'column' | 'ctxs' | 'hovered' | 'active'
> & {
  column: ColumnConfig<R, SR, CustomCtxs>;
  ctxs: CtxsType<CustomCtxs>;
  /**
   * Состояние наведения для текущей ячейки, которую рендерит renderCell.
   * `cellHover` равно true только у ячейки под курсором, `rowHover` — у всех ячеек ее строки.
   */
  hovered: CellHoverState;
  /**
   * Состояние активного выделения для текущей ячейки, которую рендерит renderCell.
   * `cellActive` равно true у активной ячейки или диапазона, `rowActive` — у строк с активной ячейкой или диапазоном.
   */
  active: CellActiveState;
};
export type { CellInfo as RenderCellProps };

export type EditingCellInfo<
  R extends ObjectForExtending,
  SR = unknown,
  CustomCtxs extends ObjectForExtending = ObjectForExtending,
> = Omit<EditingCellInfoGlideInstance<R, SR, CustomCtxs>, 'column'> & {
  column: ColumnConfig<R, SR, CustomCtxs>;
};

export type PreviewCellInfo<
  R extends ObjectForExtending,
  SR = unknown,
  CustomCtxs extends ObjectForExtending = ObjectForExtending,
> = Omit<PreviewCellInfoGlideInstance<R, SR, CustomCtxs>, 'column'> & {
  column: ColumnConfig<R, SR, CustomCtxs>;
};

export type Comparator<Row extends ObjectForExtending> = (
  a: Row,
  b: Row,
) => number;

type FilterCb<Mode extends 'multiple' | 'single' | void = 'single'> = (
  filterV: Mode extends 'multiple' ? string[] : string,
  rowValue: string,
) => boolean;

export type RenderSubRowCell<
  SubRowType extends ObjectForExtending,
  SummaryRowType = unknown,
  CustomCtxs extends ObjectForExtending = {},
> = (
  renderCellProps: CellInfo<SubRowType, SummaryRowType, CustomCtxs>,
  lvl: number,
) => CellContent;

export type RenderRowCustomEditCell<
  SubRowType extends ObjectForExtending,
  SummaryRowType = unknown,
  CustomCtxs extends ObjectForExtending = {},
> = (
  renderCellProps: EditingCellInfo<SubRowType, SummaryRowType, CustomCtxs>,
  lvl: number,
  disableLeftOffset: boolean | undefined,
) => ReactNode;

export type SelectOptions = {
  value: string | number;
  text: string | number;
};

export type Editing<RowType extends ObjectForExtending, SummaryRowType> = {
  /**
   * Текст подсказки при включённом emptyCellPlaceholder. Пустая строка отключает подсказку.
   * У inputProps.placeholder и selectProps.placeholder приоритет выше.
   * Кастомный редактор сам читает текст из column.editingCell.placeholder.
   */
  placeholder?: string;
  /**
   * Если `error.value(row) === true`, то у ячейки появляется красная рамка.
   *
   * `tooltip` задаёт тултип при наведении на такую ячейку: строка или конфиг
   * (placement, maxWidth, задержки). Вызывается только при наведении и только
   * для ячейки с ошибкой; вернуть `null`, чтобы тултипа не было. Приоритетнее
   * `cellTooltip` колонки, от `tableConfig.tooltip.enabled` не зависит.
   */
  error?: {
    value: (row: RowType, treeLevel: number) => boolean;
    tooltip?: (
      row: RowType,
      treeLevel: number,
    ) => CanvasNodeTooltipConfig | null;
  };
  editedSuccessfully?: { value: (row: RowType, treeLevel: number) => boolean };
  /**
   * Функция для определения возможности редактирования  ячейки на основе данных строки (приоритетнее, чем rowEditable в tableConfig.editing)
   */
  editable?: ((row: RowType) => boolean) | boolean;
} & (
  | {
      component: 'inputString';
      /**
       * Дополнительные пропсы для компонента TextField в редактировании
       * @example { placeholder: "Введите текст"}
       */
      inputProps?: Partial<
        Omit<
          CellEditorTextAreaProps,
          'value' | 'onChange' | 'onBlur' | 'ref' | 'size'
        >
      >;
    }
  | {
      component: 'inputNumber';
      /**
       * Дополнительные пропсы для компонента NumberFormat в редактировании
       * @example { placeholder: "Введите текст"}
       */
      inputProps?: Partial<
        Omit<
          CellEditorNumberFormatProps,
          'value' | 'onChange' | 'onBlur' | 'ref' | 'size'
        >
      >;
    }
  | {
      component: 'select';
      options: {
        type: 'constant';
        options: SelectOptions[];
      };
      /**
       * Дополнительные пропсы для компонента Combobox в редактировании
       * @example { listMaxHeight: "100px"}
       */
      selectProps?: Partial<
        Omit<
          CellEditorComboboxProps<ComboboxItemOption>,
          'value' | 'onChange' | 'items' | 'ref' | 'size' | 'portal'
        >
      >;
    }
  | {
      component: 'select';

      options: {
        type: 'stateInRowContext';
        /**
         * тип optionsState, который будет в RowContext:
         * ```ts
         * options: {
         * value: string | number;
         * text: string | number;
         * }[];
         * ```
         */
        optionsKeyInRowContext: string;
      };
    }
  | {
      /**
       * Кастомный рендер ячейки редактирования
       */
      component: RenderRowCustomEditCell<RowType, SummaryRowType>;
      /**
       * Показывать шеврон селекта в ячейке (как у `component: 'select'`).
       * Нужен, когда кастомный редактор — селект, например на `CellEditorCombobox`.
       * @default false
       */
      showSelectIcon?: boolean;
    }
);

/**
 * Конфигурация колонки для активации фичи ключ-текст.
 * Настройка как у полноценной колонки.
 */
export type KeyTextColumnConfig<
  Row extends ObjectForExtending,
  SummRow = unknown,
> =
  | ((props: { keyText: KeyText }) => ColumnConfig<Row, SummRow>)
  | ColumnConfig<Row, SummRow>;

/**
 * Управление preview-ячейкой (overlay при двойном клике на readonly-ячейку).
 * 'none' — отключает превью (в т.ч. стандартный текстовый).
 * 'cellEditorAsPreview' — включает стандартный текстовый превью (CellReadOnlyEditor).
 * Функция — полностью кастомный рендер.
 */
export type RenderCellPreview<
  Row extends ObjectForExtending,
  SummRow = unknown,
  CustomCtxs extends ObjectForExtending = {},
> =
  | 'none'
  | 'cellEditorAsPreview'
  | ((cellInfo: PreviewCellInfo<Row, SummRow, CustomCtxs>) => ReactNode);

export type ColumnConfig<
  Row extends ObjectForExtending,
  SummRow = unknown,
  CustomCtxs extends ObjectForExtending = {},
> = ColumnDefaultOmitted<Row, SummRow, CustomCtxs> & {
  renderCell?: (cellInfo: CellInfo<Row, SummRow, CustomCtxs>) => CellContent;
  renderCellPreview?: RenderCellPreview<Row, SummRow, CustomCtxs>;
  /**
   * Если в поле name был передан jsx, то нужно заполнить nameAsString для указания label в разделе Настройки столбцов, либо для отображения label в фильтрах в правом сайдбаре (но приоритет для фильтро будет ниже, чем то, что указали в filtering.sidebarConfig.items, там отдельно можно перезаписать label для фильтров сайдабара)
   */
  nameAsString?: string;
  /**
   * Текстовое представление ячейки для копирования в clipboard (Ctrl+C).
   * Если не задан, используется `row[column.key]?.toString()`.
   * Для кастомных canvas-ячеек (бейджи, кнопки) рекомендуется указывать явно.
   */
  copyData?: string | ((row: Row) => string);
  sortingType?: 'stringSort' | 'numberSort' | Comparator<Row>;
  searching?: {
    valueInRow: (row: Row) => string | number;
  };
  filtering?: {
    keyInFilterState: string;
    /**
     * Обязательно передать в случае НЕ ручной фильтрации. Если на уровне tableConfig.manualFiltering = false или не задан. Иначе фильтрация не отработает.
     */
    valueInRow?: (row: Row) => string | number;
    /**
     * ```FilterCb - (filterValue: string, rowValue: string) => boolean```
     */
  } & (
    | {
        component: 'input';
        filter: 'includes' | 'startWith' | 'equal' | FilterCb<'single'>;
      }
    | {
        component: 'select';
        /**
         * Состав списка в заголовке. В режиме slots поиск и массовый выбор
         * передаются в beforeList, оба слота закреплены. В режиме 'default' поиск закреплён,
         * остальные элементы прокручиваются вместе.
         * @default 'default'
         */
        listControls?: 'default' | 'slots';
        /**
         * Содержимое перед вариантами. В режиме 'slots' аргумент содержит
         * готовые элементы search и selectAll. Каждый можно пропустить или совместить со своим JSX.
         * При самостоятельном вызове слота оба поля можно опустить.
         * В сайдбаре и режиме 'default' оба элемента равны null: там используются встроенные элементы.
         *
         * Рендерится и в поповере фильтра в шапке колонки, и в сайдбаре
         * фильтров. Рендерится как компонент, поэтому внутри можно
         * использовать хуки и локальное состояние.
         *
         * @example
         * beforeList: ({ search, selectAll }) => (
         *   <>
         *     {search}
         *     <span>Выберите города доставки</span>
         *     {selectAll}
         *   </>
         * )
         */
        beforeList?: (
          props: FilterComponentInPopoverProps<
            ObjectForExtending,
            ColumnConfig<Row, SummRow>
          > &
            Partial<TableFilterListControls>,
        ) => ReactNode;
        /**
         * Произвольное содержимое под списком опций фильтра.
         *
         * Рендерится и в поповере фильтра в шапке колонки, и в сайдбаре
         * фильтров. Рендерится как компонент, поэтому внутри можно
         * использовать хуки и локальное состояние — например, чтобы держать
         * черновик выбора и применять его по кнопке.
         *
         * @example
         * afterList: ({ setPopoverIsOpen }) => (
         *   <button type="button" onClick={() => setPopoverIsOpen(false)}>
         *     Готово
         *   </button>
         * )
         */
        afterList?: (
          props: FilterComponentInPopoverProps<
            ObjectForExtending,
            ColumnConfig<Row, SummRow>
          >,
        ) => ReactNode;
        filter:
          | {
              typeOfValue: 'single';
              /**
               * Обязательно передать в случае НЕ ручной фильтрации. Если на уровне tableConfig.manualFiltering = false или не задан. Иначе фильтрация не отработает.
               */
              filteringType?: FilterCb<'single'>;
            }
          | {
              typeOfValue: 'multiple';
              /**
               * Обязательно передать в случае НЕ ручной фильтрации. Если на уровне tableConfig.manualFiltering = false или не задан. Иначе фильтрация не отработает.
               * Предикат получает исходное значение: при отсутствующем ключе — undefined, при явно пустом выборе — [].
               */
              filteringType?: FilterCb<'multiple'>;
            };
        selectOptions:
          | {
              type: 'constant';
              options: SelectOptions[];
            }
          | {
              type: 'stateInHeaderContext';
              /**
               * тип optionsState, который будет в HeaderContext:
               * ```ts
               * {
               * value: string | number;
               * text: string | number;
               * }[];
               * ```
               */
              optionsKeyInHeaderContext: string;
            };
        /**
         * Максимальная высота списка в фильтре колонки и сайдбаре. В заголовке таблицы
         * в режиме default поиск расположен над общей прокручиваемой областью. В slots закреплённые
         * блоки делят высоту с вариантами, для которых остаётся минимум одна строка.
         * @default "360px"
         */
        listMaxHeight?: string;
      }
    | {
        component: 'custom';
        customRender: (
          props: FilterComponentInPopoverProps<
            ObjectForExtending,
            ColumnConfig<Row, SummRow>
          >,
        ) => ReactNode;
        filter?: (filterValue: unknown, rowValue: unknown) => boolean;
        compareWithClearedValue?: (
          clearedValue: unknown,
          currV: unknown,
        ) => boolean;
      }
  );

  contentFormat?: ContentFormat;

  editingCell?: Editing<Row, SummRow>;

  /**
   * Настройки колонки для дерева subRows (шеврон, свой контент и редактор на
   * вложенных уровнях). Работает только в виде дерева. При
   * `subRows.view: 'merged'` не действует: там листья рисуются как обычные
   * строки, вложенных уровней нет.
   */
  subRow?: {
    /**
     * @default false
     */
    isColumnWithArrow?: boolean | ((props: { keyText: KeyText }) => boolean);
    /**
     * @default false
     */
    hideHeaderExpandAllArrow?: boolean;
    /**
     * @default false
     */
    parentKeyAsDefault?: boolean;
    /**
     * @default undefined
     */
    contentFormat?: ContentFormat;

    renderSubRowCell?: RenderSubRowCell<ObjectForExtending>;
  } & (
    | {
        keyOfColumnInSubRow:
          string | number | ((lvl: number) => string | number);
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        editingCell: Editing<any, any>;
      }
    | {
        editingCell?: undefined;
        keyOfColumnInSubRow?:
          string | number | ((lvl: number) => string | number);
      }
  );
  rowsGrouping?: ColumnRowsGrouping<Row, ColumnConfig<Row, SummRow>>;
  keyText?: KeyTextColumnConfig<Row, SummRow>;
  /**
   * Переопределение темы на уровне ячейки. Позволяет менять фон и паддинги для конкретных ячеек.
   * @param cellInfo — информация о ячейке (row, column, ctxs, theme)
   * @param lvl — уровень вложенности (0 для обычных строк, 1+ для subRows)
   * @returns Partial<Theme> — объект переопределений (bgCell, cellHorizontalPadding и др.)
   */
  themeOverride?: (
    cellInfo: CellInfo<Row, SummRow, CustomCtxs>,
    lvl: number,
  ) => CellThemeOverrideResult | undefined;
  /**
   * Выравнивание текста в объединённой шапке этой колонки. Действует, когда шапка
   * колонки объединена (`tableConfig.columnsGrouping.squashEmptyCells`); перекрывает
   * табличный `columnsGrouping.squashedHeaderAlign`.
   */
  squashedHeaderAlign?: HeaderAlignment;
  /**
   * Выравнивание контента в объединённых ячейках этой колонки. Перекрывает общий
   * дефолт; важнее только выравнивание конкретного региона.
   *
   * Значение — одинаково для всех блоков колонки. Функция (row) => выравнивание —
   * по данным строки: разным блокам можно задать разное выравнивание (в том числе
   * в merged-видах группировки/subRows, где блоки формирует таблица).
   */
  mergedCellsAlign?:
    MergedCellsAlign | ((row: Row) => MergedCellsAlign | undefined);
};

export type ColumnOrColumnGroupConfig<
  R extends ObjectForExtending,
  SR = unknown,
> = ColumnConfig<R, SR> | ColumnGroupConfig<R, SR>;

export declare interface ColumnGroupConfig<
  R extends ObjectForExtending,
  SR = unknown,
> {
  /** Уникальный ключ группы. */
  readonly key: string;
  /**
   * Название группы, отображается в ячейке шапки. Строка или JSX.
   * JSX рисуется на всю ячейку без отступов: горизонтальный отступ задаёт сам
   * потребитель, например `<Canvas.Container padding={{ left: 8, right: 8 }}>`.
   */
  readonly name: string | ReactElement;
  // readonly headerCellClass?: Maybe<string>;
  /** Вложенные колонки и подгруппы этой группы. */
  readonly children: readonly ColumnOrColumnGroupConfig<R, SR>[];
  /** Выравнивание текста в объединённой шапке группы. Действует при squashEmptyCells. */
  readonly squashedHeaderAlign?: HeaderAlignment;
}
