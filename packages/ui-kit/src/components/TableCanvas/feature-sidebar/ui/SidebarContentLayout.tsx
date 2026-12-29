import { Box } from '@ui-kit/components/Box';
import { IconButton } from '@ui-kit/components/IconButton';
import { TypographyWithAutoTooltip } from '@ui-kit/components/Typography';
import { IconClose } from '@ui-kit/icons';
import React, { FC, PropsWithChildren } from 'react';

import { DomMetadata } from '../../types/additional.type';
import { DOM_METADATA_ACTIONS } from '../../types/dom-metadata-actions';
import { tableSidebarClassNames as cls } from './TableSidebar.classnames';
import styles from './TableSidebar.module.css';

export const SidebarContentLayout: FC<
  PropsWithChildren<{
    title: string;
    titleRightSlot?: React.ReactNode;
    domMetadata?: DomMetadata;
    onClose: () => void;
  }>
> = ({ title, titleRightSlot, domMetadata, children, onClose }) => (
  <div className={styles.layout}>
    <div className={styles.layoutHeader}>
      <Box className={styles.title}>
        <TypographyWithAutoTooltip
          variant="H4"
          bold
          lines={1}
          tooltipText={title}
          tooltipProps={{
            placement: 'top',
          }}
        >
          {title}
        </TypographyWithAutoTooltip>
        {titleRightSlot}
      </Box>
      <div className={cls.tableSidebarCloseButton}>
        <IconButton
          onClick={(e: React.MouseEvent<HTMLElement>) => {
            onClose();
            domMetadata?.onClick?.(e, {
              action: DOM_METADATA_ACTIONS.CLOSE_SIDEBAR,
            });
          }}
          size="xs"
          view="secondary"
          pin="circle-circle"
          title="Закрыть"
        >
          <IconClose size="xs" />
        </IconButton>
      </div>
    </div>
    <div className={styles.layoutContent}>{children}</div>
  </div>
);
