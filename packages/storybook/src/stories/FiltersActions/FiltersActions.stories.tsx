/* eslint-disable @eslint-react/no-array-index-key */
/* eslint-disable react-hooks/rules-of-hooks */
import { getFuncAsString } from '@df-storybook/utils/getFuncAsString';
import { storySourceDoc } from '@df-storybook/utils/storySourceDoc';
import {
  checkKnowledgeActionOrder,
  demoKnowledgeContentId,
  DemoKnowledgeProvider,
  useKnowledgeStoryLayout,
} from '@df-storybook/utils/usefulKnowledgeStory';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from '@ui-kit/components/Button';
import { Combobox } from '@ui-kit/components/Combobox';
import { IconButton } from '@ui-kit/components/IconButton';
import {
  type Item,
  listOfFiltersClassNames,
  useFiltersList,
} from '@ui-kit/components/ListOfFilters';
import { SegmentGroup, SegmentProvider } from '@ui-kit/components/Segment';
import { TextFieldSearch } from '@ui-kit/components/TextField';
import { BodyS } from '@ui-kit/components/Typography';
import { IconSettingsFilter } from '@ui-kit/icons';
import {
  type AdaptiveFiltersBreakpointConfig,
  type FilterItem,
  FiltersActions,
  type FiltersActionsProps,
  type FiltersActionsResizeDimensions,
  useAdaptiveFilters,
} from '@ui-kit/layouts/FiltersActions';
import { useDebouncedValue } from '@ui-kit/utils';
import React, {
  useCallback,
  useMemo,
  useReducer,
  useRef,
  useState,
} from 'react';
import { expect, userEvent, waitFor, within } from 'storybook/test';

import {
  COMBOBOX_MODIFICATION,
  DEFAULT_FILTERS,
  type Filters,
  filtersReducer,
  SEARCH_MODIFICATION,
  SegmentContentWrapper,
  useFetch,
} from './filterDemo';
import demoSource from './filterDemo.tsx?raw';

const meta: Meta<FiltersActionsProps> = {
  title: 'Layout Organisms/FiltersActions',
  component: FiltersActions,
  parameters: {
    docs: {
      toc: true, // 👈 Enables the table of contents
    },
  },
  tags: ['!autodocs'],
};

export default meta;

type Story = StoryObj<FiltersActionsProps>;

// Пример кастомного таргета Popover через renderTarget: вместо дефолтной кнопки
// «Ещё фильтры» рисуем свою IconButton, сохраняя открытие Popover и красную точку.
function CustomTargetFiltersExample() {
  const [blocks, setBlocks] = useState<string[]>([]);
  const [tribes, setTribes] = useState<string[]>([]);
  const [opened, setOpened] = useState(false);
  const popoverRef = useRef<HTMLDivElement>(null);

  const blocksOptions = [
    { label: 'Блок 1', value: '1' },
    { label: 'Блок 2', value: '2' },
    { label: 'Блок 3', value: '3' },
  ];
  const tribesOptions = [
    { label: 'Трайб 1', value: '1' },
    { label: 'Трайб 2', value: '2' },
    { label: 'Трайб 3', value: '3' },
  ];

  // Активны ли фильтры — от этого зависит красная точка на таргете
  const hasActiveFilters = blocks.length > 0 || tribes.length > 0;

  return (
    <FiltersActions
      mainBlock={
        <FiltersActions.FiltersButtonWithPopover
          popoverProps={{ ref: popoverRef }}
          state={[opened, setOpened]}
          title="Фильтры"
          subtitle="Кастомный таргет через renderTarget"
          redSquare={hasActiveFilters}
          renderTarget={({ onClick, isOpen, isRedDotVisible, RedDot }) => (
            <IconButton
              onClick={onClick}
              size="s"
              view={isOpen ? 'accent' : 'secondary'}
              style={{ position: 'relative' }}
            >
              <IconSettingsFilter size="s" />
              <RedDot visible={isRedDotVisible} />
            </IconButton>
          )}
          content={
            <>
              <div style={{ width: '100%' }}>
                <BodyS style={{ marginBottom: '8px' }}>Блок</BodyS>
                <div style={{ width: '100%' }}>
                  <Combobox
                    size="s"
                    multiple
                    isTargetAmount
                    placeholder="Блок"
                    value={blocks}
                    onChange={setBlocks}
                    items={blocksOptions}
                    listMaxHeight="350px"
                    portal={popoverRef}
                    zIndex="9001"
                  />
                </div>
              </div>
              <div style={{ width: '100%' }}>
                <BodyS style={{ marginBottom: '8px' }}>Трайб</BodyS>
                <div style={{ width: '100%' }}>
                  <Combobox
                    size="s"
                    multiple
                    isTargetAmount
                    placeholder="Трайб"
                    value={tribes}
                    onChange={setTribes}
                    items={tribesOptions}
                    listMaxHeight="350px"
                    portal={popoverRef}
                    zIndex="9001"
                  />
                </div>
              </div>
            </>
          }
        />
      }
    />
  );
}

// В Show code добавляем к render те же функции и данные, что использует демо.
// Потребитель копирует их вместе с публичными импортами.
const panelPreCode = `import { useCallback, useReducer, useRef, useState } from 'react';
import {
  BodyS, Button, Combobox, FiltersActions, SegmentGroup, SegmentProvider, useFiltersList,
} from '@daisforge/ui';
${demoSource.replace(/from '@ui-kit\/[^']+'/g, "from '@daisforge/ui'")}
`;

const adaptivePreCode = `import {
  type AdaptiveFiltersBreakpointConfig, type FilterItem, type FiltersActionsProps,
  type FiltersActionsResizeDimensions, TextFieldSearch, useAdaptiveFilters, useDebouncedValue,
} from '@daisforge/ui';
${panelPreCode}`;

// Оба демо длиннее лимита MCP. В коротких примерах сохраняем весь контекст выбора.
const segmentsCode = `<SegmentGroup hasBackground size="xs" selectionMode="single">
              <FiltersActions.SegmentItem value="all" label="Все" view="secondary" />
              <FiltersActions.SegmentItem value="mine" label="Мои" view="secondary" />
              <FiltersActions.SegmentItem value="archive" label="Архив" view="secondary" />
            </SegmentGroup>`;

