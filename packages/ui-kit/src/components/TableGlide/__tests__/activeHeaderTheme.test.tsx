import {
  CompactSelection,
  type DataEditorProps,
  type GridSelection,
} from '@daisforge/glide-data-grid';
import { cleanup, render } from '@testing-library/react';
import { HEADER_TOOLTIP_DRAG_ID } from '@ui-kit/components/TableCanvasSharedConstants';
import React from 'react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { defaultIconManager } from '../lib/canvas/cells/iconSprites/defaultIconManager';
import { isPortalHoverLocked } from '../lib/canvas/utils/portalHoverEvents';
import { TableGlide } from '../TableGlide';
import type { ColumnGlideLast } from '../types';
import { GroupHeaderParts } from '../utils/groupHeaderParts';

type EditorProps = {
  className?: string;
  experimental?: DataEditorProps['experimental'];
  drawHeader?: (args: unknown, drawContent: () => void) => void;
  getGroupDetails?: (name: string) => unknown;
};

const editorProps = vi.hoisted(() => ({ current: {} as EditorProps }));

vi.mock('../styled', async (importOriginal) => {
  const { forwardRef } = await import('react');
  const MockDataEditor = forwardRef<HTMLDivElement, EditorProps>(
    (props, _ref) => {
      editorProps.current = props;
      return <div className={props.className} data-testid="editor" />;
    },
  );
  MockDataEditor.displayName = 'MockDataEditor';
  return {
    ...(await importOriginal<typeof import('../styled')>()),
    StyledGlideDataEditor: MockDataEditor,
  };
});

type Row = Record<string, unknown>;
type HeaderDrag = NonNullable<
  NonNullable<EditorProps['experimental']>['headerDrag']
>;

const HEADER_BG = '#ffffff';

const drawHeaderOf = (columnIndex: number) => {
  const ctx = {
    fillRect: vi.fn(),
    globalAlpha: 1,
    fillStyle: '',
  } as unknown as CanvasRenderingContext2D;
  const drawContent = vi.fn();
  editorProps.current.drawHeader?.(
    {
      ctx,
      rect: { x: 0, y: 0, width: 100, height: 36 },
      columnIndex,
      hoverAmount: 0,
      isHovered: false,
      theme: { bgHeader: HEADER_BG, bgHeaderHovered: HEADER_BG },
    },
    drawContent,
  );
};

describe('TableGlide: тема шапки выделенной колонки', () => {
  beforeEach(() => {
    vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(null);
  });
  afterEach(() => {
    cleanup();
    vi.restoreAllMocks();
  });

  it('подсвечивает шапки основного и дополнительного диапазонов, оставляя промежуточную колонку без заливки', () => {
    const themes: Array<{ col: string; bgHeader?: string }> = [];
    const col = (id: string) =>
      ({
        id,
        key: id,
        title: id,
        width: 100,
        renderHeaderCell: ({
          drawArgs,
        }: {
          drawArgs: { theme: { bgHeader?: string } };
        }) => {
          themes.push({ col: id, bgHeader: drawArgs.theme.bgHeader });
          return null;
        },
      }) as unknown as ColumnGlideLast<Row, unknown>;
    const selection: GridSelection = {
      current: {
        cell: [0, 0],
        range: { x: 0, y: 0, width: 1, height: 1 },
        rangeStack: [{ x: 2, y: 1, width: 1, height: 1 }],
      },
      columns: CompactSelection.empty(),
      rows: CompactSelection.empty(),
    };

    render(
      <TableGlide
        rows={[{ a: 1 }, { b: 2 }]}
        columns={[col('a'), col('b'), col('c')]}
        cellsSelectionMode="multi-range-cell"
        gridSelection={selection}
        onGridSelectionChange={vi.fn()}
      />,
    );
    drawHeaderOf(0);
    drawHeaderOf(1);
    drawHeaderOf(2);

    expect(themes).toHaveLength(3);
    expect(themes[0]!.bgHeader).not.toBe(HEADER_BG);
    expect(themes[0]!.bgHeader).toBeTruthy();
    expect(themes[1]!.bgHeader).toBe(HEADER_BG);
    expect(themes[2]!.bgHeader).toBe(themes[0]!.bgHeader);
  });

  it('drawHeader и getGroupDetails не пересоздаются от клика, getGroupDetails меняется со сменой выделенных групп', () => {
    const col = (id: string) =>
      ({
        id,
        key: id,
        title: id,
        width: 100,
        group: 'G',
      }) as unknown as ColumnGlideLast<Row, unknown>;
    const columns = [col('a'), col('b')];
    const rows = [{ a: 1 }, { a: 2 }];
    const onGridSelectionChange = vi.fn();
    const select = (range: {
      x: number;
      y: number;
      width: number;
      height: number;
    }): GridSelection => ({
      current: { cell: [range.x, range.y], range, rangeStack: [] },
      columns: CompactSelection.empty(),
      rows: CompactSelection.empty(),
    });
    const view = (selection: GridSelection) => (
      <TableGlide
        rows={rows}
        columns={columns}
        gridSelection={selection}
        onGridSelectionChange={onGridSelectionChange}
      />
    );

    const { rerender } = render(
      view(select({ x: 0, y: 0, width: 1, height: 1 })),
    );
    const first = editorProps.current;
    // клик ниже в той же колонке: группа выделена не целиком, шапку перерисовывать незачем
    rerender(view(select({ x: 0, y: 1, width: 1, height: 1 })));
    expect(editorProps.current.drawHeader).toBe(first.drawHeader);
    expect(editorProps.current.getGroupDetails).toBe(first.getGroupDetails);
    // диапазон на обе колонки: группа выделена целиком, новая функция перерисует шапку
    rerender(view(select({ x: 0, y: 0, width: 2, height: 1 })));
    expect(editorProps.current.drawHeader).toBe(first.drawHeader);
    expect(editorProps.current.getGroupDetails).not.toBe(first.getGroupDetails);
  });
});

