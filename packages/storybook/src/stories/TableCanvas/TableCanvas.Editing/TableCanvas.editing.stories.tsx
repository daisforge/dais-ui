/* eslint-disable react-hooks/rules-of-hooks */
import {
  BLOCKS,
  createRowsTree,
  PRODUCTS,
  TreeRow,
  TRIBES,
} from '@df-storybook/data/tableData';
import DocStoryTemplate from '@df-storybook/templates/DocStoryTemplate.mdx';
import { getFuncAsString } from '@df-storybook/utils/getFuncAsString';
import { getTypeAsString } from '@df-storybook/utils/getTypeAsString';
import { storySourceDoc } from '@df-storybook/utils/storySourceDoc';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from '@ui-kit/components/Button';
import { ModalDF } from '@ui-kit/components/ModalDF';
import { Spinner } from '@ui-kit/components/Spinner';
import { Switch } from '@ui-kit/components/Switch';
import {
  CellEditorCombobox,
  CellEditorNumberFormat,
  ColumnConfig,
  EditingCellInfo,
  TableCanvas,
  type TableCanvasEditedCells,
} from '@ui-kit/components/TableCanvas';
import { useDebouncedValue } from '@ui-kit/utils';
import { UIEvent, useCallback, useMemo, useRef, useState } from 'react';
import useSWRInfinite from 'swr/infinite';

const meta: Meta = {
  title: 'Organisms/TableCanvas/Editing',
  tags: ['!autodocs'],
  parameters: {
    docs: {
      page: DocStoryTemplate,
    },
  },
};

export default meta;

type Story = StoryObj;

const treeEditingPreCode = `
import { CellEditorNumberFormat, TableCanvas, type ColumnConfig } from '@daisforge/ui/components/TableCanvas';
import { useMemo, useRef, useState } from 'react';
import type * as React from 'react';

`;

const treeEditingDataPreCode = `
${getTypeAsString('packages/storybook/src/data/tableData.ts', 'TreeRow')}

const BLOCKS = ${JSON.stringify(BLOCKS)} as const;
const TRIBES = ${JSON.stringify(TRIBES)} as const;
const PRODUCTS = ${JSON.stringify(PRODUCTS)} as const;

${getFuncAsString(
  'packages/storybook/src/data/tableData.ts',
  'createSeededRandom',
)}

${getFuncAsString('packages/storybook/src/data/tableData.ts', 'createRowsTree')}
`;

