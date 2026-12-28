import type { GridSelection } from '@daisforge/glide-data-grid';
import { createDebugLogger } from '@ui-kit/shared/utils/debug';
import { useCallback, useLayoutEffect, useRef } from 'react';

import { sameSelection } from '../../../TableGlide/hooks/selection/gridSelection';
import {
  notifications,
  type TableNotification,
} from '../../feature-notifications';
import type { ObjectForExtending } from '../../types';
import type {
  CellTransferConfig,
  PasteConfig,
  PasteMeta,
  RowsChangeType,
  TransferColumnConfig,
  WrittenCell,
} from '../types';
import { applyValuesToRows } from '../utils/applyValuesToRows';
import { collectMatrixFromTargets } from '../utils/collectMatrixFromTargets';
import { parseTsv } from '../utils/parseTsv';
import { rangeToIndexes } from '../utils/rangeToIndexes';
import { resolveTransferTargets } from '../utils/resolveTransferTargets';
import {
  hasColumnsOnlySelection,
  hasRowsOnlySelection,
} from '../utils/selectionTargets';

const clipboardDebug = createDebugLogger('TABLE_CANVAS_CLIPBOARD');
const PFX = '[TableCanvas/paste]';

const DEFAULT_PASTE_CONFIG: Required<PasteConfig> = {
  readonlyBehavior: 'skip',
  allowSubRows: true,
  overflowBehavior: 'truncate',
  broadcast: false,
  validation: 'type-check',
};

interface UsePasteParams<R extends ObjectForExtending> {
  editModeEnabled: boolean;
  cellTransferConfig?: CellTransferConfig;
  columns: readonly TransferColumnConfig[];
  flattenedRows: readonly R[];
  selectionRef: React.RefObject<GridSelection | null>;
  rowContextValue?: ObjectForExtending;
  headerContextValue?: ObjectForExtending;
  onRowsChange?: (
    rows: R[],
    data: {
      indexes: number[];
      writtenCells: WrittenCell[];
      column: TransferColumnConfig;
      rows?: { before: R; after: R }[];
      type: RowsChangeType;
    },
  ) => void;
  onNotification?: (event: TableNotification) => void;
}

