import { getFuncAsString } from '@df-storybook/utils/getFuncAsString';
import { storySourceDoc } from '@df-storybook/utils/storySourceDoc';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from '@ui-kit/components/Button';
import { Dropdown } from '@ui-kit/components/Dropdown';
import { ModalDF } from '@ui-kit/components/ModalDF';
import {
  type ColumnConfig,
  type GridSelection,
  type RowInstrumentsConfig,
  TableCanvas,
} from '@ui-kit/components/TableCanvas';
import { TextField } from '@ui-kit/components/TextField';
import {
  IconCopyOutline,
  IconEditOutline,
  IconPlus,
  IconTrashOutline,
} from '@ui-kit/icons';
import { surfaceSolidCard, textPrimary } from '@ui-kit/tokens';
import React, { useCallback, useId, useMemo, useRef, useState } from 'react';
import { expect, userEvent, waitFor, within } from 'storybook/test';

import { getGridTarget, hover } from '../visual-helpers';

type RowInstrumentsStoryArgs = {
  rowSize?: 'small' | 'medium' | 'big';
  rowGeometry?: boolean;
  rowSelection?: boolean;
  showSecondTable?: boolean;
};

const meta: Meta<RowInstrumentsStoryArgs> = {
  title: 'Organisms/TableCanvas/RowInstruments',
  id: 'tablecanvas-row-instruments',
  args: { rowSize: 'medium' },
  argTypes: {
    rowSize: {
      name: 'Размер строки',
      options: ['small', 'medium', 'big'],
      control: 'radio',
    },
    rowSelection: { control: false, table: { disable: true } },
    rowGeometry: { control: false, table: { disable: true } },
    showSecondTable: { control: false, table: { disable: true } },
  },
  tags: ['!autodocs'],
};

export default meta;

function RowMenuExample({
  rowSize = 'medium',
  variant = 'default',
}: {
  rowSize?: 'small' | 'medium' | 'big';
  variant?: 'default' | 'merged' | 'tall';
}) {
  type Task = {
    id: number;
    department: string;
    task: string;
    owner: string;
    status: string;
  };

  const [rows, setRows] = useState<Task[]>(() => [
    {
      id: 1,
      department: 'Финансы',
      task: 'Сверить платежи за месяц',
      owner: 'Анна Волкова',
      status: 'В работе',
    },
    {
      id: 2,
      department: 'Финансы',
      task: 'Согласовать бюджет',
      owner: 'Анна Волкова',
      status: 'На согласовании',
    },
    {
      id: 3,
      department: 'Финансы',
      task: 'Закрыть отчётный период',
      owner: 'Иван Соколов',
      status: 'В очереди',
    },
    {
      id: 4,
      department: 'Закупки',
      task: 'Сравнить предложения',
      owner: 'Мария Лебедева',
      status: 'Готово',
    },
    {
      id: 5,
      department: 'Закупки',
      task: 'Составить перечень поставщиков',
      owner: 'Мария Лебедева',
      status: 'В работе',
    },
    {
      id: 6,
      department: 'Закупки',
      task: 'Обновить условия поставки',
      owner: 'Павел Орлов',
      status: 'На согласовании',
    },
    {
      id: 7,
      department: 'Аудит',
      task: 'Проверить договоры',
      owner: 'Софья Белова',
      status: 'В работе',
    },
    {
      id: 8,
      department: 'Аудит',
      task: 'Подготовить заключение',
      owner: 'Софья Белова',
      status: 'В очереди',
    },
    {
      id: 9,
      department: 'Аудит',
      task: 'Передать отчёт заказчику',
      owner: 'Алексей Попов',
      status: 'В очереди',
    },
  ]);
  const nextId = useRef(10);
  const [draft, setDraft] = useState<Task | null>(null);
  const [selectedRows, setSelectedRows] = useState<
    ReadonlySet<string | number>
  >(() => new Set<string | number>());
  const getRowKey = useCallback((row: Task) => row.id, []);
  const columns = useMemo<readonly ColumnConfig<Task>[]>(
    () => [
      { key: 'department', name: 'Подразделение', width: 160 },
      { key: 'owner', name: 'Ответственный', width: 180 },
      { key: 'task', name: 'Задача', width: 310 },
      { key: 'status', name: 'Статус', width: 200 },
    ],
    [],
  );

  const duplicate = (row: Task) => {
    const copy = { ...row, id: nextId.current++, task: `${row.task} (копия)` };
    setRows((current) =>
      current.flatMap((item) => (item.id === row.id ? [item, copy] : [item])),
    );
  };

  const remove = (id: number) => {
    setRows((current) => current.filter((item) => item.id !== id));
    setSelectedRows((selected) => {
      const remaining = new Set(selected);
      remaining.delete(id);
      return remaining;
    });
  };

  const save = () => {
    if (!draft?.task.trim()) return;
    setRows((current) =>
      current.map((item) =>
        item.id === draft.id ? { ...draft, task: draft.task.trim() } : item,
      ),
    );
    setDraft(null);
  };

  const rowInstruments: RowInstrumentsConfig<Task> = {
    rowKeyGetter: getRowKey,
    getRowInstrument: ({ row }) => ({
      label: `Действия: ${row.task}`,
      items: [
        {
          value: 'edit',
          label: 'Редактировать',
          contentLeft: <IconEditOutline size="xs" color="inherit" />,
          onItemSelect: () => setDraft(row),
        },
        {
          value: 'duplicate',
          label: 'Дублировать',
          contentLeft: <IconCopyOutline size="xs" color="inherit" />,
          onItemSelect: () => duplicate(row),
        },
        {
          value: 'delete',
          label: 'Удалить строку',
          dividerBefore: true,
          view: 'negative',
          contentLeft: <IconTrashOutline size="xs" color="inherit" />,
          onItemSelect: () => remove(row.id),
        },
      ],
    }),
  };

  return (
    <>
      <TableCanvas
        key={rowSize}
        columnConfig={columns}
        rows={rows}
        tableConfig={{
          containerStyle: { height: 500, maxWidth: 980 },
          rowSize: { default: rowSize, showInControl: true },
          rowMarkers: { startIndex: 1 },
          selecting: {
            state: [selectedRows, setSelectedRows],
            rowKeyGetter: getRowKey,
          },
          cellsSelection: { mode: 'range-cell' },
          hoverEffects: { row: true },
          mergeCells:
            variant === 'merged'
              ? { mergeByCellValues: ['department', 'owner'] }
              : undefined,
          rowHeight:
            variant === 'tall'
              ? (_row, _size, index) => [80, 144, 240][index % 3] ?? 80
              : undefined,
          rowInstruments,
        }}
      />
      {draft && (
        <ModalDF opened onClose={() => setDraft(null)}>
          <ModalDF.Main>
            <ModalDF.Header title="Редактировать задачу" />
            <ModalDF.Content>
              <TextField
                autoFocus
                label="Название задачи"
                value={draft.task}
                onChange={(event) =>
                  setDraft({ ...draft, task: event.target.value })
                }
              />
            </ModalDF.Content>
            <ModalDF.Footer
              rightBlock={
                <>
                  <Button view="secondary" onClick={() => setDraft(null)}>
                    Отмена
                  </Button>
                  <Button disabled={!draft.task.trim()} onClick={save}>
                    Сохранить
                  </Button>
                </>
              }
            />
          </ModalDF.Main>
        </ModalDF>
      )}
    </>
  );
}

