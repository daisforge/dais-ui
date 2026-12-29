import { mCls } from '@ui-kit/utils';
import React from 'react';
import type { CSSObject, FlattenSimpleInterpolation } from 'styled-components';

import { TableDropdown } from '../../components/TableDropdown/TableDropdown';
import styles from './MassActions.module.css';
import {
  StyledButtonWithDropdown,
  StyledLinkButtonWithDropdown,
} from './styled';
import {
  ButtonProps,
  LinkButtonProps,
  LinkButtonView,
  MassActionButtonProps,
} from './types';

/**
 * Извлекает базовый view из link-префиксного view
 * Например: "linkDefault" -> "default", "linkAccent" -> "accent"
 */
const getLinkButtonView = (view: string | undefined): LinkButtonView => {
  if (typeof view === 'string' && view.startsWith('link')) {
    const baseView = view.slice(4); // Убираем "link" префикс
    // Приводим к lowercase для соответствия типам LinkButtonView
    const normalizedView = baseView.charAt(0).toLowerCase() + baseView.slice(1);
    return normalizedView as LinkButtonView;
  }
  // Если view не начинается с "link", возвращаем как есть
  return (view as LinkButtonView) ?? 'default';
};

// Дефолтные пропсы для MassActionButton (аналогично controlButtonDefaultProps)
const massActionButtonDefaultProps = {
  size: 's',
  view: 'linkDefault',
} as const;

export const MassActionButton = ({
  type,
  view,
  showLabel,
  text,
  buttonStyles,
  dropdown,
  ...buttonProps
}: MassActionButtonProps & {
  showLabel?: boolean;
  buttonStyles?: string | CSSObject | FlattenSimpleInterpolation;
}) => {
  // Определяем тип кнопки: если type не указан, используем linkButton для обратной совместимости
  const buttonType = type ?? 'linkButton';
  const { view: defaultView, ...restDefaultProps } =
    massActionButtonDefaultProps;
  const actualView = view ?? defaultView;
  const buttonText = showLabel ? text : undefined;
  const hasDropdown = !!dropdown;

  let btn: React.ReactElement;

  if (buttonType === 'button') {
    // Используем обычный Button
    const buttonPropsForButton = buttonProps as ButtonProps;
    const finalText = buttonPropsForButton.text ?? buttonText;
    btn = (
      <StyledButtonWithDropdown
        {...restDefaultProps}
        {...buttonPropsForButton}
        view={actualView as ButtonProps['view']}
        text={finalText}
        className={mCls(styles.button, buttonPropsForButton.className)}
        data-has-dropdown={hasDropdown || undefined}
        $buttonStyles={buttonStyles}
      />
    );
  } else {
    // Используем LinkButton (по умолчанию или если type === 'linkButton')
    const actualViewString = String(actualView ?? 'linkDefault');
    const isLinkView = actualViewString.startsWith('link');
    const linkButtonView: LinkButtonView = isLinkView
      ? getLinkButtonView(actualViewString)
      : (actualViewString as LinkButtonView);

    const linkButtonProps = buttonProps as LinkButtonProps;
    btn = (
      <StyledLinkButtonWithDropdown
        {...restDefaultProps}
        {...linkButtonProps}
        view={linkButtonView}
        text={buttonText}
        className={mCls(
          styles.button,
          styles.linkButton,
          linkButtonProps.className,
        )}
        data-has-dropdown={hasDropdown || undefined}
        $buttonStyles={buttonStyles}
      />
    );
  }

  if (dropdown) {
    btn = <TableDropdown {...dropdown}>{btn}</TableDropdown>;
  }

  return btn;
};
