import { storySourceDoc } from '@df-storybook/utils/storySourceDoc';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from '@ui-kit/components/Button';
import {
  GridDND,
  GridDNDClassNames,
  type GridDNDItems,
  type GridDNDRef,
} from '@ui-kit/components/GridDND';
import { IconButton } from '@ui-kit/components/IconButton';
import { BodyL } from '@ui-kit/components/Typography';
import { IconSettingsFilter } from '@ui-kit/icons';
import {
  backgroundPrimary,
  outlineAccent,
  outlineSolidPrimary,
  surfaceSolidCard,
  textPrimary,
} from '@ui-kit/tokens';
import { createSafeResizeObserver } from '@ui-kit/utils';
import React, { useCallback, useLayoutEffect, useRef, useState } from 'react';
import styled from 'styled-components';

import { AnalyticsGrid } from './focus/AnalyticsGrid';
import analyticsGridCode from './focus/AnalyticsGrid.tsx?raw';
import { DashboardGrid } from './focus/DashboardGrid';
import dashboardGridSource from './focus/DashboardGrid.tsx?raw';
import { FocusWidget, type FocusWidgetId } from './focus/FocusWidget';
import { showTemplateAction } from './showTemplateAction';

const minColumn = 250;
const gap = 10;
const rowHeight = 280;
type Columns = 2 | 3 | 4 | 5 | 6;
// Колонок по 250 px и шире столько, сколько помещается, от двух до шести.
const minWidthFor = (columns: Columns) => columns * (minColumn + gap) - gap;
// На экране 1920 шесть колонок по 300 px. Шире сетка не тянется и стоит по центру.
const maxGridWidth = 6 * 300 + 5 * gap;
// react-grid-layout включает брейкпоинт при ширине строго больше порога.
const breakpoints = {
  lg: minWidthFor(6) - 1,
  md: minWidthFor(5) - 1,
  sm: minWidthFor(4) - 1,
  xs: minWidthFor(3) - 1,
  xxs: 0,
};
const gridColumns = { lg: 6, md: 5, sm: 4, xs: 3, xxs: 2 };
const rowHeights = {
  lg: rowHeight,
  md: rowHeight,
  sm: rowHeight,
  xs: rowHeight,
  xxs: rowHeight,
};

function getColumnCount(width: number): Columns {
  if (width >= minWidthFor(6)) return 6;
  if (width >= minWidthFor(5)) return 5;
  if (width >= minWidthFor(4)) return 4;
  if (width >= minWidthFor(3)) return 3;
  return 2;
}

// GridDND укладывает виджеты по порядку чтения. Ряды ниже задают этот
// порядок после заполнения свободных ячеек в сетке референса.
const widgetRows = {
  2: [
    ['kpi-pair', 'kpi-people'],
    ['kpi-it', 'kpi-budget'],
    ['kpi-dots', 'focus-s'],
    ['focus-m'],
    ['line-m'],
    ['area-m'],
    ['ring-m'],
    ['shares-m'],
    ['line-s', 'area-s'],
    ['ring-s', 'shares-s'],
    ['area-l'],
    ['shares-m2'],
    ['ring-m2'],
    ['line-s2'],
  ],
  3: [
    ['kpi-pair', 'kpi-people', 'kpi-it'],
    ['kpi-budget', 'kpi-dots', 'focus-s'],
    ['focus-m', 'line-s'],
    ['line-m', 'area-s'],
    ['area-m', 'ring-s'],
    ['ring-m', 'shares-s'],
    ['shares-m', 'line-s2'],
    ['area-l'],
    ['shares-m2'],
    ['ring-m2'],
  ],
  4: [
    ['kpi-pair', 'kpi-people', 'kpi-it', 'kpi-budget'],
    ['kpi-dots', 'focus-m', 'focus-s'],
    ['line-m', 'area-m'],
    ['ring-m', 'shares-m'],
    ['line-s', 'area-s', 'ring-s', 'shares-s'],
    ['area-l', 'shares-m2'],
    ['ring-m2'],
    ['line-s2'],
  ],
  5: [
    ['kpi-pair', 'kpi-people', 'kpi-it', 'kpi-budget', 'kpi-dots'],
    ['focus-m', 'focus-s', 'line-m'],
    ['area-m', 'line-s', 'ring-m'],
    ['shares-m', 'area-s', 'ring-s', 'shares-s'],
    ['area-l', 'shares-m2', 'line-s2'],
    ['ring-m2'],
  ],
  6: [
    ['kpi-pair', 'kpi-people', 'kpi-it', 'kpi-budget', 'kpi-dots', 'focus-s'],
    ['focus-m', 'line-m', 'area-m'],
    ['ring-m', 'shares-m', 'line-s', 'area-s'],
    ['area-l', 'ring-s', 'shares-s', 'shares-m2'],
    ['ring-m2', 'line-s2'],
  ],
} satisfies Record<Columns, FocusWidgetId[][]>;

const widgetSizes: Partial<Record<FocusWidgetId, GridDNDItems['type']>> = {
  'focus-m': 'm',
  'line-m': 'm',
  'area-m': 'm',
  'ring-m': 'm',
  'shares-m': 'm',
  'area-l': 'l',
  'shares-m2': 'm',
  'ring-m2': 'm',
};

const items: GridDNDItems[] = widgetRows[6].flat().map((id) => ({
  id,
  type: widgetSizes[id] ?? 's',
}));

const Screen = styled.section`
  min-width: 0;
  min-height: 100vh;
  padding: 24px 35px;
  color: ${textPrimary};
  background: color-mix(in srgb, ${backgroundPrimary} 76%, ${surfaceSolidCard});
`;

