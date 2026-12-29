import { Popup } from '@ui-kit/components/Popup';
import { mCls } from '@ui-kit/utils';
import { forwardRef, useCallback, useMemo, useState } from 'react';

import { Body } from './components/Body';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { PopupDFContext } from './ctxs';
import styles from './PopupDF.module.css';
import type { PopupDFProps } from './types';
import { getPopupDFResizableConfig } from './utils';

const PopupDFWithRef = forwardRef<HTMLDivElement, PopupDFProps>(
  (
    {
      children,
      opened: openedExternal,
      defaultOpened = false,
      onToggle,
      size = 'm',
      placement = 'center',
      resizable,
      className,
      ...rest
    },
    ref,
  ) => {
    const [openedInternal, setOpenedInternal] = useState(defaultOpened);
    const opened =
      openedExternal === undefined ? openedInternal : openedExternal;

    const handleToggle = useCallback(
      (nextOpened: boolean) => {
        if (openedExternal === undefined) {
          setOpenedInternal(nextOpened);
        }

        onToggle?.(nextOpened);
      },
      [onToggle, openedExternal],
    );

    const handleClose = useCallback(() => {
      handleToggle(false);
    }, [handleToggle]);

    const computedResizable = useMemo(
      () => getPopupDFResizableConfig(resizable, placement),
      [placement, resizable],
    );

    const contextOnClose =
      openedExternal === undefined || onToggle ? handleClose : null;
    const contextValue = useMemo(
      () => ({ onClose: contextOnClose, size }),
      [contextOnClose, size],
    );

    return (
      <PopupDFContext.Provider value={contextValue}>
        <Popup
          {...rest}
          className={mCls(styles.popup, className)}
          ref={ref}
          isOpen={false}
          opened={opened}
          placement={placement}
          resizable={computedResizable}
        >
          <div className={styles.container} data-size={size}>
            {children}
          </div>
        </Popup>
      </PopupDFContext.Provider>
    );
  },
);

export const PopupDF = Object.assign(PopupDFWithRef, {
  Header,
  Body,
  Footer,
});

PopupDF.displayName = 'PopupDF';
