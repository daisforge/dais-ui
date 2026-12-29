import type { Meta, StoryObj } from '@storybook/react-vite';
import {
  type ItemOrGroup,
  ListOfFilters,
} from '@ui-kit/components/ListOfFilters';
import { BodyS, BodyXS } from '@ui-kit/components/Typography';
import {
  backgroundPrimary,
  outlineSolidPrimary,
  surfaceSolidCard,
  surfaceTransparentNegative,
  surfaceTransparentPositive,
  textNegative,
  textPositive,
} from '@ui-kit/tokens';
import React, { type ReactNode } from 'react';
import { expect, userEvent, waitFor, within } from 'storybook/test';

// Состояния ListOfFilters на одном снимке: эталон для переноса стилей со
// styled-components на CSS Modules
const meta: Meta<typeof ListOfFilters> = {
  title: 'Organisms/ListOfFilters/Визуальные тесты',
  tags: ['!autodocs'],
  component: ListOfFilters,
};

export default meta;

type Story = StoryObj<typeof ListOfFilters>;

const noop = () => {};

const LONG_LABEL =
  'Очень длинное значение фильтра, которое не помещается в чип';

const Case = ({
  title,
  width = 640,
  children,
}: {
  title: string;
  width?: number;
  children: ReactNode;
}) => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: 4, width }}>
    <BodyXS>{title}</BodyXS>
    {children}
  </div>
);

const values = (prefix: string, count: number) =>
  Array.from({ length: count }, (_, index) => ({
    id: `${prefix}-${index}`,
    label: `${prefix} ${index + 1}`,
    onClick: noop,
  }));

// Чипы полей compact: выбор из списка, редактор со счётчиком, без
// редактора, длинное значение
const compactItems: ItemOrGroup[] = [
  {
    id: 'city',
    label: 'Москва',
    onClick: noop,
    chip: {
      onClear: noop,
      select: {
        options: [
          { label: 'Москва', value: 'msk' },
          { label: 'Казань', value: 'kzn' },
        ],
        value: 'msk',
        onChange: noop,
        clearedValue: undefined,
      },
    },
  },
  {
    groupId: 'status',
    groupLabel: 'Статус',
    items: values('Статус', 3),
    chip: {
      onClear: noop,
      count: 3,
      renderEditor: () => <BodyS>Редактор статуса</BodyS>,
    },
  },
  {
    id: 'period',
    label: '1–7 декабря',
    onClick: noop,
    chip: { onClear: noop },
  },
  { id: 'long', label: LONG_LABEL, onClick: noop, chip: { onClear: noop } },
];

// Без метаданных чипа compact рисует Chip и ChipGroup, как legacy
const compactManualItems: ItemOrGroup[] = [
  { id: 'manual', label: 'Ручной фильтр', onClick: noop },
  { groupId: 'team', groupLabel: 'Команда', items: values('Команда', 4) },
];

const legacyItems: ItemOrGroup[] = [
  { id: 'single', label: LONG_LABEL, onClick: noop },
  {
    groupId: 'owner',
    groupLabel: 'Очень длинное название группы фильтров, которое обрезается',
    items: [
      { id: 'owner-long', label: LONG_LABEL, onClick: noop },
      ...values('Ответственный', 3),
    ],
  },
];

const overflowItems: ItemOrGroup[] = Array.from({ length: 8 }, (_, index) => ({
  id: `overflow-${index}`,
  label: `Фильтр ${index + 1}`,
  onClick: noop,
  chip: { onClear: noop },
}));

const styledItems: ItemOrGroup[] = [
  {
    id: 'positive',
    label: 'chipStyle',
    onClick: noop,
    chip: { onClear: noop },
  },
  {
    id: 'negative',
    label: 'chipClassName',
    onClick: noop,
    chip: { onClear: noop },
  },
  { id: 'legacy-positive', label: 'chipStyle без чипа поля', onClick: noop },
  {
    id: 'legacy-negative',
    label: 'chipClassName без чипа поля',
    onClick: noop,
  },
];

