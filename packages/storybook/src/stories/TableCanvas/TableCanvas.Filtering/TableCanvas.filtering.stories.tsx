/* eslint-disable react-hooks/rules-of-hooks */
import { createRows, type Row } from '@df-storybook/data/tableData';
import {
  createSeededRandom,
  FIXED_DATE_TIMESTAMP,
} from '@df-storybook/data/tableData';
import DocStoryTemplate from '@df-storybook/templates/DocStoryTemplate.mdx';
import { storySourceDoc } from '@df-storybook/utils/storySourceDoc';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Box } from '@ui-kit/components/Box';
import { Button } from '@ui-kit/components/Button';
import { Calendar } from '@ui-kit/components/Calendar';
import { Checkbox } from '@ui-kit/components/Checkbox';
import { Combobox, ComboboxItemOption } from '@ui-kit/components/Combobox';
import { Divider } from '@ui-kit/components/Divider';
import {
  ColumnConfig,
  TableCanvas,
  TableFilterSelect,
  TableFilterSelectListItem,
} from '@ui-kit/components/TableCanvas';
import { IconStar } from '@ui-kit/icons';
import React, { useMemo, useState } from 'react';

const meta: Meta = {
  title: 'Локальные компоненты/TableCanvas/Filtering',
  tags: ['!autodocs'],
  parameters: {
    docs: {
      page: DocStoryTemplate,
    },
  },
};

export default meta;
const preCode = `
import React, { useMemo, useState } from 'react';
import {
  Box,
  Button,
  Calendar,
  Combobox,
  ComboboxItemOption,
  Divider,
} from '@daisforge/ui';
import { IconStar } from '@daisforge/ui/icons';
import {
  ColumnConfig,
  TableCanvas,
  TableFilterSelect,
  TableFilterSelectListItem,
} from '@daisforge/ui/components/TableCanvas';

import { createRows, type Row } from './data/tableData';

`;

