import {
  BLOCK_GRADIENT_VAR_BOTTOM,
  BLOCK_GRADIENT_VAR_LEFT,
  BLOCK_GRADIENT_VAR_RIGHT,
  type BlockGradientScrollVariant,
} from '@ui-kit/mixins/blockGradientScroll';
import { mCls } from '@ui-kit/utils';
import React, {
  type ComponentProps,
  forwardRef,
  type ReactNode,
  useLayoutEffect,
  useRef,
} from 'react';
import styled, {
  type CSSObject,
  type FlattenSimpleInterpolation,
} from 'styled-components';

import styles from './BlockGradientScroll.module.css';
import { cls } from './constans';
import { useCombinedRef } from './hooks';

export type BlockGradientScrollProps = Omit<
  ComponentProps<'div'>,
  'children' | 'ref'
> & {
  /**
   * Контент внутри scroll-контейнера
   */
  children?: ReactNode;
  /**
   * Кастомные стили styled-components.
   *
   * @remarks
   * Приоритет стилей (от низкого к высокому):
   * 1. Базовые стили компонента
   * 2. `$css` (styled-components стили)
   * 3. `className` (CSS классы)
   * 4. `style` (inline стили) — наивысший приоритет
   *
   * Padding из `style` автоматически подхватывается для градиента.
   * @deprecated Используйте `className` или `style`. Будет удалён в следующей major-версии.
   */
  $css?: string | CSSObject | FlattenSimpleInterpolation;
  /**
   * Варианты отображения градиента, white | gray. По умолчанию white
   */
  variant?: BlockGradientScrollVariant;
};

/*
 * Статические стили — в BlockGradientScroll.module.css. $css — публичный проп
 * с произвольным CSS от потребителя: статически его не собрать, поэтому до
 * удаления пропа его применяет тонкая обёртка на styled-components.
 *
 * В отличие от других компонентов $css здесь без `&&`: в sc-версии миксин
 * шёл после $css в том же правиле, и его padding: 0 перекрывал padding из
 * $css, а padding из className и style работал. Это поведение видно в
 * stories (StylingMethods), поэтому сброс padding остался здесь, сразу после
 * $css, в правиле с одним классом — как раньше.
 */
const Container = styled.div<{
  $css?: string | CSSObject | FlattenSimpleInterpolation;
}>`
  ${({ $css }) => $css}
  padding: 0;
`;

export const BlockGradientScroll = forwardRef<
  HTMLDivElement,
  BlockGradientScrollProps
>(
  (
    { children, $css, className, style, variant = 'white', ...restProps },
    ref,
  ) => {
    const internalRef = useRef<HTMLDivElement>(null);

    useLayoutEffect(() => {
      const el = internalRef.current;
      if (!el) return undefined;

      const updateCSSVars = () => {
        const computed = getComputedStyle(el);

        el.style.setProperty(BLOCK_GRADIENT_VAR_LEFT, computed.paddingLeft);
        el.style.setProperty(BLOCK_GRADIENT_VAR_RIGHT, computed.paddingRight);
        el.style.setProperty(BLOCK_GRADIENT_VAR_BOTTOM, computed.paddingBottom);
      };

      updateCSSVars();

      const observer = new ResizeObserver(updateCSSVars);
      observer.observe(el);

      return () => {
        observer.disconnect();
      };
    }, []);

    const combinedRef = useCombinedRef(ref, internalRef);

    return (
      <Container
        ref={combinedRef}
        $css={$css}
        className={mCls(cls.container, styles.root, className)}
        style={style}
        {...restProps}
        data-variant={variant}
      >
        {children}
      </Container>
    );
  },
);
