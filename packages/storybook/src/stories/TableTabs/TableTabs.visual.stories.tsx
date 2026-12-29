import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from '@ui-kit/components/Button';
import { Counter } from '@ui-kit/components/Counter';
import {
  TableTabs,
  type TableTabsProps,
  type TCustomOrNotTab,
} from '@ui-kit/components/TableTabs';
import { BodyS, BodyXS } from '@ui-kit/components/Typography';
import {
  backgroundPrimary,
  outlineSolidPrimary,
  surfaceInfo,
} from '@ui-kit/tokens';
import React, { type ReactNode, useState } from 'react';

// Состояния TableTabs на одном снимке: эталон для переноса стилей со
// styled-components на CSS Modules. Существующие stories показывают табы только
// с таблицами, без свёрнутого коллапсинга, переполнения и стилизации контейнера
const meta: Meta = {
  title: 'Organisms/TableTabs/Визуальные тесты',
  tags: ['!autodocs'],
};

export default meta;

type Story = StoryObj;

const Case = ({ title, children }: { title: string; children: ReactNode }) => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
    <BodyXS>{title}</BodyXS>
    {children}
  </div>
);

const BASE_TABS: TCustomOrNotTab<string>[] = [
  { tabId: 'a', label: 'Выбранная' },
  { tabId: 'b', label: 'Обычная' },
  { tabId: 'c', label: 'Недоступная', disabled: true },
  {
    tabId: 'd',
    label: 'Со счётчиком',
    contentRight: <Counter count={5} view="accent" size="xs" />,
  },
];

const Panel = ({ tabId, text }: { tabId: string; text: string }) => (
  <TableTabs.TabPanel tabId={tabId}>
    <div style={{ padding: 12 }}>
      <BodyS>{text}</BodyS>
    </div>
  </TableTabs.TabPanel>
);

// Активный таб в состоянии: клик по вкладке в Storybook работает как в
// приложении, а снимок фиксирует первый таб
const Tabs = ({
  tabs = BASE_TABS,
  ...props
}: Partial<TableTabsProps<string>>) => {
  const activeTabIdState = useState('a');
  return (
    <TableTabs tabs={tabs} activeTabIdState={activeTabIdState} {...props}>
      <Panel tabId="a" text="Контент панели: рамка снизу и скругление" />
      <Panel tabId="b" text="Вторая панель" />
    </TableTabs>
  );
};

const LONG_TABS: TCustomOrNotTab<string>[] = [
  { tabId: 'a', label: 'Очень длинное название первой вкладки' },
  { tabId: 'b', label: 'Вторая вкладка с длинным названием' },
  { tabId: 'c', label: 'Третья' },
  { tabId: 'd', label: 'Четвёртая' },
];

const CUSTOM_TABS: TCustomOrNotTab<string>[] = [
  { tabId: 'a', label: 'Обычная' },
  {
    tabId: 'custom',
    custom: <Button size="xs" view="secondary" text="Кастомный таб" />,
  },
];

// Класс для tabsAndPanelsContainerClassName: свойство, которого нет в
// стилях компонента, — потребитель добавляет его одним классом
const CLASS_NAME_CSS = `.table-tabs-visual-custom { box-shadow: 0 0 0 2px ${outlineSolidPrimary}; }`;

export const States: Story = {
  name: 'Состояния',
  parameters: { screenshot: { capture: 'page' } },
  render: () => (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(2, 520px)',
        gap: 16,
        padding: 16,
        backgroundColor: backgroundPrimary,
      }}
    >
      <style>{CLASS_NAME_CSS}</style>
      <Case title="s: выбранная, недоступная, счётчик, панель">
        <Tabs />
      </Case>
      <Case title="xs с rightSlot">
        <Tabs size="xs" rightSlot={<Button size="xs" text="Действие" />} />
      </Case>
      <Case title="Коллапсинг развёрнут, rightSlot">
        <Tabs
          collapsing={{
            enabled: true,
            rightSlot: <Button size="xs" view="secondary" text="Слот" />,
          }}
        />
      </Case>
      <Case title="Коллапсинг свёрнут">
        <Tabs collapsing={{ enabled: true, defaultCollapsed: true }} />
      </Case>
      <Case title="xs: коллапсинг развёрнут">
        <Tabs size="xs" collapsing={{ enabled: true }} />
      </Case>
      <Case title="xs: коллапсинг свёрнут">
        <Tabs
          size="xs"
          collapsing={{ enabled: true, defaultCollapsed: true }}
        />
      </Case>
      <Case title="Переполнение: длинные названия в узком контейнере">
        <div style={{ width: 320 }}>
          <Tabs tabs={LONG_TABS} />
        </div>
      </Case>
      <Case title="Кастомный таб">
        <Tabs tabs={CUSTOM_TABS} />
      </Case>
      <Case title="Устаревший tabsAndPanelsContainerCss">
        <Tabs
          tabsAndPanelsContainerCss={{
            // Фон компонента перекрывает $css, как и раньше: остаётся фон карточки
            backgroundColor: surfaceInfo,
            padding: 8,
            '& .rdg__tabs-container': { paddingInline: 32 },
          }}
        />
      </Case>
      <Case title="tabsAndPanelsContainerClassName и Style">
        <Tabs
          tabsAndPanelsContainerClassName="table-tabs-visual-custom"
          tabsAndPanelsContainerStyle={{ borderRadius: 0, padding: 8 }}
        />
      </Case>
    </div>
  ),
};
