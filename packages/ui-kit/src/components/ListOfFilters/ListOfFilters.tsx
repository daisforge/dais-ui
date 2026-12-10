import { Box } from '@ui-kit/components/Box';
import { Button } from '@ui-kit/components/Button';
import { Chip } from '@ui-kit/components/Chip';
import { Collapse } from '@ui-kit/components/Collapse';
import { TabItem, Tabs } from '@ui-kit/components/Tabs';
import { IconClose } from '@ui-kit/icons';
import { useDebouncedValue } from '@ui-kit/utils';
import React, { memo, ReactNode, useRef } from 'react';
import styled, { CSSObject } from 'styled-components';

import { ChipOrGroup } from './ChipOrGroup';
import { listOfFiltersClassNames as cls } from './classNames';
import { AppliedFilterChip } from './components/AppliedFilterChip';
import {
  type FilterChipEditorAdapter,
  useFilterChipEditor,
} from './hooks/useFilterChipEditor';
import { getFilterChipPresentation } from './model/getFilterChipPresentation';
import { Group, isGroup, Item, ItemOrGroup } from './types';
import { useSyncTabsScrollArrows } from './useSyncTabsScrollArrows';
import { useUpdateSize } from './useUpdateSize';

const SIZES = {
  xs: { height: 32, paddingInline: 0 },
};

const BORDER_WIDTH = 1;

// const DURATION = 0.5;

const StyledTabs = styled(Tabs)({
  '&': {
    '& .tabs-clip-scroll': {
      overflowY: 'hidden',
    },
    '& button.tab-item-animated': {
      marginLeft: '8px',

      '&:first-of-type': {
        marginLeft: '0px',
      },
    },
  },
});

export type ListOfFiltersProps = {
  opened: boolean;
  /** Сохраняет отдельные удаляемые значения в группах. @default 'compact' */
  chipPresentation?: 'compact' | 'legacy';
  clearAll: () => void;
  items: ItemOrGroup[];
  size?: 'xs';
  paddingTop?: number;
  /**
   * @default maxLengthInGroup=2
   */
  maxLengthInGroup?: number;
  /**
   * Обрезает название группы фильтров в одну строку с троеточием.
   * @default false
   */
  ellipsisLabel?: boolean;
  sizeOnOpen?: number;
  leftSlot?: ReactNode;
  paddingInline?: number;
  maxHeight?: number;
  extraCss?: React.CSSProperties;
  chipStyle?: (itemOrGroup: ItemOrGroup, item: Item | undefined) => CSSObject;
  renderGroupLabel?: (group: Group) => string;
  renderChipLabel?: (group: Group | null, item: Item) => string;
  /**
   * Показывать ли кнопку "Сбросить все" в блоке примененных фильтров
   * @default true
   */
  showResetAllFiltersButton?: boolean;
};

