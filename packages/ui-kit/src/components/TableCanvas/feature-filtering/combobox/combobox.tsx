import { Box } from '@ui-kit/components/Box';
import { Checkbox } from '@ui-kit/components/Checkbox';
import { EmptyState } from '@ui-kit/components/EmptyState';
import { IconDone } from '@ui-kit/icons';
import { textAccent } from '@ui-kit/tokens';
import { createSafeResizeObserver } from '@ui-kit/utils/createSafeResizeObserver';
import { ReactNode, useLayoutEffect, useMemo, useRef, useState } from 'react';

import { SIZE } from '../../styles';
import { getTableDropdownConfig } from '../../styles/dropdown-sizes';
import type { TableFilterListControls } from '../filtering.type';
import { RenderSlot } from '../render-slot';
import { SearchInput, SelectAll } from './filter-controls';
import {
  EmptyListItem,
  ListWithSlots,
  SlotBlock,
  StyledList,
  StyledListItem,
} from './styled';

type Single = {
  mode?: 'single';
  value: string;
  onChange: (v: string) => void;
};
type Multiple = {
  mode?: 'multiple';
  /** Выбранные значения. Пустому выбору соответствует массив []. */
  value: string[];
  onChange: (v: string[]) => void;
};

function isSingle(
  m: 'single' | 'multiple',
  _onChange: ((v: string[]) => void) | ((v: string) => void),
): _onChange is (v: string) => void {
  return m === 'single';
}