export const Editing: Story = {
  ...storySourceDoc({
    preCode: treeEditingPreCode + treeEditingDataPreCode,
    previewSource: 'shown',
    type: 'code',
  }),
  render: () => {
    const [rows, setRows] = useState(() => createRowsTree());
    const columns = useMemo(
      (): readonly ColumnConfig<TreeRow>[] => [
        {
          key: 'block',
          name: 'Блок',
          editingCell: {
            editable: (r) => r.block === BLOCKS[1],
            error: {
              value: (r) => r.block === BLOCKS[0],
            },
            component: 'select',
            options: {
              type: 'constant',
              options: BLOCKS.map((i) => ({ text: i, value: i })),
            },
          },
          subRow: {
            keyOfColumnInSubRow: (lvl) => {
              switch (lvl) {
                case 0:
                  return 'block';
                case 1:
                  return 'tribe';
                case 2:
                  return 'product';
                default:
                  return 'block';
              }
            },
            editingCell: {
              component: 'inputString',
              inputProps: {
                placeholder: 'Введите значение',
              },
            },

            isColumnWithArrow: true,
            hideHeaderExpandAllArrow: false,
          },
        },
        {
          key: 'blockActivity',
          name: 'Активность блока',
          editingCell: { component: 'inputString' },
        },
        {
          key: 'tribe',
          name: 'Трайб',
          editingCell: {
            component: 'select',
            options: {
              type: 'stateInRowContext',
              optionsKeyInRowContext: 'tribeOptions',
            },
            selectProps: {
              listMaxHeight: '210px',
            },
          },
        },
        {
          key: 'product',
          name: 'Продукт',
          editingCell: {
            component: 'select',
            options: {
              type: 'stateInRowContext',
              optionsKeyInRowContext: 'productOptions',
            },
          },
        },
        {
          key: 'q1',
          name: 'Q1',

          editingCell: {
            component: 'inputNumber',
            inputProps: {
              placeholder: 'Введите значение',
            },
          },
          contentFormat: {
            type: 'number',
            decimalSeparator: ',',
            thousandSeparator: ' ',
            alignContent: 'right',
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
          },
          subRow: {
            keyOfColumnInSubRow: 'q1',
            editingCell: { component: 'inputNumber' },
          },
        },
        {
          key: 'q2',
          name: 'Q2',
          contentFormat: 'number',
          editingCell: {
            component: ({
              row,
              onRowChange,
              column,
              cellHeight,
              cellWidth,
              initialValue,
            }) => {
              const initialValueAsNumber =
                initialValue && !Number.isNaN(+initialValue)
                  ? +initialValue
                  : null;

              const [v, setV] = useState<string | number>(
                initialValueAsNumber ??
                  (row?.[column.key as keyof typeof row] as unknown as number),
              );

              const handleChange = (
                _event?: React.ChangeEvent<HTMLInputElement>,
                values?: {
                  floatValue: number | undefined;
                  formattedValue: string;
                  value: string;
                },
              ) => {
                if (values) {
                  const resultValue =
                    values.floatValue ?? values.formattedValue;
                  setV(resultValue);
                  onRowChange({
                    ...row,
                    [column.key]: resultValue,
                  });
                }
              };
              return (
                <CellEditorNumberFormat
                  cellHeight={cellHeight}
                  cellWidth={cellWidth}
                  autoFocusType={
                    initialValueAsNumber === null
                      ? 'autoFocusAndSelect'
                      : 'autoFocus'
                  }
                  value={v}
                  onChange={handleChange}
                />
              );
            },
          },
          subRow: {
            keyOfColumnInSubRow: 'q2',
            editingCell: { component: 'inputNumber' },
          },
        },
        {
          key: 'q3',
          name: 'Q3',
          contentFormat: 'number',

          editingCell: { component: 'inputNumber' },
          subRow: {
            keyOfColumnInSubRow: 'q3',

            editingCell: {
              component: 'inputNumber',
              error: {
                value(_row, _treeLvl) {
                  return true;
                },
              },
            },
          },
        },
        {
          key: 'q4',
          name: 'Q4',
          contentFormat: 'number',

          editingCell: { component: 'inputNumber' },
          subRow: {
            keyOfColumnInSubRow: 'q4',
            editingCell: { component: 'inputNumber' },
          },
        },
      ],
      [],
    );

    const rowContextValue = useMemo(
      () => ({
        tribeOptions: TRIBES.map((i) => ({ text: i, value: i })),
        productOptions: PRODUCTS.map((i) => ({ text: i, value: i })),
      }),
      [],
    );
    const savedRowsRef = useRef<null | typeof rows>(null);

    return (
      <TableCanvas
        tableConfig={{
          enableLowDprHairline: true,
          containerStyle: { height: '700px' },
          rowSize: {
            showInControl: true,
            default: 'big',
          },
          editing: {
            emptyCellPlaceholder: true,
            onEnableEditing(enableEditorMode) {
              savedRowsRef.current = JSON.parse(JSON.stringify(rows));
              enableEditorMode();
            },
            onCancel(disableEditorMode) {
              if (savedRowsRef.current) {
                setRows(savedRowsRef.current);
              }
              disableEditorMode();
            },
            onSave(disableEditorMode) {
              savedRowsRef.current = null;
              disableEditorMode();
            },
            onRowsChange: setRows,
            rowKeyGetter: (r) => `${r.id}`,
            rowEditable: (r) => r.block !== BLOCKS[1],
          },
          subRows: {
            getSubRows: (row) => row?.subRows,
            rowKeyGetter: (row) => row.id,
          },
          resizableColumn: true,
        }}
        columnConfig={columns}
        rows={rows}
        rowContextValue={rowContextValue}
      />
    );
  },
};

type SimpleRow = { id: string; name: string; value: number };

const simpleRowPreCode = `
${getTypeAsString(
  'packages/storybook/src/stories/TableCanvas/TableCanvas.Editing/TableCanvas.editing.stories.tsx',
  'SimpleRow',
)}
`;

