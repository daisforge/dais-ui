import { Chip } from '@ui-kit/components/Chip';
import { ChipGroup } from '@ui-kit/components/ChipGroup';
import { overflowDotsStyle } from '@ui-kit/constants/tableVisuals';
import { mCls } from '@ui-kit/utils';
import React from 'react';
import { CSSObject } from 'styled-components';

import { FiltersActionsTooltip } from '../../layouts/FiltersActions/components/Tooltip';
import { listOfFiltersClassNames as cls } from './classNames';
import styles from './ListOfFilters.module.css';
import { Group, isGroup, Item, ItemOrGroup } from './types';

export const ChipOrGroup = ({
  itemOrGroup,
  maxLengthInGroup = 2,
  ellipsisLabel = false,
  chipStyle,
  chipClassName,
  renderGroupLabel,
  renderChipLabel,
}: {
  itemOrGroup: ItemOrGroup;
  maxLengthInGroup?: number;
  ellipsisLabel?: boolean;
  chipStyle?: (itemOrGroup: ItemOrGroup, item: Item | undefined) => CSSObject;
  chipClassName?: (
    itemOrGroup: ItemOrGroup,
    item: Item | undefined,
  ) => string | undefined;
  renderGroupLabel?: (group: Group) => string;
  renderChipLabel?: (group: Group | null, item: Item) => string;
}) => {
  if (isGroup(itemOrGroup)) {
    const group = itemOrGroup;
    const visibleArr = group.items.slice(0, maxLengthInGroup);
    const restLength = group.items.length - visibleArr.length;
    const groupLabel = renderGroupLabel
      ? renderGroupLabel(group)
      : group.groupLabel;

    return (
      <ChipGroup
        className={mCls(styles.chipGroup, cls.chipsGroup)}
        size="xs"
        gap="wide"
        view="default"
        isCommonChipStyles={false}
      >
        {ellipsisLabel ? (
          <span className={cls.chipsGroupLabel} title={groupLabel}>
            {groupLabel}
          </span>
        ) : (
          groupLabel
        )}
        {visibleArr.map((currItem) => (
          <Chip
            key={currItem.id}
            className={mCls(cls.chip, chipClassName?.(group, currItem))}
            title="Удалить фильтр"
            view="default"
            text={
              renderChipLabel
                ? renderChipLabel(group, currItem)
                : currItem.label.toString()
            }
            size="xs"
            pilled
            onClick={currItem.onClick}
            style={{
              maxWidth: 180,
              ...overflowDotsStyle,
              ...(chipStyle && chipStyle(group, currItem)),
            }}
            appearance="transparent"
          />
        ))}
        {restLength > 0 && (
          <FiltersActionsTooltip
            groupLabel={groupLabel}
            items={group.items.map((item) =>
              renderChipLabel
                ? renderChipLabel(group, item)
                : item.label.toString(),
            )}
          >
            <span className={cls.chipsGroupCount}>+{restLength}</span>
          </FiltersActionsTooltip>
        )}
      </ChipGroup>
    );
  }

  return (
    <Chip
      className={mCls(cls.chip, chipClassName?.(itemOrGroup, undefined))}
      title="Удалить фильтр"
      view="default"
      text={
        renderChipLabel
          ? renderChipLabel(null, itemOrGroup)
          : itemOrGroup.label.toString()
      }
      size="xs"
      pilled
      onClick={itemOrGroup.onClick}
      style={{
        maxWidth: 150,
        ...overflowDotsStyle,
        ...(chipStyle && chipStyle(itemOrGroup, undefined)),
      }}
      appearance="transparent"
    />
  );
};