/** Список вариантов фильтра TableCanvas с одиночным или множественным выбором и слотами над и под вариантами. */
export const ComboboxX = ({
  value,
  onChange,
  mode = 'single',
  options,
  tabIndex,
  beforeList,
  listControls = 'default',
  afterList,
  size = 'medium',
  listMaxHeight = '360px',
  width,
}: (Single | Multiple) & {
  options: { text: string; value: string }[];
  tabIndex?: number | undefined;
  size?: SIZE;
  /**
   * Верхний блок списка. Принимает JSX или функцию с готовыми search и selectAll.
   * В режиме 'slots' функция сама задаёт их порядок. Без слота видны только варианты.
   * @example beforeList={({ search, selectAll }) => <>{search}{selectAll}</>}
   */
  beforeList?: ReactNode | ((controls: TableFilterListControls) => ReactNode);
  /**
   * 'default' закрепляет поиск над общим списком. В 'slots' переданные блоки закреплены,
   * готовые поиск и массовый выбор доступны в beforeList.
   * @default 'default'
   */
  listControls?: 'default' | 'slots';
  /** Нижний блок после вариантов. В режиме slots остаётся на месте при прокрутке. */
  afterList?: ReactNode;
  /** Высота вариантов вместе со слотами. Автоматический поиск располагается над этой областью. @default '360px' */
  listMaxHeight?: string;
  width?: string;
}) => {
  const selectedLabel = useMemo(
    () => String(options.find((o) => o.value === value)?.text ?? ''),
    [options, value],
  );
  const [inputValue, setInputValue] = useState(selectedLabel);
  const filteredOptions = useMemo(() => {
    if (!inputValue || (mode === 'single' && inputValue === selectedLabel))
      return options;
    const query = inputValue.toLowerCase();
    return options.filter((o) => String(o.text).toLowerCase().includes(query));
  }, [inputValue, mode, options, selectedLabel]);

  const selected = useMemo(
    () => new Set(Array.isArray(value) ? value : []),
    [value],
  );
  const { checkboxSize, iconSize, iconWidth } = getTableDropdownConfig(size);
  const checked =
    options.length > 0 && options.every((o) => selected.has(o.value));
  const search = (
    <SearchInput
      size={getTableDropdownConfig(size).searchSize}
      tabIndex={tabIndex}
      value={inputValue}
      onChange={setInputValue}
    />
  );
  const selectAll =
    !isSingle(mode, onChange) && filteredOptions.length > 1 ? (
      <SelectAll
        size={size}
        checked={checked}
        indeterminate={!checked && options.some((o) => selected.has(o.value))}
        dividerBefore={listControls === 'default' && !!beforeList}
        onChange={() => {
          setInputValue('');
          const available = new Set(options.map((option) => option.value));
          const outsideList = [...selected].filter((id) => !available.has(id));
          onChange(checked ? outsideList : [...outsideList, ...available]);
        }}
      />
    ) : null;
  const automatic = listControls === 'default';
  const beforeRef = useRef<HTMLDivElement>(null);
  const afterRef = useRef<HTMLDivElement>(null);
  const [slotsHeight, setSlotsHeight] = useState(0);

  useLayoutEffect(() => {
    const before = beforeRef.current;
    const after = afterRef.current;
    if (automatic || !before || !after) return undefined;
    // Размер произвольного JSX меняется при переносе текста, поиске и загрузке содержимого.
    const measure = () =>
      setSlotsHeight(before.offsetHeight + after.offsetHeight);
    measure();
    if (typeof ResizeObserver === 'undefined') return undefined;
    const observer = createSafeResizeObserver(measure);
    observer.observe(before);
    observer.observe(after);
    return () => observer.disconnect();
  }, [automatic]);

  return (
    <Box $css={{ width: width ?? 'unset' }}>
      {automatic && search}
      <ListWithSlots
        $maxHeight={listMaxHeight}
        $pinned={!automatic}
        $slotsHeight={slotsHeight}
        $size={size}
      >
        <SlotBlock ref={beforeRef}>
          {typeof beforeList === 'function' ? (
            <RenderSlot
              render={() =>
                beforeList(
                  automatic
                    ? { search: null, selectAll: null }
                    : { search, selectAll },
                )
              }
            />
          ) : (
            beforeList
          )}
          {automatic && selectAll}
        </SlotBlock>
        <StyledList
          $maxHeight={listMaxHeight}
          role="listbox"
          aria-label="Варианты фильтра"
          aria-multiselectable={mode === 'multiple'}
        >
          {filteredOptions.length === 0 ? (
            <EmptyListItem role="presentation" $size={size}>
              <EmptyState
                size="s"
                variant="not-result"
                title="Ничего не найдено"
              />
            </EmptyListItem>
          ) : (
            filteredOptions.map((o, index) => {
              const itemIsSelected =
                mode === 'single' ? o.value === value : selected.has(o.value);

              const itemOnClick = () => {
                if (isSingle(mode, onChange)) {
                  onChange(o.value);
                  setInputValue(String(o.text));
                  return;
                }
                const next = new Set(selected);
                if (itemIsSelected) next.delete(o.value);
                else next.add(o.value);
                onChange([...next]);
              };

              return (
                <StyledListItem
                  $size={size}
                  $selected={itemIsSelected}
                  key={o.value}
                  role="option"
                  aria-selected={itemIsSelected}
                  tabIndex={index === 0 ? 0 : -1}
                  onKeyDown={(event) => {
                    if (event.key === 'Enter' || event.key === ' ') {
                      event.preventDefault();
                      itemOnClick();
                    }
                    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
                      event.preventDefault();
                      const adjacent =
                        event.key === 'ArrowDown'
                          ? event.currentTarget.nextElementSibling
                          : event.currentTarget.previousElementSibling;
                      if (adjacent instanceof HTMLElement) adjacent.focus();
                    }
                  }}
                  onClick={itemOnClick}
                >
                  {mode === 'single' && (
                    <span
                      style={{
                        width: iconWidth,
                        minWidth: iconWidth,
                        display: 'inline-flex',
                        justifyContent: 'center',
                        alignItems: 'center',
                        visibility: itemIsSelected ? 'visible' : 'hidden',
                      }}
                    >
                      <IconDone size={iconSize} color={textAccent} />
                    </span>
                  )}
                  {mode === 'multiple' && (
                    <Checkbox
                      checked={itemIsSelected}
                      onChange={() => {}}
                      size={checkboxSize}
                      style={{
                        pointerEvents: 'none',
                      }}
                    />
                  )}
                  {o.text}
                </StyledListItem>
              );
            })
          )}
        </StyledList>
        <SlotBlock ref={afterRef}>{afterList}</SlotBlock>
      </ListWithSlots>
    </Box>
  );
};
