import { getFuncAsString } from '@df-storybook/utils/getFuncAsString';
import { storySourceDoc } from '@df-storybook/utils/storySourceDoc';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from '@ui-kit/components/Button';
import { IconButton } from '@ui-kit/components/IconButton';
import { Popover } from '@ui-kit/components/Popover';
import {
  type ColumnConfig,
  type GridSelection,
  type RowInstrumentsConfig,
  type RowInstrumentsRenderProps,
  TableCanvas,
} from '@ui-kit/components/TableCanvas';
import { Tooltip } from '@ui-kit/components/Tooltip';
import { IconDotsVerticalCenteredOutline, IconPlus } from '@ui-kit/icons';
import { surfaceSolidCard, textPrimary } from '@ui-kit/tokens';
import React, { useCallback, useId, useMemo, useState } from 'react';
import { expect, userEvent, waitFor, within } from 'storybook/test';

import { getGridTarget, hover } from '../visual-helpers';

type RowInstrumentsStoryArgs = {
  rowGeometry?: boolean;
  showSecondTable?: boolean;
};

const meta: Meta<RowInstrumentsStoryArgs> = {
  title: 'Локальные компоненты/TableCanvas/RowInstruments',
  id: 'tablecanvas-row-instruments',
  args: { rowGeometry: false, showSecondTable: true },
  argTypes: {
    rowGeometry: { name: 'Закрепление, разная высота и объединение строк' },
    showSecondTable: { control: false, table: { disable: true } },
  },
  tags: ['!autodocs'],
};

export default meta;

