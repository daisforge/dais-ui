import { Dropdown } from '@ui-kit/components/Dropdown';
import {
  EmbeddedButtonBeta,
  EmbeddedButtonBetaCompProps,
} from '@ui-kit/components/EmbeddedButtonBeta';
import {
  Icon,
  IconDotsHorizontalOutline,
  IconDotsVerticalOutline,
} from '@ui-kit/icons';
import React, { ComponentProps, type CSSProperties, forwardRef } from 'react';

import styles from './AnalyticalWidgetIconButtonDots.module.css';

type CssVariables = Record<`--${string}`, string>;

// Интерфейс, а не type: .d.ts ссылается на интерфейс по имени, а type
// разворачивает вместе с пропсами EmbeddedButtonBeta и глобальным JSX из типов
// sdds-finai, которого нет в @types/react 19.
export interface AnalyticalWidgetIconButtonDotsProps extends Omit<
  EmbeddedButtonBetaCompProps,
  'children' | 'ref'
> {
  dropdownProps?: ComponentProps<typeof Dropdown>;
  iconSize?: ComponentProps<typeof Icon>['size'];
  iconOrientation?: 'horizontal' | 'vertical';
  /**
   * Позиционировать кнопку абсолютом в правом верхнем углу ближайшего
   * relative-контейнера. Для потребителей (напр. GridDND рабочих столов),
   * у которых нет доступа к контенту виджета.
   */
  absolute?: boolean;
  /**
   * Отступ (top/right) при `absolute`.
   * @default 12
   */
  absoluteOffset?: number;
}

export const AnalyticalWidgetIconButtonDots = forwardRef<
  HTMLButtonElement,
  AnalyticalWidgetIconButtonDotsProps
>(
  (
    {
      dropdownProps,
      iconSize,
      iconOrientation = 'vertical',
      view = 'default',
      size = 'm',
      absolute = false,
      absoluteOffset = 12,
      style,
      ...props
    },
    ref,
  ) => {
    const DotsIcon =
      iconOrientation === 'vertical'
        ? IconDotsVerticalOutline
        : IconDotsHorizontalOutline;

    const jsx = (
      <EmbeddedButtonBeta
        ref={ref}
        view={view}
        size={size}
        style={style}
        {...props}
      >
        <DotsIcon size={iconSize ?? 's'} />
      </EmbeddedButtonBeta>
    );

    const content = dropdownProps ? (
      <Dropdown {...dropdownProps}>{jsx}</Dropdown>
    ) : (
      jsx
    );

    if (absolute) {
      // Отступ — произвольное число из пропа, класс под него не заготовить:
      // он уходит в CSS-переменную, а правила читают её в модуле
      const offsetVariable: CssVariables = {
        '--analytical-widget-dots-offset': `${absoluteOffset}px`,
      };
      const offsetStyle: CSSProperties = offsetVariable;
      return (
        <div className={styles.absoluteDots} style={offsetStyle}>
          {content}
        </div>
      );
    }

    return content;
  },
);

AnalyticalWidgetIconButtonDots.displayName = 'AnalyticalWidgetIconButtonDots';
