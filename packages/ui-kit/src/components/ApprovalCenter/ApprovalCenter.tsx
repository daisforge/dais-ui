import { TabItem, Tabs } from '@ui-kit/components/Tabs';
import { useState } from 'react';

import { ApprovalCenterProps } from './ApprovalCenter.types';
import {
  groupByDay,
  isNotNullOrUndefined,
  isTabVariant,
} from './ApprovalCenter.utils';
import { History, LifeCycle, Preview } from './components';
import { tabNameByType } from './constants';
import {
  ApprovalCenterContainer,
  ApprovalCenterContentWrapper,
  CustomTabContainer,
} from './styled';

export const ApprovalCenter = (props: ApprovalCenterProps) => {
  const { className, $css, preview, tabs, customTabs, lifeCycle, history } =
    props;

  const [activeTab, setActiveTab] = useState(tabs.active);

  const getCustomTab = (tab: string) =>
    customTabs?.find((customTab) => customTab.key === tab);

  // Ключ без описания в customTabs пропускаем, иначе в шапке появится пустая вкладка
  const availableTabs = tabs.available.filter(
    (tab) => isTabVariant(tab) || isNotNullOrUndefined(getCustomTab(tab)),
  );

  const shouldShowTabs = availableTabs.length > 1;

  const currentTab = availableTabs.includes(activeTab)
    ? activeTab
    : availableTabs[0];

  const isThereHistory = isNotNullOrUndefined(history);
  const isTherePreview = isNotNullOrUndefined(preview);

  const historyByDay = isThereHistory ? groupByDay(history) : null;

  const getTabTitle = (tab: string) =>
    isTabVariant(tab)
      ? tabs.titles?.[tab] ?? tabNameByType[tab]
      : getCustomTab(tab)?.title;

  const renderTabContent = (tab: string | undefined) => {
    if (tab === 'LIFE_CYCLE') {
      return (
        isNotNullOrUndefined(lifeCycle) && <LifeCycle lifeCycle={lifeCycle} />
      );
    }

    if (tab === 'HISTORY') {
      return (
        isNotNullOrUndefined(historyByDay) && (
          <History historyByDay={historyByDay} />
        )
      );
    }

    const customTab = isNotNullOrUndefined(tab) ? getCustomTab(tab) : undefined;

    return (
      isNotNullOrUndefined(customTab) && (
        <CustomTabContainer>{customTab.content}</CustomTabContainer>
      )
    );
  };

  if (shouldShowTabs) {
    return (
      <ApprovalCenterContainer className={className} $css={$css}>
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

            <ApprovalCenterContentWrapper>
              {renderTabContent(currentTab)}
            </ApprovalCenterContentWrapper>
          </>
        )}
      </ApprovalCenterContainer>
    );
  }

  return (
    <ApprovalCenterContainer className={className} $css={$css}>
      {isTherePreview ? (
        <Preview preview={preview} />
      ) : (
        renderTabContent(currentTab)
      )}
    </ApprovalCenterContainer>
  );
};
