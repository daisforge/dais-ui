import type { DropdownItemOption } from '@ui-kit/components/Dropdown';
import type { ReactElement, RefObject } from 'react';

import { SizedTableDropdown } from '../components/TableDropdown/SizedTableDropdown';
import { POPOVER_Z_INDEX } from '../feature-overlays/constants';
import { NEGATIVE_ITEM_CLASS } from './styled';
import type {
  RowInstrumentDropdownProps,
  RowInstrumentMenuItem as MenuItem,
} from './types';

const originalItem = Symbol('rowInstrumentsItem');
type DropdownMenuItem = Omit<MenuItem, 'onItemSelect' | 'items' | 'view'> & {
  [originalItem]: MenuItem;
  items?: DropdownMenuItem[];
};

function isMenuItem(item: DropdownItemOption): item is DropdownMenuItem {
  return originalItem in item;
}

function toDropdownItems(
  items: MenuItem[],
  parent = 'row',
): DropdownMenuItem[] {
  return items.map((item, index) => {
    // Dropdown хранит путь подменю строками и резервирует "root".
    // Для навигации нужен уникальный ключ даже у пунктов с числовым value.
    const value = `${parent}-${index}`;
    const {
      onItemSelect: _onItemSelect,
      view,
      items: children,
      ...props
    } = item;
    // Dropdown пробрасывает остальные строковые свойства пункта в DOM.
    // Храним исходный пункт под символом и достаём его при выборе.
    return {
      ...props,
      value,
      className:
        view === 'negative'
          ? [props.className, NEGATIVE_ITEM_CLASS].filter(Boolean).join(' ')
          : props.className,
      [originalItem]: item,
      items: children && toDropdownItems(children, value),
    };
  });
}

export function RowInstrumentsMenu({
  items,
  dropdownProps,
  portalRef,
  onOpenChange,
  children,
}: {
  items: MenuItem[];
  dropdownProps?: RowInstrumentDropdownProps;
  portalRef: RefObject<HTMLDivElement>;
  onOpenChange: (opened: boolean) => void;
  children: ReactElement;
}) {
  const { onItemSelect, renderItem, ...props } = dropdownProps ?? {};
  return (
    <SizedTableDropdown
      placement={props.placement ?? 'bottom-end'}
      offset={props.offset}
      listWidth={props.listWidth}
      listMaxHeight={props.listMaxHeight}
      closeOnSelect={props.closeOnSelect}
      beforeList={props.beforeList}
      afterList={props.afterList}
      closeOnOverlayClick
      zIndex={POPOVER_Z_INDEX}
      items={toDropdownItems(items)}
      portal={portalRef}
      onToggle={onOpenChange}
      renderItem={
        renderItem
          ? (item) => isMenuItem(item) && renderItem(item[originalItem])
          : undefined
      }
      onItemSelect={(item, event) => {
        if (!isMenuItem(item)) return;
        const selected = item[originalItem];
        const select = onItemSelect ?? selected.onItemSelect;
        select?.(selected, event);
      }}
    >
      {children}
    </SizedTableDropdown>
  );
}
