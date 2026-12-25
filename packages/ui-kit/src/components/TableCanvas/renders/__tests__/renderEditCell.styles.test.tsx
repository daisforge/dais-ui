import { readFileSync } from 'node:fs';
import { join } from 'node:path';

import { cleanup, render } from '@testing-library/react';
import React from 'react';
import { afterEach, describe, expect, it, vi } from 'vitest';

import treeStyles from '../../feature-tree/CellExpand.module.css';
import { TREE_LVL_KEY } from '../../feature-tree/constants';
import { getTreeButtonBox } from '../../feature-tree/tree-disclosure-icons';
import type { ColumnConfig, EditingCellInfo } from '../../types';
import { CLASS, CSS_VARIABLES } from '../constants';
import { RenderEditCell } from '../renderEditCell';
import styles from '../RenderEditCell.module.css';

vi.mock('../../contexts', () => ({
  useRowContext: () => ({ rowSize: 'medium' }),
  useExpandedRowsContext: () => ({
    expandedRowsIds: new Set(['parent']),
    setExpandedRowsIds: () => undefined,
  }),
}));
vi.mock('../../feature-row-detail/ctx', () => ({
  useRowDetailHandlerContext: () => ({
    handleExpandRowDetail: () => undefined,
    expandButtonColumnKey: undefined,
  }),
}));
vi.mock('../../feature-edit', async (importOriginal) => ({
  ...(await importOriginal<typeof import('../../feature-edit')>()),
  CellEditorTextAreaInternal: () => null,
}));

type Row = { id: string; name: string; [TREE_LVL_KEY]: number };

afterEach(cleanup);

const renderTreeEditor = (lvl: number) => {
  const column = {
    key: 'name',
    editingCell: { component: 'inputString' },
    subRow: {
      isColumnWithArrow: true,
      keyOfColumnInSubRow: 'name',
      editingCell: { component: 'inputString' },
    },
  } as unknown as ColumnConfig<Row>;
  const row: Row = { id: 'parent', name: 'a', [TREE_LVL_KEY]: lvl };
  return render(
    <RenderEditCell
      editingCellInfo={
        {
          row,
          column,
          cellWidth: 200,
          cellHeight: 32,
        } as EditingCellInfo<Row, unknown>
      }
      column={column}
      tableConfigSubRows={
        {
          getSubRows: () => [{ id: 'child', name: 'b' }],
          rowKeyGetter: (r: Row) => r.id,
        } as never
      }
      tableConfigRowDetailPanel={undefined}
      currIndex={0}
      indexZeroColKey={undefined}
      keyText="key"
    />,
  );
};

describe('RenderEditCell.module.css', () => {
  // Импорт модуля в тестах подменён, поэтому исходник читается с диска
  const css = readFileSync(
    join(import.meta.dirname, '../RenderEditCell.module.css'),
    'utf8',
  ).replace(/\/\*[\s\S]*?\*\//g, '');

  it('имена классов и переменных совпадают с CLASS и CSS_VARIABLES', () => {
    for (const name of [
      CLASS.editableCellWithExpandButton,
      CLASS.expandTreeButton,
      CLASS.expandDetailButton,
      CLASS.cellContent,
      CLASS.subRowCell,
    ]) {
      expect(css).toContain(`:global(.${name})`);
    }
    expect(css).toContain(`var(${CSS_VARIABLES.editorCellHeight})`);
    expect(css).toContain(`var(${CSS_VARIABLES.subrowContainerPaddingLeft})`);
  });
});

describe('RenderEditCell: обёртка редактора в дереве', () => {
  it('корневая строка: классы модуля, шеврон и отступ колонки с шевроном', () => {
    const { container } = renderTreeEditor(0);
    const wrap = container.firstElementChild as HTMLElement;

    expect(wrap.classList.contains(styles.container)).toBe(true);
    expect(wrap.classList.contains(styles.subRow)).toBe(true);
    expect(wrap.classList.contains(CLASS.editableCellWithExpandButton)).toBe(
      true,
    );
    // Уровень 0, колонка с шевроном: отступ ячейки medium (6px)
    expect(
      wrap.style.getPropertyValue(CSS_VARIABLES.subrowContainerPaddingLeft),
    ).toBe('calc(0px + 6px)');
    // Ширина и высота ячейки для шеврона остались в style
    expect(wrap.style.getPropertyValue(CSS_VARIABLES.editorCellHeight)).toBe(
      '32px',
    );
    // Служебные пропсы sc-версии не доходят до DOM
    expect(wrap.outerHTML).not.toMatch(/\$|lvl=|editingmode/i);
  });

  it('дочерняя строка: отступ уровня по шагу medium', () => {
    const { container } = renderTreeEditor(2);
    const wrap = container.firstElementChild as HTMLElement;

    // Шаг medium — 36px на уровень
    expect(
      wrap.style.getPropertyValue(CSS_VARIABLES.subrowContainerPaddingLeft),
    ).toBe('calc(72px + 6px)');
  });

  it('шеврон: класс модуля рядом с публичным, размеры — переменные', () => {
    const { container } = renderTreeEditor(0);
    const chevron = container.querySelector<HTMLElement>(
      `.${CLASS.expandTreeButton}`,
    );
    const { squareSize, layoutWidth, gapToText } = getTreeButtonBox('medium');

    expect(chevron?.classList.contains(treeStyles.cellExpand)).toBe(true);
    expect(chevron?.style.getPropertyValue('--tree-button-square-size')).toBe(
      `${squareSize}px`,
    );
    expect(chevron?.style.getPropertyValue('--tree-button-layout-width')).toBe(
      `${layoutWidth}px`,
    );
    expect(chevron?.style.getPropertyValue('--tree-button-gap')).toBe(
      `${gapToText}px`,
    );
  });
});
