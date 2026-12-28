import type { ColumnsControlConfig } from '../feature-column-control/types';
import type { HeaderDragConfig } from './types';

const defaults: HeaderDragConfig = {};

// Проверяем исходное значение до подстановки дефолтов columnsControl.
// Таблицы с одним enable сохраняют прежний перенос отдельных колонок.
export function getHeaderDragConfig(
  control?: ColumnsControlConfig,
): HeaderDragConfig | undefined {
  if (!control?.enable || !control.reorderingHeader) return undefined;
  return control.reorderingHeader === true
    ? defaults
    : control.reorderingHeader;
}
