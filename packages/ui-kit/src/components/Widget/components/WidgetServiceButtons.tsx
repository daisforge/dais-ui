import { Box, BoxProps } from '@ui-kit/components/Box';
import { IconButton } from '@ui-kit/components/IconButton';
import { IconClose, IconFullscreenOff, IconFullscreenOn } from '@ui-kit/icons';
import { mCls } from '@ui-kit/utils';
import React, { ComponentProps } from 'react';
import styled from 'styled-components';

import { widgetClassNames as cls } from '../Widget.classNames';
import { useWidgetContainerTypeContext } from '../Widget.ctx';
import styles from '../Widget.module.css';

/**
 * Стили — в Widget.module.css; styled(Box) с пустым шаблоном остаётся ради
 * прежнего типа typeof Box, как у ModalDF.ServiceButtons
 */
export const StyledServiceButtons: typeof Box = styled(Box).attrs({
  className: mCls(cls.serviceButtons, styles.serviceButtons),
})``;

export const WidgetServiceButtons = ({
  fullScreened,
  toggleFullScreened,
  onClose,
  iconButtonsPin,
  ...restProps
}: BoxProps & {
  iconButtonsPin?: ComponentProps<typeof IconButton>['pin'];
  fullScreened?: boolean | null;
  toggleFullScreened?: () => void;
  onClose?: undefined | (() => void);
}) => {
  const fullScreenEnabled = typeof fullScreened === 'boolean';

  const contextContainerType = useWidgetContainerTypeContext();

  const iconButtonPinLast: NonNullable<typeof iconButtonsPin> =
    iconButtonsPin ??
    (contextContainerType === 'splitView' ? 'square-square' : 'circle-circle');

  const IconFullS = fullScreened ? IconFullscreenOff : IconFullscreenOn;

  return (
    <StyledServiceButtons {...restProps}>
      {fullScreenEnabled && (
        <IconButton
          onClick={toggleFullScreened ?? undefined}
          size="xs"
          view="secondary"
          pin={iconButtonPinLast}
          title={
            fullScreened ? 'Выйти из полноэкранного режима' : 'На весь экран'
          }
        >
          <IconFullS size="xs" />
        </IconButton>
      )}
      {onClose && (
        <IconButton
          onClick={onClose}
          size="xs"
          view="secondary"
          pin={iconButtonPinLast}
          title="Закрыть"
        >
          <IconClose size="xs" />
        </IconButton>
      )}
    </StyledServiceButtons>
  );
};
