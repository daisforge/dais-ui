import { Box } from '@ui-kit/components/Box';
import { IconButton } from '@ui-kit/components/IconButton';
import { IconClose, IconFullscreenOff, IconFullscreenOn } from '@ui-kit/icons';
import { mCls } from '@ui-kit/utils';
import React, { ComponentProps, useContext } from 'react';
import styled from 'styled-components';

import { cls } from '../classNames';
import { FullScreenedCtx, FullScreenedToggleCtx, OnCloseCtx } from '../ctxs';
import styles from '../ModalDF.module.css';

/**
 * Компонент скрывается, если вставлен внутрь [`StyledLeft`](../styled.ts).
 * Стили — в ModalDF.module.css; styled(Box) с пустым шаблоном остаётся ради
 * публичного типа ModalDFServiceButtonsProps до major-версии
 */
export const StyledServiceButtons = styled(Box).attrs({
  className: mCls(cls.serviceButtons, styles.serviceButtons),
})<{ hasBackground?: boolean }>``;
export type ModalDFServiceButtonsProps = ComponentProps<
  typeof StyledServiceButtons
>;

export const ServiceButtons = ({
  hasBackground = true,
  className,
  ...restProps
}: ModalDFServiceButtonsProps) => {
  const fullScreened = useContext(FullScreenedCtx);
  const toggleFullScreened = useContext(FullScreenedToggleCtx);
  const onClose = useContext(OnCloseCtx);

  const fullScreenEnabled = fullScreened !== null;

  const IconFullS = fullScreened ? IconFullscreenOff : IconFullscreenOn;

  return (
    <StyledServiceButtons
      hasBackground={hasBackground}
      {...restProps}
      className={mCls(hasBackground && styles.withBackground, className)}
    >
      {fullScreenEnabled && (
        <IconButton
          onClick={toggleFullScreened ?? undefined}
          size="xs"
          view="secondary"
          pin="circle-circle"
          title={
            fullScreened ? 'Выйти из полноэкранного режима' : 'На весь экран'
          }
        >
          <IconFullS size="xs" />
        </IconButton>
      )}
      <IconButton
        onClick={onClose ?? undefined}
        size="xs"
        view="secondary"
        pin="circle-circle"
        title="Закрыть"
      >
        <IconClose size="xs" />
      </IconButton>
    </StyledServiceButtons>
  );
};
