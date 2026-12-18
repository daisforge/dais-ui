import type { ButtonCompProps } from '@ui-kit/components/Button';
import { Dropdown } from '@ui-kit/components/Dropdown';
import { mCls } from '@ui-kit/utils';
import React from 'react';
import { CSSObject, FlattenSimpleInterpolation } from 'styled-components';

import { useMassActionsDropdown } from './dropdownContext';
import styles from './MassActions.module.css';
import {
  StyledButtonWithDropdown,
  StyledLinkButtonWithDropdown,
} from './styled';
import type {
  LinkButtonProps,
  LinkButtonView,
  MassActionsButtonProps,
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

// Дефолтные пропсы для MassActionButton
const massActionButtonDefaultProps = {
  size: 's',
  view: 'linkDefault',
} as const;

export const MassActionsButton = ({
  type,
  view,
  showLabel,
  text,
  buttonStyles,
  dropdown,
  useTableDropdown = false,
  ...buttonProps
}: MassActionsButtonProps & {
  showLabel?: boolean;
  /** @deprecated Используйте `className` или `style`. Будет удалён в следующей major-версии. */
  buttonStyles?: string | CSSObject | FlattenSimpleInterpolation;
  /** Использовать TableDropdown внутри Table; вне Table — обычный Dropdown */
  useTableDropdown?: boolean;
}) => {
  // Table кладёт в контекст TableDropdown уровня модуля, ссылка стабильна.
  // Правило считает созданием компонента любой вызов функции в рендере
  // eslint-disable-next-line @eslint-react/static-components
  const TableDropdown = useMassActionsDropdown();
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
    const buttonPropsForButton = buttonProps as ButtonCompProps;
    const finalText = buttonPropsForButton.text ?? buttonText;
    btn = (
      <StyledButtonWithDropdown
        {...restDefaultProps}
        {...buttonPropsForButton}
        view={actualView as ButtonCompProps['view']}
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
    // Проверяем наличие items (для безопасности, хотя они обязательны в DropdownProps)
    if (dropdown.items && dropdown.items.length > 0) {
      // Для таблицы используем TableDropdown, который подставляет Table
      if (useTableDropdown && TableDropdown) {
        // eslint-disable-next-line @eslint-react/static-components -- см. useMassActionsDropdown выше
        btn = <TableDropdown {...dropdown}>{btn}</TableDropdown>;
      } else {
        // Для standalone используем обычный Dropdown
        // Исключаем пропсы, которые специфичны для TableDropdown ($css обрабатывается отдельно)
        const { $css, ...dropdownPropsForStandalone } = dropdown;
        btn = <Dropdown {...dropdownPropsForStandalone}>{btn}</Dropdown>;
      }
    }
    // Если items нет или пустой массив, не оборачиваем кнопку в dropdown
  }

  return btn;
};
