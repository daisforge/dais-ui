import { Button, type ButtonCompProps } from '@ui-kit/components/Button';
import { Icon, IconSettingsFilter } from '@ui-kit/icons';
import React, { ComponentProps } from 'react';
import styled from 'styled-components';

import { Circle } from './Circle';
import styles from './FiltersButton.module.css';

export type FiltersActionsFiltersButtonProps = ButtonCompProps & {
  redSquare?: boolean;
  hideLabel?: boolean;
  iconSize?: ComponentProps<typeof Icon>['size'];
};

// Стили — в FiltersButton.module.css. styled(Button) с пустым шаблоном
// остаётся ради публичного типа StyledComponent до major-версии
export const FiltersActionsFiltersButton = styled(Button).attrs(
  ({
    redSquare,
    hideLabel = false,
    size,
    iconSize,
    children,
    ...props
  }: FiltersActionsFiltersButtonProps) => ({
    view: 'secondary',
    size: size ?? 's',
    type: 'button',
    contentLeft: !hideLabel && <IconSettingsFilter size={iconSize ?? 's'} />,
    children: (
      <>
        {children ?? (!hideLabel && (props.text ?? 'Ещё фильтры'))}
        {hideLabel && <IconSettingsFilter size={iconSize ?? 's'} />}
        <Circle visible={redSquare} />
      </>
    ),
    ...props,
    // Класс модуля — после спреда, иначе его перезапишет className из props.
    // className потребителя styled-components добавит к итоговому сам
    className: styles.root,
  }),
)<{
  redSquare?: boolean;
}>``;