export const FilteringTable: StoryObj = {
  ...storySourceDoc({
    preCode,
    previewSource: 'shown',
  }),
  name: 'Filtering Table',
  render: () => {
    const [isFavorite, setIsFavorite] = useState(true);
    const [rows] = useState(() => {
      const seededRandom = createSeededRandom(42);
      return createRows().map((el) => ({
        ...el,
        id: Math.floor(seededRandom() * 1000),
        date: (() => {
          const date = new Date(
            FIXED_DATE_TIMESTAMP +
              (Math.floor(seededRandom() * 61) - 30) * 86400000,
          );
          return `${String(date.getDate()).padStart(2, '0')}.${String(
            date.getMonth() + 1,
          ).padStart(2, '0')}.${date.getFullYear()}`;
        })(),
      }));
    });

    const filteringStateAndSetter = useState({
      id: '',
      task: '',
      priority: 'All',
      issueType: [],
      issueTypeCustom: [] as string[],
      complete: '',
      globalFilter: '',
      date: undefined as string | undefined,
    });

    const columnConfig = useMemo<readonly ColumnConfig<Row>[]>(
      () => [
        {
          key: 'id',
          name: 'id',
        },
        {
          key: 'task',
          name: 'Title',
        },
        {
          key: 'date',
          name: 'Date',
          filtering: {
            component: 'custom',
            customRender: (props) => {
              const {
                headerContextState: { filters, setFilters },
              } = props;
              return (
                <Calendar
                  value={filters?.['date']}
                  onChangeValue={(v) => {
                    if (setFilters)
                      setFilters((prev) => ({
                        ...prev,
                        date: v,
                      }));
                  }}
                />
              );
            },
            filter: (filterValue, rowValue) =>
              filterValue ? rowValue === filterValue : true,
            valueInRow: (r) => (r as Row & { date: string })?.date,
            compareWithClearedValue: (clearedValue, currV) =>
              clearedValue === currV,
            keyInFilterState: 'date',
          },
        },

        {
          key: 'priority',
          name: 'Priority',
          filtering: {
            component: 'select',
            selectOptions: {
              type: 'constant',
              options: [
                {
                  value: 'All',
                  text: 'Все инциденты и запросы на доработку без ограничения по срочности',
                },
                {
                  value: 'High',
                  text: 'Высокий приоритет критически важного инцидента',
                },
                {
                  value: 'Critical',
                  text: 'Критическая ошибка блокирующая работу сервиса',
                },
                {
                  value: 'Medium',
                  text: 'Средний приоритет плановой доработки функциональности',
                },
                {
                  value: 'Low',
                  text: 'Низкий приоритет косметического усовершенствования интерфейса',
                },
              ],
            },

            keyInFilterState: 'priority',
            valueInRow: (r) => r.priority,
            filter: {
              typeOfValue: 'single',
              filteringType: (fv, rv) => (fv !== 'All' ? rv === fv : true),
            },
          },
        },
        {
          key: 'issueType',
          name: 'Issue Type',
          filtering: {
            listControls: 'slots',
            beforeList({ headerContextState, search, selectAll }) {
              return (
                <>
                  {search}
                  <TableFilterSelectListItem
                    as="div"
                    $size={headerContextState.rowSize}
                  >
                    Произвольный вспомогательный элемент заголовка списка с
                    подсказкой сверху списка
                  </TableFilterSelectListItem>
                  {selectAll}
                </>
              );
            },
            afterList({ headerContextState, setPopoverIsOpen }) {
              return (
                <div
                  style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    gap: 4,
                    padding: 4,
                  }}
                >
                  <Button
                    size="xs"
                    view="secondary"
                    onClick={() =>
                      headerContextState.setFilters?.((prev) => ({
                        ...prev,
                        issueType: [],
                      }))
                    }
                  >
                    Сбросить выбор
                  </Button>
                  <Button
                    size="xs"
                    view="secondary"
                    onClick={() => setPopoverIsOpen(false)}
                  >
                    Закрыть
                  </Button>
                </div>
              );
            },
            component: 'select',
            selectOptions: {
              type: 'stateInHeaderContext',
              optionsKeyInHeaderContext: 'issueTypeOptions',
            },
            keyInFilterState: 'issueType',
            valueInRow: (r) => r.issueType,
            filter: {
              typeOfValue: 'multiple',
              filteringType: (fv, rv) =>
                !fv.length || fv.some((fvCurr) => fvCurr === rv),
            },
          },
        },
        {
          key: 'issueTypeCustom',
          name: 'Issue Type (custom render)       ',
          renderCell({ row }) {
            return row.issueType;
          },
          filtering: {
            component: 'custom',
            customRender: (props) => {
              const {
                headerContextState: { filters, setFilters, rowSize },
                setPopoverIsOpen,
              } = props;
              // Опции для выпадашки берутся из headerContextValue (см. headerContextValue ниже)
              const headerContextState = props.headerContextState as Record<
                string,
                unknown
              >;
              const issueTypeOptions = (headerContextState.issueTypeOptions ??
                []) as { text: string; value: string }[];

              // Локальный черновик выбранных значений: меняется при кликах по айтемам,
              // а в реальный стейт фильтров попадает по кнопке «Применить» (afterList).
              const [draftValue, setDraftValue] = useState<string[]>(
                (filters?.['issueTypeCustom'] as string[] | undefined) ?? [],
              );

              const apply = () => {
                if (setFilters) {
                  setFilters((prev) => ({
                    ...prev,
                    issueTypeCustom: draftValue,
                  }));
                  setPopoverIsOpen(false);
                }
              };

              return (
                <TableFilterSelect
                  mode="multiple"
                  value={draftValue}
                  onChange={setDraftValue}
                  options={issueTypeOptions}
                  size={rowSize}
                  width="232px"
                  listControls="slots"
                  beforeList={({ search, selectAll }) => (
                    <>
                      {search}
                      {selectAll}
                    </>
                  )}
                  afterList={
                    <Box $css="display: grid; gap: 4px; margin-top: 4px;">
                      <Divider />
                      <Box $css="display: flex; gap: 4px;">
                        <Button
                          size="xs"
                          stretch
                          view="secondary"
                          onClick={() => setPopoverIsOpen(false)}
                        >
                          Отменить
                        </Button>
                        <Button size="xs" stretch view="accent" onClick={apply}>
                          Применить
                        </Button>
                      </Box>
                    </Box>
                  }
                />
              );
            },
            filter: (filterValue, rowValue) =>
              !Array.isArray(filterValue) ||
              !(filterValue as string[]).length ||
              (filterValue as string[]).some((fvCurr) => fvCurr === rowValue),
            valueInRow: (r) => r.issueType,
            compareWithClearedValue: (clearedValue, currV) =>
              JSON.stringify(clearedValue) === JSON.stringify(currV),
            keyInFilterState: 'issueTypeCustom',
          },
        },
        {
          key: 'complete',
          name: '% Complete',
        },
      ],
      [],
    );

    const headerContextValue = useMemo(
      () => ({
        issueTypeOptions: [
          {
            // Ошибка-1212---3232-3---4343434 - для визуальной проверки длинных текстов без пробелов
            text: 'Ошибка-1212---3232-3---4343434 при формировании выписки по счету',
            value: 'Bug',
          },
          {
            text: 'Улучшение производительности загрузки списка документов',
            value: 'Improvement',
          },
          {
            text: 'Эпик крупной функциональности платежного модуля',
            value: 'Epic',
          },
          {
            text: 'История пользовательского сценария оформления кредита',
            value: 'Story',
          },
        ],
      }),
      [],
    );

    // Combobox из sdds-finai ожидает items в формате { value, label }.
    const sidebarIssueTypeOptions = useMemo<ComboboxItemOption[]>(
      () =>
        headerContextValue.issueTypeOptions.map((option) => ({
          value: option.value,
          label: option.text,
        })),
      [headerContextValue],
    );

    return (
      <TableCanvas
        tableConfig={{
          containerStyle: { height: '60vh' },
          rowSize: {
            default: 'big',
            showInControl: true,
          },
          fullScreenEnabled: true,
          controlBlock: {
            customFeatures: [
              // Обязательная кастомная фича
              {
                value: 'favorite',
                label: 'Удалить из избранного',
                Icon: IconStar,
                onClick: () => {},
                mandatory: true,
                details: {
                  type: 'switch',
                  label: 'В избранном',
                  checked: isFavorite,
                  onChange: (e) => setIsFavorite(e.target.checked),
                },
              },
            ],
          },
          filtering: {
            state: filteringStateAndSetter,
            sidebarConfig: {
              items: {
                // Переопределяем рендер колоночного фильтра именно для сайдбара:
                // колоночный customRender остаётся в поповере шапки.
                issueTypeCustom: {
                  label: 'Issue Type (custom render)',
                  customRenderFn: (filters, setFilters) => {
                    // Хуки здесь допустимы: customRenderFn рендерится как
                    // компонент (см. RenderSlot в feature-filtering).
                    // Черновик выбора уезжает в фильтры сайдбара по кнопке
                    // «Применить» внутри выпадающего списка (afterList).
                    const [draftValue, setDraftValue] = useState<string[]>(
                      filters.issueTypeCustom,
                    );

                    return (
                      <Combobox
                        multiple
                        size="s"
                        items={sidebarIssueTypeOptions}
                        value={draftValue}
                        onChange={(next: string[]) => setDraftValue(next)}
                        closeAfterSelect={false}
                        placeholder="Выберите Issue Type"
                        afterList={
                          <Box $css="display: grid; gap: 4px; margin-top: 4px;">
                            <Divider />
                            <Button
                              size="xs"
                              view="accent"
                              style={{ marginLeft: 'auto' }}
                              onClick={() =>
                                setFilters((prev) => ({
                                  ...prev,
                                  issueTypeCustom: draftValue,
                                }))
                              }
                            >
                              Применить
                            </Button>
                          </Box>
                        }
                      />
                    );
                  },
                },
              },
            },
            filtersInfo: {
              id: {
                label: 'id',
                clearedValue: '',
              },
              task: {
                label: 'task',
                clearedValue: '',
              },
              priority: {
                label: 'Some Label',
                clearedValue: 'All',
              },
              issueType: {
                label: 'issueType',
                clearedValue: [],
              },
              issueTypeCustom: {
                label: 'issueTypeCustom',
                clearedValue: [],
              },
              complete: {
                label: 'complete',
                clearedValue: '',
              },
              date: {
                label: 'Дата',
                clearedValue: undefined,
              },
              globalFilter: {
                label: 'Global filter',
                clearedValue: '',
              },
            },
          },
        }}
        columnConfig={columnConfig}
        rows={rows}
        headerContextValue={headerContextValue}
      />
    );
  },
};