function RowInstrumentsTable({
  prefix,
  hoverPaint,
  instruments,
  readyMenu = false,
  rowGeometry = false,
  fullscreenPortal,
}: {
  prefix: 'A' | 'B';
  hoverPaint: boolean;
  instruments: boolean;
  readyMenu?: boolean;
  rowGeometry?: boolean;
  fullscreenPortal?: HTMLElement | null;
}) {
  type Row = {
    id: string;
    task: string;
    owner: string;
    department: string;
    notes: string;
    count: number;
    checked: boolean;
    readOnly: boolean;
  };

  const createRows = (prefix: string): Row[] =>
    Array.from({ length: 48 }, (_, index) => ({
      id: `${prefix}-${String(index + 1).padStart(2, '0')}`,
      task:
        ['Сверка договоров', 'Проверка лимитов', 'Архивный отчёт'][index] ??
        `Отчёт №${index + 1}`,
      owner:
        ['Анна Волкова', 'Иван Соколов', 'Мария Лебедева'][index % 3] ?? '',
      department: ['Финансы', 'Риски', 'Аудит'][index % 3] ?? '',
      notes: index === 2 ? 'Архивная запись без действий' : 'Ожидает проверки',
      count: 0,
      checked: false,
      readOnly: index === 2,
    }));

  const columns = useMemo<readonly ColumnConfig<Row, { total: number }>[]>(
    () => [
      { key: 'id', name: 'ID', width: 84, renderSummaryCell: () => 'Итого' },
      {
        key: 'task',
        name: 'Задача',
        width: 250,
        renderSummaryCell: ({ row }) => `Записей: ${row.total}`,
      },
      { key: 'owner', name: 'Ответственный', width: 220 },
      { key: 'department', name: 'Подразделение', width: 240 },
      { key: 'notes', name: 'Примечание', width: 330 },
      { key: 'count', name: 'Счётчик', width: 88 },
    ],
    [],
  );
  const getRowKey = useCallback((row: Row) => row.id, []);
  const geometry = useMemo(() => {
    if (!rowGeometry) return {};

    const heights = [62, 38, 48, 56, 40];
    return {
      rowHeight: (_row: Row, _size: unknown, index: number) =>
        heights[index] ?? 42,
      stickyRows: (row: Row) => row.id === `${prefix}-01`,
      mergeCells: {
        rowKeyGetter: getRowKey,
        mergedCellsRegions: [
          { rowKeys: [`${prefix}-04`, `${prefix}-05`], colKeys: ['id'] },
        ],
      },
    };
  }, [getRowKey, prefix, rowGeometry]);

  const [rows, setRows] = useState(() => createRows(prefix));
  const [lastAction, setLastAction] = useState('ожидается');
  const [selection, setSelection] = useState('—');
  const [fullScreened, setFullScreened] = useState(false);

  const swapFirstRows = () => {
    setRows((previous) => {
      const [first, second, ...rest] = previous;
      return first && second ? [second, first, ...rest] : previous;
    });
  };

  const removeRow = (id: string) => {
    setRows((previous) => previous.filter((row) => row.id !== id));
  };

  const increment = (row: Row) => {
    const count = row.count + 1;
    setRows((previous) =>
      previous.map((current) =>
        current.id === row.id ? { ...current, count } : current,
      ),
    );
    setLastAction(`${row.id} · счётчик ${count}`);
  };

  const markChecked = (row: Row) => {
    setRows((previous) =>
      previous.map((current) =>
        current.id === row.id
          ? { ...current, checked: !current.checked }
          : current,
      ),
    );
    setLastAction(`${row.id} · ${row.checked ? 'снята отметка' : 'проверено'}`);
  };

  const onSelectionChange = useCallback((value: GridSelection) => {
    const range = value.current?.range;
    setSelection(range ? `${range.width} × ${range.height}` : '—');
  }, []);

  const renderActions = ({
    row,
    portalRef,
    opened,
    onOpenChange,
  }: RowInstrumentsRenderProps<Row>) => {
    if (row.readOnly) return null;

    return (
      <>
        <Tooltip
          trigger="hover"
          text="Увеличить счётчик"
          usePortal
          frame={portalRef}
          target={
            <IconButton
              size="xs"
              view="secondary"
              aria-label={`Увеличить счётчик ${row.id}`}
              onClick={() => increment(row)}
            >
              <IconPlus size="xs" />
            </IconButton>
          }
        />
        <Popover
          usePortal
          frame={portalRef}
          opened={opened}
          onToggle={onOpenChange}
          closeOnEsc={false}
          closeOnOverlayClick
          placement="bottom-end"
          offset={[0, 6]}
          target={
            <IconButton
              size="xs"
              view="secondary"
              aria-label={`Открыть действия ${row.id}`}
              aria-haspopup="dialog"
              aria-expanded={opened}
            >
              <IconDotsVerticalCenteredOutline size="xs" />
            </IconButton>
          }
        >
          <div
            role="dialog"
            aria-label={`Действия для ${row.id}`}
            style={{
              display: 'grid',
              gap: 8,
              padding: 12,
              width: 236,
              backgroundColor: surfaceSolidCard,
              borderRadius: 12,
              color: textPrimary,
              fontFamily: '"SB Sans Text", Arial, sans-serif',
              fontSize: 14,
            }}
          >
            <strong>
              {row.id} · {row.task}
            </strong>
            <Button size="xs" view="secondary" onClick={() => markChecked(row)}>
              {row.checked ? 'Снять отметку' : 'Отметить проверенным'}
            </Button>
            <Button size="xs" view="secondary" onClick={swapFirstRows}>
              Поменять первые две строки
            </Button>
            <Button
              size="xs"
              view="secondary"
              onClick={() => removeRow(row.id)}
            >
              Убрать текущую строку
            </Button>
            <Button
              size="xs"
              view="secondary"
              onClick={() => onOpenChange(false)}
            >
              Закрыть действия
            </Button>
          </div>
        </Popover>
      </>
    );
  };

  const rowInstruments = ((): RowInstrumentsConfig<Row> | undefined => {
    if (!instruments) return undefined;
    if (!readyMenu) return { rowKeyGetter: getRowKey, renderActions };

    return {
      mode: 'hover',
      rowKeyGetter: getRowKey,
      getRowDropdownConfig: ({ row }) => ({
        items: row.readOnly
          ? []
          : [
              {
                value: 'increment',
                label: `Увеличить счётчик ${row.id}`,
                onItemSelect: () => increment(row),
              },
              {
                value: 'checked',
                label: row.checked ? 'Снять отметку' : 'Отметить проверенным',
                onItemSelect: () => markChecked(row),
              },
            ],
      }),
    };
  })();

  return (
    <section
      aria-label={prefix === 'A' ? 'Основная таблица' : 'Вторая таблица'}
      style={{ width: 'min(100%, 900px)', display: 'grid', gap: 8 }}
    >
      {prefix === 'A' && (
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
          <Button
            size="xs"
            view="secondary"
            onClick={() => setFullScreened(true)}
          >
            Развернуть основную таблицу
          </Button>
          <Button size="xs" view="secondary" onClick={swapFirstRows}>
            Поменять первые две строки
          </Button>
          <Button
            size="xs"
            view="secondary"
            onClick={() => {
              if (rows[0]) removeRow(rows[0].id);
            }}
          >
            Убрать первую строку
          </Button>
        </div>
      )}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16 }}>
        <span role="status">Действие: {lastAction}</span>
        <span>Выделение: {selection}</span>
      </div>
      <TableCanvas
        columnConfig={columns}
        rows={rows}
        bottomSummaryRows={[{ total: rows.length }]}
        tableConfig={{
          containerStyle: { height: prefix === 'A' ? 330 : 200 },
          headerRowHeight: 34,
          rowHeight: 42,
          ...geometry,
          summaryRows: { showDefault: true, showInControl: false },
          hoverEffects: { row: hoverPaint },
          cellsSelection: { mode: 'range-cell', onChange: onSelectionChange },
          fullScreenEnabled: fullscreenPortal
            ? {
                state: [fullScreened, setFullScreened],
                showInControl: fullScreened,
                portal: fullscreenPortal,
              }
            : undefined,
          rowInstruments,
        }}
      />
    </section>
  );
}

