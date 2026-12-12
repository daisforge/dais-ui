import type { DropdownItemOption } from '@ui-kit/components/Dropdown';
import { IconButton } from '@ui-kit/components/IconButton';
import { IconDotsVerticalCenteredOutline } from '@ui-kit/icons';

import { SizedTableDropdown } from '../components/TableDropdown/SizedTableDropdown';
import type { RowInstrumentsMenuConfig } from './types';

const originalItem = Symbol('rowInstrumentsItem');
type MenuItem = RowInstrumentsMenuConfig['items'][number];
type DropdownMenuItem = Omit<MenuItem, 'onItemSelect' | 'items'> & {
  [originalItem]: MenuItem;
  items?: DropdownMenuItem[];
};

function isMenuItem(item: DropdownItemOption): item is DropdownMenuItem {
  return originalItem in item;
}

function toDropdownItem(item: MenuItem): DropdownMenuItem {
  const { onItemSelect: _onItemSelect, items, ...props } = item;
  // Dropdown пробрасывает остальные строковые свойства пункта в DOM.
  // Храним исходный пункт под символом и достаём его при выборе.
  return {
    ...props,
    [originalItem]: item,
    items: items?.map(toDropdownItem),
  };
}

export function RowInstrumentsMenu({
  items,
  dropdownProps,
  portalRef,
  onOpenChange,
}: RowInstrumentsMenuConfig & {
  portalRef: React.RefObject<HTMLDivElement>;
  onOpenChange: (opened: boolean) => void;
}) {
  const { useItemContentAsButtonContent, onItemSelect, onToggle, ...props } =
    dropdownProps ?? {};
  const select = (item: MenuItem, event: React.SyntheticEvent) => {
    const handleSelect = onItemSelect ?? item.onItemSelect;
    handleSelect?.(item, event);
  };
  const first = items[0];
  const icon = first?.contentLeft ?? first?.contentRight;

  if (
    useItemContentAsButtonContent &&
    items.length === 1 &&
    first &&
    !first.items?.length &&
    icon
  ) {
    return (
      <IconButton
        aria-label={first.label}
        title={first.label}
        view="secondary"
        size="xs"
        disabled={props.disabled || first.disabled}
        onClick={(event) => select(first, event)}
      >
        {icon}
      </IconButton>
    );
  }

  return (
    <SizedTableDropdown
      closeOnOverlayClick
      placement="bottom-end"
      {...props}
      items={items.map(toDropdownItem)}
      portal={portalRef}
      onToggle={(isOpen, event) => {
        onOpenChange(isOpen);
        onToggle?.(isOpen, event);
      }}
      onItemSelect={(item, event) => {
        if (isMenuItem(item)) select(item[originalItem], event);
      }}
    >
      <IconButton aria-label="Действия строки" view="secondary" size="xs">
        <IconDotsVerticalCenteredOutline size="xs" color="inherit" />
      </IconButton>
    </SizedTableDropdown>
  );
}
