import { GridCellKind } from '@daisforge/glide-data-grid';
import { isValidElement, type ReactElement, type ReactNode } from 'react';
import { describe, expect, it, vi } from 'vitest';

import { DEFAULT_EDIT_CELL_PLACEHOLDER } from '../../constants';
import type { KeyText } from '../../feature-key-text/types';
import type { CellInfoGlideInstance } from '../../TableGlideInstance';
import type { ColumnConfig } from '../../types';
import { RenderCellGlide } from '../renderCellGlide';

type Row = {
  name: string;
  amount?: number;
  block?: string;
  treeId?: string;
  __treeLvl?: number;
  childRows?: unknown[];
  childGroups?: unknown[];
  groupKey?: string;
};

const PLACEHOLDER_COLOR = '#485056B0';

const renderCell = ({
  row,
  column,
  editModeEnabled,
  contentAlign,
  mergedAlign,
  emptyCellPlaceholder = true,
  withSubRows = false,
}: {
  row: Row;
  column: ColumnConfig<Row>;
  editModeEnabled: boolean;
  contentAlign?: 'left' | 'center' | 'right';
  mergedAlign?: {
    horizontal?: 'left' | 'center' | 'right';
    vertical?: 'top' | 'center' | 'bottom';
  };
  emptyCellPlaceholder?: boolean | string;
  withSubRows?: boolean;
}) =>
  RenderCellGlide({
    renderCellProps: {
      row,
      column: {
        ...column,
        ...(contentAlign && { contentAlign }),
      },
      ...(mergedAlign && { __mergedCell: { align: mergedAlign } }),
      ctxs: {
        expandedRowsCtx: {
          expandedRowsIds: new Set(),
          setExpandedRowsIds: vi.fn(),
          handleExpandRowDetail: vi.fn(),
          expandButtonColumnKey: undefined,
        },
      },
      theme: {
        tokens: { textSecondary: PLACEHOLDER_COLOR },
        rowSize: 'big',
        cellHorizontalPadding: 8,
        cellVerticalPadding: 4,
      },
    } as unknown as CellInfoGlideInstance<Row, unknown>,
    column,
    tableConfigSubRows: withSubRows ? ({} as never) : undefined,
    tableConfigRowDetailPanel: undefined,
    emptyCellPlaceholder,
    editModeEnabled,
    keyText: 'key' as KeyText,
  });

const collectElements = (
  node: ReactNode,
  result: ReactElement[] = [],
): ReactElement[] => {
  if (Array.isArray(node)) {
    node.forEach((child) => collectElements(child, result));
    return result;
  }
  if (!isValidElement(node)) return result;
  result.push(node);
  collectElements((node.props as { children?: ReactNode }).children, result);
  return result;
};

const findTextElement = (elements: ReactElement[], text: string) =>
  elements.find(
    (element) => (element.props as { children?: unknown }).children === text,
  );

const findPlaceholderContainer = (elements: ReactElement[]) =>
  elements.find(
    (element) => 'justifyContent' in (element.props as Record<string, unknown>),
  );

