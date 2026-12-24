import { useSegment } from '@ui-kit/components/Segment';
import { H3 } from '@ui-kit/components/Typography';
import { borderRadiusS } from '@ui-kit/tokens';
import React, { useMemo } from 'react';
import styled from 'styled-components';

export type Filters = {
  searchedV: string;
  switcher: boolean;
  blocks: string[];
  tribes: string[];
  allocation: string;
  brics: string[];
};

export const filtersReducer = (
  state: Filters,
  newState: Partial<Filters>,
): Filters => ({
  ...state,
  ...newState,
});

export const DEFAULT_FILTERS: Filters = {
  searchedV: '',
  switcher: true,
  blocks: ['0', '1'],
  tribes: [],
  allocation: '0',
  brics: [],
};

const LABELS: { [key in keyof Filters]: string } = {
  searchedV: 'Поиск',
  blocks: 'Блок',
  tribes: 'Трайб',
  allocation: 'Аллокация',
  switcher: 'Switcher filter',
  brics: 'Брикс',
};

export const useFetch = (
  key: 'blocks' | 'tribes' | 'allocation' | 'brics',
  num = 10,
) =>
  useMemo(
    () =>
      Array(num)
        .fill(0)
        .map((_, i) => ({
          label: `${LABELS[key]} ${i + 1}`,
          value: i.toString(),
        })),
    [key, num],
  );

export const COMBOBOX_MODIFICATION = {
  width: '168px',
  style: {
    flexShrink: 0, // Чтобы блок combobox не сжимался
  },
};

export const SEARCH_MODIFICATION = {
  width: 'auto',
  style: {
    minWidth: '168px',
    maxWidth: '700px',
    flex: 1,
  },
};

const SegmentContentStyled = styled.div({
  backgroundColor: 'pink',
  borderRadius: borderRadiusS,
  minHeight: 400,
  padding: 16,
  marginTop: 16,
});

export function SegmentContentWrapper() {
  const segment = useSegment();
  const activeTabId = segment?.selectedSegmentItems[0];
  const tabs = [
    { id: 'item_0', bg: 'pink', content: 'Контент сегмента 1' },
    { id: 'item_1', bg: 'brown', content: 'Контент сегмента 2' },
    { id: 'item_2', bg: 'darkgrey', content: 'Контент сегмента 3' },
  ];

  const activeTab = tabs.find((tab) => tab.id === activeTabId) || tabs[0];

  return (
    <SegmentContentStyled
      style={{
        backgroundColor: activeTab ? activeTab.bg : 'white',
      }}
    >
      <H3>Segment {activeTab?.id?.split('_')[1]} </H3>
      <p>{activeTab?.content}</p>
    </SegmentContentStyled>
  );
}
