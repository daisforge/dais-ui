import type { ReactNode } from 'react';

/** Управление значением из редактора активного фильтра. */
export type FilterChipEditorProps = {
  /** Применённое значение. Черновик при необходимости хранит сам редактор. */
  value: unknown;
  /** Применяет значение через updateFilters для текущего поля. */
  onChange: (value: unknown) => void;
  /** Закрывает редактор. */
  onClose: () => void;
};

/** Настройки чипа для одного поля фильтра. */
export type FilterChipOptions = {
  /** Форматирует подпись всего применённого значения. */
  renderLabel?: (value: unknown) => string;
  /** Заменяет редактор или отключает его через false. */
  editor?: false | ((props: FilterChipEditorProps) => ReactNode);
  /** Сохраняет открытый пользовательский редактор при очистке значения во время ввода. @default false */
  keepEditorOnEmpty?: boolean;
};

type OptionValue = string | number;

/** Варианты и применённый выбор для штатного Dropdown в чипе. */
export type FilterChipSelectOptions = {
  /** Доступные варианты выбора. */
  options: { label: OptionValue; value: OptionValue }[];
  /** Применённый выбор. Массив включает режим множественного выбора. */
  value: OptionValue | OptionValue[];
  /** Устанавливает новое значение. */
  onChange: (value: unknown) => void;
  /** Значение для очистки последнего выбора. */
  clearedValue: unknown;
};

/** Действия компактного чипа для Item или Group. */
export type FilterChip = {
  /** Сбрасывает фильтр целиком. */
  onClear: () => void;
  /** Подпись всего значения. По умолчанию используется подпись элемента или группы. */
  label?: string;
  /** Количество выбранных вариантов в фильтре множественного выбора. */
  count?: number;
  /** Стандартный список выбора. */
  select?: FilterChipSelectOptions;
  /** Рендерит редактор. Получает функцию закрытия поповера. */
  renderEditor?: (onClose: () => void) => ReactNode;
  /** Отключает редактор, предоставленный контейнером, например TableCanvas. @default false */
  disableEditor?: boolean;
  /** Рендерит редактор после удаления чипа, передавая ему очищенное значение. */
  renderEmptyEditor?: (onClose: () => void) => ReactNode;
};

export type Item = {
  id: string | number;
  label: string | number;
  onClick: () => void;
  /** Действия компактного чипа. Без них сохраняется onClick элемента. */
  chip?: FilterChip;
};
export type Group = {
  groupLabel: string;
  groupId: string;
  items: Item[];
  /** Действия компактного чипа. Без них сохраняется отображение отдельных элементов. */
  chip?: FilterChip;
};
export type ItemOrGroup = Item | Group;

export const isGroup = (itemOrGroup: ItemOrGroup): itemOrGroup is Group =>
  'groupId' in itemOrGroup;
