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
  /** Поверхностная копия записи без добавленных таблицей полей дерева. */
  row: RowType;
  /** Индекс строки в текущем представлении таблицы, начиная с нуля. */
  rowIdx: number;
  /** Ключ инструментов или таблицы, затем поле id, поле key или индекс строки. */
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
  /** Дочерние пункты образуют подменю. disabled у группы отключает всю ветку. */
  items?: RowInstrumentMenuItem[];
  /** Выделяет опасное действие цветом темы. */
  view?: 'negative';
  /** Только для конечной команды, если не задан общий dropdownProps.onItemSelect. */
  onItemSelect?: (item: RowInstrumentMenuItem, event: SyntheticEvent) => void;
};

/** Настройки меню. Размер, портал и состояние открытия задаёт таблица. */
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

/** Настройки положения и размера окна с пользовательским содержимым. */
export type RowInstrumentPopoverProps = Pick<
  PopoverBetaCompProps,
  'placement' | 'offset' | 'hasTail' | 'flip' | 'shift' | 'resizable'
>;

/** Передайте buttonProps на кнопку, чтобы сохранить доступность и обработку клика. */
export type RowInstrumentButtonProps = {
  /** Передайте все свойства на кнопку. Таблица использует ref для фокуса по Alt+F10 и при закрытии окна. */
  buttonProps: Pick<
    ButtonHTMLAttributes<HTMLButtonElement>,
    | 'type'
    | 'aria-label'
    | 'aria-haspopup'
    | 'aria-expanded'
    | 'disabled'
    | 'onClick'
  > & { ref: RefObject<HTMLButtonElement> };
  /** Открыто ли меню или окно этой строки. */
  opened: boolean;
  /** Для small и medium используется s, для big — m. */
  size: 's' | 'm';
};

/** Размер и цвет иконки действия строки. */
export type RowInstrumentIconProps = {
  /** Для small и medium используется xs, для big — s. */
  size: 'xs' | 's';
  /** Цвет иконки наследуется от кнопки. */
  color: string;
};
/** Настройки кнопки, общие для меню, прямого действия и окна. */
export type RowInstrumentButton = {
  /** Оставляет кнопку видимой и запрещает активацию. */
  disabled?: boolean;
  /** Доступное имя кнопки. Для прямого действия обязательно. */
  label?: string;
} & (
  | {
      /** Заменяет стандартное троеточие. */
      icon?: JSXElementConstructor<RowInstrumentIconProps>;
      renderIcon?: never;
      renderButton?: never;
    }
  | {
      icon?: never;
      /** Отрисовывает содержимое стандартной кнопки. */
      renderIcon: (props: RowInstrumentIconProps) => ReactNode;
      renderButton?: never;
    }
  | {
      icon?: never;
      renderIcon?: never;
      /** Заменяет всю кнопку, включая её содержимое. */
      renderButton: (props: RowInstrumentButtonProps) => ReactElement;
    }
);

type RowInstrumentWindowEvents = {
  /** Уведомляет об открытии меню или окна строки. */
  onOpen?: () => void;
  /** Уведомляет о закрытии меню или окна строки. */
  onClose?: () => void;
};

/** Закройте окно через close. Для вложенных списков доступен локальный портал. */
export type RowInstrumentContentProps = {
  /** Закрывает окно строки, например после сохранения. */
  close: () => void;
  /** Передайте в portal вложенного списка, чтобы он оставался в слое таблицы. */
  portalRef: RefObject<HTMLDivElement>;
};

/** По строке можно выполнить действие, открыть список или показать свой Popover. */
export type RowInstrument = RowInstrumentButton &
  (
    | {
        label: string;
        /** Выполняет команду сразу при активации кнопки. */
        onClick: MouseEventHandler<HTMLButtonElement>;
        items?: never;
        dropdownProps?: never;
        renderContent?: never;
        popoverProps?: never;
        onOpen?: never;
        onClose?: never;
      }
    | (RowInstrumentWindowEvents & {
        /** Открывает табличный Dropdown. Если все пункты скрыты, кнопка не появится. */
        items: RowInstrumentMenuItem[];
        /** Оформление списка и общий обработчик выбора пункта. */
        dropdownProps?: RowInstrumentDropdownProps;
        onClick?: never;
        renderContent?: never;
        popoverProps?: never;
      })
    | (RowInstrumentWindowEvents & {
        /** Возвращает содержимое PopoverBeta для этой строки. */
        renderContent: (props: RowInstrumentContentProps) => ReactNode;
        /** По умолчанию окно открывается у нижнего правого края кнопки. */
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
  /** Переопределяет ключ таблицы. По умолчанию используется первый rowKeyGetter из editing, selecting, subRows или mergeCells. */
  rowKeyGetter?: (row: RowType) => Key;
  /** Возвращает меню, прямое действие, своё окно или null для строки без действий. */
  getRowInstrument: (props: RowInstrumentsRow<RowType>) => RowInstrument | null;
};

/** @deprecated Используйте RowInstrumentsConfig с getRowInstrument. */
export type RowInstrumentsColumnConfig<RowType extends ObjectForExtending> = {
  mode?: 'column';
  getRowInstrument?: never;
  /** @deprecated Для панели действий используйте getRowInstrument. */
  getRowDropdownConfig: RowInstrumentsType<RowType>;
  /** @default false */
  defaultOpened?: boolean;
  openedState?: [boolean, React.Dispatch<React.SetStateAction<boolean>>];
};
