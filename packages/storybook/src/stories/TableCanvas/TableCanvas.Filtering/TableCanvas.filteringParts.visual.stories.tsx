import type { Meta, StoryObj } from '@storybook/react-vite';
import {
  ColumnConfig,
  TableCanvas,
  TableFilterSelect,
  TableFilterSelectList,
  TableFilterSelectListItem,
  TableFilterSelectSearchTextfield,
  TableFilterSelectTotalListItemContainer,
} from '@ui-kit/components/TableCanvas';
import type { SIZE } from '@ui-kit/components/TableCanvas/styles';
import { BodyXS } from '@ui-kit/components/Typography';
import React, { useState } from 'react';
import { expect, userEvent, waitFor, within } from 'storybook/test';
import { css } from 'styled-components';

import { settle } from '../visual-helpers';

/*
 * Снимки частей фильтрации, которых нет на эталонах поповера в шапке:
 * публичные styled-экспорты TableFilterSelect* во всех размерах и состояниях
 * (включая устаревший $css) и блок фильтров в правой панели.
 */
export default {
  title: 'Organisms/TableCanvas/Filtering/Визуальные тесты частей',
  tags: ['!autodocs'],
} satisfies Meta;

const sizes: SIZE[] = ['small', 'medium', 'big'];

const options = [
  { text: 'В работе', value: 'work' },
  {
    text: 'На согласовании у ответственного за выполнение задачи подразделения',
    value: 'approve',
  },
  { text: 'Завершено', value: 'done' },
  { text: 'Отменено', value: 'cancel' },
];

// Устаревший $css должен по-прежнему перекрывать стили пункта.
const deprecatedItemCss = css`
  font-weight: 600;
  text-decoration: underline;
`;

function PartsColumn({ size }: { size: SIZE }) {
  return (
    <div
      data-testid={`parts-${size}`}
      style={{ display: 'grid', gap: 12, width: 260, alignContent: 'start' }}
    >
      <BodyXS>{size}</BodyXS>
      <TableFilterSelectSearchTextfield
        size={size === 'small' ? 'xs' : 's'}
        value="Поиск по значению"
        onChange={() => {}}
      />
      <TableFilterSelectTotalListItemContainer $listIsNonEmpty $beforeList>
        <TableFilterSelectListItem as="div" $size={size} $selected>
          Выбрать всё — выбранный пункт в контейнере «Всего»
        </TableFilterSelectListItem>
      </TableFilterSelectTotalListItemContainer>
      <TableFilterSelectTotalListItemContainer
        $listIsNonEmpty={false}
        $beforeList={false}
      >
        <TableFilterSelectListItem as="div" $size={size}>
          Контейнер без разделителей
        </TableFilterSelectListItem>
      </TableFilterSelectTotalListItemContainer>
      <TableFilterSelectList $maxHeight="140px" aria-label={`Список ${size}`}>
        <TableFilterSelectListItem $size={size}>
          Обычный пункт
        </TableFilterSelectListItem>
        <TableFilterSelectListItem $size={size} $selected>
          Выбранный пункт
        </TableFilterSelectListItem>
        <TableFilterSelectListItem $size={size} $css={deprecatedItemCss}>
          Пункт с $css
        </TableFilterSelectListItem>
        <TableFilterSelectListItem $size={size}>
          Длинный_текст_без_пробелов_переносится_по_символам_внутри_пункта
        </TableFilterSelectListItem>
        <TableFilterSelectListItem $size={size}>
          Пункт ниже прокрутки
        </TableFilterSelectListItem>
      </TableFilterSelectList>
      {/* Пункт без $size получает размер medium по умолчанию */}
      <TableFilterSelectList>
        <TableFilterSelectListItem>Пункт без $size</TableFilterSelectListItem>
      </TableFilterSelectList>
    </div>
  );
}

function SelectExamples() {
  const [multiple, setMultiple] = useState<string[]>(['work', 'approve']);
  const [single, setSingle] = useState('done');
  return (
    <div style={{ display: 'flex', gap: 24, alignItems: 'start' }}>
      <div style={{ border: '1px solid #ccc', borderRadius: 8 }}>
        <TableFilterSelect
          mode="multiple"
          value={multiple}
          onChange={setMultiple}
          options={options}
          size="medium"
          width="300px"
          listMaxHeight="200px"
        />
      </div>
      <div style={{ border: '1px solid #ccc', borderRadius: 8 }}>
        <TableFilterSelect
          mode="single"
          value={single}
          onChange={setSingle}
          options={options}
          size="small"
          width="240px"
          listControls="slots"
          beforeList={({ search }) => search}
          afterList={<BodyXS style={{ padding: 8 }}>Нижний слот</BodyXS>}
        />
      </div>
    </div>
  );
}

/** Публичные части списка фильтра во всех размерах и TableFilterSelect вне таблицы. */
export const PublicParts: StoryObj = {
  render: () => (
    <div style={{ display: 'grid', gap: 24, padding: 16, width: 900 }}>
      <div style={{ display: 'flex', gap: 24 }}>
        {sizes.map((size) => (
          <PartsColumn key={size} size={size} />
        ))}
      </div>
      <SelectExamples />
    </div>
  ),
  play: async ({ canvasElement }) => {
    await canvasElement.ownerDocument.fonts.ready;
    const canvas = within(canvasElement);
    expect(canvas.getAllByText('Пункт с $css')).toHaveLength(3);
    // Multiple: штатные поиск и «Выбрать всё» в частичном состоянии.
    await waitFor(() =>
      expect(
        canvas.getByRole('checkbox', { name: 'Выбрать всё' }),
      ).toBePartiallyChecked(),
    );
    expect(canvas.getByText('Нижний слот')).toBeVisible();
    // Фокус в поле поиска ставится через два кадра — ждём, чтобы снимок был стабильным.
    await settle();
  },
};

