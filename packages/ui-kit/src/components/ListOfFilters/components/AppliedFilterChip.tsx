import { s } from '@ui-kit/constants';
import React, { ReactNode, RefObject } from 'react';

import type { getFilterChipPresentation } from '../model/getFilterChipPresentation';
import { FilterChip } from './FilterChip';
import { FilterChipPopover } from './FilterChipPopover';

export function AppliedFilterChip({
  presentation,
  standalone,
  portal,
  hidden,
  restoreFocus,
  editor,
}: {
  presentation: NonNullable<ReturnType<typeof getFilterChipPresentation>>;
  standalone: boolean;
  portal: RefObject<HTMLElement>;
  hidden: boolean;
  restoreFocus: (trigger: HTMLElement) => void;
  editor?: {
    external: boolean;
    opened: boolean;
    render: () => ReactNode;
    onToggle: (next: boolean, trigger: HTMLButtonElement | null) => void;
  };
}) {
  const { chip, label, count, style } = presentation;
  return (
    <FilterChip
      label={label}
      count={count}
      opened={!!editor?.opened}
      hidden={hidden}
      chipStyle={standalone ? style : { marginInlineEnd: s.x2, ...style }}
      select={standalone && !chip.disableEditor ? chip.select : undefined}
      menuPortal={portal}
      restoreFocus={restoreFocus}
      onClear={chip.onClear}
      renderPopover={
        editor
          ? (target, trigger) => (
              <FilterChipPopover
                target={target}
                portal={portal}
                opened={editor.opened}
                onToggle={(next) => editor.onToggle(next, trigger.current)}
                label={editor.external ? 'Редактор фильтра' : label}
                render={editor.render}
              />
            )
          : undefined
      }
    />
  );
}