export const EditingButtonsControl: Story = {
  ...storySourceDoc({
    preCode: `
import { TableCanvas, type ColumnConfig } from '@daisforge/ui/components/TableCanvas';
import { useMemo, useRef, useState } from 'react';
${simpleRowPreCode}
`,
    previewSource: 'shown',
    type: 'code',
  }),
  name: 'Кнопки и подсветка — внутреннее состояние',
  render: () => {
    const [rows, setRows] = useState<SimpleRow[]>([
      { id: '1', name: 'Альфа', value: 100 },
      { id: '2', name: 'Бета', value: 200 },
      { id: '3', name: 'Гамма', value: 300 },
    ]);
    const [isSaving, setIsSaving] = useState(false);
    const savedRowsRef = useRef<SimpleRow[] | null>(null);
    const columnConfig = useMemo(
      (): ColumnConfig<SimpleRow>[] => [
        {
          key: 'name',
          name: 'Название',
          editingCell: { component: 'inputString' },
        },
        {
          key: 'value',
          name: 'Значение',
          contentFormat: 'number',
          editingCell: { component: 'inputNumber' },
        },
      ],
      [],
    );

    return (
      <TableCanvas
        tableConfig={{
          containerStyle: { height: '400px' },
          editing: {
            emptyCellPlaceholder: true,
            onRowsChange: setRows,
            rowKeyGetter: (r) => r.id,
            buttons: {
              save: {
                disabled: isSaving,
                isLoading: isSaving,
              },
              cancel: {
                disabled: isSaving,
              },
            },
            onEnableEditing(enableEditorMode) {
              savedRowsRef.current = [...rows];
              enableEditorMode();
            },
            onSave(disableEditorMode) {
              setIsSaving(true);
              setTimeout(() => {
                setIsSaving(false);
                savedRowsRef.current = null;
                disableEditorMode();
              }, 2000);
            },
            onCancel(disableEditorMode) {
              if (savedRowsRef.current) {
                setRows(savedRowsRef.current);
              }
              disableEditorMode();
            },
          },
        }}
        columnConfig={columnConfig}
        rows={rows}
      />
    );
  },
};

export const EditingControlledHighlights: Story = {
  ...storySourceDoc({
    preCode: `
import { Button, Switch } from '@daisforge/ui';
import { TableCanvas, type ColumnConfig, type TableCanvasEditedCells } from '@daisforge/ui/components/TableCanvas';
import { useCallback, useMemo, useRef, useState } from 'react';
${simpleRowPreCode}
`,
    previewSource: 'shown',
    type: 'code',
  }),
  name: 'Подсветка — внешнее состояние',
  render: () => {
    const [rows, setRows] = useState<SimpleRow[]>([
      { id: '1', name: 'Альфа', value: 100 },
      { id: '2', name: 'Бета', value: 200 },
      { id: '3', name: 'Гамма', value: 300 },
    ]);
    const [editedCells, setEditedCells] = useState<
      TableCanvasEditedCells<string>
    >(() => new Map());
    const [editModeEnabled, setEditModeEnabled] = useState(false);
    const savedRowsRef = useRef<SimpleRow[] | null>(null);
    const [highlightNewEdits, setHighlightNewEdits] = useState(true);
    const onEditedCellsChange = useCallback<typeof setEditedCells>(
      (update) => {
        if (highlightNewEdits) setEditedCells(update);
      },
      [highlightNewEdits],
    );
    const columnConfig = useMemo(
      (): ColumnConfig<SimpleRow>[] => [
        {
          key: 'name',
          name: 'Название',
          editingCell: { component: 'inputString' },
        },
        {
          key: 'value',
          name: 'Значение',
          editingCell: { component: 'inputNumber' },
        },
      ],
      [],
    );

    return (
      <>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: 8,
            marginBottom: 12,
          }}
        >
          <Switch
            size="s"
            label="Подсвечивать новые правки"
            disabled={!editModeEnabled}
            checked={highlightNewEdits}
            onChange={(event) => setHighlightNewEdits(event.target.checked)}
          />
          <Button
            size="xs"
            view="secondary"
            disabled={!editModeEnabled}
            onClick={() => setEditedCells(new Map([['1', new Set(['name'])]]))}
          >
            Подсветить только название первой строки
          </Button>
          <Button
            size="xs"
            view="secondary"
            disabled={!editModeEnabled}
            onClick={() => setEditedCells(new Map())}
          >
            Сбросить подсветку
          </Button>
        </div>
        <TableCanvas
          tableConfig={{
            containerStyle: { height: '250px' },
            editing: {
              emptyCellPlaceholder: true,
              enabled: [editModeEnabled, setEditModeEnabled],
              rowKeyGetter: (row) => row.id,
              onRowsChange: setRows,
              editedCellsState: [editedCells, onEditedCellsChange],
              onEnableEditing(enableEditorMode) {
                savedRowsRef.current = rows;
                enableEditorMode();
              },
              onSave(disableEditorMode) {
                savedRowsRef.current = null;
                setEditedCells(new Map());
                disableEditorMode();
              },
              onCancel(disableEditorMode) {
                if (savedRowsRef.current) setRows(savedRowsRef.current);
                savedRowsRef.current = null;
                setEditedCells(new Map());
                disableEditorMode();
              },
            },
          }}
          columnConfig={columnConfig}
          rows={rows}
        />
      </>
    );
  },
};