type SidebarRow = { task: string; priority: string; status: string };

const sidebarRows: SidebarRow[] = [
  { task: 'Подготовить отчёт', priority: 'Высокий', status: 'В работе' },
  { task: 'Согласовать договор', priority: 'Средний', status: 'Завершено' },
  { task: 'Проверить выписку', priority: 'Низкий', status: 'В работе' },
];

const sidebarColumns: ColumnConfig<SidebarRow>[] = [
  {
    key: 'task',
    name: 'Задача',
    width: 200,
    filtering: {
      component: 'input',
      filter: 'includes',
      keyInFilterState: 'task',
      valueInRow: (r) => r.task,
    },
  },
  {
    key: 'priority',
    name: 'Приоритет',
    width: 160,
    filtering: {
      component: 'select',
      keyInFilterState: 'priority',
      selectOptions: {
        type: 'constant',
        options: ['Высокий', 'Средний', 'Низкий'].map((v) => ({
          value: v,
          text: v,
        })),
      },
      valueInRow: (r) => r.priority,
      filter: {
        typeOfValue: 'single',
        filteringType: (v, r) => !v || v === r,
      },
    },
  },
  {
    key: 'status',
    name: 'Статус',
    width: 160,
    filtering: {
      component: 'select',
      keyInFilterState: 'status',
      selectOptions: {
        type: 'constant',
        options: ['В работе', 'Завершено', 'Отменено'].map((v) => ({
          value: v,
          text: v,
        })),
      },
      valueInRow: (r) => r.status,
      filter: {
        typeOfValue: 'multiple',
        filteringType: (v, r) => !v.length || v.includes(r),
      },
    },
  },
];

function SidebarFiltersTable() {
  const filtering = useState({
    task: '',
    priority: 'Высокий',
    status: ['В работе'],
  });
  return (
    <div style={{ width: 960 }}>
      <TableCanvas
        columnConfig={sidebarColumns}
        rows={sidebarRows}
        tableConfig={{
          containerStyle: { height: 520 },
          rightSidebarConfig: { defaultOpen: true, width: 320 },
          filtering: {
            state: filtering,
            filtersInfo: {
              task: { label: 'Задача', clearedValue: '' },
              priority: { label: 'Приоритет', clearedValue: '' },
              status: { label: 'Статус', clearedValue: [] },
            },
          },
        }}
      />
    </div>
  );
}

async function openSidebar(canvasElement: HTMLElement) {
  await canvasElement.ownerDocument.fonts.ready;
  const sidebar = await waitFor(() => {
    const el = canvasElement.querySelector<HTMLElement>(
      '[data-table-sidebar="right"]',
    );
    if (!el) throw new Error('Правая панель не найдена');
    return el;
  });
  // Ждём конца раскрытия панели: снимок в середине перехода нестабилен.
  await waitFor(() => {
    expect(sidebar.getAnimations({ subtree: true })).toHaveLength(0);
    expect(Math.round(sidebar.getBoundingClientRect().width)).toBe(320 + 44);
  });
  const panel = within(sidebar);
  await waitFor(() =>
    expect(panel.getByPlaceholderText('Поиск по фильтрам')).toBeVisible(),
  );
  return panel;
}

/**
 * Блок фильтров в правой панели: поиск, подписи, поле, одиночный и
 * множественный выбор, кнопки «Очистить / Отменить / Применить» и открытый
 * список множественного фильтра с «Выбрать всё».
 */
export const SidebarFilters: StoryObj = {
  render: () => <SidebarFiltersTable />,
  parameters: { screenshot: { keepState: true, capture: 'page' } },
  play: async ({ canvasElement }) => {
    const panel = await openSidebar(canvasElement);
    expect(panel.getByText('Задача')).toBeVisible();
    expect(panel.getByRole('button', { name: 'Применить' })).toBeVisible();
    // У множественного выбора с чипами плейсхолдера нет — ищем поле по подписи.
    const statusInput = panel
      .getByText('Статус')
      .closest('.rdg-table-sidebar-filter-item')
      ?.querySelector('input');
    if (!statusInput) throw new Error('Поле фильтра «Статус» не найдено');
    await userEvent.click(statusInput);
    const page = within(canvasElement.ownerDocument.body);
    await waitFor(() => expect(page.getByText('Выбрать всё')).toBeVisible());
    await settle();
  },
};

/** Поиск по фильтрам без совпадений: заглушка по центру блока. */
export const SidebarFiltersEmptySearch: StoryObj = {
  render: () => <SidebarFiltersTable />,
  parameters: { screenshot: { capture: 'page' } },
  play: async ({ canvasElement }) => {
    const panel = await openSidebar(canvasElement);
    await userEvent.type(
      panel.getByPlaceholderText('Поиск по фильтрам'),
      'нет такого',
    );
    await waitFor(() => expect(panel.queryByText('Задача')).toBeNull());
    expect(panel.getByRole('button', { name: 'Очистить поиск' })).toBeVisible();
    await settle();
  },
};
