import { Box } from '@ui-kit/components/Box';
import React, { type CSSProperties } from 'react';

import { toCssSize } from '../constants';
import {
  SidebarTabsStateProps,
  useSidebarTabsState,
} from '../useSidebarTabsState';
import { SidebarContentLayout } from './SidebarContentLayout';
import { SidebarTabs } from './SidebarTabs';
import { tableSidebarClassNames as cls } from './TableSidebar.classnames';
import styles from './TableSidebar.module.css';

export type TableSidebarProps = Omit<
  SidebarTabsStateProps,
  'isOpen' | 'toggle'
> & {
  side?: 'left' | 'right';
  children?: React.ReactNode;
  sidebarState: { isOpen: boolean; width: string | number; toggle: () => void };
  preserveMinimumWidth?: boolean;
  $borderRightBottomRadiusRounded?: boolean;
  $borderRightTopRadiusRounded?: boolean;
};

export const TableSidebar: React.FC<TableSidebarProps> = ({
  side = 'right',
  sidebarState: { isOpen, toggle, width },
  preserveMinimumWidth = false,
  children,
  $borderRightBottomRadiusRounded,
  $borderRightTopRadiusRounded,
  ...tabProps
}) => {
  const { selectedTab, displayedTab, handleTabChange } = useSidebarTabsState({
    ...tabProps,
    isOpen,
    toggle,
  });

  // Ширина непрерывная: классом её не задать, она уходит в переменную.
  // CSSProperties не описывает пользовательские свойства, отсюда приведение
  const rootStyle = {
    '--table-sidebar-content-width': toCssSize(width),
  } as CSSProperties;
  const openAttr = isOpen || undefined;

  return (
    <Box
      className={styles.root}
      data-table-sidebar={side}
      data-open={openAttr}
      data-preserve-min-width={preserveMinimumWidth || undefined}
      data-round-top={$borderRightTopRadiusRounded || undefined}
      data-round-bottom={$borderRightBottomRadiusRounded || undefined}
      style={rootStyle}
    >
      <Box
        className={styles.togglePanel}
        data-side={side}
        data-open={openAttr}
        aria-label={isOpen ? 'Скрыть сайдбар' : 'Показать сайдбар'}
      >
        <SidebarTabs
          tabs={tabProps.sidebarTabs}
          side={side}
          activeTabId={isOpen ? selectedTab : null}
          onTabChange={handleTabChange}
        />
      </Box>

      {/* Контент сохраняем для анимации. aria-hidden исключает чтение скринридером, inert — фокус и взаимодействие. */}
      <Box
        className={styles.content}
        data-open={openAttr}
        key={displayedTab?.id ?? null}
        aria-hidden={!isOpen}
        {...(!isOpen ? { inert: '' } : {})}
      >
        <div className={cls.tableSidebarContent}>
          <SidebarContentLayout
            title={displayedTab?.title ?? displayedTab?.label ?? ''}
            titleRightSlot={displayedTab?.titleRightSlot}
            domMetadata={displayedTab?.domMetadata}
            onClose={toggle}
          >
            {displayedTab?.content ?? children}
          </SidebarContentLayout>
        </div>
      </Box>
    </Box>
  );
};
