import { readFileSync } from 'node:fs';
import { join } from 'node:path';

import { cleanup, render } from '@testing-library/react';
import { SELECT_LIST_PORTAL_ID } from '@ui-kit/components/TableCanvasSharedConstants';
import React from 'react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import {
  EDITOR_BLOCK_BOTTOM_VAR,
  EDITOR_BLOCK_TOP_VAR,
  EDITOR_BOTTOM_LINE_VAR,
  EDITOR_TOP_LINE_VAR,
} from '../constants';
import { TableGlide } from '../TableGlide';
import styles from '../TableGlide.module.css';
import type { ColumnGlideLast } from '../types';

vi.mock('../styled', async (importOriginal) => {
  const { forwardRef } = await import('react');
  const MockDataEditor = forwardRef<HTMLDivElement, { className?: string }>(
    (props, _ref) => <div className={props.className} data-testid="editor" />,
  );
  MockDataEditor.displayName = 'MockDataEditor';
  return {
    ...(await importOriginal<typeof import('../styled')>()),
    StyledGlideDataEditor: MockDataEditor,
  };
});

type Row = Record<string, unknown>;

const columns = [
  { id: 'a', key: 'a', title: 'А', width: 100 },
] as unknown as ColumnGlideLast<Row, unknown>[];

const portals = () => ({
  editor: document.querySelector<HTMLElement>('#portal'),
  selectList: document.querySelector<HTMLElement>(`#${SELECT_LIST_PORTAL_ID}`),
});

describe('TableGlide: портал оверлея редактора', () => {
  beforeEach(() => {
    vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(null);
  });
  afterEach(() => {
    cleanup();
    vi.restoreAllMocks();
  });

  it('ставит класс модуля на оба портала и режим рамки data-атрибутом', () => {
    render(
      <TableGlide
        rows={[{ a: 1 }]}
        columns={columns}
        cellsSelectionMode="range-cell"
      />,
    );
    const { editor, selectList } = portals();

    expect(editor?.classList).toContain(styles.overlayPortal);
    expect(selectList?.classList).toContain(styles.overlayPortal);
    expect(editor?.dataset['focusRing']).toBe('true');
  });

  it('без рамки таблицы помечает портал data-focus-ring="false"', () => {
    render(
      <TableGlide
        rows={[{ a: 1 }]}
        columns={columns}
        cellsSelectionMode="cell"
      />,
    );

    expect(portals().editor?.dataset['focusRing']).toBe('false');
  });
});

describe('TableGlide.module.css', () => {
  // В vitest CSS-модули не применяются, поэтому имена переменных, которые
  // ставит обёртка (syncEditorFrame), сверяются по исходнику
  const cssSource = readFileSync(
    join(import.meta.dirname, '../TableGlide.module.css'),
    'utf8',
  ).replace(/\/\*[\s\S]*?\*\//g, '');

  it.each([
    EDITOR_BLOCK_TOP_VAR,
    EDITOR_BLOCK_BOTTOM_VAR,
    EDITOR_TOP_LINE_VAR,
    EDITOR_BOTTOM_LINE_VAR,
  ])('использует переменную %s', (name) => {
    expect(cssSource).toContain(`var(${name},`);
  });

  it('не использует других своих переменных редактора', () => {
    const used = new Set(cssSource.match(/--table-editor-[\w-]+/g));

    expect([...used].sort()).toEqual(
      [
        EDITOR_BLOCK_BOTTOM_VAR,
        EDITOR_BLOCK_TOP_VAR,
        EDITOR_BOTTOM_LINE_VAR,
        EDITOR_TOP_LINE_VAR,
      ].sort(),
    );
  });
});
