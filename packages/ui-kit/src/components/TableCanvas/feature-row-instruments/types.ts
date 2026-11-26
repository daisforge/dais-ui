import { DropdownProps } from '@ui-kit/components/Dropdown';
import type { ReactNode, RefObject, SyntheticEvent } from 'react';

import { HeaderContextValueTypeInstance } from '../contexts';
import { DropdownItemOption } from '../types/additional.type';
import { Key, ObjectForExtending, Prettify } from '../types/utils.type';

export type RowInstrumentsDropdownItemOption = Prettify<
  DropdownItemOption & {
    onItemSelect?: (item: DropdownItemOption, event: SyntheticEvent) => void;
  }
>;

type LegacyRowInstrumentsMenuConfig = {
  items: RowInstrumentsDropdownItemOption[];
  dropdownProps?: Partial<DropdownProps> & {
    /**
     * Если пункт один, использовать его иконку и onItemSelect для отдельной кнопки.
     */
    useItemContentAsButtonContent?: boolean;
  };
};

export type RowInstrumentsType<RowType extends ObjectForExtending> =
  (rowProps: {
    row: RowType;
    rowIdx: number;
    onRowChange: (r: RowType) => void;
    additional: HeaderContextValueTypeInstance<RowType>;
  }) => LegacyRowInstrumentsMenuConfig;

export type RowInstrumentsMenuConfig = {
  items: (RowInstrumentsDropdownItemOption & { hidden?: boolean })[];
  dropdownProps?: Omit<
    NonNullable<LegacyRowInstrumentsMenuConfig['dropdownProps']>,
    'alwaysOpened' | 'children' | 'items' | 'portal'
  >;
};

/** Строка, которой принадлежат действия. */
export type RowInstrumentsRow<RowType extends ObjectForExtending> = {
  row: RowType;
  /** Индекс строки в текущем представлении таблицы, начиная с нуля. */
  rowIdx: number;
  /** Ключ из rowKeyGetter, поля id или key либо индекс строки. */
  rowKey: Key;
};

export type RowInstrumentsRenderProps<RowType extends ObjectForExtending> =
  RowInstrumentsRow<RowType> & {
    /** Локальный портал для Dropdown, PopoverBeta, Tooltip или createPortal. */
    portalRef: RefObject<HTMLDivElement>;
    /** Открыт ли попап действий. Таблица сбрасывает открытое состояние при прокрутке. */
    opened: boolean;
    /** Сообщает панели об открытии попапа, чтобы панель оставалась на строке. */
    onOpenChange: (opened: boolean) => void;
  };

/** Компактная панель строки. С клавиатуры открывается через Alt+F10. */
export type RowInstrumentsHoverConfig<RowType extends ObjectForExtending> = {
  /** Функция стабильного ключа строки. По умолчанию используется ключ таблицы. */
  rowKeyGetter?: (row: RowType) => Key;
} & (
  | {
      mode?: 'hover';
      renderActions: (props: RowInstrumentsRenderProps<RowType>) => ReactNode;
      getRowDropdownConfig?: never;
    }
  | {
      mode: 'hover';
      renderActions?: never;
      getRowDropdownConfig: (
        props: RowInstrumentsRow<RowType>,
      ) => RowInstrumentsMenuConfig;
    }
);

/** Совместимость с конфигурацией отдельной служебной колонки. */
export type RowInstrumentsColumnConfig<RowType extends ObjectForExtending> = {
  mode?: 'column';
  renderActions?: never;
  getRowDropdownConfig: RowInstrumentsType<RowType>;
  /** @default false */
  defaultOpened?: boolean;
  showInControl?: boolean;
  openedState?: [boolean, React.Dispatch<React.SetStateAction<boolean>>];
};

export type RowInstrumentsConfig<RowType extends ObjectForExtending> =
  | RowInstrumentsHoverConfig<RowType>
  | RowInstrumentsColumnConfig<RowType>;