const adaptiveFiltersCode = `import { useState } from 'react';
import { FiltersActions, SegmentGroup, SegmentProvider, useAdaptiveFilters } from '@daisforge/ui';

// Полный пример с поиском и чипами в Storybook → FiltersActions → Docs →
// «FiltersActions с адаптивностью» → Show code.
export function AdaptiveFilters() {
  const [section, setSection] = useState('all');
  const [active, setActive] = useState(false);
  const [width, setWidth] = useState(0);
  const { visibleItems, overlayItems } = useAdaptiveFilters({
    width,
    items: [{
      id: 'active',
      element: (
        <FiltersActions.SwitcherFilter
          label="Активные"
          checked={active}
          onChange={(event) => setActive(event.target.checked)}
        />
      ),
    }],
    breakpoints: {
      520: { visible: ['active'] },
      0: { visible: [], inOverlay: ['active'] },
    },
  });

  return (
    <SegmentProvider selected={[section]} onChangeSelected={setSection} singleSelectedRequired>
      <FiltersActions
        onResize={({ availableMainBlockWidth }) => setWidth(availableMainBlockWidth)}
        mainBlock={
          <>
            ${segmentsCode}
            {visibleItems.map(({ id, element }) => <div key={id}>{element}</div>)}
            {overlayItems.length > 0 && (
              <FiltersActions.FiltersButtonWithPopover
                title="Дополнительные фильтры"
                redSquare={active}
                content={overlayItems.map(({ id, element }) => <div key={id}>{element}</div>)}
              />
            )}
          </>
        }
      />
    </SegmentProvider>
  );
}`;