export const EditingInModal: Story = {
  ...storySourceDoc({
    preCode: `
import { Button, ModalDF } from '@daisforge/ui';
${treeEditingPreCode}${treeEditingDataPreCode}`,
    previewSource: 'shown',
    type: 'code',
  }),
  render: () => {
    const [rows, setRows] = useState(() => createRowsTree());
    const columns = useMemo(
      (): readonly ColumnConfig<TreeRow>[] => [
        {
          key: 'block',
          name: 'Блок',
          editingCell: {
            editable: (r) => r.block === BLOCKS[1],
            error: {
              value: (r) => r.block === BLOCKS[0],
            },
            component: 'select',
            options: {
              type: 'constant',
              options: BLOCKS.map((i) => ({ text: i, value: i })),
            },
          },
          subRow: {
            keyOfColumnInSubRow: (lvl) => {
              switch (lvl) {
                case 0:
                  return 'block';
                case 1:
                  return 'tribe';
                case 2:
                  return 'product';
                default:
                  return 'block';
              }
            },
            editingCell: {
              component: 'inputString',
              inputProps: {
                placeholder: 'Введите значение',
              },
            },

            isColumnWithArrow: true,
            hideHeaderExpandAllArrow: false,
          },
        },
        {
          key: 'blockActivity',
          name: 'Активность блока',
          editingCell: { component: 'inputString' },
        },
        {
          key: 'tribe',
          name: 'Трайб',
          editingCell: {
            component: 'select',
            options: {
              type: 'stateInRowContext',
              optionsKeyInRowContext: 'tribeOptions',
            },
            selectProps: {
              listMaxHeight: '210px',
            },
          },
        },
        {
          key: 'product',
          name: 'Продукт',
          editingCell: {
            component: 'select',
            options: {
              type: 'stateInRowContext',
              optionsKeyInRowContext: 'productOptions',
            },
          },
        },
        {
          key: 'q1',
          name: 'Q1',

          editingCell: {
            component: 'inputNumber',
            inputProps: {
              placeholder: 'Введите значение',
            },
          },
          contentFormat: {
            type: 'number',
            decimalSeparator: ',',
            thousandSeparator: ' ',
            alignContent: 'right',
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
          },
          subRow: {
            keyOfColumnInSubRow: 'q1',
            editingCell: { component: 'inputNumber' },
          },
        },
        {
          key: 'q2',
          name: 'Q2',
          contentFormat: 'number',
          editingCell: {
            component: ({
              row,
              onRowChange,
              column,
              cellHeight,
              cellWidth,
              initialValue,
            }) => {
              const initialValueAsNumber =
                initialValue && !Number.isNaN(+initialValue)
                  ? +initialValue
                  : null;

              const [v, setV] = useState<string | number>(
                initialValueAsNumber ??
                  (row?.[column.key as keyof typeof row] as unknown as number),
              );

              const handleChange = (
                _event?: React.ChangeEvent<HTMLInputElement>,
                values?: {
                  floatValue: number | undefined;
                  formattedValue: string;
                  value: string;
                },
              ) => {
                if (values) {
                  const resultValue =
                    values.floatValue ?? values.formattedValue;
                  setV(resultValue);
                  onRowChange({
                    ...row,
                    [column.key]: resultValue,
                  });
                }
              };
              return (
                <CellEditorNumberFormat
                  cellHeight={cellHeight}
                  cellWidth={cellWidth}
                  autoFocusType={
                    initialValueAsNumber === null
                      ? 'autoFocusAndSelect'
                      : 'autoFocus'
                  }
                  value={v}
                  onChange={handleChange}
                />
              );
            },
          },
          subRow: {
            keyOfColumnInSubRow: 'q2',
            editingCell: { component: 'inputNumber' },
          },
        },
        {
          key: 'q3',
          name: 'Q3',
          contentFormat: 'number',

          editingCell: { component: 'inputNumber' },
          subRow: {
            keyOfColumnInSubRow: 'q3',

            editingCell: {
              component: 'inputNumber',
              error: {
                value(_row, _treeLvl) {
                  return true;
                },
              },
            },
          },
        },
        {
          key: 'q4',
          name: 'Q4',
          contentFormat: 'number',

          editingCell: { component: 'inputNumber' },
          subRow: {
            keyOfColumnInSubRow: 'q4',
            editingCell: { component: 'inputNumber' },
          },
        },
      ],
      [],
    );

    const rowContextValue = useMemo(
      () => ({
        tribeOptions: TRIBES.map((i) => ({ text: i, value: i })),
        productOptions: PRODUCTS.map((i) => ({ text: i, value: i })),
      }),
      [],
    );
    const savedRowsRef = useRef<null | typeof rows>(null);
    const [opened, setOpened] = useState(false);
    return (
      <>
        <Button type="button" onClick={() => setOpened((prev) => !prev)}>
          Toggle Modal
        </Button>
        <ModalDF opened={opened} onClose={() => setOpened(false)}>
          <ModalDF.Main>
            <ModalDF.Header
              title="Режим редактирования внутри модальных окон"
              badge={{ text: `tableConfig.editorOverlayPortal: 'inside'` }}
            />
            <ModalDF.Content>
              <TableCanvas
                tableConfig={{
                  // КЛЮЧЕВОЕ СВОЙСТВО ДЛЯ КОРРЕКТНОЙ РАБОТЫ РЕЖИМА РЕДАКТИРОВАНИЯ ВНУТРИ МОДАЛЬНЫХ ОКОН
                  editorOverlayPortal: 'inside',
                  //
                  containerStyle: {
                    height: '60vh',
                    width: '80vw',
                  },
                  rowSize: {
                    showInControl: true,
                    default: 'big',
                  },
                  editing: {
                    emptyCellPlaceholder: true,
                    defaultEnabled: true,
                    onEnableEditing(enableEditorMode) {
                      savedRowsRef.current = JSON.parse(JSON.stringify(rows));
                      enableEditorMode();
                    },
                    onCancel(disableEditorMode) {
                      if (savedRowsRef.current) {
                        setRows(savedRowsRef.current);
                      }
                      disableEditorMode();
                    },
                    onSave(disableEditorMode) {
                      savedRowsRef.current = null;
                      disableEditorMode();
                    },
                    onRowsChange: setRows,
                    rowKeyGetter: (r) => `${r.id}`,
                    rowEditable: (r) => r.block !== BLOCKS[1],
                  },
                  subRows: {
                    getSubRows: (row) => row?.subRows,
                    rowKeyGetter: (row) => row.id,
                  },
                  resizableColumn: true,
                }}
                columnConfig={columns}
                rows={rows}
                rowContextValue={rowContextValue}
              />
            </ModalDF.Content>
          </ModalDF.Main>
        </ModalDF>
      </>
    );
  },
};

