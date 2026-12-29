import { DEFAULT_EDIT_CELL_PLACEHOLDER } from '../constants';

export const getEditPlaceholder = (
  setting: boolean | string | undefined,
  columnText?: string,
) =>
  setting
    ? (columnText ??
      (setting === true ? DEFAULT_EDIT_CELL_PLACEHOLDER : setting))
    : undefined;