export const FilterActionsStory: Story = {
  name: 'FiltersActions с адаптивностью',
  parameters: {
    docs: {
      description: {
        story:
          'Измените ширину панели. Фильтры, которым не хватает места, перейдут в «Ещё фильтры».',
      },
      source: storySourceDoc(
        {
          type: 'code',
          preCode: adaptivePreCode,
          mcpCode: adaptiveFiltersCode,
        },
        'lastLevel',
      ),
    },
  },
  render: (
    { activeButtonsBlock }: FiltersActionsProps,
    context?: { parameters: Record<string, unknown> },
  ) => {
    const showDemoExtras =
      context?.parameters?.showAdaptiveDemoExtras !== false;
    const [filters, updateFilters] = useReducer(
      filtersReducer,
      DEFAULT_FILTERS,
    );
    const [dimensions, setDimensions] =
      useState<FiltersActionsResizeDimensions>({
        containerWidth: 0,
        mainBlockWidth: 0,
        buttonsBlockWidth: 0,
        availableMainBlockWidth: 0,
      });
    const stateAndSetterPopoverFilterOpened = useState(false);
    const [searchQueryInPopover, setSearchQueryInPopover] = useState('');
    const debouncedSearchQueryInPopover = useDebouncedValue(
      searchQueryInPopover,
      300,
    );

    /**
     * Реф контейнера поповера с фильтрами. Нужен для того, чтобы тултип и выпадающие списки
     * Combobox, которые будут отображаться в popover могли получить контейнер, где им отрисовываться
     */
    const popoverRef = useRef<HTMLDivElement>(null);

    // Опции для combobox'ов
    const blocksOptions = useFetch('blocks', 10);
    const tribesOptions = useFetch('tribes', 10);
    const allocationOptions = useFetch('allocation', 10);
    const bricsOptions = useFetch('brics', 10);

    // Обработчик Resize блока фильтров
    const handleResize = useCallback(
      (newDimensions: FiltersActionsResizeDimensions) => {
        setDimensions(newDimensions);
      },
      [setDimensions],
    );

    // Работа с фильтрами
    const { filterList, filterListOpened, clearAll } = useFiltersList({
      filters,
      options: {
        blocks: blocksOptions,
        tribes: tribesOptions,
        allocation: allocationOptions,
        brics: bricsOptions,
      } as Record<keyof Filters, { label: string; value: string }[]>,
      updateFilters: (key, newV) => updateFilters({ [key]: newV }),
      filtersInfo: {
        searchedV: { label: 'Поиск', clearedValue: '' },
        switcher: { label: 'Чекбокс', clearedValue: false },
        blocks: { label: 'Блок', clearedValue: [] },
        tribes: { label: 'Трайб', clearedValue: [] },
        allocation: { label: 'Аллокация', clearedValue: '' },
        brics: { label: 'Брикс', clearedValue: [] },
      },
      order: ['switcher'], // Первым отображаются switch кнопки
    });

    // Массив элементов левой части
    const allLeftItems: FilterItem[] = useMemo(
      () => [
        // 1. Сегменты
        {
          id: 'segments',
          element: (
            <SegmentGroup
              hasBackground
              size="xs"
              style={{ marginRight: '8px' }}
            >
              {Array(3)
                .fill(0)
                .map((_, i) => (
                  <FiltersActions.SegmentItem
                    view="secondary"
                    key={`item:${i}`}
                    value={`item_${i}`}
                    label={`Сегмент${i + 1}`}
                  />
                ))}
            </SegmentGroup>
          ),
        },

        // 2. Поиск
        {
          id: 'search',
          element: (
            <TextFieldSearch
              value={filters.searchedV}
              onChange={(e) => updateFilters({ searchedV: e.target.value })}
              autoComplete="off"
              style={{ marginRight: '8px' }}
            />
          ),
        },

        // 3. Чекбокс/Switcher
        {
          id: 'switcher',
          element: (
            <FiltersActions.SwitcherFilter
              checked={filters.switcher}
              label="Активные"
              onChange={(e) => updateFilters({ switcher: e.target.checked })}
            />
          ),
          metadata: {
            // Можно использовать для поиска элемента в массиве overlayItems при включенном поиске в Popover
            labelForSearchingInPopover: 'switcher',
          },
        },

        // 4. Combobox 1 (множественный выбор)
        {
          id: 'blocks',
          element: (
            <FiltersActions.TooltipList
              groupLabel="Блок"
              fullWidth
              items={filters.blocks
                .map((item) => {
                  const option = blocksOptions.find(
                    (opt) => opt.value === item,
                  );
                  return option?.label;
                })
                .filter((label): label is string => Boolean(label))}
              trigger={filters.blocks.length > 0 ? 'hover' : 'none'}
              mouseEnterDelay={750}
              frame={popoverRef} // Важно
            >
              <div
                style={{
                  width: '100%',
                }}
              >
                <Combobox
                  placeholder="Placeholder"
                  isTargetAmount
                  size="s"
                  multiple
                  value={filters.blocks}
                  onChange={(v) => updateFilters({ blocks: v })}
                  items={blocksOptions}
                  listMaxHeight="350px"
                  portal={popoverRef} // Важно
                  zIndex="9001" // Важно
                />
              </div>
            </FiltersActions.TooltipList>
          ),
          metadata: {
            // Можно использовать для заголовков фильтров в Popover
            labelInPopoverFilter: 'Blocks',
            // Можно использовать для поиска элемента в массиве overlayItems при включенном поиске в Popover
            labelForSearchingInPopover: 'blocks',
          },
        },

        // 5. Combobox 2 (множественный выбор)
        {
          id: 'tribes',
          element: (
            <FiltersActions.TooltipList
              groupLabel="Трайб"
              fullWidth
              items={filters.tribes
                .map((item) => {
                  const option = tribesOptions.find(
                    (opt) => opt.value === item,
                  );
                  return option?.label;
                })
                .filter((label): label is string => Boolean(label))}
              trigger={filters.tribes.length > 0 ? 'hover' : 'none'}
              mouseEnterDelay={750}
              frame={popoverRef} // Важно
            >
              {/* Важно делать обертку для регулирования ширины Combobox. Подробнее: https://plasma.sberdevices.ru/sdds-finai/components/combobox/ */}
              <div
                style={{
                  width: '100%',
                }}
              >
                <Combobox
                  placeholder="Placeholder"
                  isTargetAmount
                  size="s"
                  multiple
                  value={filters.tribes}
                  onChange={(v) => updateFilters({ tribes: v })}
                  items={tribesOptions}
                  listMaxHeight="350px"
                  portal={popoverRef} // Важно
                  zIndex="9001" // Важно
                />
              </div>
            </FiltersActions.TooltipList>
          ),
          // Можно использовать для заголовков фильтров в Popover
          metadata: {
            labelInPopoverFilter: 'Tribes',
            // Можно использовать для поиска элемента в массиве overlayItems при включенном поиске в Popover
            labelForSearchingInPopover: 'tribes',
          },
        },

        // 6. Combobox 3 (одиночный выбор)
        {
          id: 'allocation',
          element: (
            <Combobox
              placeholder="Placeholder"
              size="s"
              value={filters.allocation}
              onChange={(v) => updateFilters({ allocation: v })}
              items={allocationOptions}
              listMaxHeight="350px"
              portal={popoverRef}
              zIndex="9001"
            />
          ),
          // Можно использовать для заголовков фильтров в Popover
          metadata: {
            labelInPopoverFilter: 'Allocation',
            // Можно использовать для поиска элемента в массиве overlayItems при включенном поиске в Popover
            labelForSearchingInPopover: 'allocation',
          },
        },

        // 5. Combobox 4 (множественный выбор)
        {
          id: 'brics',
          element: (
            <FiltersActions.TooltipList
              groupLabel="Брикс"
              fullWidth
              items={filters.brics
                .map((item) => {
                  const option = bricsOptions.find((opt) => opt.value === item);
                  return option?.label;
                })
                .filter((label): label is string => Boolean(label))}
              trigger={filters.brics.length > 0 ? 'hover' : 'none'}
              mouseEnterDelay={750}
              frame={popoverRef} // Важно
            >
              {/* Важно делать обертку дл регулирования ширины Combobox. Подробнее: https://plasma.sberdevices.ru/sdds-finai/components/combobox/ */}
              <div
                style={{
                  width: '100%',
                }}
              >
                <Combobox
                  placeholder="Placeholder"
                  isTargetAmount
                  size="s"
                  multiple
                  value={filters.brics}
                  onChange={(v) => updateFilters({ brics: v })}
                  items={bricsOptions}
                  listMaxHeight="350px"
                  portal={popoverRef} // Важно
                  zIndex="9001" // Важно
                />
              </div>
            </FiltersActions.TooltipList>
          ),
          // Можно использовать для заголовков фильтров в Popover
          metadata: {
            labelInPopoverFilter: 'Brics',
            // Можно использовать для поиска элемента в массиве overlayItems при включенном поиске в Popover
            labelForSearchingInPopover: 'brics',
          },
        },
      ],
      [
        filters.searchedV,
        filters.switcher,
        filters.blocks,
        filters.tribes,
        filters.allocation,
        filters.brics,
        bricsOptions,
        blocksOptions,
        tribesOptions,
        allocationOptions,
      ],
    );

    // Конфигурация брейкпоинтов для адаптивности
    const breakpointsConfig: Record<number, AdaptiveFiltersBreakpointConfig> =
      useMemo(
        () => ({
          // >= 1754px: Все элементы видны
          1754: {
            visible: [
              'segments',
              'search',
              'switcher',
              'blocks',
              'tribes',
              'allocation',
            ],
            inOverlay: ['brics'],
            modifications: {
              segments: { width: 'auto' },
              search: SEARCH_MODIFICATION,
              blocks: COMBOBOX_MODIFICATION,
              tribes: COMBOBOX_MODIFICATION,
              allocation: COMBOBOX_MODIFICATION,
            },
            customActions: {
              secondaryButtonVisible: true,
            },
          },

          // >= 1578px: allocation в popup
          1578: {
            visible: ['segments', 'search', 'switcher', 'blocks', 'tribes'],
            inOverlay: ['brics', 'allocation'],
            modifications: {
              segments: { width: 'auto' },
              search: SEARCH_MODIFICATION,
              blocks: COMBOBOX_MODIFICATION,
              tribes: COMBOBOX_MODIFICATION,
              allocation: COMBOBOX_MODIFICATION,
            },
            customActions: {
              secondaryButtonVisible: true,
            },
          },

          // >= 1486px: tribes в popup
          1486: {
            visible: ['segments', 'search', 'switcher', 'blocks'],
            inOverlay: ['tribes', 'allocation', 'brics'],
            modifications: {
              segments: { width: 'auto' },
              search: SEARCH_MODIFICATION,
              blocks: COMBOBOX_MODIFICATION,
              tribes: COMBOBOX_MODIFICATION,
              allocation: COMBOBOX_MODIFICATION,
            },
            customActions: {
              secondaryButtonVisible: true,
            },
          },

          // >= 1260px: blocks в popup
          1260: {
            visible: ['segments', 'search', 'switcher'],
            inOverlay: ['blocks', 'tribes', 'allocation', 'brics'], // ← blocks в popup
            modifications: {
              segments: { width: 'auto' },
              search: SEARCH_MODIFICATION,
              blocks: COMBOBOX_MODIFICATION,
              tribes: COMBOBOX_MODIFICATION,
              allocation: COMBOBOX_MODIFICATION,
            },
            customActions: {
              secondaryButtonVisible: true,
            },
          },

          // >= 1068px: switcher в popup
          1068: {
            visible: ['segments', 'search'],
            inOverlay: ['switcher', 'blocks', 'tribes', 'allocation', 'brics'], // ← switcher в popup
            modifications: {
              segments: { width: 'auto' },
              search: SEARCH_MODIFICATION,
              blocks: COMBOBOX_MODIFICATION,
              tribes: COMBOBOX_MODIFICATION,
              allocation: COMBOBOX_MODIFICATION,
            },
            customActions: {
              secondaryButtonVisible: true,
            },
          },

          // >= 960px: поиск и сегменты остаются в основной панели
          960: {
            visible: ['segments', 'search'],
            inOverlay: ['switcher', 'blocks', 'allocation', 'tribes', 'brics'],
            modifications: {
              segments: { width: 'auto' },
              search: SEARCH_MODIFICATION,
              blocks: COMBOBOX_MODIFICATION,
              tribes: COMBOBOX_MODIFICATION,
              allocation: COMBOBOX_MODIFICATION,
            },
            customActions: {
              secondaryButtonVisible: true,
            },
          },

          // < 960px: второстепенная кнопка переносится в dropdown
          0: {
            visible: ['segments', 'search'],
            inOverlay: ['switcher', 'blocks', 'tribes', 'allocation', 'brics'],
            modifications: {
              segments: { width: 'auto' },
              search: SEARCH_MODIFICATION,
              blocks: COMBOBOX_MODIFICATION,
              tribes: COMBOBOX_MODIFICATION,
              allocation: COMBOBOX_MODIFICATION,
            },
            customActions: {
              secondaryButtonVisible: false,
            },
          },
        }),
        [],
      );

    // Адаптивность
    const {
      visibleItems,
      overlayItems,
      modifications,
      customActions,
      getItemStyle,
      hasActiveFilters,
    } = useAdaptiveFilters({
      items: allLeftItems,
      width: dimensions.availableMainBlockWidth,
      breakpoints: breakpointsConfig,
    });

    // Проверяем активные фильтры в popup
    const hasActiveFilterInPopover = hasActiveFilters(overlayItems, filters);

    // Определяем видимость второстепенной кнопки
    const secondaryButtonVisible = customActions.secondaryButtonVisible ?? true;
    // Фильтрация элементов по поиску в Popover
    const filteredOverlayItems = useMemo(() => {
      if (!debouncedSearchQueryInPopover.trim()) return overlayItems;
      const query = debouncedSearchQueryInPopover.toLowerCase();
      return overlayItems.filter((item) =>
        item?.metadata?.labelForSearchingInPopover
          ?.toLowerCase()
          ?.includes(query),
      );
    }, [overlayItems, debouncedSearchQueryInPopover]);

    // Элементы для dropdown (блок справа)
    const dropdownItems = useMemo(() => {
      const items = [
        { value: 'action1', label: 'Действие 1' },
        { value: 'action2', label: 'Действие 2' },
      ];

      // Если второстепенная кнопка скрыта - добавляем в dropdown
      if (showDemoExtras && !secondaryButtonVisible) {
        items.push({
          value: 'secondary',
          label: 'Согласовать (второстепенное)',
        });
      }

      return items;
    }, [secondaryButtonVisible, showDemoExtras]);

    const renderActiveButtonsBlock = useCallback(
      () => (
        <>
          {/* Кнопка с троеточием */}
          <FiltersActions.DotsIconButton
            dropdownProps={{
              items: dropdownItems,
            }}
            iconOrientation="vertical"
          />

          {/* Второстепенная кнопка (скрывается при < 600px) */}
          {showDemoExtras && secondaryButtonVisible && (
            <Button size="s" view="secondary">
              Согласовать
            </Button>
          )}

          {/* Целевая кнопка - всегда видна */}
          <Button size="s" view="accent">
            Создать
          </Button>
        </>
      ),
      [secondaryButtonVisible, showDemoExtras, dropdownItems],
    );

    return (
      <SegmentProvider defaultSelected={['item_0']}>
        {showDemoExtras && (
          <div
            style={{
              marginBottom: 16,
              padding: 12,
              backgroundColor: '#f0f0f0',
              borderRadius: 8,
              fontFamily: 'monospace',
              fontSize: '12px',
              minHeight: '146px',
            }}
          >
            <div>
              <strong>📐 Размеры:</strong>
            </div>
            <div>
              Available width: {Math.round(dimensions.availableMainBlockWidth)}
              px
            </div>
            <div style={{ marginTop: 8 }}>
              <strong>✅ Видимые:</strong>{' '}
              {visibleItems.map((i) => i.id).join(', ')}
            </div>
            {overlayItems.length > 0 && (
              <div style={{ color: 'orange' }}>
                <strong>📤 В popover:</strong>{' '}
                {overlayItems.map((i) => i.id).join(', ')}
                {hasActiveFilterInPopover && ' 🔴'}
              </div>
            )}
            <div style={{ marginTop: 8 }}>
              <div style={{ color: secondaryButtonVisible ? 'green' : 'red' }}>
                🔘 Второстепенная кнопка "Согласовать" в правой части:{' '}
                {secondaryButtonVisible ? 'Видна' : 'В dropdown'}
              </div>
            </div>
          </div>
        )}

        <FiltersActions
          containerProps={{ $css: { maxWidth: 'calc(100vw - 32px)' } }}
          onResize={handleResize}
          mainBlock={
            <>
              {visibleItems.map((item) => {
                const itemMods = modifications[item.id];
                const style = getItemStyle(
                  itemMods,
                  dimensions.availableMainBlockWidth,
                );

                return (
                  <div key={item.id} style={{ ...style }}>
                    {item.element}
                  </div>
                );
              })}

              {/* Popover с фильтрами - кнопка фильтров встроена внутрь */}
              <FiltersActions.FiltersButtonWithPopover
                popoverProps={{
                  // Передаем ref, чтобы Tooltip и Combobox, которые будут в Popover, передать frame и portal
                  ref: popoverRef,
                }}
                state={stateAndSetterPopoverFilterOpened}
                title="Ещё фильтры"
                subtitle="Какой-то сабтайтл, если нужен."
                redSquare={hasActiveFilterInPopover}
                searchable
                searchValue={searchQueryInPopover}
                onSearchChange={setSearchQueryInPopover}
                content={
                  <>
                    {filteredOverlayItems.map((item) => (
                      <div key={item.id} style={{ width: '100%' }}>
                        {item?.metadata?.labelInPopoverFilter && (
                          <BodyS style={{ marginBottom: '8px' }}>
                            {item?.metadata?.labelInPopoverFilter}
                          </BodyS>
                        )}
                        {item.element}
                      </div>
                    ))}
                  </>
                }
                emptySearchContent={
                  filteredOverlayItems.length === 0 && searchQueryInPopover ? (
                    <div>По запросу ничего не найдено</div>
                  ) : null
                }
              />
            </>
          }
          listOfFilters={
            <FiltersActions.ListOfFilters
              chipPresentation="compact"
              clearAll={clearAll}
              opened={filterListOpened}
              items={filterList}
            />
          }
          activeButtonsBlock={
            <>
              {activeButtonsBlock}
              {renderActiveButtonsBlock()}
            </>
          }
        />
        <SegmentContentWrapper />
      </SegmentProvider>
    );
  },
};

