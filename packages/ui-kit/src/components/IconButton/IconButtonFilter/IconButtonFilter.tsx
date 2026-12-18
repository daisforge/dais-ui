import { Dropdown } from '@ui-kit/components/Dropdown';
import { Icon, IconSettingsFilter } from '@ui-kit/icons';
import { mergeClasses } from '@ui-kit/utils';
import React, { ComponentProps } from 'react';

import { IconButton, type IconButtonProps } from '../IconButton';
import { Circle } from './Circle';
import styles from './IconButtonFilter.module.css';

export type IconButtonFilterProps = IconButtonProps & {
  redSquare?: boolean;
  dropdownProps?: ComponentProps<typeof Dropdown>;
  iconSize?: ComponentProps<typeof Icon>['size'];
};

export const iconButtonFilterClassNames = {
  root: 'IconButtonFilter__root',
} as const;

export const IconButtonFilter = ({
  redSquare,
  dropdownProps,
  iconSize,
  className,
  ...props
}: IconButtonFilterProps) => {
  const jsx = (
    // redSquare в атом не передаём: sc-версия пробрасывала его до <button>,
    // где React отбрасывал атрибут с предупреждением в консоли
    <IconButton view="secondary" size="s" {...props} className={styles.button}>
      <IconSettingsFilter size={iconSize ?? 's'} />
      <Circle visible={redSquare} />
    </IconButton>
  );

  if (!dropdownProps) {
    return jsx;
  }

  return (
    <Dropdown
      className={mergeClasses(iconButtonFilterClassNames.root, className)}
      {...dropdownProps}
    >
      {jsx}
    </Dropdown>
  );
};
