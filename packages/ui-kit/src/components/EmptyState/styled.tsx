import { mCls } from '@ui-kit/utils';
import React, { type ComponentPropsWithoutRef, forwardRef } from 'react';
import styled from 'styled-components';

import styles from './EmptyState.module.css';
import type { EmptyStateProps } from './EmptyState.types';

type EmptyStateRootProps = ComponentPropsWithoutRef<'div'> & {
  centered?: boolean;
};

const EmptyStateRoot = forwardRef<HTMLDivElement, EmptyStateRootProps>(
  ({ centered, className, ...rest }, ref) => (
    <div
      ref={ref}
      {...rest}
      className={mCls(styles.root, className)}
      data-centered={centered || undefined}
    />
  ),
);

EmptyStateRoot.displayName = 'EmptyStateRoot';

/*
 * $css — публичный проп с произвольным CSS от потребителя. Статически его не
 * собрать, поэтому до удаления пропа его применяет тонкая обёртка на
 * styled-components поверх статических стилей.
 *
 * `&&` удваивает класс: порядок, в котором подключаются статический CSS чанка
 * и стили styled-components, не гарантирован (в Storybook CSS чанка идёт
 * позже), а $css должен перекрывать стили модуля, как в sc-версии
 */
export const EmptyStateContainer = styled(EmptyStateRoot)<{
  $css?: EmptyStateProps['$css'];
}>`
  && {
    ${({ $css }) => $css}
  }
`;