const simpleFiltersCode = `import { useState } from 'react';
import { FiltersActions, SegmentGroup, SegmentProvider, useFiltersList } from '@daisforge/ui';

// Полный пример с режимами чипов и Popover в Storybook → FiltersActions → Docs →
// «FiltersActions без адаптивности» → Show code.
export function SimpleFilters() {
  const [section, setSection] = useState('all');
  const [query, setQuery] = useState('');
  const { filterList, filterListOpened, clearAll } = useFiltersList({
    filters: { query },
    filtersInfo: { query: { label: 'Поиск', clearedValue: '' } },
    options: { query: [] },
    chipOptions: { query: { editor: false } },
    updateFilters: (_, value) => setQuery(String(value)),
  });

  return (
    <SegmentProvider selected={[section]} onChangeSelected={setSection} singleSelectedRequired>
      <FiltersActions
        mainBlock={
          <>
            ${segmentsCode}
            <FiltersActions.TextFieldSearch
              value={query}
              onChange={(event) => setQuery(event.target.value)}
            />
          </>
        }
        listOfFilters={
          <FiltersActions.ListOfFilters
            chipPresentation="compact"
            items={filterList}
            opened={filterListOpened}
            clearAll={clearAll}
          />
        }
      />
    </SegmentProvider>
  );
}`;

