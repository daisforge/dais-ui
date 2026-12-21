import type { GridSelection } from '@daisforge/glide-data-grid';

import {
  coveredShiftRows,
  getShiftRowSource,
} from '../../../TableGlide/hooks/selection/gridSelection';
import type { Rectangle, TransferColumnConfig } from '../types';
import { buildActiveDataRange } from './buildActiveDataRange';
import { findFirstDataCol } from './findFirstDataCol';
import { rangeToIndexes } from './rangeToIndexes';
import {
  getSelectedDataColumnIndexes,
  getSelectedRowIndexes,
  hasColumnsOnlySelection,
  hasRowsOnlySelection,
  isContiguousIndexes,
} from './selectionTargets';

/** Какая ось выделения стала источником переноса данных. */
export type TransferTargetKind = 'cells' | 'cell-ranges' | 'columns' | 'rows';

/** Клампит прямоугольник к data-колонкам (без сервисных). null — если пустой. */
function clampRectToData(
  rect: Rectangle,
  firstDataCol: number,
): Rectangle | null {
  const x = Math.max(rect.x, firstDataCol);
  const width = rect.x + rect.width - x;
  if (width <= 0 || rect.height <= 0) return null;
  return { x, y: rect.y, width, height: rect.height };
}

function rectContainsRect(outer: Rectangle, inner: Rectangle): boolean {
  return (
    inner.x >= outer.x &&
    inner.y >= outer.y &&
    inner.x + inner.width <= outer.x + outer.width &&
    inner.y + inner.height <= outer.y + outer.height
  );
}

/*
 * Приведения `as number` ниже нужны из-за `noUncheckedIndexedAccess`: TypeScript
 * считает чтение из Map и по индексу потенциально undefined. Здесь значения
 * гарантированы: границы и списки строятся из непустых прямоугольников, а узлы
 * дерева заранее создаются заполненными.
 */
function getRectBounds(rects: readonly Rectangle[]): Rectangle {
  let minX = Number.POSITIVE_INFINITY;
  let minY = Number.POSITIVE_INFINITY;
  let maxX = Number.NEGATIVE_INFINITY;
  let maxY = Number.NEGATIVE_INFINITY;

  for (const rect of rects) {
    minX = Math.min(minX, rect.x);
    minY = Math.min(minY, rect.y);
    maxX = Math.max(maxX, rect.x + rect.width);
    maxY = Math.max(maxY, rect.y + rect.height);
  }

  return { x: minX, y: minY, width: maxX - minX, height: maxY - minY };
}

function collectIndexes(
  rects: readonly Rectangle[],
  axis: 'x' | 'y',
): number[] {
  const indexes = new Set<number>();

  for (const rect of rects) {
    const start = axis === 'x' ? rect.x : rect.y;
    const end = start + (axis === 'x' ? rect.width : rect.height);
    for (let index = start; index < end; index += 1) indexes.add(index);
  }

  return [...indexes].sort((a, b) => a - b);
}

interface CoverageEvent {
  start: number;
  end: number;
  delta: number;
}

