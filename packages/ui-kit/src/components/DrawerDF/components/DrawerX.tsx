import { Drawer } from '@ui-kit/components/Drawer';
import { Overlay } from '@ui-kit/components/Overlay';
import { mCls } from '@ui-kit/utils';
import React, { ReactNode } from 'react';

import { drawerOffset } from '../constants';
import styles from '../DrawerDF.module.css';
import { DrawerDFPropsForStyles, DrawerProps } from '../types';

type DrawerXProps = Omit<DrawerProps, 'ref'> &
  DrawerDFPropsForStyles & { children: ReactNode };

export const DrawerX = ({
  children,
  onOverlayClick,
  className,
  $multipleContents,
  $header,
  $footer,
  ...restProps
}: DrawerXProps) => {
  const closeOnOverlayClick = restProps.closeOnOverlayClick ?? true;

  return (
    <Drawer
      className={mCls(
        styles.drawer,
        $multipleContents && styles.multipleContents,
        $header && styles.withHeader,
        $footer && styles.withFooter,
        className,
      )}
      placement="right"
      overlay={
        <Overlay
          onOverlayClick={(e) => {
            if (closeOnOverlayClick) {
              restProps.onClose?.();
            }
            onOverlayClick?.(e);
          }}
          zIndex="9000"
          backgroundColorProperty="#060A0C47"
        />
      }
      offset={[`${drawerOffset}px`, '0px']}
      asModal
      height="calc(100dvh - 32px)"
      closeOnEsc
      closeOnOverlayClick={closeOnOverlayClick}
      width="576px"
      {...restProps}
    >
      {children}
    </Drawer>
  );
};