type InvoiceRow = {
  id: string;
  name: string;
  amount: number;
  limit: number;
  status: 'new' | 'approved' | 'rejected';
};

const INVOICE_ROWS: InvoiceRow[] = [
  {
    id: '1',
    name: 'Аренда офиса',
    amount: 120000,
    limit: 150000,
    status: 'approved',
  },
  { id: '2', name: '', amount: 48000, limit: 50000, status: 'new' },
  { id: '3', name: 'Канцелярия', amount: 9000, limit: 5000, status: 'new' },
  {
    id: '4',
    name: 'Командировка',
    amount: 70000,
    limit: 40000,
    status: 'rejected',
  },
  { id: '5', name: '', amount: 99000, limit: 30000, status: 'new' },
  {
    id: '6',
    name: 'Обучение',
    amount: 15000,
    limit: 20000,
    status: 'approved',
  },
];

const rowErrorsPreCode = `
import { Button } from '@daisforge/ui';
import { TableCanvas, type ColumnConfig } from '@daisforge/ui/components/TableCanvas';
import { useMemo, useState } from 'react';

${getTypeAsString(
  'packages/storybook/src/stories/TableCanvas/TableCanvas.Editing/TableCanvas.editing.stories.tsx',
  'InvoiceRow',
)}

const INVOICE_ROWS: InvoiceRow[] = ${JSON.stringify(INVOICE_ROWS)};
`;