function RowInstrumentsDemo({
  rowGeometry = false,
  showSecondTable: initialShowSecondTable = true,
}: RowInstrumentsStoryArgs) {
  const controlsId = useId();
  const [hoverPaint, setHoverPaint] = useState(true);
  const [mainInstruments, setMainInstruments] = useState(true);
  const [secondInstruments, setSecondInstruments] = useState(true);
  const [showSecondTable, setShowSecondTable] = useState(
    initialShowSecondTable,
  );
  const [readyMenu, setReadyMenu] = useState(false);
  const [fullscreenPortal, setFullscreenPortal] = useState<HTMLElement | null>(
    null,
  );

  return (
    <div
      style={{
        display: 'grid',
        gap: 12,
        color: textPrimary,
        fontFamily: '"SB Sans Text", Arial, sans-serif',
        fontSize: 14,
      }}
    >
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16 }}>
        <label htmlFor={`${controlsId}-paint`}>
          <input
            type="checkbox"
            id={`${controlsId}-paint`}
            checked={hoverPaint}
            onChange={(event) => setHoverPaint(event.target.checked)}
          />
          Подсветка строки
        </label>
        <label htmlFor={`${controlsId}-primary`}>
          <input
            type="checkbox"
            id={`${controlsId}-primary`}
            checked={mainInstruments}
            onChange={(event) => setMainInstruments(event.target.checked)}
          />
          Инструменты в основной таблице
        </label>
        <label htmlFor={`${controlsId}-show-secondary`}>
          <input
            type="checkbox"
            id={`${controlsId}-show-secondary`}
            checked={showSecondTable}
            onChange={(event) => setShowSecondTable(event.target.checked)}
          />
          Показать вторую таблицу
        </label>
        {showSecondTable && (
          <label htmlFor={`${controlsId}-secondary`}>
            <input
              type="checkbox"
              id={`${controlsId}-secondary`}
              checked={secondInstruments}
              onChange={(event) => setSecondInstruments(event.target.checked)}
            />
            Инструменты во второй таблице
          </label>
        )}
        {showSecondTable && secondInstruments && (
          <label htmlFor={`${controlsId}-ready-menu`}>
            <input
              type="checkbox"
              id={`${controlsId}-ready-menu`}
              checked={readyMenu}
              onChange={(event) => setReadyMenu(event.target.checked)}
            />
            Готовое меню во второй таблице
          </label>
        )}
      </div>
      <RowInstrumentsTable
        prefix="A"
        hoverPaint={hoverPaint}
        instruments={mainInstruments}
        rowGeometry={rowGeometry}
        fullscreenPortal={fullscreenPortal}
      />
      {showSecondTable && (
        <RowInstrumentsTable
          prefix="B"
          hoverPaint={hoverPaint}
          instruments={secondInstruments}
          readyMenu={readyMenu}
        />
      )}
      <div
        ref={setFullscreenPortal}
        role="region"
        aria-label="Пользовательский полноэкранный контейнер"
      />
    </div>
  );
}

export const Demo: StoryObj<RowInstrumentsStoryArgs> = {
  name: 'Действия по наведению',
  ...storySourceDoc({
    code: `import React, { useCallback, useId, useMemo, useState } from 'react';
import { Button, IconButton, Popover, Tooltip } from '@daisforge/ui';
import { IconDotsVerticalCenteredOutline, IconPlus } from '@daisforge/ui/icons';
import { surfaceSolidCard, textPrimary } from '@daisforge/ui/tokens';
import { type ColumnConfig, type GridSelection, type RowInstrumentsConfig, type RowInstrumentsRenderProps, TableCanvas } from '@daisforge/ui/components/TableCanvas';

type RowInstrumentsStoryArgs = {
  rowGeometry?: boolean;
  showSecondTable?: boolean;
};

${getFuncAsString(
  'packages/storybook/src/stories/TableCanvas/TableCanvas.RowInstruments/TableCanvas.rowInstruments.stories.tsx',
  'RowInstrumentsTable',
)}

${getFuncAsString(
  'packages/storybook/src/stories/TableCanvas/TableCanvas.RowInstruments/TableCanvas.rowInstruments.stories.tsx',
  'RowInstrumentsDemo',
)}
`,
    previewSource: 'hidden',
    type: 'code',
  }),
  render: RowInstrumentsDemo,
};