export const FilterSlots: StoryObj<{
  before: 'Нет' | 'Поиск' | 'Выбрать всё' | 'Поиск и выбор';
  footer: boolean;
}> = {
  ...storySourceDoc({
    preCode: `import { useState } from 'react';
import { TableCanvas, Button } from '@daisforge/ui';`,
    previewSource: 'shown',
  }),
  name: 'Слоты фильтра',
  args: { before: 'Поиск и выбор', footer: true },
  argTypes: {
    before: {
      name: 'Верхний блок',
      control: 'select',
      options: ['Нет', 'Поиск', 'Выбрать всё', 'Поиск и выбор'],
    },
    footer: { name: 'Кнопка снизу', control: 'boolean' },
  },
  render: ({ before, footer }) => {
    const state = useState<{ city: string[] }>({ city: [] });
    const rows = [
      'Москва',
      'Самара',
      'Волгоград',
      'Челябинск',
      'Екатеринбург',
      'Казань',
    ].map((city) => ({ city }));
    return (
      <TableCanvas
        rows={rows}
        tableConfig={{
          containerStyle: { height: 430, maxWidth: 560 },
          filtering: {
            state,
            filtersInfo: { city: { label: 'Город', clearedValue: [] } },
          },
        }}
        columnConfig={[
          {
            key: 'city',
            name: 'Город',
            width: 260,
            filtering: {
              component: 'select',
              keyInFilterState: 'city',
              valueInRow: (row) => row.city,
              filter: {
                typeOfValue: 'multiple',
                filteringType: (cities, city) =>
                  !cities?.length || cities.includes(city),
              },
              selectOptions: {
                type: 'constant',
                options: rows.map(({ city }) => ({ text: city, value: city })),
              },
              listControls: 'slots',
              listMaxHeight: '240px',
              beforeList:
                before === 'Нет'
                  ? undefined
                  : ({ search, selectAll }) => {
                      if (before === 'Поиск') return search;
                      if (before === 'Выбрать всё') return selectAll;
                      return (
                        <>
                          {search}
                          {selectAll}
                        </>
                      );
                    },
              afterList: footer
                ? ({ setPopoverIsOpen }) => (
                    <Button
                      size="xs"
                      view="accent"
                      stretch
                      onClick={() => setPopoverIsOpen(false)}
                    >
                      Закрыть
                    </Button>
                  )
                : undefined,
            },
          },
        ]}
      />
    );
  },
};

