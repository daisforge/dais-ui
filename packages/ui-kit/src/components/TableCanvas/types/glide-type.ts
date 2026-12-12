/* eslint-disable @typescript-eslint/no-empty-object-type */
import { ColumnGlideInstance } from '../TableGlideInstance/type';
import { ObjectForExtending } from './utils.type';

export type DefaultOmittedKeys = Extract<
  keyof ColumnGlideInstance<ObjectForExtending, unknown, ObjectForExtending>,
  | 'editable'
  | 'frozen'
  | 'resizable'
  | 'isServiceColumn'
  | 'isErrorCell'
  | 'errorCellTooltip'
  | 'renderEditCell'
  | 'renderCellPreview'
  | 'renderCell'
  | 'columnThemeOverride'
  // Объединение ячеек тела задаётся только через tableConfig.mergeCells
  // (mergeByCellValues / mergedCellsRegions). Колоночные colSpan/rowSpan убраны:
  // они позиционные и небезопасны при реордере. Внутри (ColumnConfigInternal)
  // остаются как труба, в которую mergeCells синтезирует объединения.
  | 'colSpan'
  | 'rowSpan'
  // Выравнивание блока публично задаётся через mergedCellsAlign / mergeCells.align.
  | 'spanAlign'
>;

export type ColumnDefaultOmitted<
  Row extends ObjectForExtending,
  SummRow = unknown,
  CustomCtxs extends ObjectForExtending = {},
> = Omit<ColumnGlideInstance<Row, SummRow, CustomCtxs>, DefaultOmittedKeys>;
