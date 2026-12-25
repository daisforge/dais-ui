/**
 * Визуальный тест сайдбаров с настройками таблицы.
 *
 * Один снимок страницы:
 * - левая панель: длинный заголовок вкладки обрезается многоточием, справа
 *   от него — слот `titleRightSlot`;
 * - правая панель «Настройки» с вкладками «Общие» и «Столбцы»: две кнопки
 *   в сетке по две, включённый и выключенный свитчи, селект с длинным
 *   значением (многоточие) и открытый список этого селекта с галочкой у
 *   выбранного пункта.
 *
 * Список селекта рисуется в портал вне #storybook-root, поэтому снимок
 * страницы (`capture: 'page'`), а открытое состояние сохраняет `keepState`.
 */
import type { Meta, StoryObj } from '@storybook/react-vite';
import { type ColumnConfig, TableCanvas } from '@ui-kit/components/TableCanvas';
import { BodyS, BodyXS } from '@ui-kit/components/Typography';
import {
  IconDocumentOutline,
  IconInfoCircleOutline,
  IconRefresh,
  IconStar,
} from '@ui-kit/icons';
import { expect, userEvent, waitFor, within } from 'storybook/test';

const meta: Meta = {
  title: 'Organisms/TableCanvas/Sidebar/Визуальные тесты настроек',
  parameters: { layout: 'fullscreen' },
  tags: ['!autodocs'],
};
export default meta;

type Story = StoryObj;

type ReportRow = { id: number; report: string; owner: string };

const ROWS: ReportRow[] = [
  { id: 1, report: 'Финансовый отчёт', owner: 'Иванова' },
  { id: 2, report: 'Итоги квартала', owner: 'Петров' },
  { id: 3, report: 'План продаж', owner: 'Сидорова' },
];

const COLUMNS: readonly ColumnConfig<ReportRow>[] = [
  { key: 'id', name: 'ID', width: 80 },
  { key: 'report', name: 'Отчёт', width: 200 },
  { key: 'owner', name: 'Ответственный', width: 160 },
];

const LONG_STATUS = 'Ожидает согласования у руководителя направления';

const noop = () => undefined;

export const SettingsStates: Story = {
  name: 'Настройки таблицы: кнопки, свитчи, селект и длинные тексты',
  render: () => (
    <div style={{ padding: 16, width: 1300 }}>
      <TableCanvas
        rows={ROWS}
        columnConfig={COLUMNS}
        tableConfig={{
          containerStyle: { height: 560 },
          columnsControl: { enable: true, hiding: true },
          controlBlock: {
            customFeatures: [
              {
                value: 'refresh',
                label: 'Обновить',
                Icon: IconRefresh,
                onClick: noop,
                details: {
                  type: 'button',
                  label: 'Обновить',
                  icon: <IconRefresh />,
                  onClick: noop,
                },
              },
              {
                value: 'export',
                label: 'Выгрузить',
                Icon: IconDocumentOutline,
                onClick: noop,
                details: {
                  type: 'button',
                  label: 'Выгрузить',
                  icon: <IconDocumentOutline />,
                  onClick: noop,
                },
              },
              {
                value: 'favorite',
                label: 'В избранном',
                Icon: IconStar,
                onClick: noop,
                details: {
                  type: 'switch',
                  label: 'В избранном',
                  checked: true,
                  onChange: noop,
                },
              },
              {
                value: 'archive',
                label: 'Показывать архив',
                Icon: IconStar,
                onClick: noop,
                details: {
                  type: 'switch',
                  label: 'Показывать архив',
                  checked: false,
                  onChange: noop,
                },
              },
              {
                value: 'status',
                label: 'Статус',
                Icon: IconInfoCircleOutline,
                onClick: noop,
                details: {
                  type: 'select',
                  label: 'Статус отчёта',
                  icon: <IconInfoCircleOutline />,
                  value: 'pending',
                  options: [
                    { value: 'active', label: 'Активный' },
                    { value: 'pending', label: LONG_STATUS },
                  ],
                  onChange: noop,
                },
              },
            ],
          },
          sidebarConfig: {
            defaultOpen: true,
            defaultActiveTabId: 'tableSettings',
          },
          leftSidebarConfig: {
            defaultOpen: true,
            defaultActiveTabId: 'notes',
            customTabs: [
              {
                id: 'notes',
                label: 'Заметки',
                icon: <IconDocumentOutline size="s" />,
                title:
                  'Заметки к отчётам за квартал с очень длинным заголовком панели',
                titleRightSlot: <BodyXS>12 шт.</BodyXS>,
                content: <BodyS>Заметок пока нет</BodyS>,
              },
            ],
          },
        }}
      />
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await waitFor(() => expect(canvas.getByText('Общие')).toBeVisible());
    await waitFor(() =>
      expect(canvas.getByText('Заметок пока нет')).toBeVisible(),
    );

    const target = canvas
      .getAllByText(LONG_STATUS)
      .map((node) => node.closest('button'))
      .find((node) => node !== null);
    if (!target) throw new Error('Нет кнопки селекта');
    await userEvent.click(target);

    const page = within(canvasElement.ownerDocument.body);
    await waitFor(() => expect(page.getByText('Активный')).toBeVisible());
    // Выбранное значение — и в кнопке, и пунктом открытого списка
    await waitFor(() =>
      expect(page.getAllByText(LONG_STATUS).length).toBeGreaterThan(1),
    );
  },
  parameters: { screenshot: { keepState: true, capture: 'page' } },
};
