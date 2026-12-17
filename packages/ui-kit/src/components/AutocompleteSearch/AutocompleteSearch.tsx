import { Autocomplete } from '@ui-kit/components/Autocomplete';
import { EmptyState } from '@ui-kit/components/EmptyState';
import { Typography } from '@ui-kit/components/Typography';
import { IconSearch } from '@ui-kit/icons';
import {
  shadowDownSoftS,
  surfaceSolidCard,
  textSecondary,
} from '@ui-kit/tokens';
import { mCls } from '@ui-kit/utils';
import { useRef } from 'react';

import styles from './AutocompleteSearch.module.css';
import { AutocompleteSearchProps } from './AutocompleteSearch.types';

export const AutocompleteSearch = ({
  placeholder = 'Поиск',
  size = 's',
  value,
  onChange,
  handlerClear,
  onClear,
  disabled,
  readOnly,
  beforeListTotal,
  beforeListTotalEntity,
  className,
  ...restProps
}: AutocompleteSearchProps) => {
  const countRef = useRef(0);

  return (
    <Autocomplete
      value={value}
      placeholder={placeholder}
      size={size}
      view="default"
      onChange={onChange}
      disabled={disabled}
      readOnly={readOnly}
      beforeList={
        (typeof beforeListTotal === 'number' || beforeListTotal) &&
        countRef.current && (
          <Typography variant="BodyS" className={styles.beforeList}>
            Найдено{beforeListTotalEntity ? ` ${beforeListTotalEntity}` : ''}:{' '}
            {typeof beforeListTotal === 'number'
              ? beforeListTotal
              : countRef.current}
          </Typography>
        )
      }
      renderList={(list) => {
        countRef.current = list?.length ?? 0;
        return !list?.length ? (
          <EmptyState
            size="s"
            title="Ничего не нашлось"
            variant="not-result"
            $css={{
              background: surfaceSolidCard,
              borderRadius: '10px',
              boxShadow: shadowDownSoftS,
              padding: '16px 0',
            }}
          />
        ) : undefined;
      }}
      contentLeft={<IconSearch color={textSecondary} size={size} />}
      onClear={onClear ?? handlerClear}
      {...restProps}
      className={mCls(styles.root, className)}
    />
  );
};