/** Проверяет заполненность объединения прямоугольников, не обходя каждую ячейку большой области. */
function unionIsSolidRect(
  rects: readonly Rectangle[],
  bounds: Rectangle,
): boolean {
  if (rects.length === 1) return true;

  const cellChecks = rects.reduce(
    (sum, rect) => sum + rect.width * rect.height,
    0,
  );
  const geometricChecks =
    rects.length * Math.ceil(Math.log2(rects.length + 1)) * 4;

  // Для небольших разреженных выделений перебор ячеек дешевле геометрической проверки.
  if (cellChecks <= geometricChecks) {
    const coveredCells = new Set<string>();
    for (const { x: startX, y: startY, width, height } of rects) {
      for (let x = startX; x < startX + width; x += 1) {
        for (let y = startY; y < startY + height; y += 1)
          coveredCells.add(`${x},${y}`);
      }
    }
    return coveredCells.size === bounds.width * bounds.height;
  }

  const xBoundaries = new Set<number>();
  const yBoundaryIndexes = new Map<number, number>();
  for (const rect of rects) {
    xBoundaries.add(rect.x);
    xBoundaries.add(rect.x + rect.width);
    yBoundaryIndexes.set(rect.y, 0);
    yBoundaryIndexes.set(rect.y + rect.height, 0);
  }
  const sortedXBoundaries = [...xBoundaries].sort((a, b) => a - b);
  const sortedYBoundaries = [...yBoundaryIndexes.keys()].sort((a, b) => a - b);
  sortedYBoundaries.forEach((boundary, index) =>
    yBoundaryIndexes.set(boundary, index),
  );

  const events = new Map<number, CoverageEvent[]>();
  const addEvent = (x: number, event: CoverageEvent) => {
    const atBoundary = events.get(x);
    if (atBoundary) atBoundary.push(event);
    else events.set(x, [event]);
  };

  for (const rect of rects) {
    const start = yBoundaryIndexes.get(rect.y) as number;
    const end = (yBoundaryIndexes.get(rect.y + rect.height) as number) - 1;
    addEvent(rect.x, { start, end, delta: 1 });
    addEvent(rect.x + rect.width, { start, end, delta: -1 });
  }

  // Segment tree хранит минимальное покрытие по вертикальным промежуткам между границами.
  const intervalCount = sortedYBoundaries.length - 1;
  const treeSize = intervalCount * 4;
  const minCoverage = new Array<number>(treeSize).fill(0);
  const lazyCoverage = new Array<number>(treeSize).fill(0);
  const applyCoverage = (node: number, delta: number) => {
    minCoverage[node] = (minCoverage[node] as number) + delta;
    lazyCoverage[node] = (lazyCoverage[node] as number) + delta;
  };
  const pushCoverage = (node: number) => {
    const delta = lazyCoverage[node] as number;
    if (delta === 0) return;
    applyCoverage(node * 2, delta);
    applyCoverage(node * 2 + 1, delta);
    lazyCoverage[node] = 0;
  };
  const updateCoverage = (
    node: number,
    left: number,
    right: number,
    start: number,
    end: number,
    delta: number,
  ) => {
    if (start <= left && right <= end) {
      applyCoverage(node, delta);
      return;
    }
    pushCoverage(node);
    const middle = Math.floor((left + right) / 2);
    if (start <= middle)
      updateCoverage(node * 2, left, middle, start, end, delta);
    if (end > middle)
      updateCoverage(node * 2 + 1, middle + 1, right, start, end, delta);
    minCoverage[node] = Math.min(
      minCoverage[node * 2] as number,
      minCoverage[node * 2 + 1] as number,
    );
  };

  for (let index = 0; index < sortedXBoundaries.length - 1; index += 1) {
    const x = sortedXBoundaries[index] as number;
    for (const event of events.get(x) ?? []) {
      updateCoverage(
        1,
        0,
        intervalCount - 1,
        event.start,
        event.end,
        event.delta,
      );
    }
    // На каждом промежутке между x-границами покрыты должны быть все y-промежутки.
    if (minCoverage[1] === 0) return false;
  }

  return true;
}

/**
 * Нормализованное описание выделения для copy/paste/fill: к чему сводятся
 * любые оси (ячейки `current.range`, колонки по шапке, строки по нумерации).
 *
 * Ключевая идея — единый формат «таргетов» как ПЕРЕСЕЧЕНИЕ явных списков
 * `rowTargets × colTargets`. Смежные диапазоны разворачиваются в
 * последовательные индексы, несмежные (Ctrl) приходят как есть.
 */