export const SimpleFiltersActionsStory: Story = {
  name: 'FiltersActions без адаптивности',
  parameters: {
    docs: {
      description: {
        story:
          'Основные фильтры всегда видны, а три фильтра с множественным выбором открываются в Popover. Переключите режим чипов, чтобы сравнить compact и legacy.',
      },
      source: storySourceDoc(
        { type: 'code', preCode: panelPreCode, mcpCode: simpleFiltersCode },
        'lastLevel',
      ),
    },
  },
  render: () => {
    const [filters, updateFilters] = useReducer(
      filtersReducer,
      DEFAULT_FILTERS,
    );
    const [chipPresentation, setChipPresentation] = useState<
      'legacy' | 'compact'
    >('compact');
    const [popupFilterOpened, setPopupFilterOpened] = useState(false);

    /**
     * Реф контейнера Popover с фильтрами. Нужен для того, чтобы тултип и выпадающие списки
     * Combobox, которые будут отображаться в popover могли получить контейнер, где им отрисовываться
     */
    const popoverRef = useRef<HTMLDivElement>(null);

    // Опции для combobox'ов
    const blocksOptions = useFetch('blocks', 10);
    const tribesOptions = useFetch('tribes', 10);
    const allocationOptions = useFetch('allocation', 10);
    const bricsOptions = useFetch('brics', 10);

    // Работа с фильтрами
    const { filterList, filterListOpened, clearAll } = useFiltersList({
      filters,
      options: {
        blocks: blocksOptions,
        tribes: tribesOptions,
        allocation: allocationOptions,
        brics: bricsOptions,
      } as Record<keyof Filters, { label: string; value: string }[]>,
      updateFilters: (key, newV) => updateFilters({ [key]: newV }),
      filtersInfo: {
        searchedV: { label: 'Поиск', clearedValue: '' },
        switcher: { label: 'Чекбокс', clearedValue: false },
        blocks: { label: 'Блок', clearedValue: [] },
        tribes: { label: 'Трайб', clearedValue: [] },
        allocation: { label: 'Аллокация', clearedValue: '' },
        brics: { label: 'Брикс', clearedValue: [] },
      },
      order: ['switcher'], // Первым отображаются switch кнопки
    });

    // Элементы, которые будут видны статически
    const visibleItems = useMemo(
      () => [
        // 1. Сегменты
        {
          id: 'segments',
          element: (
            <SegmentGroup
              hasBackground
              size="xs"
              style={{ marginRight: '8px' }}
            >
              {Array(3)
                .fill(0)
                .map((_, i) => (
                  <FiltersActions.SegmentItem
                    view="secondary"
                    key={`item:${i}`}
                    value={`item_${i}`}
                    label={`Сегмент ${i + 1}`}
                  />
                ))}
            </SegmentGroup>
          ),
        },

        // 2. Поиск
        {
          id: 'search',
          element: (
            <FiltersActions.TextFieldSearch
              value={filters.searchedV}
              onChange={(e) => updateFilters({ searchedV: e.target.value })}
              autoComplete="off"
              placeholder="Поиск"
              style={{ marginRight: '8px' }}
            />
          ),
        },

        // 3. Чекбокс/Switcher
        {
          id: 'switcher',
          element: (
            <FiltersActions.SwitcherFilter
              checked={filters.switcher}
              label="Активные"
              onChange={(e) => updateFilters({ switcher: e.target.checked })}
            />
          ),
        },

        // 4. Combobox 3 (одиночный выбор)
        {
          id: 'allocation',
          element: (
            <Combobox
              size="s"
              placeholder="Allocation"
              value={filters.allocation}
              onChange={(v) => updateFilters({ allocation: v })}
              items={allocationOptions}
              listMaxHeight="350px"
              portal={popoverRef}
              zIndex="9001"
            />
          ),
        },
      ],
      [
        filters.searchedV,
        filters.switcher,
        filters.allocation,
        allocationOptions,
      ],
    );

    // Элементы, которые будут в Popover (последние 3 чекбокса)
    const popoverItems = useMemo(
      () => [
        // 1. Combobox 1 (множественный выбор) - blocks
        {
          id: 'blocks',
          element: (
            <FiltersActions.TooltipList
              groupLabel="Блок"
              fullWidth
              items={filters.blocks
                .map((item) => {
                  const option = blocksOptions.find(
                    (opt) => opt.value === item,
                  );
                  return option?.label;
                })
                .filter((label): label is string => Boolean(label))}
              trigger={filters.blocks.length > 0 ? 'hover' : 'none'}
              mouseEnterDelay={750}
              frame={popoverRef} // Важно
            >
              {/* Важно делать обертку дл регулирования ширины Combobox. Подробнее: https://plasma.sberdevices.ru/sdds-finai/components/combobox/ */}
              <div
                style={{
                  width: '100%',
                }}
              >
                <Combobox
                  isTargetAmount
                  size="s"
                  multiple
                  value={filters.blocks}
                  onChange={(v) => updateFilters({ blocks: v })}
                  items={blocksOptions}
                  listMaxHeight="350px"
                  portal={popoverRef} // Важно
                  zIndex="9001" // Важно
                />
              </div>
            </FiltersActions.TooltipList>
          ),
          metadata: {
            labelInPopoverFilter: 'Blocks',
          },
        },

        // 2. Combobox 2 (множественный выбор) - tribes
        {
          id: 'tribes',
          element: (
            <FiltersActions.TooltipList
              groupLabel="Трайб"
              fullWidth
              items={filters.tribes
                .map((item) => {
                  const option = tribesOptions.find(
                    (opt) => opt.value === item,
                  );
                  return option?.label;
                })
                .filter((label): label is string => Boolean(label))}
              trigger={filters.tribes.length > 0 ? 'hover' : 'none'}
              mouseEnterDelay={750}
              frame={popoverRef} // Важно
            >
              {/* Важно делать обертку дл регулирования ширины Combobox. Подробнее: https://plasma.sberdevices.ru/sdds-finai/components/combobox/ */}
              <div
                style={{
                  width: '100%',
                }}
              >
                <Combobox
                  isTargetAmount
                  size="s"
                  multiple
                  value={filters.tribes}
                  onChange={(v) => updateFilters({ tribes: v })}
                  items={tribesOptions}
                  listMaxHeight="350px"
                  portal={popoverRef} // Важно
                  zIndex="9001" // Важно
                />
              </div>
            </FiltersActions.TooltipList>
          ),
          metadata: {
            labelInPopoverFilter: 'Tribes',
          },
        },

        // 3. Combobox 4 (множественный выбор) - brics
        {
          id: 'brics',
          element: (
            <FiltersActions.TooltipList
              groupLabel="Брикс"
              fullWidth
              items={filters.brics
                .map((item) => {
                  const option = bricsOptions.find((opt) => opt.value === item);
                  return option?.label;
                })
                .filter((label): label is string => Boolean(label))}
              trigger={filters.brics.length > 0 ? 'hover' : 'none'}
              mouseEnterDelay={750}
              frame={popoverRef} // Важно
            >
              {/* Важно делать обертку дл регулирования ширины Combobox. Подробнее: https://plasma.sberdevices.ru/sdds-finai/components/combobox/ */}
              <div
                style={{
                  width: '100%',
                }}
              >
                <Combobox
                  isTargetAmount
                  size="s"
                  multiple
                  value={filters.brics}
                  onChange={(v) => updateFilters({ brics: v })}
                  items={bricsOptions}
                  listMaxHeight="350px"
                  portal={popoverRef} // Важно
                  zIndex="9001" // Важно
                />
              </div>
            </FiltersActions.TooltipList>
          ),
          metadata: {
            labelInPopoverFilter: 'Brics',
          },
        },
      ],
      [
        filters.blocks,
        filters.tribes,
        filters.brics,
        bricsOptions,
        blocksOptions,
        tribesOptions,
      ],
    );

    // Проверяем активные фильтры в popover
    const hasActiveFilterInPopover = popoverItems.some((item) => {
      if (item.id === 'blocks') return filters.blocks.length > 0;
      if (item.id === 'tribes') return filters.tribes.length > 0;
      if (item.id === 'brics') return filters.brics.length > 0;
      return false;
    });

    // Элементы для dropdown (блок справа)
    const dropdownItems = useMemo(
      () => [
        { value: 'action1', label: 'Действие 1' },
        { value: 'action2', label: 'Действие 2' },
      ],
      [],
    );

    const renderActiveButtonsBlock = useCallback(
      () => (
        <>
          {/* Кнопка с троеточием */}
          <FiltersActions.DotsIconButton
            dropdownProps={{
              items: dropdownItems,
            }}
            iconOrientation="vertical"
          />

          {/* Второстепенная кнопка */}
          <Button size="s" view="secondary">
            Согласовать
          </Button>

          {/* Целевая кнопка */}
          <Button size="s" view="accent">
            Создать
          </Button>
        </>
      ),
      [dropdownItems],
    );

    return (
      <SegmentProvider defaultSelected={['item_0']}>
        <div
          role="group"
          aria-label="Режим чипов"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 8,
            marginBottom: 12,
          }}
        >
          <BodyS>Режим чипов</BodyS>
          {(['legacy', 'compact'] as const).map((mode) => (
            <Button
              key={mode}
              size="xs"
              view={chipPresentation === mode ? 'accent' : 'secondary'}
              aria-pressed={chipPresentation === mode}
              onClick={() => setChipPresentation(mode)}
              text={mode}
            />
          ))}
        </div>
        <FiltersActions
          mainBlock={
            <>
              {/* Видимые элементы */}
              {visibleItems.map((item) => (
                <div key={item.id}>{item.element}</div>
              ))}

              {/* Popover с фильтрами */}
              <FiltersActions.FilterPopover
                popoverProps={{
                  // Передаем ref, чтобы Tooltip и Combobox, которые будут в Popover, передать frame и portal
                  ref: popoverRef,
                }}
                state={[popupFilterOpened, setPopupFilterOpened]}
                title="Дополнительные фильтры"
                subtitle="Фильтры с множественным выбором"
                redSquare={hasActiveFilterInPopover}
                content={
                  <>
                    {popoverItems.map((item) => (
                      <div
                        key={item.id}
                        style={{ width: '100%', marginBottom: '16px' }}
                      >
                        <BodyS style={{ marginBottom: '8px' }}>
                          {item?.metadata?.labelInPopoverFilter}
                        </BodyS>
                        {item.element}
                      </div>
                    ))}
                  </>
                }
              />
            </>
          }
          listOfFilters={
            <FiltersActions.ListOfFilters
              chipPresentation={chipPresentation}
              clearAll={clearAll}
              opened={filterListOpened}
              items={filterList}
            />
          }
          activeButtonsBlock={renderActiveButtonsBlock()}
        />
        <SegmentContentWrapper />
      </SegmentProvider>
    );
  },
};

