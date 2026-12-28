import { TextCellEntry } from '@daisforge/glide-data-grid';
import { mCls } from '@ui-kit/utils';
import React, {
  forwardRef,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from 'react';

import { EDITOR_FRAME_CHANGE_EVENT } from '../../TableGlide/constants';
import { getRowHeightBySize } from '../../TableGlide/theming/size-tokens';
import { useRowContext } from '../contexts';
import type { EditingCellInfo, ObjectForExtending } from '../types';
import styles from './CellEditor.module.css';
import {
  type CellEditorCssVariables,
  resolveCellFieldPadding,
} from './cellFieldStyles';
import { getBlockBottom, getEditorOverlay } from './editorOverlay';
import { getTextEditorMaxHeight } from './getTextEditorMaxHeight';
import { getEditPlaceholder } from './placeholder';
import { CellEditorTextAreaProps } from './types';
import { MIN_EDITOR_FIELD_WIDTH } from './utils';

type VerticalAlign = 'top' | 'center' | 'bottom';

/* По центру отступ ставит первую строку на место текста ячейки, длинный текст растёт
   вниз. Сверху и снизу отступ как у ячейки, а строка держит высоту ячейки. */
const blockPadding = ({
  verticalAlign,
  cellHeight,
  paddingBlock,
}: {
  verticalAlign: VerticalAlign;
  cellHeight: number;
  paddingBlock: number;
}) =>
  verticalAlign === 'center'
    ? `calc((${cellHeight}px - 1lh) / 2)`
    : `${paddingBlock}px`;

export const CellEditorTextArea = forwardRef<
  HTMLTextAreaElement,
  CellEditorTextAreaProps
>(
  (
    {
      cellHeight,
      cellWidth,
      disableLeftOffset,
      autoFocusType,
      paddingInline,
      paddingBlock,
      verticalAlign = 'center',
      containerClassName,
      //
      ...props
    },
    refExternal,
  ) => {
    const { rowSize } = useRowContext();
    const { inline, block } = resolveCellFieldPadding({
      rowSize,
      paddingInline,
      paddingBlock,
    });

    const wrapRef = useRef<HTMLDivElement>(null);
    const [maxHeight, setMaxHeight] = useState(cellHeight);
    // Последний известный низ блока, переживает смену высоты ячейки.
    const blockBottomRef = useRef<number | undefined>(undefined);

    useLayoutEffect(() => {
      // Оверлей при прокрутке стоит на месте, поэтому верх поля замеряем один раз.
      const editorTop = wrapRef.current?.getBoundingClientRect().top ?? 0;
      const updateMaxHeight = () => {
        const frame = getBlockBottom(wrapRef.current);
        // Разошёлся с блоком: держим последний низ, иначе предел прыгнул бы к четверти окна.
        if (frame.kind !== 'noFrame') {
          blockBottomRef.current =
            frame.kind === 'visible' ? frame.bottom : undefined;
        }
        setMaxHeight(
          getTextEditorMaxHeight({
            cellHeight,
            editorTop,
            windowHeight: window.innerHeight,
            blockBottom: blockBottomRef.current,
          }),
        );
      };
      updateMaxHeight();
      // При прокрутке низ блока уезжает, TableGlide сдвигает его в оверлее и сообщает.
      const overlay = getEditorOverlay(wrapRef.current);
      overlay?.addEventListener(EDITOR_FRAME_CHANGE_EVENT, updateMaxHeight);
      window.addEventListener('resize', updateMaxHeight);
      return () => {
        overlay?.removeEventListener(
          EDITOR_FRAME_CHANGE_EVENT,
          updateMaxHeight,
        );
        window.removeEventListener('resize', updateMaxHeight);
      };
    }, [cellHeight]);

    // Геометрия из пропсов и замера: значения переменных читает модуль.
    const cssVariables: CellEditorCssVariables = {
      '--cell-editor-width': `${Math.max(cellWidth, MIN_EDITOR_FIELD_WIDTH)}px`,
      '--cell-editor-cell-height': `${cellHeight}px`,
      '--cell-editor-padding-inline': `${inline}px`,
      '--cell-editor-padding-block': blockPadding({
        verticalAlign,
        cellHeight,
        paddingBlock: block,
      }),
      '--cell-editor-max-height': `${maxHeight}px`,
    };

    return (
      // Клик по отступам обёртки только переносит фокус в textarea, клавиатура
      // работает в самом textarea. Роль обёртке не добавляем: DOM и доступность
      // остаются как у sc-версии.
      // eslint-disable-next-line jsx-a11y-x/click-events-have-key-events, jsx-a11y-x/no-static-element-interactions
      <div
        ref={wrapRef}
        className={mCls(
          styles.textAreaWrap,
          'tableCanvasTextAreaWrap',
          containerClassName,
        )}
        style={{ ...cssVariables }}
        data-size={rowSize}
        data-vertical-align={verticalAlign}
        data-disable-left-offset={disableLeftOffset || undefined}
        onClick={(e) => {
          const ta = e.currentTarget?.getElementsByTagName('textarea')?.[0];
          const isClickFromTextArea = e.target === ta;
          if (!ta || isClickFromTextArea) return;
          const length = ta.value.length ?? 0;
          ta.focus();
          ta.setSelectionRange(length, length);
        }}
      >
        <TextCellEntry
          autoFocus={autoFocusType !== 'none'}
          highlight={autoFocusType === 'autoFocusAndSelect'}
          ref={refExternal}
          {...props}
        />
      </div>
    );
  },
);

export function CellEditorTextAreaInternal<
  TRow extends ObjectForExtending,
  TSummaryRow,
>({
  row,
  column,
  initialValue,
  onRowChange,
  readOnly,
  emptyCellPlaceholder,
  cellHeight,
  cellWidth,
  disableLeftOffset,
  theme,
  contentAlign,
  verticalAlign,
}: EditingCellInfo<TRow, TSummaryRow> & {
  emptyCellPlaceholder?: boolean | string;
  disableLeftOffset: boolean | undefined;
  contentAlign?: 'left' | 'right' | 'center';
}) {
  // Блок ставит текст по своему выравниванию. Своя отрисовка колонки в строке выше
  // обычной рисует текст сверху (перенос строк), а обычная ячейка по центру.
  const isTallRow = cellHeight > getRowHeightBySize(theme.rowSize ?? 'big') + 1;
  const hasOwnRenderCell =
    'hasOwnRenderCell' in column && column.hasOwnRenderCell === true;
  const resolvedVerticalAlign =
    verticalAlign ?? (hasOwnRenderCell && isTallRow ? 'top' : 'center');
  const inputProps = (
    column?.editingCell as { inputProps?: Partial<CellEditorTextAreaProps> }
  )?.inputProps;

  const defV =
    initialValue ?? (row[column.key as keyof TRow] as unknown as string);
  const [v, setV] = useState(() => defV);

  /**
   * Вход в редактирование «перезаписью» (набор символа на выделенной ячейке):
   * Glide передаёт введённый символ как initialValue и НЕ триггерит onChange,
   * поэтому черновик строки остаётся старым и при коммите одного символа
   * значение не сохранялось. Засеиваем initialValue в onRowChange на маунте.
   */
  useEffect(() => {
    if (initialValue !== undefined && initialValue !== null) {
      onRowChange({ ...row, [column.key]: initialValue });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const onChange = (event: React.ChangeEvent<HTMLTextAreaElement>) => {
    const newVStr = event.target.value ?? '';
    setV(newVStr);
    onRowChange({ ...row, [column.key]: newVStr });
  };

  return (
    <CellEditorTextArea
      readOnly={readOnly}
      autoFocusType={initialValue ? 'autoFocus' : 'autoFocusAndSelect'}
      disableLeftOffset={disableLeftOffset}
      cellHeight={cellHeight}
      cellWidth={cellWidth}
      paddingInline={theme.cellHorizontalPadding}
      paddingBlock={theme.cellVerticalPadding}
      verticalAlign={resolvedVerticalAlign}
      value={v ?? ''}
      onChange={onChange}
      {...inputProps}
      placeholder={
        inputProps?.placeholder ??
        getEditPlaceholder(
          readOnly ? false : emptyCellPlaceholder,
          column.editingCell?.placeholder,
        )
      }
      style={{ textAlign: contentAlign ?? 'left', ...inputProps?.style }}
    />
  );
}
