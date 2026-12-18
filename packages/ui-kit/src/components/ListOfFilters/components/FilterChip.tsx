import { IconClose } from '@ui-kit/icons';
import { mCls } from '@ui-kit/utils';
import React, { ReactElement, RefObject, useRef } from 'react';
import { CSSObject } from 'styled-components';

import { listOfFiltersClassNames as cls } from '../classNames';
import styles from '../ListOfFilters.module.css';
import type { FilterChipSelectOptions } from '../types';
import { FilterChipDropdown } from './FilterChipDropdown';
import { Pill } from './styled';

export function FilterChip({
  label,
  count,
  opened,
  renderPopover,
  onClear,
  chipStyle,
  chipClassName,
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
  chipClassName?: string;
  select?: FilterChipSelectOptions;
  menuPortal: RefObject<HTMLElement>;
  restoreFocus: (trigger: HTMLElement) => void;
  hidden?: boolean;
}) {
  const customTrigger = useRef<HTMLButtonElement>(null);
  const hasCount = count > 1;
  const content = (
    <>
      <span
        className={mCls(styles.chipLabel, hasCount && cls.chipsGroupLabel)}
        title={label}
      >
        {label}
      </span>
      {hasCount && (
        <span className={mCls(styles.chipCount, cls.chipsGroupCount)}>
          {count}
        </span>
      )}
    </>
  );

  let body = <span className={styles.passiveBody}>{content}</span>;
  if (renderPopover) {
    body = renderPopover(
      <button
        ref={customTrigger}
        className={styles.chipBody}
        type="button"
        aria-haspopup="dialog"
        aria-expanded={opened}
        tabIndex={hidden ? -1 : undefined}
      >
        {content}
      </button>,
      customTrigger,
    );
  } else if (select) {
    body = (
      <FilterChipDropdown
        {...select}
        menuPortal={menuPortal}
        restoreFocus={restoreFocus}
        renderTarget={(ref) => (
          <button
            ref={ref}
            className={styles.chipBody}
            type="button"
            aria-label={hasCount ? `${label} ${count}` : label}
            aria-haspopup="tree"
          >
            {content}
          </button>
        )}
      />
    );
  }

  return (
    <Pill
      className={mCls(
        styles.pill,
        cls.chip,
        hasCount && cls.chipsGroup,
        chipClassName,
      )}
      $chipStyle={chipStyle}
      data-hidden={hidden || undefined}
      aria-hidden={hidden || undefined}
    >
      {body}
      <button
        className={styles.clear}
        type="button"
        aria-label={`Сбросить фильтр «${label}»`}
        onClick={(event) => {
          const trigger = event.currentTarget;
          onClear();
          restoreFocus(trigger);
        }}
      >
        <IconClose className={styles.clearIcon} size="xs" color="inherit" />
      </button>
    </Pill>
  );
}