// Шапка и сетка одной ширины: тянутся до 1850 px, шире стоят по центру.
const Frame = styled.div`
  max-width: ${maxGridWidth}px;
  margin-inline: auto;
`;

const Header = styled.header`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px 16px;
  min-height: 40px;
  margin-bottom: 12px;

  h2 {
    margin: 0;
    line-height: 26px;
  }
`;

const Actions = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  margin-inline-start: auto;
`;

const AddWidgetButton = styled(Button)`
  && {
    border-radius: 999px;
    padding-inline: 16px;
  }
`;

const SettingsButton = styled(IconButton)`
  && {
    border-radius: 50%;
  }
`;

const Separator = styled.span`
  width: 1px;
  height: 24px;
  background: ${outlineSolidPrimary};
`;

const GridScroll = styled.div`
  overflow-x: auto;
  margin: -4px;
  padding: 4px;

  &:focus-visible {
    outline: 2px solid ${outlineAccent};
    outline-offset: -2px;
  }

  .${GridDNDClassNames.gridItem} {
    border-radius: 0;
    background: transparent;
    box-shadow: none;
    overflow: visible;
    transition: none;
  }

  [data-focus-widget] {
    height: 100%;
  }
`;

function FocusScreen() {
  const contentRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<GridDNDRef>(null);
  const activeColumns = useRef<Columns>(6);
  const [isNarrow, setIsNarrow] = useState(false);

  useLayoutEffect(() => {
    const content = contentRef.current;
    if (!content) return undefined;

    const measure = () => {
      setIsNarrow(content.clientWidth < minWidthFor(2));
    };
    measure();
    const observer = createSafeResizeObserver(measure);
    observer.observe(content);
    return () => observer.disconnect();
  }, []);

  const updateOrder = useCallback((width: number) => {
    const nextColumns = getColumnCount(width);
    if (activeColumns.current === nextColumns || !gridRef.current) return;

    activeColumns.current = nextColumns;
    gridRef.current.api.setOrder(widgetRows[nextColumns].flat());
  }, []);

  return (
    <Screen aria-label="В фокусе">
      <div ref={contentRef}>
        <Frame>
          <Header>
            <BodyL as="h2" bold>
              В фокусе
            </BodyL>
            <Actions>
              <SettingsButton
                size="xs"
                view="secondary"
                type="button"
                aria-label="Настроить"
                onClick={() => window.alert('Нажата кнопка «Настроить»')}
              >
                <IconSettingsFilter size="xs" aria-hidden />
              </SettingsButton>
              <Separator aria-hidden />
              <AddWidgetButton
                size="xs"
                view="secondary"
                type="button"
                onClick={() => window.alert('Нажата кнопка «Добавить виджет»')}
              >
                Добавить виджет
              </AddWidgetButton>
            </Actions>
          </Header>
          <GridScroll
            aria-label={isNarrow ? 'Сетка виджетов' : undefined}
            role={isNarrow ? 'region' : undefined}
            tabIndex={isNarrow ? 0 : undefined}
          >
            <GridDND
              ref={gridRef}
              containerStyle={{ minWidth: minWidthFor(2) }}
              containerPadding={[0, 0]}
              items={items}
              breakpoints={breakpoints}
              cols={gridColumns}
              rowHeights={rowHeights}
              margin={[gap, gap]}
              compactType={null}
              smartCompact={false}
              isDraggable={false}
              isResizable={false}
              onWidthChange={updateOrder}
            >
              {({ id }) => (
                <div data-focus-widget={id}>
                  <FocusWidget id={id as FocusWidgetId} />
                </div>
              )}
            </GridDND>
          </GridScroll>
        </Frame>
      </div>
    </Screen>
  );
}

const meta = {
  title: 'Графики/Сетка дашборда',
  tags: ['!autodocs'],
  parameters: { layout: 'fullscreen' },
} satisfies Meta;

export default meta;

export const Focus: StoryObj<typeof meta> = {
  name: 'В фокусе',
  render: () => <FocusScreen />,
  parameters: {
    // У полного дашборда Recharts запускает несколько JS-анимаций одновременно,
    // захват их не завершает: снимаем в режиме уменьшенного движения.
    screenshot: { reducedMotion: true },
  },
};

const mainChartWidgets: Record<string, FocusWidgetId> = {
  l1: 'area-l',
  s1: 'kpi-pair',
  s2: 'focus-s',
  s3: 'line-s',
  s4: 'shares-s',
  m1: 'ring-m',
  m2: 'line-m',
};

export const MainChartLayout: StoryObj<typeof meta> = {
  name: 'Главный график в сетке',
  ...storySourceDoc({
    code: dashboardGridSource.replace(
      "'@ui-kit/components/GridDND'",
      "'@daisforge/ui'",
    ),
    type: 'code',
    previewSource: 'hidden',
  }),
  render: () => (
    <DashboardGrid
      renderWidget={(id) => {
        const widget = mainChartWidgets[id];
        return widget && <FocusWidget id={widget} />;
      }}
    />
  ),
};

export const ThreeColumns: StoryObj<typeof meta> = {
  name: 'Три колонки',
  ...storySourceDoc({
    code: analyticsGridCode.replace(
      /from '@ui-kit\/components\/[^']+'/g,
      "from '@daisforge/ui'",
    ),
    type: 'code',
    previewSource: 'hidden',
  }),
  render: () => <AnalyticsGrid onDetails={showTemplateAction} />,
};