describe('TableGlide: обработчики переноса шапки', () => {
  beforeEach(() => {
    vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(null);
  });
  afterEach(() => {
    cleanup();
    vi.restoreAllMocks();
  });

  function renderDrag(overrides: Partial<HeaderDrag>) {
    render(
      <TableGlide
        rows={[]}
        columns={[]}
        experimental={{
          headerDrag: {
            resolveDrag: () => null,
            canDrag: () => true,
            ...overrides,
          },
        }}
      />,
    );
    return editorProps.current.experimental?.headerDrag;
  }

  it('начинает перенос за ручку приложения без штатного идентификатора', () => {
    const isHandle = vi.fn(() => true);
    const drag = renderDrag({ isHandle });
    expect(drag?.isHandle?.('custom', 1, -2, 15, 20)).toBe(true);
    expect(isHandle).toHaveBeenCalledWith('custom', 1, -2, 15, 20);
  });

  it('распознаёт штатную ручку группы, если приложение добавило свою для другой колонки', () => {
    const drag = renderDrag({ isHandle: (key) => key === 'custom' });
    const hitTest = vi.fn((x: number) =>
      x < 20 ? [{ id: HEADER_TOOLTIP_DRAG_ID }] : [],
    );
    vi.spyOn(GroupHeaderParts.prototype, 'rootAt').mockReturnValue({
      rootNode: { hitTest },
    });

    expect(drag?.isHandle?.('custom', 0, -1, 50, 10)).toBe(true);
    expect(drag?.isHandle?.('group', 1, -2, 15, 10)).toBe(true);
    expect(drag?.isHandle?.('group', 1, -2, 50, 10)).toBe(false);
  });

  it('сохраняет штатную проверку ручки и подписку на иконки без настроек приложения', () => {
    const drag = renderDrag({});
    expect(drag?.isHandle?.('unknown', 0, -1, 0, 0)).toBe(false);
    const release = vi.fn();
    vi.spyOn(defaultIconManager, 'onLoad').mockReturnValue(release);
    drag?.onPreviewInvalidate?.(vi.fn())();
    expect(release).toHaveBeenCalledTimes(1);
  });

  it('подписывает превью на иконки и изменения приложения и снимает обе подписки', () => {
    const releaseApp = vi.fn();
    const onPreviewInvalidate = vi.fn(() => releaseApp);
    const drag = renderDrag({ onPreviewInvalidate });
    const releaseIcons = vi.fn();
    const icons = vi
      .spyOn(defaultIconManager, 'onLoad')
      .mockReturnValue(releaseIcons);
    const redraw = vi.fn();
    const release = drag?.onPreviewInvalidate?.(redraw);
    expect(icons).toHaveBeenCalledWith(redraw);
    expect(onPreviewInvalidate).toHaveBeenCalledWith(redraw);
    release?.();
    expect(releaseApp).toHaveBeenCalledTimes(1);
    expect(releaseIcons).toHaveBeenCalledTimes(1);
  });

  it('снимает подписку на иконки при ошибке подписки приложения', () => {
    const drag = renderDrag({
      onPreviewInvalidate: () => {
        throw new Error('Ошибка подписки');
      },
    });
    const releaseIcons = vi.fn();
    vi.spyOn(defaultIconManager, 'onLoad').mockReturnValue(releaseIcons);
    expect(() => drag?.onPreviewInvalidate?.(vi.fn())).toThrow(
      'Ошибка подписки',
    );
    expect(releaseIcons).toHaveBeenCalledTimes(1);
  });

  it('снимает блокировку наведения при ошибке внешнего обработчика нажатия', () => {
    const drag = renderDrag({
      onPress: () => {
        throw new Error('Ошибка нажатия');
      },
    });
    expect(() => drag?.onPress?.()).toThrow('Ошибка нажатия');
    expect(isPortalHoverLocked()).toBe(false);
  });
});