const usefulKnowledgeCode = `import { Button, FiltersActions } from '@daisforge/ui';
import type { DropdownItemOption, FiltersActionsProps } from '@daisforge/ui';

// Подключите EventBusProvider в корне приложения. Кнопка появится, когда
// сервис вернёт exists: true для указанного contentId.
export function Example({
  compact,
  dropdownItems,
  ...filtersActionsProps
}: FiltersActionsProps & {
  compact?: boolean;
  dropdownItems: DropdownItemOption[];
}) {
  return (
    <FiltersActions
      {...filtersActionsProps}
      activeButtonsBlock={
        <>
          <FiltersActions.UsefulKnowledgeButton
            contentId="my-tasks-list"
            compact={compact}
            marginRight={8}
          />
          <FiltersActions.DotsIconButton
            dropdownProps={{ items: dropdownItems }}
            iconOrientation="vertical"
          />
          <Button size="s" view="accent">
            Создать
          </Button>
        </>
      }
    />
  );
}`;

const knowledgeSource = storySourceDoc(
  {
    code: usefulKnowledgeCode,
    previewSource: 'shown',
  },
  'all',
);

export const WithUsefulKnowledge: Story = {
  name: 'FiltersActions с кнопкой «Полезно знать»',
  decorators: [
    (Story, { args }) => {
      const { compact } = useKnowledgeStoryLayout();
      return (
        <DemoKnowledgeProvider>
          <Story
            args={{
              ...args,
              activeButtonsBlock: (
                <FiltersActions.UsefulKnowledgeButton
                  contentId={demoKnowledgeContentId}
                  compact={compact}
                  marginRight={8}
                />
              ),
            }}
          />
        </DemoKnowledgeProvider>
      );
    },
  ],
  render: FilterActionsStory.render,
  parameters: {
    ...('parameters' in knowledgeSource ? knowledgeSource.parameters : {}),
    showAdaptiveDemoExtras: false,
  },
  play: ({ canvasElement }) =>
    checkKnowledgeActionOrder({ canvasElement }, 'Создать'),
};