export interface TransferTargets {
  kind: TransferTargetKind;
  /** Прямоугольник-обёртка выделения (якорь + габариты), уже без сервисных колонок. */
  range: Rectangle;
  /** Явные индексы целевых строк (по возрастанию). */
  rowTargets: number[];
  /** Явные индексы целевых колонок данных (по возрастанию). */
  colTargets: number[];
  /** Смежны ли строки (нет разрывов) — паста использует для broadcast. */
  contiguousRows: boolean;
  /** Смежны ли колонки (нет разрывов) — паста использует для broadcast. */
  contiguousCols: boolean;
}

/**
 * Результат классификации выделения:
 * - `ok` — есть что переносить (`targets`);
 * - `empty` — переносить нечего (нет выделения);
 * - `unsupported` — выделение есть, но перенос по нему не поддержан (напр.
 *   multi-range 2D-разброс) → повод для нотификации об ошибке.
 */
export type ResolveTransferResult =
  | {
      status: 'ok';
      targets: TransferTargets;
      copyRange?: Rectangle;
      exactPasteRows: boolean;
    }
  | { status: 'empty' }
  | { status: 'unsupported'; reason: 'scattered-2d' };

const EMPTY: ResolveTransferResult = { status: 'empty' };

/**
 * Классифицирует выделение. Приоритет осей: ячейки (`current`) → колонки → строки.
 */