export const EditingRowErrors: Story = {
  ...storySourceDoc({
    preCode: rowErrorsPreCode,
    previewSource: 'shown',
    type: 'code',
  }),
  name: 'Row Errors (индикатор и ошибка всей строки)',
  render: () => {
    const [rows, setRows] = useState<InvoiceRow[]>(INVOICE_ROWS);
    const [indicatorColumn, setIndicatorColumn] = useState(true);
    const [selectedRows, setSelectedRows] = useState<ReadonlySet<string>>(
      () => new Set(),
    );

    const columnConfig = useMemo(
      (): ColumnConfig<InvoiceRow>[] => [
        {
          key: 'name',
          name: 'Назначение',
          editingCell: {
            component: 'inputString',
            error: {
              value: (row) => row.name.trim() === '',
              tooltip: () => 'Назначение платежа не заполнено',
            },
          },
        },
        {
          key: 'amount',
          name: 'Сумма',
          contentFormat: 'number',
          editingCell: {
            component: 'inputNumber',
            error: {
              value: (row) => row.amount > row.limit,
              tooltip: (row) => ({
                text: `Сумма превышает лимит ${row.limit}`,
                placement: 'right',
                maxWidth: 240,
              }),
            },
          },
        },
        {
          key: 'limit',
          name: 'Лимит',
          contentFormat: 'number',
          editingCell: { component: 'inputNumber' },
        },
        {
          key: 'status',
          name: 'Статус',
          editingCell: {
            component: 'select',
            options: {
              type: 'constant',
              options: [
                { text: 'Новая', value: 'new' },
                { text: 'Согласована', value: 'approved' },
                { text: 'Отклонена', value: 'rejected' },
              ],
            },
          },
        },
      ],
      [],
    );

    return (
      <>
        <Button
          size="s"
          view="secondary"
          style={{ marginBottom: 12 }}
          onClick={() => setIndicatorColumn((v) => !v)}
        >
          {indicatorColumn
            ? 'Скрыть столбец-индикатор'
            : 'Показать столбец-индикатор'}
        </Button>
        <TableCanvas
          tableConfig={{
            containerStyle: { height: '400px' },
            rowMarkers: {},
            rowSize: { showInControl: true, default: 'big' },
            selecting: {
              state: [selectedRows, setSelectedRows],
              rowKeyGetter: (r) => r.id,
            },
            editing: {
              emptyCellPlaceholder: true,
              defaultEnabled: true,
              onRowsChange: setRows,
              rowKeyGetter: (r) => r.id,
              rowErrors: {
                indicatorColumn,
                isErrorRow: (row) => row.status === 'rejected',
                tooltip: ({ isErrorRow, errorCellsCount }) =>
                  isErrorRow
                    ? 'Строка отклонена'
                    : `Ошибок в строке: ${errorCellsCount}`,
              },
            },
          }}
          columnConfig={columnConfig}
          rows={rows}
        />
      </>
    );
  },
};

type Counterparty = { id: string; name: string };

const COUNTERPARTY_FORMS = ['ООО', 'АО', 'ПАО', 'ИП'];
const COUNTERPARTY_WORDS = [
  'Альфа',
  'Вектор',
  'Гранит',
  'Дельта',
  'Север',
  'Орбита',
  'Прогресс',
  'Сигма',
];

function makeCounterparty(i: number): Counterparty {
  return {
    id: `cp-${i + 1}`,
    name: `${COUNTERPARTY_FORMS[i % COUNTERPARTY_FORMS.length]} «${
      COUNTERPARTY_WORDS[i % COUNTERPARTY_WORDS.length]
    } ${String(i + 1).padStart(4, '0')}»`,
  };
}