function UnavailableKnowledgeExample() {
  const [buttonsBlockWidth, setButtonsBlockWidth] = useState<number>();
  return (
    <>
      <FiltersActions
        mainBlock={<span>Панель фильтров</span>}
        activeButtonsBlock={
          <FiltersActions.UsefulKnowledgeButton
            contentId="unavailable-content"
            compact
            marginRight={8}
          />
        }
        onResize={(dimensions) =>
          setButtonsBlockWidth(dimensions.buttonsBlockWidth)
        }
      />
      <output aria-label="Ширина блока действий">{buttonsBlockWidth}</output>
    </>
  );
}

const unavailableKnowledgeCode = `import { useState } from 'react';
import { FiltersActions } from '@daisforge/ui';

// Если EventBusProvider не подключён или сервис вернул exists: false,
// кнопка скрыта и блок действий не занимает места.
export ${getFuncAsString(
  'packages/storybook/src/stories/FiltersActions/FiltersActions.stories.tsx',
  'UnavailableKnowledgeExample',
)}`;

export const WithUnavailableKnowledge: Story = {
  name: 'FiltersActions без доступного контента',
  ...storySourceDoc({ code: unavailableKnowledgeCode }),
  decorators: [
    (Story) => (
      <DemoKnowledgeProvider>
        <Story />
      </DemoKnowledgeProvider>
    ),
  ],
  render: UnavailableKnowledgeExample,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await waitFor(() =>
      expect(canvas.getByLabelText('Ширина блока действий')).toHaveTextContent(
        /^0$/u,
      ),
    );
    await expect(
      canvas.queryByRole('button', { name: 'Полезно знать' }),
    ).not.toBeInTheDocument();
  },
};

/**
 * Пример замены кнопки-таргета Popover собственным элементом через `renderTarget`.
 * Вместо дефолтной кнопки «Ещё фильтры» рендерится своя IconButton, при этом
 * открытие Popover и красная точка-индикатор продолжают работать.
 * #####ℹ️ Для просмотра примера нажми `Show code`.
 */
export const CustomTargetFiltersActionsStory: Story = {
  name: 'FiltersActions с кастомным таргетом Popover',
  ...storySourceDoc({
    previewSource: 'shown',
    preCode: `
    import {
      FiltersActions,
      IconButton,
      IconSettingsFilter,
      Combobox,
      BodyS,
    } from '@daisforge/ui';
    import React, { useRef, useState } from 'react';

    ${getFuncAsString(
      'packages/storybook/src/stories/FiltersActions/FiltersActions.stories.tsx',
      'CustomTargetFiltersExample',
    )}
        `,
  }),
  render: () => <CustomTargetFiltersExample />,
};

// --- DOM-тест: стрелки-скролл в списке применённых фильтров -------------------

// Ширина контейнера подобрана так, чтобы переполнение (и его исчезновение)
// было предсказуемым: с заданными подписями
// 6 активных чипов переполняют 600px, а 2 чипа и общий сброс помещаются.
const ARROWS_TEST_CONTAINER_WIDTH = '600px !important';

const ARROWS_TEST_FILTER_LABELS = [
  'Активный фильтр номер один',
  'Активный фильтр номер два',
  'Активный фильтр номер три',
  'Активный фильтр номер четыре',
  'Активный фильтр номер пять',
  'Активный фильтр номер шесть',
];

function useArrowsTestFilters() {
  const [activeFilters, setActiveFilters] = useState<boolean[]>(() =>
    ARROWS_TEST_FILTER_LABELS.map(() => false),
  );

  const toggleFilter = useCallback((index: number) => {
    setActiveFilters((prev) =>
      prev.map((value, i) => (i === index ? !value : value)),
    );
  }, []);

  const clearAll = useCallback(() => {
    setActiveFilters(ARROWS_TEST_FILTER_LABELS.map(() => false));
  }, []);

  // Чипы - обычные boolean-фильтры (как в useFiltersList), без групп -
  // это упрощает и делает предсказуемой ширину каждого чипа
  const items: Item[] = useMemo(
    () =>
      ARROWS_TEST_FILTER_LABELS.reduce<Item[]>((acc, label, index) => {
        if (activeFilters[index]) {
          const onClear = () => toggleFilter(index);
          acc.push({ id: index, label, onClick: onClear, chip: { onClear } });
        }
        return acc;
      }, []),
    [activeFilters, toggleFilter],
  );

  return { activeFilters, toggleFilter, clearAll, items };
}

