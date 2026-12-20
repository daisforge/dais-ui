import type {
  DropdownItemOption as MenuItem,
  DropdownProps,
} from '@ui-kit/components/Dropdown';
import type { PopoverBetaCompProps } from '@ui-kit/components/PopoverBeta';
import type {
  ButtonHTMLAttributes,
  JSXElementConstructor,
  MouseEventHandler,
  ReactElement,
  ReactNode,
  RefObject,
  SyntheticEvent,
} from 'react';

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

/** Строка, которой принадлежат действия. */
export type RowInstrumentsRow<RowType extends ObjectForExtending> = {
  row: RowType;
  /** Индекс строки в текущем представлении таблицы, начиная с нуля. */
  rowIdx: number;
  /** Ключ из rowKeyGetter, поля id или key либо индекс строки. */
  rowKey: Key;
};

/** Пункт табличного меню, включая вложенные действия. */
export type RowInstrumentMenuItem = Pick<
  MenuItem,
  | 'value'
  | 'label'
  | 'disabled'
  | 'hidden'
  | 'contentLeft'
  | 'contentRight'
  | 'dividerBefore'
  | 'dividerAfter'
  | 'placement'
  | 'beforeList'
  | 'className'
  | 'trigger'
  | 'listMaxHeight'
> & {
  items?: RowInstrumentMenuItem[];
  /** Выделяет опасное действие цветом темы. */
  view?: 'negative';
  onItemSelect?: (item: RowInstrumentMenuItem, event: SyntheticEvent) => void;
};

export type RowInstrumentDropdownProps = Pick<
  DropdownProps<RowInstrumentMenuItem>,
  | 'placement'
  | 'offset'
  | 'listWidth'
  | 'listMaxHeight'
  | 'closeOnSelect'
  | 'renderItem'
  | 'beforeList'
  | 'afterList'
  | 'onItemSelect'
>;

export type RowInstrumentPopoverProps = Pick<
  PopoverBetaCompProps,
  'placement' | 'offset' | 'hasTail' | 'flip' | 'shift' | 'resizable'
>;

/** Передайте buttonProps на кнопку, чтобы сохранить доступность и обработку клика. */
export type RowInstrumentButtonProps = {
  buttonProps: Pick<
    ButtonHTMLAttributes<HTMLButtonElement>,
    | 'type'
    | 'aria-label'
    | 'aria-haspopup'
    | 'aria-expanded'
    | 'disabled'
    | 'onClick'
  > & { ref: RefObject<HTMLButtonElement> };
  opened: boolean;
  size: 's' | 'm';
};

type RowInstrumentIconProps = { size: 'xs' | 's'; color: string };
type RowInstrumentButton = {
  disabled?: boolean;
  label?: string;
} & (
  | {
      icon?: JSXElementConstructor<RowInstrumentIconProps>;
      renderIcon?: never;
      renderButton?: never;
    }
  | {
      icon?: never;
      renderIcon: (props: RowInstrumentIconProps) => ReactNode;
      renderButton?: never;
    }
  | {
      icon?: never;
      renderIcon?: never;
      renderButton: (props: RowInstrumentButtonProps) => ReactElement;
    }
);

type WindowEvents = {
  onOpen?: () => void;
  onClose?: () => void;
};

/** Закройте окно через close. Для вложенных списков доступен локальный портал. */
export type RowInstrumentContentProps = {
  close: () => void;
  portalRef: RefObject<HTMLDivElement>;
};

/** По строке можно выполнить действие, открыть список или показать свой Popover. */
export type RowInstrument = RowInstrumentButton &
  (
    | {
        label: string;
        onClick: MouseEventHandler<HTMLButtonElement>;
        items?: never;
        dropdownProps?: never;
        renderContent?: never;
        popoverProps?: never;
        onOpen?: never;
        onClose?: never;
      }
    | (WindowEvents & {
        items: RowInstrumentMenuItem[];
        dropdownProps?: RowInstrumentDropdownProps;
        onClick?: never;
        renderContent?: never;
        popoverProps?: never;
      })
    | (WindowEvents & {
        renderContent: (props: RowInstrumentContentProps) => ReactNode;
        popoverProps?: RowInstrumentPopoverProps;
        onClick?: never;
        items?: never;
        dropdownProps?: never;
      })
  );

/** Настройки действий для всей таблицы. */
export type RowInstrumentsConfig<RowType extends ObjectForExtending> = {
  /** Начальная доступность действий. @default true */
  defaultEnabled?: boolean;
  /** Фиксированное значение или состояние, которым можно управлять из сайдбара. */
  enabled?: boolean | [boolean, React.Dispatch<React.SetStateAction<boolean>>];
  /** Переключатель «Инструменты в строках» в общих настройках. @default true */
  showInControl?: boolean;
  rowKeyGetter?: (row: RowType) => Key;
  /** Верните null для строки без действий. */
  getRowInstrument: (props: RowInstrumentsRow<RowType>) => RowInstrument | null;
};

// Старые конфигурации могли передавать колонку в обход типов TableCanvas.
export type RowInstrumentsColumnConfig<RowType extends ObjectForExtending> = {
  mode?: 'column';
  getRowInstrument?: never;
  getRowDropdownConfig: RowInstrumentsType<RowType>;
  /** @default false */
  defaultOpened?: boolean;
  openedState?: [boolean, React.Dispatch<React.SetStateAction<boolean>>];
};