export function resolveTransferTargets(
  selection: GridSelection | null,
  columns: readonly TransferColumnConfig[],
  rowCount: number,
): ResolveTransferResult {
  if (!selection) return EMPTY;

  const firstDataCol = findFirstDataCol(columns);
  const source = getShiftRowSource(selection);
  const coveredRows =
    selection.current && (source === 'active' || source === 'extended')
      ? coveredShiftRows(selection.current, firstDataCol, columns.length)
      : undefined;

  function ok(targets: TransferTargets): ResolveTransferResult {
    const { kind, range, rowTargets, contiguousRows } = targets;
    let copyRange = kind === 'cells' ? range : undefined;
    if (source === 'active' || source === 'retained') {
      // Для копирования нужны границы диапазона, для повтора вставки — число строк.
      const last = rowTargets.at(-1);
      copyRange =
        !contiguousRows && last !== undefined
          ? { ...range, height: last - range.y + 1 }
          : range;
    }
    return {
      status: 'ok',
      targets,
      copyRange,
      exactPasteRows:
        !contiguousRows && (kind === 'rows' || source !== undefined),
    };
  }

  // 1) Ячейки — нативный current.range (+ rangeStack при multi-range-cell).
  if (selection.current && !coveredRows) {
    const stack = selection.current.rangeStack ?? [];

    // Multi-rect (Ctrl копит несколько диапазонов). Переносим ТОЛЬКО если все
    // выбранные ячейки лежат в ОДНОЙ колонке или в ОДНОЙ строке — тогда
    // промежутки между ними схлопываются (буфер кладётся по выбранным подряд).
    // 2D-разброс (и по строкам, и по колонкам) не поддержан → unsupported.
    if (stack.length > 0) {
      const activeRange = clampRectToData(
        selection.current.range,
        firstDataCol,
      );
      const stackRects = stack
        .map((r) => clampRectToData(r, firstDataCol))
        .filter((r): r is Rectangle => r !== null);
      // Стек нужен Glide для отображения выделения, но его ячейки не должны
      // повторно участвовать в copy/paste, если уже покрыты активным диапазоном.
      const additionalRects = activeRange
        ? stackRects.filter((r) => !rectContainsRect(activeRange, r))
        : stackRects;

      // Если после удаления дубликатов остался только активный диапазон,
      // обрабатываем его как обычное выделение ячеек (включая onBeforeCopy).
      if (additionalRects.length > 0 || activeRange === null) {
        const rects = [
          ...(activeRange === null ? [] : [activeRange]),
          ...additionalRects,
        ];
        if (rects.length === 0) return EMPTY;

        const bounds = getRectBounds(rects);

        if (bounds.width === 1) {
          // Единственная колонка → строки схлопываются (пишем по выбранным подряд).
          const rows = collectIndexes(rects, 'y');
          return ok({
            kind: 'cell-ranges',
            range: {
              x: bounds.x,
              y: rows[0] as number,
              width: 1,
              height: rows.length,
            },
            rowTargets: rows,
            colTargets: [bounds.x],
            contiguousRows: isContiguousIndexes(rows),
            contiguousCols: true,
          });
        }
        if (bounds.height === 1) {
          // Единственная строка → колонки схлопываются.
          const cols = collectIndexes(rects, 'x');
          return ok({
            kind: 'cell-ranges',
            range: {
              x: cols[0] as number,
              y: bounds.y,
              width: cols.length,
              height: 1,
            },
            rowTargets: [bounds.y],
            colTargets: cols,
            contiguousRows: true,
            contiguousCols: isContiguousIndexes(cols),
          });
        }
        // 2D-выбор: если объединение прямоугольников — СПЛОШНОЙ прямоугольник (все
        // ячейки bounding-box покрыты, без дыр), копируем как единый диапазон. Так
        // Ctrl-навыделянный замкнутый прямоугольник ведёт себя как обычный range.
        if (unionIsSolidRect(rects, bounds)) {
          return ok({
            kind: 'cells',
            range: bounds,
            rowTargets: rangeToIndexes(bounds.y, bounds.height),
            colTargets: rangeToIndexes(bounds.x, bounds.width),
            contiguousRows: true,
            contiguousCols: true,
          });
        }

        if (source === 'retained') {
          const rows = coveredShiftRows(
            selection.current,
            firstDataCol,
            columns.length,
          );
          if (rows) return fromRows(rows.toArray());
        }

        // Иначе разрозненный 2D-выбор с дырами — перенос не поддержан.
        return { status: 'unsupported', reason: 'scattered-2d' };
      }
    }

    const range = buildActiveDataRange(selection, firstDataCol);
    if (!range) return EMPTY;
    return ok({
      kind: 'cells',
      range,
      rowTargets: rangeToIndexes(range.y, range.height),
      colTargets: rangeToIndexes(range.x, range.width),
      contiguousRows: true,
      contiguousCols: true,
    });
  }

  // 2) Колонки — выбор по шапке (selection.columns). Вставка/копирование по всем
  //    строкам данных, по выбранным колонкам.
  if (hasColumnsOnlySelection(selection)) {
    const colIndexes = getSelectedDataColumnIndexes(selection, columns);
    const firstCol = colIndexes[0];
    if (firstCol === undefined) return EMPTY;
    return ok({
      kind: 'columns',
      range: { x: firstCol, y: 0, width: colIndexes.length, height: rowCount },
      rowTargets: rangeToIndexes(0, rowCount),
      colTargets: colIndexes,
      contiguousRows: true,
      contiguousCols: isContiguousIndexes(colIndexes),
    });
  }

  // 3) Строки — выбор по нумерации (selection.rows). По всем колонкам данных, по
  //    выбранным строкам.
  function fromRows(rowIndexes: number[]): ResolveTransferResult {
    const firstRow = rowIndexes[0];
    const dataWidth = columns.length - firstDataCol;
    if (firstRow === undefined || dataWidth <= 0) return EMPTY;
    return ok({
      kind: 'rows',
      range: {
        x: firstDataCol,
        y: firstRow,
        width: dataWidth,
        height: rowIndexes.length,
      },
      rowTargets: rowIndexes,
      colTargets: rangeToIndexes(firstDataCol, dataWidth),
      contiguousRows: isContiguousIndexes(rowIndexes),
      contiguousCols: true,
    });
  }

  if (coveredRows) return fromRows(coveredRows.toArray());
  if (hasRowsOnlySelection(selection)) {
    return fromRows(getSelectedRowIndexes(selection));
  }
  return EMPTY;
}
