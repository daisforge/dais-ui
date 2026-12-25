import { mCls, useDebouncedValue } from '@ui-kit/utils';
import type { Property } from 'csstype';
import React, {
  type CSSProperties as ReactCSSProperties,
  PropsWithChildren,
  useRef,
} from 'react';
import { CSSObject, CSSProperties } from 'styled-components';

import styles from './Collapse.module.css';
import { StyledCollapseContainer } from './styled';

type CssVariables = Record<`--${string}`, string>;

/** Число — пиксели, как у styled-components для width и height */
const toCssSize = (value: string | number) =>
  typeof value === 'number' ? `${value}px` : value;

export type CollapseProps = PropsWithChildren & {
  /**
   * Состояние открытия/закрытия
   */
  isOpen?: boolean;
  /**
   * Длительность анимации в секундах
   */
  duration?: number;
  /**
   * Тип анимации [MDN](https://developer.mozilla.org/en-US/docs/Web/CSS/transition-timing-function)
   */
  animation?:
    | Property.TransitionTimingFunction
    | {
        open: Property.TransitionTimingFunction;
        close: Property.TransitionTimingFunction;
      };
  /**
   * Размер контейнера в закрытом состоянии
   */
  sizeOnClose?: CSSProperties['width'];
  /**
   * Размер контейнера в открытом состоянии
   */
  sizeOnOpen?: CSSProperties['width'];
  /**
   * Размонтирование элемента при закрытии
   */
  unMountOnClose?: boolean;
  /**
   * Ориентация анимации
   */
  orientation?: 'vertical' | 'horizontal';
  /**
   * Дополнительный класс внешнего контейнера (`.ext-container`) — элемента,
   * размер которого анимируется
   */
  containerClassName?: string;
  /**
   * Инлайн-стили внешнего контейнера (`.ext-container`)
   */
  containerStyle?: ReactCSSProperties;
  /**
   * Дополнительный класс внутреннего контейнера (`.int-container`), в котором
   * лежит контент. В открытом состоянии у элемента есть атрибут `data-opened`:
   * стили открытого состояния — селектор `.your-class[data-opened]`
   */
  contentClassName?: string;
  /**
   * Инлайн-стили внутреннего контейнера (`.int-container`)
   */
  contentStyle?: ReactCSSProperties;
  /**
   * CSS стили внешнего контейнера
   * @deprecated Используйте `containerClassName` или `containerStyle`. Будет удалён в следующей major-версии.
   */
  extContainerCss?: CSSObject;
  /**
   * CSS стили внутреннего контейнера. `always` - применение стилей в любом состоянии.
   * `onOpen` - применение стилей в открытом состоянии.
   * @deprecated Используйте `contentClassName` или `contentStyle`; стили открытого состояния — селектор `[data-opened]` на классе из `contentClassName`. Будет удалён в следующей major-версии.
   */
  intContainerCss?: { always?: CSSObject; onOpen?: CSSObject };
};

export const Collapse = ({
  orientation = 'vertical',
  isOpen,
  children,
  duration = 0.5,
  animation = 'linear',
  sizeOnClose = '0px',
  sizeOnOpen,
  unMountOnClose,
  containerClassName,
  containerStyle,
  contentClassName,
  contentStyle,
  intContainerCss,
  extContainerCss,
}: CollapseProps) => {
  const refInnerContainer = useRef<HTMLDivElement | null>(null);

  // waiting animation for unmounting
  const isOpenDebouncedForClosing = useDebouncedValue(isOpen, duration * 1000);
  // set another state for starting animation
  const isOpenDebouncedForOpening = useDebouncedValue(isOpen, 0);

  const isFinallyClosed = !isOpen && !isOpenDebouncedForClosing;

  if (unMountOnClose && isFinallyClosed) {
    return null;
  }

  const maxSizeOnOpen =
    sizeOnOpen ??
    refInnerContainer.current?.[
      orientation === 'vertical' ? 'clientHeight' : 'clientWidth'
    ] ??
    '200px';

  const isAnimationObject = animation !== null && typeof animation === 'object';

  // Размеры, длительность и функции перехода непрерывные, классы под них не
  // заготовить: они уходят в CSS-переменные, а правила читают их в модуле
  const cssVariables: CssVariables = {
    '--collapse-size-on-open': toCssSize(maxSizeOnOpen),
    '--collapse-size-on-close': toCssSize(sizeOnClose),
    '--collapse-duration': `${duration}s`,
    '--collapse-timing-open': isAnimationObject ? animation.open : animation,
    '--collapse-timing-close': isAnimationObject ? animation.close : animation,
  };
  // Стиль потребителя идёт после переменных: инлайн-стиль сильнее значений
  // из пропсов, как у style в SplitView и Container
  const extContainerStyle: ReactCSSProperties = {
    ...cssVariables,
    ...containerStyle,
  };

  const opened = isOpenDebouncedForOpening || undefined;

  return (
    <StyledCollapseContainer
      className={mCls('ext-container', styles.extContainer, containerClassName)}
      data-orientation={orientation}
      data-opened={opened}
      style={extContainerStyle}
      $css={extContainerCss}
    >
      <StyledCollapseContainer
        ref={refInnerContainer}
        className={mCls('int-container', styles.intContainer, contentClassName)}
        style={contentStyle}
        data-orientation={orientation}
        data-opened={opened}
        $css={{
          ...intContainerCss?.always,
          ...(isOpenDebouncedForOpening && intContainerCss?.onOpen),
        }}
      >
        {children}
      </StyledCollapseContainer>
    </StyledCollapseContainer>
  );
};
