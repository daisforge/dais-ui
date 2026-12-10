import { ROW_I_COLUMN_KEY } from './constants';

// Тип возврата явный: TS 5.5+ выводит предикат colKey is "…", а в
// опубликованном API здесь boolean
export const isRowInstrumentsColumn = (colKey: string): boolean =>
  colKey === ROW_I_COLUMN_KEY;
