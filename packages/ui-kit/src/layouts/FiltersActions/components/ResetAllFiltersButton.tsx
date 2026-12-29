import { LinkButton, LinkButtonCompProps } from '@ui-kit/components/LinkButton';
import { IconClose } from '@ui-kit/icons';
import React, { type CSSProperties } from 'react';
import styled, { CSSObject } from 'styled-components';

export type ResetAllFiltersButtonProps = LinkButtonCompProps & {
  /** Видимость кнопки */
  isVisible?: boolean;
  /**
   * Кастомные стили
   * @deprecated Используйте `className` или `style`. Будет удалён в следующей major-версии.
   */
  $css?: CSSObject | TemplateStringsArray;
};

export const ResetAllFiltersButton = styled(LinkButton).attrs(
  (props: LinkButtonCompProps & { isVisible?: boolean }) => {
    // Тип задан явно: иначе в .d.ts разворачивается весь CSSProperties
    // (около 430 свойств), а api-extractor теряет в нём имена типов csstype
    const style: CSSProperties = {
      ...props.style,
      visibility: props.isVisible ? 'visible' : 'hidden',
      pointerEvents: props.isVisible ? 'auto' : 'none',
    };
    return {
      view: 'default',
      size: 's',
      text: 'Сбросить фильтры',
      contentLeft: <IconClose size="xs" color="inherit" />,
      style,
    };
  },
)<
  LinkButtonCompProps & {
    isVisible?: boolean;
    /** @deprecated Используйте `className` или `style`. Будет удалён в следующей major-версии. */
    $css?: CSSObject | TemplateStringsArray;
  }
>`
  ${({ $css }) => $css}
`;
