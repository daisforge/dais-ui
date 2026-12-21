import { Checkbox } from '@ui-kit/components/Checkbox';
import { useId } from 'react';

import type { SIZE } from '../../styles';
import { getTableDropdownConfig } from '../../styles/dropdown-sizes';
import { useFocusSearchInput } from '../use-focus-search-input';
import { inputStopPropagation } from '../utils';
import styles from './combobox.module.css';
import {
  StyledListItem,
  StyledSearchBlockFilter,
  StyledTotalListItemContainer,
} from './styled';

export function SearchInput({
  size,
  tabIndex,
  value,
  onChange,
}: {
  size: 'xs' | 's';
  tabIndex?: number;
  value: string;
  onChange: (value: string) => void;
}) {
  const ref = useFocusSearchInput();
  return (
    <StyledSearchBlockFilter
      data-table-filter-search
      ref={ref}
      size={size}
      autoComplete="off"
      tabIndex={tabIndex}
      value={value}
      onChange={(event) => onChange(event.target.value)}
      onClick={(event) => event.stopPropagation()}
      onKeyDown={inputStopPropagation}
    />
  );
}

export function SelectAll({
  size,
  checked,
  indeterminate,
  dividerBefore,
  onChange,
}: {
  size: SIZE;
  checked: boolean;
  indeterminate: boolean;
  dividerBefore: boolean;
  onChange: () => void;
}) {
  const id = useId();
  return (
    <StyledTotalListItemContainer $listIsNonEmpty $beforeList={dividerBefore}>
      <StyledListItem as="div" $size={size} $selected={checked}>
        <Checkbox
          id={id}
          focused
          aria-label="Выбрать всё"
          checked={checked}
          indeterminate={indeterminate}
          size={getTableDropdownConfig(size).checkboxSize}
          onChange={onChange}
        />
        <label className={styles.selectAllLabel} htmlFor={id}>
          Выбрать всё
        </label>
      </StyledListItem>
    </StyledTotalListItemContainer>
  );
}