const COUNTERPARTIES: Counterparty[] = Array.from({ length: 1000 }, (_, i) =>
  makeCounterparty(i),
);

const COUNTERPARTIES_PAGE_SIZE = 50;

type CounterpartyPage = { items: Counterparty[]; hasMore: boolean };

// Имитация бэкенда: поиск по названию и постраничная выдача с задержкой.
function fetchCounterparties({
  search,
  offset,
}: {
  search: string;
  offset: number;
}) {
  return new Promise<CounterpartyPage>((resolve) => {
    setTimeout(() => {
      const query = search.trim().toLowerCase();
      const filtered = query
        ? COUNTERPARTIES.filter((c) => c.name.toLowerCase().includes(query))
        : COUNTERPARTIES;
      const items = filtered.slice(offset, offset + COUNTERPARTIES_PAGE_SIZE);
      resolve({
        items,
        hasMore: offset + items.length < filtered.length,
      });
    }, 500);
  });
}

// Кеш SWR живёт вне редактора, поэтому страницы переживают закрытие ячейки.
// Ключ включает поисковый запрос: для каждого запроса свой набор страниц.
function useCounterpartyOptions() {
  const [search, setSearch] = useState('');
  const debouncedSearch = useDebouncedValue(search, 300);

  const { data, size, setSize, isValidating } = useSWRInfinite(
    (pageIndex, previousPage: CounterpartyPage | null) =>
      previousPage && !previousPage.hasMore
        ? null
        : (['story-counterparties', debouncedSearch, pageIndex] as const),
    ([, query, pageIndex]) =>
      fetchCounterparties({
        search: query,
        offset: pageIndex * COUNTERPARTIES_PAGE_SIZE,
      }),
    {
      keepPreviousData: true,
      revalidateFirstPage: false,
      revalidateIfStale: false,
      revalidateOnFocus: false,
      revalidateOnReconnect: false,
    },
  );

  const items = data?.flatMap((page) => page.items) ?? [];
  const hasMore = data?.[data.length - 1]?.hasMore ?? true;

  const loadNext = () => {
    if (!isValidating && hasMore) setSize(size + 1);
  };

  return { items, isLoading: isValidating, setSearch, loadNext };
}

type ContractRow = {
  id: string;
  contract: string;
  counterpartyId: string;
  counterpartyName: string;
  amount: number;
};

// Часть контрагентов взята из дальних страниц: их нет в первой порции,
// но редактор всё равно открывается с выбранным значением.
const CONTRACT_ROWS: ContractRow[] = [3, 17, 128, 402, 777, 999].map(
  (cpIndex, i) => ({
    id: `${i + 1}`,
    contract: `Договор № ${100 + i}`,
    counterpartyId: makeCounterparty(cpIndex).id,
    counterpartyName: makeCounterparty(cpIndex).name,
    amount: (i + 1) * 125000,
  }),
);

function CounterpartyCellEditor({
  info: { row, cellWidth, cellHeight, onRowChange, readOnly, theme },
  disableLeftOffset,
}: {
  info: EditingCellInfo<ContractRow>;
  disableLeftOffset: boolean | undefined;
}) {
  const { items, isLoading, setSearch, loadNext } = useCounterpartyOptions();

  // Текущее значение строки всегда в списке, даже если его страница ещё не загружена.
  const options = [
    { value: row.counterpartyId, label: row.counterpartyName },
    ...items
      .filter((c) => c.id !== row.counterpartyId)
      .map((c) => ({ value: c.id, label: c.name })),
  ];

  const handleScroll = (e: UIEvent<HTMLElement>) => {
    const el = e.currentTarget;
    if (el.scrollTop + el.clientHeight >= el.scrollHeight - 50) loadNext();
  };

  return (
    <CellEditorCombobox
      autoFocusType="autoFocus"
      cellWidth={cellWidth}
      cellHeight={cellHeight}
      disableLeftOffset={disableLeftOffset}
      paddingInline={theme.cellHorizontalPadding}
      readOnly={readOnly}
      items={options}
      defaultValue={row.counterpartyId}
      virtual
      // Фильтрует бэкенд, локальный фильтр Combobox отключён.
      filter={() => true}
      onChangeValue={setSearch}
      onScroll={handleScroll}
      afterList={
        isLoading ? (
          <div
            style={{ display: 'flex', justifyContent: 'center', padding: 8 }}
          >
            <Spinner size="s" />
          </div>
        ) : null
      }
      onChange={(value: unknown) => {
        if (typeof value !== 'string') return;
        const label = options.find((o) => o.value === value)?.label;
        onRowChange(
          {
            ...row,
            counterpartyId: value,
            counterpartyName: label ?? row.counterpartyName,
          },
          true,
        );
      }}
    />
  );
}