export function usePaste<R extends ObjectForExtending>(
  params: UsePasteParams<R>,
) {
  const { editModeEnabled, cellTransferConfig: config } = params;
  const latest = useRef(params);
  useLayoutEffect(() => {
    latest.current = params;
  }, [params]);
  const clipboardEnabled = config?.enabled ?? editModeEnabled;
  // Ответ буфера относится к той сессии, в которой пользователь начал вставку.
  const session = useRef(0);
  useLayoutEffect(
    () => () => {
      session.current += 1;
    },
    [editModeEnabled, clipboardEnabled],
  );

  const handlePaste = useCallback(
    async (clipboardText?: string) => {
      const startedIn = session.current;
      if (!clipboardEnabled) {
        clipboardDebug(PFX, 'skip: буфер отключён');
        return;
      }
      const start = latest.current;
      if (!start.onRowsChange) {
        clipboardDebug(PFX, 'skip: нет onRowsChange');
        return;
      }

      const selection = start.selectionRef.current;
      const hasColumnSelection = hasColumnsOnlySelection(selection);
      const hasRowSelection = hasRowsOnlySelection(selection);
      if (!selection?.current && !hasColumnSelection && !hasRowSelection) {
        clipboardDebug(PFX, 'skip: нет выделения');
        return;
      }

      if (!selection) return;

      let text: string;
      if (clipboardText !== undefined) {
        clipboardDebug(PFX, 'fallback: текст получен из paste event', {
          length: clipboardText.length,
        });
        text = clipboardText;
      } else if (navigator.clipboard?.readText) {
        clipboardDebug(PFX, 'clipboard API доступен, используем readText');
        try {
          text = await navigator.clipboard.readText();
        } catch (err) {
          clipboardDebug(PFX, 'ошибка чтения буфера', err);
          return;
        }
      } else {
        clipboardDebug(
          PFX,
          'skip: clipboard API недоступен, ожидаем paste event',
        );
        return;
      }

      const {
        columns,
        flattenedRows,
        selectionRef,
        cellTransferConfig,
        rowContextValue,
        headerContextValue,
        onRowsChange,
        onNotification,
      } = latest.current;
      if (startedIn !== session.current || !onRowsChange) {
        clipboardDebug(
          PFX,
          'skip: сессия завершилась или обработчик записи отключён',
        );
        return;
      }
      if (clipboardText === undefined) {
        // Родитель может пересоздать конфиг без смены места вставки. Проверяем порядок
        // колонок и строк, а права записи и обработчики берём из последнего рендера.
        if (
          columns !== start.columns &&
          (columns.length !== start.columns.length ||
            columns.some((col, i) => col.key !== start.columns[i]?.key))
        ) {
          clipboardDebug(PFX, 'skip: изменился набор или порядок колонок');
          return;
        }
        if (
          flattenedRows !== start.flattenedRows &&
          (flattenedRows.length !== start.flattenedRows.length ||
            flattenedRows.some((row, i) => row !== start.flattenedRows[i]))
        ) {
          clipboardDebug(PFX, 'skip: строки заменены или изменился их порядок');
          return;
        }
        if (
          !selectionRef.current ||
          !sameSelection(selection, selectionRef.current)
        ) {
          clipboardDebug(PFX, 'skip: изменилось выделение');
          return;
        }
      }

      if (!text) {
        clipboardDebug(PFX, 'skip: буфер пуст');
        return;
      }

      let data = parseTsv(text);
      if (data.length === 0 || !data[0] || data[0].length === 0) {
        clipboardDebug(PFX, 'skip: распарсенный TSV пуст', { text });
        return;
      }

      clipboardDebug(PFX, 'TSV распарсен', {
        rows: data.length,
        cols: data[0].length,
        data,
      });

      const pasteConfig: Required<PasteConfig> = {
        ...DEFAULT_PASTE_CONFIG,
        ...cellTransferConfig?.paste,
      };

      // Диапазон/таргеты вставки через единую классификацию выделения (ячейки /
      // колонки / строки). Для СМЕЖНЫХ осей colTargets/rowTargets оставляем
      // undefined — ниже работает broadcast от range.x/y; для НЕсмежных (Ctrl)
      // берём явные списки, и буфер раскладывается по выбранным колонкам/строкам
      // по порядку (k % размера буфера), промежуточные не трогаются.
      const res = resolveTransferTargets(
        selection,
        columns,
        flattenedRows.length,
      );
      if (res.status === 'unsupported') {
        clipboardDebug(PFX, 'skip: перенос не поддержан', res.reason);
        onNotification?.(notifications.pasteMultiRangeScattered());
        return;
      }
      if (res.status !== 'ok') return;
      const { targets, exactPasteRows } = res;
      const { range } = targets;
      const colTargets = targets.contiguousCols
        ? undefined
        : targets.colTargets;
      const rowTargets = targets.contiguousRows
        ? undefined
        : targets.rowTargets;

      const targetStartCol = range.x;
      const targetStartRow = range.y;

      const dataHeight = data.length;
      const firstRow = data[0];
      if (!firstRow) return;
      const dataWidth = firstRow.length;

      const repeatRows =
        pasteConfig.broadcast && dataHeight === 1 && range.height > 1
          ? range.height
          : dataHeight;
      const repeatCols =
        pasteConfig.broadcast && dataWidth === 1 && range.width > 1
          ? range.width
          : dataWidth;

      // Целевые колонки: для несмежного выбора — явный список выбранных колонок;
      // иначе смежный блок от range.x. Буфер раскладывается по позиции в списке
      // (dataColIdx = colOffset % dataWidth), промежуточные колонки не трогаются.
      const effectiveColTargets =
        colTargets ?? rangeToIndexes(targetStartCol, repeatCols);
      // Аналогично строки: несмежный выбор — явный список, иначе блок от range.y.
      const effectiveRowTargets =
        rowTargets ?? rangeToIndexes(targetStartRow, repeatRows);

      const maxCol = Math.max(...effectiveColTargets) + 1;
      const maxRow = Math.max(...effectiveRowTargets) + 1;
      const overflowsCol = maxCol > columns.length;
      const overflowsRow = maxRow > flattenedRows.length;

      if (
        (overflowsCol || overflowsRow) &&
        pasteConfig.overflowBehavior === 'abort'
      ) {
        clipboardDebug(PFX, 'abort: данные выходят за границы таблицы', {
          overflowsCol,
          overflowsRow,
          maxCol,
          maxRow,
        });
        onNotification?.(notifications.pasteOverflowAbort());
        return;
      }

      if (cellTransferConfig?.onBeforePaste) {
        const { cells: targetCells } = collectMatrixFromTargets(
          exactPasteRows || !rowTargets
            ? effectiveRowTargets
            : rangeToIndexes(targetStartRow, repeatRows),
          exactPasteRows || !colTargets
            ? effectiveColTargets
            : rangeToIndexes(targetStartCol, repeatCols),
          columns,
          flattenedRows,
          { withCells: true },
        );
        const meta: PasteMeta = {
          target: { col: targetStartCol, row: targetStartRow },
          targetCells,
          selection,
        };
        const result = cellTransferConfig.onBeforePaste(data, meta);
        if (result === false) {
          clipboardDebug(PFX, 'skip: onBeforePaste вернул false');
          return;
        }
        data = result;
      }

      const cellContexts = { rowContextValue, headerContextValue };

      // Если выделение больше буфера, повторяем его содержимое по строкам и колонкам.
      const {
        newRows,
        affectedIndexes,
        firstAffectedColumn,
        writtenCells,
        skippedByValidation,
        aborted,
      } = applyValuesToRows({
        rows: flattenedRows,
        columns,
        rowTargets: effectiveRowTargets,
        colTargets: effectiveColTargets,
        getValue: (rowOffset, colOffset) =>
          data[rowOffset % dataHeight]?.[colOffset % dataWidth] ?? '',
        allowSubRows: pasteConfig.allowSubRows,
        readonlyBehavior: pasteConfig.readonlyBehavior,
        validation: pasteConfig.validation,
        validateContexts: cellContexts,
        // Объединение: вставка в блок нормализуется к origin и пишет весь блок.
        resolveBlocks: true,
      });

      if (aborted) {
        clipboardDebug(PFX, 'abort: readonly-ячейка в зоне вставки');
        onNotification?.(notifications.pasteReadonlyAbort());
        return;
      }

      if (skippedByValidation.length > 0) {
        clipboardDebug(PFX, 'пропущено валидацией', skippedByValidation);
        onNotification?.(
          notifications.pasteValidationSkipped(skippedByValidation.length),
        );
      }

      clipboardDebug(PFX, 'вставка завершена', {
        affectedIndexes,
        firstAffectedColumnKey: firstAffectedColumn?.key,
        skippedByValidationCount: skippedByValidation.length,
      });

      if (affectedIndexes.length === 0 || !firstAffectedColumn) return;

      onRowsChange(newRows, {
        column: firstAffectedColumn,
        indexes: affectedIndexes,
        writtenCells,
        type: 'paste',
      });
    },
    [clipboardEnabled],
  );

  return { handlePaste };
}
