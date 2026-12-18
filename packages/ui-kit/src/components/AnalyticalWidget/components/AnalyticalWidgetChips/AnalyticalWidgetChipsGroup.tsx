import { Chip, ChipCompProps } from '@ui-kit/components/Chip';
import { Collapse } from '@ui-kit/components/Collapse';
import { mCls, useDebouncedValue } from '@ui-kit/utils';
import React, { useRef } from 'react';

import { analyticalWidgetClassNames as cls } from '../../AnalyticalWidget.constants';
import styles from './AnalyticalWidgetChipsGroup.module.css';
import { StyledChipGroup } from './AnalyticalWidgetChipsGroup.styled';
import { AnalyticalWidgetChipsGroupProps } from './AnalyticalWidgetChipsGroup.types';

export const AnalyticalWidgetChipsGroup = ({
  chips,
  commonView = 'default',
  commonSize = 'xs',
  opened = false,
  className,
  ...groupProps
}: AnalyticalWidgetChipsGroupProps) => {
  const debouncedOpened = useDebouncedValue(opened, 300, false);

  const lastNonEmptyChipsRef = useRef(chips);
  if (chips.length > 0) {
    lastNonEmptyChipsRef.current = chips;
  }
  const renderedChips = chips.length > 0 ? chips : lastNonEmptyChipsRef.current;

  return (
    <div className={cls.selfSpacedTopSlot}>
      <Collapse isOpen={debouncedOpened} unMountOnClose>
        <StyledChipGroup
          view={commonView}
          size={commonSize}
          isCommonChipStyles={false}
          {...groupProps}
          className={mCls(styles.chipGroup, className)}
        >
          {renderedChips.map(
            ({ key, view, className: chipClassName, ...chipProps }, index) => (
              <Chip
                // Индекс различает чипы без key с одинаковым name
                // eslint-disable-next-line @eslint-react/no-array-index-key
                key={key ?? `${chipProps?.name}-${index}`}
                size="xs"
                appearance={'transparent' as unknown as 'default'}
                {...(chipProps as Omit<ChipCompProps, 'appearance'>)}
                className={mCls(styles.chip, chipClassName)}
              />
            ),
          )}
        </StyledChipGroup>
      </Collapse>
    </div>
  );
};
