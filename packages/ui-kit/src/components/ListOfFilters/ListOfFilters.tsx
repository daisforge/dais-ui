import { Box } from '@ui-kit/components/Box';
import { Button } from '@ui-kit/components/Button';
import { Chip } from '@ui-kit/components/Chip';
import { Collapse } from '@ui-kit/components/Collapse';
import { TabItem, Tabs } from '@ui-kit/components/Tabs';
import { IconClose } from '@ui-kit/icons';
import { mCls, useDebouncedValue } from '@ui-kit/utils';
import React, { CSSProperties, memo, ReactNode, useRef } from 'react';
import { CSSObject } from 'styled-components';

import { ChipOrGroup } from './ChipOrGroup';
import { listOfFiltersClassNames as cls } from './classNames';
import { AppliedFilterChip } from './components/AppliedFilterChip';
import { CompactFilterChipSlots } from './components/CompactFilterChipSlots';
import { Container } from './components/styled';
import {
  type FilterChipEditorAdapter,
  useFilterChipEditor,
} from './hooks/useFilterChipEditor';
import styles from './ListOfFilters.module.css';
import { getFilterChipPresentation } from './model/getFilterChipPresentation';
import { Group, isGroup, Item, ItemOrGroup } from './types';
import { useSyncTabsScrollArrows } from './useSyncTabsScrollArrows';
import { useUpdateSize } from './useUpdateSize';

const SIZES = {
  xs: { height: 32, paddingInline: 0 },
};

const BORDER_WIDTH = 1;

// const DURATION = 0.5;

type CssVariables = Record<`--${string}`, string>;

/** Отступы и высота непрерывные — уходят в CSS-переменные, правило читает их в модуле */
const getContainerStyle = (
  paddingInline: number,
  maxHeight: number,
  marginTop: number,
): CSSProperties => {
  const cssVariables: CssVariables = {
    '--list-of-filters-padding-inline': `${paddingInline}px`,
    '--list-of-filters-max-height': `${maxHeight}px`,
    '--list-of-filters-margin-top': `${marginTop}px`,
  };
  return cssVariables;
};

