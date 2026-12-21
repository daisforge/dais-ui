import { Dropdown } from '@ui-kit/components/Dropdown';
import { mCls } from '@ui-kit/utils';
import React, { forwardRef } from 'react';
import styled, { css, CSSObject } from 'styled-components';

import { useHeaderContext } from '../../contexts';
import { getTableDropdownConfig } from '../../styles/dropdown-sizes';
import styles from './TableDropdown.module.css';
import { TableDropdownProps } from './types';

/*
 * Статические стили меню — в TableDropdown.module.css. Устаревший `$css` —
 * произвольный CSS от потребителя: статически его не собрать, поэтому до
 * удаления пропа его применяет тонкая обёртка на styled-components. `&&&`
 * утраивает класс: в модуле класс удвоен, а `$css` должен перекрывать стили
 * модуля, как в sc-версии он шёл после них в том же правиле.
 */
const StyledDropdown: React.ComponentType<TableDropdownProps> = styled(
  Dropdown,
)<{ $css?: CSSObject }>`
  ${({ $css }) =>
    $css &&
    css`
      &&& {
        ${$css}
      }
    `}
`;

export const SizedTableDropdown = forwardRef<
  HTMLButtonElement,
  TableDropdownProps
>(({ size, variant, listWidth, className, ...props }, ref) => {
  const { rowSize } = useHeaderContext();
  const config = getTableDropdownConfig(rowSize, size);
  const autoWidth = `calc-size(max-content, clamp(${config.minWidth}px, size, ${config.maxWidth}px))`;
  // Plasma интерполирует число как CSS-строку без единиц измерения.
  const width = typeof listWidth === 'number' ? `${listWidth}px` : listWidth;
  return (
    <StyledDropdown
      {...props}
      ref={ref}
      size={size ?? config.size}
      variant={variant ?? config.variant}
      listWidth={width ?? autoWidth}
      className={mCls(
        styles.dropdown,
        config.size === 's' && styles.sizeS,
        className,
      )}
    />
  );
});

SizedTableDropdown.displayName = 'SizedTableDropdown';