// Статические ссылки на исходники читают и Storybook, и генератор метаданных.
const menuSource = `import React, { useCallback, useMemo, useRef, useState } from 'react';
import { Button, ModalDF, TextField } from '@daisforge/ui';
import { IconCopyOutline, IconEditOutline, IconTrashOutline } from '@daisforge/ui/icons';
import { type ColumnConfig, type RowInstrumentsConfig, TableCanvas } from '@daisforge/ui/components/TableCanvas';

${getFuncAsString(
  'packages/storybook/src/stories/TableCanvas/TableCanvas.RowInstruments/TableCanvas.rowInstruments.stories.tsx',
  'RowMenuExample',
)}`;
const demoCode = `${menuSource}

export const Example = () => <RowMenuExample />;`;
const mergedCode = `${menuSource}

export const Example = () => <RowMenuExample variant="merged" />;`;
const tallCode = `${menuSource}

export const Example = () => <RowMenuExample variant="tall" />;`;

export const Demo: StoryObj<RowInstrumentsStoryArgs> = {
  ...storySourceDoc({ code: demoCode, previewSource: 'hidden', type: 'code' }),
  name: 'Меню действий строки',
  render: ({ rowSize }) => <RowMenuExample rowSize={rowSize} />,
};

export const MergedCells: StoryObj<RowInstrumentsStoryArgs> = {
  ...storySourceDoc({
    code: mergedCode,
    previewSource: 'hidden',
    type: 'code',
  }),
  name: 'Объединённые ячейки',
  render: ({ rowSize }) => (
    <RowMenuExample rowSize={rowSize} variant="merged" />
  ),
};

export const TallRows: StoryObj<RowInstrumentsStoryArgs> = {
  ...storySourceDoc({ code: tallCode, previewSource: 'hidden', type: 'code' }),
  name: 'Высокие строки',
  render: ({ rowSize }) => <RowMenuExample rowSize={rowSize} variant="tall" />,
};

