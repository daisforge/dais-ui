/**
 * Скриншотный тест состояний блока управления TableCanvas на одном снимке:
 *
 * 1. Адаптивный блок (size m): кнопка слева и кнопки справа — обычная,
 *    disabled, со счётчиком в contentRight, с дропдауном (шеврон) и disabled
 *    с дропдауном; SplitIconButton в customFeatures с открытым меню (шеврон
 *    перевёрнут). Слева одна кнопка: две и больше адаптивный блок собирает в
 *    меню «Действия».
 * 2. Неадаптивный блок (enableAdaptiveCompress: false, size xs): «Отменить»
 *    без разделителя (промежуток вместо него), accent и disabled кнопки,
 *    поиск с введённым текстом (ширина поля по тексту), разделитель между
 *    кнопками и иконками.
 */
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Counter } from '@ui-kit/components/Counter';
import {
  ColumnConfig,
  SplitIconButton,
  TableCanvas,
} from '@ui-kit/components/TableCanvas';
import { IconDownload, IconPlus, IconStar } from '@ui-kit/icons';
import React from 'react';
import { expect, userEvent, waitFor, within } from 'storybook/test';

export default {
  title: 'Organisms/TableCanvas/ControlBlock/Визуальные тесты состояний',
  tags: ['!autodocs'],
  parameters: { screenshot: { keepState: true } },
} satisfies Meta;

type DemoRow = { id: number; task: string; priority: string };

const rows: DemoRow[] = [
  { id: 1, task: 'Отчёт', priority: 'Высокий' },
  { id: 2, task: 'Сверка', priority: 'Средний' },
  { id: 3, task: 'Бюджет', priority: 'Низкий' },
];

const columns: ColumnConfig<DemoRow>[] = [
  { key: 'id', name: 'ID', width: 80 },
  { key: 'task', name: 'Задача', width: 200 },
  { key: 'priority', name: 'Приоритет', width: 200 },
];

const DROPDOWN_ITEMS = [
  { value: 'csv', label: 'CSV' },
  { value: 'xlsx', label: 'Excel' },
];

const LABELS = [
  { value: 'important', label: 'Важное' },
  { value: 'urgent', label: 'Срочное' },
];

const LabelSplitButton = () => (
  <SplitIconButton
    icon={<IconStar size="s" />}
    chevronSize="xs"
    size="m"
    items={LABELS}
    chevronDomMetadata={{ 'data-testid': 'split-chevron' }}
  />
);

function ControlBlockStates() {
  return (
    <div
      style={{
        width: 1200,
        display: 'flex',
        flexDirection: 'column',
        gap: 24,
      }}
    >
      <TableCanvas
        columnConfig={columns}
        rows={rows}
        tableConfig={{
          containerStyle: { height: 240 },
          searching: { enabled: true, showSearchBlock: true },
          controlBlock: {
            size: 'm',
            leftSideInner: [{ text: 'Создать', contentLeft: <IconPlus /> }],
            rightSideInner: [
              { text: 'Удалить', disabled: true },
              {
                text: 'Задачи',
                contentRight: <Counter count={12} size="xs" view="accent" />,
                disableContentRightFlip: true,
              },
              {
                text: 'Отчёт',
                disabled: true,
                dropdown: { items: DROPDOWN_ITEMS },
              },
              {
                text: 'Экспорт',
                contentLeft: <IconDownload />,
                dropdown: { items: DROPDOWN_ITEMS },
              },
            ],
            customFeatures: [
              { value: 'label', CustomIconRender: LabelSplitButton },
            ],
          },
        }}
      />
      <TableCanvas
        columnConfig={columns}
        rows={rows}
        tableConfig={{
          containerStyle: { height: 240 },
          rowSize: { default: 'small', showInControl: true },
          searching: {
            enabled: true,
            showSearchBlock: true,
            defaultSearchQuery: 'Сверка',
          },
          controlBlock: {
            size: 'xs',
            enableAdaptiveCompress: false,
            leftSideInner: [
              { text: 'Отменить', skipRightDivider: true },
              { text: 'Сохранить', view: 'accent' },
              { text: 'Удалить', disabled: true },
            ],
            rightSideInner: [{ text: 'Обновить' }],
          },
        }}
      />
    </div>
  );
}

export const States: StoryObj = {
  render: () => <ControlBlockStates />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await canvasElement.ownerDocument.fonts.ready;
    // Адаптивный блок грузится лениво: ждём его SplitIconButton, а у
    // неадаптивного — кнопку и поле поиска с текстом
    const chevron = await canvas.findByTestId(
      'split-chevron',
      {},
      { timeout: 5000 },
    );
    await canvas.findByText('Сохранить');
    await expect(await canvas.findByDisplayValue('Сверка')).toBeVisible();
    // Компрессия адаптивного блока считается после измерений
    // eslint-disable-next-line no-promise-executor-return
    await new Promise((resolve) => setTimeout(resolve, 300));

    await userEvent.click(chevron);
    await waitFor(() =>
      expect(
        within(canvasElement.ownerDocument.body).getByText('Срочное'),
      ).toBeVisible(),
    );
    // Флип шеврона и появление меню анимируются
    // eslint-disable-next-line no-promise-executor-return
    await new Promise((resolve) => setTimeout(resolve, 400));
  },
};
