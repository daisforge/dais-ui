import { TabItem, Tabs } from '@ui-kit/components/Tabs';
import { mCls } from '@ui-kit/utils';
import { useState } from 'react';

import styles from './ApprovalCenter.module.css';
import { ApprovalCenterProps } from './ApprovalCenter.types';
import {
  groupByDay,
  isNotNullOrUndefined,
  isTabVariant,
} from './ApprovalCenter.utils';
import { History, LifeCycle, Preview } from './components';
import { APPROVAL_CENTER_TAB, tabNameByType } from './constants';
import { ApprovalCenterContainer } from './styled';

export const ApprovalCenter = (props: ApprovalCenterProps) => {
  const {
    className,
    style,
    $css,
    preview,
    tabs,
    customTabs,
    lifeCycle,
    history,
  } = props;

  const [activeTab, setActiveTab] = useState<string>(tabs.active);

  const getCustomTab = (tab: string) =>
    customTabs?.find((customTab) => customTab.key === tab);

  const availableTabs: string[] = [
    ...tabs.available,
    ...(customTabs?.map((customTab) => customTab.key) ?? []),
  ];

  const shouldShowTabs = availableTabs.length > 1;

  const currentTab = availableTabs.includes(activeTab)
    ? activeTab
    : availableTabs[0];

  const isThereHistory = isNotNullOrUndefined(history);
  const isTherePreview = isNotNullOrUndefined(preview);

  const historyByDay = isThereHistory ? groupByDay(history) : null;

  const getTabTitle = (tab: string) =>
    isTabVariant(tab)
      ? (tabs.titles?.[tab] ?? tabNameByType[tab])
      : getCustomTab(tab)?.title;

  const renderTabContent = (tab: string | undefined) => {
    if (tab === APPROVAL_CENTER_TAB.LIFE_CYCLE) {
      return (
        isNotNullOrUndefined(lifeCycle) && <LifeCycle lifeCycle={lifeCycle} />
      );
    }

    if (tab === APPROVAL_CENTER_TAB.HISTORY) {
      return (
        isNotNullOrUndefined(historyByDay) && (
          <History historyByDay={historyByDay} />
        )
      );
    }

    const customTab = isNotNullOrUndefined(tab) ? getCustomTab(tab) : undefined;

    return (
      isNotNullOrUndefined(customTab) && (
        // Без key React переиспользует дерево соседней вкладки с тем же компонентом,
        // и её состояние (ввод, прокрутка) переходит в эту вкладку
        <div key={customTab.key} className={styles.customTab}>
          {customTab.content}
        </div>
      )
    );
  };

  if (shouldShowTabs) {
    return (
      <ApprovalCenterContainer
        className={mCls(styles.root, className)}
        style={style}
        $css={$css}
      >
        {isTherePreview ? (
          <Preview preview={preview} />
        ) : (
          <>
            <Tabs view="divider" size="s" orientation="horizontal">
              {availableTabs.map((tab) => (
                <TabItem
                  view="divider"
                  key={tab}
                  size="s"
                  selected={tab === currentTab}
                  onClick={() => setActiveTab(tab)}
                >
                  {getTabTitle(tab)}
                </TabItem>
              ))}
            </Tabs>

            <div className={styles.contentWrapper}>
              {renderTabContent(currentTab)}
            </div>
          </>
        )}
      </ApprovalCenterContainer>
    );
  }

  return (
    <ApprovalCenterContainer
      className={mCls(styles.root, className)}
      style={style}
      $css={$css}
    >
      {isTherePreview ? (
        <Preview preview={preview} />
      ) : (
        renderTabContent(currentTab)
      )}
    </ApprovalCenterContainer>
  );
};