function RowInstrumentsTable({
  prefix,
  hoverPaint,
  instruments,
  rowSize,
  setInstruments,
  readyMenu = false,
  rowGeometry = false,
  rowSelection = false,
  fullscreenPortal,
}: {
  prefix: 'A' | 'B';
  hoverPaint: boolean;
  instruments: boolean;
  rowSize: 'small' | 'medium' | 'big';
  setInstruments: React.Dispatch<React.SetStateAction<boolean>>;
  readyMenu?: boolean;
  rowGeometry?: boolean;
  rowSelection?: boolean;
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
  const getSelectionKey = useCallback((row: Row) => `task-${row.id}`, []);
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
  const [closeCount, setCloseCount] = useState(0);
  const selected = useState<ReadonlySet<string | number>>(
    () => new Set<string | number>(),
  );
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

  const onSelectionChange = useCallback(
    (value: GridSelection) => {
      const range = value.current?.range;
      setSelection(range ? `${range.width} × ${range.height}` : '—');
      // Имитируем обновление данных приложения при сбросе выделения.
      if (rowSelection && !range)
        setRows((current) => current.map((row) => ({ ...row })));
    },
    [rowSelection],
  );

  const rowInstruments: RowInstrumentsConfig<Row> = {
    enabled: [instruments, setInstruments],
    getRowInstrument: ({ row, rowKey }) => {
      if (row.readOnly) return null;
      if (readyMenu || row.id.endsWith('-07')) {
        return {
          onClose:
            prefix === 'A'
              ? () => setCloseCount((count) => count + 1)
              : undefined,
          dropdownProps: {
            beforeList: (
              <Button
                size="xs"
                view="secondary"
                onClick={() =>
                  setRows((current) =>
                    current.map((item) =>
                      item.id === row.id ? { ...item, count: 0 } : item,
                    ),
                  )
                }
              >
                Сбросить счётчик
              </Button>
            ),
          },
          items: [
            {
              value: 'increment',
              label: `Увеличить счётчик ${row.id}`,
              contentLeft: <IconPlus size="xs" />,
              onItemSelect: () => increment(row),
            },
            {
              value: 'checked',
              label: row.checked ? 'Снять отметку' : 'Отметить проверенным',
              onItemSelect: () => markChecked(row),
            },
            {
              value: 'remove',
              label: 'Убрать строку',
              view: 'negative',
              dividerBefore: true,
              contentLeft: <IconTrashOutline size="xs" color="inherit" />,
              onItemSelect: () => removeRow(row.id),
            },
          ],
        };
      }
      if (row.id.endsWith('-06')) {
        return {
          icon: IconPlus,
          label: `Увеличить счётчик ${row.id}`,
          onClick: () => increment(row),
        };
      }
      if (row.id.endsWith('-08')) {
        return {
          label: 'Поставить отметку',
          renderButton: ({ buttonProps }) => (
            <button {...buttonProps} type="button">
              ✓
            </button>
          ),
          onClick: () => markChecked(row),
        };
      }
      return {
        label: `Открыть действия ${rowKey}`,
        renderContent: ({ close, portalRef }) => (
          <div
            role="group"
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
            <Button size="xs" view="secondary" onClick={() => increment(row)}>
              Увеличить счётчик {row.id}
            </Button>
            <Button size="xs" view="secondary" onClick={() => markChecked(row)}>
              {row.checked ? 'Снять отметку' : 'Отметить проверенным'}
            </Button>
            {row.id.endsWith('-01') && (
              <Dropdown
                portal={portalRef}
                items={[{ value: 'check', label: 'Изменить отметку' }]}
                onItemSelect={() => markChecked(row)}
              >
                <Button size="xs" view="secondary" aria-label="Другие действия">
                  Другие действия
                </Button>
              </Dropdown>
            )}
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
            <Button size="xs" view="secondary" onClick={close}>
              Закрыть действия
            </Button>
          </div>
        ),
      };
    },
  };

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
        {rowSelection && (
          <span>Отмечены: {[...selected[0]].join(', ') || '—'}</span>
        )}
        {closeCount > 0 && <span>Закрытий меню: {closeCount}</span>}
      </div>
      <TableCanvas
        key={rowSize}
        columnConfig={columns}
        rows={rows}
        bottomSummaryRows={[{ total: rows.length }]}
        tableConfig={{
          containerStyle: { height: prefix === 'A' ? 330 : 200 },
          headerRowHeight: 34,
          rowSize: { default: rowSize, showInControl: false },
          ...geometry,
          selecting: rowSelection
            ? { state: selected, rowKeyGetter: getSelectionKey }
            : undefined,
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
  rowSize = 'medium',
  rowGeometry = false,
  rowSelection = false,
  showSecondTable: initialShowSecondTable = false,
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
        setInstruments={setMainInstruments}
        rowSize={rowSize}
        rowGeometry={rowGeometry}
        rowSelection={rowSelection}
        fullscreenPortal={fullscreenPortal}
      />
      {showSecondTable && (
        <RowInstrumentsTable
          prefix="B"
          hoverPaint={hoverPaint}
          instruments={secondInstruments}
          setInstruments={setSecondInstruments}
          rowSize={rowSize}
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

const variantsSource = `import React, { useCallback, useId, useMemo, useState } from 'react';
import { Button, Dropdown } from '@daisforge/ui';
import { IconPlus, IconTrashOutline } from '@daisforge/ui/icons';
import { surfaceSolidCard, textPrimary } from '@daisforge/ui/tokens';
import { type ColumnConfig, type GridSelection, type RowInstrumentsConfig, TableCanvas } from '@daisforge/ui/components/TableCanvas';

type RowInstrumentsStoryArgs = {
  rowSize?: 'small' | 'medium' | 'big';
  rowGeometry?: boolean;
  rowSelection?: boolean;
  showSecondTable?: boolean;
};

${getFuncAsString(
  'packages/storybook/src/stories/TableCanvas/TableCanvas.RowInstruments/TableCanvas.rowInstruments.stories.tsx',
  'RowInstrumentsTable',
)}

${getFuncAsString(
  'packages/storybook/src/stories/TableCanvas/TableCanvas.RowInstruments/TableCanvas.rowInstruments.stories.tsx',
  'RowInstrumentsDemo',
)}`;
const variantsCode = `${variantsSource}

export const Example = () => <RowInstrumentsDemo />;`;
const interactionsCode = `${variantsSource}

export const Example = () => <RowInstrumentsDemo showSecondTable />;`;

export const Variants: StoryObj<RowInstrumentsStoryArgs> = {
  name: 'Одиночное действие и Popover',
  args: { rowGeometry: false, rowSelection: false, showSecondTable: false },
  argTypes: {
    rowSelection: {
      name: 'Чекбоксы строк',
      control: 'boolean',
      table: { disable: false },
    },
    rowGeometry: {
      name: 'Закрепление, разная высота и объединение строк',
      control: 'boolean',
      table: { disable: false },
    },
  },
  ...storySourceDoc({
    code: variantsCode,
    previewSource: 'hidden',
    type: 'code',
  }),
  render: RowInstrumentsDemo,
};

// Отдельная история оставляет открытое окно для проверки его положения и слоёв.
export const Interactions: StoryObj<RowInstrumentsStoryArgs> = {
  name: 'Проверка двух таблиц',
  parameters: {
    docs: {
      canvas: { sourceState: 'hidden' },
      source: storySourceDoc(
        { code: interactionsCode, type: 'code' },
        'lastLevel',
      ),
    },
    screenshot: { keepState: true },
  },
  render: () => <RowInstrumentsDemo showSecondTable />,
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
      hover(target, { x: left + 42, y: top + 34 + 32 * index + 16 });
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
        hoverRow(5);
        return withinMain.getByRole('button', {
          name: 'Увеличить счётчик A-06',
        });
      });
      await clickAction(increase);
      await waitFor(() =>
        expect(withinMain.getByRole('status')).toHaveTextContent(
          'Действие: A-06 · счётчик 1',
        ),
      );
    });

    await step(
      'Окно остаётся на своей записи при наведении на другую строку',
      async () => {
        hoverRow(1);
        await clickAction(await menuButton('A-02'));
        const dialog = await withinMain.findByRole('group', dialogName);
        hoverRow(0);
        await expect(dialog).toBeVisible();
        await expect(withinMain.getByRole('dialog')).toContainElement(dialog);
        await expect(
          withinMain.queryByRole('button', { name: 'Открыть действия A-01' }),
        ).not.toBeInTheDocument();
      },
    );

    await step(
      'Escape закрывает окно, а архивная строка остаётся без действий',
      async () => {
        const dialog = withinMain.getByRole('group', dialogName);
        within(dialog)
          .getByRole('button', { name: 'Закрыть действия' })
          .focus();
        await userEvent.keyboard('{Escape}');
        await waitFor(() =>
          expect(
            withinMain.queryByRole('group', dialogName),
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
        'Действие: A-06 · счётчик 1',
      );
    });

    hoverRow(1);
    await clickAction(await menuButton('A-02'));
    await expect(
      await withinMain.findByRole('group', dialogName),
    ).toBeVisible();
  },
};