export type ListOfFiltersProps = {
  opened: boolean;
  /**
   * В `legacy` видимые значения группы можно удалять по одному.
   * В `compact` один чип показывает всё значение фильтра и может открыть редактор.
   * @default 'compact'
   */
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
  /**
   * Стили чипа фильтра. В `compact` — стили чипа всего поля, в `legacy` —
   * инлайн-стили чипа значения.
   * @deprecated Используйте `chipClassName`. Будет удалён в следующей major-версии.
   */
  chipStyle?: (itemOrGroup: ItemOrGroup, item: Item | undefined) => CSSObject;
  /**
   * Класс чипа фильтра. Аргументы — как у `chipStyle`, класс добавляется к
   * тому же элементу вместе с `listOfFiltersClassNames.chip`. Собственные
   * стили чипа перекрывайте селектором специфичнее одного класса, например
   * `.list-of-filters__chip.my-chip`.
   */
  chipClassName?: (
    itemOrGroup: ItemOrGroup,
    item: Item | undefined,
  ) => string | undefined;
  renderGroupLabel?: (group: Group) => string;
  renderChipLabel?: (group: Group | null, item: Item) => string;
  /**
   * Включает общий сброс. В `compact` чип появляется при двух и более видимых чипах фильтров.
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
  chipClassName,
  renderGroupLabel,
  renderChipLabel,
  showResetAllFiltersButton = true,
  extraCss = {},
  chipEditor,
}: ListOfFiltersProps & {
  chipEditor?: FilterChipEditorAdapter;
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

  const compact = chipPresentation === 'compact';
  const visibleChipCount = compact
    ? items.reduce(
        (count, entry) =>
          count +
          (isGroup(entry) && !entry.chip
            ? entry.items.slice(0, maxLengthInGroup).length
            : 1),
        0,
      )
    : 0;
  const showResetAll =
    showResetAllFiltersButton && (!compact || visibleChipCount >= 2);
  const listRef = useRef<HTMLDivElement>(null);
  const previousControl = useRef<HTMLElement | null>(null);
  const localPortal = useRef<HTMLDivElement>(null);
  const portal = chipEditor?.portal ?? localPortal;
  const { entries, hiddenEntry, editorFor, restoreFocus } = useFilterChipEditor(
    {
      items,
      opened,
      listRef,
      previousControl,
      compact,
      adapter: chipEditor,
    },
  );

  const chips = entries.map((itemOrGroup, index) => {
    const id =
      (isGroup(itemOrGroup) ? itemOrGroup.groupId : itemOrGroup.id) ?? index;
    const presentation = compact
      ? getFilterChipPresentation(itemOrGroup, {
          chipStyle,
          chipClassName,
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

    const chip = (
      <ChipOrGroup
        maxLengthInGroup={maxLengthInGroup}
        ellipsisLabel={ellipsisLabel}
        itemOrGroup={itemOrGroup}
        chipStyle={chipStyle}
        chipClassName={chipClassName}
        renderGroupLabel={renderGroupLabel}
        renderChipLabel={renderChipLabel}
      />
    );

    if (compact) {
      return <React.Fragment key={id}>{chip}</React.Fragment>;
    }

    return (
      <TabItem key={id} view="clear" onClick={(e) => e.preventDefault()}>
        {chip}
      </TabItem>
    );
  });

  const filterList = (
    <Collapse
      isOpen={opened || !!hiddenEntry}
      sizeOnOpen={sizeOnOpen ?? curMaxHeight + paddingTop}
      unMountOnClose
    >
      <Container
        ref={refForContainer}
        className={mCls(styles.container, cls.container)}
        data-compact={compact || undefined}
        style={getContainerStyle(curPaddingInline, curMaxHeight, paddingTop)}
        $extraCss={extraCss}
      >
        {/* нужен для корректной работы useUpdateSize */}
        <Box className={styles.leftSlot}>{leftSlot ?? null}</Box>
        <Tabs
          className={mCls(styles.tabs, cls.chipsContainer)}
          aria-label="Применённые фильтры"
          role={compact ? 'group' : 'tablist'}
          view="clear"
          size="xs"
          style={{
            height: curMaxHeight - BORDER_WIDTH,
            flex: compact ? '0 1 auto' : 1,
            minWidth: 0, // Добавляем стили вместо maxWidthForCenterElement
            overflow: 'hidden', // Добавляем стили вместо maxWidthForCenterElement
            // width: maxWidthForCenterElement, // убираем. в splitView вызывает "дерганье"
          }}
        >
          {compact ? (
            <CompactFilterChipSlots>{chips}</CompactFilterChipSlots>
          ) : (
            chips
          )}
        </Tabs>
        <Box
          className={mCls(styles.clearButtonBlock, cls.clearButtonBlock)}
          data-compact={compact || undefined}
        >
          {showResetAll &&
            (compact ? (
              <Chip
                appearance="transparent"
                view="default"
                size="xs"
                pilled
                hasClear={false}
                text="Сбросить фильтры"
                onClick={(event) => {
                  clearAll();
                  restoreFocus(event.currentTarget, true);
                }}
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
      </Container>
    </Collapse>
  );

  if (!compact) return filterList;

  return (
    <div
      ref={listRef}
      className={styles.compactRoot}
      onFocusCapture={({ currentTarget, relatedTarget }) => {
        if (
          relatedTarget instanceof HTMLElement &&
          relatedTarget !== currentTarget.ownerDocument.body &&
          !currentTarget.contains(relatedTarget)
        )
          previousControl.current = relatedTarget;
      }}
    >
      {filterList}
      {!chipEditor?.portal && (opened || !!hiddenEntry) && (
        <div ref={localPortal} />
      )}
    </div>
  );
};
export const ListOfFiltersInternal = memo(ListOfFiltersNotMemo);
export const ListOfFilters = memo((props: ListOfFiltersProps) => (
  <ListOfFiltersInternal {...props} />
));