// Отдельная история оставляет открытое окно для проверки его положения и слоёв.
export const Interactions: StoryObj<RowInstrumentsStoryArgs> = {
  name: 'Действия и окно строки',
  parameters: {
    ...Demo.parameters,
    screenshot: { keepState: true },
  },
  render: () => <RowInstrumentsDemo />,
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement);
    const main = canvas.getByRole('region', { name: 'Основная таблица' });
    const withinMain = within(main);
    const grid = await getGridTarget(main);
    await waitFor(() =>
      expect(grid.getBoundingClientRect().height).toBeGreaterThan(160),
    );

    const hoverRow = (index: number, target = grid) => {
      const { left, top } = target.getBoundingClientRect();
      hover(target, { x: left + 42, y: top + 34 + 42 * index + 21 });
    };
    const menuButton = (rowId: string) =>
      withinMain.findByRole('button', { name: `Открыть действия ${rowId}` });
    const dialogName = { name: 'Действия для A-02' };
    const clickAction = async (target: HTMLElement) => {
      const { left, top, width, height } = target.getBoundingClientRect();
      await userEvent.pointer({
        target,
        keys: '[MouseLeft]',
        coords: { clientX: left + width / 2, clientY: top + height / 2 },
      });
    };

    await step('Кнопка меняет счётчик только выбранной строки', async () => {
      const increase = await waitFor(() => {
        hoverRow(0);
        return withinMain.getByRole('button', {
          name: 'Увеличить счётчик A-01',
        });
      });
      await clickAction(increase);
      await waitFor(() =>
        expect(withinMain.getByRole('status')).toHaveTextContent(
          'Действие: A-01 · счётчик 1',
        ),
      );
    });

    await step(
      'Окно остаётся на своей записи при наведении на другую строку',
      async () => {
        hoverRow(1);
        await clickAction(await menuButton('A-02'));
        const dialog = await withinMain.findByRole('dialog', dialogName);
        hoverRow(0);
        await expect(dialog).toBeVisible();
        await expect(
          withinMain.queryByRole('button', { name: 'Открыть действия A-01' }),
        ).not.toBeInTheDocument();
      },
    );

    await step(
      'Escape закрывает окно, а архивная строка остаётся без действий',
      async () => {
        const dialog = withinMain.getByRole('dialog', dialogName);
        within(dialog)
          .getByRole('button', { name: 'Закрыть действия' })
          .focus();
        await userEvent.keyboard('{Escape}');
        await waitFor(() =>
          expect(
            withinMain.queryByRole('dialog', dialogName),
          ).not.toBeInTheDocument(),
        );
        await expect(await menuButton('A-02')).toHaveFocus();
        await userEvent.keyboard('{Escape}');
        await expect(main.querySelector('canvas[tabindex]')).toHaveFocus();
        hoverRow(2);
        await waitFor(() =>
          expect(
            withinMain.queryByRole('group', { name: 'Инструменты строки' }),
          ).not.toBeInTheDocument(),
        );
      },
    );

    await step('Готовое меню меняет запись второй таблицы', async () => {
      await userEvent.click(
        canvas.getByRole('checkbox', {
          name: 'Готовое меню во второй таблице',
        }),
      );
      const second = canvas.getByRole('region', { name: 'Вторая таблица' });
      const withinSecond = within(second);
      const secondGrid = await getGridTarget(second);
      hoverRow(0, secondGrid);
      await clickAction(
        await withinSecond.findByRole('combobox', { name: 'Действия строки' }),
      );
      await clickAction(
        await withinSecond.findByText('Увеличить счётчик B-01'),
      );
      await waitFor(() =>
        expect(withinSecond.getByRole('status')).toHaveTextContent(
          'Действие: B-01 · счётчик 1',
        ),
      );
      await expect(withinMain.getByRole('status')).toHaveTextContent(
        'Действие: A-01 · счётчик 1',
      );
    });

    hoverRow(1);
    await clickAction(await menuButton('A-02'));
    await expect(
      await withinMain.findByRole('dialog', dialogName),
    ).toBeVisible();
  },
};
