// Сгенерировано из репозитория Plasma, вручную не править: npm run sdds-stories:sync
import { sddsDecorators, sddsParameters } from '../../../../src/utils/sddsFinaiStories';
import type { ComponentProps } from 'react';
import type { Meta } from '@storybook/react-vite';
import { getTabsStories } from '@salutejs/plasma-sb-utils';

import { Dropdown } from '@ui-kit/components/Dropdown';
import { Counter } from '@ui-kit/components/Counter';

import { Tabs } from '@ui-kit/components/Tabs';
import { TabItem, IconTabItem } from '@ui-kit/components/Tabs';
import { config as horizontalConfig } from '@sdds-finai-dist/components/Tabs/horizontal/HorizontalTabItem.config';
import { config as verticalConfig } from '@sdds-finai-dist/components/Tabs/vertical/VerticalTabItem.config';

type TabsProps = ComponentProps<typeof Tabs>;

const { meta: META, Default, HeaderTabs } = getTabsStories({
    component: Tabs,
    tabItemComponent: TabItem,
    iconTabItemComponent: IconTabItem,
    dropdownComponent: Dropdown,
    counterComponent: Counter,
    componentConfig: { horizontal: horizontalConfig, vertical: verticalConfig },
});

const meta: Meta<TabsProps> = {
    ...(META as Meta<TabsProps>),
    title: 'Navigation/Tabs',
    tags: ['!autodocs', '!test'],
    parameters: sddsParameters(((META as Meta<TabsProps>)).parameters),
    decorators: sddsDecorators(((META as Meta<TabsProps>)).decorators),
};

export default meta;

export { Default, HeaderTabs };