export const EditableFilterChips: StoryObj = {
  ...storySourceDoc({
    preCode: `import { useState } from 'react';
import { Button, Checkbox, TableCanvas } from '@daisforge/ui';`,
    previewSource: 'shown',
  }),
  name: 'Редактируемые чипы фильтров',
  render: () => {
    const rows = [
      {
        title: 'Доставка оборудования',
        city: 'Москва',
        priority: 'Срочный',
        status: 'В работе',
        active: 'Да',
      },
      {
        title: 'Доставка терминалов',
        city: 'Казань',
        priority: 'Срочный',
        status: 'В работе',
        active: 'Да',
      },
      {
        title: 'Доставка карт',
        city: 'Самара',
        priority: 'Срочный',
        status: 'В работе',
        active: 'Да',
      },
      {
        title: 'Доставка документов',
        city: 'Москва',
        priority: 'Срочный',
        status: 'Готово',
        active: 'Да',
      },
      {
        title: 'Доставка образцов',
        city: 'Казань',
        priority: 'Срочный',
        status: 'В работе',
        active: 'Нет',
      },
      {
        title: 'Доставка расходников',
        city: 'Казань',
        priority: 'Обычный',
        status: 'В работе',
        active: 'Да',
      },
      {
        title: 'Возврат терминалов',
        city: 'Москва',
        priority: 'Срочный',
        status: 'В работе',
        active: 'Да',
      },
      {
        title: 'Доставка сейфа',
        city: 'Москва',
        priority: 'Срочный',
        status: 'Готово',
        active: 'Нет',
      },
    ];
    const state = useState({
      title: 'Доставка',
      city: ['Москва', 'Казань'],
      priority: 'Срочный',
      status: 'В работе',
      active: true,
    });
    const options = (values: string[]) =>
      values.map((value) => ({ text: value, value }));

    return (
      <TableCanvas
        rows={rows}
        tableConfig={{
          containerStyle: { height: 380, maxWidth: 920 },
          fullScreenEnabled: true,
          searching: {
            enabled: true,
            isDebounceActive: false,
            placeholder: 'Поиск по заявкам',
          },
          filtering: {
            state,
            filtersInfo: {
              title: { label: 'Заявка', clearedValue: '' },
              city: { label: 'Город', clearedValue: [] },
              priority: { label: 'Приоритет', clearedValue: '' },
              status: { label: 'Статус', clearedValue: '' },
              active: { label: 'Только активные', clearedValue: false },
            },
          },
        }}
        columnConfig={[
          {
            key: 'title',
            name: 'Заявка',
            width: 250,
            searching: { valueInRow: (row) => row.title },
            filtering: {
              component: 'input',
              keyInFilterState: 'title',
              valueInRow: (row) => row.title,
              filter: 'includes',
            },
          },
          {
            key: 'city',
            name: 'Город',
            width: 150,
            filtering: {
              component: 'select',
              keyInFilterState: 'city',
              valueInRow: (row) => row.city,
              filter: {
                typeOfValue: 'multiple',
                filteringType: (cities, city) =>
                  !cities.length || cities.includes(city),
              },
              selectOptions: {
                type: 'constant',
                options: options(['Москва', 'Казань', 'Самара']),
              },
              listControls: 'slots',
              beforeList: ({ search, selectAll }) => (
                <>
                  {search}
                  {selectAll}
                </>
              ),
              afterList: ({ setPopoverIsOpen }) => (
                <Button
                  size="xs"
                  view="accent"
                  stretch
                  onClick={() => setPopoverIsOpen(false)}
                >
                  Закрыть список
                </Button>
              ),
            },
          },
          {
            key: 'priority',
            name: 'Приоритет',
            width: 150,
            filtering: {
              component: 'select',
              keyInFilterState: 'priority',
              valueInRow: (row) => row.priority,
              filter: {
                typeOfValue: 'single',
                filteringType: (value, priority) =>
                  !value || value === priority,
              },
              selectOptions: {
                type: 'constant',
                options: options(['Срочный', 'Обычный']),
              },
            },
          },
          {
            key: 'status',
            name: 'Статус',
            width: 150,
            filtering: {
              component: 'select',
              keyInFilterState: 'status',
              valueInRow: (row) => row.status,
              filter: {
                typeOfValue: 'single',
                filteringType: (value, status) => !value || value === status,
              },
              selectOptions: {
                type: 'constant',
                options: options(['В работе', 'Готово']),
              },
            },
          },
          {
            key: 'active',
            name: 'Активна',
            width: 140,
            filtering: {
              component: 'custom',
              keyInFilterState: 'active',
              valueInRow: (row) => row.active,
              filter: (onlyActive, active) => !onlyActive || active === 'Да',
              customRender: ({ headerContextState }) => (
                <Checkbox
                  size="s"
                  label="Только активные"
                  checked={headerContextState.filters?.active === true}
                  onChange={(event) => {
                    const active = event.target.checked;
                    headerContextState.setFilters?.((prev) => ({
                      ...prev,
                      active,
                    }));
                  }}
                />
              ),
            },
          },
        ]}
      />
    );
  },
};