const ListOfFiltersNotMemo = ({
  opened,
  items,
  chipPresentation = 'compact',
  clearAll,
  size = 'xs',
  paddingTop = 0,
  maxLengthInGroup = 2,
  ellipsisLabel = false,
  sizeOnOpen,
  leftSlot,
  paddingInline,
  maxHeight,
  chipStyle,
  renderGroupLabel,
  renderChipLabel,
  showResetAllFiltersButton = true,
  extraCss = {},
  chipEditor,
  resetAllFiltersAsChip = false,
}: ListOfFiltersProps & {
  chipEditor?: FilterChipEditorAdapter;
  resetAllFiltersAsChip?: boolean;
}) => {
  const SIZE = SIZES[size];
  const curPaddingInline = paddingInline ?? SIZE.paddingInline;
  const curMaxHeight = maxHeight ?? SIZE.height;
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const { refForContainer, maxWidthForCenterElement } = useUpdateSize(
    opened,
    curPaddingInline,
    BORDER_WIDTH,
  );
  // для перерисовки табов - табы без доп отложенного стейт-а не обновляет ui
  useDebouncedValue(opened, 200);
  // Tabs пересчитывает стрелки-скролл только по scroll-событию/при монтировании,
  // но не при изменении списка чипов или ширины контейнера - форсируем пересчёт
  useSyncTabsScrollArrows(refForContainer, opened);

  const listRef = useRef<HTMLDivElement>(null);
  const localPortal = useRef<HTMLDivElement>(null);
  const portal = chipEditor?.portal ?? localPortal;
  const { entries, hiddenEntry, editorFor, restoreFocus } = useFilterChipEditor(
    {
      items,
      opened,
      listRef,
      compact: chipPresentation === 'compact',
      adapter: chipEditor,
    },
  );

  return (
    <div ref={listRef} tabIndex={-1}>
      <Collapse
        isOpen={opened || !!hiddenEntry}
        sizeOnOpen={sizeOnOpen ?? curMaxHeight + paddingTop}
        unMountOnClose
      >
        <Box
          ref={refForContainer}
          className={cls.container}
          $css={{
            display: 'flex',
            paddingInline: curPaddingInline,
            maxHeight: curMaxHeight,
            marginTop: paddingTop,
            // transition: `all ${DURATION}s ease`,
            flexDirection: resetAllFiltersAsChip ? 'row' : 'row-reverse',
            ...extraCss,
          }}
        >
          {/* нужен для корректной работы useUpdateSize */}
          <Box $css="display: inline;">{leftSlot ?? null}</Box>
          <StyledTabs
            className={cls.chipsContainer}
            aria-label="Применённые фильтры"
            view="clear"
            size="xs"
            style={{
              height: curMaxHeight - BORDER_WIDTH,
              flex: resetAllFiltersAsChip ? '0 1 auto' : 1,
              minWidth: 0, // Добавляем стили вместо maxWidthForCenterElement
              overflow: 'hidden', // Добавляем стили вместо maxWidthForCenterElement
              // width: maxWidthForCenterElement, // убираем. в splitView вызывает "дерганье"
            }}
          >
            {entries.map((itemOrGroup, index) => {
              const id =
                (isGroup(itemOrGroup) ? itemOrGroup.groupId : itemOrGroup.id) ??
                index;
              const presentation =
                chipPresentation === 'compact'
                  ? getFilterChipPresentation(itemOrGroup, {
                      chipStyle,
                      renderGroupLabel,
                      renderChipLabel,
                    })
                  : undefined;
              if (presentation) {
                return (
                  <AppliedFilterChip
                    key={id}
                    presentation={presentation}
                    standalone={!chipEditor}
                    editor={editorFor(itemOrGroup, index)}
                    portal={portal}
                    hidden={itemOrGroup === hiddenEntry}
                    restoreFocus={restoreFocus}
                  />
                );
              }

              return (
                <TabItem
                  key={id}
                  view="clear"
                  onClick={(e) => e.preventDefault()}
                >
                  <ChipOrGroup
                    maxLengthInGroup={maxLengthInGroup}
                    ellipsisLabel={ellipsisLabel}
                    itemOrGroup={itemOrGroup}
                    chipStyle={chipStyle}
                    renderGroupLabel={renderGroupLabel}
                    renderChipLabel={renderChipLabel}
                  />
                </TabItem>
              );
            })}
          </StyledTabs>
          <Box
            className={cls.clearButtonBlock}
            $css={
              resetAllFiltersAsChip
                ? 'display: inline-flex; align-items: center; flex-shrink: 0;'
                : 'display: inline-flex; margin-left: auto;'
            }
          >
            {showResetAllFiltersButton &&
              (resetAllFiltersAsChip ? (
                <Chip
                  appearance="transparent"
                  view="default"
                  size="xs"
                  pilled
                  hasClear={false}
                  text="Сбросить все"
                  disabled={!items.length}
                  onClick={clearAll}
                />
              ) : (
                <Button
                  view="clear"
                  size="xs"
                  text="Сбросить все"
                  disabled={!items.length}
                  contentLeft={<IconClose size="xs" color="inherit" />}
                  onClick={clearAll}
                />
              ))}
          </Box>
        </Box>
      </Collapse>
      <div ref={localPortal} />
    </div>
  );
};
export const ListOfFiltersInternal = memo(ListOfFiltersNotMemo);
export const ListOfFilters = memo((props: ListOfFiltersProps) => (
  <ListOfFiltersInternal {...props} />
));