const selectInfiniteScrollPreCode = `
import { Spinner } from '@daisforge/ui/components/Spinner';
import { CellEditorCombobox, TableCanvas, type ColumnConfig, type EditingCellInfo } from '@daisforge/ui/components/TableCanvas';
import { useDebouncedValue } from '@daisforge/ui/utils';
import { useMemo, useState, type UIEvent } from 'react';
import useSWRInfinite from 'swr/infinite';

${getTypeAsString(
  'packages/storybook/src/stories/TableCanvas/TableCanvas.Editing/TableCanvas.editing.stories.tsx',
  'Counterparty',
)}

${getTypeAsString(
  'packages/storybook/src/stories/TableCanvas/TableCanvas.Editing/TableCanvas.editing.stories.tsx',
  'CounterpartyPage',
)}

${getTypeAsString(
  'packages/storybook/src/stories/TableCanvas/TableCanvas.Editing/TableCanvas.editing.stories.tsx',
  'ContractRow',
)}

const COUNTERPARTY_FORMS = ${JSON.stringify(COUNTERPARTY_FORMS)};
const COUNTERPARTY_WORDS = ${JSON.stringify(COUNTERPARTY_WORDS)};

${getFuncAsString(
  'packages/storybook/src/stories/TableCanvas/TableCanvas.Editing/TableCanvas.editing.stories.tsx',
  'makeCounterparty',
)}

const COUNTERPARTIES: Counterparty[] = Array.from({ length: ${
  COUNTERPARTIES.length
} }, (_, i) => makeCounterparty(i));
const COUNTERPARTIES_PAGE_SIZE = ${COUNTERPARTIES_PAGE_SIZE};
const CONTRACT_ROWS: ContractRow[] = ${JSON.stringify(CONTRACT_ROWS)};

${getFuncAsString(
  'packages/storybook/src/stories/TableCanvas/TableCanvas.Editing/TableCanvas.editing.stories.tsx',
  'fetchCounterparties',
)}

${getFuncAsString(
  'packages/storybook/src/stories/TableCanvas/TableCanvas.Editing/TableCanvas.editing.stories.tsx',
  'useCounterpartyOptions',
)}

${getFuncAsString(
  'packages/storybook/src/stories/TableCanvas/TableCanvas.Editing/TableCanvas.editing.stories.tsx',
  'CounterpartyCellEditor',
)}
`;

export const EditingSelectInfiniteScroll: Story = {
  ...storySourceDoc({
    preCode: selectInfiniteScrollPreCode,
    previewSource: 'shown',
    type: 'code',
  }),
  name: 'Select с подгрузкой по скроллу (кастомный редактор)',
  render: () => {
    const [rows, setRows] = useState<ContractRow[]>(CONTRACT_ROWS);

    const columnConfig = useMemo(
      (): ColumnConfig<ContractRow>[] => [
        { key: 'contract', name: 'Договор' },
        {
          key: 'counterpartyName',
          name: 'Контрагент',
          width: 280,
          editingCell: {
            component: (info, _lvl, disableLeftOffset) => (
              <CounterpartyCellEditor
                info={info}
                disableLeftOffset={disableLeftOffset}
              />
            ),
            // Шеврон селекта в ячейке, как у component: 'select'.
            showSelectIcon: true,
          },
        },
        {
          key: 'amount',
          name: 'Сумма',
          contentFormat: 'number',
          editingCell: { component: 'inputNumber' },
        },
      ],
      [],
    );

    return (
      <TableCanvas
        tableConfig={{
          containerStyle: { height: '400px' },
          rowSize: { showInControl: true, default: 'big' },
          editing: {
            emptyCellPlaceholder: true,
            defaultEnabled: true,
            onRowsChange: setRows,
            rowKeyGetter: (r) => r.id,
          },
        }}
        columnConfig={columnConfig}
        rows={rows}
      />
    );
  },
};