const isNegative = (itemOrGroup: ItemOrGroup) =>
  'id' in itemOrGroup && String(itemOrGroup.id).endsWith('negative');

// Устаревший chipStyle и его замена chipClassName. Класс потребителя
// перекрывает стили чипа селектором из двух классов, как советует JSDoc
const chipStyle = (itemOrGroup: ItemOrGroup) =>
  isNegative(itemOrGroup)
    ? {}
    : { color: textPositive, backgroundColor: surfaceTransparentPositive };
const chipClassName = (itemOrGroup: ItemOrGroup) =>
  isNegative(itemOrGroup) ? 'list-of-filters-visual-negative' : undefined;
const consumerCss = `
  .list-of-filters__chip.list-of-filters-visual-negative {
    color: ${textNegative};
    background-color: ${surfaceTransparentNegative};
  }
`;

export const States: Story = {
  name: 'Состояния',
  render: () => (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: 16,
        padding: 16,
        backgroundColor: backgroundPrimary,
      }}
    >
      <style>{consumerCss}</style>
      <Case title="compact: выбор, счётчик, без редактора, длинное значение; сброс всех">
        <ListOfFilters opened clearAll={noop} items={compactItems} />
      </Case>
      <Case title="compact без метаданных чипа: Chip и ChipGroup с «+2»">
        <ListOfFilters opened clearAll={noop} items={compactManualItems} />
      </Case>
      <Case title="legacy: длинные значения, ellipsisLabel, «+2», «Сбросить все»">
        <ListOfFilters
          chipPresentation="legacy"
          ellipsisLabel
          opened
          clearAll={noop}
          items={legacyItems}
        />
      </Case>
      <Case title="legacy без фильтров: «Сбросить все» disabled">
        <ListOfFilters
          chipPresentation="legacy"
          opened
          clearAll={noop}
          items={[]}
        />
      </Case>
      <Case title="Переполнение: стрелки прокрутки" width={360}>
        <ListOfFilters opened clearAll={noop} items={overflowItems} />
      </Case>
      <Case title="chipStyle (устаревший) и chipClassName: compact и legacy">
        <ListOfFilters
          opened
          clearAll={noop}
          items={styledItems}
          chipStyle={chipStyle}
          chipClassName={chipClassName}
          showResetAllFiltersButton={false}
        />
        <ListOfFilters
          chipPresentation="legacy"
          opened
          clearAll={noop}
          items={styledItems}
          chipStyle={chipStyle}
          chipClassName={chipClassName}
        />
      </Case>
      <Case title="extraCss, leftSlot, paddingInline, paddingTop, maxHeight, без сброса">
        <ListOfFilters
          opened
          clearAll={noop}
          items={compactItems.slice(0, 3)}
          leftSlot={<BodyXS>Фильтры:</BodyXS>}
          paddingInline={12}
          paddingTop={8}
          maxHeight={40}
          showResetAllFiltersButton={false}
          extraCss={{
            alignItems: 'center',
            border: `1px solid ${outlineSolidPrimary}`,
            borderRadius: 12,
            backgroundColor: surfaceSolidCard,
          }}
        />
      </Case>
    </div>
  ),
};

export const OpenedEditor: Story = {
  name: 'Открытый редактор чипа',
  // Поповер рисуется в портале и держит открытое состояние после play
  parameters: { screenshot: { keepState: true, capture: 'page' } },
  render: () => (
    <div
      style={{
        width: 640,
        height: 240,
        padding: 16,
        backgroundColor: backgroundPrimary,
      }}
    >
      <ListOfFilters opened clearAll={noop} items={compactItems} />
    </div>
  ),
  play: async ({ canvasElement }) => {
    const page = within(canvasElement.ownerDocument.body);
    // Имя кнопки — подпись и счётчик без пробела
    await userEvent.click(
      await page.findByRole('button', { name: /^Статус/, expanded: false }),
    );
    await waitFor(() =>
      expect(page.getByText('Редактор статуса')).toBeVisible(),
    );
  },
};