describe('RenderCellGlide: плейсхолдер пустых ячеек в режиме редактирования', () => {
  it.each([
    [
      false,
      { component: 'inputString', inputProps: { placeholder: 'Поле' } },
      undefined,
    ],
    ['Таблица', { component: 'inputNumber' }, 'Таблица'],
    [
      'Таблица',
      { component: 'inputString', placeholder: 'Колонка' },
      'Колонка',
    ],
    [
      true,
      {
        component: 'select',
        options: { type: 'stateInRowContext', optionsKeyInRowContext: 'items' },
        placeholder: 'Статус',
      },
      'Статус',
    ],
    [true, { component: (): null => null }, undefined],
    [
      true,
      {
        component: (): null => null,
        showSelectIcon: true,
        placeholder: 'Дата',
      },
      'Дата',
    ],
  ] as const)(
    'настройка %s, редактор %o, текст %s',
    (emptyCellPlaceholder, editingCell, expected) => {
      const result = renderCell({
        row: { name: '' },
        column: { key: 'name', name: 'Имя', editingCell } as ColumnConfig<Row>,
        editModeEnabled: true,
        emptyCellPlaceholder,
      });
      const texts = collectElements(result as ReactNode).filter(
        (el) => (el.props as { color?: string }).color === PLACEHOLDER_COLOR,
      );
      expect(
        texts.map((el) => (el.props as { children?: string }).children),
      ).toEqual(expected ? [expected] : []);
    },
  );

  it('пустая редактируемая ячейка показывает «Введите значение» с многоточием', () => {
    const result = renderCell({
      row: { name: '' },
      column: {
        key: 'name',
        name: 'Имя',
        editingCell: { component: 'inputString' },
      } as ColumnConfig<Row>,
      editModeEnabled: true,
    });

    expect(isValidElement(result)).toBe(true);
    const elements = collectElements(result as ReactNode);
    const placeholderText = findTextElement(
      elements,
      DEFAULT_EDIT_CELL_PLACEHOLDER,
    );

    expect(placeholderText).toBeDefined();
    expect(placeholderText?.props).toMatchObject({
      color: PLACEHOLDER_COLOR,
      overflow: 'hidden',
      textOverflow: 'ellipsis',
      autoTooltip: true,
    });
    expect(findPlaceholderContainer(elements)?.props).toMatchObject({
      justifyContent: 'flex-start',
      alignItems: 'center',
      padding: { left: 8, right: 8, top: 0, bottom: 0 },
    });
  });

  it('числовая ячейка выравнивает плейсхолдер по правому краю колонки', () => {
    const result = renderCell({
      row: { name: '' },
      column: {
        key: 'amount',
        name: 'Сумма',
        contentFormat: 'number',
        editingCell: { component: 'inputNumber' },
      } as ColumnConfig<Row>,
      editModeEnabled: true,
      contentAlign: 'right',
    });

    const elements = collectElements(result as ReactNode);

    expect(
      findTextElement(elements, DEFAULT_EDIT_CELL_PLACEHOLDER)?.props,
    ).toMatchObject({
      color: PLACEHOLDER_COLOR,
    });
    expect(findPlaceholderContainer(elements)?.props).toMatchObject({
      justifyContent: 'flex-end',
    });
  });

  it('объединённая ячейка учитывает выравнивание блока', () => {
    const result = renderCell({
      row: { name: '' },
      column: {
        key: 'name',
        name: 'Имя',
        editingCell: { component: 'inputString' },
      } as ColumnConfig<Row>,
      editModeEnabled: true,
      mergedAlign: { horizontal: 'center', vertical: 'bottom' },
    });

    const elements = collectElements(result as ReactNode);

    expect(findPlaceholderContainer(elements)?.props).toMatchObject({
      justifyContent: 'center',
      alignItems: 'flex-end',
      padding: { left: 8, right: 8, top: 4, bottom: 4 },
    });
  });

  it('в древовидной колонке placeholder сворачивается в многоточие и выравнивается', () => {
    const result = renderCell({
      row: { name: '' },
      column: {
        key: 'name',
        name: 'Имя',
        editingCell: { component: 'inputString' },
        subRow: { isColumnWithArrow: true },
      } as ColumnConfig<Row>,
      editModeEnabled: true,
      mergedAlign: { horizontal: 'right', vertical: 'top' },
      withSubRows: true,
    });

    const elements = collectElements(result as ReactNode);
    const placeholderText = findTextElement(
      elements,
      DEFAULT_EDIT_CELL_PLACEHOLDER,
    );

    expect(placeholderText?.props).toMatchObject({
      color: PLACEHOLDER_COLOR,
      overflow: 'hidden',
      textOverflow: 'ellipsis',
      autoTooltip: true,
    });
    expect(findPlaceholderContainer(elements)?.props).toMatchObject({
      justifyContent: 'flex-end',
      alignItems: 'flex-start',
      padding: { top: 4, bottom: 4 },
    });
  });

  it.each([null, undefined])(
    'без подсказки сохраняет результат renderSubRowCell (%s) без обёртки дерева',
    (value) => {
      const result = renderCell({
        row: { name: '', treeId: 'root.subRows.child' },
        column: {
          key: 'name',
          name: 'Имя',
          subRow: {
            isColumnWithArrow: true,
            keyOfColumnInSubRow: 'name',
            editingCell: { component: 'inputString' },
            renderSubRowCell: vi.fn().mockReturnValue(value),
          },
        } as ColumnConfig<Row>,
        editModeEnabled: true,
        emptyCellPlaceholder: false,
        withSubRows: true,
      });

      expect(result).toBe(value);
    },
  );

  it('подстрока уровня больше 0 показывает placeholder', () => {
    const result = renderCell({
      row: { name: '', treeId: 'root.subRows.child' },
      column: {
        key: 'name',
        name: 'Имя',
        subRow: {
          keyOfColumnInSubRow: 'name',
          editingCell: { component: 'inputString' },
        },
      } as ColumnConfig<Row>,
      editModeEnabled: true,
      withSubRows: true,
    });

    const elements = collectElements(result as ReactNode);

    expect(
      findTextElement(elements, DEFAULT_EDIT_CELL_PLACEHOLDER),
    ).toBeDefined();
  });

  it('подстрока берёт placeholder из subRow.editingCell, а не из колонки', () => {
    const result = renderCell({
      row: { name: '', treeId: 'root.subRows.child' },
      column: {
        key: 'name',
        name: 'Имя',
        editingCell: {
          component: 'inputString',
          inputProps: { placeholder: 'Родительская' },
        },
        subRow: {
          keyOfColumnInSubRow: 'name',
          editingCell: {
            component: 'inputString',
            inputProps: { placeholder: 'Дочерняя' },
          },
        },
      } as ColumnConfig<Row>,
      editModeEnabled: true,
      withSubRows: true,
    });

    const elements = collectElements(result as ReactNode);

    expect(findTextElement(elements, 'Дочерняя')).toBeDefined();
    expect(findTextElement(elements, 'Родительская')).toBeUndefined();
  });

  it('null и undefined из renderCell считаются пустой ячейкой в редактировании', () => {
    const result = renderCell({
      row: { name: '' },
      column: {
        key: 'name',
        name: 'Имя',
        editingCell: { component: 'inputString' },
        renderCell: () => undefined as never,
      } as ColumnConfig<Row>,
      editModeEnabled: true,
    });

    const elements = collectElements(result as ReactNode);

    expect(
      findTextElement(elements, DEFAULT_EDIT_CELL_PLACEHOLDER),
    ).toBeDefined();
  });

  it('ноль в числовой колонке не заменяется плейсхолдером', () => {
    const result = renderCell({
      row: { name: '', amount: 0 },
      column: {
        key: 'amount',
        name: 'Сумма',
        contentFormat: 'number',
        editingCell: { component: 'inputNumber' },
      } as ColumnConfig<Row>,
      editModeEnabled: true,
    });

    expect(result).toMatchObject({
      kind: GridCellKind.Text,
      displayData: '0',
      data: '0',
    });
  });

  it('текст placeholder берётся из inputProps.placeholder', () => {
    const result = renderCell({
      row: { name: '' },
      column: {
        key: 'name',
        name: 'Имя',
        editingCell: {
          component: 'inputString',
          inputProps: { placeholder: 'Свой текст' },
        },
      } as ColumnConfig<Row>,
      editModeEnabled: true,
    });

    expect(
      findTextElement(collectElements(result as ReactNode), 'Свой текст')
        ?.props,
    ).toMatchObject({ color: PLACEHOLDER_COLOR });
  });

  it('текст placeholder берётся из selectProps.placeholder', () => {
    const result = renderCell({
      row: { name: '', block: '' },
      column: {
        key: 'block',
        name: 'Блок',
        editingCell: {
          component: 'select',
          options: { type: 'constant', options: [] },
          selectProps: { placeholder: 'Выберите значение' },
        },
      } as ColumnConfig<Row>,
      editModeEnabled: true,
    });

    const elements = collectElements(result as ReactNode);

    expect(findTextElement(elements, 'Выберите значение')?.props).toMatchObject(
      { color: PLACEHOLDER_COLOR },
    );
    expect(
      elements.some(
        (element) => 'icon' in (element.props as Record<string, unknown>),
      ),
    ).toBe(true);
  });

  it('пустой placeholder отключает подсказку в ячейке', () => {
    const result = renderCell({
      row: { name: '' },
      column: {
        key: 'name',
        name: 'Имя',
        editingCell: {
          component: 'inputString',
          inputProps: { placeholder: '' },
        },
      } as ColumnConfig<Row>,
      editModeEnabled: true,
    });

    expect(result).toMatchObject({
      kind: GridCellKind.Text,
      displayData: '',
      data: '',
    });
  });

  it.each([true, false])(
    'учитывает редактируемость строки с полями группы (%s)',
    (editModeEnabled) => {
      const result = renderCell({
        row: {
          name: '',
          block: '',
          childRows: [],
          childGroups: [],
          groupKey: 'group',
        },
        column: {
          key: 'block',
          name: 'Блок',
          editingCell: {
            component: 'select',
            options: { type: 'constant', options: [] },
          },
        } as ColumnConfig<Row>,
        editModeEnabled,
      });

      if (!editModeEnabled) {
        expect(result).toMatchObject({
          kind: GridCellKind.Text,
          displayData: '',
          data: '',
        });
        return;
      }
      expect(
        findTextElement(
          collectElements(result as ReactNode),
          DEFAULT_EDIT_CELL_PLACEHOLDER,
        ),
      ).toBeDefined();
    },
  );

  it('непустая ячейка показывает значение без плейсхолдера', () => {
    const result = renderCell({
      row: { name: 'Иван' },
      column: {
        key: 'name',
        name: 'Имя',
        editingCell: { component: 'inputString' },
      } as ColumnConfig<Row>,
      editModeEnabled: true,
    });

    expect(result).toMatchObject({
      kind: GridCellKind.Text,
      displayData: 'Иван',
      data: 'Иван',
    });
    expect(
      (result as { themeOverride?: unknown }).themeOverride,
    ).toBeUndefined();
  });

  it('вне режима редактирования пустая ячейка остаётся пустой', () => {
    const result = renderCell({
      row: { name: '' },
      column: {
        key: 'name',
        name: 'Имя',
        editingCell: { component: 'inputString' },
      } as ColumnConfig<Row>,
      editModeEnabled: false,
    });

    expect(result).toMatchObject({
      kind: GridCellKind.Text,
      displayData: '',
      data: '',
    });
    expect(
      (result as { themeOverride?: unknown }).themeOverride,
    ).toBeUndefined();
  });

  it('пустая ячейка-select показывает плейсхолдер цветом подсказки и шеврон', () => {
    const result = renderCell({
      row: { name: '', block: '' },
      column: {
        key: 'block',
        name: 'Блок',
        editingCell: {
          component: 'select',
          options: { type: 'constant', options: [] },
        },
      } as ColumnConfig<Row>,
      editModeEnabled: true,
    });

    expect(isValidElement(result)).toBe(true);
    const elements = collectElements(result as ReactNode);
    const placeholderText = findTextElement(
      elements,
      DEFAULT_EDIT_CELL_PLACEHOLDER,
    );

    expect(placeholderText).toBeDefined();
    expect(placeholderText?.props).toMatchObject({
      color: PLACEHOLDER_COLOR,
      overflow: 'hidden',
      textOverflow: 'ellipsis',
      autoTooltip: true,
    });
    expect(
      elements.some(
        (element) => 'icon' in (element.props as Record<string, unknown>),
      ),
    ).toBe(true);
  });
});