// Кнопки-тогглеры фильтров вынесены отдельным простым HTML-контролом (а не
// через Combobox/Switch), чтобы тест бил точно в цель - в поведение стрелок
// ListOfFilters/Tabs, а не завязывался на DOM стороннего виджета выбора.
function ScrollArrowsExample() {
  const { activeFilters, toggleFilter, clearAll, items } =
    useArrowsTestFilters();

  return (
    <div style={{ padding: 16 }}>
      <FiltersActions
        containerProps={{ $css: { width: ARROWS_TEST_CONTAINER_WIDTH } }}
        mainBlock={
          <>
            {ARROWS_TEST_FILTER_LABELS.map((label, index) => (
              <Button
                size="xs"
                view="secondary"
                key={label}
                type="button"
                data-testid={`arrows-test-toggle-filter-${index}`}
                onClick={() => toggleFilter(index)}
              >
                {activeFilters[index] ? '✓' : '-'}
                {activeFilters[index] ?? 0 + 1}
              </Button>
            ))}
          </>
        }
        listOfFilters={
          <FiltersActions.ListOfFilters
            clearAll={clearAll}
            opened={items.length > 0}
            items={items}
          />
        }
      />
    </div>
  );
}

/**
 * Регрессионный DOM-тест (без скриншотов): стрелки-скролл в блоке применённых
 * фильтров должны появляться сами - без ручного скролла пользователем мышью/
 * трекпадом - как только чипы перестают помещаться по ширине, и пропадать
 * обратно, когда чипов снова становится мало.
 *
 * Компонент маунтится без активных фильтров в контейнере фиксированной ширины
 * (600px - для предсказуемого переполнения). Затем через play включается
 * несколько фильтров: чипы переполняют список -> должна появиться стрелка
 * «Следующий таб». После часть фильтров выключается обратно: переполнение
 * исчезает -> стрелка должна пропасть - тоже сама, без скролла.
 */
export const ScrollArrowsAppearWithoutManualScrollStory: Story = {
  name: 'Список применённых фильтров: стрелки-скролл появляются сами при переполнении',
  parameters: {
    screenshot: {
      skip: true,
      skipReason:
        'Автопрокрутка меняется во времени; итоговое состояние проверяется в play',
    },
  },
  render: () => <ScrollArrowsExample />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const getNextArrow = () => canvas.queryByLabelText('Следующий таб');

    // 1. Без активных фильтров стрелок нет
    await waitFor(() => {
      if (getNextArrow()) {
        throw new Error(
          'Стрелка «Следующий таб» не должна быть видна без активных фильтров',
        );
      }
    });

    // 2. Активируем несколько фильтров - список чипов переполняется.
    // Стрелка должна появиться САМА, без имитации скролла пользователем
    await userEvent.click(canvas.getByTestId('arrows-test-toggle-filter-0'));
    await userEvent.click(canvas.getByTestId('arrows-test-toggle-filter-1'));
    await userEvent.click(canvas.getByTestId('arrows-test-toggle-filter-2'));
    await userEvent.click(canvas.getByTestId('arrows-test-toggle-filter-3'));
    await userEvent.click(canvas.getByTestId('arrows-test-toggle-filter-4'));
    await userEvent.click(canvas.getByTestId('arrows-test-toggle-filter-5'));

    await waitFor(
      () => {
        if (!getNextArrow()) {
          throw new Error(
            'Стрелка «Следующий таб» не появилась сама после переполнения списка чипов активных фильтров',
          );
        }
      },
      { timeout: 3000 },
    );

    const lastChipClear = canvas.getByRole('button', {
      name: 'Сбросить фильтр «Активный фильтр номер шесть»',
    });
    const lastChip = lastChipClear.closest(`.${listOfFiltersClassNames.chip}`);
    const viewport = lastChipClear.closest<HTMLElement>('.tabs-clip-scroll');
    if (!lastChip || !viewport) {
      throw new Error('Не найдена прокручиваемая область компактных чипов');
    }

    // Дойдём до последнего чипа штатными стрелками.
    // Стрелка исчезает с задержкой после прокрутки до конца. Клик по ней в этот
    // момент не двигает ряд, а её исчезновение расширяет область и уменьшает scrollLeft.
    const atEnd = () =>
      viewport.scrollLeft + viewport.clientWidth >= viewport.scrollWidth - 1;
    for (let index = 0; index < ARROWS_TEST_FILTER_LABELS.length; index += 1) {
      const arrow = getNextArrow();
      if (!arrow || atEnd()) break;
      const left = viewport.scrollLeft;
      await userEvent.click(arrow);
      await waitFor(() => expect(viewport.scrollLeft).toBeGreaterThan(left));
    }
    await waitFor(() => {
      expect(getNextArrow()).not.toBeInTheDocument();
      const bounds = viewport.getBoundingClientRect();
      const chipBounds = lastChip.getBoundingClientRect();
      expect(chipBounds.left).toBeGreaterThanOrEqual(bounds.left - 1);
      expect(chipBounds.right).toBeLessThanOrEqual(bounds.right + 1);
    });

    const end = viewport.scrollLeft;
    await userEvent.click(
      canvas.getByRole('button', { name: 'Предыдущий таб' }),
    );
    await waitFor(() => expect(viewport.scrollLeft).toBeLessThan(end));

    // 3. Выключаем часть фильтров обратно - чипов снова мало, переполнения нет.
    // Стрелка должна пропасть САМА, без имитации скролла
    await userEvent.click(canvas.getByTestId('arrows-test-toggle-filter-2'));
    await userEvent.click(canvas.getByTestId('arrows-test-toggle-filter-3'));
    await userEvent.click(canvas.getByTestId('arrows-test-toggle-filter-4'));
    await userEvent.click(canvas.getByTestId('arrows-test-toggle-filter-5'));

    await waitFor(
      () => {
        if (getNextArrow()) {
          throw new Error(
            'Стрелка «Следующий таб» осталась видна, хотя переполнения списка чипов больше нет',
          );
        }
      },
      { timeout: 3000 },
    );
  },
};
