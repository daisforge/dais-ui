import { Checkbox } from '@ui-kit/components/Checkbox';
import { Dropdown } from '@ui-kit/components/Dropdown';
import { FILTER_CHIP_MENU_OFFSET } from '@ui-kit/constants/filterChipMenu';
import { IconDone } from '@ui-kit/icons';
import React, { ReactElement, RefObject, useMemo, useRef } from 'react';

import { createFilterOptionLookup } from '../model/createFilterOptionLookup';
import type { FilterChipSelectOptions } from '../types';

const makeInert = (indicator: HTMLDivElement | null) => {
  if (indicator) indicator.inert = true;
};

const encode = (value: string | number) => `${typeof value}:${value}`;

export function FilterChipDropdown({
  options,
  value,
  clearedValue,
  onChange,
  restoreFocus,
  renderTarget,
  menuPortal,
}: FilterChipSelectOptions & {
  restoreFocus: (trigger: HTMLElement) => void;
  renderTarget: (ref: RefObject<HTMLButtonElement>) => ReactElement;
  menuPortal: RefObject<HTMLElement>;
}) {
  const trigger = useRef<HTMLButtonElement>(null);

  const findOption = useMemo(
    () => createFilterOptionLookup(options),
    [options],
  );
  const selectionKey = (id: string | number) =>
    encode(findOption(id)?.value ?? id);
  const multiple = Array.isArray(value);
  const selected = new Set((multiple ? value : [value]).map(selectionKey));
  const sourceValues = new Map(
    options.map((item) => [encode(item.value), item.value]),
  );
  const items = options.map((item) => {
    const id = encode(item.value);
    const checked = selected.has(id);
    return {
      value: id,
      label: String(item.label),
      // Dropdown не принимает aria-multiselectable для дерева. Каждая
      // множественная опция объявляет отметку через поддерживаемый aria-checked.
      'aria-checked': multiple ? checked : undefined,
      'aria-selected': multiple ? undefined : checked,
      contentLeft: multiple ? (
        <div ref={makeInert}>
          <Checkbox size="s" checked={checked} readOnly />
        </div>
      ) : (
        <IconDone size="xs" color={checked ? 'inherit' : 'transparent'} />
      ),
    };
  });

  return (
    <Dropdown
      size="s"
      variant="normal"
      itemRole="treeitem"
      placement="bottom-start"
      offset={[0, FILTER_CHIP_MENU_OFFSET]}
      listWidth="min(12rem, 80vw)"
      listMaxHeight="min(20rem, 60vh)"
      portal={menuPortal}
      items={items}
      closeOnSelect={!multiple}
      closeOnOverlayClick
      onToggle={(opened, event) => {
        // ModalDF слушает Escape на window. Открытое меню обрабатывает его первым.
        if (!opened && event && 'key' in event && event.key === 'Escape')
          event.stopPropagation();
      }}
      onItemSelect={(item) => {
        const original = sourceValues.get(item.value);
        if (original === undefined) return;
        const button = trigger.current;
        // Штатный Dropdown оставляет клавиатурный фокус на триггере.
        // Клик по пункту требует вернуть его, пока кнопка ещё в DOM.
        button?.focus({ preventScroll: true });
        if (multiple) {
          const next = selected.has(item.value)
            ? value.filter((id) => selectionKey(id) !== item.value)
            : [...value, original];
          onChange(next.length ? next : clearedValue);
          if (!next.length && button) restoreFocus(button);
        } else {
          onChange(original);
        }
      }}
    >
      {renderTarget(trigger)}
    </Dropdown>
  );
}
