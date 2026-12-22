import React, { ReactElement, RefObject, useRef } from 'react';
import { CSSObject } from 'styled-components';

import { listOfFiltersClassNames as cls } from '../classNames';
import type { FilterChipSelectOptions } from '../types';
import { FilterChipDropdown } from './FilterChipDropdown';
import {
  ChipBody,
  ChipCount,
  ChipLabel,
  Clear,
  ClearIcon,
  PassiveBody,
  Pill,
} from './styled';

export function FilterChip({
  label,
  count,
  opened,
  renderPopover,
  onClear,
  chipStyle,
  select,
  menuPortal,
  restoreFocus,
  hidden = false,
}: {
  label: string;
  count: number;
  opened: boolean;
  renderPopover?: (
    target: ReactElement,
    trigger: RefObject<HTMLButtonElement>,
  ) => ReactElement;
  onClear: () => void;
  chipStyle?: CSSObject;
  select?: FilterChipSelectOptions;
  menuPortal: RefObject<HTMLElement>;
  restoreFocus: (trigger: HTMLElement) => void;
  hidden?: boolean;
}) {
  const customTrigger = useRef<HTMLButtonElement>(null);
  const hasCount = count > 1;
  const content = (
    <>
      <ChipLabel
        className={hasCount ? cls.chipsGroupLabel : undefined}
        title={label}
      >
        {label}
      </ChipLabel>
      {hasCount && (
        <ChipCount
          forwardedAs="span"
          className={cls.chipsGroupCount}
          count={count}
          thousandSeparator={false}
          size="xxs"
          view="accent"
        />
      )}
    </>
  );

  let body = <PassiveBody>{content}</PassiveBody>;
  if (renderPopover) {
    body = renderPopover(
      <ChipBody
        ref={customTrigger}
        type="button"
        aria-haspopup="dialog"
        aria-expanded={opened}
        tabIndex={hidden ? -1 : undefined}
      >
        {content}
      </ChipBody>,
      customTrigger,
    );
  } else if (select) {
    body = (
      <FilterChipDropdown
        {...select}
        menuPortal={menuPortal}
        restoreFocus={restoreFocus}
        renderTarget={(ref) => (
          <ChipBody
            ref={ref}
            type="button"
            aria-label={hasCount ? `${label} ${count}` : label}
            aria-haspopup="tree"
          >
            {content}
          </ChipBody>
        )}
      />
    );
  }

  return (
    <Pill
      className={hasCount ? `${cls.chip} ${cls.chipsGroup}` : cls.chip}
      $chipStyle={chipStyle}
      $hidden={hidden}
      aria-hidden={hidden || undefined}
    >
      {body}
      <Clear
        type="button"
        aria-label={`Сбросить фильтр «${label}»`}
        onClick={(event) => {
          const trigger = event.currentTarget;
          onClear();
          restoreFocus(trigger);
        }}
      >
        <ClearIcon size="xs" color="inherit" />
      </Clear>
    </Pill>
  );
}
